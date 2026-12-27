import { REQUIREMENTS, REQUIREMENT_CATEGORIES } from '../data/requirements.js';
import { store } from './store.js';

function formatCount(val, req) {
  if (req.isCurrency) {
    return '$' + Number(val).toLocaleString();
  }
  return Number(val).toLocaleString();
}

export class ChecklistView {
  constructor(container, { onShowOnMap, onToast }) {
    this.container = container;
    this.onShowOnMap = onShowOnMap;
    this.onToast = onToast;

    this.searchQuery = '';
    this.activeCategory = 'all';
    this.statusFilter = 'all'; // all | remaining | completed | strict
    this.expandedIds = new Set(['story_missions', 'gang_operations']);

    this.renderShell();
    this.bindControls();
    this.renderList();

    store.subscribe(() => this.renderList());
  }

  renderShell() {
    this.container.innerHTML = `
      <div class="checklist-page">
        <header class="page-hero">
          <div>
            <h2>100% Completion Checklist &amp; How-To Guides</h2>
            <p class="muted">All 35 official GTA VI requirements for the <strong>"A Long Road"</strong> trophy. Map check-offs sync automatically — expand any item for its full step-by-step How-To guide.</p>
          </div>
          <div class="hero-summary-pills" id="checklistSummaryPills"></div>
        </header>

        <div class="checklist-toolbar">
          <div class="search-box-inline">
            <span class="search-icon">⌕</span>
            <input type="text" id="reqSearchInput" placeholder="Search requirements, tips, or collectibles..." autocomplete="off"/>
          </div>

          <div class="filter-pills-row" id="reqCatFilters">
            <button class="filter-pill active" data-cat="all">All (35)</button>
            ${REQUIREMENT_CATEGORIES.map((c) => `
              <button class="filter-pill" data-cat="${c.id}" style="--fc:${c.color}">${c.shortName} (${c.weight}%)</button>
            `).join('')}
          </div>

          <div class="filter-pills-row" id="reqStatusFilters">
            <button class="filter-pill active" data-status="all">All</button>
            <button class="filter-pill" data-status="remaining">Remaining</button>
            <button class="filter-pill" data-status="completed">Completed</button>
            <button class="filter-pill pill-strict-tab" data-status="strict">★ Strict Only</button>
          </div>
        </div>

        <div class="checklist-sections" id="checklistSections"></div>
      </div>
    `;

    this.els = {
      summaryPills: this.container.querySelector('#checklistSummaryPills'),
      searchInput: this.container.querySelector('#reqSearchInput'),
      sections: this.container.querySelector('#checklistSections')
    };
  }

