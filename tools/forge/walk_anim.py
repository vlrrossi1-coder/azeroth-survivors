"""Walk cycles for the standard enemies and the elites, built from the approved sprites.

The generators draw every enemy standing still. Rather than re-posing twelve files,
the finished sprite is cut on the hip line and the two halves of the leg band are
lifted in turn: the torso bobs a half step, one foot leaves the ground, then the
other. Everything below the hip is cleared before the lifted band is painted back,
so no ghost leg is left behind and the foot keeps all of its pixels.

Amplitudes are chosen against the size the sprite is actually drawn at (28-42 px),
where a single native pixel is worth less than half a screen pixel: anything
smaller than 3 native pixels would be swallowed by the nearest-neighbour sampling.

Four frames per enemy, saved as a strip next to the static sprite.
"""

import os

from PIL import Image

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
ENEMIES = os.path.join(ROOT, 'assets', 'enemies')

# name -> native size
ENEMY_SIZES = {
    'footman': 64, 'grunt': 64, 'sentinel': 64, 'rifleman': 64, 'kirintor': 64,
    'druid': 64, 'priest': 64, 'huntress': 64, 'knight': 64, 'paladin': 64,
    'imp': 64, 'geist': 64, 'bogbeast': 64,
    'treant': 96, 'elemental': 96,
}

HIP = 0.62
COLS = 4
CLEAR = (0, 0, 0, 0)

# Humanoids stride; the treant and the water elemental have no legs to lift, so
# their walk is a lean of everything above the base instead.
SWAY = {'treant', 'elemental'}


def lift_half(src, out, x0, x1, cut, lift):
    band = src.crop((x0, cut, x1, src.height))
    out.paste(CLEAR, (x0, cut, x1, src.height))
    out.alpha_composite(band, (x0, cut - lift))


def frame(src, lift, body, left_up, right_up):
    w, h = src.size
    cut = int(round(h * HIP))
    mid = w // 2
    out = src.copy()
    if left_up:
        lift_half(src, out, 0, mid, cut, lift)
    if right_up:
        lift_half(src, out, mid, w, cut, lift)
    if body:
        moved = Image.new('RGBA', (w, h), CLEAR)
        moved.alpha_composite(out, (0, -body))
        out = moved
    return out


def sway_frame(src, amp, dx, dy):
    w, h = src.size
    cut = int(round(h * 0.56))
    out = Image.new('RGBA', (w, h), CLEAR)
    out.alpha_composite(src.crop((0, cut, w, h)), (0, cut))
    out.alpha_composite(src.crop((0, 0, w, min(h, cut + amp + 1))), (dx, dy))
    return out


def build(key, size):
    src = Image.open(os.path.join(ENEMIES, key + '.png')).convert('RGBA')
    lift = max(3, int(round(size * 0.055)))
    body = max(1, lift // 2)
    sheet = Image.new('RGBA', (src.width * COLS, src.height), CLEAR)
    if key in SWAY:
        amp = max(2, int(round(size * 0.04)))
        poses = [sway_frame(src, amp, 0, 0),
                 sway_frame(src, amp, -amp, -max(1, amp // 2)),
                 sway_frame(src, amp, 0, 0),
                 sway_frame(src, amp, amp, -max(1, amp // 2))]
        for i, im in enumerate(poses):
            sheet.paste(im, (i * src.width, 0))
    else:
        poses = [
            (0, 0, False, False),
            (lift, body, True, False),
            (0, 0, False, False),
            (lift, body, False, True),
        ]
        for i, (lf, by, lu, ru) in enumerate(poses):
            sheet.paste(frame(src, lf, by, lu, ru), (i * src.width, 0))
    out = os.path.join(ENEMIES, key + '_walk.png')
    sheet.save(out)
    return out, sheet.size, os.path.getsize(out)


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
