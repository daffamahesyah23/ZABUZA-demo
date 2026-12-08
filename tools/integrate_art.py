"""Fit the user's Chapter II background paintings to the 640×360 stage.

The user paints each background with an image generator from ART_BRIEF_CHAPTER_II.md and
sends it as one picture per map. This tool keeps the picture whole and resamples it once,
offline, to stage density, so the game draws it 1:1 and scrolling cannot shimmer.

  python3 tools/integrate_art.py SOURCE_DIR          # writes dist/assets/backgrounds/ch2/*.webp (ch3/ for PLAN3)
  python3 tools/integrate_art.py SOURCE_DIR --check  # prints the plan, writes nothing

Separate interactive objects (the raft, gates, crates) are drawn in code, so a copy of one that
the painting already contains is painted out here (`patches`).
"""
import sys
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / 'dist/assets/backgrounds/ch2'
OUT3 = ROOT / 'dist/assets/backgrounds/ch3'
H = 360
# Source file name (as sent) → map key, stage width, and the source rows to keep (top, bottom) as fractions.
PLAN = {
    'Campfire Hill(Morning).png': ('dawn', 900, None),
    'Everwold Entrance #U2014 the river crossing.png': ('ferrybank', 1080, None),
    'Everwold Forest and the cave mouth.png': ('everwold', 1080, None),
    'Everwold Caves I.png': ('cave1', 1080, None),
    'Everwold Caves 2.png': ('cave2', 1080, None),
    'Everwold Caves 3.png': ('cave3', 1080, None),
    'Abandoned Royal Supplies.png': ('supplies', 1080, None),
    # The user's Arunika village paintings (2026-12-07). The residential one is letterboxed in white.
    'residental.png': ('arunikaHomes', 1688, (131, 594)),
    'waterwork.png': ('arunikaWater', 1080, None),
    "bayu's workshop.png": ('arunikaForge', 1080, None),
    'Abandoned District.png': ('arunikaDistrict', 1080, None),
    # The user's Arunika entrance (2026-12-08) is 16:9, so it is kept whole as one 640×360 screen.
    'Arunika entrance.png': ('arunika', 640, None),
    # The user's forest beyond the Heartwood gate (2026-12-08): one screen, crossed in the portal cutscene.
    'Hutan setelah gerbang heartwood.png': ('heartwoodPath', 640, None),
}
# The user's Chapter III paintings (2026-12-08, art-inbox/latar_bab3, from ART_BRIEF_CHAPTER_III.md).
# All are 2172×724, so a 1080 stage width keeps the whole picture at exactly 360 px.
PLAN3 = {f'{name}.png': (key, 1080, None) for name, key in (
    ('royalroad', 'royalroad'), ('sendang', 'sendang'), ('sendang-spring', 'sendangSpring'),
    ('capital-gate', 'capitalGate'), ('capital-square', 'capitalSquare'), ('capital-healing', 'capitalHealing'),
    ('capital-archive', 'capitalArchive'), ('engine-channels', 'engineChannels'), ('engine-threads', 'engineThreads'),
    ('engine-seal', 'engineSeal'), ('palace-throne', 'palaceThrone'), ('palace-prison', 'palacePrison'),
    ('capital-night', 'capitalNight'))}
# Rectangles (source pixels) filled from the same rows `shift` pixels away: removes painted objects
# that the game draws as separate assets.
# The user's second river painting (2026-12-07) has no raft, jetty or rope frame, so nothing is patched now.
PATCHES = {}


def patch(image, key):
    for (left, top, right, bottom), shift in PATCHES.get(key, []):
        piece = image.crop((left + shift, top, right + shift, bottom))
        # Feather the seam over a few columns so the borrowed rows blend into their neighbours.
        mask = Image.new('L', piece.size, 255)
        edge = 6
        for x in range(edge):
            for y in range(piece.height):
                mask.putpixel((x, y), int(255 * (x + 1) / (edge + 1)))
                mask.putpixel((piece.width - 1 - x, y), int(255 * (x + 1) / (edge + 1)))
        image.paste(piece, (left, top), mask)
    return image


def fit(path, key, width, rows=None):
    image = Image.open(path).convert('RGB')
    if rows:
        image = image.crop((0, rows[0], image.width, rows[1]))  # source rows kept (top, bottom)
    image = patch(image, key)
    scale = width / image.width
    height = round(image.height * scale)
    image = image.resize((width, height), Image.LANCZOS)
    if height > H:
        # Keep the ground: the walk line sits in the lower part of every painting.
        top = CROP_TOP.get(key, height - H)
        image = image.crop((0, top, width, top + H))
    elif height < H:
        raise SystemExit(f'{path.name}: {width}×{height} is shorter than the stage')
    return image


CROP_TOP = {'dawn': 122}


def main():
    if len(sys.argv) < 2:
        raise SystemExit(__doc__)
    source = Path(sys.argv[1])
    check = '--check' in sys.argv
    plans = [(name, spec, OUT) for name, spec in PLAN.items()] + [(name, spec, OUT3) for name, spec in PLAN3.items()]
    for name, (key, width, rows), out in plans:
        path = source / name
        if not path.is_file():
            print('missing', name)
            continue
        image = fit(path, key, width, rows)
        print(key, image.size, 'from', Image.open(path).size)
        if not check:
            out.mkdir(parents=True, exist_ok=True)
            image.save(out / f'{key}.webp', quality=92, method=6)


if __name__ == '__main__':
    main()
