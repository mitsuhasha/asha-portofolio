# Asha Portofolio

Cute handmade personal portfolio for a stylized 3D artist (Roblox environments, buildings & props).
Single scrolling page: Home · Gallery · About Me · Terms of Service · Contact Me.
All artwork is currently **labelled placeholders** — drop real files in and they appear automatically (see `ASSET_GUIDE.md`).

## Quick start
```bat
npm run gallery     :: scan folders → gallery data (run after adding images)
npm run dev         :: http://localhost:5173
npm run gallery:watch :: optional: auto-rescan while you drop files in
```

## Stack
Plain HTML/CSS/vanilla JS + tiny Node scripts. No build step, no dependencies. GitHub Pages-ready (relative paths).
- `assets/js/config.js` — all editable text/contact/terms
- `assets/js/gallery-data.js`, `assets/js/assets-data.js` — **generated**, don't hand-edit
- `scripts/build-gallery.mjs` — discovery (folders → categories, filenames → titles, any image extension)
- `scripts/serve.mjs` — zero-dependency local server

## Design tokens
White background, sage `#A8BF83`, powder blue `#A6C9E8`, heading brown `#493B30`, body green `#394332`.
Display: Bryndan Write (`assets/fonts/Bryndan_Write.ttf`, artist-supplied) with DynaPuff fallback; swap instructions in `assets/fonts/README.md`. Body: Nunito.

## Status
See `CHANGELOG.md` (gates/checks) and `REVIEW.md`. Not published or deployed.
