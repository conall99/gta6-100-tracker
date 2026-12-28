import { REQUIREMENTS, REQUIREMENT_CATEGORIES } from '../data/requirements.js';
import { MAP_CATEGORIES, MAP_MARKERS, REGIONS } from '../data/mapData.js';

const LEGACY_STORAGE_KEY = 'leonida_100_tracker_v1';
const GUEST_STORAGE_KEY = 'leonida_guest_state_v2';
const userStorageKey = (uid) => `leonida_user_state_${uid}`;

// Official GTA VI Collectible Card Set sizes (for counting completed sets toward 15/18)
const CARD_SET_TARGETS = {
  'backyard wrestling card': 12,
  'delights card': 18,
  'vice city club de futbol card': 30,
  'jack of hearts card': 36,
  'nine1nine card': 36,
  'legends of ratface card': 36,
  'right wing card': 36,
  'ed comics card': 36
};

const defaultVisibleCategories = () => {
  const vis = {};
  MAP_CATEGORIES.forEach((cat) => {
    vis[cat.id] = Boolean(cat.defaultVisible);
  });
  return vis;
};

export const defaultState = () => ({
  completedMarkers: {},    // { [markerId]: true }
  completedSubTasks: {},   // { [markerId]: { [subTaskId]: true } }
  manualCounts: {},        // { [reqId]: number } (only set when user manually adjusts)
  customMarkers: [],       // [{ id, name, note, x, y, region, grid }]
  visibleCategories: defaultVisibleCategories(),
  hideCompleted: false,
  showAreaLabels: true,
  showRegionLabels: false, // Grid overlay
  useClassicMap: false,    // False = Clean text-free map (default), True = Classic Visit Leonida printed map
  showHighways: true,
  strictOnlyMap: false,
  _verifiedDataV2: true
});

function normalizeState(raw) {
  if (!raw || typeof raw !== 'object') return defaultState();
  const mergedVis = raw._verifiedDataV2
    ? { ...defaultVisibleCategories(), ...(raw.visibleCategories || {}) }
    : defaultVisibleCategories();

  return {
    ...defaultState(),
    ...raw,
    completedMarkers: raw.completedMarkers && typeof raw.completedMarkers === 'object' ? { ...raw.completedMarkers } : {},
    completedSubTasks: raw.completedSubTasks && typeof raw.completedSubTasks === 'object'
      ? JSON.parse(JSON.stringify(raw.completedSubTasks))
      : {},
    manualCounts: raw.manualCounts && typeof raw.manualCounts === 'object' ? { ...raw.manualCounts } : {},
    customMarkers: Array.isArray(raw.customMarkers) ? raw.customMarkers.slice() : [],
    _verifiedDataV2: true,
    visibleCategories: mergedVis
  };
}

class Store {
  constructor() {
    this.activeUserId = null;
    this.state = this.loadGuestState();
    this.listeners = new Set();
    this._markerIndex = new Map();
    this.rebuildMarkerIndex();
  }

  rebuildMarkerIndex() {
    this._markerIndex.clear();
    for (let i = 0; i < MAP_MARKERS.length; i++) {
      const m = MAP_MARKERS[i];
      this._markerIndex.set(m.id, m);
    }
  }

