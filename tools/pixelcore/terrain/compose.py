"""Cut the stitched pixelcore renders down to the terrain the game draws.

  python3 compose.py BASEDIR MAPDIR RENDERDIR DIST [key ...]

Each map's render (RENDERDIR/<key>.png) is kept only where MAPDIR/<key>.png marks terrain; everything else is
transparent, so the painting's sky, buildings and every object on the ground show through. The result goes to
DIST/assets/backgrounds/terrain/<key>.png. The Kingdom Overlook has no painting under its ground: its terrain replaces
the ground layer (assets/backgrounds/ch2/overlook-ground.png), keeping the px prep.py left out (the stones and flowers
standing on the meadow) from the layer tools/overlook/paint_terrain.py drew (BASEDIR/overlook.png).
"""
import os, sys
import numpy as np
from PIL import Image

base, maps, render, dist = sys.argv[1:5]
keys = sys.argv[5:] or sorted(f[:-4] for f in os.listdir(render) if f.endswith('.png'))
os.makedirs(os.path.join(dist, 'assets/backgrounds/terrain'), exist_ok=True)
for key in keys:
    r = np.asarray(Image.open(os.path.join(render, key + '.png')).convert('RGB'))
    m = np.asarray(Image.open(os.path.join(maps, key + '.png')))[..., 3] > 0
    if key == 'overlook':
        out = np.asarray(Image.open(os.path.join(base, 'overlook.png')).convert('RGBA')).copy()
        out[m, :3] = r[m]; out[m, 3] = 255
        path = os.path.join(dist, 'assets/backgrounds/ch2/overlook-ground.png')
    else:
        out = np.zeros(r.shape[:2] + (4,), np.uint8); out[m, :3] = r[m]; out[m, 3] = 255
        path = os.path.join(dist, 'assets/backgrounds/terrain', key + '.png')
    Image.fromarray(out, 'RGBA').save(path, optimize=True)
    print(key, path, os.path.getsize(path))
