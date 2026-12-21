"""Attack strips for the standard enemies and the elites.

The walk sheets lift a foot; an attack has to read as a thrust. At 28-42 screen
pixels the only thing that survives the downscale is displacement: the body pulls
back, then lunges forward and leans in, then settles. The upper band is cut at the
chest so the weapon and the shoulders lead the movement while the feet stay put,
which is what makes it look like a strike instead of a hop.

Four frames per enemy, saved as a strip next to the walk sheet.
"""

import os

from PIL import Image

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
ENEMIES = os.path.join(ROOT, 'assets', 'enemies')

ENEMY_SIZES = {
    'footman': 64, 'grunt': 64, 'sentinel': 64, 'rifleman': 64, 'kirintor': 64,
    'druid': 64, 'priest': 64, 'huntress': 64, 'knight': 64, 'paladin': 64,
    'imp': 64, 'geist': 64, 'bogbeast': 64,
    'treant': 96, 'elemental': 96,
}

CHEST = 0.48
COLS = 4
CLEAR = (0, 0, 0, 0)

# (whole body shift, upper band extra shift, upper band drop) in art units
POSES = [(0, 0, 0), (-1, -1, 0), (2, 1, 1), (1, 0, 0)]


def build(key, size):
    src = Image.open(os.path.join(ENEMIES, key + '.png')).convert('RGBA')
    w, h = src.size
    cut = int(round(h * CHEST))
    amp = max(2, int(round(size * 0.05)))
    sheet = Image.new('RGBA', (w * COLS, h), CLEAR)
    for i, (whole, upper, drop) in enumerate(POSES):
        out = Image.new('RGBA', (w, h), CLEAR)
        out.alpha_composite(src, (int(round(whole * amp)), 0))
        band = src.crop((0, 0, w, min(h, cut + 3)))
        out.alpha_composite(band, (int(round((whole + upper) * amp)),
                                   int(round(drop * amp * 0.5))))
        sheet.paste(out, (i * w, 0))
    output = os.path.join(ENEMIES, key + '_atk.png')
    sheet.save(output)
    return output, sheet.size, os.path.getsize(output)


def main():
    total = 0
    for key, size in ENEMY_SIZES.items():
        if not os.path.exists(os.path.join(ENEMIES, key + '.png')):
            print('missing', key)
            continue
        path, dim, nbytes = build(key, size)
        total += nbytes
        print(os.path.basename(path), dim, nbytes // 1024, 'KB')
    print('total', total // 1024, 'KB')


if __name__ == '__main__':
    main()
