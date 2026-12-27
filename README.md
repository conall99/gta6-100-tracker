# LEONIDA 100% — GTA VI Interactive Map & Completion Tracker

Interactive Leonida map, 100% completion checklist & guides, and cloud-synced progress tracker for **Grand Theft Auto VI**.

- **Live App:** https://leonida-100-tracker-858526517870.europe-west2.run.app

## Features
- **8,448 Verified Locations** across 47 categories (Collectible Cards, Cocaine Flamingos, Meteorites, Underwater Discoveries, Kenton Treasures, Gang Operations, Banks & Vaults, Payday Loans, Smash ’N’ Grabs, Top Fun Drone Trials, Shooting Ranges, Races, Stunts, Meditation Spots, Bret’s Target Decks, Side Missions & Events, Secrets & Easter Eggs, and more).
- **Text-Free HD Base Map + Ultra-HD Tiles** with 74 dynamic zoom-scaling area labels (plus toggleable Classic Visit Leonida printed map & grid overlay).
- **100% Completion Checklist & Guides** covering all 35 requirements for the *"A Long Road"* achievement/trophy, synced with map check-offs.
- **User Accounts & Cloud Sync** with Email/Password (`scrypt` + signed `HttpOnly` session cookies), optional Google Sign-In, local file storage for development, and zero-dependency **Google Cloud Firestore** storage on Cloud Run.

## Run Locally
```bash
node server.js
# Open http://localhost:3000
```

## Deploy to Google Cloud Run
See [DEPLOY_GCP.md](./DEPLOY_GCP.md) for full `gcloud` deployment steps.

## Data Attribution
Map pin coordinates, base map tiles, and location metadata adapted from [Open GTA 6 Map (fbritoferreira)](https://github.com/fbritoferreira/gta6), licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
