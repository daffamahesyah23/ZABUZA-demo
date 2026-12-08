"""alpha.py FX.png OUT.png — turn the emissive-on-black frames into straight-alpha RGBA.

Alpha follows brightness (the brightest channel, eased so the faint bloom stays a soft tint); the colour is divided
back out, so the glow keeps its gold over any background with ordinary alpha blending.
"""
import sys
import numpy as np
from PIL import Image
a = np.asarray(Image.open(sys.argv[1]).convert('RGB')).astype(np.float32) / 255
m = a.max(axis=2)
alpha = np.clip(m * 1.25, 0, 1) ** 0.85
rgb = np.where(alpha[..., None] > 0.004, a / np.maximum(alpha[..., None], 1e-3), 0)
rgb = np.clip(rgb, 0, 1)
out = np.dstack([rgb, alpha]); out[alpha < 0.02] = 0
Image.fromarray((out * 255 + 0.5).astype(np.uint8), 'RGBA').save(sys.argv[2], optimize=True)
