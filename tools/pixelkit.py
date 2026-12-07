"""Small procedural pixel-art toolkit for ZABUZA Chapter II.

Everything is painted at the native 640x360 stage density (one image pixel
equals one stage pixel), so the game never needs to upscale a plate.
Generation is deterministic: the same seed always produces the same image.
"""
import numpy as np
from PIL import Image

BAYER4 = (np.array([[0, 8, 2, 10], [12, 4, 14, 6], [3, 11, 1, 9], [15, 7, 13, 5]]) + .5) / 16


def rgb(h):
    h = h.lstrip('#')
    return np.array([int(h[i:i + 2], 16) for i in (0, 2, 4)], dtype=np.float32)


def mix(a, b, t):
    a, b = (rgb(a) if isinstance(a, str) else a), (rgb(b) if isinstance(b, str) else b)
    return a + (b - a) * t


def hexof(c):
    c = np.clip(np.round(c), 0, 255).astype(int)
    return '#%02x%02x%02x' % tuple(c)


def ramp(a, b, n):
    """n colours between a and b (inclusive)."""
    return [hexof(mix(a, b, i / (n - 1))) for i in range(n)]


def bayer(w, h, ox=0, oy=0):
    ys, xs = np.mgrid[0:h, 0:w]
    return BAYER4[(ys + oy) % 4, (xs + ox) % 4]


class Canvas:
    def __init__(self, w, h, fill=None):
        self.w, self.h = w, h
        self.a = np.zeros((h, w, 4), np.float32)
        if fill:
            self.a[..., :3] = rgb(fill)
            self.a[..., 3] = 255

    # Basic painting ---------------------------------------------------
    def paint(self, mask, color, alpha=255):
        c = rgb(color) if isinstance(color, str) else np.asarray(color, np.float32)
        if alpha >= 255:
            self.a[mask, :3] = c
            self.a[mask, 3] = 255
        else:
            t = alpha / 255
            self.a[mask, :3] = self.a[mask, :3] * (1 - t) + c * t
            self.a[mask, 3] = np.maximum(self.a[mask, 3], alpha)

    def px(self, x, y, color, alpha=255):
        x, y = int(round(x)), int(round(y))
        if 0 <= x < self.w and 0 <= y < self.h:
            m = np.zeros((self.h, self.w), bool)
            m[y, x] = True
            self.paint(m, color, alpha)

    def rect(self, x, y, w, h, color, alpha=255):
        x0, y0 = max(0, int(x)), max(0, int(y))
        x1, y1 = min(self.w, int(x + w)), min(self.h, int(y + h))
        if x1 <= x0 or y1 <= y0:
            return
        c = rgb(color)
        if alpha >= 255:
            self.a[y0:y1, x0:x1, :3] = c
            self.a[y0:y1, x0:x1, 3] = 255
        else:
            t = alpha / 255
            self.a[y0:y1, x0:x1, :3] = self.a[y0:y1, x0:x1, :3] * (1 - t) + c * t
            self.a[y0:y1, x0:x1, 3] = np.maximum(self.a[y0:y1, x0:x1, 3], alpha)

    def shaded(self, mask, value, colors, dither=.5):
        """Paint mask with a quantized ramp. value in [0,1] chooses the colour.
        dither controls how wide the ordered-dither band is between tones."""
        n = len(colors)
        v = np.clip(value, 0, 1) * (n - 1)
        base = np.floor(v)
        frac = v - base
        th = bayer(self.w, self.h)
        # Only dither inside a narrow band around the boundary to keep clean clusters.
        up = frac > (1 - dither / 2) + (th - .5) * dither
        idx = np.clip(base + up, 0, n - 1).astype(int)
        for i, col in enumerate(colors):
            m = mask & (idx == i)
            if m.any():
                self.paint(m, col)

    def outline(self, mask, color, sides='all', alpha=255):
        """Darken pixels of mask that touch transparency on the given sides."""
        out = np.zeros_like(mask)
        def shift(m, dy, dx):
            r = np.zeros_like(m)
            ys = slice(max(dy, 0), m.shape[0] + min(dy, 0))
            yd = slice(max(-dy, 0), m.shape[0] + min(-dy, 0))
            xs = slice(max(dx, 0), m.shape[1] + min(dx, 0))
            xd = slice(max(-dx, 0), m.shape[1] + min(-dx, 0))
            r[yd, xd] = m[ys, xs]
            return r
        dirs = {'top': (-1, 0), 'bottom': (1, 0), 'left': (0, -1), 'right': (0, 1)}
        for k, (dy, dx) in dirs.items():
            if sides == 'all' or k in sides:
                out |= mask & ~shift(mask, dy, dx)
        self.paint(out, color, alpha)
        return out

    def stamp(self, other, x, y):
        """Alpha-composite another Canvas at integer (x, y)."""
        x, y = int(x), int(y)
        sx0, sy0 = max(0, -x), max(0, -y)
        dx0, dy0 = max(0, x), max(0, y)
        w = min(other.w - sx0, self.w - dx0)
        h = min(other.h - sy0, self.h - dy0)
        if w <= 0 or h <= 0:
            return
        src = other.a[sy0:sy0 + h, sx0:sx0 + w]
        dst = self.a[dy0:dy0 + h, dx0:dx0 + w]
        t = src[..., 3:4] / 255
        dst[..., :3] = dst[..., :3] * (1 - t) + src[..., :3] * t
        dst[..., 3] = np.maximum(dst[..., 3], src[..., 3])

    def image(self):
        return Image.fromarray(np.clip(np.round(self.a), 0, 255).astype(np.uint8), 'RGBA')

    def save(self, path, opaque=False, colors=None):
        im = self.image()
        if opaque:
            im = im.convert('RGB')
        if colors:
            # Palette PNGs keep plates small without changing their pixels.
            im = im.quantize(colors=colors, method=Image.Quantize.FASTOCTREE, dither=Image.Dither.NONE)
        im.save(path, optimize=True)


