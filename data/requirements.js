// Official GTA VI 100% Completion Requirements ("A Long Road" Trophy / Achievement)
// 35 core requirements split across:
//   1. Story & Tasks (12 requirements — 77% total weight)
//   2. Exploration & Activities (20 requirements — 20% total weight, 1% each)
//   3. Discovery (3 requirements — 3% total weight, 1% each)

export const REQUIREMENT_CATEGORIES = [
  {
    id: 'story_tasks',
    name: 'Story & Tasks',
    shortName: 'Story & Tasks',
    weight: 77,
    color: '#ff2e93',
    description: 'Main campaign missions, optional tasks, gang operations, bank & storefront robberies, and fencing stolen goods.'
  },
  {
    id: 'exploration_activities',
    name: 'Exploration & Activities',
    shortName: 'Exploration',
    weight: 20,
    color: '#00e5ff',
    description: 'Collectibles, underwater discoveries, races, drone trials, shooting ranges, hunting decks, stunts, and Leonida leisure activities.'
  },
  {
    id: 'discovery',
    name: 'Discovery',
    shortName: 'Discovery',
    weight: 3,
    color: '#fbbf24',
    description: 'Cataloging Leonida’s base vehicles via WAiNK, collecting standard-issue weapons, and studying wildlife.'
  }
];

