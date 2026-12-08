"""Turn the green pipe squares of dist/assets/props/waterworks-board.png into grey iron.

  python3 iron_pipes.py SRC DST

Only the pipe sheet (x >= 320) changes; the wall, frame, cistern and tank stay as rendered. A px is pipe when green
clearly leads red and blue; it keeps its tone (lit band, shade side, collars, outline) on a cool iron ramp, a little
darker than the stone squares so the pipes still read. Run it again after tools/pixelcore/boards renders ?part=water.
"""
import sys
import numpy as np
from PIL import Image

src, dst = sys.argv[1:3]
a = np.asarray(Image.open(src).convert('RGB')).astype(float)
r, g, b = a[..., 0], a[..., 1], a[..., 2]
green = (g > r + 18) & (g > b + 18)
green[:, :320] = False
L = r * .3 + g * .59 + b * .11
iron = np.stack([L * .80, L * .84, L * .90], -1)          # cool grey, a step under the stone
a[green] = iron[green]
Image.fromarray(a.clip(0, 255).astype(np.uint8)).save(dst)
print('recoloured', int(green.sum()), 'px')
