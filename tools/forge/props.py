"""Hub props forged as sprites: the Moonwell, the fel gate, the frozen throne,
the armory stand and the statue.

Each prop is authored in art units (the unit the hub draws with) and rendered at
twice that size, so the sprite is crisp when the hub scales it down.
"""

import math

import numpy as np

from artkit import Art, hue_ramp, rgb
from scale import Scaled

OUTLINE = '#0a0812'

STONE = hue_ramp('#8d95a6', steps=10, light=(0.26, 1.24))
STONE_D = hue_ramp('#4a515f', steps=8, light=(0.28, 1.06))
STONE_L = hue_ramp('#c8d2e0', steps=9, light=(0.34, 1.24))
ICE = hue_ramp('#8fe4ff', steps=11, light=(0.42, 1.30))
ICE_HOT = [rgb('#dff8ff'), rgb('#f2feff'), rgb('#ffffff')]
FEL = hue_ramp('#7cf03a', steps=12, light=(0.40, 1.28))
FEL_HOT = [rgb('#d8ffb0'), rgb('#eeffd8'), rgb('#ffffff')]
FLAME = hue_ramp('#ff8a2a', steps=12, light=(0.44, 1.24))
FLAME_HOT = [rgb('#ffd98a'), rgb('#fff0c0'), rgb('#fffdf0')]
GOLD = hue_ramp('#d8b04e', steps=10, light=(0.28, 1.26))
GOLD_D = hue_ramp('#7d6122', steps=6, light=(0.32, 1.0))
WOOD = hue_ramp('#7a5230', steps=10, light=(0.26, 1.18))
IRON = hue_ramp('#6d7488', steps=10, light=(0.24, 1.24))
IRON_D = hue_ramp('#2b3140', steps=7, light=(0.30, 1.0))
CLOTH = hue_ramp('#a02a2a', steps=9, light=(0.26, 1.14))
BONE = hue_ramp('#cfd8e8', steps=9, light=(0.38, 1.22))
MOSS = hue_ramp('#4a7a3a', steps=8, light=(0.30, 1.14))


def line_ramp(a, pts, width, ramp, base=0.6, feather=0.0):
    arr = np.asarray(ramp, dtype=np.float32)
    if arr.ndim == 1:
        col = arr
    else:
        t = min(max(float(base), 0.0), 1.0) * (len(arr) - 1)
        i0 = int(t)
        i1 = min(i0 + 1, len(arr) - 1)
        f = t - i0
        col = arr[i0] * (1 - f) + arr[i1] * f
    a.line(pts, width, col, feather=feather)


def shadow(a, x, y, rx, ry, tone=0.42):
    a.ellipse((x, y), rx, ry, hue_ramp('#0a0812', steps=3, light=(0.6, 0.9)), base=tone)


def fountain(a, gw, gh):
    cx = gw / 2.0
    base = gh - 6
    shadow(a, cx, base + 3, 50, 12)
    a.glow(cx, base - 22, 46, '#6ee6ff', strength=0.14, falloff=2.6)
    a.ellipse((cx, base), 49, 13, STONE_D, base=0.42, light=(-0.7, -0.9))
    a.ellipse((cx, base - 3), 45, 12, STONE, base=0.50, light=(-0.7, -0.9))
    a.ellipse((cx, base - 6), 41, 11, STONE_D, base=0.44, light=(-0.7, -0.9))
    a.ellipse((cx, base - 9), 37, 10, STONE, base=0.54, light=(-0.7, -0.9))
    for i in range(10):
        ang = math.pi * 2 * i / 10.0
        a.ellipse((cx + math.cos(ang) * 34, base - 9 + math.sin(ang) * 9), 2.4, 1.6, STONE_L,
                  base=0.62, light=(-0.7, -0.9))
    a.ellipse((cx, base - 11), 30, 8.4, [rgb('#0d2431')], base=0.72)
    a.ellipse((cx, base - 12), 27, 7.4, [rgb('#1d6f96')], base=0.80, light=(-0.7, -0.9))
    a.ellipse((cx, base - 13), 22, 6.0, [rgb('#2fa8cf')], base=0.88, light=(-0.7, -0.9))
    a.ellipse((cx, base - 14), 14, 4.0, [rgb('#6ee6ff')], base=0.94)
    a.ellipse((cx, base - 15), 7, 2.0, ICE_HOT[1], base=1.0)
    a.glow(cx, base - 14, 30, '#6ee6ff', strength=0.26, falloff=2.4)

    col = base - 14
    a.limb((cx, col), (cx, col - 18), 4.2, 3.2, STONE, light=(-0.7, -0.9), base=0.52)
    a.ellipse((cx, col - 19), 6.0, 5.4, STONE_L, base=0.60, light=(-0.7, -0.9))
    for s in (-1, 1):
        a.polyline([(cx + 3 * s, col - 17), (cx + 9 * s, col - 12), (cx + 12 * s, col - 6),
                    (cx + 11 * s, base - 16)], 1.5, [rgb('#3fd0ff')], base=0.72, taper=False)
        a.polyline([(cx + 2 * s, col - 12), (cx + 6 * s, col - 8), (cx + 7 * s, base - 18)], 1.1,
                   [rgb('#9beeff')], base=0.78, taper=False)
    a.ellipse((cx, col - 24), 7.4, 6.6, ICE, base=0.80, light=(-0.7, -0.9))
    a.ellipse((cx, col - 24), 3.6, 3.2, ICE_HOT, base=0.98)
    a.glow(cx, col - 24, 22, '#8fe4ff', strength=0.34, falloff=2.2)
    for i in range(5):
        ang = math.pi * 2 * i / 5 + 0.4
        a.ellipse((cx + math.cos(ang) * 13, col - 20 + math.sin(ang) * 11), 1.3, 1.1,
                  ICE_HOT, base=0.92)


