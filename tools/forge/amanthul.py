"""Aman'Thul, the Highfather of the Pantheon, at 384 px.

A titan, not a mortal: bronze plate over a body of starlight, a crown of three
spires, a beard of light, a cosmic core in the chest and orbiting rune rings.
Authored on the 128 unit grid and scaled by three.
"""

import math

from artkit import Art, hue_ramp, rgb
from bosses2 import OUTLINE
from scale import Scaled
from shapes import spike

BRONZE = hue_ramp('#a8802f', steps=11, hue_up=0.010, hue_down=0.060, light=(0.22, 1.30))
BRONZE_D = hue_ramp('#5c421a', steps=8, light=(0.30, 1.10))
GOLD = hue_ramp('#dfc169', steps=11, light=(0.26, 1.30))
GOLD_HOT = [rgb('#fff4c8'), rgb('#fffbee'), rgb('#ffffff')]
TITAN = hue_ramp('#3b4fa8', steps=10, hue_up=0.014, hue_down=0.060, light=(0.22, 1.24))
TITAN_D = hue_ramp('#202c62', steps=7, light=(0.30, 1.0))
STAR = hue_ramp('#a8e0ff', steps=9, light=(0.50, 1.30))
STAR_HOT = [rgb('#dff4ff'), rgb('#f4fdff'), rgb('#ffffff')]
COSMIC = hue_ramp('#6a4fbf', steps=9, light=(0.28, 1.24))
BEARD = hue_ramp('#bfe8ff', steps=10, light=(0.34, 1.28))
CLOAK = hue_ramp('#22284f', steps=8, light=(0.26, 1.10))


def sspike(a, base, tip, w, ramp, **kw):
    spike(a, base, tip, w * a.k, ramp, **kw)


def ring(a, cx, cy, rx, ry, r, ramp, base=0.72, rot=0.0):
    pts = []
    for i in range(29):
        ang = math.pi * 2 * i / 28.0
        x, y = math.cos(ang) * rx, math.sin(ang) * ry
        pts.append((cx + x * math.cos(rot) - y * math.sin(rot),
                    cy + x * math.sin(rot) + y * math.cos(rot)))
    a.line(pts, r, ramp[8])
    a.line([(p[0], p[1] + r * 0.6) for p in pts], r * 0.5, ramp[4])


