const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

function normalizeKey(str) {
  return String(str || '').trim().toLowerCase().replace(/\s+/g, ' ');
}

function hashKey(str) {
  return crypto.createHash('sha256').update(normalizeKey(str)).digest('hex');
}

function safeId(id) {
  return String(id).replace(/[^a-zA-Z0-9_-]/g, '');
}

// ============================================================================
// LOCAL FILE STORAGE (Development / Self-Hosted Single Instance)
// ============================================================================
class LocalFileStorage {
  constructor(baseDir) {
    this.backendName = 'local';
    this.baseDir = baseDir;
    this.usersFile = path.join(baseDir, 'users.json');
    this.progressDir = path.join(baseDir, 'progress');
    fs.mkdirSync(this.progressDir, { recursive: true });
    if (!fs.existsSync(this.usersFile)) {
      this._writeJsonAtomic(this.usersFile, { byId: {}, byUsername: {}, byEmail: {} });
    }
  }

  _writeJsonAtomic(filePath, data) {
    const tmp = `${filePath}.${process.pid}.${Date.now()}.tmp`;
    fs.writeFileSync(tmp, JSON.stringify(data, null, 2), 'utf8');
    fs.renameSync(tmp, filePath);
  }

  _readUsersDb() {
    try {
      const raw = fs.readFileSync(this.usersFile, 'utf8');
      const parsed = JSON.parse(raw);
      const db = {
        byId: parsed.byId || {},
        byUsername: parsed.byUsername || {},
        byEmail: parsed.byEmail || {}
      };
      // Backfill byUsername index in memory for any legacy email-registered users
      for (const user of Object.values(db.byId)) {
        const uname = user.username || user.displayName;
        if (uname) {
          const k = hashKey(uname);
          if (!db.byUsername[k]) db.byUsername[k] = user.id;
        }
      }
      return db;
    } catch {
      return { byId: {}, byUsername: {}, byEmail: {} };
    }
  }

  async getUserByUsername(username) {
    const db = this._readUsersDb();
    const id = db.byUsername[hashKey(username)];
    return id ? (db.byId[id] || null) : null;
  }

  async getUserByEmail(email) {
    const db = this._readUsersDb();
    const id = db.byEmail[hashKey(email)];
    return id ? (db.byId[id] || null) : null;
  }

  async getUserById(userId) {
    const db = this._readUsersDb();
    return db.byId[safeId(userId)] || null;
  }

  async saveUser(user) {
    const db = this._readUsersDb();
    db.byId[user.id] = user;
    const uname = user.username || user.displayName;
    if (uname) {
      db.byUsername[hashKey(uname)] = user.id;
    }
    if (user.email) {
      db.byEmail[hashKey(user.email)] = user.id;
    }
    this._writeJsonAtomic(this.usersFile, db);
    return user;
  }

  async getProgress(userId) {
    const file = path.join(this.progressDir, `${safeId(userId)}.json`);
    if (!fs.existsSync(file)) return null;
    try {
      return JSON.parse(fs.readFileSync(file, 'utf8'));
    } catch {
      return null;
    }
  }

  async saveProgress(userId, progressData) {
    const record = {
      userId: safeId(userId),
      updatedAt: new Date().toISOString(),
      progress: progressData
    };
    const file = path.join(this.progressDir, `${safeId(userId)}.json`);
    this._writeJsonAtomic(file, record);
    return record;
  }
}

// ============================================================================
// GOOGLE CLOUD FIRESTORE REST STORAGE (Zero-dependency Cloud Run Native!)
// Uses Cloud Run Metadata Server IAM credentials automatically.
// ============================================================================
class FirestoreStorage {
  constructor(projectId) {
    this.backendName = 'firestore';
    this.projectId = projectId;
    this.database = process.env.FIRESTORE_DATABASE || '(default)';
    this.usersCol = process.env.FIRESTORE_USERS_COLLECTION || 'leonida_users';
    this.progressCol = process.env.FIRESTORE_PROGRESS_COLLECTION || 'leonida_progress';
    this._token = null;
    this._tokenExp = 0;
  }

  _docUrl(collection, docId) {
    const base = process.env.FIRESTORE_EMULATOR_HOST
      ? `http://${process.env.FIRESTORE_EMULATOR_HOST}/v1`
      : 'https://firestore.googleapis.com/v1';
    return `${base}/projects/${encodeURIComponent(this.projectId)}/databases/${encodeURIComponent(this.database)}/documents/${encodeURIComponent(collection)}/${encodeURIComponent(docId)}`;
  }