def gate(a, gw, gh):
    cx = gw / 2.0
    base = gh - 6
    shadow(a, cx, base + 3, 60, 14)
    a.glow(cx, base - 52, 54, '#7cf03a', strength=0.16, falloff=2.6)
    a.ellipse((cx, base), 58, 14, STONE_D, base=0.44, light=(-0.7, -0.9))
    a.ellipse((cx, base - 4), 52, 12, STONE, base=0.52, light=(-0.7, -0.9))
    for s in (-1, 1):
        px = cx + 44 * s
        a.poly([(px - 11, base - 6), (px + 11, base - 6), (px + 9, base - 90), (px - 9, base - 94)],
               STONE_D, base=0.46, light=(-0.8 * s, -0.85), bulge=0.16, center=(px, base - 50))
        a.poly([(px - 7, base - 8), (px + 7, base - 8), (px + 5, base - 86), (px - 5, base - 90)],
               STONE, base=0.54, light=(-0.8 * s, -0.85), bulge=0.14, center=(px, base - 48))
        for i in range(4):
            a.line([(px - 4, base - 20 - i * 16), (px + 4, base - 24 - i * 16)], 1.1, FEL[9])
            a.glow(px, base - 22 - i * 16, 5, '#7cf03a', strength=0.20, falloff=1.9)
        a.poly([(px - 13, base - 92), (px + 13, base - 92), (px + 10, base - 100),
                (px - 10, base - 100)], STONE_L, base=0.56, light=(-0.8 * s, -0.9))
    a.poly([(cx - 56, base - 92), (cx + 56, base - 92), (cx + 52, base - 104),
            (cx - 52, base - 104)], STONE, base=0.52, light=(-0.8, -0.95), bulge=0.14,
           center=(cx, base - 98))
    a.line([(cx - 44, base - 98), (cx + 44, base - 98)], 1.4, FEL[9])
    a.glow(cx, base - 98, 30, '#7cf03a', strength=0.18, falloff=2.4)

    py = base - 54
    a.ellipse((cx, py), 33, 46, [rgb('#10160f')], base=0.86)
    for r, ramp, tone in ((30, FEL, 0.42), (25, FEL, 0.56), (19, FEL, 0.72), (12, FEL[8:], 0.92)):
        a.ellipse((cx, py), r * 0.78, r * 1.06, ramp, base=tone, light=(-0.7, -0.85))
    a.ellipse((cx, py), 6, 8.4, FEL_HOT, base=1.0)
    a.glow(cx, py, 44, '#7cf03a', strength=0.34, falloff=2.3)
    for i in range(5):
        ang = math.pi * 2 * i / 5 + 0.5
        rx = cx + math.cos(ang) * 22
        ry = py + math.sin(ang) * 32
        a.line([(rx - 4, ry + 4), (rx + 4, ry - 4)], 1.2, FEL_HOT[0])
        a.ellipse((rx, ry), 2.0, 2.6, FEL, base=0.86)
    for i in range(4):
        ang = math.pi * 2 * i / 4 + 0.3
        a.ellipse((cx + math.cos(ang) * 40, py + math.sin(ang) * 50), 2.0, 2.4, FEL_HOT,
                  base=0.88, rot=ang)


