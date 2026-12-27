// Verified GTA VI Interactive Map Data
// Coordinates calibrated to the Official GTA VI Leonida HD Map (2934 x 4096)
// Map data sourced from Open GTA 6 Map (fbritoferreira), CC BY 4.0:
// https://github.com/fbritoferreira/gta6

export const MAP_WIDTH = 2934;
export const MAP_HEIGHT = 4096;
export const HD_TILE_GRID = { cols: 8, rows: 8 };

const px = (xp) => Math.round((xp / 100) * MAP_WIDTH);
const py = (yp) => Math.round((yp / 100) * MAP_HEIGHT);

export const REGIONS = [
  {
    id: 'mount_kalaga',
    name: 'Mount Kalaga & Lummox County',
    shortName: 'Mt. Kalaga',
    color: '#22c55e',
    center: { x: px(50), y: py(18.5) },
    zoom: 0.72,
    description: 'Northern Lummox County: Mount Kalaga National Park, Bonanza, Grayson, Moreau, Hyde Island, Saint Attaway Islands, and Frampton Islands.'
  },
  {
    id: 'ambrosia',
    name: 'Ambrosia & Leonard County',
    shortName: 'Ambrosia',
    color: '#f59e0b',
    center: { x: px(63), y: py(33) },
    zoom: 0.72,
    description: 'Central heartland around Lake Leonida: Ambrosia, Millport, Waning Sands, Belville, and Richard Barebone State Park.'
  },
  {
    id: 'port_gellhorn',
    name: 'Port Gellhorn & Kelly County',
    shortName: 'Port Gellhorn',
    color: '#fb7185',
    center: { x: px(34), y: py(41) },
    zoom: 0.75,
    description: 'Gulf Coast hub: Port Gellhorn, Draper Island, Gellhorn Raceway, Capri, Emerald Springs, Wild Hog Point, and Buckskin Swamp.'
  },
  {
    id: 'vice_city',
    name: 'Vice City & Vice Beach',
    shortName: 'Vice City',
    color: '#ff2e93',
    center: { x: px(73), y: py(53) },
    zoom: 0.8,
    description: 'Vice-Dale County metropolis: Downtown Vice City, Little Cuba, Vice Beach, Ocean Beach, Starfish Island, VCIA, and Hamlet.'
  },
  {
    id: 'grassrivers',
    name: 'Grassrivers & Mariana County',
    shortName: 'Grassrivers',
    color: '#10b981',
    center: { x: px(43), y: py(67) },
    zoom: 0.78,
    description: 'South-central wetlands: Grassrivers, Watson Bay, Breakwater Quarry, Big Pine, Bobcat Key, and Pelican Valley.'
  },
  {
    id: 'leonida_keys',
    name: 'Leonida Keys',
    shortName: 'Leonida Keys',
    color: '#00e5ff',
    center: { x: px(46), y: py(84) },
    zoom: 0.76,
    description: 'Southern tropical island chain: Key Lento, Shoeless Keys, Corsair Key, Maroon Key, Abismo Key, Southwind, and Mile Zero Air Station.'
  }
];

