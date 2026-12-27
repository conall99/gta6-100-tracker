const http = require('http');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const { createStorage } = require('./lib/storage');
const {
  COOKIE_NAME,
  hashPassword,
  verifyPassword,
  signSession,
  verifySession,
  parseCookies,
  buildSessionCookie,
  buildClearCookie,
  sanitizeUser,
  verifyGoogleIdToken,
  RateLimiter
} = require('./lib/auth');

const PORT = Number(process.env.PORT) || 3000;
const ROOT = __dirname;
const GOOGLE_CLIENT_ID = (process.env.GOOGLE_CLIENT_ID || '').trim() || null;

// Persist a local random session secret for dev so logins survive restarts;
// in Google Cloud Run, always set SESSION_SECRET via Secret Manager / env var!
function loadSessionSecret() {
  if (process.env.SESSION_SECRET && process.env.SESSION_SECRET.length >= 16) {
    return process.env.SESSION_SECRET;
  }
  const secretFile = path.join(ROOT, 'data', 'store', '.session_secret');
  try {
    fs.mkdirSync(path.dirname(secretFile), { recursive: true });
    if (fs.existsSync(secretFile)) {
      return fs.readFileSync(secretFile, 'utf8').trim();
    }
    const generated = crypto.randomBytes(32).toString('hex');
    fs.writeFileSync(secretFile, generated, { mode: 0o600 });
    return generated;
  } catch {
    return crypto.randomBytes(32).toString('hex');
  }
}

const SESSION_SECRET = loadSessionSecret();
const storage = createStorage(ROOT);
const authLimiter = new RateLimiter(25, 60_000);

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.webmanifest': 'application/manifest+json'
};

// Block server code, local user database, hidden files, and deployment configs from static serving
const BLOCKED_PREFIXES = ['/lib/', '/data/store/', '/node_modules/', '/.'];
const BLOCKED_EXACT = new Set([
  '/server.js',
  '/package.json',
  '/package-lock.json',
  '/Dockerfile',
  '/DEPLOY_GCP.md',
  '/cloudbuild.yaml'
]);

function getClientIp(req) {
  const fwd = req.headers['x-forwarded-for'];
  if (fwd) return String(fwd).split(',')[0].trim();
  return req.socket?.remoteAddress || 'unknown';
}

function sendJson(res, status, obj, extraHeaders = {}) {
  const body = JSON.stringify(obj);
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff',
    ...extraHeaders
  });
  res.end(body);
}