def throne(a, gw, gh):
    cx = gw / 2.0
    base = gh - 4
    shadow(a, cx, base + 2, 52, 13)
    a.glow(cx, base - 60, 52, '#8fe4ff', strength=0.12, falloff=2.6)
    a.poly([(cx - 50, base), (cx + 50, base), (cx + 46, base - 12), (cx - 46, base - 12)],
           STONE_D, base=0.40, light=(-0.7, -0.95))
    a.poly([(cx - 44, base - 12), (cx + 44, base - 12), (cx + 40, base - 22), (cx - 40, base - 22)],
           STONE, base=0.50, light=(-0.7, -0.95))
    a.poly([(cx - 38, base - 22), (cx + 38, base - 22), (cx + 34, base - 32), (cx - 34, base - 32)],
           STONE_L, base=0.56, light=(-0.7, -0.95))
    for i in range(6):
        a.line([(cx - 44 + i * 17, base - 30), (cx - 40 + i * 17, base - 26)], 1.0, ICE[8])
    for s in (-1, 1):
        a.poly([(cx + 24 * s, base - 30), (cx + 36 * s, base - 34), (cx + 34 * s, base - 74),
                (cx + 22 * s, base - 78)], IRON_D, base=0.44, light=(-0.85 * s, -0.9),
               bulge=0.16, center=(cx + 30 * s, base - 54))
        a.poly([(cx + 20 * s, base - 76), (cx + 34 * s, base - 72), (cx + 30 * s, base - 84),
                (cx + 18 * s, base - 86)], IRON, base=0.54, light=(-0.85 * s, -0.9))
        a.ellipse((cx + 27 * s, base - 66), 3.4, 3.0, BONE, base=0.66, light=(-0.7 * s, -0.9))
        a.ellipse((cx + 26 * s, base - 67), 1.0, 0.9, [rgb('#1a1420')], base=0.9)
        a.ellipse((cx + 28.6 * s, base - 67), 1.0, 0.9, [rgb('#1a1420')], base=0.9)
    back = [(cx - 22, base - 32), (cx + 22, base - 32), (cx + 24, base - 84), (cx + 14, base - 96),
            (cx, base - 100), (cx - 14, base - 96), (cx - 24, base - 84)]
    a.poly(back, IRON_D, base=0.42, light=(-0.8, -0.9), bulge=0.18, center=(cx, base - 62))
    a.poly([(cx - 17, base - 36), (cx + 17, base - 36), (cx + 18, base - 80), (cx + 10, base - 90),
            (cx, base - 93), (cx - 10, base - 90), (cx - 18, base - 80)], IRON, base=0.50,
           light=(-0.8, -0.9), bulge=0.16, center=(cx, base - 62))
    for s in (-1, 1):
        a.line([(cx + 8 * s, base - 40), (cx + 9 * s, base - 86)], 1.1, ICE[9])
    for i in range(5):
        t = (i - 2) / 2.0
        top = base - 96 - (12 - abs(t) * 8)
        a.poly([(cx + t * 16 - 4, base - 92), (cx + t * 16 + 4, base - 92),
                (cx + t * 16, top)], ICE, base=0.72, light=(-0.7, -0.95))
        a.line([(cx + t * 16, base - 92), (cx + t * 16, top + 2)], 0.9, ICE_HOT[0])
    a.ellipse((cx, base - 88), 5.0, 4.2, ICE_HOT[0], base=0.96)
    a.glow(cx, base - 88, 18, '#8fe4ff', strength=0.32, falloff=2.2)
    for i in range(5):
        ang = math.pi * 2 * i / 5 + 0.6
        a.polyline([(cx + math.cos(ang) * 30, base - 26), (cx + math.cos(ang) * 44, base - 20),
                    (cx + math.cos(ang) * 50, base - 6)], 1.4, ICE, base=0.68, taper=True)
    a.ellipse((cx, base - 20), 20, 5.0, [rgb('#2a3242')], base=0.50)


