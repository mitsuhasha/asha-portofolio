# ASSET_GUIDE — replacing placeholders (no HTML/CSS editing)

## Folders
| Folder | What goes there |
|---|---|
| `assets/gallery/environments/` | Environment renders → category **Environments** |
| `assets/gallery/buildings/` | Building renders → **Buildings** |
| `assets/gallery/props/` | Prop renders → **Props** |
| `assets/gallery/characters/` | Character renders & character sheets → **Characters** |
| `assets/illustrations/` | Mascot, about art, meadow banner, flowers, logo (exact filenames below) |
| `assets/icons/` | Tool icons — name by slug, e.g. `roblox-studio.png`, `blender.webp`, `krita.png` (32–40px display) |
| `assets/fonts/` | Display font in use: `Bryndan_Write.ttf` (from `Bryndan-Write-Book.zip`). To change font later, see `assets/fonts/README.md` |

## Required illustration filenames (any supported extension)
`hero-girl-cat` (280–360px wide display) · `about-girl-left` · `about-cat-right` ·
`meadow-banner` (wide strip behind the Gallery heading) · `flowers-left` · `flowers-right` · `flower-logo` (small, ~34px display) ·
`contact-left` · `contact-right` (Contact corner doodles)

Supported: PNG, JPG, JPEG, WebP, GIF (animated playback preserved everywhere), AVIF, BMP, SVG.
Transparent backgrounds are preserved (`object-fit: contain`, aspect ratio never distorted).

## Add gallery art — 3 steps
1. Copy image(s) into the matching category folder. **Done** — filename becomes the caption (`sunset-path.webp` → “Sunset Path”). Any extension works; unlimited items.
2. Refresh the data: `npm run gallery` (Windows-friendly, just Node — no install needed).
   Or keep it automatic while working: `npm run gallery:watch`.
3. Hard-refresh the browser (Ctrl+F5).

Replacing a placeholder: name the file after its title, e.g. `sunset-path.webp`, `japanese-shop-building.png`, `muscle-titan.gif` — it swaps into that placeholder's slot. Other files are added as new items.

Optional custom titles/ratios: edit `assets/gallery/gallery.json` keyed by exact filename, then `npm run gallery`.

Recommended sizes: gallery renders 1000–2000px on the long side (lightbox shows original resolution — keep files reasonable for web); illustrations ~2× their display size (e.g. hero 700px+, banner 2200px wide).

## Edit text & contact (one file)
`assets/js/config.js` — subtitle, About text, tools list, Terms accordion text, **Discord URL** (opens in a new tab) and **email** (mailto). Change values, refresh. No other edits.

## Preview
- `npm run dev` → http://localhost:5173 (keep `npm run gallery:watch` running too, or re-run `npm run gallery` after adding files)
- Or open `index.html` directly — but run `npm run gallery` first so `gallery-data.js` exists.

## Notes
- Missing files never show broken-image icons; the labelled placeholder remains.
- Clicking a real artwork opens the lightbox (arrows/Esc/swipe/zoom, GIFs animate). Placeholders are non-interactive.
- Keep `references/` out of any deploy — it is design reference only.
