import { REGIONS, loadMapMarkers } from '../data/mapData.js';
import { store } from './store.js';
import { AuthController } from './auth.js';
import { InteractiveMap } from './map.js';
import { ChecklistView } from './checklist.js';
import { DashboardView } from './dashboard.js';

const REGION_BY_ID = Object.fromEntries(REGIONS.map((r) => [r.id, r]));

class App {
  constructor() {
    this.activeView = 'map';
    this.toastTimer = null;

    this.views = {
      map: document.getElementById('viewMap'),
      checklist: document.getElementById('viewChecklist'),
      dashboard: document.getElementById('viewDashboard')
    };

    this.hudPct = document.getElementById('hudPctText');
    this.hudRing = document.getElementById('hudRingFill');
    this.hudSub = document.getElementById('hudSubText');
    this.toastEl = document.getElementById('toastNotification');

    this.mapController = new InteractiveMap(this.views.map, {
      onOpenGuide: (reqId) => {
        this.switchView('checklist');
        this.checklistController.openGuideFor(reqId);
      },
      onToast: (msg) => this.showToast(msg)
    });

    this.checklistController = new ChecklistView(this.views.checklist, {
      onShowOnMap: (catId) => {
        this.switchView('map');
        requestAnimationFrame(() => {
          this.mapController.focusCategory(catId);
        });
      },
      onToast: (msg) => this.showToast(msg)
    });

    this.authController = new AuthController({
      buttonEl: document.getElementById('authHeaderBtn'),
      modalRootEl: document.getElementById('authModalRoot'),
      onToast: (msg) => this.showToast(msg)
    });

    this.dashboardController = new DashboardView(this.views.dashboard, {
      onJumpRegion: (regionId) => {
        const reg = REGION_BY_ID[regionId];
        this.switchView('map');
        if (reg) {
          requestAnimationFrame(() => {
            this.mapController.flyTo(reg.center.x, reg.center.y, reg.zoom);
          });
        }
      },
      onOpenGuide: (reqId) => {
        this.switchView('checklist');
        this.checklistController.openGuideFor(reqId);
      },
      onOpenAuth: () => this.authController.openModal(),
      getAuthUser: () => this.authController.user,
      onToast: (msg) => this.showToast(msg)
    });

    this.bindNav();
    this.updateHUD();
    store.subscribe(() => this.updateHUD());
    this.authController.init().finally(() => {
      this.showOneTimeMigrationNotice();
    });
  }

  showOneTimeMigrationNotice() {
    const NOTICE_KEY = 'leonida_notice_email_removed_v1';
    try {
      if (localStorage.getItem(NOTICE_KEY)) return;
      localStorage.setItem(NOTICE_KEY, '1');
    } catch {
      // If storage is unavailable, still show once this session
    }
    setTimeout(() => {
      this.showToast('email sign in has been removed. please use display name and password', 6500);
    }, 350);
  }

  bindNav() {
    document.querySelectorAll('[data-nav-view]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.switchView(btn.dataset.navView);
      });
    });
  }

  switchView(viewName) {
    if (!this.views[viewName]) return;
    this.activeView = viewName;

    Object.entries(this.views).forEach(([key, el]) => {
      el.classList.toggle('active', key === viewName);
    });

    document.querySelectorAll('[data-nav-view]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.navView === viewName);
    });

    if (viewName === 'map') {
      requestAnimationFrame(() => {
        this.mapController.resizePinsCanvas();
        this.mapController.applyTransform(false);
      });
    }
  }

  updateHUD() {
    const stats = store.getOverallStats();
    const pct = stats.totalPercent;
    this.hudPct.textContent = `${pct.toFixed(1)}%`;
    this.hudSub.textContent = `${stats.completedRequirements}/${stats.totalRequirements} Reqs • ${stats.completedMarkersCount} Pins`;

    // SVG circle circumference for r=16 is ~100.53
    const circumference = 100.53;
    const offset = circumference - (Math.min(100, pct) / 100) * circumference;
    this.hudRing.style.strokeDashoffset = offset.toFixed(2);
  }

  showToast(message, durationMs = 2600) {
    this.toastEl.textContent = message;
    this.toastEl.classList.add('visible');
    clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(() => {
      this.toastEl.classList.remove('visible');
    }, durationMs);
  }
}

async function bootstrap() {
  const mapEl = document.getElementById('viewMap');
  if (mapEl) {
    mapEl.innerHTML = '<div style="display:grid;place-items:center;height:100%;color:#94a3b8;font-size:0.95rem;">Loading verified Leonida map data…</div>';
  }
  try {
    await loadMapMarkers();
    store.rebuildMarkerIndex();
    window.__leonidaApp = new App();
  } catch (err) {
    console.error('Failed to initialize Leonida 100% app:', err);
    if (mapEl) {
      mapEl.innerHTML = `<div style="padding:24px;color:#f87171;">Failed to load map data: ${err?.message || err}</div>`;
    }
  }
}

if (document.readyState === 'loading') {
  window.addEventListener('DOMContentLoaded', bootstrap, { once: true });
} else {
  bootstrap();
}
