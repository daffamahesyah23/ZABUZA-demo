"""keyout.py IN.png OUT.png — the Heartwood boards: keep the board (0,0 320×204) opaque and make the sprite rows below
it transparent wherever a px is the backdrop of its row (the backdrop is flat along a row; its colour is read at the
frame's right edge, x 479, which no sprite reaches)."""
import sys
from PIL import Image
im = Image.open(sys.argv[1]).convert('RGBA'); w, h = im.size; px = im.load()
for y in range(206, h):
    bg = px[w - 1, y]
    for x in range(w):
        p = px[x, y]
        if max(abs(p[i] - bg[i]) for i in range(3)) <= 6: px[x, y] = (0, 0, 0, 0)
for y in range(0, 206):
    for x in range(320, w): px[x, y] = (0, 0, 0, 0)
im.save(sys.argv[2], optimize=True)
