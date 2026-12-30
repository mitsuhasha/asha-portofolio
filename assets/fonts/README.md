# Fonts

## Active display font: Bryndan Write (artist-supplied)
- File in use: `Bryndan_Write.ttf` — extracted from `Bryndan-Write-Book.zip` (kept alongside as the supplied archive).
- Wired in `assets/css/style.css` via `@font-face` (`BryndanWrite`), first in the display stack.
- License note in the zip (`ffonts.net.txt`) says "Free Fonts Download" from ffonts.net; font supplied by the artist as fine/licensed — used as-is per artist instruction.

## Switching to Mini Wakuwaku Maru later (optional)
1. Drop the licensed `mini-wakuwaku-maru.otf` into this folder.
2. In `assets/css/style.css`, add its `@font-face` (family `MiniWakukuMaru`) and move `'MiniWakukuMaru'` before `'BryndanWrite'` in `--font-display`.
3. Refresh — no other changes needed.