def armory(a, gw, gh):
    cx = gw / 2.0
    base = gh - 5

    ax = cx - 40
    a.ellipse((ax, base - 2), 15, 5.0, WOOD[2], base=0.46, light=(-0.7, -0.9))
    a.poly([(ax - 10, base - 6), (ax + 10, base - 6), (ax + 9, base - 20), (ax - 9, base - 20)],
           WOOD, base=0.48, light=(-0.8, -0.9), bulge=0.14, center=(ax, base - 13))
    a.ellipse((ax, base - 20), 9.4, 3.4, WOOD[7], base=0.54, light=(-0.8, -0.9))
    a.poly([(ax - 11, base - 30), (ax + 11, base - 30), (ax + 8, base - 21), (ax - 8, base - 21)],
           IRON_D, base=0.46, light=(-0.8, -0.9))
    a.poly([(ax - 13, base - 38), (ax + 13, base - 38), (ax + 10, base - 30), (ax - 10, base - 30)],
           IRON, base=0.56, light=(-0.8, -0.95), bulge=0.16, center=(ax, base - 34))
    a.poly([(ax - 8, base - 45), (ax + 8, base - 45), (ax + 6, base - 38), (ax - 6, base - 38)],
           IRON_D, base=0.50, light=(-0.8, -0.9))
    a.line([(ax - 12, base - 33), (ax + 12, base - 33)], 1.2, GOLD[8])
    a.polyline([(ax + 12, base - 42), (ax + 18, base - 48)], 2.6, WOOD, base=0.52, taper=False)
    a.poly([(ax + 14, base - 48), (ax + 24, base - 54), (ax + 26, base - 46), (ax + 18, base - 44)],
           IRON, base=0.54, light=(-0.7, -0.9))

    rx = cx + 2
    a.poly([(rx - 20, base - 2), (rx + 20, base - 2), (rx + 18, base - 9), (rx - 18, base - 9)],
           WOOD[2], base=0.44, light=(-0.7, -0.95))
    a.poly([(rx - 18, base - 10), (rx + 18, base - 10), (rx + 15, base - 74), (rx - 15, base - 74)],
           CLOTH, base=0.42, light=(-0.8, -0.9), bulge=0.12, center=(rx, base - 42))
    a.poly([(rx - 19, base - 78), (rx + 19, base - 78), (rx + 16, base - 68), (rx - 16, base - 68)],
           GOLD, base=0.54, light=(-0.8, -0.9))
    a.poly([(rx - 8, base - 78), (rx + 8, base - 78), (rx, base - 68)], GOLD_D, base=0.46)
    a.ellipse((rx, base - 48), 7.6, 7.0, GOLD, base=0.56, light=(-0.7, -0.9))
    a.ellipse((rx, base - 48), 3.6, 3.2, CLOTH[2], base=0.62)
    a.ellipse((rx, base - 48), 1.6, 1.4, GOLD_D[0], base=0.86)
    for s in (-1, 1):
        px = rx + 26 * s
        a.line([(px, base - 74), (px, base - 8)], 3.0, WOOD[3])
        a.line([(px, base - 74), (px, base - 8)], 1.4, WOOD[8])
        a.ellipse((px, base - 8), 5.0, 2.4, WOOD[3], base=0.5)

    wx = rx - 22
    a.polyline([(wx, base - 14), (wx - 4, base - 52)], 2.4, IRON, base=0.52, taper=False)
    a.poly([(wx - 9, base - 60), (wx - 1, base - 60), (wx - 2, base - 70), (wx - 8, base - 74),
            (wx - 11, base - 64)], IRON_D, base=0.50, light=(-0.7, -0.9))
    a.poly([(wx + 1, base - 58), (wx + 9, base - 54), (wx + 8, base - 63), (wx - 1, base - 66)],
           IRON_D, base=0.46, light=(-0.7, -0.9))
    a.line([(wx + 3, base - 40), (wx + 3, base - 20)], 1.0, GOLD_D[4])

    sx = rx
    line_ramp(a, [(sx, base - 12), (sx - 2, base - 72)], 3.2, IRON, 0.54)
    a.line([(sx - 1, base - 12), (sx - 2, base - 70)], 1.3, IRON[8])
    a.poly([(sx - 5, base - 12), (sx + 4, base - 12), (sx + 5, base - 20), (sx - 5, base - 20)],
           GOLD_D, base=0.46)
    a.poly([(sx - 3, base - 74), (sx - 1, base - 86), (sx + 5, base - 80), (sx + 2, base - 72)],
           STONE_L, base=0.62, light=(-0.7, -0.9))

    tx = rx + 24
    a.line([(tx - 12, base - 3), (tx - 12, base - 6)], 1.0, WOOD[7])
    a.poly([(tx - 6, base - 6), (tx + 8, base - 6), (tx + 6, base - 40), (tx - 4, base - 40)],
           IRON_D, base=0.44, light=(-0.8, -0.9), bulge=0.14, center=(tx + 1, base - 22))
    a.poly([(tx - 4, base - 8), (tx + 6, base - 8), (tx + 5, base - 34), (tx - 3, base - 34)],
           IRON, base=0.52, light=(-0.8, -0.9), bulge=0.12, center=(tx + 1, base - 20))
    a.line([(tx, base - 12), (tx + 1, base - 32)], 1.0, GOLD[8])
    for s in (-1, 1):
        a.poly([(tx + 3 * s - 3, base - 42), (tx + 3 * s + 3, base - 42),
                (tx + 9 * s, base - 46), (tx + 8 * s, base - 38)], IRON, base=0.50,
               light=(-0.85 * s, -0.9))
    a.ellipse((tx + 1, base - 46), 5.0, 4.2, IRON, base=0.56, light=(-0.8, -0.9))
    a.poly([(tx - 4, base - 48), (tx + 6, base - 48), (tx + 5, base - 56), (tx + 1, base - 60),
            (tx - 3, base - 56)], IRON, base=0.58, light=(-0.8, -0.9), bulge=0.18,
           center=(tx + 1, base - 52))
    a.line([(tx - 3, base - 52), (tx + 5, base - 52)], 1.0, IRON_D[0])
    a.poly([(tx - 2, base - 59), (tx + 4, base - 59), (tx + 4, base - 64), (tx - 2, base - 64)],
           GOLD, base=0.52, light=(-0.8, -0.9))
    a.limb((tx + 1, base - 44), (tx + 1, base - 8), 3.4, 2.6, WOOD, light=(-0.7, -0.9), base=0.44)
    a.ellipse((tx + 1, base - 6), 8.0, 2.8, WOOD[4], base=0.48)


