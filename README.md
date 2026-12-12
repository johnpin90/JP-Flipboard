# JP Flipboard

A personal animated smart display by JP Solutions. No backend, accounts, build system or paid hosting required.

**[Open JP Flipboard](https://johnpin90.github.io/JP-Flipboard/)** (after enabling GitHub Pages).

## Features
- Ambient pixel-art mountain cabin, ocean sunset, starry night and rainy forest.
- Retro flip clock, dim nightstand, dashboard and classic mechanical letter board.
- Synthesized mechanical clicks with adjustable volume and speed; sound requires a user interaction.
- Responsive portrait/landscape layouts; optional view rotation and screen wake lock where supported.
- Optional weather via direct Open-Meteo requests every 30 minutes, for personal noncommercial use. Choose a city or grant location access in settings. No keys or backend. See https://open-meteo.com/en/terms.
- Local preferences, editable message and manual agenda; no Apple Calendar or Shortcuts integration yet.
- PWA manifest and offline application cache. Weather is not refreshed offline.

## Deploy
In Settings > Pages, select Deploy from a branch, main, / (root), then Save. No build or package installation required. To run locally, serve the repository with any static HTTP server.

## iPhone and iPad
Open the Pages URL in Safari and choose Share > Add to Home Screen. Use the sound control or a mode button to unlock audio. Screen wake lock/fullscreen support varies by device; Auto-Lock or Guided Access may be required. Nightstand mode mutes mechanical sound. Settings and agenda stay in browser storage; clearing website data removes them. No cloud synchronization.

This is an initial prototype; device-specific audio, PWA installation, offline and layout behavior should be tested on actual iOS devices.
