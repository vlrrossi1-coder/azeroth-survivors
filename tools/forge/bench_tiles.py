"""Contact sheets for the forged floor tiles and the hero animation."""

import os

from PIL import Image

from artkit import on_bg
import tiles

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
OUT = os.path.join(ROOT, 'docs', 'art')
KEYS = ['floor0', 'floor1', 'floor2', 'floor3', 'floor4', 'floor5']
PATHS = ['path0', 'path1', 'path2']
ORDER = [
    [0, 1, 2, 1, 0, 1, 2, 1],
    [1, 0, 1, 2, 0, 1, 0, 2],
    [2, 1, 0, 1, 2, 0, 1, 0],
    [0, 3, 1, 0, 4, 1, 0, 1],
    [1, 0, 2, 5, 0, 1, 2, 0],
]


def tiles_sheet(path):
    arts = {k: tiles.build(k).image() for k in KEYS}
    paths = {k: tiles.build(k).image() for k in PATHS}
    bricks = {k: tiles.build(k).image() for k in ('brick0', 'brick1')}
    t = 23
    patch = Image.new('RGBA', (t * 8, t * len(ORDER)), (0, 0, 0, 0))
    for y, row in enumerate(ORDER):
        for x, k in enumerate(row):
            patch.alpha_composite(arts[KEYS[k]], (x * t, y * t))
    strip = Image.new('RGBA', (t * 4, t * 2), (0, 0, 0, 0))
    for y in range(2):
        for x in range(4):
            strip.alpha_composite(paths[PATHS[(x + y) % 3]], (x * t, y * t))
    wall = Image.new('RGBA', (24 * 4, 11 * 3), (10, 11, 18, 255))
    for r in range(3):
        for i in range(4):
            wall.alpha_composite(bricks['brick%d' % ((i + r) % 2)], (i * 24, r * 11))
    z = 4
    sheet = Image.new('RGB', (t * 8 * z + 20, patch.height * z + strip.height * z +
                              wall.height * z + 50), '#12101a')
    p4 = patch.resize((patch.width * z, patch.height * z), Image.NEAREST)
    sheet.paste(p4, (10, 10), p4)
    y0 = 20 + p4.height
    s4 = strip.resize((strip.width * z, strip.height * z), Image.NEAREST)
    sheet.paste(s4, (10, y0), s4)
    y0 += s4.height + 10
    w4 = wall.resize((wall.width * z, wall.height * z), Image.NEAREST)
    sheet.paste(w4.convert('RGB'), (10, y0))
    sheet.save(path)
    print(path, sheet.size)


def anim_sheet(path):
    src = Image.open(os.path.join(ROOT, 'assets', 'sprites', 'hero_anim.png')).convert('RGBA')
    bg = on_bg(src, '#2a2438')
    bg = bg.resize((bg.width * 3, bg.height * 3), Image.NEAREST)
    bg.save(path)
    print(path, bg.size)


if __name__ == '__main__':
    tiles_sheet(os.path.join(OUT, 'bench-tiles.png'))
    anim_sheet(os.path.join(OUT, 'bench-hero-anim.png'))