// Zoom-responsive dynamic Area Labels (calibrated to 2934 x 4096)
// Rendered on the canvas overlay so text scales DOWN smoothly as you zoom in
export const AREA_LABELS = [
  // Tier 1: Counties & Major Regions (fade out smoothly when zoomed in)
  { name: 'LUMMOX COUNTY', x: 1470, y: 745, tier: 'county' },
  { name: 'LEONARD COUNTY', x: 2045, y: 1455, tier: 'county' },
  { name: 'KELLY COUNTY', x: 1150, y: 1620, tier: 'county' },
  { name: 'VICE-DALE COUNTY', x: 2150, y: 2375, tier: 'county' },
  { name: 'MARIANA COUNTY', x: 1185, y: 3040, tier: 'county' },
  { name: 'LEONIDA KEYS', x: 1450, y: 3630, tier: 'county' },

  // Tier 2: Cities, Towns & Major Hubs
  { name: 'Vice City', x: 2045, y: 2135, tier: 'city' },
  { name: 'Vice Beach', x: 2545, y: 2005, tier: 'city' },
  { name: 'Port Gellhorn', x: 860, y: 1415, tier: 'city' },
  { name: 'Ambrosia', x: 1615, y: 1430, tier: 'city' },
  { name: 'Waning Sands', x: 2215, y: 1270, tier: 'city' },
  { name: 'Hamlet', x: 1645, y: 2855, tier: 'city' },
  { name: 'Capri', x: 765, y: 2165, tier: 'city' },
  { name: 'Watson Bay', x: 1225, y: 2915, tier: 'city' },
  { name: 'Key Lento', x: 1705, y: 3445, tier: 'city' },
  { name: 'Grassrivers', x: 1320, y: 2745, tier: 'city' },
  { name: 'VCIA', x: 1690, y: 2335, tier: 'city' },
  { name: 'Millport', x: 1975, y: 890, tier: 'city' },
  { name: 'Bonanza', x: 1410, y: 505, tier: 'city' },
  { name: 'Grayson', x: 1105, y: 830, tier: 'city' },
  { name: 'Belville', x: 1960, y: 1605, tier: 'city' },
  { name: 'Mount Kalaga', x: 1495, y: 925, tier: 'city' },
  { name: 'Mile Zero Air Station', x: 755, y: 3605, tier: 'city' },
  { name: 'Southwind', x: 925, y: 3530, tier: 'city' },
  { name: 'Draper Island', x: 675, y: 1185, tier: 'city' },

  // Tier 3: Islands, Neighborhoods, Beaches & Landmarks
  { name: 'Hyde Island', x: 1685, y: 392, tier: 'area' },
  { name: 'Saint Attaway Islands', x: 1565, y: 472, tier: 'area' },
  { name: 'Frampton Islands', x: 1905, y: 530, tier: 'area' },
  { name: 'Moreau', x: 1505, y: 615, tier: 'area' },
  { name: 'Featherstone Islands', x: 1095, y: 575, tier: 'area' },
  { name: 'Zephyr Islands', x: 685, y: 1005, tier: 'area' },
  { name: 'Manifest Canyon', x: 1140, y: 1155, tier: 'area' },
  { name: 'Little Hardin Island', x: 2320, y: 975, tier: 'area' },
  { name: 'Barebone State Park', x: 2145, y: 1055, tier: 'area' },
  { name: 'Lake Leonida', x: 1805, y: 1235, tier: 'area' },
  { name: 'Vinewood Beach', x: 2350, y: 1345, tier: 'area' },
  { name: 'Frogswater', x: 1315, y: 1380, tier: 'area' },
  { name: 'Wild Hog Point', x: 670, y: 1545, tier: 'area' },
  { name: 'Gellhorn Raceway', x: 830, y: 1755, tier: 'area' },
  { name: 'Gellhorn', x: 1015, y: 1825, tier: 'area' },
  { name: 'Emerald Springs', x: 1345, y: 1715, tier: 'area' },
  { name: 'Buckskin Swamp', x: 1415, y: 1925, tier: 'area' },
  { name: 'Sandbars', x: 320, y: 1645, tier: 'area' },
  { name: 'Crude Islands', x: 485, y: 1785, tier: 'area' },
  { name: 'Belpoint', x: 455, y: 2265, tier: 'area' },
  { name: 'Leaf Links', x: 2315, y: 1695, tier: 'area' },
  { name: 'Washington Island', x: 2490, y: 1775, tier: 'area' },
  { name: 'Washington Beach', x: 2590, y: 1825, tier: 'area' },
  { name: 'Ocean Beach', x: 2595, y: 2145, tier: 'area' },
  { name: 'Starfish Island', x: 2345, y: 2115, tier: 'area' },
  { name: 'Rialto Islands', x: 2290, y: 1930, tier: 'area' },
  { name: 'Waxman Island', x: 2285, y: 2215, tier: 'area' },
  { name: 'Port Vice City', x: 2415, y: 2305, tier: 'area' },
  { name: 'Downtown', x: 2075, y: 2180, tier: 'area' },
  { name: 'Little Cuba', x: 1955, y: 2195, tier: 'area' },
  { name: 'La Perle', x: 2020, y: 1900, tier: 'area' },
  { name: 'Stockyard', x: 2145, y: 1825, tier: 'area' },
  { name: 'Decor District', x: 2170, y: 1765, tier: 'area' },
  { name: 'Rockridge', x: 1940, y: 2030, tier: 'area' },
  { name: 'Crosstown', x: 2075, y: 2030, tier: 'area' },
  { name: 'Tequesta', x: 2050, y: 2465, tier: 'area' },
  { name: 'Dalton Island', x: 2605, y: 2465, tier: 'area' },
  { name: 'Gloriana Key', x: 2360, y: 2565, tier: 'area' },
  { name: 'Breakwater Quarry', x: 1255, y: 2410, tier: 'area' },
  { name: 'Big Pine', x: 1145, y: 2585, tier: 'area' },
  { name: 'Bobcat Key', x: 935, y: 2685, tier: 'area' },
  { name: 'Pelican Valley', x: 1525, y: 3045, tier: 'area' },
  { name: 'Corsair Key', x: 2015, y: 3060, tier: 'area' },
  { name: 'Shoeless Keys', x: 1795, y: 3175, tier: 'area' },
  { name: 'Maroon Key', x: 1305, y: 3590, tier: 'area' },
  { name: 'Abismo Key', x: 1300, y: 3715, tier: 'area' },
  { name: 'Permit Keys', x: 1035, y: 3510, tier: 'area' },
  { name: 'Goose Key', x: 765, y: 3505, tier: 'area' },
  { name: 'Riquezas Keys', x: 565, y: 3465, tier: 'area' }
];