  _readKey(key) {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) return null;
      return normalizeState(JSON.parse(raw));
    } catch {
      return null;
    }
  }

  _writeKey(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      console.warn('Could not save to localStorage:', e);
    }
  }

  _removeKey(key) {
    try {
      localStorage.removeItem(key);
    } catch {
      // ignore
    }
  }

  // Only load strictly unauthenticated guest state (never an authenticated user's cache)
  loadGuestState() {
    const guest = this._readKey(GUEST_STORAGE_KEY);
    return guest || defaultState();
  }

  hasAnyProgress(st = this.state) {
    if (!st) return false;
    if (Object.values(st.completedMarkers || {}).some(Boolean)) return true;
    for (const sub of Object.values(st.completedSubTasks || {})) {
      if (sub && Object.values(sub).some(Boolean)) return true;
    }
    if (Object.values(st.manualCounts || {}).some((v) => Number(v) > 0)) return true;
    if (Array.isArray(st.customMarkers) && st.customMarkers.length > 0) return true;
    return false;
  }

  save() {
    // Strictly isolate storage: signed-in users NEVER write into guest storage!
    const key = this.activeUserId ? userStorageKey(this.activeUserId) : GUEST_STORAGE_KEY;
    this._writeKey(key, this.state);
  }

  // Called when switching into an authenticated account (login, register, or page reload with valid cookie).
  // Completely isolates accounts: never leaks another account's progress!
  enterAuthenticatedSession(userId, cloudProgress, { importGuestIfCloudEmpty = false } = {}) {
    // Always purge any legacy shared key so old pre-isolation data can never leak
    this._removeKey(LEGACY_STORAGE_KEY);

    const prevGuest = this.activeUserId === null ? this._readKey(GUEST_STORAGE_KEY) : null;
    this.activeUserId = userId;

    let shouldPushToCloud = false;

    if (cloudProgress && typeof cloudProgress === 'object') {
      // Authoritative cloud state for this specific account — NEVER merge another user's local state!
      this.state = normalizeState(cloudProgress);
    } else if (importGuestIfCloudEmpty && prevGuest && this.hasAnyProgress(prevGuest)) {
      // Brand-new account created by a genuine guest who checked items while signed out
      this.state = normalizeState(prevGuest);
      shouldPushToCloud = true;
    } else {
      // Brand-new or empty account -> strictly fresh 0.0% state
      this.state = defaultState();
    }

    // Clear guest storage once claimed/authenticated so nothing lingers
    if (importGuestIfCloudEmpty) {
      this._removeKey(GUEST_STORAGE_KEY);
    }

    this.notify({ type: 'auth_session_loaded', skipCloudPush: true });
    return { shouldPushToCloud };
  }

  // Called when signing out (or when an authenticated session expires).
  // Immediately wipes all visible progress and clears cached user data from this browser.
  exitAuthenticatedSession() {
    const oldUid = this.activeUserId;
    this.activeUserId = null;

    if (oldUid) {
      this._removeKey(userStorageKey(oldUid));
    }
    this._removeKey(LEGACY_STORAGE_KEY);
    this._removeKey(GUEST_STORAGE_KEY);

    this.state = defaultState();
    this.notify({ type: 'auth_signed_out', skipCloudPush: true });
  }

  subscribe(fn) {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }

  notify(event = { type: 'update' }) {
    this.save();
    this.listeners.forEach((fn) => fn(this.state, event));
  }

  getMarker(markerId) {
    return this._markerIndex.get(markerId);
  }

  isSubTaskComplete(markerId, subTaskId) {
    return Boolean(this.state.completedSubTasks[markerId]?.[subTaskId]);
  }

  // Returns 'none' | 'partial' | 'complete'
  getMarkerStatus(marker) {
    if (!marker) return 'none';
    if (marker.subTasks && marker.subTasks.length > 0) {
      const subMap = this.state.completedSubTasks[marker.id] || {};
      const doneCount = marker.subTasks.filter((st) => subMap[st.id]).length;
      if (doneCount === 0) return 'none';
      if (doneCount === marker.subTasks.length) return 'complete';
      return 'partial';
    }
    return this.state.completedMarkers[marker.id] ? 'complete' : 'none';
  }

  isMarkerComplete(markerId) {
    const marker = this.getMarker(markerId);
    return this.getMarkerStatus(marker) === 'complete';
  }

  toggleMarker(markerId) {
    const marker = this.getMarker(markerId);
    if (!marker) return false;

    const currentlyComplete = this.getMarkerStatus(marker) === 'complete';
    const nextComplete = !currentlyComplete;

    if (marker.subTasks && marker.subTasks.length > 0) {
      const nextSub = {};
      if (nextComplete) {
        marker.subTasks.forEach((st) => { nextSub[st.id] = true; });
      }
      this.state.completedSubTasks[markerId] = nextSub;
      if (nextComplete) {
        this.state.completedMarkers[markerId] = true;
      } else {
        delete this.state.completedMarkers[markerId];
      }
    } else {
      if (nextComplete) {
        this.state.completedMarkers[markerId] = true;
      } else {
        delete this.state.completedMarkers[markerId];
      }
    }

    this.notify({ type: 'marker_toggled', markerId, complete: nextComplete });
    return nextComplete;
  }

  toggleSubTask(markerId, subTaskId) {
    const marker = this.getMarker(markerId);
    if (!marker || !marker.subTasks) return false;

    if (!this.state.completedSubTasks[markerId]) {
      this.state.completedSubTasks[markerId] = {};
    }
    const nextVal = !this.state.completedSubTasks[markerId][subTaskId];
    if (nextVal) {
      this.state.completedSubTasks[markerId][subTaskId] = true;
    } else {
      delete this.state.completedSubTasks[markerId][subTaskId];
    }

    const allDone = marker.subTasks.every((st) => this.state.completedSubTasks[markerId][st.id]);
    if (allDone) {
      this.state.completedMarkers[markerId] = true;
    } else {
      delete this.state.completedMarkers[markerId];
    }

    this.notify({ type: 'subtask_toggled', markerId, subTaskId, complete: nextVal });
    return nextVal;
  }

  // Count how many map pins / subtasks are completed for a given requirement ID
  getMapCountForRequirement(reqId) {
    if (reqId === 'collectible_cards') {
      const perSet = {};
      for (const m of MAP_MARKERS) {
        if (m.category !== 'collectible_card' || !this.state.completedMarkers[m.id]) continue;
        const key = (m.cardSet || 'other').toLowerCase();
        if (key === 'collectible card') continue;
        perSet[key] = (perSet[key] || 0) + 1;
      }
      let setsDone = 0;
      for (const [key, cnt] of Object.entries(perSet)) {
        const target = CARD_SET_TARGETS[key] || 24;
        if (cnt >= target) setsDone++;
      }
      return Math.min(18, setsDone);
    }

    if (reqId === 'unique_playlists') {
      let sniper = 0;
      let vault = 0;
      for (const m of MAP_MARKERS) {
        if (m.category !== 'playlist' || !this.state.completedMarkers[m.id]) continue;
        const nl = m.name.toLowerCase();
        if (nl.includes('sniper')) sniper++;
        else if (nl.includes('vault')) vault++;
      }
      return (sniper >= 4 ? 1 : 0) + (vault >= 3 ? 1 : 0);
    }

    if (reqId === 'kenton_sets') {
      let treasures = 0;
      for (const m of MAP_MARKERS) {
        if (m.category === 'kenton_set' && this.state.completedMarkers[m.id]) treasures++;
      }
      return Math.min(7, Math.floor(treasures / 6));
    }

    if (reqId === 'pool_opponents') {
      let count = 0;
      for (const m of MAP_MARKERS) {
        if (m.category === 'pool_opponent' && this.state.completedMarkers[m.id] && m.name.toLowerCase().includes('opponent pool')) {
          count++;
        }
      }
      return Math.min(7, count);
    }

    let count = 0;
    for (const marker of MAP_MARKERS) {
      if (marker.subTasks && marker.subTasks.length > 0) {
        const subMap = this.state.completedSubTasks[marker.id];
        if (!subMap) continue;
        for (const st of marker.subTasks) {
          if (st.reqId === reqId && subMap[st.id]) {
            count++;
          }
        }
      } else if (marker.reqId === reqId && this.state.completedMarkers[marker.id]) {
        count++;
      }
    }
    return count;
  }

  getRequirementProgress(req) {
    const mapCount = this.getMapCountForRequirement(req.id);
    const hasManual = Object.prototype.hasOwnProperty.call(this.state.manualCounts, req.id);
    const manualVal = hasManual ? Number(this.state.manualCounts[req.id]) || 0 : 0;
    const current = hasManual ? Math.max(manualVal, mapCount) : mapCount;
    const clamped = Math.min(current, req.total);
    const pct = Math.min(1, req.required > 0 ? clamped / req.required : 0);
    const completed = clamped >= req.required;

    return {
      current: clamped,
      mapCount,
      hasManual,
      manualVal,
      required: req.required,
      total: req.total,
      pct,
      completed,
      weightedContribution: pct * req.weight
    };
  }

  setManualCount(reqId, value) {
    const req = REQUIREMENTS.find((r) => r.id === reqId);
    if (!req) return;
    const numeric = Math.max(0, Math.min(req.total, Math.round(Number(value) || 0)));
    this.state.manualCounts[reqId] = numeric;
    this.notify({ type: 'manual_updated', reqId, value: numeric });
  }

  clearManualCount(reqId) {
    delete this.state.manualCounts[reqId];
    this.notify({ type: 'manual_cleared', reqId });
  }

  toggleRequirementComplete(reqId) {
    const req = REQUIREMENTS.find((r) => r.id === reqId);
    if (!req) return;
    const prog = this.getRequirementProgress(req);
    if (prog.completed) {
      this.state.manualCounts[reqId] = 0;
    } else {
      this.state.manualCounts[reqId] = req.required;
    }
    this.notify({ type: 'manual_updated', reqId });
  }

  getOverallStats() {
    let totalPercent = 0;
    let completedRequirements = 0;
    let strictTotal = 0;
    let strictCompleted = 0;

    const byCategory = {};
    REQUIREMENT_CATEGORIES.forEach((c) => {
      byCategory[c.id] = {
        ...c,
        earnedWeight: 0,
        completedCount: 0,
        totalCount: 0
      };
    });

    REQUIREMENTS.forEach((req) => {
      const prog = this.getRequirementProgress(req);
      totalPercent += prog.weightedContribution;
      if (prog.completed) completedRequirements++;

      if (req.strict) {
        strictTotal++;
        if (prog.completed) strictCompleted++;
      }

      const cat = byCategory[req.category];
      if (cat) {
        cat.earnedWeight += prog.weightedContribution;
        cat.totalCount++;
        if (prog.completed) cat.completedCount++;
      }
    });

    const totalMarkers = MAP_MARKERS.length;
    let completedMarkersCount = 0;
    const byRegion = {};
    REGIONS.forEach((r) => {
      byRegion[r.id] = { ...r, total: 0, completed: 0 };
    });

    const byMapCategory = {};
    MAP_CATEGORIES.forEach((c) => {
      byMapCategory[c.id] = { ...c, total: 0, completed: 0 };
    });

    MAP_MARKERS.forEach((m) => {
      const done = this.getMarkerStatus(m) === 'complete';
      if (done) completedMarkersCount++;

      if (byRegion[m.region]) {
        byRegion[m.region].total++;
        if (done) byRegion[m.region].completed++;
      }
      if (byMapCategory[m.category]) {
        byMapCategory[m.category].total++;
        if (done) byMapCategory[m.category].completed++;
      }
    });

    return {
      totalPercent: Math.min(100, Number(totalPercent.toFixed(2))),
      completedRequirements,
      totalRequirements: REQUIREMENTS.length,
      strictCompleted,
      strictTotal,
      completedMarkersCount,
      totalMarkers,
      byCategory,
      byRegion,
      byMapCategory
    };
  }

  // Map UI filter actions
  toggleCategoryVisibility(catId) {
    this.state.visibleCategories[catId] = !this.state.visibleCategories[catId];
    this.notify({ type: 'filter_changed' });
  }

  setAllCategoriesVisible(visible) {
    MAP_CATEGORIES.forEach((c) => {
      this.state.visibleCategories[c.id] = visible;
    });
    this.state.strictOnlyMap = false;
    this.notify({ type: 'filter_changed' });
  }

  focusSingleCategory(catId) {
    MAP_CATEGORIES.forEach((c) => {
      this.state.visibleCategories[c.id] = c.id === catId;
    });
    this.state.strictOnlyMap = false;
    this.notify({ type: 'filter_changed' });
  }

  showStrictCategoriesOnly() {
    MAP_CATEGORIES.forEach((c) => {
      this.state.visibleCategories[c.id] = Boolean(c.strict);
    });
    this.state.strictOnlyMap = true;
    this.notify({ type: 'filter_changed' });
  }

  show100CategoriesOnly() {
    MAP_CATEGORIES.forEach((c) => {
      this.state.visibleCategories[c.id] = Boolean(c.completion);
    });
    this.state.strictOnlyMap = false;
    this.notify({ type: 'filter_changed' });
  }

  showCollectiblesOnly() {
    MAP_CATEGORIES.forEach((c) => {
      this.state.visibleCategories[c.id] = c.group === 'Collectibles';
    });
    this.state.strictOnlyMap = false;
    this.notify({ type: 'filter_changed' });
  }

  setMapOption(key, value) {
    this.state[key] = value;
    this.notify({ type: 'option_changed', key, value });
  }

  // Custom user notes/pins
  addCustomMarker({ name, note, x, y, region, grid }) {
    const custom = {
      id: `custom_${Date.now()}`,
      name: name.trim() || 'Custom Waypoint',
      note: note.trim(),
      x: Math.round(x),
      y: Math.round(y),
      region: region || 'vice_city',
      grid,
      createdAt: new Date().toISOString()
    };
    this.state.customMarkers.push(custom);
    this.notify({ type: 'custom_marker_added', marker: custom });
    return custom;
  }

  deleteCustomMarker(id) {
    this.state.customMarkers = this.state.customMarkers.filter((c) => c.id !== id);
    this.notify({ type: 'custom_marker_deleted', id });
  }

  // Export / Import / Reset
  exportJSON() {
    return JSON.stringify({
      app: 'LEONIDA_100_TRACKER',
      version: 2,
      exportedAt: new Date().toISOString(),
      data: this.state
    }, null, 2);
  }

  importJSON(jsonText) {
    const parsed = JSON.parse(jsonText);
    const payload = parsed?.data || parsed;
    if (!payload || typeof payload !== 'object') {
      throw new Error('Invalid save file format.');
    }
    this.state = normalizeState(payload);
    this.notify({ type: 'imported' });
  }

  resetAll() {
    this.state = defaultState();
    this.notify({ type: 'reset' });
  }
}

export const store = new Store();