def statue(a, gw, gh):
    cx = gw / 2.0
    base = gh - 4
    shadow(a, cx, base + 2, 36, 10)
    a.glow(cx, base - 76, 36, '#7cf03a', strength=0.10, falloff=2.6)
    a.poly([(cx - 36, base), (cx + 36, base), (cx + 32, base - 13), (cx - 32, base - 13)],
           STONE_D, base=0.40, light=(-0.7, -0.95))
    for i in range(5):
        a.line([(cx - 30 + i * 15, base - 1), (cx - 30 + i * 15, base - 11)], 1.0, STONE_D[6])
    a.poly([(cx - 30, base - 13), (cx + 30, base - 13), (cx + 27, base - 25), (cx - 27, base - 25)],
           STONE, base=0.50, light=(-0.7, -0.95))
    a.poly([(cx - 24, base - 25), (cx + 24, base - 25), (cx + 21, base - 33), (cx - 21, base - 33)],
           STONE_L, base=0.56, light=(-0.7, -0.95))
    a.line([(cx - 17, base - 19), (cx + 17, base - 19)], 1.2, GOLD_D[3])
    for i in range(5):
        a.line([(cx - 14 + i * 7, base - 29), (cx - 12 + i * 7, base - 27)], 0.9, MOSS[6])

    for s in (-1, 1):
        a.poly([(cx + 6 * s, base - 33), (cx + 13 * s, base - 33), (cx + 12 * s, base - 52),
                (cx + 5 * s, base - 52)], STONE, base=0.48, light=(-0.8 * s, -0.9))
        a.poly([(cx + 4 * s, base - 52), (cx + 12 * s, base - 52), (cx + 11 * s, base - 58),
                (cx + 4 * s, base - 58)], STONE_D, base=0.44, light=(-0.8 * s, -0.9))
    a.poly([(cx - 15, base - 54), (cx + 15, base - 54), (cx + 17, base - 78), (cx + 10, base - 84),
            (cx - 10, base - 84), (cx - 17, base - 78)], STONE, base=0.52, light=(-0.8, -0.9),
           bulge=0.20, center=(cx, base - 68))
    a.poly([(cx - 9, base - 60), (cx + 9, base - 60), (cx + 7, base - 76), (cx - 7, base - 76)],
           STONE_L, base=0.58, light=(-0.8, -0.9), bulge=0.16, center=(cx, base - 68))
    a.line([(cx, base - 60), (cx, base - 78)], 1.0, STONE_D[6])
    for s in (-1, 1):
        a.poly([(cx + 12 * s, base - 82), (cx + 24 * s, base - 86), (cx + 22 * s, base - 68),
                (cx + 11 * s, base - 66)], STONE_L, base=0.56, light=(-0.85 * s, -0.9),
               bulge=0.14, center=(cx + 17 * s, base - 76))
        a.line([(cx + 13 * s, base - 80), (cx + 22 * s, base - 84)], 1.0, STONE_D[7])
        a.poly([(cx + 16 * s, base - 88), (cx + 26 * s, base - 92), (cx + 24 * s, base - 84),
                (cx + 15 * s, base - 82)], STONE_D, base=0.46, light=(-0.85 * s, -0.9))
        a.limb((cx + 20 * s, base - 70), (cx + 16 * s, base - 54), 3.6, 3.0, STONE,
               light=(-0.8 * s, -0.8), base=0.50)
        a.ellipse((cx + 17 * s, base - 52), 4.0, 4.4, STONE_L, base=0.56, light=(-0.8, -0.9))
    a.limb((cx, base - 84), (cx, base - 90), 4.4, 3.6, STONE, light=(-0.7, -0.9), base=0.50)
    a.ellipse((cx, base - 96), 8.4, 8.8, STONE, base=0.56, light=(-0.8, -0.95))
    a.poly([(cx - 8, base - 98), (cx + 8, base - 98), (cx + 6, base - 108), (cx - 6, base - 108)],
           STONE_D, base=0.46, light=(-0.8, -0.9))
    a.poly([(cx - 7, base - 94), (cx + 7, base - 94), (cx + 6, base - 99), (cx - 6, base - 99)],
           STONE_L, base=0.60, light=(-0.7, -0.9))
    a.poly([(cx - 6, base - 101), (cx + 6, base - 101), (cx + 5, base - 105), (cx - 5, base - 105)],
           [rgb('#0a0812')], base=0.90)
    for s in (-1, 1):
        a.ellipse((cx + 2.6 * s, base - 103), 1.2, 0.9, FEL, base=0.92)
        a.glow(cx + 2.6 * s, base - 103, 7, '#7cf03a', strength=0.34, falloff=1.9)
        horn = [(cx + 6 * s, base - 104), (cx + 12 * s, base - 108), (cx + 18 * s, base - 106),
                (cx + 21 * s, base - 100)]
        a.polyline(horn, 2.6, STONE_D, base=0.94, taper=True, light=(0.6 * s, -0.9))
        a.polyline(horn, 1.5, STONE_L, base=0.60, taper=True, light=(-0.6 * s, -0.95))
        a.poly([(cx + 5 * s, base - 104), (cx + 9 * s, base - 116), (cx + 13 * s, base - 104)],
               STONE_D, base=0.48, light=(-0.7, -0.9))
        a.polyline([(cx + 8 * s, base - 96), (cx + 12 * s, base - 88), (cx + 11 * s, base - 80)], 1.4,
                   STONE_D, base=0.6, taper=True)

    gx = cx - 4
    a.polyline([(gx - 16, base - 106), (gx + 12, base - 62)], 2.6, STONE_D, base=0.9, taper=False)
    a.polyline([(gx - 16, base - 106), (gx + 12, base - 62)], 1.4, STONE_L, base=0.58, taper=False)
    a.ellipse((gx - 2, base - 84), 4.0, 4.4, STONE_L, base=0.56, light=(-0.8, -0.9))
    a.poly([(gx - 22, base - 112), (gx - 10, base - 116), (gx - 4, base - 108), (gx - 12, base - 102)],
           STONE_L, base=0.60, light=(-0.7, -0.95), bulge=0.16, center=(gx - 13, base - 109))
    a.poly([(gx + 8, base - 58), (gx + 20, base - 52), (gx + 14, base - 44), (gx + 6, base - 50)],
           STONE_L, base=0.58, light=(-0.7, -0.95), bulge=0.16, center=(gx + 13, base - 51))
    a.glow(gx - 10, base - 108, 9, '#7cf03a', strength=0.18, falloff=2.1)
    for i in range(3):
        a.line([(cx - 20 + i * 8, base - 46), (cx - 16 + i * 8, base - 40)], 0.9, MOSS[7])