export const MAP_CATEGORIES = [
  // ── Collectibles (100% & Optional) ────────────────────────────────────────
  { id: 'cocaine_flamingo', name: 'Cocaine Flamingos', group: 'Collectibles', color: '#ff2e93', icon: 'flamingo', glyph: '🦩', reqId: 'cocaine_flamingos', strict: false, completion: true, defaultVisible: false },
  { id: 'collectible_card', name: 'Collectible Cards', group: 'Collectibles', color: '#c084fc', icon: 'card', glyph: '🃏', reqId: 'collectible_cards', strict: false, completion: true, defaultVisible: false },
  { id: 'underwater_discovery', name: 'Underwater Discoveries', group: 'Collectibles', color: '#06b6d4', icon: 'anchor', glyph: '⚓', reqId: 'underwater_discoveries', strict: true, completion: true, defaultVisible: true },
  { id: 'kenton_set', name: 'Kenton Treasures', group: 'Collectibles', color: '#2dd4bf', icon: 'compass', glyph: '💎', reqId: 'kenton_sets', strict: false, completion: true, defaultVisible: true },
  { id: 'waink_location', name: 'WAiNK Scans', group: 'Collectibles', color: '#818cf8', icon: 'camera', glyph: '📷', reqId: 'waink_locations', strict: false, completion: true, defaultVisible: false },
  { id: 'magazine_book', name: 'Magazines & Comics', group: 'Collectibles', color: '#60a5fa', icon: 'book', glyph: '📖', reqId: 'magazines_books', strict: false, completion: true, defaultVisible: false },
  { id: 'book_swap', name: 'Book Swaps', group: 'Collectibles', color: '#93c5fd', icon: 'book', glyph: '📚', reqId: 'magazines_books', strict: false, completion: true, defaultVisible: false },
  { id: 'playlist', name: 'Unique Playlists', group: 'Collectibles', color: '#ec4899', icon: 'music', glyph: '🎵', reqId: 'unique_playlists', strict: true, completion: true, defaultVisible: true },
  { id: 'meteorite', name: 'Meteorite Fragments', group: 'Collectibles', color: '#f97316', icon: 'meteor', glyph: '☄', reqId: null, strict: false, completion: false, defaultVisible: true },
  { id: 'doubloon', name: 'Gold Doubloons', group: 'Collectibles', color: '#eab308', icon: 'coin', glyph: '🪙', reqId: null, strict: false, completion: false, defaultVisible: false },
  { id: 'watch', name: 'Luxury Watches', group: 'Collectibles', color: '#fde047', icon: 'gem', glyph: '⌚', reqId: null, strict: false, completion: false, defaultVisible: false },
  { id: 'bottle', name: 'Messages in a Bottle', group: 'Collectibles', color: '#38bdf8', icon: 'bottle', glyph: '🍾', reqId: null, strict: false, completion: false, defaultVisible: false },
  { id: 'mural', name: '1010 Murals', group: 'Collectibles', color: '#f472b6', icon: 'art', glyph: '🎨', reqId: null, strict: false, completion: false, defaultVisible: false },
  { id: 'street_art', name: 'Ahol Street Art', group: 'Collectibles', color: '#fb7185', icon: 'art', glyph: '🖌', reqId: null, strict: false, completion: false, defaultVisible: false },
  { id: 'hidden_package', name: 'Hidden Packages', group: 'Collectibles', color: '#a78bfa', icon: 'box', glyph: '📦', reqId: null, strict: false, completion: false, defaultVisible: false },
  { id: 'scoop', name: 'SCOOP Containers', group: 'Collectibles', color: '#facc15', icon: 'box', glyph: '🟨', reqId: null, strict: false, completion: false, defaultVisible: false },
  { id: 'clothing', name: 'Clothing Pickups', group: 'Collectibles', color: '#e879f9', icon: 'shirt', glyph: '👕', reqId: null, strict: false, completion: false, defaultVisible: false },

  // ── Heists & Crime ────────────────────────────────────────────────────────
  { id: 'gang_operation', name: 'Gang Operations', group: 'Heists & Crime', color: '#ef4444', icon: 'skull', glyph: '☠', reqId: 'gang_operations', strict: true, completion: true, defaultVisible: true },
  { id: 'bank_job', name: 'Banks & Vaults', group: 'Heists & Crime', color: '#fbbf24', icon: 'bank', glyph: '🏦', reqId: 'bank_jobs', strict: true, completion: true, defaultVisible: true },
  { id: 'payday_loan', name: 'Payday Loans', group: 'Heists & Crime', color: '#fb923c', icon: 'dollar', glyph: '💵', reqId: 'payday_loans', strict: true, completion: true, defaultVisible: true },
  { id: 'smash_n_grab', name: 'Smash ’N’ Grabs', group: 'Heists & Crime', color: '#e879f9', icon: 'gem', glyph: '💍', reqId: 'smash_n_grabs', strict: false, completion: true, defaultVisible: false },
  { id: 'stick_up', name: 'Stores to Stick Up', group: 'Heists & Crime', color: '#f59e0b', icon: 'store', glyph: '🏪', reqId: 'stick_ups', strict: false, completion: true, defaultVisible: false },
  { id: 'fence', name: 'Fences & Pay ’n’ Spray', group: 'Heists & Crime', color: '#a3e635', icon: 'fence', glyph: '🔧', reqId: 'fence_marked_bills', strict: false, completion: true, defaultVisible: false },
  { id: 'kitty_lab', name: 'Kitty Litter Labs', group: 'Heists & Crime', color: '#84cc16', icon: 'skull', glyph: '🧪', reqId: null, strict: false, completion: false, defaultVisible: false },
  { id: 'safe', name: 'Safes', group: 'Heists & Crime', color: '#94a3b8', icon: 'bank', glyph: '🔐', reqId: null, strict: false, completion: false, defaultVisible: false },
  { id: 'tow_atm', name: 'Towable ATMs', group: 'Heists & Crime', color: '#34d399', icon: 'dollar', glyph: '🏧', reqId: null, strict: false, completion: false, defaultVisible: false },
  { id: 'weapon', name: 'Weapon Pickups', group: 'Heists & Crime', color: '#f87171', icon: 'target', glyph: '🔫', reqId: 'weapons_found', strict: false, completion: true, defaultVisible: false },

  // ── Races & Stunts ────────────────────────────────────────────────────────
  { id: 'race', name: 'Races & Trials', group: 'Races & Stunts', color: '#00e5ff', icon: 'flag', glyph: '🏁', reqId: 'unique_races', strict: false, completion: true, defaultVisible: true },
  { id: 'drone_trial', name: 'Top Fun Drone Trials', group: 'Races & Stunts', color: '#a855f7', icon: 'drone', glyph: '🛸', reqId: 'drone_time_trials', strict: true, completion: true, defaultVisible: true },
  { id: 'shooting_range', name: 'Shooting Ranges', group: 'Races & Stunts', color: '#f43f5e', icon: 'target', glyph: '🎯', reqId: 'shooting_ranges', strict: true, completion: true, defaultVisible: true },
  { id: 'stunt', name: 'Stunt Jumps', group: 'Races & Stunts', color: '#facc15', icon: 'ramp', glyph: '🏍', reqId: 'stunts', strict: false, completion: true, defaultVisible: false },
  { id: 'under_bridge', name: 'Under the Bridges', group: 'Races & Stunts', color: '#38bdf8', icon: 'ramp', glyph: '🌉', reqId: 'stunts', strict: false, completion: true, defaultVisible: false },
  { id: 'knife_flight', name: 'Knife Flights', group: 'Races & Stunts', color: '#22d3ee', icon: 'ramp', glyph: '✈', reqId: 'stunts', strict: false, completion: true, defaultVisible: false },
  { id: 'base_jump', name: 'BASE Jumps', group: 'Races & Stunts', color: '#fb7185', icon: 'ramp', glyph: '🪂', reqId: 'stunts', strict: false, completion: true, defaultVisible: false },

  // ── Activities & Side Missions ────────────────────────────────────────────
  { id: 'bret_deck', name: 'Bret’s Target Decks', group: 'Activities & Side Missions', color: '#4ade80', icon: 'paw', glyph: '🦌', reqId: 'bret_target_decks', strict: true, completion: true, defaultVisible: true },
  { id: 'meditation_spot', name: 'Meditation Spots', group: 'Activities & Side Missions', color: '#34d399', icon: 'lotus', glyph: '🧘', reqId: 'meditation_spots', strict: false, completion: true, defaultVisible: true },
  { id: 'video_game', name: 'Arcade & Video Games', group: 'Activities & Side Missions', color: '#6366f1', icon: 'gamepad', glyph: '🕹', reqId: 'video_games', strict: true, completion: true, defaultVisible: false },
  { id: 'pool_opponent', name: 'Pool Tables & Opponents', group: 'Activities & Side Missions', color: '#22c55e', icon: 'pool', glyph: '🎱', reqId: 'pool_opponents', strict: false, completion: true, defaultVisible: false },
  { id: 'mini_golf', name: 'Mini Golf Courses', group: 'Activities & Side Missions', color: '#84cc16', icon: 'golf', glyph: '⛳', reqId: 'mini_golf', strict: false, completion: true, defaultVisible: true },
  { id: 'basketball', name: 'Basketball Hoops', group: 'Activities & Side Missions', color: '#fb923c', icon: 'basketball', glyph: '🏀', reqId: 'basketball_hoops', strict: false, completion: true, defaultVisible: false },
  { id: 'side_event', name: 'Side Missions & Events', group: 'Activities & Side Missions', color: '#38bdf8', icon: 'star', glyph: '❗', reqId: 'optional_tasks', strict: false, completion: false, defaultVisible: false },
  { id: 'easter_egg', name: 'Secrets & Easter Eggs', group: 'Activities & Side Missions', color: '#f472b6', icon: 'star', glyph: '🥚', reqId: null, strict: false, completion: false, defaultVisible: false },

  // ── World & Gear ──────────────────────────────────────────────────────────
  { id: 'safehouse', name: 'Safehouses', group: 'World & Gear', color: '#10b981', icon: 'home', glyph: '🏠', reqId: null, strict: false, completion: false, defaultVisible: true },
  { id: 'fishing', name: 'Fishing Spots', group: 'World & Gear', color: '#0ea5e9', icon: 'anchor', glyph: '🎣', reqId: null, strict: false, completion: false, defaultVisible: false },
  { id: 'hunting', name: 'Hunting Spots', group: 'World & Gear', color: '#84cc16', icon: 'paw', glyph: '🐾', reqId: 'animals_studied', strict: false, completion: false, defaultVisible: false },
  { id: 'vehicle', name: 'Standout Vehicles', group: 'World & Gear', color: '#60a5fa', icon: 'flag', glyph: '🚗', reqId: 'vehicles_scanned', strict: false, completion: true, defaultVisible: false },
  { id: 'loot_box', name: 'Yellow Loot Boxes', group: 'World & Gear', color: '#eab308', icon: 'box', glyph: '🧰', reqId: null, strict: false, completion: false, defaultVisible: false }
];

