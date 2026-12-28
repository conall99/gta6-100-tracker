import { store } from './store.js';

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function getInitials(user) {
  const name = (user?.displayName || user?.username || '?').trim();
  const parts = name.split(/\s+/);
  if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
  return name.slice(0, 2).toUpperCase();
}

export class AuthController {
  constructor({ buttonEl, modalRootEl, onToast }) {
    this.buttonEl = buttonEl;
    this.modalRootEl = modalRootEl;
    this.onToast = onToast;

    this.user = null;
    this.googleClientId = null;
    this.storageBackend = 'local';
    this.syncState = 'idle'; // idle | syncing | synced | error
    this.lastSyncedAt = null;
    this.modalMode = 'login'; // login | register
    this.modalOpen = false;
    this._syncTimer = null;
    this._googleScriptLoaded = false;

    this.bindHeaderButton();
    this.subscribeStoreSync();
  }

  async init() {
    try {
      const [cfgRes, meRes] = await Promise.all([
        fetch('/api/config', { credentials: 'same-origin' }),
        fetch('/api/auth/me', { credentials: 'same-origin' })
      ]);
      if (cfgRes.ok) {
        const cfg = await cfgRes.json();
        this.googleClientId = cfg.googleClientId || null;
        this.storageBackend = cfg.storageBackend || 'local';
      }
      if (meRes.ok) {
        const me = await meRes.json();
        this.user = me.user || null;
      }
    } catch (e) {
      console.warn('Auth init check skipped:', e);
    }

    this.renderHeaderButton();

    if (this.user) {
      await this.syncOnSignIn({ silent: true, isNewAccount: false });
    }
  }

  bindHeaderButton() {
    if (!this.buttonEl) return;
    this.buttonEl.addEventListener('click', () => {
      this.openModal(this.user ? 'account' : 'login');
    });
  }

  subscribeStoreSync() {
    store.subscribe((state, event) => {
      if (!this.user || store.activeUserId !== this.user.id) return;
      if (event && event.skipCloudPush) return;
      this.scheduleCloudPush();
    });
  }

  renderHeaderButton() {
    if (!this.buttonEl) return;
    if (!this.user) {
      this.buttonEl.className = 'auth-header-btn';
      this.buttonEl.innerHTML = `<span class="auth-icon">👤</span><span class="auth-btn-label">Sign In</span>`;
      this.buttonEl.title = 'Sign in to sync your 100% progress to the cloud';
      return;
    }

    const dotClass =
      this.syncState === 'syncing' ? 'syncing' :
      this.syncState === 'error' ? 'error' : 'synced';

    const avatarHTML = this.user.avatar
      ? `<img class="auth-avatar-img" src="${escapeHtml(this.user.avatar)}" alt="" referrerpolicy="no-referrer"/>`
      : `<span class="auth-avatar-initials">${escapeHtml(getInitials(this.user))}</span>`;

    this.buttonEl.className = 'auth-header-btn is-signed-in';
    this.buttonEl.innerHTML = `
      ${avatarHTML}
      <span class="auth-btn-label">${escapeHtml(this.user.displayName)}</span>
      <span class="sync-dot ${dotClass}" title="Cloud sync: ${this.syncState}"></span>
    `;
    this.buttonEl.title = `Signed in as ${this.user.displayName} (${this.syncState})`;
  }

  scheduleCloudPush() {
    this.syncState = 'syncing';
    this.renderHeaderButton();
    clearTimeout(this._syncTimer);
    this._syncTimer = setTimeout(() => {
      this._syncTimer = null;
      this.pushProgress({ silent: true });
    }, 650);
  }

  async pushProgress({ silent = false } = {}) {
    if (!this.user || store.activeUserId !== this.user.id) return false;
    const expectedUid = this.user.id;
    this.syncState = 'syncing';
    this.renderHeaderButton();
    try {
      const res = await fetch('/api/progress', {
        method: 'PUT',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ progress: store.state })
      });
      // Ignore stale response if user signed out or switched accounts mid-request
      if (!this.user || this.user.id !== expectedUid) return false;