def brazier(a, gw, gh):
    cx = gw / 2.0
    base = gh - 3
    shadow(a, cx, base + 1, 18, 6)
    a.glow(cx, base - 30, 26, '#ffb347', strength=0.22, falloff=2.4)
    a.ellipse((cx, base), 12, 4.0, IRON_D, base=0.44, light=(-0.7, -0.9))
    a.poly([(cx - 5, base - 2), (cx + 5, base - 2), (cx + 4, base - 16), (cx - 4, base - 16)],
           IRON_D, base=0.46, light=(-0.7, -0.9))
    a.ellipse((cx, base - 14), 7.0, 2.6, IRON, base=0.52, light=(-0.7, -0.9))
    a.ellipse((cx, base - 20), 13, 6.4, IRON, base=0.52, light=(-0.7, -0.9))
    a.ellipse((cx, base - 22), 10.4, 4.6, IRON_D, base=0.44)
    a.ellipse((cx, base - 23), 9.0, 3.8, [rgb('#1a2410')], base=0.88)
    for i in range(4):
        a.ellipse((cx - 5 + i * 3.4, base - 24), 1.4, 0.8, FLAME, base=0.86)
    a.poly([(cx - 8, base - 23), (cx - 2, base - 24), (cx - 1, base - 38), (cx - 7, base - 32)],
           FLAME, base=0.76, light=(-0.7, -0.95))
    a.poly([(cx - 1, base - 24), (cx + 4, base - 24), (cx + 5, base - 42), (cx, base - 34)],
           FLAME, base=0.84, light=(-0.7, -0.95))
    a.poly([(cx + 3, base - 24), (cx + 8, base - 25), (cx + 9, base - 34), (cx + 5, base - 30)],
           FLAME, base=0.72, light=(-0.7, -0.95))
    a.ellipse((cx + 1, base - 40), 2.6, 4.0, FLAME_HOT, base=0.94)
    a.ellipse((cx - 4, base - 34), 1.6, 2.4, FLAME_HOT, base=0.88)
    a.glow(cx + 1, base - 36, 18, '#ffc36a', strength=0.30, falloff=2.0)
    for i in range(3):
        a.ellipse((cx - 6 + i * 7, base - 48 - (i % 2) * 5), 1.1, 1.3, FLAME_HOT, base=0.86)


