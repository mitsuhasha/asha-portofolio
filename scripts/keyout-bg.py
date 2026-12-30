#!/usr/bin/env python3
"""Make a flat background transparent (animated GIF safe).

Flood-fills from the image borders through pixels close to the corner
background colour, so enclosed light areas (e.g. cream fur) are never
keyed out. One pixel of anti-alias halo next to the cleared region is
removed too when it is a background/outline blend.
Usage: python scripts/keyout-bg.py <input.gif|png> <output.gif|png> [threshold=35]
"""
import sys
from collections import deque
from PIL import Image
import numpy as np

def clear_mask(rgba: Image.Image, threshold: float) -> Image.Image:
    a = np.asarray(rgba.convert("RGB")).astype(np.int32)
    h, w = a.shape[:2]
    bg = a[2, 2].astype(np.int32)
    dist = np.sqrt(((a - bg) ** 2).sum(axis=2))
    close = dist < threshold
    seen = np.zeros((h, w), dtype=bool)
    q = deque()
    for x in range(w):
        for y in (0, h - 1):
            if close[y, x] and not seen[y, x]:
                seen[y, x] = True; q.append((x, y))
    for y in range(h):
        for x in (0, w - 1):
            if close[y, x] and not seen[y, x]:
                seen[y, x] = True; q.append((x, y))
    while q:
        x, y = q.popleft()
        for nx, ny in ((x+1,y),(x-1,y),(x,y+1),(x,y-1)):
            if 0 <= nx < w and 0 <= ny < h and not seen[ny, nx] and close[ny, nx]:
                seen[ny, nx] = True; q.append((nx, ny))
    # remove 1px anti-aliased halo adjacent to cleared area
    halo = np.zeros_like(seen)
    halo[1:, :] |= seen[:-1, :]; halo[:-1, :] |= seen[1:, :]
    halo[:, 1:] |= seen[:, :-1]; halo[:, :-1] |= seen[:, 1:]
    seen |= halo & (dist < 120)
    return Image.fromarray((~seen * 255).astype(np.uint8), "L")

def key_frame(frame: Image.Image, threshold: float) -> Image.Image:
    rgba = frame.convert("RGBA")
    mask = clear_mask(rgba, threshold)          # 0 where background
    rgb = rgba.convert("RGB")
    p = rgb.convert("P", palette=Image.ADAPTIVE, colors=255)
    clear = Image.new("P", p.size, 255)
    inv = mask.point(lambda v: 255 - v)         # 255 where background
    p.paste(clear, (0, 0), inv)
    p.info["transparency"] = 255
    return p

def main() -> None:
    src, dst = sys.argv[1], sys.argv[2]
    threshold = float(sys.argv[3]) if len(sys.argv) > 3 else 35
    im = Image.open(src)
    frames, durations = [], []
    for i in range(getattr(im, "n_frames", 1)):
        im.seek(i)
        frames.append(key_frame(im.copy(), threshold))
        durations.append(im.info.get("duration", 100))
    kw = dict(save_all=True, append_images=frames[1:], loop=0, disposal=2)
    if len(frames) > 1:
        kw["duration"] = durations
    frames[0].save(dst, **kw)
    out = Image.open(dst)
    print(f"{dst}: {out.size[0]}x{out.size[1]}, frames={getattr(out, 'n_frames', 1)}, "
          f"corner alpha={out.convert('RGBA').getpixel((3,3))[3]} (0 = transparent)")

if __name__ == "__main__":
    main()
