# CHANGELOG

## v01.13 — police commission diorama + patrol car added
- `Screenshot 2026-12-31 200526` (commissioned police parade-ground diorama for a friend) → `gallery/environments/police-parade-ground.jpg` "Police Parade Ground" (slot 05; resized/JPG for web, 2.17MB → 191KB). `Screenshot 2026-12-31 200916` (POLISI patrol car) → `gallery/props/police-patrol-car.png` "Police Patrol Car" (slot 08, slight bottom crop). Gallery now 6 real + 2 placeholders (04 Props, 06 Buildings).
- Verified via headless Edge DOM dump + HTTP 200s (screenshot capture was mid-anchor-scroll, not usable). Pushed to GitHub Pages.

## v01.12 — header face logo (myface)
- `unsorted/myface.png` → `illustrations/flower-logo.png`, filling the last placeholder (header, beside ASHA wordmark). Logo slot enlarged 34px → 44px desktop / 32px mobile so the face reads at header size. All 9 illustration slots now filled.

## v01.11 — hero corner doodles (props 5 & 6)
- `unsorted/props5.png` (flowers) → `illustrations/flowers-left.png`; `unsorted/props6.png` (house) → `illustrations/flowers-right.png`. Hero corner slots changed from wide 220×88 boxes to square `clamp(120px,17vw,200px)` (96px mobile) so the square doodles display at proper size. All 8 illustration slots now filled (only `flower-logo` remains a placeholder).
- Verified in browser (desktop + mobile hero screenshots `reviews/desktop/1440x900-hero-props56.png`, `reviews/mobile/390x844-hero-props56.png`; 0 console errors).

## v01.10 — published to GitHub Pages
- Pushed to `github.com/mitsuhasha/asha-portofolio` (`main`, 45 files; `references/`, `assets/unsorted/`, `reviews/` excluded via `.gitignore`). Enabled Pages via API (legacy build, branch `main`, `/`).
- Live at https://mitsuhasha.github.io/asha-portofolio/ — verified HTTP 200 + CSS/gallery image/hero GIF/data all reachable under the project subpath. Stored GitHub login switched from gcmodev to mitsuhasha (artist approved) to authorize the push.

## v01.9 — email corrected
- Email corrected to `mitsuhaasha@gmail.com` (config.js + index.html mailto).
- Note: a local git repo was briefly initialized then fully removed at artist's request ("dont use my git") — nothing was committed to any remote or pushed. Hosting instructions were given in chat only.

## v01.8 — real contact links
- Discord button is now a link to `https://discord.com/users/1085446256593207296` (new tab, `rel="noopener noreferrer"`), driven by `discordUrl` in `assets/js/config.js` (replaces copy-username behavior). Email button mailto now `mitsuhasha@gmail.com` (config `email`). `ASSET_GUIDE.md` updated.
- Verified in browser: anchor hrefs/target correct, 0 console errors; screenshot `reviews/desktop/1440x900-contact-links.png`.

## v01.7 — redo after artist changes (new building screenshot; mushroom screenshot deleted)
- New in `unsorted/`: `Screenshot 2026-11-25 132803.png` = Japanese shop building → cropped to `gallery/buildings/japanese-shop-building.png`, fills seed 02 (Buildings real now). Source is low-res (420px) and keeps the Studio selection outline — noted, left as-is.
- Deleted by artist from `unsorted/`: mushroom-cloud screenshot. Treated current `unsorted/` as source of truth: processed gallery copy moved back to `unsorted/mushroom-cloud.png` (preserved, no longer showcased) and seed 04 reverted to a generic Props placeholder in `scripts/build-gallery.mjs`.
- Gallery: 4 real (Kingdom Map, Japanese Shop Building, Colossal Titan, Armored Titan) + 4 placeholders. Verified in browser (Buildings filter = Japanese Shop Building + placeholder; screenshot `reviews/desktop/1440x900-gallery-redo.png`; 0 console errors).