def aman(a):
    cx = 64.0

    # ground shadow and the aura of a being that is only half here
    a.ellipse((cx, 124), 34, 5.4, hue_ramp('#0a0812', steps=3, light=(0.6, 0.9)), base=0.44)
    a.glow(cx, 60, 62, '#a8d8ff', strength=0.13, falloff=2.6)

    # cloak of night behind the titan
    a.poly([(cx - 20, 30), (cx + 20, 30), (cx + 34, 62), (cx + 38, 104), (cx + 26, 122),
            (cx, 124), (cx - 26, 122), (cx - 38, 104), (cx - 34, 62)], CLOAK, base=0.36,
           light=(-0.85, -0.55), bulge=0.12, center=(cx, 78))
    for i in range(14):
        t = (i / 13.0 - 0.5) * 2.0
        a.ellipse((cx + t * 30, 44 + abs(t) * 34 + (i % 3) * 6), 0.9, 0.9, STAR_HOT, base=0.9)
        a.glow(cx + t * 30, 44 + abs(t) * 34 + (i % 3) * 6, 3.4, '#a8e0ff', strength=0.22,
               falloff=1.8)

    # robe from the waist down
    a.poly([(cx - 16, 74), (cx + 16, 74), (cx + 24, 104), (cx + 18, 124), (cx, 125),
            (cx - 18, 124), (cx - 24, 104)], TITAN, base=0.44, light=(-0.8, -0.6), bulge=0.14,
           center=(cx, 98))
    for i in range(20):
        sx = cx - 17 + (i * 9) % 35
        sy = 80 + (i * 13) % 40
        if abs(sx - cx) < 19:
            a.ellipse((sx, sy), 0.7, 0.7, STAR_HOT, base=0.84)
    for s in (-1, 1):
        a.line([(cx + 8 * s, 78), (cx + 13 * s, 104), (cx + 16 * s, 122)], 1.6, BRONZE[7])
        a.line([(cx + 15 * s, 80), (cx + 20 * s, 106), (cx + 22 * s, 121)], 1.2, BRONZE[5])
        a.line([(cx + 3 * s, 80), (cx + 5 * s, 106), (cx + 6 * s, 120)], 1.0, TITAN_D[2])
    a.line([(cx - 20, 112), (cx - 8, 116), (cx, 114), (cx + 8, 116), (cx + 20, 112)], 1.6,
           GOLD[7])
    a.line([(cx - 22, 118), (cx - 9, 121), (cx, 120), (cx + 9, 121), (cx + 22, 118)], 1.4,
           BRONZE[8])
    a.poly([(cx - 24, 118), (cx + 24, 118), (cx + 22, 125), (cx - 22, 125)], BRONZE, base=0.48,
           light=(-0.7, -0.9))

    # belt with a planetary seal
    a.poly([(cx - 17, 68), (cx + 17, 68), (cx + 16, 76), (cx, 79), (cx - 16, 76)], BRONZE,
           base=0.52, light=(-0.7, -0.85))
    a.ellipse((cx, 73), 4.4, 3.8, GOLD, base=0.62, light=(-0.7, -0.85))
    ring(a, cx, 73, 3.0, 1.5, 1.2, GOLD, base=0.8, rot=0.22)
    a.ellipse((cx, 73), 1.6, 1.4, STAR_HOT, base=0.96)
    a.glow(cx, 73, 10, '#a8e0ff', strength=0.26, falloff=2.1)

    # torso: bronze cuirass over starlit skin
    a.poly([(cx - 16, 36), (cx + 16, 36), (cx + 21, 52), (cx + 17, 70), (cx, 74),
            (cx - 17, 70), (cx - 21, 52)], TITAN, base=0.50, light=(-0.75, -0.85), bulge=0.20,
           center=(cx, 54))
    for i in range(18):
        sx = cx - 14 + (i * 7) % 29
        sy = 40 + (i * 11) % 30
        a.ellipse((sx, sy), 0.7, 0.7, STAR_HOT, base=0.86)
    a.poly([(cx - 15, 36), (cx + 15, 36), (cx + 17, 44), (cx - 17, 44)], BRONZE, base=0.54,
           light=(-0.75, -0.9), bulge=0.16, center=(cx, 40))
    for s in (-1, 1):
        a.poly([(cx + 6 * s, 44), (cx + 17 * s, 46), (cx + 16 * s, 68), (cx + 6 * s, 70)],
               BRONZE, base=0.46, light=(-0.8 * s, -0.85))
        a.line([(cx + 12 * s, 48), (cx + 11 * s, 64)], 1.1, GOLD[6])
        a.ellipse((cx + 17 * s, 52), 2.4, 2.2, GOLD, base=0.60, light=(-0.7 * s, -0.85))
    # cosmic core
    a.ellipse((cx, 56), 7.4, 7.0, COSMIC, base=0.56, light=(-0.7, -0.85))
    a.ellipse((cx, 56), 4.6, 4.2, STAR, base=0.82, light=(-0.7, -0.85))
    a.ellipse((cx, 56), 2.2, 2.0, STAR_HOT, base=0.98)
    a.glow(cx, 56, 22, '#a8e0ff', strength=0.32, falloff=2.2)
    a.ellipse((cx, 56), 11.0, 3.4, GOLD, base=0.50, light=(-0.7, -0.9), rot=0.30)

    # pauldrons: bronze shells with a rune disc on each
    for s in (-1, 1):
        a.poly([(cx + 12 * s, 30), (cx + 33 * s, 34), (cx + 35 * s, 52), (cx + 15 * s, 57),
                (cx + 10 * s, 42)], BRONZE, base=0.52, light=(-0.85 * s, -0.85), bulge=0.22,
               center=(cx + 22 * s, 44))
        a.line([(cx + 14 * s, 37), (cx + 32 * s, 40)], 1.5, GOLD)
        a.line([(cx + 14 * s, 50), (cx + 33 * s, 52)], 1.2, BRONZE_D[2])
        a.ellipse((cx + 23 * s, 44), 5.0, 4.6, GOLD, base=0.58, light=(-0.8 * s, -0.9))
        a.ellipse((cx + 23 * s, 44), 3.4, 3.0, TITAN_D, base=0.44)
        ring(a, cx + 23 * s, 44, 3.0, 1.4, 1.0, GOLD, base=0.8, rot=0.3 * s)
        a.ellipse((cx + 23 * s, 44), 1.4, 1.2, STAR_HOT, base=0.94)
        a.glow(cx + 23 * s, 44, 9, '#a8e0ff', strength=0.24, falloff=2.0)
        sspike(a, (cx + 30 * s, 34), (cx + 34 * s, 22), 4.4, GOLD, base_t=0.56)
        sspike(a, (cx + 21 * s, 31), (cx + 22 * s, 20), 3.6, BRONZE, base_t=0.52)

    # arms and open hands, one holding a star, one holding time
    a.limb((cx - 26, 50), (cx - 33, 68), 6.6, 5.6, TITAN, light=(-0.7, -0.5), base=0.46)
    a.limb((cx - 33, 66), (cx - 36, 80), 5.6, 4.6, TITAN, light=(-0.7, -0.5), base=0.46)
    a.limb((cx + 26, 50), (cx + 33, 66), 6.6, 5.6, TITAN, light=(-0.7, -0.5), base=0.46)
    a.limb((cx + 33, 64), (cx + 36, 78), 5.6, 4.6, TITAN, light=(-0.7, -0.5), base=0.46)
    for s in (-1, 1):
        a.poly([(cx + 24 * s, 58), (cx + 32 * s, 56), (cx + 33 * s, 66), (cx + 25 * s, 68)],
               BRONZE, base=0.48, light=(-0.8 * s, -0.85))
        a.ellipse((cx + 36 * s, 82), 4.6, 4.2, TITAN, base=0.54, light=(-0.7, -0.7))
        for i in range(4):
            t = (i / 3.0 - 0.5) * 2.0
            a.limb((cx + 36 * s + t * 2.6, 84),
                   (cx + 36 * s + t * 3.6, 90 + abs(t) * 1.4), 1.4, 1.1, TITAN,
                   base=0.60, light=(-0.7, -0.6))

    # the star in the left hand, the hourglass of time in the right
    a.ellipse((cx - 37, 96), 8.0, 7.6, COSMIC, base=0.56, light=(-0.7, -0.85))
    a.ellipse((cx - 37, 96), 4.4, 4.0, STAR_HOT, base=0.96)
    for i in range(8):
        ang = math.radians(i * 45 + 10)
        a.line([(cx - 37 + math.cos(ang) * 5.4, 96 + math.sin(ang) * 5.0),
                (cx - 37 + math.cos(ang) * 12.0, 96 + math.sin(ang) * 11.2)], 1.4, STAR_HOT[0])
    a.glow(cx - 37, 96, 24, '#a8e0ff', strength=0.34, falloff=2.2)
    a.poly([(cx + 31, 90), (cx + 41, 90), (cx + 34, 96), (cx + 41, 102), (cx + 31, 102),
            (cx + 38, 96)], BRONZE, base=0.54, light=(-0.8, -0.9))
    a.poly([(cx + 32, 91), (cx + 40, 91), (cx + 34.4, 96), (cx + 40, 101), (cx + 32, 101),
            (cx + 37.6, 96)], GOLD, base=0.62, light=(-0.8, -0.9))
    a.ellipse((cx + 36, 96), 2.0, 3.4, STAR, base=0.84)
    a.glow(cx + 36, 96, 16, '#ffe9a8', strength=0.28, falloff=2.2)

    # head: titan face, beard of light, crown of three spires
    a.limb((cx, 28), (cx, 36), 5.0, 6.0, TITAN, light=(-0.5, -0.8), base=0.34)
    a.ellipse((cx, 19), 9.6, 10.6, TITAN, base=0.54, light=(-0.75, -0.9))
    a.ellipse((cx, 24.0), 7.4, 3.4, TITAN, base=0.58, light=(-0.6, -0.9))
    a.ellipse((cx, 15.6), 8.0, 3.0, TITAN, base=0.58, light=(-0.7, -0.95))
    a.line([(cx - 7.4, 17.0), (cx - 1.6, 16.0)], 1.1, TITAN_D[1])
    a.line([(cx + 7.4, 17.0), (cx + 1.6, 16.0)], 1.1, TITAN_D[1])
    for s in (-1, 1):
        a.ellipse((cx + 3.6 * s, 19.4), 2.8, 2.2, TITAN_D, base=0.66)
        a.ellipse((cx + 3.6 * s, 19.4), 2.0, 1.6, STAR_HOT, base=0.98)
        a.glow(cx + 3.6 * s, 19.4, 9, '#dff4ff', strength=0.36, falloff=1.9)
    a.ellipse((cx, 23.0), 2.2, 1.5, TITAN, base=0.62, light=(-0.8, -0.9))
    a.line([(cx, 21.6), (cx, 25.0)], 1.0, TITAN_D[1])
    # beard of light
    a.poly([(cx - 8.4, 25), (cx + 8.4, 25), (cx + 6.6, 34), (cx + 2.8, 44), (cx, 47),
            (cx - 2.8, 44), (cx - 6.6, 34)], BEARD, base=0.60, light=(-0.7, -0.85),
           bulge=0.12, center=(cx, 34))
    a.poly([(cx - 5.6, 24.4), (cx + 5.6, 24.4), (cx + 4.4, 27), (cx - 4.4, 27)], BEARD,
           base=0.72, light=(-0.7, -0.85))
    for s in (-1, 1):
        a.line([(cx + 3.0 * s, 27), (cx + 2.2 * s, 44)], 1.0, BEARD[8])
        a.polyline([(cx + 7.0 * s, 27), (cx + 9.4 * s, 34), (cx + 8.6 * s, 40)], 1.8, BEARD,
                   base=0.56, light=(-0.7 * s, -0.85))
    a.glow(cx, 34, 20, '#bfe8ff', strength=0.18, falloff=2.4)
    # crown of three spires
    a.poly([(cx - 9.0, 12.4), (cx + 9.0, 12.4), (cx + 8.0, 8.4), (cx, 6.4), (cx - 8.0, 8.4)],
           GOLD, base=0.58, light=(-0.7, -0.9))
    a.poly([(cx - 7.0, 11.4), (cx + 7.0, 11.4), (cx + 6.2, 9.2), (cx - 6.2, 9.2)], GOLD_HOT[0],
           base=0.80, light=(-0.7, -0.9))
    for dx, h in ((0.0, 12.0), (-7.6, 7.4), (7.6, 7.4)):
        base_y = 11.0 if dx == 0.0 else 12.0
        sspike(a, (cx + dx, base_y), (cx + dx, base_y - h), 3.4, GOLD, base_t=0.62)
        a.ellipse((cx + dx, base_y - h), 1.4, 1.2, STAR_HOT, base=0.96)
        a.glow(cx + dx, base_y - h, 6, '#ffe9a8', strength=0.26, falloff=1.9)
    a.ellipse((cx, 10.4), 2.0, 2.6, GOLD_HOT[1], base=0.98)
    a.glow(cx, 9.0, 12, '#a8e0ff', strength=0.28, falloff=2.1)

    # orbiting rings: the titan moves time around himself
    ring(a, cx, 56, 40, 12, 1.6, GOLD, base=0.7, rot=-0.26)
    ring(a, cx, 56, 34, 9, 1.2, STAR, base=0.7, rot=0.34)
    for i in range(10):
        ang = math.radians(i * 36 + 8)
        rx = cx + math.cos(ang) * 37
        ry = 56 + math.sin(ang) * 11 - math.cos(ang) * 6
        a.ellipse((rx, ry), 1.3, 1.1, STAR_HOT, base=0.92)
        a.glow(rx, ry, 4.5, '#a8e0ff', strength=0.24, falloff=1.8)


BUILDERS = {
    'aman': (aman, '#dff0ff'),
}


def build(key, native=384, ss=None, colors=72):
    fn, rim = BUILDERS[key]
    k = native / 128.0
    ss = ss or max(2, int(round(1024.0 / max(64, native))))
    a = Art(native, native, ss=ss)
    inner = Scaled(Art(native, native, ss=ss), k)
    fn(inner)
    a.blend(inner.a, inner.rgb)
    a.rim(rim, dx=-1 * k, dy=0, mix=0.30)
    a.rim('#14122a', dx=1 * k, dy=0, mix=0.40)
    a.outline(OUTLINE, thickness=1)
    small = a.downsample(native, native).despeckle(1)
    small.outline(OUTLINE, thickness=1)
    return small.quantize(colors=colors)


if __name__ == '__main__':
    import sys
    keys = sys.argv[1:] or list(BUILDERS)
    for key in keys:
        art = build(key)
        path = '/tmp/%s384.png' % key
        art.save(path)
        print(path, 'colors:', art.colors_used())
