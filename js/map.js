import { MAP_WIDTH, MAP_HEIGHT, HD_TILE_GRID, REGIONS, AREA_LABELS, MAP_CATEGORIES, MAP_MARKERS, getGridRef } from '../data/mapData.js';
import { REQUIREMENTS } from '../data/requirements.js';
import { store } from './store.js';

// Crisp inline SVG glyphs for sidebar & inspector badges
export const CATEGORY_GLYPHS = {
  skull: '<path d="M12 3a7 7 0 0 0-7 7c0 2.6 1.4 4.8 3.5 6v2h7v-2c2.1-1.2 3.5-3.4 3.5-6a7 7 0 0 0-7-7zm-2.5 8a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3zm5 0a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3z"/>',
  bank: '<path d="M12 3L2 8v2h20V8L12 3zm-7 9v7H3v2h18v-2h-2v-7h-2v7h-3v-7h-4v7H7v-7H5z"/>',
  dollar: '<path d="M11.8 10.9c-2.27-.59-3-1.2-3-2.15 0-1.09 1.01-1.85 2.7-1.85 1.78 0 2.44.85 2.5 2.1h2.21c-.07-1.72-1.12-3.3-3.21-3.81V3h-3v2.16c-1.94.42-3.5 1.68-3.5 3.61 0 2.31 1.91 3.46 4.7 4.13 2.5.6 3 1.48 3 2.41 0 .69-.49 1.79-2.7 1.79-2.06 0-2.87-.92-2.98-2.1h-2.2c.12 2.19 1.76 3.42 3.68 3.83V21h3v-2.15c1.95-.37 3.5-1.5 3.5-3.55 0-2.84-2.43-3.81-4.7-4.4z"/>',
  gem: '<path d="M19 3H5L2 9l10 12L22 9l-3-6zm-7 14.5L5.2 9.5h13.6L12 17.5z"/>',
  store: '<path d="M4 4h16v2H4V4zm1 3h14l1 5v2h-1v6h-2v-6h-4v6H5v-6H4v-2l1-5zm2 7v4h4v-4H7z"/>',
  fence: '<path d="M12 2L4 5v6.09c0 5.05 3.41 9.76 8 10.91 4.59-1.15 8-5.86 8-10.91V5l-8-3zm-1 14l-3.5-3.5 1.41-1.41L11 13.17l4.59-4.59L17 10l-6 6z"/>',
  flag: '<path d="M6 3v18h2v-7h5.5l.8 2H20V6h-5.5l-.8-2H6z"/>',
  trophy: '<path d="M19 5h-2V3H7v2H5c-1.1 0-2 .9-2 2v1c0 2.55 1.92 4.63 4.39 4.94A5.01 5.01 0 0 0 11 15.9V19H7v2h10v-2h-4v-3.1a5.01 5.01 0 0 0 3.61-2.96C19.08 12.63 21 10.55 21 8V7c0-1.1-.9-2-2-2zM5 8V7h2v3.82C5.84 10.4 5 9.3 5 8zm14 0c0 1.3-.84 2.4-2 2.82V7h2v1z"/>',
  drone: '<path d="M5 4a2 2 0 1 0 0 4 2 2 0 0 0 0-4zm14 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM5 16a2 2 0 1 0 0 4 2 2 0 0 0 0-4zm14 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM8 8l2 2h4l2-2 1.4 1.4-2 2v1.2l2 2L16 16l-2-2h-4l-2 2-1.4-1.4 2-2v-1.2l-2-2L8 8z"/>',
  target: '<path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm0 18a8 8 0 1 1 8-8 8 8 0 0 1-8 8zm0-14a6 6 0 1 0 6 6 6 6 0 0 0-6-6zm0 10a4 4 0 1 1 4-4 4 4 0 0 1-4 4zm0-6a2 2 0 1 0 2 2 2 2 0 0 0-2-2z"/>',
  ramp: '<path d="M3 19h18v-2H8.5L21 7.5 19.8 6 3 18.5V19z"/>',
  anchor: '<path d="M12 2a3 3 0 0 0-1 5.83V10H8v2h3v6.93A6.01 6.01 0 0 1 6.17 14H8l-3-3-3 3h2.1A8.01 8.01 0 0 0 12 22a8.01 8.01 0 0 0 7.9-8H22l-3-3-3 3h1.83A6.01 6.01 0 0 1 13 18.93V12h3v-2h-3V7.83A3 3 0 0 0 12 2zm0 2a1 1 0 1 1 0 2 1 1 0 0 1 0-2z"/>',
  flamingo: '<path d="M14.5 3c-1.9 0-3.2 1.4-3.2 3.2 0 .9.3 1.7.8 2.4L9 12.2c-1.6.4-2.8 1.8-2.8 3.5 0 2 1.6 3.5 3.6 3.5h1.2V22h2v-2.8h1.5v2.8h2v-3.5c1.5-.8 2.5-2.3 2.5-4.1 0-2.5-2-4.5-4.5-4.5-.5 0-1 .1-1.4.2l1.6-1.8c.4-.4.6-1 .6-1.6 0-.7.4-1.2 1-1.2.5 0 .9.3 1.1.8l1.6-.9C17.4 3.9 16.1 3 14.5 3z"/>',
  card: '<path d="M6 3h12a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zm6 5l-3 4 3 4 3-4-3-4z"/>',
  book: '<path d="M18 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2zM9 4h2v5l-1-.75L9 9V4zm9 16H6V4h1v9l3-2.25L13 13V4h5v16z"/>',
  compass: '<path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm2.2 12.2L7 17l2.8-7.2L17 7l-2.8 7.2z"/>',
  paw: '<circle cx="8" cy="9" r="2"/><circle cx="16" cy="9" r="2"/><circle cx="11" cy="6.5" r="1.8"/><circle cx="13" cy="6.5" r="1.8"/><path d="M12 11c-2.6 0-5 2.2-5 4.8 0 1.4 1.1 2.2 2.5 2.2 1 0 1.7-.4 2.5-.4s1.5.4 2.5.4c1.4 0 2.5-.8 2.5-2.2 0-2.6-2.4-4.8-5-4.8z"/>',
  music: '<path d="M12 3v10.55A4 4 0 1 0 14 17V7h4V3h-6z"/>',
  camera: '<path d="M9 4L7.17 6H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-3.17L15 4H9zm3 13a4 4 0 1 1 4-4 4 4 0 0 1-4 4z"/>',
  lotus: '<path d="M12 4c-2 2.5-3 5-3 7.5 0 2.2 1.3 4.2 3 5.5 1.7-1.3 3-3.3 3-5.5C15 9 14 6.5 12 4zm-6 6c-.5 2.8.8 5.8 3.6 7.4C7 17 5 15.2 4 12.5c.6-1 1.3-1.8 2-2.5zm12 0c.7.7 1.4 1.5 2 2.5-1 2.7-3 4.5-5.6 4.9 2.8-1.6 4.1-4.6 3.6-7.4z"/>',
  pool: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="10.2" r="2.2" fill="#070b14"/><circle cx="12" cy="14.5" r="2.6" fill="#070b14"/>',
  golf: '<path d="M10 3v14H8v2h8v-2h-4v-6l7-4-9-4z"/>',
  gamepad: '<path d="M6 7h12a4 4 0 0 1 3.9 4.9l-1 4.2A2.5 2.5 0 0 1 18.5 18c-1.1 0-2-.7-2.4-1.7L15.3 15H8.7l-.8 1.3A2.5 2.5 0 0 1 5.5 18a2.5 2.5 0 0 1-2.4-1.9l-1-4.2A4 4 0 0 1 6 7zm2 3v2H6v2h2v2h2v-2h2v-2h-2v-2H8zm7.5 1a1 1 0 1 0 0 2 1 1 0 0 0 0-2zm2 2a1 1 0 1 0 0 2 1 1 0 0 0 0-2z"/>',
  basketball: '<path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm0 2c1.7 0 3.3.5 4.6 1.5A8 8 0 0 1 13 11V4h-2v7a8 8 0 0 1-3.6-5.5A7.9 7.9 0 0 1 12 4zm-8 8c0-.7.1-1.3.2-2a10 10 0 0 0 5.8 3v6.8A8 8 0 0 1 4 12zm9 7.9V13a10 10 0 0 0 5.8-3c.1.7.2 1.3.2 2a8 8 0 0 1-6 7.9z"/>',
  meteor: '<path d="M21 3l-6.5 2.5L12 3l-1 3.5-7 7a5 5 0 1 0 7.07 7.07l7-7L21 12l-2.5-2.5L21 3zM7.5 18.5a2 2 0 1 1 0-4 2 2 0 0 1 0 4z"/>',
  coin: '<path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm0 16a6 6 0 1 1 0-12 6 6 0 0 1 0 12zm0-9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z"/>',
  bottle: '<path d="M10 2h4v3l2 4v11a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2V9l2-4V2zm0 9v7h4v-7h-4z"/>',
  art: '<path d="M12 3a9 9 0 0 0 0 18c1.1 0 2-.9 2-2 0-.5-.2-1-.5-1.3-.3-.4-.5-.8-.5-1.2 0-1.1.9-2 2-2h2.3A4.7 4.7 0 0 0 21 9.8C21 6 16.9 3 12 3zm-4.5 9a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3zm3-4a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3zm5 0a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3zm3 4a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3z"/>',
  box: '<path d="M21 8l-9-5-9 5v8l9 5 9-5V8zm-9-2.7L18.1 8 12 11.4 5.9 8 12 5.3zM5 10.1l6 3.3v5.9l-6-3.3v-5.9zm14 5.9l-6 3.3v-5.9l6-3.3v5.9z"/>',
  shirt: '<path d="M16 3l5 3-2 4-2-1v12H7V9L5 10 3 6l5-3a4 4 0 0 0 8 0z"/>',
  star: '<path d="M12 2l2.9 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l7.1-1.01L12 2z"/>',
  home: '<path d="M12 3l9 8h-3v9h-5v-6h-2v6H6v-9H3l9-8z"/>',
  pin: '<path d="M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z"/>'
};

