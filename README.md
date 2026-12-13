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
Open the Pages URL in Safari and choose Share > Add to Home Screen. Use the sound control or a mode button to unlock audio. Screen wake lock/fullscreen support varies by device; Auto-Lock or Guided Access may be required. Mechanical sound is controlled by the Sound toggle; it is not automatically muted in nightstand mode. Settings and agenda stay in browser storage; clearing website data removes them. No cloud synchronization.

This is an initial prototype; device-specific audio, PWA installation, offline and layout behavior should be tested on actual iOS devices.

## v0.2
- Seconds on the clock and classic board, with split upper/lower clock leaves and optional per-second clicks.
- Separate visual identities: bright pixel landscapes, rainbow-accent retro clock, dark amber nightstand, blue dashboard, mechanical letter board, and Color Studio.
- Color Studio: rainbow wave, mosaic, Christmas tree, pixel heart, and northern lights; select a pattern in Settings.
- On-device alarms: one-time and daily, test tone, stop and five-minute snooze. Tap the alarm icon to configure or enable audio after reopening. Only use these alarms while the app is visible, awake, and audio is active. For critical alarms and locked-screen operation use Apple Clock. No native Apple integration in this release.
- No changes to Render or other repositories. Apple Calendar and Shortcuts are deferred.

## v0.3
- Ambient photos is a separate, non-tile photographic mode, with optional minimal clock, slow pan/zoom, manual next photo, time-of-day selection and slideshow. Pixel art remains available separately.
- The web Audio Session API requests playback when the user enables audio, where supported. This can allow sound with the silent switch on, but iOS may still require a tap, may interrupt audio, and respects media volume. The mechanical sound toggle applies to nightstand mode too. Photo mode is intentionally free of per-second mechanical clicking.
- Four fixed CC0 photographs are fetched on demand from Wikimedia Commons and cached when supported. First-time loading requires internet; there is no paid image API or Render traffic. Credits:
  - [Mountains by the lake — Georgia Dixon](https://commons.wikimedia.org/wiki/File:Mountains_by_the_lake_(Unsplash).jpg)
  - [Ocean coast at sunset — Grace Caadiang](https://commons.wikimedia.org/wiki/File:Ocean_coast_at_sunset_(Unsplash).jpg)
  - [Sunset with mountain landscape — Adriel Kloppenburg](https://commons.wikimedia.org/wiki/File:Sunset_with_mountain_landscape._(Unsplash).jpg)
  - [Starry sky over a mountain and a lake — Priscilla Du Preez](https://commons.wikimedia.org/wiki/File:Starry_sky_over_a_mountain_and_a_lake_(Unsplash).jpg)
- Alarm scheduling remains foreground-only; use native Clock for important alarms. Apple integrations remain deferred.

## v0.4
- Motivation: 12 original bilingual reflections, plus private custom entries. Reggaetón: 16 original bilingual reflections, predominantly inspired by themes of Bad Bunny's music. No song lyrics, lyric translations, official artist artwork, or music playback are bundled.
- Spanish/English toggle, adjustable rotation (30 seconds to 24 hours), previous/next, optional reveal of thematic inspiration, seven animated editorial palettes, and a local clock. References are thematic associations, not quotations by the artists.
- Classic board has fewer columns on narrow phones and no overlapping label plate. Tap the expand icon for distraction-free presentation; tap the exit icon or non-control part of the display to restore controls. Browser fullscreen is platform-dependent. Existing foreground alarms remain available.
- No OpenAI API calls, API keys, or backend required.
- Research: [Rolling Stone interview on memory and heritage](https://au.rollingstone.com/music/music-features/bad-bunny-puerto-rico-new-album-acting-interview-1235227338/), [TIME interview on heartbreak and Puerto Rico](https://time.com/7204771/bad-bunny-debi-tirar-mas-fotos-interview-2025/), [Pitchfork on Un Verano Sin Ti](https://pitchfork.com/reviews/albums/bad-bunny-un-verano-sin-ti/), [Daddy Yankee Q&A](https://www.telemundo.com/entretenimiento/billboard-en-espanol/daddy-yankee-qa-tmna579246), [Feid on perspective and songwriting](https://nuevoculture.com/im-in-such-an-amazing-headspace-how-feid-shifted-his-perspective-for-feid-vs-ferxxo-ep/), [GRAMMY interview with Álvaro Díaz](https://www.grammy.com/news/alvaro-diaz-new-album-sayonara-interview-heartbreak-sad-reggaeton/).

## v0.5 — 100-song Reggaetón collection
100 distinct songs and 100 original Spanish/English reflections (200 text versions), including 25 Bad Bunny-led selections and classics/modern hits from Daddy Yankee, Don Omar, Wisin & Yandel, J Balvin, Feid, Karol G, Ozuna, Nicky Jam, Rauw Alejandro and others. This is a personalized, unranked all-time selection, including some Latin urbano crossover tracks, not a reproduction of an official top-100 chart. References identify thematic inspirations, not actual lyrics or translations. Catalog research: [Rolling Stone's all-time reggaetón survey](https://rollingstoneindia.com/100-greatest-reggaeton-songs-of-all-time/), [DJ On Demand's all-time selection](https://www.djsondemand.co.uk/top-100-reggaeton-songs-of-all-time/), [Feid streaming catalog](https://www.kworb.net/spotify/artist/2LRoIwlKmHjgvigdNGBHNo_songs.html), [Rauw Alejandro streaming catalog](https://kworb.net/spotify/artist/1mcTU81TzQhprhouKaTkpq_songs.html). Existing backgrounds, language toggle, rotation, reveal game and other modes remain intact. No API calls or subscriptions required for the quote library.

## v0.6 — Shuffle and instrumental ambience
Motivation and Reggaetón each start at a randomized card on load or mode entry, avoiding the previous displayed message when possible. Each collection is shuffled without replacement before reshuffling. The counter shows the original card index, not the order in the shuffle. Settings offers an optional mixed library; duplicate Spanish messages are merged (retaining the song reference). The original separate libraries remain available.

Use the independent Music button to enable or stop one of three original synthesized instrumental patterns: Lobby jazz, Quiet piano, and Soft ambient. Choose the soundtrack and its volume under Settings. Music is available across all modes, is off by default, and pauses while the page is hidden or an on-screen alarm is ringing. It uses the same local AudioContext and requests playback audio where supported. iOS may require a user tap after a fresh launch. There are no external recordings, streaming services, music API calls, or additional hosting fees; these are original note patterns, not arrangements of existing works. Actual audio behavior and perceived sound quality should be tested on the target device.

## v0.7 — Orbit and recorded music
Color Studio is replaced by Orbit, a quiet space-themed analog and digital clock with an original vector husky in a rocket, twinkling stars, planets, a local day-progress ring, date and optional weather. Motion is slow and can be paused, with reduced-motion support. The husky is an original generic illustration, not a photograph. The background changes with local time (decorative phases, not computed astronomical events).

The v0.6 oscillator music has been replaced by two CC BY 3.0 licensed MP3 recordings: [Backbay Lounge — Kevin MacLeod](https://commons.wikimedia.org/wiki/File:Backbay_Lounge_(ISRC_USUAN1700068).mp3) and [Gymnopédie No. 1 — Erik Satie, arranged and performed by Kevin MacLeod](https://commons.wikimedia.org/wiki/File:Gymnopedie_No._1_(ISRC_USUAN1100787).mp3). Kevin MacLeod (incompetech.com); [Creative Commons Attribution 3.0](https://creativecommons.org/licenses/by/3.0/). Recordings are unchanged and looped at playback. The source, author and license are displayed in Settings. Each track is fetched on demand from its source (approximately 8.14 MB or 7.14 MB), cached locally where supported, and decoded and looped using Web Audio. There is no continuous stream or Render backend. Internet is needed for initial loading and again if cached data is cleared. iOS may require a tap; playback and actual audio quality must be tested on the target device. The old Soft Ambient preference migrates to piano.
