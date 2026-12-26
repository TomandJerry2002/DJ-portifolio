# Benjamin Solomon — DJ & Beatboxer

Vite + React port of `Benji Beats.dc.html` (latest design, 26 Dec 2026).

## Run
```
npm install
npm run dev      # http://localhost:5173
npm run build    # static site in dist/
```

## What's in this version
- No loading screen: the site opens straight on the hero.
- His photo (`public/images/photo-07.webp`) sits fixed behind the whole site; About and the footer are tinted so text stays readable.
- About: the turntable sits on the poster. Drag the record onto the platter, it spins, the deck fades and the poster forms. Double-tap or double-click the poster to zoom in and read it, drag to move around, double-tap again to zoom out. "Spin again" brings the deck back.

## Files
- `src/App.jsx`: all content (`SITE` at the top) and site logic: intro, scroll choreography, O-portal, DJ stage, record deck and text portrait, lightbox, Lil Benji and the hidden *Beat back* game, CRT/WebGL effects.
- `src/View.jsx`: the markup. Every value comes from `renderVals()` in App.jsx.
- `src/globals.css`: colour/type tokens and resets. `src/pseudo.css`: hover/focus states.
- `public/images/`: photos, Lil Benji sprites, `benji-portrait.jpg` (hero portal).

## Edit content
Change text, links, images and settings in `SITE` (App.jsx). Notable settings:
- `siteBg`: the background photo and which part of it stays in view (`pos`).
- `about.deck`: the record, its labels and the zoom / spin-again button text.
- `hero.portal`: which letter opens and the portal photo.
- `mascot.game`: Beat back trigger (hold Lil Benji / type "beat") and the four voices.
- `App.defaultProps`: `crtStrength`, `scrollWarp`, `skipIntro`.

## Still placeholder
- Music: `SITE.dj.mix` loops the 30s Spotify preview. Swap `preview` for your own MP3 for the full track.
- Real beatbox recordings for the Beat back voices (synth stand-ins now).
- Your domain in og/meta tags once live.