def torch(a, gw, gh):
    cx = gw / 2.0
    base = gh - 4
    shadow(a, cx, base + 2, 14, 5.0)
    a.glow(cx, base - 44, 26, '#ffb347', strength=0.20, falloff=2.3)
    a.ellipse((cx, base), 13, 4.6, IRON_D, base=0.46, light=(-0.7, -0.9))
    a.poly([(cx - 9, base - 1), (cx + 9, base - 1), (cx + 7, base - 10), (cx - 7, base - 10)],
           IRON, base=0.50, light=(-0.7, -0.9), bulge=0.12, center=(cx, base - 5))
    a.poly([(cx - 6, base - 10), (cx + 6, base - 10), (cx + 5, base - 40), (cx - 5, base - 40)],
           WOOD, base=0.46, light=(-0.8, -0.9), bulge=0.10, center=(cx, base - 25))
    line_ramp(a, [(cx - 3, base - 12), (cx - 3, base - 38)], 1.2, WOOD, 0.78)
    line_ramp(a, [(cx + 2, base - 14), (cx + 2, base - 36)], 1.0, WOOD, 0.20)
    a.ellipse((cx, base - 20), 7.0, 2.2, GOLD_D, base=0.50, light=(-0.7, -0.9))
    a.poly([(cx - 11, base - 40), (cx + 11, base - 40), (cx + 8, base - 52), (cx - 8, base - 52)],
           IRON, base=0.54, light=(-0.7, -0.9), bulge=0.18, center=(cx, base - 46))
    for i in range(3):
        line_ramp(a, [(cx - 8 + i * 8, base - 42), (cx - 8 + i * 8, base - 50)], 1.0, IRON, 0.22)
    a.ellipse((cx, base - 51), 8.0, 3.0, IRON_D, base=0.48)
    a.ellipse((cx, base - 51), 6.2, 2.2, [rgb('#20260f')], base=0.90)
    for i in range(4):
        a.ellipse((cx - 4 + i * 2.8, base - 52), 1.3, 0.8, FLAME, base=0.88)
    a.poly([(cx - 8, base - 52), (cx - 2, base - 53), (cx - 1, base - 64), (cx - 6, base - 58)],
           FLAME, base=0.74, light=(-0.7, -0.95))
    a.poly([(cx - 3, base - 53), (cx + 4, base - 53), (cx + 4, base - 70), (cx, base - 60)],
           FLAME, base=0.92, light=(-0.7, -0.95))
    a.poly([(cx + 2, base - 53), (cx + 8, base - 54), (cx + 7, base - 62), (cx + 4, base - 57)],
           FLAME, base=0.70, light=(-0.7, -0.95))
    a.ellipse((cx + 1, base - 66), 2.6, 3.6, FLAME_HOT, base=0.96)
    a.ellipse((cx - 4, base - 60), 1.6, 2.4, FLAME_HOT, base=0.90)
    a.glow(cx, base - 60, 17, '#ffc36a', strength=0.28, falloff=2.0)
    for i in range(3):
        a.ellipse((cx - 5 + i * 5, base - 74 - (i % 2) * 4), 1.0, 1.2, FLAME_HOT, base=0.84)