  bindControls() {
    this.els.searchInput.addEventListener('input', (e) => {
      this.searchQuery = e.target.value.trim().toLowerCase();
      this.renderList();
    });

    this.container.querySelectorAll('#reqCatFilters .filter-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.container.querySelectorAll('#reqCatFilters .filter-pill').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        this.activeCategory = btn.dataset.cat;
        this.renderList();
      });
    });

    this.container.querySelectorAll('#reqStatusFilters .filter-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.container.querySelectorAll('#reqStatusFilters .filter-pill').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        this.statusFilter = btn.dataset.status;
        this.renderList();
      });
    });

    // Event delegation for card actions
    this.els.sections.addEventListener('click', (e) => {
      const toggleGuideBtn = e.target.closest('[data-toggle-guide]');
      if (toggleGuideBtn) {
        const id = toggleGuideBtn.dataset.toggleGuide;
        if (this.expandedIds.has(id)) {
          this.expandedIds.delete(id);
        } else {
          this.expandedIds.add(id);
        }
        this.renderList();
        return;
      }

      const mapBtn = e.target.closest('[data-show-map]');
      if (mapBtn) {
        this.onShowOnMap(mapBtn.dataset.showMap);
        return;
      }

      const stepBtn = e.target.closest('[data-step-req]');
      if (stepBtn) {
        const reqId = stepBtn.dataset.stepReq;
        const delta = Number(stepBtn.dataset.delta);
        const req = REQUIREMENTS.find((r) => r.id === reqId);
        if (!req) return;
        const prog = store.getRequirementProgress(req);
        store.setManualCount(reqId, prog.current + delta);
        return;
      }

      const completeBtn = e.target.closest('[data-complete-req]');
      if (completeBtn) {
        const reqId = completeBtn.dataset.completeReq;
        const req = REQUIREMENTS.find((r) => r.id === reqId);
        if (!req) return;
        store.toggleRequirementComplete(reqId);
        const updated = store.getRequirementProgress(req);
        this.onToast(updated.completed ? `✓ Completed: ${req.title}` : `Reset manual count: ${req.title}`);
        return;
      }

      const syncBtn = e.target.closest('[data-sync-map]');
      if (syncBtn) {
        const reqId = syncBtn.dataset.syncMap;
        store.clearManualCount(reqId);
        this.onToast('Synced back to Interactive Map pins');
      }
    });

    this.els.sections.addEventListener('change', (e) => {
      const input = e.target.closest('input[data-manual-input]');
      if (!input) return;
      store.setManualCount(input.dataset.manualInput, input.value);
    });
  }

  openGuideFor(reqId) {
    this.activeCategory = 'all';
    this.statusFilter = 'all';
    this.searchQuery = '';
    this.els.searchInput.value = '';
    this.container.querySelectorAll('.filter-pill').forEach((b) => b.classList.remove('active'));
    this.container.querySelector('#reqCatFilters [data-cat="all"]')?.classList.add('active');
    this.container.querySelector('#reqStatusFilters [data-status="all"]')?.classList.add('active');

    this.expandedIds.add(reqId);
    this.renderList();

    requestAnimationFrame(() => {
      const card = this.container.querySelector(`[data-req-card="${reqId}"]`);
      if (card) {
        card.scrollIntoView({ behavior: 'smooth', block: 'center' });
        card.classList.add('flash-highlight');
        setTimeout(() => card.classList.remove('flash-highlight'), 1400);
      }
    });
  }

  renderList() {
    const stats = store.getOverallStats();
    this.els.summaryPills.innerHTML = `
      <div class="stat-chip">
        <span class="stat-chip-val">${stats.completedRequirements}/${stats.totalRequirements}</span>
        <span class="stat-chip-lbl">Requirements</span>
      </div>
      <div class="stat-chip strict-chip">
        <span class="stat-chip-val">${stats.strictCompleted}/${stats.strictTotal}</span>
        <span class="stat-chip-lbl">Strict Mandatory</span>
      </div>
    `;

    const filtered = REQUIREMENTS.filter((req) => {
      if (this.activeCategory !== 'all' && req.category !== this.activeCategory) return false;
      const prog = store.getRequirementProgress(req);
      if (this.statusFilter === 'completed' && !prog.completed) return false;
      if (this.statusFilter === 'remaining' && prog.completed) return false;
      if (this.statusFilter === 'strict' && !req.strict) return false;
      if (this.searchQuery) {
        const hay = `${req.title} ${req.summary} ${req.howTo.join(' ')} ${req.tips.join(' ')}`.toLowerCase();
        if (!hay.includes(this.searchQuery)) return false;
      }
      return true;
    });

    if (filtered.length === 0) {
      this.els.sections.innerHTML = `
        <div class="empty-state">
          <p>No requirements match your current filters.</p>
        </div>
      `;
      return;
    }

    const categoriesToShow = REQUIREMENT_CATEGORIES.filter((c) =>
      filtered.some((r) => r.category === c.id)
    );

    this.els.sections.innerHTML = categoriesToShow.map((cat) => {
      const catReqs = filtered.filter((r) => r.category === cat.id);
      const catStats = stats.byCategory[cat.id];
      return `
        <section class="req-section">
          <div class="req-section-header" style="--sc:${cat.color}">
            <div>
              <h3>${cat.name}</h3>
              <p class="muted">${cat.description}</p>
            </div>
            <div class="req-section-meta">
              <span class="weight-pill">${catStats.earnedWeight.toFixed(1)}% / ${cat.weight}%</span>
              <span class="count-pill">${catStats.completedCount}/${catStats.totalCount} done</span>
            </div>
          </div>

          <div class="req-cards-grid">
            ${catReqs.map((req) => this.renderReqCard(req, cat)).join('')}
          </div>
        </section>
      `;
    }).join('');
  }

  renderReqCard(req, cat) {
    const prog = store.getRequirementProgress(req);
    const expanded = this.expandedIds.has(req.id);
    const pctInt = Math.round(prog.pct * 100);
    const step = req.step || 1;
    const extraNote = req.total > req.required
      ? `<span class="skip-note">(${req.total - req.required} skippable of ${req.total.toLocaleString()})</span>`
      : '';

    return `
      <article class="req-card ${prog.completed ? 'is-completed' : ''} ${expanded ? 'is-expanded' : ''}" data-req-card="${req.id}">
        <div class="req-card-top">
          <div class="req-title-block">
            <div class="req-eyebrow">
              <span class="req-num">#${String(req.number).padStart(2, '0')}</span>
              <span class="req-weight" style="color:${cat.color}">+${req.weight}% Weight</span>
              ${req.strict ? '<span class="badge-strict">★ STRICT (0 SKIPS)</span>' : '<span class="badge-flex">Partial Allowed</span>'}
            </div>
            <h4>${req.title}</h4>
            <p class="req-summary">${req.summary}</p>
          </div>

          <button class="req-check-btn ${prog.completed ? 'done' : ''}" data-complete-req="${req.id}" title="Toggle complete">
            ${prog.completed ? '✓ Done' : 'Mark Done'}
          </button>
        </div>

        <div class="req-progress-wrap">
          <div class="req-progress-info">
            <span class="req-progress-numbers">
              <strong>${formatCount(prog.current, req)}</strong> / ${formatCount(req.required, req)} ${req.isCurrency ? '' : req.unit}
              ${extraNote}
            </span>
            <span class="req-pct">${pctInt}%</span>
          </div>
          <div class="progress-track">
            <div class="progress-fill" style="width:${pctInt}%; background:${prog.completed ? '#22c55e' : cat.color}"></div>
          </div>
        </div>

        <div class="req-controls-row">
          <div class="stepper-group">
            <button class="step-btn" data-step-req="${req.id}" data-delta="-${step}" title="Decrease">－</button>
            <input type="number" class="step-input" data-manual-input="${req.id}" min="0" max="${req.total}" step="${step}" value="${prog.current}"/>
            <button class="step-btn" data-step-req="${req.id}" data-delta="${step}" title="Increase">＋</button>
          </div>

          <div class="req-sync-badges">
            ${prog.mapCount > 0 ? `<span class="sync-pill">📍 Map Pins: ${prog.mapCount}</span>` : ''}
            ${prog.hasManual && prog.manualVal > prog.mapCount && req.mapCategory ? `<button class="link-mini" data-sync-map="${req.id}" title="Revert manual count to map pins">↺ Sync Map</button>` : ''}
          </div>

          <div class="req-card-actions">
            ${req.mapCategory ? `<button class="btn-map-jump" data-show-map="${req.mapCategory}">📍 Show on Map</button>` : ''}
            <button class="btn-howto-toggle" data-toggle-guide="${req.id}">
              ${expanded ? 'Hide How-To ▲' : 'How-To Guide ▼'}
            </button>
          </div>
        </div>

        ${expanded ? `
          <div class="req-guide-panel">
            <div class="guide-grid">
              <div class="guide-col">
                <h5>How to Complete</h5>
                <ol class="guide-steps">
                  ${req.howTo.map((stepText) => `<li>${stepText}</li>`).join('')}
                </ol>
              </div>
              <div class="guide-col">
                <h5>Pro Tips &amp; Time-Savers</h5>
                <ul class="guide-tips">
                  ${req.tips.map((tipText) => `<li>${tipText}</li>`).join('')}
                </ul>
                <div class="guide-tracker-path">
                  <span class="path-label">In-Game Tracker:</span>
                  <code>${req.trackingPath}</code>
                </div>
              </div>
            </div>
          </div>
        ` : ''}
      </article>
    `;
  }
}