const CAT_BY_ID = Object.fromEntries(MAP_CATEGORIES.map((c) => [c.id, c]));
const REGION_BY_ID = Object.fromEntries(REGIONS.map((r) => [r.id, r]));
const REQ_BY_ID = Object.fromEntries(REQUIREMENTS.map((r) => [r.id, r]));

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// Official GTA VI Leonida HD Map + Toggleable Tactical Grid Overlay
function buildLeonidaMapLayer() {
  const cols = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];
  const colW = MAP_WIDTH / 8;
  const rowH = MAP_HEIGHT / 10;

  let gridLines = '';
  for (let c = 1; c < 8; c++) {
    gridLines += `<line x1="${c * colW}" y1="0" x2="${c * colW}" y2="${MAP_HEIGHT}"/>`;
  }
  for (let r = 1; r < 10; r++) {
    gridLines += `<line x1="0" y1="${r * rowH}" x2="${MAP_WIDTH}" y2="${r * rowH}"/>`;
  }

  let gridLabels = '';
  cols.forEach((letter, i) => {
    gridLabels += `<text x="${i * colW + colW / 2}" y="44" text-anchor="middle">${letter}</text>`;
  });
  for (let r = 0; r < 10; r++) {
    gridLabels += `<text x="28" y="${r * rowH + rowH / 2}">${r + 1}</text>`;
  }

  return `
    <img class="leonida-map-img" id="leonidaBaseImg" src="assets/leonida-clean.jpg" alt="GTA VI Leonida Interactive Map" width="${MAP_WIDTH}" height="${MAP_HEIGHT}" draggable="false"/>
    <div class="hd-tile-layer" id="hdTileLayer"></div>
    <svg class="leonida-grid-overlay" viewBox="0 0 ${MAP_WIDTH} ${MAP_HEIGHT}" width="${MAP_WIDTH}" height="${MAP_HEIGHT}" xmlns="http://www.w3.org/2000/svg">
      <g stroke="rgba(255,255,255,0.18)" stroke-width="2" stroke-dasharray="10 10">${gridLines}</g>
      <g fill="rgba(255,255,255,0.62)" font-family="ui-monospace, monospace" font-size="30" font-weight="800">${gridLabels}</g>
    </svg>
  `;
}

export class InteractiveMap {
  constructor(container, { onOpenGuide, onToast }) {
    this.container = container;
    this.onOpenGuide = onOpenGuide;
    this.onToast = onToast;

    this.scale = 0.25;
    this.minScale = 0.14;
    this.maxScale = 5.2;
    this.hdThreshold = 0.68;
    this.loadedTiles = new Map();
    this._activeTileFolder = null;
    this._tileRaf = null;
    this._animRaf = null;
    this.tx = 0;
    this.ty = 0;

    this.selectedMarkerId = null;
    this.selectedCustomId = null;
    this.nearbyMarkers = [];
    this.hoveredHit = null;
    this.addingCustomPin = false;
    this.sidebarOpen = window.innerWidth >= 960;

    this.isDragging = false;
    this.dragMoved = false;
    this.pointerStart = { x: 0, y: 0, tx: 0, ty: 0 };
    this.activePointers = new Map();
    this.pinchStartDist = 0;
    this.pinchStartScale = 1;

    // Pre-filtered list of currently visible markers for ultra-fast canvas drawing & hit-testing
    this.visibleMarkers = [];

    this.renderShell();
    this.bindEvents();
    this.resizePinsCanvas();
    this.fitMapToViewport();
    this.renderFilters();
    this.renderMarkers();

    store.subscribe(() => {
      this.syncVisualOptions();
      this.renderFilters();
      this.renderMarkers();
      if (this.selectedMarkerId) {
        this.renderInspector(this.selectedMarkerId);
      } else if (this.selectedCustomId) {
        this.renderCustomInspector(this.selectedCustomId);
      }
    });
  }