def codex(a, gw, gh):
    cx = gw / 2.0
    base = gh - 4
    PARCH = hue_ramp('#e8dcbc', steps=9, light=(0.40, 1.10))
    LEATHER = hue_ramp('#5a3f6e', steps=9, light=(0.30, 1.18))
    shadow(a, cx, base + 2, 30, 9)
    a.glow(cx, base - 50, 22, '#ffb347', strength=0.10, falloff=2.4)
    a.poly([(cx - 30, base), (cx + 30, base), (cx + 26, base - 11), (cx - 26, base - 11)],
           STONE_D, base=0.42, light=(-0.7, -0.95))
    a.poly([(cx - 24, base - 11), (cx + 24, base - 11), (cx + 21, base - 21), (cx - 21, base - 21)],
           STONE, base=0.52, light=(-0.7, -0.95))
    a.line([(cx - 18, base - 16), (cx + 18, base - 16)], 1.2, GOLD_D[3])
    a.poly([(cx - 20, base - 21), (cx + 20, base - 21), (cx + 17, base - 32), (cx - 17, base - 32)],
           STONE_L, base=0.58, light=(-0.7, -0.95))
    a.ellipse((cx, base - 27), 5.4, 4.2, GOLD, base=0.58, light=(-0.7, -0.9))
    a.ellipse((cx, base - 27), 2.4, 1.8, [rgb('#1a1030')], base=0.86)
    a.ellipse((cx, base - 27), 1.0, 0.8, FLAME, base=0.96)
    a.poly([(cx - 16, base - 32), (cx + 16, base - 32), (cx + 13, base - 46), (cx - 13, base - 46)],
           LEATHER, base=0.46, light=(-0.8, -0.9), bulge=0.10, center=(cx, base - 39))
    a.poly([(cx - 19, base - 42), (cx + 19, base - 42), (cx + 16, base - 50), (cx - 16, base - 50)],
           WOOD, base=0.44, light=(-0.8, -0.95))
    a.poly([(cx - 16, base - 50), (cx + 16, base - 50), (cx + 15, base - 54), (cx - 15, base - 54)],
           LEATHER, base=0.52, light=(-0.8, -0.95))
    a.poly([(cx - 1.6, base - 50), (cx + 1.6, base - 50), (cx + 1.6, base - 66), (cx - 1.6, base - 66)],
           LEATHER, base=0.60, light=(-0.7, -0.9))
    a.poly([(cx - 1.6, base - 50), (cx - 15, base - 52), (cx - 17, base - 64), (cx - 1.6, base - 66),
            (cx - 1.6, base - 50)], PARCH, base=0.62, light=(-0.8, -0.95), bulge=0.10,
           center=(cx - 8, base - 58))
    a.poly([(cx + 1.6, base - 50), (cx + 15, base - 52), (cx + 17, base - 62), (cx + 1.6, base - 64)],
           PARCH, base=0.56, light=(-0.8, -0.95), bulge=0.10, center=(cx + 8, base - 56))
    for i in range(3):
        line_ramp(a, [(cx - 12 + i * 0.4, base - 55 - i * 3), (cx - 4, base - 56 - i * 3)], 0.9,
                  PARCH, 0.16)
    for i in range(3):
        line_ramp(a, [(cx + 4, base - 55 - i * 3), (cx + 12 - i * 0.4, base - 54 - i * 3)], 0.9,
                  PARCH, 0.16)
    a.ellipse((cx, base - 59), 2.6, 2.2, GOLD, base=0.58, light=(-0.7, -0.9))
    a.ellipse((cx, base - 59), 1.1, 1.0, FLAME, base=0.94)
    a.glow(cx, base - 59, 12, '#ffb347', strength=0.26, falloff=2.1)
    a.polyline([(cx - 3, base - 66), (cx + 3, base - 66)], 1.2, GOLD, base=0.70, taper=False)
    line_ramp(a, [(cx - 16, base - 51.6), (cx - 15, base - 63)], 0.8, GOLD, 0.72)
    line_ramp(a, [(cx + 16, base - 51.6), (cx + 15, base - 61)], 0.8, GOLD, 0.72)


GRID = {
    'fountain': (112, 72),
    'gate': (128, 116),
    'throne': (112, 124),
    'armory': (124, 112),
    'statue': (92, 124),
    'brazier': (44, 62),
    'torch': (34, 72),
    'codex': (84, 80),
}

BUILDERS = {
    'fountain': fountain,
    'gate': gate,
    'throne': throne,
    'armory': armory,
    'statue': statue,
    'brazier': brazier,
    'torch': torch,
    'codex': codex,
}

RIM = {
    'fountain': '#cfe8ff', 'gate': '#ceff82', 'throne': '#cfe8ff', 'armory': '#ffd9a8',
    'statue': '#d8e0f0', 'brazier': '#ceff82', 'torch': '#ceff82', 'codex': '#e8d8ff',
}


def build(key, scale=2, ss=4, colors=56):
    gw, gh = GRID[key]
    W, H = int(gw * scale), int(gh * scale)
    k = float(scale)
    a = Art(W, H, ss=ss)
    inner = Scaled(Art(W, H, ss=ss), k)
    BUILDERS[key](inner, gw, gh)
    a.blend(inner.a, inner.rgb)
    a.rim(RIM[key], dx=-1 * k, dy=0, mix=0.26)
    a.rim('#0a0812', dx=1 * k, dy=0, mix=0.34)
    a.outline(OUTLINE, thickness=max(1, int(round(k))))
    small = a.downsample(W, H).despeckle(1)
    small.outline(OUTLINE, thickness=1)
    return small.quantize(colors=colors)


if __name__ == '__main__':
    import sys
    keys = sys.argv[1:] or list(BUILDERS)
    for key in keys:
        art = build(key)
        path = '/tmp/hub_%s.png' % key
        art.save(path)
        print(path, art.image().size, 'colors:', art.colors_used())
