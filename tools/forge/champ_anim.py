"""Idle animation for the champions, built from the approved sprites.

The generators draw each champion in one pose; rather than re-posing ten different
files, the finished sprite is split on the shoulder line and the head band is
lifted and lowered by a whole pixel per frame. That is how a 2D sprite breathes:
the armour stays put, the head and chest rise, the seam hides under the collar.
Four frames per champion, saved as a strip next to the static sprite.
"""

import os

from PIL import Image

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
ENEMIES = os.path.join(ROOT, 'assets', 'enemies')

# name -> (frame size, shoulder line as a fraction of the height)
CHAMPIONS = {
    'maiev': 192, 'tyrande': 192, 'malfurion': 192, 'jaina': 192, 'thrall': 192,
    'varian': 192, 'uther': 192, 'anduin': 192, 'khadgar': 192, 'velen': 192,
    'xavius': 128, 'sylvanas': 128, 'grommash': 128,
    'aman': 384,
}
SHOULDER = 0.46
POSES = [(0, 0), (-1.0, -0.35), (0, 0), (1.0, 0.35)]
COLS = 4


def frame(src, dy, shoulder, dx=0):
    """Lift the head band by dy pixels, sway it by dx, stretch the torso by dy*0.4."""
    w, h = src.size
    cut = int(h * shoulder)
    out = Image.new('RGBA', (w, h), (0, 0, 0, 0))
    body = src.crop((0, cut, w, h))
    head = src.crop((0, 0, w, cut))
    body_dy = int(round(dy * 0.4))
    out.alpha_composite(body, (0, cut + body_dy))
    out.alpha_composite(head, (dx, dy))
    if dy > 0:
        out.alpha_composite(src.crop((0, cut - 1, w, cut + 1)), (dx, cut - 1 + body_dy))
    elif dy < 0:
        out.alpha_composite(src.crop((0, cut, w, cut + 2)), (dx, cut + body_dy))
    return out


def main():
    for key, size in CHAMPIONS.items():
        path = os.path.join(ENEMIES, key + '.png')
        if not os.path.exists(path):
            print('missing', key)
            continue
        src = Image.open(path).convert('RGBA')
        sheet = Image.new('RGBA', (src.width * COLS, src.height), (0, 0, 0, 0))
        amp = max(1.0, size * 0.03)
        for i, (fy, fx) in enumerate(POSES):
            dy = int(round(fy * amp))
            dx = int(round(fx * amp))
            sheet.paste(frame(src, dy, SHOULDER, dx), (i * src.width, 0))
        out = os.path.join(ENEMIES, key + '_anim.png')
        sheet.save(out)
        print(os.path.basename(out), sheet.size, os.path.getsize(out) // 1024, 'KB')


if __name__ == '__main__':
    main()