function readJsonBody(req, maxBytes = 2 * 1024 * 1024) {
  return new Promise((resolve, reject) => {
    let size = 0;
    const chunks = [];
    req.on('data', (chunk) => {
      size += chunk.length;
      if (size > maxBytes) {
        reject(Object.assign(new Error('Payload too large'), { status: 413 }));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => {
      try {
        const text = Buffer.concat(chunks).toString('utf8');
        resolve(text ? JSON.parse(text) : {});
      } catch {
        reject(Object.assign(new Error('Invalid JSON body'), { status: 400 }));
      }
    });
    req.on('error', reject);
  });
}

async function getAuthenticatedUser(req) {
  const cookies = parseCookies(req);
  const payload = verifySession(cookies[COOKIE_NAME], SESSION_SECRET);
  if (!payload) return null;
  const user = await storage.getUserById(payload.uid);
  return user || null;
}

function isValidUsername(username) {
  return typeof username === 'string' && username.length >= 3 && username.length <= 32 && /^[a-zA-Z0-9 _.-]+$/.test(username);
}

function sanitizeProgressPayload(raw) {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    throw Object.assign(new Error('Invalid progress object'), { status: 400 });
  }
  const clean = {
    completedMarkers: raw.completedMarkers && typeof raw.completedMarkers === 'object' ? raw.completedMarkers : {},
    completedSubTasks: raw.completedSubTasks && typeof raw.completedSubTasks === 'object' ? raw.completedSubTasks : {},
    manualCounts: raw.manualCounts && typeof raw.manualCounts === 'object' ? raw.manualCounts : {},
    customMarkers: Array.isArray(raw.customMarkers) ? raw.customMarkers.slice(0, 500) : [],
    visibleCategories: raw.visibleCategories && typeof raw.visibleCategories === 'object' ? raw.visibleCategories : {},
    hideCompleted: Boolean(raw.hideCompleted),
    showAreaLabels: raw.showAreaLabels !== undefined ? Boolean(raw.showAreaLabels) : true,
    showRegionLabels: Boolean(raw.showRegionLabels),
    useClassicMap: Boolean(raw.useClassicMap),
    strictOnlyMap: Boolean(raw.strictOnlyMap),
    _verifiedDataV2: true
  };
  return clean;
}

async function handleApi(req, res, urlPath) {
  const method = req.method || 'GET';

  // Public health check for Google Cloud Run
  if (method === 'GET' && urlPath === '/api/health') {
    return sendJson(res, 200, {
      ok: true,
      storage: storage.backendName,
      googleAuthEnabled: Boolean(GOOGLE_CLIENT_ID),
      uptimeSec: Math.round(process.uptime())
    });
  }

  // Public runtime client config
  if (method === 'GET' && urlPath === '/api/config') {
    return sendJson(res, 200, {
      googleClientId: GOOGLE_CLIENT_ID,
      storageBackend: storage.backendName
    });
  }

  // Current logged-in user
  if (method === 'GET' && urlPath === '/api/auth/me') {
    const user = await getAuthenticatedUser(req);
    return sendJson(res, 200, { user: sanitizeUser(user) });
  }

  // Logout
  if (method === 'POST' && urlPath === '/api/auth/logout') {
    return sendJson(res, 200, { ok: true }, { 'Set-Cookie': buildClearCookie(req) });
  }

  // Unique Username + Password Registration (no email required)
  if (method === 'POST' && urlPath === '/api/auth/register') {
    if (!authLimiter.check(`auth:${getClientIp(req)}`)) {
      return sendJson(res, 429, { error: 'Too many requests. Please wait a minute and try again.' });
    }
    const body = await readJsonBody(req, 32 * 1024);
    const username = String(body.username || body.displayName || '').trim().replace(/\s+/g, ' ');
    const password = String(body.password || '');

    if (!isValidUsername(username)) {
      return sendJson(res, 400, { error: 'Username must be 3–32 characters (letters, numbers, spaces, _, -, .).' });
    }
    if (password.length < 8 || password.length > 128) {
      return sendJson(res, 400, { error: 'Password must be at least 8 characters long.' });
    }

    const existing = await storage.getUserByUsername(username);
    if (existing) {
      return sendJson(res, 409, { error: 'That username is already taken. Please choose another.' });
    }

    const user = {
      id: `usr_${crypto.randomBytes(12).toString('hex')}`,
      username,
      displayName: username,
      provider: 'password',
      passwordHash: hashPassword(password),
      createdAt: new Date().toISOString()
    };
    await storage.saveUser(user);

    const token = signSession(user, SESSION_SECRET);
    return sendJson(res, 201, { user: sanitizeUser(user) }, { 'Set-Cookie': buildSessionCookie(token, req) });
  }

  // Username (Display Name) + Password Login
  if (method === 'POST' && urlPath === '/api/auth/login') {
    if (!authLimiter.check(`auth:${getClientIp(req)}`)) {
      return sendJson(res, 429, { error: 'Too many login attempts. Please wait a minute.' });
    }
    const body = await readJsonBody(req, 32 * 1024);
    const username = String(body.username || body.displayName || '').trim().replace(/\s+/g, ' ');
    const password = String(body.password || '');

    if (!username || !password) {
      return sendJson(res, 400, { error: 'Please enter your display name and password.' });
    }

    const user = await storage.getUserByUsername(username);
    if (!user || !user.passwordHash || !verifyPassword(password, user.passwordHash)) {
      return sendJson(res, 401, { error: 'Invalid display name or password.' });
    }

    const token = signSession(user, SESSION_SECRET);
    return sendJson(res, 200, { user: sanitizeUser(user) }, { 'Set-Cookie': buildSessionCookie(token, req) });
  }

  // Google Sign-In (OAuth2 / Google Identity Services ID Token)
  if (method === 'POST' && urlPath === '/api/auth/google') {
    if (!authLimiter.check(`auth:${getClientIp(req)}`)) {
      return sendJson(res, 429, { error: 'Too many requests. Please wait a minute.' });
    }
    const body = await readJsonBody(req, 32 * 1024);
    const gUser = await verifyGoogleIdToken(body.credential, GOOGLE_CLIENT_ID);

    let user = await storage.getUserByEmail(gUser.email);
    if (!user) {
      user = {
        id: `usr_${crypto.randomBytes(12).toString('hex')}`,
        email: gUser.email,
        displayName: gUser.displayName,
        avatar: gUser.avatar,
        provider: 'google',
        googleSub: gUser.googleSub,
        createdAt: new Date().toISOString()
      };
      await storage.saveUser(user);
    } else if (!user.avatar && gUser.avatar) {
      user.avatar = gUser.avatar;
      user.googleSub = user.googleSub || gUser.googleSub;
      await storage.saveUser(user);
    }

    const token = signSession(user, SESSION_SECRET);
    return sendJson(res, 200, { user: sanitizeUser(user) }, { 'Set-Cookie': buildSessionCookie(token, req) });
  }

  // Load authenticated user's cloud progress
  if (method === 'GET' && urlPath === '/api/progress') {
    const user = await getAuthenticatedUser(req);
    if (!user) return sendJson(res, 401, { error: 'Not signed in.' });
    const record = await storage.getProgress(user.id);
    return sendJson(res, 200, {
      progress: record ? record.progress : null,
      updatedAt: record ? record.updatedAt : null
    });
  }

  // Save authenticated user's cloud progress
  if (method === 'PUT' && urlPath === '/api/progress') {
    const user = await getAuthenticatedUser(req);
    if (!user) return sendJson(res, 401, { error: 'Not signed in.' });
    const body = await readJsonBody(req, 2 * 1024 * 1024);
    const clean = sanitizeProgressPayload(body.progress || body);
    const saved = await storage.saveProgress(user.id, clean);
    return sendJson(res, 200, { ok: true, updatedAt: saved.updatedAt });
  }

  return sendJson(res, 404, { error: 'API route not found.' });
}

const server = http.createServer(async (req, res) => {
  const urlPath = (req.url || '/').split('?')[0];

  // Handle API endpoints
  if (urlPath.startsWith('/api/')) {
    try {
      await handleApi(req, res, urlPath);
    } catch (err) {
      const status = err.status || 500;
      if (status >= 500) console.error('API Error:', err);
      sendJson(res, status, { error: err.message || 'Internal server error' });
    }
    return;
  }

  // Block sensitive internal files from public HTTP access
  const normalized = path.posix.normalize(urlPath);
  if (
    BLOCKED_EXACT.has(normalized) ||
    BLOCKED_PREFIXES.some((p) => normalized.startsWith(p))
  ) {
    res.writeHead(403, { 'Content-Type': 'text/plain' });
    res.end('Forbidden');
    return;
  }

  const relPath = normalized === '/' ? 'index.html' : normalized.replace(/^\/+/, '');
  const filePath = path.resolve(ROOT, relPath);

  if (!filePath.startsWith(ROOT + path.sep) && filePath !== ROOT) {
    res.writeHead(403, { 'Content-Type': 'text/plain' });
    res.end('Forbidden');
    return;
  }

  fs.stat(filePath, (err, stats) => {
    if (err || !stats.isFile()) {
      res.writeHead(404, { 'Content-Type': 'text/plain' });
      res.end('Not Found');
      return;
    }

    const ext = path.extname(filePath).toLowerCase();
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';
    const isStaticAsset = normalized.startsWith('/assets/');
    res.writeHead(200, {
      'Content-Type': contentType,
      'Cache-Control': isStaticAsset ? 'public, max-age=86400' : 'no-cache',
      'X-Content-Type-Options': 'nosniff',
      'X-Frame-Options': 'SAMEORIGIN',
      'Referrer-Policy': 'same-origin'
    });
    fs.createReadStream(filePath).pipe(res);
  });
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`\n🌴 LEONIDA 100% — GTA VI Completion Tracker`);
  console.log(`   Local:    http://localhost:${PORT}`);
  console.log(`   Storage:  ${storage.backendName}`);
  console.log(`   Google:   ${GOOGLE_CLIENT_ID ? 'Enabled' : 'Not configured (Username/Password active)'}`);
  console.log(`   Press Ctrl+C to stop.\n`);
});
