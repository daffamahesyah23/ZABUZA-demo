"""Hand poses and the Royal Binding seal for the Rootbound King, painted in the style of the user's design.

The design (boss-design.png) shows one hand pose: open, fingers hanging. The fight needs more, so this paints new hands
in the design's own palette and manner: stone lit from the upper left, a dark contour round every stone piece, a cream
outer outline, a little moss. extract.py calls these and fixes each hand to the wrist of each forearm.

  fist  - knuckles down, thumb folded in      (strike, slam, pursuit, shield)
  claw  - fingers spread and hooked           (the grasp while it hunts, thorn burst, the roar)
  grip  - fingers driven down into the floor  (the grasp once it lands)
  palm  - flat, fingers forward               (low sweep)
  seal  - the Royal Binding Device clamped to the chest: an iron ring, a gold rim, the crown mark, four clamps
"""
import math
import numpy as np
from PIL import Image, ImageDraw

K, DEEP, SD, SM, SL, SH = '#291d28', '#3a2c34', '#5a4a4b', '#82766f', '#a0958a', '#c0b5a8'
OUTLINE, MOSS, MOSS_L = '#bcae9f', '#8a8645', '#aca659'
IRON = ['#1f1a1e', '#3a3238', '#5a5058', '#7d7278']
GOLD = ['#5e4418', '#8a6a2a', '#c8a568', '#e6c78e', '#fff0c0']
AMBER = ['#9a4a1c', '#e0802c', '#ffc46a', '#fff0b0']
WRIST = 12  # the hand canvas column that sits under the middle of the forearm


def rgb(h):
    return (int(h[1:3], 16), int(h[3:5], 16), int(h[5:7], 16), 255)


def hsh(x, y, k):
    n = (x * 374761393 + y * 668265263 + k * 2147483647) & 0xffffffff
    n = (n ^ (n >> 13)) * 1274126177 & 0xffffffff
    return ((n ^ (n >> 16)) & 0xffff) / 65535


class Canvas:
    def __init__(self, w, h, seed):
        self.w, self.h, self.seed = w, h, seed
        self.px = {}

    def mask_poly(self, pts, dx=0):
        m = Image.new('L', (self.w, self.h), 0)
        ImageDraw.Draw(m).polygon([(x + dx, y) for x, y in pts], fill=1, outline=1)
        return np.array(m, bool)

    def mask_capsule(self, pts, r0, r1, dx=0):
        m = np.zeros((self.h, self.w), bool)
        seg = []
        for (ax, ay), (bx, by) in zip(pts, pts[1:]):
            n = max(2, int(math.hypot(bx - ax, by - ay) * 3))
            seg += [(ax + (bx - ax) * i / n, ay + (by - ay) * i / n) for i in range(n)]
        seg.append(pts[-1])
        for i, (x, y) in enumerate(seg):
            r = r0 + (r1 - r0) * i / max(1, len(seg) - 1)
            for yy in range(int(y - r - 1), int(y + r + 2)):
                for xx in range(int(x + dx - r - 1), int(x + dx + r + 2)):
                    if 0 <= xx < self.w and 0 <= yy < self.h and math.hypot(xx + .5 - x - dx, yy + .5 - y) <= r + .15:
                        m[yy, xx] = True
        return m

    def stone(self, m, tone=0, moss=None):
        """One stone piece: a dark contour, then a face lit from the upper left, darker to the lower right."""
        m = m.copy()  # a piece never touches the canvas edge, so its contour always closes
        m[0, :] = m[-1, :] = False
        m[:, 0] = m[:, -1] = False
        inner = m.copy()
        inner[1:, :] &= m[:-1, :]; inner[:-1, :] &= m[1:, :]; inner[:, 1:] &= m[:, :-1]; inner[:, :-1] &= m[:, 1:]
        ramp = [DEEP, SD, SM, SL, SH]
        for y, x in zip(*np.nonzero(m)):
            if not inner[y, x]:
                self.px[(x, y)] = K
                continue
            up = not inner[y - 1, x] or not inner[y, x - 1]
            dn = not inner[y + 1, x] or not inner[y, x + 1]
            t = 2 + tone + (1 if up else 0) - (1 if dn and not up else 0)
            if up and not inner[y - 1, x] and not inner[y, x - 1]:
                t += 1
            if not up and not dn and hsh(x >> 1, y, self.seed) < .14:
                t -= 1
            self.px[(x, y)] = ramp[max(0, min(4, t))]
            if moss and moss(x, y) and up:
                self.px[(x, y)] = MOSS_L if hsh(x, y, self.seed + 3) < .5 else MOSS

    def outline(self):
        filled = set(self.px)
        for (x, y) in list(filled):
            for ox, oy in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                q = (x + ox, y + oy)
                if q not in filled and 0 <= q[0] < self.w and 0 <= q[1] < self.h:
                    self.px[q] = OUTLINE

    def image(self):
        a = np.zeros((self.h, self.w, 4), np.uint8)
        for (x, y), c in self.px.items():
            a[y, x] = rgb(c)
        return Image.fromarray(a)


