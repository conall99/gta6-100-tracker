const crypto = require('crypto');

const COOKIE_NAME = 'leonida_session';
const SESSION_TTL_SEC = 60 * 60 * 24 * 30; // 30 days

// Password hashing via Node's native scrypt (memory-hard, zero external deps)
function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString('hex');
  const hash = crypto.scryptSync(password, salt, 64, { N: 16384, r: 8, p: 1 }).toString('hex');
  return `scrypt$${salt}$${hash}`;
}

function verifyPassword(password, stored) {
  if (!stored || typeof stored !== 'string') return false;
  const parts = stored.split('$');
  if (parts.length !== 3 || parts[0] !== 'scrypt') return false;
  const [, salt, hexHash] = parts;
  const expected = Buffer.from(hexHash, 'hex');
  const actual = crypto.scryptSync(password, salt, 64, { N: 16384, r: 8, p: 1 });
  if (expected.length !== actual.length) return false;
  return crypto.timingSafeEqual(expected, actual);
}

// HMAC-SHA256 signed session tokens
function b64urlEncode(bufOrStr) {
  return Buffer.from(bufOrStr).toString('base64url');
}

function signSession(user, secret) {
  const payload = {
    uid: user.id,
    exp: Math.floor(Date.now() / 1000) + SESSION_TTL_SEC
  };
  const body = b64urlEncode(JSON.stringify(payload));
  const sig = crypto.createHmac('sha256', secret).update(body).digest('base64url');
  return `${body}.${sig}`;
}

function verifySession(token, secret) {
  if (!token || typeof token !== 'string') return null;
  const dot = token.indexOf('.');
  if (dot <= 0) return null;
  const body = token.slice(0, dot);
  const sig = token.slice(dot + 1);
  const expectedSig = crypto.createHmac('sha256', secret).update(body).digest('base64url');

  const a = Buffer.from(sig);
  const b = Buffer.from(expectedSig);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return null;

  try {
    const payload = JSON.parse(Buffer.from(body, 'base64url').toString('utf8'));
    if (!payload.uid || !payload.exp) return null;
    if (payload.exp < Math.floor(Date.now() / 1000)) return null;
    return payload;
  } catch {
    return null;
  }
}

function parseCookies(req) {
  const header = req.headers.cookie || '';
  const out = {};
  for (const pair of header.split(';')) {
    const idx = pair.indexOf('=');
    if (idx <= 0) continue;
    const k = pair.slice(0, idx).trim();
    const v = pair.slice(idx + 1).trim();
    try {
      out[k] = decodeURIComponent(v);
    } catch {
      out[k] = v;
    }
  }
  return out;
}

function isSecureRequest(req) {
  const proto = String(req.headers['x-forwarded-proto'] || '').split(',')[0].trim().toLowerCase();
  return proto === 'https' || Boolean(req.socket && req.socket.encrypted);
}

function buildSessionCookie(token, req) {
  const attrs = [
    `${COOKIE_NAME}=${encodeURIComponent(token)}`,
    'Path=/',
    'HttpOnly',
    'SameSite=Lax',
    `Max-Age=${SESSION_TTL_SEC}`
  ];
  if (isSecureRequest(req)) attrs.push('Secure');
  return attrs.join('; ');
}

function buildClearCookie(req) {
  const attrs = [
    `${COOKIE_NAME}=`,
    'Path=/',
    'HttpOnly',
    'SameSite=Lax',
    'Max-Age=0'
  ];
  if (isSecureRequest(req)) attrs.push('Secure');
  return attrs.join('; ');
}

function sanitizeUser(user) {
  if (!user) return null;
  const username = user.username || user.displayName || 'Player';
  return {
    id: user.id,
    username,
    displayName: user.displayName || username,
    provider: user.provider || 'password',
    avatar: user.avatar || null,
    createdAt: user.createdAt
  };
}

// Verify a Google Identity Services ID token against Google's tokeninfo endpoint
async function verifyGoogleIdToken(idToken, expectedClientId) {
  if (!expectedClientId) {
    throw new Error('Google Sign-In is not configured on this server.');
  }
  if (!idToken || typeof idToken !== 'string') {
    throw new Error('Missing Google credential.');
  }

  const res = await fetch(`https://oauth2.googleapis.com/tokeninfo?id_token=${encodeURIComponent(idToken)}`);
  if (!res.ok) {
    throw new Error('Invalid Google Sign-In token.');
  }
  const info = await res.json();
  if (info.aud !== expectedClientId) {
    throw new Error('Google token audience mismatch.');
  }
  if (String(info.email_verified) !== 'true' || !info.email) {
    throw new Error('Google account email is not verified.');
  }
  const nowSec = Math.floor(Date.now() / 1000);
  if (Number(info.exp) && Number(info.exp) < nowSec) {
    throw new Error('Google token has expired.');
  }

  return {
    googleSub: info.sub,
    email: String(info.email).trim().toLowerCase(),
    displayName: info.name || info.email.split('@')[0],
    avatar: info.picture || null
  };
}

// Simple per-IP sliding window rate limiter for auth endpoints
class RateLimiter {
  constructor(maxHits = 20, windowMs = 60_000) {
    this.maxHits = maxHits;
    this.windowMs = windowMs;
    this.hits = new Map();
  }

  check(key) {
    const now = Date.now();
    const arr = (this.hits.get(key) || []).filter((t) => now - t < this.windowMs);
    if (arr.length >= this.maxHits) {
      this.hits.set(key, arr);
      return false;
    }
    arr.push(now);
    this.hits.set(key, arr);
    if (this.hits.size > 5000) {
      // Opportunistic cleanup
      for (const [k, v] of this.hits.entries()) {
        if (!v.length || now - v[v.length - 1] > this.windowMs) this.hits.delete(k);
      }
    }
    return true;
  }
}

module.exports = {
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
};