export const REQUIREMENTS = [
  // =========================================================================
  // CATEGORY 1: STORY & TASKS (12 Requirements — 77% weight)
  // =========================================================================
  {
    id: 'story_missions',
    number: 1,
    category: 'story_tasks',
    title: 'Main Story Missions',
    required: 91,
    total: 91,
    unit: 'missions',
    strict: true,
    weight: 50,
    mapCategory: null,
    trackingPath: 'Pause Menu > Progress > Story',
    summary: 'Complete all 91 main story missions following Jason and Lucia through the end credits.',
    howTo: [
      'Follow the highlighted main mission icons (Jason, Lucia, and key story allies) across Vice City, Port Gellhorn, Ambrosia, Grassrivers, and the Leonida Keys.',
      'No main story choices lock you out of 100% completion—nothing on the official checklist is missable.',
      'Once the final mission concludes and the end credits roll, the official 100% Completion tracker unlocks under Pause Menu > Progress > Stats > 100% Completion.',
      'All side progress earned during the campaign counts retroactively toward your 100% total.'
    ],
    tips: [
      'Never activate cheat codes on your 100% save—cheats disable saving and block trophy/100% progression.',
      'Pull out your phone and scan new vehicles with the WAiNK app during story travel to avoid a huge post-game grind.',
      'Keep a manual backup save before the final act just in case you want to replay specific set-pieces.'
    ]
  },
  {
    id: 'optional_tasks',
    number: 2,
    category: 'story_tasks',
    title: 'Optional Tasks Completed',
    required: 100,
    total: 250,
    unit: 'tasks',
    strict: false,
    weight: 2.5,
    mapCategory: 'side_event',
    trackingPath: 'Pause Menu > Progress > Stats > 100% Completion',
    summary: 'Complete any 100 optional tasks, Stranger & Freak encounters, and odd jobs across Leonida.',
    howTo: [
      'Watch your radar for question marks (?), blue ambient event dots, and unique character side-quest markers in every region.',
      'Accept recurring odd jobs, bail/bounty contracts, favor missions, and multi-part Stranger storylines.',
      'Because there are over 200+ optional tasks across Leonida, you have wide flexibility to pick the ones you enjoy most.'
    ],
    tips: [
      'Many optional tasks naturally overlap with other requirements like Bret’s Target Decks, Kenton’s Dive Sets, and vehicle fencing.',
      'Switch between Jason and Lucia periodically—certain Stranger encounters only trigger for one protagonist.',
      'Drive through different times of day (especially Vice City nightlife and Grassrivers dawn) to spawn time-specific encounters.'
    ]
  },
  {
    id: 'gang_operations',
    number: 3,
    category: 'story_tasks',
    title: 'Gang Operations Cleared',
    required: 39,
    total: 39,
    unit: 'hideouts',
    strict: true,
    weight: 2.5,
    mapCategory: 'gang_operation',
    trackingPath: 'Map > Yellow Gang Zones / Stats',
    summary: 'Clear all 39 gang hideouts across Leonida and loot every required stash/unique valuable inside.',
    howTo: [
      '19 Gang Operations appear directly on your world map as yellow hazard zones; the remaining 20 are discovered by exploring neighborhoods, warehouses, swamp camps, and rural compounds.',
      'Eliminate all hostile gang members defending the operation—watch for rooftop snipers and reinforcement trucks.',
      'To officially "Clear" an operation, you MUST open and loot every main cash/contraband stash, safe, and unique valuable marked inside the zone.',
      'Wait for the "Gang Operation Cleared" banner before leaving the perimeter.'
    ],
    tips: [
      'This is one of the Mandatory Strict categories—all 39 of 39 are required with zero skips.',
      'Use the interactive map in this app to track the 20 hidden/unmarked hideouts in Grassrivers, Ambrosia, and Mount Kalaga.',
      'Bring body armor, a suppressed rifle for stealth openings, and a spacious trunk/bag to haul narcotics and marked bills to your fence.'
    ]
  },
  {
    id: 'bank_jobs',
    number: 4,
    category: 'story_tasks',
    title: 'Bank Jobs Fully Completed',
    required: 22,
    total: 22,
    unit: 'banks',
    strict: true,
    weight: 2.5,
    mapCategory: 'bank_job',
    trackingPath: 'Map > Bank Icons (Checkmarked when fully cleared)',
    summary: 'Fully rob all 22 banks across Leonida (14 small regional banks and 8 major banks).',
    howTo: [
      'Scout each bank before going loud—locate security cameras, alarm buttons, guards, teller drawers, and manager offices.',
      'For the 14 small banks, neutralize or tie up security, clear every teller register, and loot the back-office safe.',
      'For the 8 large banks, bring cracking/drilling gear (thermite/drill) to breach the main vault in addition to clearing teller counters.',
      'Escape the Leonida police response and lose your wanted level to lock in the completion.'
    ],
    tips: [
      'Strict requirement: all 22 of 22 banks must be FULLY completed (missing a teller drawer or back safe leaves it incomplete).',
      'Large banks overlap directly with Requirement #5 (Large Bank Vaults Hit) and feed huge stacks of Marked Bills for Requirement #11.',
      'Park a fast getaway car facing the street or use a boat/off-road vehicle near canals and swamps to shake choppers quickly.'
    ]
  },
  {
    id: 'bank_vaults',
    number: 5,
    category: 'story_tasks',
    title: 'Large Bank Vaults Hit',
    required: 8,
    total: 8,
    unit: 'vaults',
    strict: true,
    weight: 2.5,
    mapCategory: 'bank_job',
    trackingPath: 'Pause Menu > Progress > Stats > 100% Completion',
    summary: 'Breach and empty the main vaults inside all 8 large banks across Leonida.',
    howTo: [
      'Filter the Interactive Map to Bank Jobs and look for the 8 flagged "Large Bank + Vault" locations (concentrated in Downtown Vice City, Vice Beach, Port Gellhorn, and Ambrosia).',
      'Equip heavy breaching tools (thermal charges or heavy drill) and extra duffel capacity before entering.',
      'Control hostages to delay silent alarms, crack the vault door, and loot all cash carts/safety deposit boxes inside.',
      'Successfully escape with the haul so the vault registers as hit.'
    ],
    tips: [
      'Mandatory Strict requirement: all 8 of 8 large vaults must be breached.',
      'Each Large Bank pin on the Interactive Map includes separate checkboxes for "Bank Fully Cleared" and "Main Vault Hit" so you can track both together.',
      'Hitting all 8 vaults easily supplies more than enough Marked Bills to surpass the $250,000 fencing target.'
    ]
  },
  {
    id: 'payday_loans',
    number: 6,
    category: 'story_tasks',
    title: 'Payday Loan Jobs Fully Completed',
    required: 7,
    total: 7,
    unit: 'locations',
    strict: true,
    weight: 2.5,
    mapCategory: 'payday_loan',
    trackingPath: 'Map > Storefront / Robbery Progress',
    summary: 'Fully rob all 7 Payday Loan / check-cashing storefronts across Leonida.',
    howTo: [
      'Payday Loan robberies unlock in Chapter 3 after completing "Credit Check". Locate all 7 stores across Vice City, Hamlet, and Port Gellhorn.',
      'Bring a Dye Pack Jammer to handle marked bills cleanly without ruining the haul.',
      'Empty both the front cash drawers AND the locked back-room safe/cash box so the location counts as "Fully Completed".',
      'Escape the local police patrol to finalize.'
    ],
    tips: [
      'Mandatory Strict requirement: all 7 of 7 locations must be completely cleaned out.',
      'Bring lockpicks or a compact drill—some rear safes require cracking if the manager panics.',
      'Payday loans are a quick source of Marked Bills to fence early in the game.'
    ]
  },
  {
    id: 'smash_n_grabs',
    number: 7,
    category: 'story_tasks',
    title: 'Smash ’N’ Grabs Fully Completed',
    required: 34,
    total: 35,
    unit: 'stores',
    strict: false,
    weight: 2.5,
    mapCategory: 'smash_n_grab',
    trackingPath: 'Pause Menu > Progress > Stats > 100% Completion',
    summary: 'Fully clear 34 of the 35 jewelry stores, watch boutiques, and pawn shops.',
    howTo: [
      'Enter any eligible jewelry boutique, luxury watch shop, or pawn store across Leonida.',
      'Smash every glass display case using melee or suppressed gunfire and grab all jewelry/luxury items.',
      'Check the rear employee office for a hidden safe or extra stock tray—missing the back room prevents "Fully Completed" status.',
      'Evade police and stash or fence the stolen jewelry.'
    ],
    tips: [
      'You are allowed to skip 1 store (34/35 required), useful if one bugs or sits in a high-security district.',
      'Jewelry looted here directly powers Requirement #10 ($100,000 Jewelry Fenced).',
      'Wearing a mask and switching getaway vehicles minimizes street bounty heat in Vice City.'
    ]
  },
  {
    id: 'stick_ups',
    number: 8,
    category: 'story_tasks',
    title: 'Stick Ups Completed',
    required: 50,
    total: 91,
    unit: 'stores',
    strict: false,
    weight: 2.5,
    mapCategory: 'stick_up',
    trackingPath: 'Pause Menu > Progress > Stats > 100% Completion',
    summary: 'Hold up 50 out of 91 convenience stores, gas stations, liquor stores, and fast-food joints.',
    howTo: [
      'Walk into any convenience store, 24/7 gas station, liquor outlet, or fast-food counter and aim your weapon at the clerk.',
      'Keep your aim steady (or fire a warning shot near the shelves) to speed up the clerk bagging the register cash.',
      'Grab the cash bag, check for a second register if present, and make a clean exit before patrol cars arrive.'
    ],
    tips: [
      'You only need 50 of the 91 stores—stick to rural highways in Ambrosia, Port Gellhorn, and highway gas stations for easy escapes.',
      'Robbing unique stores is tracked cleanly on our map; hitting the same store twice does not add to the unique store total.',
      'Do a few stick-ups whenever you stop for snacks or pass quiet highway stations during exploration.'
    ]
  },
  {
    id: 'fence_narcotics',
    number: 9,
    category: 'story_tasks',
    title: 'Narcotics Fenced',
    required: 100000,
    total: 100000,
    unit: '$',
    isCurrency: true,
    step: 5000,
    strict: false,
    weight: 2.4,
    mapCategory: 'fence',
    trackingPath: 'Pause Menu > Progress > Stats > Criminal Enterprise',
    summary: 'Sell $100,000 worth of stolen narcotics to criminal fences across Leonida.',
    howTo: [
      'Loot bricks, bags, and stashes of contraband narcotics during Gang Operations, Grassrivers smuggling boats, and drug stash houses.',
      'Store excess packages in your vehicle trunk or safehouse locker if your inventory fills up.',
      'Drive to an unlocked criminal Fence (marked on our Interactive Map) and sell your narcotics stockpile until cumulative sales reach $100,000.'
    ],
    tips: [
      'Clearing all 39 Gang Operations easily yields well over $100,000 in narcotics—just remember to loot every stash and sell it instead of discarding it.',
      'Watch for fence bonus demand days in Vice City and Port Gellhorn for slightly higher payout per brick.'
    ]
  },
  {
    id: 'fence_jewelry',
    number: 10,
    category: 'story_tasks',
    title: 'Jewelry Fenced',
    required: 100000,
    total: 100000,
    unit: '$',
    isCurrency: true,
    step: 5000,
    strict: false,
    weight: 2.4,
    mapCategory: 'fence',
    trackingPath: 'Pause Menu > Progress > Stats > Criminal Enterprise',
    summary: 'Sell $100,000 worth of stolen jewelry, watches, and gems to criminal fences.',
    howTo: [
      'Collect luxury watches, diamond necklaces, and loose gems from Smash ’N’ Grabs, high-end safes, and Gang Operations.',
      'Visit any Pawn/Fence contact who buys hot jewelry (shown under Fence locations on the map).',
      'Sell your stolen jewelry until your lifetime fenced jewelry total hits $100,000.'
    ],
    tips: [
      'Completing the 34 Smash ’N’ Grabs naturally generates far more than $100,000 in jewelry.',
      'Do not accidentally sell rare Collectible Cards or Kenton artifacts when offloading jewelry—use the category filter at the fence.'
    ]
  },
  {
    id: 'fence_marked_bills',
    number: 11,
    category: 'story_tasks',
    title: 'Marked Bills Fenced',
    required: 250000,
    total: 250000,
    unit: '$',
    isCurrency: true,
    step: 10000,
    strict: false,
    weight: 2.4,
    mapCategory: 'fence',
    trackingPath: 'Pause Menu > Progress > Stats > Criminal Enterprise',
    summary: 'Launder/fence $250,000 worth of Marked Bills obtained from banks and payday loans.',
    howTo: [
      'Bank Jobs, Large Bank Vaults, armored security vans, and Payday Loan jobs drop stacks of dye-tagged or serial-tracked Marked Bills.',
      'Take your Marked Bills to a money-laundering Fence (located in Vice City, Little Cuba, and Port Gellhorn).',
      'Fence them for clean cash until you hit $250,000 total fenced.'
    ],
    tips: [
      'Always launder Marked Bills after major Bank Jobs so you don’t sit on uncounted cash.',
      'Even though fences take a percentage cut, the game tracks the value fenced—clearing the 22 Bank Jobs and 8 Vaults easily pushes you past $250,000.'
    ]
  },
  {
    id: 'fence_vehicles',
    number: 12,
    category: 'story_tasks',
    title: 'Vehicles Fenced',
    required: 200000,
    total: 200000,
    unit: '$',
    isCurrency: true,
    step: 10000,
    strict: false,
    weight: 2.3,
    mapCategory: 'fence',
    trackingPath: 'Pause Menu > Progress > Stats > Criminal Enterprise',
    summary: 'Steal and deliver $200,000 worth of vehicles to chop shops, Moses, Randy, or Pay ’n’ Spray networks.',
    howTo: [
      'Unlock vehicle fencing contacts during early/mid story (Moses, Randy’s Wish List garages, and underground export docks in Vice Port & Port Gellhorn).',
      'Steal high-value sports cars, supercars, luxury SUVs, or specific Wish List targets from Vice Beach, Starfish Island, and upscale districts.',
      'Deliver them in clean condition (minimal crash damage preserves payout value) until your cumulative vehicle fence total reaches $200,000.'
    ],
    tips: [
      'Prioritize Randy’s Wish List exotic cars—single pristine supercars can pay $25,000–$45,000 each, knocking this out in 5–8 deliveries.',
      'Scan every rare car with WAiNK BEFORE delivering it to the chop shop!'
    ]
  },

  // =========================================================================
  // CATEGORY 2: EXPLORATION & ACTIVITIES (20 Requirements — 1% each = 20%)
  // =========================================================================
  {
    id: 'kenton_sets',
    number: 13,
    category: 'exploration_activities',
    title: 'Kenton Sets Completed',
    required: 5,
    total: 7,
    unit: 'sets',
    strict: false,
    weight: 1,
    mapCategory: 'kenton_set',
    trackingPath: 'Map > Progress > Collections > Kenton Sets',
    summary: 'Recover and turn in 5 of the 7 sunken treasure & metal-detector sets for Kenton.',
    howTo: [
      'Meet Kenton near Key Lento in the Leonida Keys to unlock his salvage & metal-detecting arc.',
      'Obtain diving gear / scuba tank and the underwater metal detector from Kenton’s boat.',
      'Visit each coastal reef, shipwreck, and sandbar zone marked on our map, follow the detector pulse, and recover every artifact in the set.',
      'Return completed sets to Kenton for cash rewards and diving upgrades.'
    ],
    tips: [
      'Although only 5 of 7 sets are required for this box, completing ALL 7 is strongly recommended because Kenton’s upgraded sonar helps reveal all 33 Underwater Discoveries!',
      'Bring a fast speedboat or dinghy with built-in scuba gear to hop efficiently between Keys dive sites.'
    ]
  },
  {
    id: 'bret_target_decks',
    number: 14,
    category: 'exploration_activities',
    title: 'Bret’s Target Decks',
    required: 15,
    total: 15,
    unit: 'decks',
    strict: true,
    weight: 1,
    mapCategory: 'bret_deck',
    trackingPath: 'Pause Menu > Progress > Collections > Bret’s Decks',
    summary: 'Complete all 15 specialized hunting & wilderness target decks for Bret.',
    howTo: [
      'Meet Bret Vogel (CEO of Killtelligence) in Lummox County near Mount Kalaga in Chapter 2 via the "Veteran Hunted" mission to start his 15 Target Decks.',
      'Each deck specifies target wildlife species, tracking conditions, or clean-shot requirements across Leonida’s biomes (swamps, pine forests, grasslands, coast).',
      'Use binoculars to spot and study the animal first (helping your Animals Studied requirement too!), then complete the deck objective.',
      'Finish all 15 decks (including the 3 unique legendary hunts: Panther, Coyote, and White Fox) to check off this strict requirement.'
    ],
    tips: [
      'Mandatory Strict requirement: all 15 of 15 decks must be finished.',
      'Use appropriate caliber rifles or bow/tranquilizer gear when a deck asks for an undamaged pelt or clean kill.',
      'Always scan new animals with binoculars before taking your shot to double-dip with Requirement #35.'
    ]
  },
  {
    id: 'collectible_cards',
    number: 15,
    category: 'exploration_activities',
    title: 'Collectible Card Sets Found',
    required: 15,
    total: 18,
    unit: 'sets',
    strict: false,
    weight: 1,
    mapCategory: 'collectible_card',
    trackingPath: 'Map > Progress > Collections > Collectible Cards',
    summary: 'Complete 15 out of 18 Collectible Card Sets (480 individual cards total across all 5 counties of Leonida).',
    howTo: [
      'Collectible Cards open up broadly after Chapter 1’s "Gone Fishing"; some locked interiors require breaking tools or passing Chapter 3’s "Yasmani’s Jewelry Jobs".',
      'Check indoors (shelves, kitchen tables, counters, workshop benches, pinned to walls) AND outdoors (yellow wall-mounted phone boxes, toolboxes, and yellow SCOOP containers requiring the Cut-off Tool).',
      'There are 18 sets totaling 480 cards: Backyard Wrestling (12), Delights Dancers (18), 10 sets of 24 cards (Vice City Flamingos, Vice City Narcos, Vice City Manatees, Liberty City Swingers/Penetrators/Wrath, Los Santos Corkers/Panic/Pounders, America’s Next Top Hooker), Vice City Club de Fútbol (30), and 5 large 36-card sets (Jack of Hearts, Nine1Nine, Legends of Ratface, Right Wing, ED Comics Universe).',
      'Complete any 15 of the 18 sets (plus at least 3 cards in all 5 counties) to satisfy 100% completion.'
    ],
    tips: [
      'BIG TIME-SAVER: Skip 3 of the giant 36-card sets (saving 108 cards!) and start with the smallest sets: Backyard Wrestling (12) and Delights Dancers (18).',
      'You can safely sell collected or duplicate cards at Pawn Shops ($20–$1,000+ depending on color rarity)—selling does NOT remove them from your Collections log.',
      'Completing the Vice City Flamingos set (24 cards) unlocks the "Bubblegum" screen filter cheat, and any 3 sets unlock the "Don’t Touch My Deck" trophy!',
      'Use our Interactive Map to view all 18 Card Set Hubs OR toggle "Collectible Cards (480)" to check off individual cards directly on Leonida.'
    ]
  },
  {
    id: 'waink_locations',
    number: 16,
    category: 'exploration_activities',
    title: 'WAiNK Locations Scanned',
    required: 100,
    total: 150,
    unit: 'locations',
    strict: false,
    weight: 1,
    mapCategory: 'waink_location',
    trackingPath: 'Phone > WAiNK App > Locations',
    summary: 'Scan 100 Leonida landmarks, murals, roadside attractions, and points of interest with the WAiNK app.',
    howTo: [
      'Open your smartphone and launch the WAiNK app.',
      'Point your phone camera at iconic architecture, neon signs, street murals, wildlife monuments, historic plaques, and tourist attractions until the WAiNK reticle locks and confirms the scan.',
      'Continue scanning unique landmarks across all 6 regions until you reach 100 logged locations.'
    ],
    tips: [
      'Vice Beach, Ocean Beach Art Deco district, Little Cuba, and the Leonida Keys boardwalks are packed with dense clusters of WAiNK landmarks.',
      'Make a habit of opening WAiNK whenever you arrive at a new town, park overlook, or diner.'
    ]
  },
  {
    id: 'underwater_discoveries',
    number: 17,
    category: 'exploration_activities',
    title: 'Underwater Discoveries',
    required: 33,
    total: 33,
    unit: 'sites',
    strict: true,
    weight: 1,
    mapCategory: 'underwater_discovery',
    trackingPath: 'Map > Progress > Collections > Underwater Discoveries',
    summary: 'Discover all 33 hidden underwater shipwrecks, sunken planes, reefs, and oceanic secrets.',
    howTo: [
      'Equip a scuba suit (available from dive shops, Kenton’s boat, or stored on your speedboat) or pilot a submersible.',
      'Swim directly into each shipwreck, sunken smuggler plane, submerged statue, or deep reef trench around the Leonida Keys, Vice Coast, Gellhorn Bay, and Lake Leonida.',
      'Approach the central point of interest until the "Underwater Discovery Logged" prompt appears.'
    ],
    tips: [
      'Mandatory Strict requirement: ALL 33 of 33 sites are required—zero skips allowed!',
      'Complete Kenton’s 7 dive sets first to unlock improved underwater visibility and sonar ping range.',
      'Watch out for sharks in the deep trenches south of the Leonida Keys—carry an underwater speargun or knife.'
    ]
  },
  {
    id: 'magazines_books',
    number: 18,
    category: 'exploration_activities',
    title: 'Magazines, Books & Comics Found',
    required: 30,
    total: 34,
    unit: 'issues',
    strict: false,
    weight: 1,
    mapCategory: 'magazine_book',
    trackingPath: 'Map > Progress > Collections > Publications',
    summary: 'Find 30 of the 34 unique magazines, books, comics, and neighborhood book-swap issues.',
    howTo: [
      'Explore newsstands, coffee shops, laundromats, motel lobbies, comic stores, beachfront libraries, and neighborhood Little Free Library book-swap boxes.',
      'Pick up and inspect each unique publication so it registers in your collection.',
      'Check off each of the 34 marked spots on our Interactive Map until you hit at least 30.'
    ],
    tips: [
      'There are 27 world-placed magazines/comics plus 7 book-swap exchanges making up the 34 total—you can skip up to 4.',
      'Some issues sit inside interiors that only open during daytime hours, so sweep Vice City shops between 08:00 and 20:00.'
    ]
  },
  {
    id: 'meditation_spots',
    number: 19,
    category: 'exploration_activities',
    title: 'Meditation Spots Completed',
    required: 15,
    total: 18,
    unit: 'spots',
    strict: false,
    weight: 1,
    mapCategory: 'meditation_spot',
    trackingPath: 'Map > Progress > Activities > Meditation',
    summary: 'Complete 15 of the 18 meditation sessions across Leonida’s 10 primary scenic meditation spots (Jason + Lucia each count!).',
    howTo: [
      'Visit Leonida’s scenic meditation spots marked on our map (Jason’s House in Ch 1 or the Ch 2 fallback spot, Swamp, Smooth Sand, Worn Stone, Red Rocks, Water Wheel, Jutting Cliff, Waterfall, Seaside, and the Mount Kalaga Final Ascent).',
      'Each of the 8 main open-world spots can be completed once as Jason AND once as Lucia (each has separate checkboxes on our Interactive Map!).',
      'Completing all sessions raises Focus and unlocks the "Positive Mental Attitude" trophy.'
    ],
    tips: [
      'HUGE TIME-SAVER: Meditating at the same spot with BOTH Jason and Lucia counts as +2 toward the 15 total! You can finish this in as few as 8 locations by switching protagonists.',
      'Even without double-dipping, there are 18 total spots so you can skip 3 remote ones.'
    ]
  },
  {
    id: 'cocaine_flamingos',
    number: 20,
    category: 'exploration_activities',
    title: 'Cocaine Flamingos Destroyed',
    required: 100,
    total: 125,
    unit: 'flamingos',
    strict: false,
    weight: 1,
    mapCategory: 'cocaine_flamingo',
    trackingPath: 'Map > Progress > Collections > Cocaine Flamingos',
    summary: 'Find and shatter 100 out of the 125 hidden Cocaine Flamingo lawn ornaments across Leonida.',
    howTo: [
      'Search suburban front lawns, motel courtyards, trailer parks, rooftop pools, swamp docks, and Keys bungalows for pink plastic flamingo ornaments.',
      'Check the beak color: genuine Cocaine Flamingos have a BLACK-AND-WHITE beak (ordinary decorative flamingos have yellow-and-black beaks).',
      'Shoot the flamingo’s body (a suppressed pistol works great without drawing cops) to shatter it in a puff of white powder and log the collectible.'
    ],
    tips: [
      'You only need 100 of 125—you can skip 25 of the hardest-to-reach rooftops or restricted compounds.',
      'Always use a suppressed handgun or sniper rifle so you don’t trigger wanted levels in residential Vice City neighborhoods.',
      'Toggle the Cocaine Flamingo filter on our map and clear one region at a time using "Hide Completed".'
    ]
  },
  {
    id: 'unique_playlists',
    number: 21,
    category: 'exploration_activities',
    title: 'Unique Playlists Completed',
    required: 2,
    total: 2,
    unit: 'playlists',
    strict: true,
    weight: 1,
    mapCategory: 'playlist',
    trackingPath: 'Phone > Music / Media App > Playlists',
    summary: 'Collect and complete both unique underground music playlists (The Sniper of La Perle & The Vault Radio).',
    howTo: [
      'Track down all 4 parts of "The Sniper of La Perle" and all 3 parts of "The Vault Radio" across Vice City.',
      'Use the Interactive Map’s Unique Playlists filter to visit all 7 exact track pickup locations.',
      'Assemble and play through both completed playlists in your in-game music player to check off the requirement.'
    ],
    tips: [
      'Mandatory Strict requirement: both (2 of 2) playlists must be completed.',
      'Check record stores in Little Cuba and Vice Beach clubs early—several tracks sit right next to collectible cards.'
    ]
  },
  {
    id: 'discovered_styles',
    number: 22,
    category: 'exploration_activities',
    title: 'Styles Discovered',
    required: 70,
    total: 79,
    unit: 'styles',
    strict: false,
    weight: 1,
    mapCategory: null,
    trackingPath: 'Wardrobe / Barber / Tattoo > Discovered Styles',
    summary: 'Unlock and discover 70 out of 79 unique fashion styles, haircuts, tattoos, and boutique lookbooks.',
    howTo: [
      'Visit every clothing boutique, vintage thrift shop, surf shack, barbershop, and tattoo parlor across all 6 Leonida regions.',
      'Browse regional catalogs, find hidden fashion magazines/lookbooks, and complete fashion-related Stranger tasks and Kenton/arcade rewards to unlock unique styles.',
      'Track your count in your safehouse wardrobe until 70 of 79 styles are unlocked.'
    ],
    tips: [
      'You can skip up to 9 rare styles—visiting all shops across Vice City, Keys, Port Gellhorn, and Ambrosia gets you the majority quickly.',
      'Check both Jason’s and Lucia’s catalogs at each boutique, as shared wardrobe discovery counts toward the global total.'
    ]
  },
  {
    id: 'unique_races',
    number: 23,
    category: 'exploration_activities',
    title: 'Unique Races Won',
    required: 30,
    total: 40,
    unit: 'races',
    strict: false,
    weight: 1,
    mapCategory: 'race',
    trackingPath: 'Map > Race Icons (Gold Trophy = Won)',
    summary: 'Win 1st place in 30 of the 40 unique street, off-road, swamp, and coastal races across Leonida.',
    howTo: [
      'Filter the Interactive Map to "Unique Races" to see all 40 courses across Vice City streets, Grassrivers mud flats, Ambrosia highways, Port Gellhorn docks, and Mount Kalaga trails.',
      'Bring a fully upgraded vehicle matching the race class (Supercar/Sports for Vice City street races, 4x4/Trophy Truck for Grassrivers & Kalaga, Speedboat for Keys water runs).',
      'Finish in 1st place to earn the cash purse and log the unique race win.'
    ],
    tips: [
      'You can skip 10 of the 40 races—skip any tight traffic courses or tricky rain-soaked swamp circuits if they give you trouble.',
      'Upgrade brakes, turbo, and off-road/street tires before starting your racing tour.',
      'Winning 20+ races also unlocks the "Earn Cash, Not Kudos" trophy and extra performance tuning parts!'
    ]
  },
  {
    id: 'race_challenges',
    number: 24,
    category: 'exploration_activities',
    title: 'Race Challenge Gold Medals',
    required: 10,
    total: 13,
    unit: 'golds',
    strict: false,
    weight: 1,
    mapCategory: 'race',
    trackingPath: 'Map > Race Clubs / Gellhorn Raceway',
    summary: 'Earn Gold Medals in 10 of the 13 specialized Race Club time trials and stunt circuits.',
    howTo: [
      'Visit local race clubs—especially Gellhorn International Raceway, Vice Speedway, Ambrosia Dirt Oval, and Keys Marina Time Trials.',
      'Enter the specialized timed challenge events and beat the strict Gold target time.',
      'Learn clean apex lines and use boost/slipstream zones to shave seconds off your lap times.'
    ],
    tips: [
      'You get 3 skips (10 of 13 Gold Medals required), so move on if one specific track feels punishing.',
      'Use a high-acceleration motorcycle or custom AWD tuner for tight technical circuits.'
    ]
  },
  {
    id: 'shooting_ranges',
    number: 25,
    category: 'exploration_activities',
    title: 'Shooting Range Gold Medals',
    required: 42,
    total: 42,
    unit: 'golds',
    strict: true,
    weight: 1,
    mapCategory: 'shooting_range',
    trackingPath: 'Gun Shops / Ranges > Challenge Board',
    summary: 'Earn all 42 Gold Medals across Leonida’s shooting ranges (Rodgers Ranch & Griffin Shooting Ranges).',
    howTo: [
      'Visit Rodgers Ranch & Shooting Range in Port Gellhorn (Alien, Market, Cops & Robbers, Zombie, Hunting, and Saloon ranges) and Griffin Shooting Range in Vice City (Villa, Compound, Maze, Loop, Hook, 3-Point, and Free Fire ranges).',
      'Chain bullseye hits to build your score multiplier—never break your streak by missing wildly.',
      'Earn Gold Medals across all 42 challenges to unlock "The Shootist" achievement and clear this strict requirement.'
    ],
    tips: [
      'Mandatory Strict requirement: all 42 of 42 Gold Medals are required!',
      'Upgrade weapon extended magazines and holographic/red-dot sights BEFORE entering the range—fewer reloads save huge time.',
      'Play pool and meditate beforehand to raise your Focus/Shooting skill for steadier aim and faster reloads.'
    ]
  },
  {
    id: 'drone_time_trials',
    number: 26,
    category: 'exploration_activities',
    title: 'Top Fun Drone Time Trials',
    required: 42,
    total: 42,
    unit: 'trials',
    strict: true,
    weight: 1,
    mapCategory: 'drone_trial',
    trackingPath: 'Map > Top Fun Van Icons',
    summary: 'Complete all 42 Top Fun RC Drone Time Trials across all 14 parked Top Fun van locations.',
    howTo: [
      'Locate all 14 parked "Top Fun" vans scattered across Leonida (from Vice Beach, Hamlet, and Millport to Port Gellhorn and Mount Kalaga).',
      'Enter the back of each Top Fun van to launch its 3 sequential drone courses (14 vans × 3 trials = 42 total trials).',
      'Beat the target Par Time on Trial 1 and Trial 2 to unlock Trial 3 at that van.',
      'Trial 3 only requires a clean finish within the course timer (no strict par time needed!).'
    ],
    tips: [
      'Mandatory Strict requirement: ALL 42 of 42 trials must be completed!',
      'Each Top Fun Van pin on our Interactive Map has 3 individual checkboxes (Trial 1, Trial 2, Trial 3) so you can track partial progress per van.',
      'Feather the throttle before tight indoor/alleyway turns—crashing wastes far more time than braking smoothly for half a second.'
    ]
  },
  {
    id: 'stunts',
    number: 27,
    category: 'exploration_activities',
    title: 'Stunts Performed',
    required: 300,
    total: 397,
    unit: 'stunts',
    strict: false,
    weight: 1,
    mapCategory: 'stunt',
    trackingPath: 'Pause Menu > Progress > Stats > Stunts',
    summary: 'Complete 300 out of 397 total Stunt Jumps, Under the Bridges, Knife Flights, and Base Jumps.',
    howTo: [
      'This single stat combines all four stunt disciplines: Vehicle Stunt Jumps, Under the Bridges (helicopter/plane), Knife Flights (between skyscrapers), and Parachute Base Jumps.',
      'For Stunt Jumps, hit ramps squarely on a fast sportbike and land cleanly on both wheels inside the landing zone.',
      'For Under the Bridges & Knife Flights, pilot a nimble compact helicopter or stunt biplane through Vice City skyscrapers and Keys highway bridges.',
      'For Base Jumps, leap from marked radio towers, cranes, skyscrapers, and Mount Kalaga cliffs and land inside the drop ring.'
    ],
    tips: [
      'With 397 total stunts and only 300 needed, you can skip nearly 100 of the trickiest jumps or tightest knife flights!',
      'Clear all Under the Bridges and Base Jumps first—they are fast and forgiving compared to finicky car stunt landings.',
      'Use our map’s Stunt Hotspots plus the manual counter on the checklist to stay synced with your in-game Stunts stat.'
    ]
  },
  {
    id: 'challenges',
    number: 28,
    category: 'exploration_activities',
    title: 'World Challenges Completed',
    required: 70,
    total: 80,
    unit: 'challenges',
    strict: false,
    weight: 1,
    mapCategory: null,
    trackingPath: 'Pause Menu > Progress > Challenges',
    summary: 'Complete 70 out of 80 global skill, combat, driving, criminal, and exploration challenges.',
    howTo: [
      'Open Pause Menu > Progress > Challenges to view the 80 tiered gameplay challenges (headshot streaks, near-miss driving, longest wheelies, stealth takedowns, gambling wins, fishing/hunting feats, etc.).',
      'Pin 2–3 active challenges while you play through other 100% tasks so you complete them organically.',
      'Once 70 of the 80 challenges are ticked off, this requirement automatically completes.'
    ],
    tips: [
      'You can skip the 10 most RNG-heavy or grindy challenges—focus on combat, driving, robbery, and exploration challenges first.',
      'Check the Challenges menu regularly because several multi-tier challenges unlock sequentially.'
    ]
  },
  {
    id: 'video_games',
    number: 29,
    category: 'exploration_activities',
    title: 'Video Games Played',
    required: 4,
    total: 4,
    unit: 'games',
    strict: true,
    weight: 1,
    mapCategory: 'video_game',
    trackingPath: 'Pause Menu > Progress > Activities',
    summary: 'Play all 4 unique playable arcade cabinets / home console video games in Leonida.',
    howTo: [
      'Locate all 4 playable arcade & console games marked on our Interactive Map (found in Vice Beach Boardwalk Arcade, Port Gellhorn Retro Bar, Ambrosia Truck Stop Arcade, and your Safehouse Console).',
      'Interact with each cabinet/console and play through a full match/session until a score is posted.',
      'You do not need to set the all-time high score—just completing a logged session on all 4 unique games ticks the box.'
    ],
    tips: [
      'Mandatory Strict requirement: all 4 of 4 unique games must be played.',
      'Takes less than 15 minutes total once you know the 4 locations on the map!'
    ]
  },
  {
    id: 'pool_opponents',
    number: 30,
    category: 'exploration_activities',
    title: 'Pool Opponents Defeated',
    required: 5,
    total: 7,
    unit: 'opponents',
    strict: false,
    weight: 1,
    mapCategory: 'pool_opponent',
    trackingPath: 'Map > Pool Hall Icons',
    summary: 'Defeat 5 of the 7 unique regular pool hustlers across Leonida’s bars and taverns.',
    howTo: [
      'While there are 17 pool tables across Leonida, 7 specific venues host unique regular opponents: Jacob’s Tavern, The Thirsty Wolf (Ambrosia), Delights (Port Gellhorn), Kowaachobee, Zotico’s (Vice City), Skeeter’s Bar (Hamlet), and Rusty Anchor (Key Lento).',
      'Walk up to the pool table, challenge the local regular, and win a game of 8-ball.',
      'Defeat at least 5 of the 7 unique opponents to complete the requirement.'
    ],
    tips: [
      'Playing pool boosts your character’s Focus stat—do this early to make Shooting Ranges easier!',
      'Use subtle top/backspin and gentle shot power rather than max power so you don’t scratch on the 8-ball.'
    ]
  },
  {
    id: 'mini_golf',
    number: 31,
    category: 'exploration_activities',
    title: 'Mini Golf Locations Visited',
    required: 2,
    total: 3,
    unit: 'courses',
    strict: false,
    weight: 1,
    mapCategory: 'mini_golf',
    trackingPath: 'Map > Mini Golf Icons',
    summary: 'Play a complete round of Mini Golf at 2 of the 3 courses across Leonida.',
    howTo: [
      'Head to at least 2 of the 3 mini-golf courses marked on our Interactive Map: Dino Golf Challenge (Ambrosia), Frontier Adventure Golf (Waning Sands), or King Gator Adventure Golf.',
      'Pay the green fee and finish all 9 holes of the course (either solo or with Jason/Lucia together).',
      'Finish at least 2 distinct courses to satisfy this requirement.'
    ],
    tips: [
      'You don’t need to finish under par—completing the full round cleanly logs the course.',
      'Playing Mini Golf on a date hangout between Jason and Lucia also counts!'
    ]
  },
  {
    id: 'basketball_hoops',
    number: 32,
    category: 'exploration_activities',
    title: 'Basketball Hoops Scored',
    required: 90,
    total: 100,
    unit: 'points',
    strict: false,
    weight: 1,
    mapCategory: 'basketball',
    trackingPath: 'Pause Menu > Progress > Activities > Basketball',
    summary: 'Score 90 cumulative points across Leonida’s street basketball courts and pickup games.',
    howTo: [
      'Visit any outdoor streetball court in Vice Beach, Little Cuba, Port Gellhorn parks, or Ambrosia schools (marked on our Interactive Map).',
      'Pick up a basketball for solo shootaround challenges or enter 2v2 / 3v3 pickup games.',
      'Release the shoot button at the top of your jump arc (green sweet spot) to drain 2-pointers and 3-pointers until you reach 90 points.'
    ],
    tips: [
      '3-point shootouts rack up points much faster than contested 2v2 drives.',
      'You can play across multiple courts or grind streaks at Vice Beach’s iconic oceanfront courts.'
    ]
  },

  // =========================================================================
  // CATEGORY 3: DISCOVERY (3 Requirements — 1% each = 3%)
  // =========================================================================
  {
    id: 'vehicles_scanned',
    number: 33,
    category: 'discovery',
    title: 'Base Model Vehicles Scanned',
    required: 200,
    total: 277,
    unit: 'vehicles',
    strict: false,
    weight: 1,
    mapCategory: 'vehicle',
    trackingPath: 'Phone > WAiNK App > Vehicle Dex',
    summary: 'Scan 200 out of 277 unique base-model cars, bikes, boats, trucks, and aircraft using WAiNK.',
    howTo: [
      'Open the WAiNK app on your in-game phone and aim at any vehicle you haven’t logged yet (unscanned vehicles show a pulsing "NEW" tag in the viewfinder).',
      'Hold steady for ~1 second until the chime confirms the base model is added to your Vehicle Dex.',
      'Cover all vehicle classes: Vice City exotics & sedans, Port Gellhorn commercial trucks & construction rigs, Grassrivers airboats & swamp buggies, Keys yachts & jet skis, and airport planes & choppers.'
    ],
    tips: [
      'START THIS ON DAY ONE! Scanning cars naturally during story missions saves hours of tedious traffic hunting post-game.',
      'Hang out at Vice International Airport, Port Gellhorn docks, and Gellhorn Raceway parking lots to scan dozens of rare aircraft, boats, and sports cars quickly.',
      'Only base models count (custom liveries of the same car don’t double-count), and you can skip 77 of the rarest spawns.'
    ]
  },
  {
    id: 'weapons_found',
    number: 34,
    category: 'discovery',
    title: 'Standard Issue Weapons Found',
    required: 50,
    total: 66,
    unit: 'weapons',
    strict: false,
    weight: 1,
    mapCategory: 'weapon',
    trackingPath: 'Pause Menu > Progress > Discovery > Weapons',
    summary: 'Acquire or pick up 50 out of 66 standard-issue firearms, throwables, and melee weapons.',
    howTo: [
      'Purchase standard firearms from Ammu-Nation / licensed gun shops and underground arms dealers as they unlock through the story.',
      'Loot unique melee weapons (machetes, pool cues, golf clubs, crowbars, baseball bats, brass knuckles, diver knives) from Gang Operations, construction yards, beaches, and hardware stores.',
      'Check our map’s Weapon Cache markers for free rare pickups that save you cash.'
    ],
    tips: [
      'Simply picking up a weapon dropped by an enemy or found in the world registers it—you don’t have to keep it equipped in your limited holster slots.',
      'With 66 total weapons and 50 required, buying standard shop guns + looting Gang Operations easily gets you over the line.'
    ]
  },
  {
    id: 'animals_studied',
    number: 35,
    category: 'discovery',
    title: 'Animals Studied',
    required: 100,
    total: 255,
    unit: 'species',
    strict: false,
    weight: 1,
    mapCategory: 'bret_deck',
    trackingPath: 'Pause Menu > Progress > Discovery > Wildlife',
    summary: 'Observe and study 100 out of 255 Leonida wildlife species through your binoculars.',
    howTo: [
      'Equip your Binoculars (or scoped camera) whenever exploring outside urban Vice City.',
      'Focus on an unscanned bird, reptile, fish, mammal, or marine creature and hold the Study button until the ring fills.',
      'Visit all 5 ecological biomes: Grassrivers (alligators, herons, airboat marsh birds), Mount Kalaga (bears, deer, eagles, bobcats), Leonida Keys (sharks, rays, sea turtles, pelicans), Ambrosia farms (livestock, coyotes, owls), and Vice Beach (seagulls, iguanas, dogs/cats).'
    ],
    tips: [
      'GOOD NEWS: Unlike Red Dead Redemption 2, you ONLY need to Study animals through binoculars—hunting, tracking, and skinning are NOT required for this checklist entry!',
      'Scan domestic animals (dog breeds, cats, farm animals) in Vice City and Ambrosia—they are effortless free entries.',
      'Pair this with Bret’s Target Decks and Underwater Discoveries so you naturally study 100+ species without grinding.'
    ]
  }
];
