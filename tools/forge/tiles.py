"""Crossroads floor and wall tiles, authored at the canvas pixel grid.

The hub is drawn at one art unit every two canvas pixels, so a 46 unit tile is 23
canvas pixels wide. Tiles are forged at 23 px and drawn back at 46 units, which
lands one sprite pixel on one canvas pixel: crisp, no resampling.
"""

import math
import random

from artkit import Art, hue_ramp, rgb
from scale import Scaled

OUTLINE = '#0a0812'
SLAB = hue_ramp('#5a5265', steps=9, light=(0.30, 1.16))
SLAB_D = hue_ramp('#2b2735', steps=7, light=(0.30, 1.0))
PATH = hue_ramp('#6d6376', steps=9, light=(0.32, 1.18))
MOSS = hue_ramp('#33482a', steps=7, light=(0.26, 1.10))
GOLD = hue_ramp('#c9a94a', steps=8, light=(0.30, 1.2))
FEL = hue_ramp('#63e62c', steps=9, light=(0.40, 1.24))
BRICK = hue_ramp('#3f4a5e', steps=9, light=(0.30, 1.16))

TILE = 23


def _slab(a, ramp, seed, moss=False, inlay=False, crack=False, fel=False, chip=False):
    rnd = random.Random(seed)
    a.poly([(0, 0), (TILE, 0), (TILE, TILE), (0, TILE)], ramp, base=0.46,
           light=(-0.7, -0.9), bulge=0.10, center=(TILE / 2, TILE / 2))
    a.line([(1, 1), (TILE - 1, 1)], 1.0, ramp[8])
    a.line([(1, 1), (1, TILE - 1)], 0.9, ramp[7])
    a.line([(1, TILE - 1), (TILE - 1, TILE - 1)], 1.0, SLAB_D[0])
    a.line([(TILE - 1, 1), (TILE - 1, TILE - 1)], 1.0, SLAB_D[1])
    for i in range(3):
        x = 3 + rnd.randint(0, TILE - 7)
        y = 3 + rnd.randint(0, TILE - 7)
        a.line([(x, y), (x + rnd.randint(1, 3), y)], 0.7, SLAB_D[2])
    if crack:
        pts = [(TILE * 0.2, 2)]
        x, y = TILE * 0.2, 2
        while y < TILE - 3:
            x += rnd.uniform(-2.2, 2.2)
            y += rnd.uniform(2.0, 3.6)
            pts.append((max(1.5, min(TILE - 1.5, x)), y))
        a.polyline(pts, 0.9, SLAB_D, base=0.9, taper=False)
        a.polyline([(p[0] + 0.8, p[1]) for p in pts], 0.6, ramp[7], base=0.5, taper=False)
    if chip:
        cx2 = 5 + rnd.randint(0, 6)
        cy2 = 5 + rnd.randint(0, 6)
        a.poly([(cx2, cy2), (cx2 + 3.4, cy2 - 0.8), (cx2 + 3.0, cy2 + 2.4)],
               SLAB_D, base=0.62)
        a.line([(cx2 + 0.4, cy2 + 0.2), (cx2 + 2.8, cy2 + 0.4)], 0.7, ramp[7])
    if moss:
        for i in range(2):
            mx = 2 + rnd.randint(0, TILE - 7)
            my = TILE - 2.5 - rnd.randint(0, 5)
            a.ellipse((mx + 1.6, my), 1.9 + rnd.random() * 0.8, 1.0, MOSS, base=0.5)
            a.ellipse((mx + 1.6, my - 0.5), 1.1, 0.6, MOSS[6], base=0.34)
    if inlay:
        a.poly([(TILE / 2 - 4, TILE / 2), (TILE / 2, TILE / 2 - 4),
                (TILE / 2 + 4, TILE / 2), (TILE / 2, TILE / 2 + 4)], GOLD, base=0.42,
               light=(-0.7, -0.9))
        a.line([(TILE / 2 - 2, TILE / 2), (TILE / 2 + 2, TILE / 2)], 0.7, GOLD[7])
    if fel:
        a.ellipse((TILE * 0.52, TILE * 0.62), 2.8, 1.4, FEL, base=0.20)
        a.ellipse((TILE * 0.52, TILE * 0.62), 1.1, 0.55, FEL[7], base=0.30)


def floor0(a):
    _slab(a, SLAB, 11)


def floor1(a):
    _slab(a, SLAB, 23)


def floor2(a):
    _slab(a, SLAB, 37, chip=True)


def floor3(a):
    _slab(a, SLAB, 51, moss=True)


def floor4(a):
    _slab(a, SLAB, 63, crack=True)


def floor5(a):
    _slab(a, SLAB, 77, fel=True)


def path0(a):
    _slab(a, PATH, 61, inlay=True)


def path1(a):
    _slab(a, PATH, 73)


def path2(a):
    _slab(a, PATH, 89, crack=True)


def brick0(a):
    a.poly([(0, 0), (22, 0), (22, 9), (0, 9)], BRICK, base=0.44, light=(-0.7, -0.95),
           bulge=0.08, center=(11, 4.5))
    a.line([(0, 0.6), (22, 0.6)], 0.8, BRICK[7])
    a.line([(0, 8.4), (22, 8.4)], 1.0, SLAB_D[0])
    a.line([(11.5, 0), (11.5, 8)], 0.7, SLAB_D[1])


def brick1(a):
    a.poly([(0, 0), (22, 0), (22, 9), (0, 9)], BRICK, base=0.36, light=(-0.7, -0.95),
           bulge=0.08, center=(11, 4.5))
    a.line([(0, 0.6), (22, 0.6)], 0.8, BRICK[6])
    a.line([(0, 8.4), (22, 8.4)], 1.0, SLAB_D[0])
    a.line([(7, 0), (7, 8)], 0.7, SLAB_D[1])
    a.ellipse((16, 5), 2.2, 1.2, MOSS, base=0.4)


GRID = {
    'floor0': (TILE, TILE), 'floor1': (TILE, TILE), 'floor2': (TILE, TILE),
    'floor3': (TILE, TILE), 'floor4': (TILE, TILE), 'floor5': (TILE, TILE),
    'path0': (TILE, TILE), 'path1': (TILE, TILE), 'path2': (TILE, TILE),
    'brick0': (22, 9), 'brick1': (22, 9),
}

BUILDERS = {
    'floor0': floor0, 'floor1': floor1, 'floor2': floor2, 'floor3': floor3,
    'floor4': floor4, 'floor5': floor5,
    'path0': path0, 'path1': path1, 'path2': path2,
    'brick0': brick0, 'brick1': brick1,
}

RIM = {k: '#8f857f' for k in GRID}
RIM['brick0'] = '#8fa4c8'
RIM['brick1'] = '#8fa4c8'


def build(key, scale=1, ss=6, colors=28):
    gw, gh = GRID[key]
    W, H = int(gw * scale), int(gh * scale)
    a = Art(W, H, ss=ss)
    inner = Scaled(Art(W, H, ss=ss), float(scale))
    BUILDERS[key](inner)
    a.blend(inner.a, inner.rgb)
    small = a.downsample(W, H)
    return small.quantize(colors=colors)


if __name__ == '__main__':
    print('tiles:', ', '.join(BUILDERS))
    for key in BUILDERS:
        art = build(key)
        path = '/tmp/tile_%s.png' % key
        art.save(path)
        print(path, art.image().size, 'colors:', art.colors_used())