# Noise --------------------------------------------------------------------
def _smooth(t):
    return t * t * (3 - 2 * t)


def noise1d(n, scale, seed=0, octaves=3, persistence=.5):
    rng = np.random.default_rng(seed)
    out = np.zeros(n, np.float32)
    amp, total, s = 1.0, 0.0, scale
    for _ in range(octaves):
        pts = int(n / s) + 3
        vals = rng.random(pts).astype(np.float32)
        x = np.arange(n) / s
        i = np.floor(x).astype(int)
        f = _smooth(x - i)
        out += amp * (vals[i] * (1 - f) + vals[i + 1] * f)
        total += amp
        amp *= persistence
        s /= 2
    return out / total


def noise2d(w, h, scale, seed=0, octaves=3, persistence=.5):
    rng = np.random.default_rng(seed)
    out = np.zeros((h, w), np.float32)
    amp, total, s = 1.0, 0.0, scale
    for _ in range(octaves):
        gw, gh = int(w / s) + 3, int(h / s) + 3
        g = rng.random((gh, gw)).astype(np.float32)
        ys, xs = np.mgrid[0:h, 0:w] / s
        xi, yi = np.floor(xs).astype(int), np.floor(ys).astype(int)
        fx, fy = _smooth(xs - xi), _smooth(ys - yi)
        a = g[yi, xi] * (1 - fx) + g[yi, xi + 1] * fx
        b = g[yi + 1, xi] * (1 - fx) + g[yi + 1, xi + 1] * fx
        out += amp * (a * (1 - fy) + b * fy)
        total += amp
        amp *= persistence
        s /= 2
    return out / total


# Shapes -------------------------------------------------------------------
def below(heights, h):
    """Mask of pixels at or below a per-column height line."""
    ys = np.arange(h)[:, None]
    return ys >= np.round(heights)[None, :]


def disc(w, h, cx, cy, rx, ry=None):
    ry = rx if ry is None else ry
    ys, xs = np.mgrid[0:h, 0:w]
    return ((xs - cx) / max(rx, .5)) ** 2 + ((ys - cy) / max(ry, .5)) ** 2 <= 1


