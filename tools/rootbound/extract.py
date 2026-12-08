"""Turn the user's Rootbound King design (boss-design.png, supplied 2026-12-08) into the game's rig parts.

The design is pixel art shown at ~8 px per art pixel (7.98 across, 7.52 down). This samples each art pixel at the centre
of its block (median), drops the backdrop, then cuts the figure into the parts the game moves: the body (head, chest,
shoulder stones, the roots and the hanging tendrils) and the two forearms with their hands. Nothing is redrawn.
Each forearm is also given the hand poses painted in hands.py (fist, claw, grip, palm), fixed at its wrist, and the
Royal Binding seal is placed on the chest. It also lists the cyan pixels of the seam and eye, which the game lights.

  python3 tools/rootbound/extract.py      # writes dist/assets/bosses/rootbound-golem.png and dist/rootbound-rig.js
"""
from pathlib import Path
import json
import numpy as np
from PIL import Image
from hands import hand, seal

HERE = Path(__file__).resolve().parent
SRC = HERE / 'boss-design.png'
OUT = HERE.parent.parent / 'dist/assets/bosses/rootbound-golem.png'
RIG = HERE.parent.parent / 'dist/rootbound-rig.js'
WRISTS = {'armL': 37, 'armR': 39}  # the first row of each hand, in the arm's own rows
SEAL_AT = (38, 37)  # the centre of the seal on the chest, in the design's frame
X0, Y0, SX, OX, SY, OY = 395, 250, 7.98, 5.0, 7.52, 7.5
BG = np.array([67, 63, 90.])


def sample():
    im = np.array(Image.open(SRC).convert('RGB')).astype(float)
    cols, c = [], X0 + OX
    while c + SX < 1015:
        cols.append(c); c += SX
    rows, r = [], Y0 + OY
    while r + SY < 815:
        rows.append(r); r += SY
    out = np.zeros((len(rows), len(cols), 4), np.uint8)
    for j, r in enumerate(rows):
        for i, c in enumerate(cols):
            m = np.median(im[int(r + 2):int(r + SY - 1), int(c + 2):int(c + SX - 1)].reshape(-1, 3), 0)
            if np.abs(m - BG).sum() >= 28:
                out[j, i] = (*m.astype(np.uint8), 255)
    return out


def main():
    art = sample()
    h, w = art.shape[:2]
    yy, xx = np.mgrid[0:h, 0:w]
    filled = art[..., 3] > 0
    # the forearms and hands: below the roots that bind them to the shoulders, outside the chest
    # each arm is a whole limb: its shoulder stone, the roots round it, the forearm and the hand. It is cut from the
    # chest down the roots between them, so a limb that leaves the body takes no slice of stone with it
    arm_l = filled & (((xx <= 15) & (yy >= 16)) | ((xx <= 20) & (yy >= 41)))
    arm_r = filled & (((xx >= 59) & (yy >= 16)) | ((xx >= 55) & (yy >= 42))) & ~((yy < 19) & (xx <= 60))
    body = filled & ~arm_l & ~arm_r
    # where a part was cut from its neighbour, its edge gets the design's own dark line, so a limb that floats away
    # leaves finished edges and a joint
    dark = np.array([35, 26, 31, 255], np.uint8)
    arms = arm_l | arm_r
    def touches(a, b):
        t = np.zeros_like(a)
        t[:-1] |= b[1:]; t[1:] |= b[:-1]; t[:, :-1] |= b[:, 1:]; t[:, 1:] |= b[:, :-1]
        return a & t
    edge = touches(body, arms) | touches(arms, body)
    art[edge] = dark
    # lone art pixels a cut left stranded go
    for m in (body, arm_l, arm_r):
        n = np.zeros(m.shape, int)
        for dy in (-1, 0, 1):
            for dx in (-1, 0, 1):
                if dy or dx:
                    n += np.roll(np.roll(m, dy, 0), dx, 1)
        m &= ~(m & (n <= 1))
    parts = {}
    for name, m in (('body', body), ('armL', arm_l), ('armR', arm_r)):
        ys, xs = np.nonzero(m)
        x0, x1, y0, y1 = xs.min(), xs.max() + 1, ys.min(), ys.max() + 1
        img = np.zeros((y1 - y0, x1 - x0, 4), np.uint8)
        img[m[y0:y1, x0:x1]] = art[y0:y1, x0:x1][m[y0:y1, x0:x1]]
        parts[name] = (img, int(x0), int(y0))
    # every forearm in every pose: the forearm above the wrist, the painted hand below it (the right hand mirrored)
    for side in ('armL', 'armR'):
        img, ox, oy = parts[side]
        wr = WRISTS[side]
        cols = np.nonzero(img[wr:, :, 3].any(0))[0]
        mid = (cols.min() + cols.max() + 1) / 2
        parts[side + '_open'] = parts.pop(side)
        for pose in ('fist', 'claw', 'grip', 'palm'):
            hp = np.array(hand(pose))
            if side == 'armR':
                hp = hp[:, ::-1]
            wcol = 18 if side == 'armL' else hp.shape[1] - 18
            M = 24
            big = np.zeros((img.shape[0] + M * 2, img.shape[1] + M * 2, 4), np.uint8)
            big[M:M + wr, M:M + img.shape[1]] = img[:wr]
            hx, hy = M + int(round(mid)) - wcol, M + wr - 1
            sub = big[hy:hy + hp.shape[0], hx:hx + hp.shape[1]]
            on = hp[..., 3] > 0
            sub[on] = hp[on]
            ys, xs = np.nonzero(big[..., 3])
            x0, x1, y0, y1 = xs.min(), xs.max() + 1, ys.min(), ys.max() + 1
            parts[f'{side}_{pose}'] = (big[y0:y1, x0:x1].copy(), int(ox + x0 - M), int(oy + y0 - M))
    sl = np.array(seal())
    parts['seal'] = (sl, SEAL_AT[0] - sl.shape[1] // 2, SEAL_AT[1] - sl.shape[0] // 2)
    sheet_w = sum(p[0].shape[1] for p in parts.values()) + 2 * len(parts)
    sheet = Image.new('RGBA', (sheet_w, max(p[0].shape[0] for p in parts.values())), (0, 0, 0, 0))
    x, rects = 0, {}
    for name, (img, ox, oy) in parts.items():
        sheet.paste(Image.fromarray(img), (x, 0))
        rects[name] = [x, 0, img.shape[1], img.shape[0], ox, oy]
        x += img.shape[1] + 2
    sheet.save(OUT)
    RIG.write_text('// Generated by tools/rootbound/extract.py: where each part of the Rootbound King sits on its sheet\n'
                   '// [sheet x, y, w, h, x and y of its top-left in the design\'s 77x74 frame]. Do not edit by hand.\n'
                   'export const RECT=' + json.dumps(rects, separators=(',', ':')) + '\n')
    # the seam and eye: cyan art pixels of the body
    r, g, b = art[..., 0].astype(int), art[..., 1].astype(int), art[..., 2].astype(int)
    cyan = np.argwhere(body & (b > 150) & (g > 150) & (r < 170))
    print('frame', w, h)
    print('CYAN', ','.join(f'{x},{y}' for y, x in cyan))


if __name__ == '__main__':
    main()