// Compute 8x10 map grid reference (A1 - H10)
export function getGridRef(x, y) {
  const cols = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];
  const col = cols[Math.max(0, Math.min(7, Math.floor((x / MAP_WIDTH) * 8)))];
  const row = Math.max(1, Math.min(10, Math.floor((y / MAP_HEIGHT) * 10) + 1));
  return `${col}${row}`;
}

const DEFAULT_TIPS = {
  meteorite: 'Meteorite fragment. Glows faintly (much easier to spot at night). Can be sold to Kenton Rees or pawn shops.',
  cocaine_flamingo: 'Look for a pink plastic flamingo with a black-and-white beak (not yellow-and-black). Break/shoot it to collect.',
  collectible_card: 'Collectible card toward your 15/18 Card Sets requirement. Selling cards at pawn shops keeps them logged.',
  underwater_discovery: 'Dive to this underwater site with scuba gear or a submersible until "Underwater Discovery Logged" appears.',
  kenton_set: 'Kenton sunken treasure artifact. Use scuba gear and the underwater metal detector to recover.',
  waink_location: 'Open the WAiNK app on your phone and scan this landmark/curiosity.',
  magazine_book: 'Pick up and inspect this magazine, styling guide, or comic.',
  book_swap: 'Check this neighborhood Book Swap box for unique books.',
  playlist: 'Collect this track piece to complete the unique music playlist (Strict 2/2).',
  gang_operation: 'Clear all hostile gang members and loot every required stash/valuable until cleared.',
  bank_job: 'Rob this bank and escape police to mark it fully completed.',
  payday_loan: 'Rob both the front drawers and rear safe at this Payday Loan location.',
  smash_n_grab: 'Smash all display cases and loot the rear safe/stock tray.',
  stick_up: 'Hold up the store clerk and escape with the register cash.',
  fence: 'Sell stolen narcotics, jewelry, marked bills, or vehicles here.',
  race: 'Finish 1st in this race or beat the trial target time.',
  drone_trial: 'Enter the parked Top Fun van to run this RC drone time trial.',
  shooting_range: 'Complete the weapon shooting range challenges for Gold Medals.',
  stunt: 'Hit the ramp cleanly and land inside the landing zone.',
  under_bridge: 'Fly an aircraft cleanly beneath this bridge span.',
  knife_flight: 'Bank an aircraft vertically between these structures.',
  base_jump: 'Parachute from this high point and land in the drop zone.',
  bret_deck: 'Study target wildlife with binoculars first, then complete Bret’s hunting deck.',
  meditation_spot: 'Interact with this meditation spot. Meditating with both Jason and Lucia counts double!',
  video_game: 'Play a logged session on this arcade cabinet or game.',
  pool_opponent: 'Play 8-ball here. Named "Opponent Pool" tables count toward Pool Opponents Defeated (5/7).',
  mini_golf: 'Play a full round at this Mini Golf course (2/3 required).',
  basketball: 'Score points on this basketball hoop toward 90/100 Hoops Scored.',
  side_event: 'Side mission or world encounter. Check time of day if it does not trigger immediately.',
  easter_egg: 'Hidden secret or easter egg in Leonida.'
};