def poly(w, h, pts):
    from PIL import ImageDraw
    im = Image.new('1', (w, h), 0)
    ImageDraw.Draw(im).polygon([tuple(map(float, p)) for p in pts], fill=1)
    return np.array(im, bool)


def line_mask(w, h, pts, width=1):
    from PIL import ImageDraw
    im = Image.new('1', (w, h), 0)
    ImageDraw.Draw(im).line([tuple(map(float, p)) for p in pts], fill=1, width=width)
    return np.array(im, bool)


def canopy(c, blobs, colors, light=(-.6, -.8), outline=None, seed=0, clump=.42, rim=True):
    """Paint foliage as clusters of leaf clumps with crisp, unditherd tones.

    blobs: [(cx, cy, r) or (cx, cy, rx, ry)], back to front. colors run dark -> light.
    Every blob is split into smaller clumps; each clump is lit as a little sphere
    and also inherits the light of the blob it belongs to, which gives the classic
    cauliflower read of pixel-art trees without noisy dithering."""
    lx, ly = light
    ln = (lx * lx + ly * ly) ** .5
    lx, ly = lx / ln, ly / ln
    rng = np.random.default_rng(seed)
    union = np.zeros((c.h, c.w), bool)
    idx = np.zeros((c.h, c.w), np.int32)
    n = len(colors)
    for b in blobs:
        cx, cy = b[0], b[1]
        rx = b[2]
        ry = b[3] if len(b) > 3 else b[2]
        r = max(rx, ry)
        x0, x1 = int(max(0, cx - rx - 3)), int(min(c.w, cx + rx + 4))
        y0, y1 = int(max(0, cy - ry - 3)), int(min(c.h, cy + ry + 4))
        if x1 <= x0 or y1 <= y0:
            continue
        ys, xs = np.mgrid[y0:y1, x0:x1]
        # Clumps: several small spheres inside the blob, the outer ones make the leafy rim.
        k = max(3, int((rx * ry) / (r * clump) ** 2 * 1.6))
        clumps = []
        for i in range(k):
            a = rng.uniform(0, 2 * np.pi)
            d = np.sqrt(rng.uniform(0, 1)) * .78
            cr = r * clump * rng.uniform(.7, 1.15)
            clumps.append((cx + np.cos(a) * d * rx, cy + np.sin(a) * d * ry, cr))
        # Order clumps so the lit ones sit on top.
        clumps.sort(key=lambda q: (q[0] - cx) * lx + (q[1] - cy) * ly, reverse=True)
        local = np.zeros(xs.shape, bool)
        level = np.zeros(xs.shape, np.int32)
        for qx, qy, qr in clumps:
            dx, dy = (xs - qx) / qr, (ys - qy) / qr
            m = dx * dx + dy * dy <= 1
            # Blob light (where the clump sits in the crown) + clump light (its own roundness).
            bl = -(((qx - cx) / rx) * lx + ((qy - cy) / ry) * ly)
            cl = -(dx * lx + dy * ly)
            rr = dx * dx + dy * dy
            base_lv = np.clip(np.round((.45 + .42 * bl) * (n - 1)), 0, n - 2)
            lv = np.full(xs.shape, base_lv, np.int32)
            lv = np.where((cl > .38) & (rr > .25), base_lv + 1, lv)
            lv = np.where((cl < -.45) & (rr > .45), base_lv - 1, lv)
            lv = np.clip(lv, 0, n - 1).astype(np.int32)
            level = np.where(m, lv, level)
            local |= m
        sub = union[y0:y1, x0:x1]
        ix = idx[y0:y1, x0:x1]
        ix[local] = level[local]
        sub |= local
    for i, col in enumerate(colors):
        m = union & (idx == i)
        if m.any():
            c.paint(m, col)
    if outline:
        c.outline(union, outline, sides=('bottom', 'left', 'right'))
    return union