  async _getAccessToken() {
    if (process.env.FIRESTORE_EMULATOR_HOST) return 'owner';
    if (process.env.GOOGLE_ACCESS_TOKEN) return process.env.GOOGLE_ACCESS_TOKEN;

    const now = Date.now();
    if (this._token && now < this._tokenExp - 60_000) {
      return this._token;
    }

    const res = await fetch(
      'http://metadata.google.internal/computeMetadata/v1/instance/service-accounts/default/token',
      { headers: { 'Metadata-Flavor': 'Google' } }
    );
    if (!res.ok) {
      throw new Error(`Failed to fetch GCP metadata token (${res.status})`);
    }
    const data = await res.json();
    this._token = data.access_token;
    this._tokenExp = now + (Number(data.expires_in) || 3600) * 1000;
    return this._token;
  }

  async _readDoc(collection, docId) {
    const token = await this._getAccessToken();
    const res = await fetch(this._docUrl(collection, docId), {
      headers: { Authorization: `Bearer ${token}` }
    });
    if (res.status === 404) return null;
    if (!res.ok) {
      const txt = await res.text().catch(() => '');
      throw new Error(`Firestore GET ${collection}/${docId} failed (${res.status}): ${txt.slice(0, 200)}`);
    }
    const doc = await res.json();
    const payloadStr = doc?.fields?.payload?.stringValue;
    return payloadStr ? JSON.parse(payloadStr) : null;
  }

  async _writeDoc(collection, docId, payloadObj) {
    const token = await this._getAccessToken();
    const body = {
      fields: {
        payload: { stringValue: JSON.stringify(payloadObj) },
        updatedAt: { stringValue: new Date().toISOString() }
      }
    };
    const res = await fetch(this._docUrl(collection, docId), {
      method: 'PATCH',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(body)
    });
    if (!res.ok) {
      const txt = await res.text().catch(() => '');
      throw new Error(`Firestore PATCH ${collection}/${docId} failed (${res.status}): ${txt.slice(0, 200)}`);
    }
    return payloadObj;
  }

  async getUserByUsername(username) {
    const idx = await this._readDoc(this.usersCol, `uname_${hashKey(username)}`);
    if (!idx || !idx.userId) return null;
    return this.getUserById(idx.userId);
  }

  async getUserByEmail(email) {
    const idx = await this._readDoc(this.usersCol, `email_${hashKey(email)}`);
    if (!idx || !idx.userId) return null;
    return this.getUserById(idx.userId);
  }

  async getUserById(userId) {
    return this._readDoc(this.usersCol, `u_${safeId(userId)}`);
  }

  async saveUser(user) {
    await this._writeDoc(this.usersCol, `u_${safeId(user.id)}`, user);
    const uname = user.username || user.displayName;
    if (uname) {
      await this._writeDoc(this.usersCol, `uname_${hashKey(uname)}`, { userId: user.id });
    }
    if (user.email) {
      await this._writeDoc(this.usersCol, `email_${hashKey(user.email)}`, { userId: user.id });
    }
    return user;
  }

  async getProgress(userId) {
    return this._readDoc(this.progressCol, `p_${safeId(userId)}`);
  }

  async saveProgress(userId, progressData) {
    const record = {
      userId: safeId(userId),
      updatedAt: new Date().toISOString(),
      progress: progressData
    };
    await this._writeDoc(this.progressCol, `p_${safeId(userId)}`, record);
    return record;
  }
}

function createStorage(rootDir) {
  const projectId = process.env.FIRESTORE_PROJECT_ID || process.env.GOOGLE_CLOUD_PROJECT || process.env.GCLOUD_PROJECT;
  const wantFirestore =
    process.env.STORAGE_BACKEND === 'firestore' ||
    (process.env.STORAGE_BACKEND !== 'local' && Boolean(process.env.K_SERVICE && projectId));

  if (wantFirestore) {
    if (!projectId) {
      throw new Error('STORAGE_BACKEND=firestore requires GOOGLE_CLOUD_PROJECT or FIRESTORE_PROJECT_ID');
    }
    return new FirestoreStorage(projectId);
  }

  const localDir = process.env.LOCAL_DATA_DIR || path.join(rootDir, 'data', 'store');
  return new LocalFileStorage(localDir);
}

module.exports = { createStorage };