## v01.6 — unsorted screenshots sorted into gallery; meadow banner; props 3/4 in Contact
- Processed copies (originals kept in `assets/unsorted/`): `Screenshot 2026-12-29` (windmill valley) → `gallery/environments/kingdom-map.png` "Kingdom Map" (slot 01, replaces "Sunset Path" seed per artist note); `Screenshot 2026-12-25 235332` (red Titan close-up) → `gallery/characters/colossal-titan.png` "Colossal Titan" (slot 03, sky cropped); `Screenshot 2026-12-21` (plated full-body Titan) → `gallery/characters/armored-titan.png` "Armored Titan" (slot 07); `Screenshot 2026-12-25 221622` (lava mushroom cloud VFX) → `gallery/props/mushroom-cloud.png` "Mushroom Cloud" (slot 04; mouse cursor clone-patched out, borders/sky cropped). Seed titles/slugs in `scripts/build-gallery.mjs` updated to match. Gallery now 4 real + 4 placeholders.
- `meadow.png` → `illustrations/meadow-banner.png`; CSS uses `object-fit: cover; object-position: center 80%` so the hill strip spans behind the Gallery heading.
- `props3.png` (handheld) → `illustrations/contact-left.png`, `props4.png` (envelope) → `contact-right.png`: new peeking corner slots in Contact section (build-script SLOTS + HTML + CSS). Props 1/2 remain in About sides.
- Verified in browser: lightbox opens on Kingdom Map (1/4) and closes; Characters filter = Colossal + Armored Titan; screenshots `reviews/desktop/1440x900-gallery-sorted.png`, `1440x900-contact-props34.png`; 0 console errors.

## v01.5 — Discord + Email icons in Contact buttons
- Downloaded `assets/icons/discord.svg` (Simple Icons CC0, blurple) and `assets/icons/email.svg` (Font Awesome Free solid envelope, CC BY 4.0); added 24px icons beside the Discord/Email labels in `index.html` (`.btn-icon` in CSS). Attribution in `assets/icons/README.md`.
- Verified in browser: both icons loaded at 24px, 0 console errors; screenshot `reviews/desktop/1440x900-contact-icons.png`.

## v01.4 — transparent background for hero cat GIF
- Added `scripts/keyout-bg.py` (border-connected flood-fill keying; enclosed cream fur untouched). Applied to `assets/illustrations/hero-girl-cat.gif`: flat `(252,251,250)` background → transparent on all 12 frames, animation/durations preserved, original kept in `assets/unsorted/cat-wave.gif`.
- Verified: corner alpha 0, belly/cheek alpha 255, composite preview `reviews/desktop/cat-transparent-preview.png`, in-browser hero screenshot `1440x900-hero-catwave-transparent.png`, 0 console errors.

## v01.3 — first real illustrations placed (from assets/unsorted/)
- `assets/illustrations/hero-girl-cat.gif` ← `unsorted/cat-wave.gif` (352×352, 12-frame waving-cat GIF; animates natively in hero slot).
- `assets/illustrations/about-girl-left.png` ← `unsorted/props1.png` (cube + cursor, transparent bg) and `about-cat-right.png` ← `unsorted/props2.png` (game controller) — artist instruction: use props 1/2 first for left/right. Temporary stand-ins for the eventual girl/cat art; overwrite the files (keep slot names) and run `npm run gallery` to swap later.
- CSS: `.side-ill.has-img` now bottom-aligns real art so square props sit correctly in the tall side slots.
- Originals preserved in `assets/unsorted/` (a duplicate `assets/cat waving.gif` at assets root was left untouched).
- Verified in browser: all 3 slots filled/loaded, 0 console errors; screenshots `reviews/desktop/1440x900-hero-catwave.png`, `1440x900-about-props12.png`, `reviews/mobile/390x844-about-props12.png`.