def hand(pose):
    """A left-arm hand on a 34x21 canvas, its wrist centred on column WRIST+6 at row 0."""
    c = Canvas(34, 21, {'fist': 3, 'claw': 5, 'grip': 7, 'palm': 9}[pose])
    d = 6
    mossy = lambda x, y: y < 3 and 9 < x < 18
    if pose == 'fist':
        c.stone(c.mask_poly([(4, 0), (19, 0), (20, 3), (20, 8), (3, 8), (3, 3)], d), 0, mossy)
        for i, x0 in enumerate((3, 7, 11, 15)):
            c.stone(c.mask_poly([(x0, 7), (x0 + 1, 6), (x0 + 3, 6), (x0 + 4, 7), (x0 + 4, 11), (x0 + 3, 12), (x0 + 1, 12), (x0, 11)], d), 1 if i == 0 else 0)
        c.stone(c.mask_poly([(18, 3), (21, 4), (22, 8), (20, 11), (17, 10), (17, 5)], d), -1)
    elif pose == 'claw':
        c.stone(c.mask_poly([(5, 0), (18, 0), (19, 5), (16, 8), (7, 8), (4, 5)], d), 0, mossy)
        for pts, tone in (([(6, 5), (2, 10), (1, 16)], 1), ([(9.5, 7), (8, 13), (8, 18)], 0), ([(13.5, 7), (15, 13), (16, 18)], 0), ([(17, 4), (22, 8), (23, 14)], -1)):
            c.stone(c.mask_capsule(pts, 2.7, 1.3, d), tone)
    elif pose == 'grip':
        c.stone(c.mask_poly([(4, 0), (19, 0), (20, 6), (3, 6)], d), 0, mossy)
        for i, x0 in enumerate((2, 6, 11, 15)):
            c.stone(c.mask_poly([(x0, 5), (x0 + 4, 5), (x0 + 4 + (i - 1.5) * .6, 10), (x0 + 3 + (i - 1.5), 13), (x0 + 1 + (i - 1.5), 13), (x0 + (i - 1.5) * .6, 10)], d), 1 if i == 0 else 0)
        c.stone(c.mask_poly([(19, 2), (22, 4), (22, 9), (19, 10)], d), -1)
    elif pose == 'palm':
        c.stone(c.mask_poly([(7, 0), (20, 0), (20, 10), (7, 11)], d), 0, mossy)
        for pts, tone in (([(9, 2.2), (0, 2.4), (-4, 3.4)], 1), ([(9, 6), (-1, 6.2), (-5, 7.2)], 0), ([(10, 10.5), (4, 12.5), (0, 13.5)], -1)):
            c.stone(c.mask_capsule(pts, 2.4, 1.4, d), tone)
    c.outline()
    return c.image()


def seal():
    """The Royal Binding Device as it sits on the chest: 17x17, centre (8, 8)."""
    c = Canvas(17, 17, 13)
    cx = cy = 8
    # four iron clamps biting into the stone, under the ring
    for a in (45, 135, 225, 315):
        r = math.radians(a)
        tip = (cx + math.cos(r) * 8.2, cy + math.sin(r) * 8.2)
        m = c.mask_capsule([(cx + math.cos(r) * 4, cy + math.sin(r) * 4), tip], 1.6, .7)
        for y, x in zip(*np.nonzero(m)):
            c.px[(x, y)] = IRON[1] if (x + y) % 3 else IRON[2]
    for y in range(17):
        for x in range(17):
            d = math.hypot(x + .5 - cx - .5, y + .5 - cy - .5)
            if d > 6.2:
                continue
            if d > 5.2:
                c.px[(x, y)] = IRON[0]
            elif d > 4.1:  # the gold rim, lit top left
                lit = (x - cx) + (y - cy) < -1
                c.px[(x, y)] = GOLD[3] if lit else GOLD[1] if (x - cx) + (y - cy) > 2 else GOLD[2]
            else:
                c.px[(x, y)] = IRON[1] if d > 3 else IRON[0]
    # the kingdom's insignia in the middle: the gold lily of the royal banners (the game makes it glow)
    lily = ["..#..",
            "#.#.#",
            "#####",
            ".=#=.",
            "#.#.#",
            "..#..",
            ".###."]
    for j, row in enumerate(lily):
        for i, ch in enumerate(row):
            if ch != '.':
                c.px[(6 + i, 5 + j)] = AMBER[2] if ch == '#' else AMBER[3]
    c.outline()
    for k, v in list(c.px.items()):
        if v == OUTLINE:
            c.px[k] = IRON[0]
    return c.image()
