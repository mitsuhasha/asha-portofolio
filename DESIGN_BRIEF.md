# DESIGN_BRIEF (Gate 2)

- **Wordmark:** flower-logo slot + "ASHA" (header); hero title exactly "Asha Portofolio" — sage + powder blue with thin brown stroke.
- **Palette (locked):** `--background #FFFFFF`, `--sage #A8BF83`, `--powder-blue #A6C9E8`, `--heading #493B30`, `--body #394332` (+ very light tints of sage/blue for placeholders only).
- **Fonts:** Bryndan Write (`assets/fonts/Bryndan_Write.ttf`, artist-supplied zip, local `@font-face` family `BryndanWrite`) — artist approved this similar substitute for Mini Wakuwaku Maru. DynaPuff remains a fallback. Nunito for body. Display never bolded.
- **Update (v01.1):** font verified loading in browser (0 console errors); narrower/thinner handwritten cut than the reference bubble lettering — accepted as-is by artist.
- **Layout:** sticky 64px header (logo left, nav right, sage active underline); hero 92svh centered (mascot → title → subtitle → sage pill button, flower slots at bottom corners); gallery max-width 1120px, meadow-banner slot behind heading, underline filters, 4/3/2-column JS masonry (round-robin so the first row reads 01–04), captions beneath, 16px radius; About with peeking side slots + tool chips; sage-bordered accordions; Discord/Email pills.
- **Motion:** hover lift 2px / gallery scale 1.025, 150–350ms transitions, smooth scroll, reduced-motion respected.
- **Provisional items:** display font (DynaPuff stand-in), all illustrations/artwork (labelled placeholders), Discord username + email, terms copy.