## v01.2 — tool logos added (Blender / Roblox Studio / Krita)
- Downloaded official-mark SVGs into `assets/icons/`: `blender.svg` (Wikimedia, from blender.org), `krita.svg` (Wikimedia Calligrakrita-base, CC BY-SA 4.0), `roblox-studio.svg` (Simple Icons CC0, after Wikimedia returned 429). Sources/attribution in `assets/icons/README.md`.
- Ran `npm run gallery` (3 icons discovered); verified all three render at 36px in About tools row — screenshot `reviews/desktop/1440x900-about-tool-logos.png`, 0 console errors on fresh load. (Note: hard-refresh after re-running `npm run gallery` if a previously-open tab shows stale placeholders.)

## v01.1 — artist-supplied display font wired in
- Found `assets/fonts/Bryndan-Write-Book.zip`; extracted `Bryndan_Write.ttf` to `assets/fonts/` (zip kept as supplied archive, `ffonts.net.txt` license note kept alongside).
- `assets/css/style.css`: `@font-face 'BryndanWrite'` now first in `--font-display` stack (was missing-file MiniWakukuMaru → DynaPuff). Font 404 gone.
- Verified in browser: `document.fonts.check('BryndanWrite')` true, 0 console errors; re-shot `reviews/desktop/1440x900-font-bryndan.png`, `1440x900-gallery-font-bryndan.png`, `reviews/mobile/390x844-font-bryndan.png`. Mobile nav still fits.
- Docs updated: `assets/fonts/README.md`, `README.md`, `ASSET_GUIDE.md`, `DESIGN_BRIEF.md`.

## v01 — complete placeholder build (all 7 gates)
Gate reached: 7 (per artist instruction to build the complete site, overriding the default Gate-3 pause). Not published/deployed.

Changed/created:
- `index.html` — header, hero, gallery, about, terms, contact, lightbox (semantic, relative paths).
- `assets/css/style.css` — locked palette variables, MiniWakukuMaru `@font-face` (local file path) with DynaPuff fallback, responsive clamp() type, reduced-motion support.
- `assets/js/config.js` — editable subtitle/about/tools/terms/contact (Discord + email placeholders).
- `assets/js/main.js` — illustration/icon slot filling, JS round-robin masonry (4/3/2), filters, lightbox (Esc/arrows/swipe/zoom, GIF-safe), accordion, Discord copy + fallback, active-nav observer, resize re-layout.
- `scripts/build-gallery.mjs` — `npm run gallery` / `npm run gallery:watch`: scans `assets/gallery/<category>/`, `assets/illustrations/`, `assets/icons/` (any image extension), titles from filenames, seed-placeholder replacement by slug, optional `assets/gallery/gallery.json` overrides; generates `gallery-data.js` + `assets-data.js`.
- `scripts/serve.mjs` — zero-dependency dev server (`npm run dev`, port 5173).
- `assets/gallery/{environments,buildings,props,characters}/`, `assets/illustrations/`, `assets/icons/`, `assets/fonts/` (+ README) — drop-in folders.
- Docs: `README.md`, `ASSET_GUIDE.md`, `REFERENCE_ANALYSIS.md`, `DESIGN_BRIEF.md`, `REVIEW.md`, `reviews/comparisons/v01.md`.
- Evidence: `reviews/desktop|mobile/*.png` (6 required sizes + gallery/about views), pre-fix set in `reviews-v01-prefix/`.

Checks run: browser screenshots at all 6 sizes; filter/accordion/lightbox/Discord-copy interactions exercised via Playwright; auto-discovery tested with a temporary 1×1 PNG fixture (then removed, data regenerated); `node --check` on all JS; grep confirms no `references/` paths in site code. Only console error: missing-font 404 (expected).

Limitations / next action:
1. Artist supplies licensed `assets/fonts/mini-wakuwaku-maru.otf` → exact display font activates automatically.
2. Artist drops artwork into `assets/gallery/<category>/` + illustration files into `assets/illustrations/` (see ASSET_GUIDE.md), runs `npm run gallery`.
3. Artist replaces placeholder Discord/email and terms text in `assets/js/config.js`.
4. Visual approval of v01 before any publish (GitHub Pages) — publishing not done.