      if (res.status === 401) {
        clearTimeout(this._syncTimer);
        this._syncTimer = null;
        this.user = null;
        this.syncState = 'idle';
        this.lastSyncedAt = null;
        store.exitAuthenticatedSession();
        this.renderHeaderButton();
        return false;
      }
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      this.syncState = 'synced';
      this.lastSyncedAt = data.updatedAt || new Date().toISOString();
      this.renderHeaderButton();
      if (!silent) this.onToast('☁ Progress synced to cloud');
      return true;
    } catch (err) {
      console.warn('Cloud push failed:', err);
      if (this.user && this.user.id === expectedUid) {
        this.syncState = 'error';
        this.renderHeaderButton();
      }
      if (!silent) this.onToast('Cloud sync failed — saved locally');
      return false;
    }
  }

  async syncOnSignIn({ silent = false, isNewAccount = false } = {}) {
    if (!this.user) return;
    const expectedUid = this.user.id;
    clearTimeout(this._syncTimer);
    this._syncTimer = null;

    this.syncState = 'syncing';
    this.renderHeaderButton();
    try {
      const res = await fetch('/api/progress', { credentials: 'same-origin' });
      if (!this.user || this.user.id !== expectedUid) return;
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();

      // Strictly isolate accounts:
      // - Existing account login: ALWAYS loads strictly that account's cloud progress (never merges another user's local data)
      // - Brand-new account registration: imports guest progress ONLY if genuine guest progress existed while signed out; otherwise starts clean at 0%
      const { shouldPushToCloud } = store.enterAuthenticatedSession(
        this.user.id,
        data.progress || null,
        { importGuestIfCloudEmpty: isNewAccount }
      );

      this.lastSyncedAt = data.updatedAt || null;

      if (shouldPushToCloud) {
        await this.pushProgress({ silent: true });
        if (!silent) this.onToast(`☁ Account created — guest progress saved for ${this.user.displayName}`);
      } else {
        this.syncState = 'synced';
        this.renderHeaderButton();
        if (!silent) {
          this.onToast(
            isNewAccount
              ? `☁ Account created — ready to track for ${this.user.displayName}`
              : `☁ Signed in & loaded progress for ${this.user.displayName}`
          );
        }
      }
    } catch (err) {
      console.warn('Cloud pull failed:', err);
      if (this.user && this.user.id === expectedUid) {
        store.enterAuthenticatedSession(this.user.id, null, { importGuestIfCloudEmpty: false });
        this.syncState = 'error';
        this.renderHeaderButton();
      }
      if (!silent) this.onToast('Signed in (could not reach cloud sync yet)');
    }
  }

  async signOut() {
    // Flush any pending unsaved change for the current user BEFORE invalidating the session cookie
    if (this._syncTimer && this.user && store.activeUserId === this.user.id) {
      clearTimeout(this._syncTimer);
      this._syncTimer = null;
      await this.pushProgress({ silent: true });
    }
    clearTimeout(this._syncTimer);
    this._syncTimer = null;

    await fetch('/api/auth/logout', { method: 'POST', credentials: 'same-origin' }).catch(() => {});

    this.user = null;
    this.syncState = 'idle';
    this.lastSyncedAt = null;

    // Immediately wipe all visible progress & cached account data from browser
    store.exitAuthenticatedSession();

    this.renderHeaderButton();
    this.closeModal();
    this.onToast('Signed out — view cleared to fresh guest state');
    document.dispatchEvent(new CustomEvent('leonida:auth-changed', { detail: { user: null } }));
  }

  openModal(mode = 'login') {
    this.modalMode = this.user ? 'account' : mode;
    this.modalOpen = true;
    this.renderModal();
  }

  closeModal() {
    this.modalOpen = false;
    if (this.modalRootEl) this.modalRootEl.innerHTML = '';
  }

  async loadGoogleGsiAndRender(containerEl) {
    if (!this.googleClientId || !containerEl) return;
    const renderBtn = () => {
      if (!window.google?.accounts?.id) return;
      window.google.accounts.id.initialize({
        client_id: this.googleClientId,
        callback: async (resp) => {
          if (!resp?.credential) return;
          await this.handleGoogleCredential(resp.credential);
        }
      });
      containerEl.innerHTML = '';
      window.google.accounts.id.renderButton(containerEl, {
        theme: 'filled_black',
        size: 'large',
        width: 320,
        shape: 'pill',
        text: 'continue_with'
      });
    };

    if (window.google?.accounts?.id) {
      renderBtn();
      return;
    }

    if (!this._googleScriptLoaded) {
      this._googleScriptLoaded = true;
      const script = document.createElement('script');
      script.src = 'https://accounts.google.com/gsi/client';
      script.async = true;
      script.defer = true;
      script.onload = renderBtn;
      document.head.appendChild(script);
    }
  }

  async handleGoogleCredential(credential) {
    const errEl = this.modalRootEl.querySelector('#authErrorBox');
    try {
      const res = await fetch('/api/auth/google', {
        method: 'POST',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ credential })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Google Sign-In failed');
      this.user = data.user;
      this.closeModal();
      await this.syncOnSignIn({ silent: false, isNewAccount: false });
      document.dispatchEvent(new CustomEvent('leonida:auth-changed', { detail: { user: this.user } }));
    } catch (err) {
      if (errEl) {
        errEl.textContent = err.message;
        errEl.classList.remove('hidden');
      }
    }
  }

  renderModal() {
    if (!this.modalRootEl || !this.modalOpen) return;

    if (this.user) {
      const syncedLabel = this.lastSyncedAt
        ? new Date(this.lastSyncedAt).toLocaleString()
        : 'Not synced yet';
      this.modalRootEl.innerHTML = `
        <div class="auth-modal-backdrop" id="authBackdrop">
          <div class="auth-modal-card" role="dialog" aria-modal="true" aria-label="Account">
            <div class="auth-modal-head">
              <h3>Cloud Account</h3>
              <button class="icon-btn" id="authCloseBtn">✕</button>
            </div>
            <div class="account-profile-box">
              ${this.user.avatar
                ? `<img class="account-avatar-lg" src="${escapeHtml(this.user.avatar)}" alt="" referrerpolicy="no-referrer"/>`
                : `<div class="account-avatar-lg initials">${escapeHtml(getInitials(this.user))}</div>`}
              <div>
                <div class="account-name">${escapeHtml(this.user.displayName)}</div>
                <div class="muted small">Username: ${escapeHtml(this.user.username || this.user.displayName)}</div>
                <div class="account-sync-meta">
                  Cloud Storage: <strong>${this.storageBackend === 'firestore' ? 'Google Cloud Firestore' : 'Server Storage'}</strong> • Last synced: ${escapeHtml(syncedLabel)}
                </div>
              </div>
            </div>
            <p class="muted small">Your progress is stored privately in your account and clears from this browser whenever you sign out.</p>
            <div class="auth-account-actions">
              <button class="btn-primary" id="btnForceSync">☁ Sync Now</button>
              <button class="btn-secondary" id="btnSignOut">Sign Out</button>
            </div>
          </div>
        </div>
      `;

      this.modalRootEl.querySelector('#authBackdrop').addEventListener('click', (e) => {
        if (e.target.id === 'authBackdrop') this.closeModal();
      });
      this.modalRootEl.querySelector('#authCloseBtn').addEventListener('click', () => this.closeModal());
      this.modalRootEl.querySelector('#btnForceSync').addEventListener('click', async () => {
        await this.pushProgress({ silent: false });
        this.renderModal();
      });
      this.modalRootEl.querySelector('#btnSignOut').addEventListener('click', async () => {
        await this.signOut();
      });
      return;
    }

    const isReg = this.modalMode === 'register';
    this.modalRootEl.innerHTML = `
      <div class="auth-modal-backdrop" id="authBackdrop">
        <div class="auth-modal-card" role="dialog" aria-modal="true" aria-label="Sign in">
          <div class="auth-modal-head">
            <div>
              <h3>${isReg ? 'Create Cloud Account' : 'Sign In to Leonida 100%'}</h3>
              <p class="muted small">Save and sync your GTA VI map &amp; checklist progress across devices.</p>
            </div>
            <button class="icon-btn" id="authCloseBtn">✕</button>
          </div>

          <div class="auth-tabs">
            <button class="auth-tab ${!isReg ? 'active' : ''}" data-auth-tab="login">Sign In</button>
            <button class="auth-tab ${isReg ? 'active' : ''}" data-auth-tab="register">Create Account</button>
          </div>

          ${this.googleClientId ? `
            <div class="google-btn-wrap" id="googleSignInBtn"></div>
            <div class="auth-divider"><span>or continue with display name</span></div>
          ` : ''}

          <div class="auth-error hidden" id="authErrorBox"></div>

          <form class="auth-form" id="authForm">
            <label class="field-label">${isReg ? 'Unique Username / Display Name' : 'Display Name'}
              <input type="text" id="authUsername" placeholder="${isReg ? 'Pick a unique name (3–32 chars)' : 'Your display name'}" required minlength="3" maxlength="32" autocomplete="username"/>
            </label>
            <label class="field-label">Password
              <input type="password" id="authPassword" placeholder="${isReg ? 'At least 8 characters' : 'Your password'}" required minlength="8" autocomplete="${isReg ? 'new-password' : 'current-password'}"/>
            </label>
            <button type="submit" class="btn-primary auth-submit-btn" id="authSubmitBtn">
              ${isReg ? 'Create Account & Sync Progress' : 'Sign In & Sync Progress'}
            </button>
          </form>

          <p class="muted small auth-guest-note">
            ${isReg
              ? 'Each account has its own isolated cloud save.'
              : 'Signing in loads only your account’s saved cloud progress.'}
          </p>
        </div>
      </div>
    `;

    this.modalRootEl.querySelector('#authBackdrop').addEventListener('click', (e) => {
      if (e.target.id === 'authBackdrop') this.closeModal();
    });
    this.modalRootEl.querySelector('#authCloseBtn').addEventListener('click', () => this.closeModal());

    this.modalRootEl.querySelectorAll('[data-auth-tab]').forEach((tab) => {
      tab.addEventListener('click', () => {
        this.modalMode = tab.dataset.authTab;
        this.renderModal();
      });
    });

    if (this.googleClientId) {
      this.loadGoogleGsiAndRender(this.modalRootEl.querySelector('#googleSignInBtn'));
    }

    const form = this.modalRootEl.querySelector('#authForm');
    const errBox = this.modalRootEl.querySelector('#authErrorBox');
    const submitBtn = this.modalRootEl.querySelector('#authSubmitBtn');

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      errBox.classList.add('hidden');
      submitBtn.disabled = true;
      submitBtn.textContent = isReg ? 'Creating account…' : 'Signing in…';

      const username = this.modalRootEl.querySelector('#authUsername').value.trim();
      const password = this.modalRootEl.querySelector('#authPassword').value;

      try {
        const res = await fetch(isReg ? '/api/auth/register' : '/api/auth/login', {
          method: 'POST',
          credentials: 'same-origin',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ username, password })
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || 'Authentication failed');

        this.user = data.user;
        this.closeModal();
        await this.syncOnSignIn({ silent: false, isNewAccount: isReg });
        document.dispatchEvent(new CustomEvent('leonida:auth-changed', { detail: { user: this.user } }));
      } catch (err) {
        errBox.textContent = err.message;
        errBox.classList.remove('hidden');
        submitBtn.disabled = false;
        submitBtn.textContent = isReg ? 'Create Account & Sync Progress' : 'Sign In & Sync Progress';
      }
    });
  }
}