function hydrateMarker(raw) {
  const isLargeBank = Boolean(raw.lb);
  const tipText = raw.t || DEFAULT_TIPS[raw.c] || 'Verified community-mapped location in Leonida.';
  const isDualMeditation = raw.c === 'meditation_spot' && /once as jason and once as lucia/i.test(tipText);

  let subTasks = null;
  if (isLargeBank) {
    subTasks = [
      { id: 'bank_clear', label: 'Bank Job Fully Cleared (Tellers + Office)', reqId: 'bank_jobs' },
      { id: 'vault_hit', label: 'Large Bank Main Vault Breached & Looted', reqId: 'bank_vaults' }
    ];
  } else if (isDualMeditation) {
    subTasks = [
      { id: 'med_jason', label: 'Meditated as Jason', reqId: 'meditation_spots' },
      { id: 'med_lucia', label: 'Meditated as Lucia', reqId: 'meditation_spots' }
    ];
  }

  const marker = {
    id: raw.id,
    category: raw.c,
    reqId: raw.q || null,
    name: raw.n,
    region: raw.r,
    x: raw.x,
    y: raw.y,
    grid: getGridRef(raw.x, raw.y),
    subtitle: raw.s || (isDualMeditation ? 'Dual Session (Jason + Lucia = +2)' : ''),
    tip: tipText,
    isLargeBank,
    cardSet: raw.cs || null,
    subTasks
  };
  return marker;
}

export const MAP_MARKERS = [];

let _loadPromise = null;

export function loadMapMarkers() {
  if (_loadPromise) return _loadPromise;
  _loadPromise = fetch('data/markers.json')
    .then((response) => {
      if (!response.ok) {
        throw new Error(`Failed to load verified markers.json (${response.status})`);
      }
      return response.json();
    })
    .then((rawMarkers) => {
      MAP_MARKERS.length = 0;
      for (let i = 0; i < rawMarkers.length; i++) {
        MAP_MARKERS.push(hydrateMarker(rawMarkers[i]));
      }
      return MAP_MARKERS;
    });
  return _loadPromise;
}