  renderShell() {
    this.container.innerHTML = `
      <div class="map-layout">
        <!-- Left Filter Drawer -->
        <aside class="map-sidebar ${this.sidebarOpen ? 'open' : ''}" id="mapSidebar">
          <div class="map-sidebar-header">
            <div class="map-search-wrap">
              <span class="search-icon">⌕</span>
              <input type="text" id="mapSearchInput" class="map-search-input" placeholder="Search Hyde Island, meteorites, cards..." autocomplete="off"/>
              <button class="search-clear hidden" id="mapSearchClear" title="Clear">×</button>
            </div>
            <button class="icon-btn mobile-close-sidebar" id="closeSidebarBtn" title="Close filters">✕</button>
          </div>

          <div class="map-search-results hidden" id="mapSearchResults"></div>

          <div class="map-quick-actions">
            <button class="pill-btn" id="btnShowAll">All</button>
            <button class="pill-btn" id="btnHideAll">None</button>
            <button class="pill-btn pill-strict" id="btnStrictOnly" title="Show only Mandatory Strict 100% categories">★ Strict</button>
            <button class="pill-btn" id="btn100Only" title="Show all 100% completion categories">100%</button>
            <button class="pill-btn" id="btnCollectiblesOnly" title="Show all Collectibles (including Meteorites & Cards)">Collect</button>
          </div>

          <div class="map-toggles-row">
            <label class="toggle-chip">
              <input type="checkbox" id="chkHideCompleted"/>
              <span>Hide Done</span>
            </label>
            <label class="toggle-chip" title="Dynamic area names that scale down as you zoom in">
              <input type="checkbox" id="chkAreaLabels" checked/>
              <span>Area Names</span>
            </label>
            <label class="toggle-chip">
              <input type="checkbox" id="chkRegionLabels"/>
              <span>Grid</span>
            </label>
            <label class="toggle-chip" title="Switch between Clean text-free map and Classic Visit Leonida printed map">
              <input type="checkbox" id="chkClassicMap"/>
              <span>Classic Map</span>
            </label>
          </div>

          <div class="map-category-list" id="mapCategoryList"></div>
        </aside>

        <!-- Main Map Viewport -->
        <div class="map-stage-wrap">
          <!-- Top Floating Region Jump Bar + Filter Toggle -->
          <div class="map-topbar">
            <button class="floating-btn filter-toggle-btn" id="toggleSidebarBtn">
              <span>☰ Filters</span>
              <span class="badge-mini" id="visiblePinsCount">0</span>
            </button>

            <div class="region-pills">
              ${REGIONS.map((r) => `<button class="region-pill" data-region="${r.id}" style="--rc:${r.color}">${r.shortName}</button>`).join('')}
            </div>

            <button class="floating-btn add-pin-btn" id="btnAddCustomPin" title="Click map to place a custom note waypoint">
              ＋ Custom Pin
            </button>
          </div>

          <!-- Custom Pin Drop Banner -->
          <div class="drop-pin-banner hidden" id="dropPinBanner">
            <span>📍 Tap anywhere on Leonida to place your custom waypoint</span>
            <button class="pill-btn" id="cancelDropPinBtn">Cancel</button>
          </div>

          <!-- Interactive Pan/Zoom Viewport -->
          <div class="map-viewport" id="mapViewport">
            <div class="map-canvas" id="mapCanvas" style="width:${MAP_WIDTH}px; height:${MAP_HEIGHT}px;">
              ${buildLeonidaMapLayer()}
            </div>
            <!-- High-FPS retina canvas layer for all 8,400+ verified pins -->
            <canvas class="map-pins-canvas" id="mapPinsCanvas"></canvas>
          </div>

          <!-- Bottom-Right Zoom Controls -->
          <div class="map-controls-br">
            <div class="hd-badge hidden" id="hdBadge" title="Native Ultra-HD tiles active">ULTRA HD</div>
            <button class="zoom-btn" id="btnZoomIn" title="Zoom in">＋</button>
            <button class="zoom-btn" id="btnZoomOut" title="Zoom out">－</button>
            <button class="zoom-btn" id="btnResetView" title="Reset view">⌖</button>
          </div>

          <div class="map-hint-bl">
            Verified Leonida data • Click pin to inspect • <strong>Shift+Click</strong> instant complete
          </div>

          <!-- Pin Inspector Floating Card -->
          <div class="pin-inspector hidden" id="pinInspector"></div>

          <!-- Custom Pin Modal -->
          <div class="custom-pin-modal hidden" id="customPinModal">
            <div class="custom-pin-card">
              <h3>Drop Custom Waypoint</h3>
              <p class="muted" id="customPinCoords"></p>
              <label class="field-label">Name
                <input type="text" id="customPinName" placeholder="e.g. Rare Vehicle Spawn" maxlength="60"/>
              </label>
              <label class="field-label">Notes
                <textarea id="customPinNote" rows="3" placeholder="Any tips, time of day, or reminder..."></textarea>
              </label>
              <div class="modal-actions">
                <button class="btn-secondary" id="customPinCancel">Cancel</button>
                <button class="btn-primary" id="customPinSave">Save Pin</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;

    this.els = {
      sidebar: this.container.querySelector('#mapSidebar'),
      viewport: this.container.querySelector('#mapViewport'),
      canvas: this.container.querySelector('#mapCanvas'),
      baseImg: this.container.querySelector('#leonidaBaseImg'),
      pinsCanvas: this.container.querySelector('#mapPinsCanvas'),
      hdTileLayer: this.container.querySelector('#hdTileLayer'),
      hdBadge: this.container.querySelector('#hdBadge'),
      categoryList: this.container.querySelector('#mapCategoryList'),
      inspector: this.container.querySelector('#pinInspector'),
      searchInput: this.container.querySelector('#mapSearchInput'),
      searchClear: this.container.querySelector('#mapSearchClear'),
      searchResults: this.container.querySelector('#mapSearchResults'),
      visiblePinsCount: this.container.querySelector('#visiblePinsCount'),
      chkHideCompleted: this.container.querySelector('#chkHideCompleted'),
      chkAreaLabels: this.container.querySelector('#chkAreaLabels'),
      chkRegionLabels: this.container.querySelector('#chkRegionLabels'),
      chkClassicMap: this.container.querySelector('#chkClassicMap'),
      dropPinBanner: this.container.querySelector('#dropPinBanner'),
      customPinModal: this.container.querySelector('#customPinModal'),
      customPinCoords: this.container.querySelector('#customPinCoords'),
      customPinName: this.container.querySelector('#customPinName'),
      customPinNote: this.container.querySelector('#customPinNote'),
      btnAddCustomPin: this.container.querySelector('#btnAddCustomPin')
    };

    this.pinsCtx = this.els.pinsCanvas.getContext('2d');
    this.syncVisualOptions();
  }

  syncVisualOptions() {
    const s = store.state;
    const showAreas = s.showAreaLabels !== false;
    const useClassic = Boolean(s.useClassicMap);

    this.els.chkHideCompleted.checked = Boolean(s.hideCompleted);
    if (this.els.chkAreaLabels) this.els.chkAreaLabels.checked = showAreas;
    this.els.chkRegionLabels.checked = Boolean(s.showRegionLabels);
    if (this.els.chkClassicMap) this.els.chkClassicMap.checked = useClassic;

    const gridEl = this.els.canvas.querySelector('.leonida-grid-overlay');
    if (gridEl) gridEl.style.display = s.showRegionLabels ? '' : 'none';

    const targetBase = useClassic ? 'assets/leonida-map.jpg' : 'assets/leonida-clean.jpg';
    const targetTileFolder = useClassic ? 'assets/tiles' : 'assets/tiles-clean';

    if (this.els.baseImg && this.els.baseImg.getAttribute('src') !== targetBase) {
      this.els.baseImg.setAttribute('src', targetBase);
    }
    if (this._activeTileFolder !== targetTileFolder) {
      this._activeTileFolder = targetTileFolder;
      // Clear cached HD tiles when switching base map style
      for (const img of this.loadedTiles.values()) {
        img.remove();
      }
      this.loadedTiles.clear();
      this.scheduleTileUpdate();
    }
    this.drawPinsCanvas();
  }

  resizePinsCanvas() {
    const rect = this.els.viewport.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.vpWidth = rect.width;
    this.vpHeight = rect.height;
    this.dpr = dpr;
    this.els.pinsCanvas.width = Math.round(rect.width * dpr);
    this.els.pinsCanvas.height = Math.round(rect.height * dpr);
    this.els.pinsCanvas.style.width = `${rect.width}px`;
    this.els.pinsCanvas.style.height = `${rect.height}px`;
    this.drawPinsCanvas();
  }

  cancelAnimation() {
    if (this._animRaf) {
      cancelAnimationFrame(this._animRaf);
      this._animRaf = null;
    }
  }

  animateTo(targetTx, targetTy, targetScale, durationMs = 320) {
    this.cancelAnimation();
    const startTx = this.tx;
    const startTy = this.ty;
    const startScale = this.scale;
    const t0 = performance.now();

    const step = (now) => {
      const p = Math.min(1, (now - t0) / durationMs);
      const ease = 1 - Math.pow(1 - p, 3);
      this.tx = startTx + (targetTx - startTx) * ease;
      this.ty = startTy + (targetTy - startTy) * ease;
      this.scale = startScale + (targetScale - startScale) * ease;
      this.applyTransform(false);
      if (p < 1) {
        this._animRaf = requestAnimationFrame(step);
      } else {
        this._animRaf = null;
      }
    };
    this._animRaf = requestAnimationFrame(step);
  }

  applyTransform(animate = false) {
    if (animate) {
      this.animateTo(this.tx, this.ty, this.scale);
      return;
    }
    this.els.canvas.style.transform = `translate3d(${this.tx}px, ${this.ty}px, 0) scale(${this.scale})`;
    this.drawPinsCanvas();
    this.scheduleTileUpdate();
  }

  scheduleTileUpdate() {
    if (this._tileRaf) return;
    this._tileRaf = requestAnimationFrame(() => {
      this._tileRaf = null;
      this.updateVisibleTiles();
    });
  }

  // Dynamically load ONLY the native Ultra-HD tiles visible in the current viewport when zoomed in
  updateVisibleTiles() {
    if (!this.els.hdTileLayer) return;
    const active = this.scale >= this.hdThreshold;
    this.els.hdBadge?.classList.toggle('hidden', !active);
    this.els.hdTileLayer.classList.toggle('active', active);
    if (!active) return;

    const rect = this.els.viewport.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const minX = Math.max(0, -this.tx / this.scale);
    const minY = Math.max(0, -this.ty / this.scale);
    const maxX = Math.min(MAP_WIDTH, (rect.width - this.tx) / this.scale);
    const maxY = Math.min(MAP_HEIGHT, (rect.height - this.ty) / this.scale);

    const { cols, rows } = HD_TILE_GRID;
    const tileW = MAP_WIDTH / cols;
    const tileH = MAP_HEIGHT / rows;

    const cStart = Math.max(0, Math.floor(minX / tileW));
    const cEnd = Math.min(cols - 1, Math.floor(maxX / tileW));
    const rStart = Math.max(0, Math.floor(minY / tileH));
    const rEnd = Math.min(rows - 1, Math.floor(maxY / tileH));

    const needed = new Set();
    for (let r = rStart; r <= rEnd; r++) {
      for (let c = cStart; c <= cEnd; c++) {
        const key = `${r}_${c}`;
        needed.add(key);
        if (!this.loadedTiles.has(key)) {
          const img = document.createElement('img');
          img.className = 'hd-tile';
          img.draggable = false;
          img.decoding = 'async';
          img.alt = '';
          img.style.left = `${(c * tileW).toFixed(2)}px`;
          img.style.top = `${(r * tileH).toFixed(2)}px`;
          img.style.width = `${(tileW + 0.6).toFixed(2)}px`;
          img.style.height = `${(tileH + 0.6).toFixed(2)}px`;
          img.addEventListener('load', () => img.classList.add('loaded'), { once: true });
          const folder = this._activeTileFolder || 'assets/tiles-clean';
          img.src = `${folder}/r${r}_c${c}.jpg`;
          this.els.hdTileLayer.appendChild(img);
          this.loadedTiles.set(key, img);
        }
      }
    }

    if (this.loadedTiles.size > 18) {
      for (const [key, img] of this.loadedTiles.entries()) {
        if (!needed.has(key)) {
          img.remove();
          this.loadedTiles.delete(key);
        }
      }
    }
  }

  fitMapToViewport(animate = false) {
    const rect = this.els.viewport.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const scaleX = rect.width / MAP_WIDTH;
    const scaleY = rect.height / MAP_HEIGHT;
    const nextScale = Math.max(this.minScale, Math.min(1.0, Math.min(scaleX, scaleY) * 0.98));
    const nextTx = (rect.width - MAP_WIDTH * nextScale) / 2;
    const nextTy = (rect.height - MAP_HEIGHT * nextScale) / 2;
    if (animate) {
      this.animateTo(nextTx, nextTy, nextScale);
    } else {
      this.scale = nextScale;
      this.tx = nextTx;
      this.ty = nextTy;
      this.applyTransform(false);
    }
  }

  flyTo(x, y, targetScale = 1.0) {
    const rect = this.els.viewport.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const nextScale = Math.max(this.minScale, Math.min(this.maxScale, targetScale));
    const nextTx = rect.width / 2 - x * nextScale;
    const nextTy = rect.height / 2 - y * nextScale;
    this.animateTo(nextTx, nextTy, nextScale);
  }

  zoomAt(factor, clientX, clientY) {
    this.cancelAnimation();
    const rect = this.els.viewport.getBoundingClientRect();
    const px = clientX - rect.left;
    const py = clientY - rect.top;

    const prevScale = this.scale;
    const nextScale = Math.max(this.minScale, Math.min(this.maxScale, prevScale * factor));
    if (nextScale === prevScale) return;

    const mapX = (px - this.tx) / prevScale;
    const mapY = (py - this.ty) / prevScale;

    this.scale = nextScale;
    this.tx = px - mapX * nextScale;
    this.ty = py - mapY * nextScale;
    this.applyTransform(false);
  }

  // Hit-test visible pins & custom markers near viewport point (vx, vy)
  hitTestPins(vx, vy, hitRadius = 18) {
    const hits = [];
    const r2 = hitRadius * hitRadius;

    // Check custom user pins first
    for (const cm of store.state.customMarkers) {
      const sx = cm.x * this.scale + this.tx;
      const sy = cm.y * this.scale + this.ty;
      const d2 = (sx - vx) ** 2 + (sy - vy) ** 2;
      if (d2 <= r2) {
        hits.push({ type: 'custom', item: cm, d2 });
      }
    }

    for (const m of this.visibleMarkers) {
      const sx = m.x * this.scale + this.tx;
      const sy = m.y * this.scale + this.ty;
      const d2 = (sx - vx) ** 2 + (sy - vy) ** 2;
      if (d2 <= r2) {
        hits.push({ type: 'marker', item: m, d2 });
      }
    }

    hits.sort((a, b) => a.d2 - b.d2);
    return hits;
  }

  // High-FPS canvas renderer for all visible markers + custom waypoints
  drawPinsCanvas() {
    const ctx = this.pinsCtx;
    if (!ctx || !this.vpWidth || !this.vpHeight) return;

    const dpr = this.dpr || 1;
    const vw = this.vpWidth;
    const vh = this.vpHeight;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, vw, vh);

    const scale = this.scale;
    const tx = this.tx;
    const ty = this.ty;
    const pad = 24;

    // 1. Draw dynamic zoom-responsive Area Names UNDERNEATH pins
    //    Text scales DOWN smoothly as you zoom in so it never blocks streets or markers!
    if (store.state.showAreaLabels !== false && !store.state.useClassicMap) {
      this.drawAreaLabels(ctx, scale, tx, ty, vw, vh);
    }

    // Adaptive pin size: compact when thousands of pins are zoomed out, crisp full badges when zoomed in
    const manyPins = this.visibleMarkers.length > 900 && scale < 0.7;
    const baseR = manyPins
      ? Math.max(5.5, Math.min(10, 5 + scale * 8))
      : Math.max(8, Math.min(13.5, 7.5 + scale * 5.5));
    const showGlyphs = baseR >= 9.5;

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    let selectedDraw = null;

    for (let i = 0; i < this.visibleMarkers.length; i++) {
      const m = this.visibleMarkers[i];
      const sx = m.x * scale + tx;
      if (sx < -pad || sx > vw + pad) continue;
      const sy = m.y * scale + ty;
      if (sy < -pad || sy > vh + pad) continue;

      const isSelected = this.selectedMarkerId === m.id;
      if (isSelected) {
        selectedDraw = { type: 'marker', item: m, sx, sy };
        continue; // draw selected last on top
      }

      const cat = CAT_BY_ID[m.category];
      const status = store.getMarkerStatus(m);
      const r = m.isLargeBank ? baseR + 2 : baseR;

      ctx.save();
      if (status === 'complete') ctx.globalAlpha = 0.45;

      // Dark halo + colored ring
      ctx.beginPath();
      ctx.arc(sx, sy, r, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(7, 11, 20, 0.9)';
      ctx.fill();
      ctx.lineWidth = m.isLargeBank ? 2.4 : 1.9;
      ctx.strokeStyle = cat ? cat.color : '#ffffff';
      ctx.stroke();

      if (showGlyphs && cat?.glyph) {
        ctx.font = `${Math.round(r * 1.05)}px system-ui, "Apple Color Emoji", "Segoe UI Emoji", sans-serif`;
        ctx.fillStyle = cat.color;
        ctx.fillText(cat.glyph, sx, sy + 0.5);
      } else {
        ctx.beginPath();
        ctx.arc(sx, sy, Math.max(2.2, r * 0.42), 0, Math.PI * 2);
        ctx.fillStyle = cat ? cat.color : '#ffffff';
        ctx.fill();
      }

      // Completion checkmark dot
      if (status === 'complete') {
        ctx.globalAlpha = 1;
        ctx.beginPath();
        ctx.arc(sx + r * 0.68, sy - r * 0.68, 4.5, 0, Math.PI * 2);
        ctx.fillStyle = '#22c55e';
        ctx.fill();
        ctx.strokeStyle = '#070b14';
        ctx.lineWidth = 1.2;
        ctx.stroke();
      } else if (status === 'partial') {
        ctx.beginPath();
        ctx.arc(sx + r * 0.68, sy - r * 0.68, 4.2, 0, Math.PI * 2);
        ctx.fillStyle = '#fbbf24';
        ctx.fill();
      }

      ctx.restore();
    }

    // Draw custom user pins
    for (const cm of store.state.customMarkers) {
      const sx = cm.x * scale + tx;
      const sy = cm.y * scale + ty;
      if (sx < -pad || sx > vw + pad || sy < -pad || sy > vh + pad) continue;
      if (this.selectedCustomId === cm.id) {
        selectedDraw = { type: 'custom', item: cm, sx, sy };
        continue;
      }
      ctx.beginPath();
      ctx.arc(sx, sy, baseR + 1, 0, Math.PI * 2);
      ctx.fillStyle = '#ff2e93';
      ctx.fill();
      ctx.lineWidth = 2.2;
      ctx.strokeStyle = '#ffffff';
      ctx.stroke();
    }

    // Draw selected pin prominently on top with glow ring
    if (selectedDraw) {
      const { type, item, sx, sy } = selectedDraw;
      const cat = type === 'marker' ? CAT_BY_ID[item.category] : null;
      const color = cat ? cat.color : '#ff2e93';
      const r = Math.max(14, baseR + 3.5);

      ctx.save();
      ctx.beginPath();
      ctx.arc(sx, sy, r + 6, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(255, 255, 255, 0.22)';
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.strokeStyle = '#ffffff';
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(sx, sy, r, 0, Math.PI * 2);
      ctx.fillStyle = '#070b14';
      ctx.fill();
      ctx.lineWidth = 3;
      ctx.strokeStyle = color;
      ctx.stroke();

      ctx.font = `${Math.round(r * 1.1)}px system-ui, "Apple Color Emoji", "Segoe UI Emoji", sans-serif`;
      ctx.fillStyle = '#ffffff';
      ctx.fillText(cat?.glyph || '📍', sx, sy + 0.5);
      ctx.restore();
    }
  }

  // Draw area/district/island names with inverse zoom scaling so text shrinks & softens as you zoom in
  drawAreaLabels(ctx, scale, tx, ty, vw, vh) {
    ctx.save();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.lineJoin = 'round';

    const margin = 120;

    for (let i = 0; i < AREA_LABELS.length; i++) {
      const lbl = AREA_LABELS[i];
      const sx = lbl.x * scale + tx;
      if (sx < -margin || sx > vw + margin) continue;
      const sy = lbl.y * scale + ty;
      if (sy < -margin || sy > vh + margin) continue;

      let fontSize = 11;
      let alpha = 0;
      let weight = 700;
      let fill = '#f8fafc';

      if (lbl.tier === 'county') {
        // Visible on overview, shrinks & fades out cleanly as you zoom in past 0.55x -> 1.25x
        if (scale >= 1.28) continue;
        fontSize = Math.max(8.5, Math.min(14.5, 14.5 - Math.max(0, scale - 0.25) * 6.5));
        alpha = scale <= 0.5 ? 0.78 : Math.max(0, 0.78 * (1 - (scale - 0.5) / 0.78));
        weight = 800;
        fill = '#e2e8f0';
      } else if (lbl.tier === 'city') {
        // Scales DOWN continuously as zoom increases (e.g. 13.5px at 0.3x -> 10.5px at 1.4x -> 8px at 4x+)
        fontSize = Math.max(7.5, Math.min(13.5, 12.6 / Math.pow(Math.max(0.45, scale), 0.34)));
        alpha = scale <= 0.75 ? 0.90 : Math.max(0.36, 0.90 - (scale - 0.75) * 0.16);
        weight = 800;
        fill = '#ffffff';
      } else {
        // Neighborhoods & islands: appear from medium zoom, then scale DOWN & soften at close zoom
        if (scale < 0.34) continue;
        const fadeIn = Math.min(1, (scale - 0.34) / 0.22);
        fontSize = Math.max(7.2, Math.min(11.5, 10.8 / Math.pow(Math.max(0.55, scale), 0.32)));
        const zoomSoften = scale <= 1.0 ? 0.85 : Math.max(0.40, 0.85 - (scale - 1.0) * 0.13);
        alpha = fadeIn * zoomSoften;
        weight = 700;
        fill = '#e0f2fe';
      }

      if (alpha <= 0.02) continue;

      ctx.globalAlpha = alpha;
      ctx.font = `${weight} ${fontSize.toFixed(1)}px system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`;
      ctx.lineWidth = Math.max(2.2, fontSize * 0.28);
      ctx.strokeStyle = 'rgba(4, 14, 28, 0.82)';
      ctx.strokeText(lbl.name, sx, sy);
      ctx.fillStyle = fill;
      ctx.fillText(lbl.name, sx, sy);
    }

    ctx.restore();
  }

  bindEvents() {
    // Sidebar toggle
    this.container.querySelector('#toggleSidebarBtn').addEventListener('click', () => {
      this.sidebarOpen = !this.sidebarOpen;
      this.els.sidebar.classList.toggle('open', this.sidebarOpen);
      setTimeout(() => this.resizePinsCanvas(), 260);
    });
    this.container.querySelector('#closeSidebarBtn').addEventListener('click', () => {
      this.sidebarOpen = false;
      this.els.sidebar.classList.remove('open');
      setTimeout(() => this.resizePinsCanvas(), 260);
    });

    // Quick category filter buttons
    this.container.querySelector('#btnShowAll').addEventListener('click', () => store.setAllCategoriesVisible(true));
    this.container.querySelector('#btnHideAll').addEventListener('click', () => store.setAllCategoriesVisible(false));
    this.container.querySelector('#btnStrictOnly').addEventListener('click', () => {
      store.showStrictCategoriesOnly();
      this.onToast('Showing Mandatory Strict 100% categories only');
    });
    this.container.querySelector('#btn100Only').addEventListener('click', () => {
      store.show100CategoriesOnly();
      this.onToast('Showing all 100% Completion categories');
    });
    this.container.querySelector('#btnCollectiblesOnly').addEventListener('click', () => {
      store.showCollectiblesOnly();
      this.onToast('Showing all Collectibles (Cards, Flamingos, Meteorites & more)');
    });

    // Toggles
    this.els.chkHideCompleted.addEventListener('change', (e) => store.setMapOption('hideCompleted', e.target.checked));
    this.els.chkAreaLabels?.addEventListener('change', (e) => store.setMapOption('showAreaLabels', e.target.checked));
    this.els.chkRegionLabels.addEventListener('change', (e) => store.setMapOption('showRegionLabels', e.target.checked));
    this.els.chkClassicMap?.addEventListener('change', (e) => store.setMapOption('useClassicMap', e.target.checked));

    // Region jump pills
    this.container.querySelectorAll('.region-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        const reg = REGION_BY_ID[btn.dataset.region];
        if (reg) this.flyTo(reg.center.x, reg.center.y, reg.zoom);
      });
    });

    // Zoom controls
    this.container.querySelector('#btnZoomIn').addEventListener('click', () => {
      const r = this.els.viewport.getBoundingClientRect();
      this.zoomAt(1.35, r.left + r.width / 2, r.top + r.height / 2);
    });
    this.container.querySelector('#btnZoomOut').addEventListener('click', () => {
      const r = this.els.viewport.getBoundingClientRect();
      this.zoomAt(1 / 1.35, r.left + r.width / 2, r.top + r.height / 2);
    });
    this.container.querySelector('#btnResetView').addEventListener('click', () => this.fitMapToViewport(true));

    // Custom Pin mode
    this.els.btnAddCustomPin.addEventListener('click', () => {
      this.setDropPinMode(!this.addingCustomPin);
    });
    this.container.querySelector('#cancelDropPinBtn').addEventListener('click', () => this.setDropPinMode(false));
    this.container.querySelector('#customPinCancel').addEventListener('click', () => {
      this.els.customPinModal.classList.add('hidden');
      this.pendingCustomCoord = null;
    });
    this.container.querySelector('#customPinSave').addEventListener('click', () => {
      if (!this.pendingCustomCoord) return;
      const { x, y } = this.pendingCustomCoord;
      const nearestRegion = this.findNearestRegion(x, y);
      const pin = store.addCustomMarker({
        name: this.els.customPinName.value,
        note: this.els.customPinNote.value,
        x,
        y,
        region: nearestRegion,
        grid: getGridRef(x, y)
      });
      this.els.customPinModal.classList.add('hidden');
      this.els.customPinName.value = '';
      this.els.customPinNote.value = '';
      this.pendingCustomCoord = null;
      this.selectCustomMarker(pin.id);
      this.onToast(`Saved custom pin: ${pin.name}`);
    });

    // Search
    this.els.searchInput.addEventListener('input', () => this.handleSearch());
    this.els.searchClear.addEventListener('click', () => {
      this.els.searchInput.value = '';
      this.handleSearch();
    });

    // Pointer Pan, Pinch Zoom & Canvas Pin Hit-Testing on Viewport
    const vp = this.els.viewport;

    vp.addEventListener('wheel', (e) => {
      e.preventDefault();
      const factor = e.deltaY < 0 ? 1.15 : 1 / 1.15;
      this.zoomAt(factor, e.clientX, e.clientY);
    }, { passive: false });

    vp.addEventListener('pointerdown', (e) => {
      if (e.target.closest('.pin-inspector') || e.target.closest('.custom-pin-modal')) return;
      this.cancelAnimation();
      this.activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });

      if (this.activePointers.size === 1) {
        this.isDragging = true;
        this.dragMoved = false;
        this.pointerStart = { x: e.clientX, y: e.clientY, tx: this.tx, ty: this.ty };
      } else if (this.activePointers.size === 2) {
        this.isDragging = false;
        const pts = Array.from(this.activePointers.values());
        this.pinchStartDist = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y);
        this.pinchStartScale = this.scale;
      }
    });

    // Hover cursor feedback on desktop
    vp.addEventListener('pointermove', (e) => {
      if (this.isDragging || this.addingCustomPin || e.pointerType === 'touch') return;
      const rect = vp.getBoundingClientRect();
      const hits = this.hitTestPins(e.clientX - rect.left, e.clientY - rect.top, 14);
      vp.style.cursor = hits.length > 0 ? 'pointer' : '';
    });

    window.addEventListener('pointermove', (e) => {
      if (!this.activePointers.has(e.pointerId)) return;
      this.activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });

      if (this.activePointers.size === 2) {
        const pts = Array.from(this.activePointers.values());
        const dist = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y);
        if (this.pinchStartDist > 0) {
          const midX = (pts[0].x + pts[1].x) / 2;
          const midY = (pts[0].y + pts[1].y) / 2;
          const desiredScale = this.pinchStartScale * (dist / this.pinchStartDist);
          const factor = desiredScale / this.scale;
          this.zoomAt(factor, midX, midY);
          this.dragMoved = true;
        }
        return;
      }

      if (!this.isDragging) return;
      const dx = e.clientX - this.pointerStart.x;
      const dy = e.clientY - this.pointerStart.y;
      if (Math.hypot(dx, dy) > 6) {
        this.dragMoved = true;
      }
      if (this.dragMoved) {
        this.tx = this.pointerStart.tx + dx;
        this.ty = this.pointerStart.ty + dy;
        this.applyTransform(false);
      }
    });

    const endPointer = (e) => {
      if (!this.activePointers.has(e.pointerId)) return;
      const wasClick = !this.dragMoved && this.activePointers.size === 1;
      this.activePointers.delete(e.pointerId);
      if (this.activePointers.size === 0) {
        this.isDragging = false;
      }

      if (!wasClick || !e.target.closest('#mapViewport')) return;
      const rect = vp.getBoundingClientRect();
      const vx = e.clientX - rect.left;
      const vy = e.clientY - rect.top;

      if (this.addingCustomPin) {
        const mapX = Math.max(20, Math.min(MAP_WIDTH - 20, (vx - this.tx) / this.scale));
        const mapY = Math.max(20, Math.min(MAP_HEIGHT - 20, (vy - this.ty) / this.scale));
        this.pendingCustomCoord = { x: Math.round(mapX), y: Math.round(mapY) };
        this.setDropPinMode(false);
        const reg = REGION_BY_ID[this.findNearestRegion(mapX, mapY)];
        this.els.customPinCoords.textContent = `${reg ? reg.name : 'Leonida'} • Grid ${getGridRef(mapX, mapY)} (${Math.round(mapX)}, ${Math.round(mapY)})`;
        this.els.customPinModal.classList.remove('hidden');
        this.els.customPinName.focus();
        return;
      }

      const hits = this.hitTestPins(vx, vy, e.pointerType === 'touch' ? 24 : 17);
      if (hits.length > 0) {
        const top = hits[0];
        if (top.type === 'custom') {
          this.nearbyMarkers = [];
          this.selectCustomMarker(top.item.id);
        } else if (e.shiftKey) {
          const nextDone = store.toggleMarker(top.item.id);
          this.onToast(`${nextDone ? '✓ Completed' : 'Unchecked'}: ${top.item.name}`);
        } else {
          this.nearbyMarkers = hits.filter((h) => h.type === 'marker').slice(0, 8).map((h) => h.item);
          this.selectMarker(top.item.id);
        }
      } else {
        this.closeInspector();
      }
    };

    window.addEventListener('pointerup', endPointer);
    window.addEventListener('pointercancel', endPointer);

    window.addEventListener('resize', () => {
      if (this.container.offsetParent !== null) {
        this.resizePinsCanvas();
        this.applyTransform(false);
      }
    });
  }

  setDropPinMode(active) {
    this.addingCustomPin = active;
    this.els.dropPinBanner.classList.toggle('hidden', !active);
    this.els.btnAddCustomPin.classList.toggle('active', active);
    this.els.viewport.classList.toggle('drop-mode', active);
  }

  findNearestRegion(x, y) {
    let best = REGIONS[0].id;
    let bestDist = Infinity;
    for (const r of REGIONS) {
      const d = Math.hypot(r.center.x - x, r.center.y - y);
      if (d < bestDist) {
        bestDist = d;
        best = r.id;
      }
    }
    return best;
  }

  handleSearch() {
    const raw = this.els.searchInput.value.trim().toLowerCase();
    this.els.searchClear.classList.toggle('hidden', !raw);
    if (!raw) {
      this.els.searchResults.classList.add('hidden');
      this.els.searchResults.innerHTML = '';
      return;
    }

    const terms = raw.split(/\s+/).filter(Boolean);
    const matches = [];
    for (let i = 0; i < MAP_MARKERS.length; i++) {
      const m = MAP_MARKERS[i];
      const cat = CAT_BY_ID[m.category];
      const reg = REGION_BY_ID[m.region];
      const hay = `${m.name} ${m.subtitle} ${m.tip} ${cat?.name || ''} ${reg?.name || ''}`.toLowerCase();
      let ok = true;
      for (const term of terms) {
        if (!hay.includes(term)) {
          ok = false;
          break;
        }
      }
      if (ok) {
        matches.push(m);
        if (matches.length >= 30) break;
      }
    }

    if (matches.length === 0) {
      this.els.searchResults.innerHTML = '<div class="search-empty">No matching locations found.</div>';
    } else {
      this.els.searchResults.innerHTML = matches.map((m) => {
        const cat = CAT_BY_ID[m.category];
        const done = store.getMarkerStatus(m) === 'complete';
        return `
          <button class="search-result-item ${done ? 'is-done' : ''}" data-marker-id="${escapeHtml(m.id)}">
            <span class="sr-dot" style="background:${cat.color}"></span>
            <span class="sr-body">
              <span class="sr-name">${escapeHtml(m.name)}</span>
              <span class="sr-meta">${escapeHtml(cat.name)} • ${escapeHtml(REGION_BY_ID[m.region]?.shortName || '')} (${m.grid})</span>
            </span>
            ${done ? '<span class="sr-check">✓</span>' : ''}
          </button>
        `;
      }).join('');

      this.els.searchResults.querySelectorAll('.search-result-item').forEach((btn) => {
        btn.addEventListener('click', () => {
          const m = store.getMarker(btn.dataset.markerId);
          if (!m) return;
          if (!store.state.visibleCategories[m.category]) {
            store.toggleCategoryVisibility(m.category);
          }
          if (store.state.hideCompleted && store.isMarkerComplete(m.id)) {
            store.setMapOption('hideCompleted', false);
          }
          this.nearbyMarkers = [];
          this.flyTo(m.x, m.y, 1.45);
          this.selectMarker(m.id);
          this.els.searchResults.classList.add('hidden');
          if (window.innerWidth < 960) {
            this.sidebarOpen = false;
            this.els.sidebar.classList.remove('open');
            setTimeout(() => this.resizePinsCanvas(), 260);
          }
        });
      });
    }
    this.els.searchResults.classList.remove('hidden');
  }

  renderFilters() {
    const stats = store.getOverallStats();
    const groups = [
      'Collectibles',
      'Heists & Crime',
      'Races & Stunts',
      'Activities & Side Missions',
      'World & Gear'
    ];

    this.els.categoryList.innerHTML = groups.map((groupName) => {
      const cats = MAP_CATEGORIES.filter((c) => c.group === groupName);
      return `
        <div class="cat-group">
          <div class="cat-group-title">${groupName}</div>
          ${cats.map((cat) => {
            const cStat = stats.byMapCategory[cat.id] || { completed: 0, total: 0 };
            const active = Boolean(store.state.visibleCategories[cat.id]);
            return `
              <button class="cat-filter-row ${active ? 'active' : ''}" data-cat="${cat.id}">
                <span class="cat-icon-badge" style="--cc:${cat.color}">
                  <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor">${CATEGORY_GLYPHS[cat.icon] || CATEGORY_GLYPHS.pin}</svg>
                </span>
                <span class="cat-name">
                  ${escapeHtml(cat.name)}
                  ${cat.strict ? '<span class="strict-dot" title="Strict Mandatory for 100%">★</span>' : ''}
                </span>
                <span class="cat-count">${cStat.completed}/${cStat.total}</span>
              </button>
            `;
          }).join('')}
        </div>
      `;
    }).join('');

    this.els.categoryList.querySelectorAll('.cat-filter-row').forEach((btn) => {
      btn.addEventListener('click', () => {
        store.toggleCategoryVisibility(btn.dataset.cat);
      });
    });
  }

  renderMarkers() {
    const vis = store.state.visibleCategories;
    const hideCompleted = store.state.hideCompleted;
    const list = [];

    for (let i = 0; i < MAP_MARKERS.length; i++) {
      const m = MAP_MARKERS[i];
      if (!vis[m.category]) continue;
      if (hideCompleted && store.getMarkerStatus(m) === 'complete') continue;
      list.push(m);
    }

    this.visibleMarkers = list;
    this.els.visiblePinsCount.textContent = (list.length + store.state.customMarkers.length).toLocaleString();
    this.drawPinsCanvas();
  }

  selectMarker(markerId) {
    this.selectedMarkerId = markerId;
    this.selectedCustomId = null;
    this.drawPinsCanvas();
    this.renderInspector(markerId);
  }

  selectCustomMarker(customId) {
    this.selectedCustomId = customId;
    this.selectedMarkerId = null;
    this.drawPinsCanvas();
    this.renderCustomInspector(customId);
  }

  closeInspector() {
    this.selectedMarkerId = null;
    this.selectedCustomId = null;
    this.nearbyMarkers = [];
    this.els.inspector.classList.add('hidden');
    this.drawPinsCanvas();
  }

  renderInspector(markerId) {
    const m = store.getMarker(markerId);
    if (!m) {
      this.closeInspector();
      return;
    }

    const cat = CAT_BY_ID[m.category];
    const reg = REGION_BY_ID[m.region];
    const req = m.reqId ? REQ_BY_ID[m.reqId] : null;
    const status = store.getMarkerStatus(m);
    const isComplete = status === 'complete';

    const subTasksHTML = m.subTasks ? `
      <div class="inspector-subtasks">
        <div class="subtasks-title">Individual Objectives</div>
        ${m.subTasks.map((st) => {
          const checked = store.isSubTaskComplete(m.id, st.id);
          return `
            <label class="subtask-row ${checked ? 'done' : ''}">
              <input type="checkbox" data-subtask-id="${st.id}" ${checked ? 'checked' : ''}/>
              <span>${escapeHtml(st.label)}</span>
            </label>
          `;
        }).join('')}
      </div>
    ` : '';

    const otherNearby = this.nearbyMarkers.filter((nm) => nm.id !== m.id);
    const nearbyHTML = otherNearby.length > 0 ? `
      <div class="inspector-nearby">
        <div class="nearby-title">Also at this spot (${otherNearby.length})</div>
        <div class="nearby-chips">
          ${otherNearby.map((nm) => {
            const nc = CAT_BY_ID[nm.category];
            return `<button class="nearby-chip" data-nearby-id="${escapeHtml(nm.id)}" style="--nc:${nc?.color || '#fff'}">${escapeHtml(nm.name)}</button>`;
          }).join('')}
        </div>
      </div>
    ` : '';

    this.els.inspector.innerHTML = `
      <div class="inspector-head">
        <span class="inspector-icon" style="--cc:${cat.color}">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">${CATEGORY_GLYPHS[cat.icon] || CATEGORY_GLYPHS.pin}</svg>
        </span>
        <div class="inspector-title-wrap">
          <div class="inspector-badges">
            <span class="badge-cat" style="color:${cat.color}">${escapeHtml(cat.name)}</span>
            ${cat.strict ? '<span class="badge-strict">★ STRICT 100%</span>' : ''}
          </div>
          <h4>${escapeHtml(m.name)}</h4>
          <div class="inspector-loc">${escapeHtml(reg ? reg.name : 'Leonida')} • Grid ${m.grid}</div>
        </div>
        <button class="icon-btn inspector-close" id="closeInspectorBtn">✕</button>
      </div>

      <div class="inspector-body">
        ${m.subtitle ? `<div class="inspector-subtitle">${escapeHtml(m.subtitle)}</div>` : ''}
        <p class="inspector-tip">${escapeHtml(m.tip)}</p>
        ${subTasksHTML}
        ${nearbyHTML}
      </div>

      <div class="inspector-actions">
        <button class="btn-complete ${isComplete ? 'is-complete' : ''}" id="btnToggleMarkerComplete">
          ${isComplete ? '✓ Completed (Click to Undo)' : 'Mark Complete on Map'}
        </button>
        ${req ? `<button class="btn-guide-link" id="btnOpenReqGuide">How-To Guide: ${escapeHtml(req.title)} →</button>` : ''}
      </div>
    `;

    this.els.inspector.classList.remove('hidden');

    this.els.inspector.querySelector('#closeInspectorBtn').addEventListener('click', () => this.closeInspector());

    this.els.inspector.querySelector('#btnToggleMarkerComplete').addEventListener('click', () => {
      const done = store.toggleMarker(m.id);
      this.onToast(`${done ? '✓ Marked complete' : 'Unchecked'}: ${m.name}`);
    });

    this.els.inspector.querySelectorAll('input[data-subtask-id]').forEach((cb) => {
      cb.addEventListener('change', () => {
        store.toggleSubTask(m.id, cb.dataset.subtaskId);
      });
    });

    this.els.inspector.querySelectorAll('[data-nearby-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.selectMarker(btn.dataset.nearbyId);
      });
    });

    const guideBtn = this.els.inspector.querySelector('#btnOpenReqGuide');
    if (guideBtn && req) {
      guideBtn.addEventListener('click', () => this.onOpenGuide(req.id));
    }
  }

  renderCustomInspector(customId) {
    const cm = store.state.customMarkers.find((c) => c.id === customId);
    if (!cm) {
      this.closeInspector();
      return;
    }
    const reg = REGION_BY_ID[cm.region];

    this.els.inspector.innerHTML = `
      <div class="inspector-head">
        <span class="inspector-icon" style="--cc:#ffffff">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">${CATEGORY_GLYPHS.pin}</svg>
        </span>
        <div class="inspector-title-wrap">
          <div class="inspector-badges">
            <span class="badge-cat" style="color:#ffffff">Custom Waypoint</span>
          </div>
          <h4>${escapeHtml(cm.name)}</h4>
          <div class="inspector-loc">${escapeHtml(reg ? reg.name : 'Leonida')} • Grid ${cm.grid}</div>
        </div>
        <button class="icon-btn inspector-close" id="closeInspectorBtn">✕</button>
      </div>
      <div class="inspector-body">
        <p class="inspector-tip">${escapeHtml(cm.note || 'No notes added.')}</p>
      </div>
      <div class="inspector-actions">
        <button class="btn-danger" id="btnDeleteCustomPin">Delete Custom Pin</button>
      </div>
    `;

    this.els.inspector.classList.remove('hidden');
    this.els.inspector.querySelector('#closeInspectorBtn').addEventListener('click', () => this.closeInspector());
    this.els.inspector.querySelector('#btnDeleteCustomPin').addEventListener('click', () => {
      store.deleteCustomMarker(cm.id);
      this.closeInspector();
      this.onToast('Deleted custom pin');
    });
  }

  focusCategory(catId) {
    store.focusSingleCategory(catId);
    this.fitMapToViewport(true);
    const cat = CAT_BY_ID[catId];
    if (cat) {
      this.onToast(`Map filtered to: ${cat.name}`);
    }
  }
}
