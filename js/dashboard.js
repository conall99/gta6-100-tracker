import { REQUIREMENT_CATEGORIES, REQUIREMENTS } from '../data/requirements.js';
import { REGIONS } from '../data/mapData.js';
import { store } from './store.js';

export class DashboardView {
  constructor(container, { onJumpRegion, onOpenGuide, onOpenAuth, getAuthUser, onToast }) {
    this.container = container;
    this.onJumpRegion = onJumpRegion;
    this.onOpenGuide = onOpenGuide;
    this.onOpenAuth = onOpenAuth;
    this.getAuthUser = getAuthUser || (() => null);
    this.onToast = onToast;

    this.render();
    store.subscribe(() => this.render());
    document.addEventListener('leonida:auth-changed', () => this.render());
  }

  render() {
    const stats = store.getOverallStats();
    const is100 = stats.totalPercent >= 100;
    const strictReqs = REQUIREMENTS.filter((r) => r.strict);

    this.container.innerHTML = `
      <div class="dashboard-page">
        <!-- Hero Trophy Banner -->
        <section class="trophy-hero ${is100 ? 'unlocked' : ''}">
          <div class="trophy-badge-wrap">
            <div class="trophy-icon">${is100 ? '🏆' : '🌴'}</div>
          </div>
          <div class="trophy-info">
            <div class="trophy-eyebrow">GTA VI • 100% COMPLETION TRACKER</div>
            <h2>${is100 ? 'A Long Road — 100% UNLOCKED!' : 'Road to 100% — "A Long Road"'}</h2>
            <p class="muted">
              ${is100
                ? 'Congratulations! You have conquered every official requirement across the State of Leonida.'
                : 'Complete all 35 tracked requirements across Story & Tasks (77%), Exploration & Activities (20%), and Discovery (3%). Nothing is missable!'}
            </p>
          </div>
          <div class="trophy-metrics">
            <div class="metric-big">
              <span class="metric-val">${stats.totalPercent.toFixed(1)}%</span>
              <span class="metric-lbl">Total 100%</span>
            </div>
            <div class="metric-big">
              <span class="metric-val">${stats.completedRequirements}<small>/${stats.totalRequirements}</small></span>
              <span class="metric-lbl">Checklist Items</span>
            </div>
            <div class="metric-big">
              <span class="metric-val">${stats.completedMarkersCount}<small>/${stats.totalMarkers}</small></span>
              <span class="metric-lbl">Map Pins Checked</span>
            </div>
          </div>
        </section>

        <!-- Category Weights + Strict Mandatory Grid -->
        <div class="dash-two-col">
          <section class="dash-card">
            <h3>Official Weight Breakdown</h3>
            <p class="muted small">How your 100% completion percentage is calculated in-game.</p>
            <div class="cat-bars">
              ${REQUIREMENT_CATEGORIES.map((c) => {
                const cs = stats.byCategory[c.id];
                const pct = Math.min(100, Math.round((cs.earnedWeight / c.weight) * 100));
                return `
                  <div class="cat-bar-item">
                    <div class="cat-bar-head">
                      <span><strong style="color:${c.color}">${c.name}</strong> (${cs.completedCount}/${cs.totalCount})</span>
                      <span>${cs.earnedWeight.toFixed(1)}% / ${c.weight}%</span>
                    </div>
                    <div class="progress-track">
                      <div class="progress-fill" style="width:${pct}%; background:${c.color}"></div>
                    </div>
                  </div>
                `;
              }).join('')}
            </div>

            <div class="pro-tips-box">
              <h4>Essential 100% Time-Savers</h4>
              <ul>
                <li><strong>No Cheats:</strong> Activating cheats disables saving and blocks "A Long Road".</li>
                <li><strong>WAiNK Early:</strong> Scan unique vehicles from Day 1 to hit 200/277 effortlessly.</li>
                <li><strong>Meditation Trick:</strong> Meditating with both Jason &amp; Lucia counts as +2 per spot!</li>
                <li><strong>Kenton 7/7:</strong> Finish all 7 dive sets for sonar help on all 33 Underwater Discoveries.</li>
                <li><strong>Binoculars Only:</strong> Studying 100/255 animals does NOT require hunting or skinning.</li>
              </ul>
            </div>
          </section>

          <section class="dash-card">
            <div class="dash-card-head">
              <div>
                <h3>★ Strict Mandatory Checklist</h3>
                <p class="muted small">Zero-skip requirements — you must clear 100% of every item below.</p>
              </div>
              <span class="strict-counter">${stats.strictCompleted}/${stats.strictTotal}</span>
            </div>

            <div class="strict-list">
              ${strictReqs.map((r) => {
                const p = store.getRequirementProgress(r);
                return `
                  <button class="strict-row ${p.completed ? 'done' : ''}" data-open-guide="${r.id}">
                    <span class="strict-status">${p.completed ? '✓' : '○'}</span>
                    <span class="strict-name">${r.title}</span>
                    <span class="strict-prog">${p.current}/${p.required}</span>
                  </button>
                `;
              }).join('')}
            </div>
          </section>
        </div>

        <!-- Leonida Regions Completion -->
        <section class="dash-card">
          <h3>Leonida Region Progress</h3>
          <p class="muted small">Click any region to fly straight there on the Interactive Map.</p>
          <div class="regions-grid">
            ${REGIONS.map((reg) => {
              const rs = stats.byRegion[reg.id];
              const pct = rs.total > 0 ? Math.round((rs.completed / rs.total) * 100) : 0;
              return `
                <button class="region-card" data-jump-region="${reg.id}" style="--rc:${reg.color}">
                  <div class="region-card-top">
                    <h4>${reg.name}</h4>
                    <span class="region-pct">${pct}%</span>
                  </div>
                  <p class="region-desc">${reg.description}</p>
                  <div class="progress-track">
                    <div class="progress-fill" style="width:${pct}%; background:${reg.color}"></div>
                  </div>
                  <div class="region-foot">
                    <span>${rs.completed} / ${rs.total} map pins</span>
                    <span class="region-cta">Fly to Map →</span>
                  </div>
                </button>
              `;
            }).join('')}
          </div>
        </section>

        <!-- Save Data Management -->
        <section class="dash-card save-card">
          <div>
            <h3>Cloud Sync &amp; Progress Backup</h3>
            <p class="muted small">
              ${this.getAuthUser()
                ? `Signed in as <strong>${this.getAuthUser().displayName}</strong> (${this.getAuthUser().email}) — progress syncs automatically to the cloud.`
                : 'Currently saving locally in this browser. Sign in to store your progress in the cloud across devices, or export a JSON backup anytime.'}
            </p>
          </div>
          <div class="save-actions">
            <button class="btn-primary" id="btnDashAuth">${this.getAuthUser() ? '☁ Manage Cloud Account' : '👤 Sign In / Cloud Sync'}</button>
            <button class="btn-secondary" id="btnExportSave">⬇ Export JSON</button>
            <label class="btn-secondary file-btn">
              ⬆ Import JSON
              <input type="file" id="inputImportSave" accept=".json,application/json" hidden/>
            </label>
            <button class="btn-danger" id="btnResetAll">Reset All Progress</button>
          </div>
        </section>

        <!-- Data Attribution (CC BY 4.0) -->
        <section class="dash-card attribution-card">
          <p class="muted small">
            Verified Leonida pin coordinates and item names adapted from
            <a href="https://github.com/fbritoferreira/gta6" target="_blank" rel="noopener noreferrer">Open GTA 6 Map (fbritoferreira)</a>,
            licensed under <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener noreferrer">CC BY 4.0</a>
            (calibrated to the official Visit Leonida HD map and integrated with the 100% completion tracker).
          </p>
        </section>
      </div>
    `;

    this.container.querySelectorAll('[data-jump-region]').forEach((btn) => {
      btn.addEventListener('click', () => this.onJumpRegion(btn.dataset.jumpRegion));
    });

    this.container.querySelectorAll('[data-open-guide]').forEach((btn) => {
      btn.addEventListener('click', () => this.onOpenGuide(btn.dataset.openGuide));
    });

    this.container.querySelector('#btnDashAuth')?.addEventListener('click', () => {
      if (this.onOpenAuth) this.onOpenAuth();
    });

    this.container.querySelector('#btnExportSave').addEventListener('click', () => {
      const blob = new Blob([store.exportJSON()], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `leonida-100-save-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
      this.onToast('Exported Leonida 100% save backup');
    });

    this.container.querySelector('#inputImportSave').addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          store.importJSON(String(reader.result));
          this.onToast('Save file imported successfully!');
        } catch (err) {
          this.onToast(`Import failed: ${err.message}`);
        }
      };
      reader.readAsText(file);
    });

    this.container.querySelector('#btnResetAll').addEventListener('click', () => {
      if (confirm('Reset ALL checked map pins, custom waypoints, and 100% checklist progress? This cannot be undone.')) {
        store.resetAll();
        this.onToast('All progress reset to 0%');
      }
    });
  }
}
