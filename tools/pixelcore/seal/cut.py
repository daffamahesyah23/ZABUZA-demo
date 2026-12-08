"""cut.py LIT.png LIT_depth.png FX.png DISTRICT.webp OUTDIR — build the Heartwood seal sprites.

heartwood-seal.png: the lattice (132 × 168, world origin (816, 136)), masked by the district painting's own opening
(the sky seen through the arch, closed over small gaps, largest region only, grown 3 px onto the jambs, minus the ivy that
hangs in front); then Harun's key at x 134 (26 × 12, its bow centre at (4, 6)).
heartwood-seal-fx.png: the 30 lock-light cells (64 × 64, seven a row), straight alpha from brightness.
"""
import sys
import numpy as np
from PIL import Image
from scipy import ndimage
lit, depth, fx, district, out = sys.argv[1:6]
X0, Y0, W, H = 816, 136, 132, 168
paint = np.asarray(Image.open(district).convert('RGB')).astype(int)[Y0:Y0 + H, X0:X0 + W]
r, g, b = paint[..., 0], paint[..., 1], paint[..., 2]
sky = ndimage.binary_closing((b > r + 12) & (b >= g - 6), iterations=2)
lab, n = ndimage.label(sky); sizes = ndimage.sum(sky, lab, range(1, n + 1)); opening = lab == (1 + int(np.argmax(sizes)))
opening = ndimage.binary_fill_holes(opening)
ivy = (g > b + 4) & (g > r + 4) & (g > 70)
hole = ndimage.binary_dilation(opening, iterations=3) & ~(ivy & opening)
sheet = Image.open(lit).convert('RGBA'); d = np.asarray(Image.open(depth).convert('L')) > 0
a = np.asarray(sheet).copy(); a[..., 3] = np.where(d, 255, 0); sheet = Image.fromarray(a)
lat = np.asarray(sheet.crop((0, 0, W, H))).copy(); lat[..., 3] = np.where(hole, lat[..., 3], 0)
key = sheet.crop((296, 6, 322, 18))
atlas = Image.new('RGBA', (W + 30, H)); atlas.paste(Image.fromarray(lat), (0, 0)); atlas.paste(key, (W + 2, 0))
atlas.save(f'{out}/heartwood-seal.png', optimize=True)
f = np.asarray(Image.open(fx).convert('RGB').crop((0, 0, 448, 320))).astype(np.float32) / 255
m = f.max(axis=2); alpha = np.clip(m * 1.25, 0, 1) ** 0.85
rgb = np.clip(np.where(alpha[..., None] > 0.004, f / np.maximum(alpha[..., None], 1e-3), 0), 0, 1)
o = np.dstack([rgb, alpha]); o[alpha < 0.02] = 0
Image.fromarray((o * 255 + 0.5).astype(np.uint8), 'RGBA').save(f'{out}/heartwood-seal-fx.png', optimize=True)
print('ok', atlas.size, int(hole.sum()))
