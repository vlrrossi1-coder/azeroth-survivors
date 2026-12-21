"""Forged ability, weapon, passive and evolution icons at 64 px.

Every icon is built here from primitives: a dark plate, the glow of its school,
and one bold emblem. No external artwork, so the whole catalogue is ours.
"""

import math
import os

from artkit import Art, hue_ramp, rgb
from shapes import blade, offset_poly

OUTLINE = '#0e0c14'
SIZE = 64

STEEL = hue_ramp('#6d7793', steps=10, light=(0.24, 1.24))
STEEL_D = hue_ramp('#2f3648', steps=7, light=(0.30, 1.0))
STEEL_L = hue_ramp('#aab4c8', steps=9, light=(0.34, 1.24))
BRONZE = hue_ramp('#a8802f', steps=10, light=(0.22, 1.28))
GOLD = hue_ramp('#dfc169', steps=11, light=(0.26, 1.30))
GOLD_D = hue_ramp('#7d6122', steps=6, light=(0.32, 1.0))
FEL = hue_ramp('#7cf03a', steps=12, light=(0.44, 1.26))
FIRE = hue_ramp('#ff8a3c', steps=12, light=(0.44, 1.26))
FROST = hue_ramp('#8fe4ff', steps=12, light=(0.46, 1.26))
HOLY = hue_ramp('#ffe9a8', steps=10, light=(0.44, 1.28))
SHADOW = hue_ramp('#b070e0', steps=12, light=(0.40, 1.24))
NATURE = hue_ramp('#8ff05a', steps=12, light=(0.44, 1.26))
ARCANE = hue_ramp('#a888f0', steps=12, light=(0.44, 1.26))
PHYS = hue_ramp('#c8d4e4', steps=10, light=(0.30, 1.26))
WOOD = hue_ramp('#7a5230', steps=12, light=(0.26, 1.18))
BLOOD = hue_ramp('#c0392b', steps=12, light=(0.30, 1.24))
VOID = hue_ramp('#c070e8', steps=12, light=(0.36, 1.24))

RELIC_RIM = hue_ramp('#b48ad8', steps=10, light=(0.30, 1.26))

WHITE = [rgb('#f0f4ff'), rgb('#ffffff')]

SCHOOL_HEX = {
    'fel': '#7cf03a', 'fire': '#ff8a3c', 'frost': '#8fe4ff', 'holy': '#ffe9a8',
    'shadow': '#b070e0', 'nature': '#8ff05a', 'arcane': '#a888f0', 'phys': '#c8d4e4',
    'blood': '#e04a3a', 'void': '#c070e8', 'gold': '#ffd76b',
}


def plate(a, school, cat):
    body = [(9, 4), (55, 4), (60, 9), (60, 55), (55, 60), (9, 60), (4, 55), (4, 9)]
    a.poly(body, STEEL_D, base=0.26)
    inner = [(12, 7), (52, 7), (57, 12), (57, 52), (52, 57), (12, 57), (7, 52), (7, 12)]
    rim = BRONZE if cat == 'passive' else (GOLD if cat == 'evolution' else
                                            (RELIC_RIM if cat == 'relic' else STEEL))
    a.poly(inner, rim, base=0.34, bulge=0.10, center=(32, 32))
    a.poly([(13, 9), (51, 9), (54, 13), (54, 51), (51, 54), (13, 54), (10, 51), (10, 13)],
           STEEL, base=0.30, bulge=0.14, center=(32, 32))
    a.line([(11, 12), (11, 51)], 1.3, rim[8])
    a.line([(12, 10), (51, 10)], 1.3, rim[8])
    a.line([(53, 12), (53, 51)], 1.3, STEEL_D[0])
    a.line([(12, 53), (51, 53)], 1.3, STEEL_D[0])
    a.glow(32, 32, 24, SCHOOL_HEX[school], strength=0.30, falloff=2.5)


def orb(a, cx, cy, r, ramp, hot=WHITE):
    a.ellipse((cx, cy), r, r, ramp, base=0.54, light=(-0.7, -0.8))
    a.ellipse((cx - r * 0.28, cy - r * 0.30), r * 0.62, r * 0.58, ramp, base=0.76,
              light=(-0.7, -0.85))
    a.ellipse((cx - r * 0.30, cy - r * 0.34), r * 0.32, r * 0.28, hot, base=0.94)


def rays(a, cx, cy, n, r0, r1, w, col, phase=0.0, taper=True):
    pts = []
    for i in range(n + 1):
        ang = phase + math.pi * 2 * i / n
        x0, y0 = cx + math.cos(ang) * r0, cy + math.sin(ang) * r0
        x1, y1 = cx + math.cos(ang) * r1, cy + math.sin(ang) * r1
        if i:
            prev = pts[-1]
            a.line([prev, (x0, y0)], w, col)
        pts.append((x1, y1))
    for i in range(n):
        ang = phase + math.pi * 2 * i / n
        a.line([(cx + math.cos(ang) * r0, cy + math.sin(ang) * r0),
                (cx + math.cos(ang) * r1, cy + math.sin(ang) * r1)], w, col)


def star_rays(a, cx, cy, n, r0, r1, w, col, phase=0.0):
    for i in range(n):
        ang = phase + math.pi * 2 * i / n
        a.line([(cx + math.cos(ang) * r0, cy + math.sin(ang) * r0),
                (cx + math.cos(ang) * r1, cy + math.sin(ang) * r1)], w, col)


def arc(a, cx, cy, rx, ry, a0, a1, w, ramp, steps=12, base=0.62, light=(-0.7, -0.8)):
    pts = []
    for i in range(steps + 1):
        t = a0 + (a1 - a0) * i / float(steps)
        pts.append((cx + math.cos(t) * rx, cy + math.sin(t) * ry))
    a.polyline(pts, w, ramp, base=base, taper=False, light=light)


def bolt(a, pts, w, ramp, hot=None, rim=None):
    a.polyline(pts, w * 1.5, [rim or ramp[0]], base=0.9, taper=False)
    a.polyline(pts, w, ramp, base=0.72, taper=False, light=(-0.7, -0.9))
    if hot is not None:
        a.polyline(pts, w * 0.4, [rgb(hot) if isinstance(hot, str) else hot], base=0.98,
                   taper=False)


def chevron(a, cx, cy, w, h, thick, col):
    a.line([(cx - w, cy - h), (cx, cy), (cx - w, cy + h)], thick, col)


def sword(a, tip, guard, ramp, hot, length_w=3.2):
    pts = [(guard[0], guard[1]), (guard[0] + (tip[0] - guard[0]) * 0.4, guard[1] + (tip[1] - guard[1]) * 0.4),
           (tip[0], tip[1])]
    widths = [length_w, length_w * 0.85, length_w * 0.35]
    blade(a, pts, widths, [ramp[0]], ramp, hot_a=hot, hot_b=hot, glow_col=hot,
          glow_r=5, glow_str=0.22, base_dark=0.20, base_body=0.60)


# --------------------------------------------------------------------------- #
# Emblems
# --------------------------------------------------------------------------- #
def em_glaive(a):
    for s in (-1, 1):
        blade(a, [(32 - 4 * s, 44), (22 - 4 * s, 33), (13 - 4 * s, 21), (10 - 4 * s, 13)],
              [3.0, 3.4, 3.0, 2.2], [FEL[0]], FEL, hot_a='#eaffc0', hot_b='#b6ff6a',
              glow_col='#7cf03a', glow_r=7, glow_str=0.26)
        blade(a, [(32 + 4 * s, 30), (22 + 2 * s, 40), (15 + 2 * s, 46), (11 + 2 * s, 50)],
              [3.0, 3.0, 2.6, 2.0], [FEL[1]], FEL, hot_a='#eaffc0', hot_b='#b6ff6a',
              glow_col='#7cf03a', glow_r=7, glow_str=0.24)
    a.ellipse((32, 36), 5.4, 5.0, GOLD, base=0.62, light=(-0.7, -0.8))
    a.ellipse((32, 36), 2.6, 2.4, FEL[8], base=0.94)


def em_fireball(a):
    a.ellipse((32, 38), 15, 13, FIRE, base=0.50, light=(-0.7, -0.8))
    a.ellipse((32, 38), 10, 9, FIRE, base=0.66, light=(-0.7, -0.8))
    a.ellipse((32, 37), 6.0, 5.4, HOLY, base=0.88, light=(-0.7, -0.8))
    a.ellipse((32, 36), 3.0, 2.6, WHITE, base=0.98)
    for i, (dx, h) in enumerate([(-9, 12), (0, 18), (9, 12)]):
        a.poly([(32 + dx - 3.4, 28), (32 + dx + 3.4, 28), (32 + dx + 1.0, 28 - h),
                (32 + dx - 1.4, 28 - h * 0.7)], FIRE, base=0.62, light=(-0.7, -0.9))
        a.poly([(32 + dx - 1.6, 27), (32 + dx + 1.6, 27), (32 + dx, 27 - h * 0.8)], HOLY,
               base=0.80)
    for dx, dy in ((-16, 6), (16, 4), (-12, -8), (13, -7)):
        a.ellipse((32 + dx, 36 + dy), 1.4, 1.4, FIRE, base=0.80)
    a.glow(32, 36, 20, '#ff8a3c', strength=0.30, falloff=2.3)


def em_whirlwind(a):
    for ph, ramp, r0 in ((0.0, PHYS, 15), (2.1, STEEL_L, 15), (4.2, PHYS, 15)):
        arc(a, 32, 32, r0, r0, ph, ph + 1.7, 4.2, ramp, base=0.62)
    arc(a, 32, 32, 7.5, 7.5, 0.4, 2.6, 3.0, STEEL_L, base=0.70)
    for i in range(6):
        ang = math.pi * 2 * i / 6 + 0.3
        a.ellipse((32 + math.cos(ang) * 21, 32 + math.sin(ang) * 21), 1.6, 1.2, STEEL_L,
                  base=0.80)
    a.ellipse((32, 32), 3.2, 3.0, WHITE, base=0.94)


def em_holynova(a):
    for r in (17, 12, 7):
        arc(a, 32, 33, r, r * 0.92, 0, math.pi * 2, 2.0 + (17 - r) * 0.12, HOLY,
            base=0.70, steps=20)
    star_rays(a, 32, 33, 8, 5, 17, 2.0, HOLY[9], phase=0.39)
    a.ellipse((32, 33), 5.0, 4.6, HOLY, base=0.82)
    a.ellipse((32, 33), 2.6, 2.4, WHITE, base=0.98)
    a.glow(32, 33, 22, '#ffe9a8', strength=0.32, falloff=2.3)


def em_chain(a):
    for i, off in enumerate((-10, 0, 10)):
        pts = [(32 + off - 6, 12), (32 + off + 2, 24), (32 + off - 4, 30),
               (32 + off + 5, 42), (32 + off - 1, 52)]
        bolt(a, pts, 3.0, FROST, hot='#f0feff')
        a.glow(32 + off, 32, 12, '#9ed8ff', strength=0.22, falloff=2.2)
    for dx in (-18, 18):
        a.ellipse((32 + dx, 16), 2.4, 2.2, FROST, base=0.70)
        a.ellipse((32 + dx, 50), 2.2, 2.0, FROST, base=0.62)


def em_shadow(a):
    a.ellipse((32, 32), 16, 16, SHADOW, base=0.34, light=(-0.7, -0.85))
    a.ellipse((32, 30), 11, 11, [rgb('#2a1a44')], base=0.70)
    for i in range(5):
        ang = math.radians(-140 + i * 25)
        a.polyline([(32 + math.cos(ang) * 13, 32 + math.sin(ang) * 13),
                    (32 + math.cos(ang) * 21, 32 + math.sin(ang) * 21)], 2.2, SHADOW,
                   base=0.50, taper=True)
    for dx in (-4.4, 4.4):
        a.ellipse((32 + dx, 28), 2.4, 3.0, SHADOW, base=0.86)
        a.ellipse((32 + dx, 28), 1.2, 1.8, WHITE, base=0.98)
        a.glow(32 + dx, 28, 8, '#b070e0', strength=0.28, falloff=2.0)
    a.ellipse((32, 38), 4.6, 4.0, [rgb('#1d1030')], base=0.72)


def em_conse(a):
    a.ellipse((32, 42), 20, 8.4, HOLY, base=0.46, light=(-0.7, -0.9))
    for r in (17, 12, 7):
        arc(a, 32, 42, r, r * 0.44, 0, math.pi * 2, 1.7, HOLY, base=0.72, steps=18)
    star_rays(a, 32, 42, 8, 4, 17, 1.6, HOLY[8], phase=0.2)
    for dx in (-9, 0, 9):
        a.poly([(32 + dx - 2.6, 42), (32 + dx + 2.6, 42), (32 + dx + 1.4, 16),
                (32 + dx - 0.6, 22)], HOLY, base=0.70, light=(-0.7, -0.9))
        a.line([(32 + dx, 40), (32 + dx, 18)], 1.1, HOLY[9])
    a.ellipse((32, 32), 3.4, 3.2, WHITE, base=0.92)
    a.glow(32, 36, 22, '#ffe9a8', strength=0.30, falloff=2.3)


def em_wglaive(a):
    for s in (-1, 1):
        pts = [(32 + 3 * s, 46), (20 + 3 * s, 34), (12 + 3 * s, 22), (9 + 3 * s, 11)]
        blade(a, pts, [3.6, 4.0, 3.4, 2.4], [FEL[0]], FEL, hot_a='#eaffc0', hot_b='#b6ff6a',
              glow_col='#7cf03a', glow_r=8, glow_str=0.28)
        pts2 = [(32 - 3 * s, 30), (22 - 3 * s, 40), (14 - 3 * s, 47), (9 - 3 * s, 53)]
        blade(a, pts2, [3.6, 3.6, 3.0, 2.2], [FEL[1]], FEL, hot_a='#eaffc0', hot_b='#b6ff6a',
              glow_col='#7cf03a', glow_r=8, glow_str=0.26)
    a.ellipse((32, 36), 6.6, 6.2, GOLD, base=0.62, light=(-0.7, -0.8))
    a.ellipse((32, 36), 3.6, 3.4, GOLD_D, base=0.50)
    a.ellipse((32, 36), 1.8, 1.6, FEL[9], base=0.98)
    a.glow(32, 36, 16, '#7cf03a', strength=0.30, falloff=2.2)


def em_wchaos(a):
    sword(a, (46, 10), (24, 40), SHADOW, '#f0dcff', 3.6)
    a.poly([(18, 44), (30, 44), (26, 50), (22, 50)], STEEL, base=0.54, light=(-0.7, -0.9))
    a.ellipse((24, 47), 3.6, 3.2, [rgb('#d8d8e8')], base=0.70)
    a.ellipse((22.6, 46.4), 1.1, 1.0, [rgb('#28182f')], base=0.9)
    a.ellipse((25.4, 46.4), 1.1, 1.0, [rgb('#28182f')], base=0.9)
    a.limb((22, 50), (20, 56), 2.0, 1.8, LEATHER_RAMP, light=(-0.6, -0.5), base=0.46)
    for i in range(3):
        a.line([(34 + i * 3.4, 28 - i * 3.4), (37 + i * 3.4, 31 - i * 3.4)], 1.2, SHADOW[9])


LEATHER_RAMP = hue_ramp('#6b4a2a', steps=8, light=(0.26, 1.16))


def em_wflame(a):
    staff = [(22, 56), (26, 42), (31, 26), (34, 16)]
    a.line(staff, 4.0, WOOD[2])
    a.line(staff, 2.6, WOOD[5])
    a.ellipse((35, 15), 6.4, 6.0, ARCANE, base=0.62, light=(-0.7, -0.85))
    a.ellipse((35, 15), 3.4, 3.2, [rgb('#e8dcff')], base=0.94)
    for i in range(3):
        ang = math.radians(-40 + i * 60)
        a.poly([(35 + math.cos(ang) * 8, 15 + math.sin(ang) * 8),
                (35 + math.cos(ang) * 14 + 2, 15 + math.sin(ang) * 13),
                (35 + math.cos(ang) * 13 - 2, 15 + math.sin(ang) * 14)], ARCANE, base=0.66)
    a.glow(35, 15, 18, '#a888f0', strength=0.30, falloff=2.2)
    a.ellipse((23, 54), 2.6, 2.4, GOLD, base=0.58)


def em_wmoon(a):
    sword(a, (44, 12), (22, 40), FROST, '#f0fcff', 3.4)
    arc(a, 22, 44, 9.0, 4.0, math.radians(-30), math.radians(210), 2.6, FROST, base=0.68)
    a.ellipse((22, 44), 2.6, 2.4, GOLD, base=0.62)
    a.limb((18, 46), (14, 54), 2.2, 1.9, LEATHER_RAMP, light=(-0.6, -0.5), base=0.46)
    a.ellipse((13, 56), 2.2, 2.0, FROST, base=0.70)
    a.glow(34, 26, 16, '#8fe4ff', strength=0.24, falloff=2.2)


def em_wvoid(a):
    a.poly([(16, 18), (48, 18), (48, 50), (16, 50)], SHADOW, base=0.36, light=(-0.7, -0.9))
    a.poly([(18, 20), (46, 20), (46, 46), (18, 46)], [rgb('#271a3f')], base=0.72)
    a.poly([(20, 21), (46, 21), (44, 25), (22, 25)], STEEL_L, base=0.50)
    a.poly([(20, 45), (46, 45), (44, 49), (22, 49)], STEEL_L, base=0.44)
    a.line([(16, 18), (16, 50)], 3.0, SHADOW[2])
    a.ellipse((32, 35), 7.0, 4.6, SHADOW, base=0.70)
    a.ellipse((32, 35), 3.0, 3.0, [rgb('#1a0f2c')], base=0.80)
    a.ellipse((32, 35), 1.4, 1.4, [rgb('#e8c8ff')], base=0.98)
    a.glow(32, 35, 14, '#b070e0', strength=0.26, falloff=2.2)
    for dy in (-6, 0, 6):
        a.line([(40, 30 + dy), (44, 30 + dy)], 1.1, GOLD[6])


def em_wsoul(a):
    shaft = [(20, 58), (32, 40), (44, 22)]
    a.line(shaft, 4.2, WOOD[2])
    a.line(shaft, 2.8, WOOD[6])
    a.line([(20.6, 56), (43.4, 22.6)], 1.2, WOOD[9])
    curve = [(48, 20), (42, 10), (30, 6), (19, 10), (14, 16)]
    a.polyline(curve, 7.4, [FEL[0]], base=0.50, taper=True, light=(-0.7, -0.9))
    a.polyline(curve, 5.2, FEL, base=0.60, taper=True, light=(-0.7, -0.9))
    a.polyline([(46, 17), (40, 9), (30, 5.4), (20, 9)], 1.6, FEL[11], base=0.96, taper=False)
    a.ellipse((35, 34), 6.0, 5.2, [rgb('#16240f')], base=0.86)
    a.ellipse((33.0, 33), 1.6, 2.2, FEL, base=0.92)
    a.ellipse((36.8, 33), 1.6, 2.2, FEL, base=0.92)
    a.line([(32.6, 37), (37.4, 37)], 1.2, FEL[8])
    a.glow(35, 34, 14, '#7cf03a', strength=0.28, falloff=2.2)
    a.ellipse((19, 58), 3.0, 2.6, GOLD_D, base=0.56)


def em_wlight(a):
    a.limb((14, 54), (28, 34), 3.0, 2.6, WOOD[3], light=(-0.6, -0.4), base=0.48)
    a.poly([(26, 20), (52, 20), (52, 36), (26, 36)], STEEL, base=0.54, light=(-0.8, -0.9),
           bulge=0.18, center=(39, 28))
    a.poly([(26, 20), (52, 20), (52, 24), (26, 24)], GOLD, base=0.60, light=(-0.8, -0.9))
    a.poly([(26, 32), (52, 32), (52, 36), (26, 36)], GOLD, base=0.54, light=(-0.8, -0.9))
    for i, dx in enumerate((30.5, 39, 47.5)):
        a.ellipse((dx, 28), 2.6, 2.6, HOLY, base=0.82)
        a.ellipse((dx, 28), 1.2, 1.2, WHITE, base=0.98)
        a.glow(dx, 28, 7, '#ffe9a8', strength=0.24, falloff=2.0)
    a.poly([(20, 22), (26, 26), (26, 32), (18, 34)], STEEL_D, base=0.44)
    a.glow(39, 28, 20, '#ffe9a8', strength=0.26, falloff=2.3)


def em_might(a):
    a.poly([(18, 24), (30, 20), (44, 24), (46, 46), (30, 50), (16, 46)], STEEL, base=0.50,
           light=(-0.8, -0.85), bulge=0.18, center=(31, 34))
    a.poly([(18, 24), (30, 20), (30, 30), (17, 33)], STEEL_L, base=0.58, light=(-0.8, -0.9))
    for i in range(4):
        a.poly([(19.6 + i * 6.4, 30), (23.6 + i * 6.4, 30), (24.2 + i * 6.4, 43),
                (20.4 + i * 6.4, 43)], STEEL_L, base=0.54, light=(-0.7, -0.85))
        a.line([(21.6 + i * 6.4, 31), (22.4 + i * 6.4, 42)], 1.1, STEEL_D[1])
    a.poly([(17, 20), (46, 20), (46, 25), (17, 25)], BLOOD, base=0.52, light=(-0.7, -0.9))
    for i in range(3):
        a.ellipse((22 + i * 8, 22.6), 1.5, 1.2, [rgb('#f0d0c0')], base=0.86)
    a.poly([(16, 40), (18, 40), (18, 48), (16, 48)], STEEL_D, base=0.48)
    a.glow(31, 30, 18, '#e04a3a', strength=0.20, falloff=2.3)


def em_haste(a):
    for i, off in enumerate((-9, 0, 9)):
        chevron(a, 30 + off, 32, 8.0, 9.0, 4.0, GOLD if i == 1 else GOLD_D)
        chevron(a, 30 + off, 32, 8.0, 9.0, 1.6, HOLY[9])
    for dy in (-11, 0, 11):
        a.line([(8, 32 + dy), (18, 32 + dy)], 1.6, GOLD[8])
    a.glow(32, 32, 20, '#ffd76b', strength=0.22, falloff=2.3)


def em_area(a):
    for r in (7, 13, 20):
        arc(a, 32, 32, r, r, 0, math.pi * 2, 1.8, ARCANE, base=0.70, steps=20)
    for i in range(4):
        ang = math.radians(45 + i * 90)
        a.poly([(32 + math.cos(ang) * 15, 32 + math.sin(ang) * 15),
                (32 + math.cos(ang + 0.22) * 11, 32 + math.sin(ang + 0.22) * 11),
                (32 + math.cos(ang - 0.22) * 11, 32 + math.sin(ang - 0.22) * 11)], ARCANE,
               base=0.80)
    a.ellipse((32, 32), 4.4, 4.2, ARCANE, base=0.72)
    a.ellipse((32, 32), 2.0, 1.8, WHITE, base=0.96)
    a.glow(32, 32, 22, '#a888f0', strength=0.24, falloff=2.3)


def em_velocity(a):
    a.poly([(24, 20), (38, 18), (40, 40), (44, 46), (46, 52), (22, 52), (20, 40)], FROST,
           base=0.50, light=(-0.8, -0.85), bulge=0.16, center=(32, 34))
    a.poly([(24, 20), (38, 18), (38, 26), (24, 27)], FROST, base=0.64, light=(-0.8, -0.9))
    a.poly([(22, 46), (46, 46), (46, 52), (22, 52)], [rgb('#3f5f7f')], base=0.62)
    for i in range(3):
        a.poly([(20 - i * 1.4, 24 + i * 8), (6 - i * 1.4, 20 + i * 8),
                (8 - i * 1.4, 27 + i * 8), (20 - i * 1.4, 29 + i * 8)], HOLY, base=0.68,
               light=(-0.7, -0.9))
    a.glow(24, 34, 20, '#8fe4ff', strength=0.26, falloff=2.3)


def em_magnet(a):
    a.poly([(20, 44), (20, 24), (30, 18), (44, 22), (44, 44), (34, 44), (34, 28),
            (30, 28), (30, 44)], VOID, base=0.50, light=(-0.8, -0.85))
    a.poly([(20, 44), (30, 44), (30, 52), (20, 52)], STEEL_L, base=0.58, light=(-0.7, -0.9))
    a.poly([(34, 44), (44, 44), (44, 52), (34, 52)], STEEL, base=0.52, light=(-0.7, -0.9))
    for r in (12, 17):
        arc(a, 32, 34, r, r * 0.8, math.radians(200), math.radians(340), 1.6, HOLY, base=0.70)
    a.ellipse((32, 20), 2.4, 2.2, HOLY, base=0.86)
    a.glow(32, 30, 20, '#c070e8', strength=0.22, falloff=2.3)


def em_armor(a):
    a.poly([(32, 12), (50, 18), (49, 36), (32, 52), (15, 36), (14, 18)], STEEL, base=0.48,
           light=(-0.8, -0.85), bulge=0.18, center=(32, 32))
    a.poly([(32, 17), (45, 21), (44, 35), (32, 47), (20, 35), (19, 21)], STEEL_L, base=0.56,
           light=(-0.8, -0.85), bulge=0.16, center=(32, 32))
    a.line([(32, 19), (32, 45)], 1.4, STEEL_D[1])
    for dy in (23, 30, 37):
        a.ellipse((24, dy), 1.3, 1.1, GOLD, base=0.72)
        a.ellipse((40, dy), 1.3, 1.1, GOLD, base=0.72)
    a.ellipse((32, 32), 3.6, 3.4, GOLD, base=0.60)
    a.glow(32, 32, 18, '#c8d4e4', strength=0.18, falloff=2.3)


def em_vitality(a):
    a.poly([(32, 50), (14, 34), (16, 22), (26, 18), (32, 26), (38, 18), (48, 22), (50, 34)],
           BLOOD, base=0.52, light=(-0.8, -0.85), bulge=0.20, center=(32, 32))
    a.poly([(32, 45), (19, 33), (21, 24), (27, 22), (32, 30)], BLOOD, base=0.80,
           light=(-0.8, -0.9))
    a.poly([(29, 32), (35, 32), (35, 27), (38, 27), (38, 32), (43, 32), (43, 35), (38, 35),
            (38, 41), (35, 41), (35, 35), (29, 35)], HOLY, base=0.84)
    a.glow(32, 34, 22, '#e04a3a', strength=0.24, falloff=2.3)


def em_wisdom(a):
    for r, ramp in ((20, GOLD), (15, GOLD_D)):
        arc(a, 32, 32, r, r * 0.9, 0, math.pi * 2, 2.0, ramp, base=0.70, steps=20)
    a.poly([(12, 32), (32, 20), (52, 32), (32, 44)], HOLY, base=0.46, light=(-0.8, -0.85),
           bulge=0.16, center=(32, 32))
    a.poly([(18, 32), (32, 24), (46, 32), (32, 40)], [rgb('#2a2038')], base=0.72)
    a.ellipse((32, 32), 5.4, 5.4, HOLY, base=0.80)
    a.ellipse((32, 32), 2.8, 2.8, ARCANE, base=0.72)
    a.ellipse((32, 32), 1.2, 1.2, [rgb('#12101c')], base=0.95)
    a.ellipse((30, 30), 0.9, 0.9, WHITE, base=0.98)
    a.glow(32, 32, 22, '#ffd76b', strength=0.24, falloff=2.3)


def em_regen(a):
    a.poly([(28, 20), (36, 20), (36, 32), (48, 32), (48, 40), (36, 40), (36, 52), (28, 52),
            (28, 40), (16, 40), (16, 32), (28, 32)], NATURE, base=0.56, light=(-0.75, -0.85),
           bulge=0.12, center=(32, 36))
    a.poly([(28, 25), (34, 25), (34, 35), (44, 35), (44, 38), (34, 38), (34, 48), (28, 48),
            (28, 38), (18, 38), (18, 35), (28, 35)], NATURE, base=0.78, light=(-0.7, -0.9))
    for i in range(4):
        ang = math.radians(-40 - i * 22)
        a.polyline([(32, 30), (32 + math.cos(ang) * 12, 30 + math.sin(ang) * 12)], 2.0,
                   NATURE, base=0.66, taper=True)
    for dx, dy in ((-13, -10), (12, -12), (14, 12), (-12, 13)):
        a.ellipse((32 + dx, 32 + dy), 1.6, 1.4, [rgb('#e8ffd0')], base=0.92)
    a.glow(32, 34, 22, '#8ff05a', strength=0.26, falloff=2.3)


def em_skull(a):
    a.ellipse((32, 30), 14, 13, [rgb('#d8d0c0')], base=0.66, light=(-0.7, -0.9))
    a.ellipse((32, 38), 8.4, 6.4, [rgb('#c8c0b0')], base=0.60)
    for dx in (-5.6, 5.6):
        a.ellipse((32 + dx, 28), 3.4, 4.0, [rgb('#1a1420')], base=0.92)
    a.poly([(32, 33), (30, 38), (34, 38)], [rgb('#1a1420')], base=0.90)
    for dx in (-5.6, -1.9, 1.9, 5.6):
        a.line([(32 + dx, 40), (32 + dx, 46)], 1.1, [rgb('#2a2430')][0])
    a.glow(32, 32, 20, '#8ff05a', strength=0.20, falloff=2.4)


BUILDERS = {
    'glaive': (em_glaive, 'fel'),
    'fireball': (em_fireball, 'fire'),
    'whirlwind': (em_whirlwind, 'phys'),
    'holynova': (em_holynova, 'holy'),
    'chain': (em_chain, 'frost'),
    'shadow': (em_shadow, 'shadow'),
    'conse': (em_conse, 'holy'),
    'wglaive': (em_wglaive, 'fel'),
    'wchaos': (em_wchaos, 'shadow'),
    'wflame': (em_wflame, 'arcane'),
    'wmoon': (em_wmoon, 'frost'),
    'wvoid': (em_wvoid, 'shadow'),
    'wsoul': (em_wsoul, 'fel'),
    'wlight': (em_wlight, 'holy'),
    'might': (em_might, 'blood'),
    'haste': (em_haste, 'gold'),
    'area': (em_area, 'arcane'),
    'velocity': (em_velocity, 'frost'),
    'magnet': (em_magnet, 'void'),
    'armor': (em_armor, 'phys'),
    'vitality': (em_vitality, 'blood'),
    'wisdom': (em_wisdom, 'gold'),
    'regen': (em_regen, 'nature'),
}

CATS = {
    'ability': ['glaive', 'fireball', 'whirlwind', 'holynova', 'chain', 'shadow', 'conse'],
    'weapon': ['wglaive', 'wchaos', 'wflame', 'wmoon', 'wvoid', 'wsoul', 'wlight'],
    'passive': ['might', 'haste', 'area', 'velocity', 'magnet', 'armor', 'vitality',
                'wisdom', 'regen'],
    'evolution': ['evo_glaive', 'evo_fireball', 'evo_whirlwind', 'evo_holynova', 'evo_chain',
                  'evo_shadow', 'evo_conse'],
}

EVO_BASE = {
    'evo_glaive': 'glaive', 'evo_fireball': 'fireball', 'evo_whirlwind': 'whirlwind',
    'evo_holynova': 'holynova', 'evo_chain': 'chain', 'evo_shadow': 'shadow',
    'evo_conse': 'conse',
}


def build(key, cat, native=SIZE, ss=8, colors=48):
    a = Art(native, native, ss=ss)
    k = native / float(SIZE)
    inner = Art(native, native, ss=ss)
    inner_size = SIZE

    class S(object):
        def __init__(self, art, kk):
            self._a = art
            self.k = kk

        def __getattr__(self, name):
            return getattr(self._a, name)

        def _pt(self, p):
            return (p[0] * self.k, p[1] * self.k)

        def _pts(self, pts):
            return [(p[0] * self.k, p[1] * self.k) for p in pts]

        def ellipse(self, center, rx, ry, ramp, **kw):
            return self._a.ellipse(self._pt(center), rx * self.k, ry * self.k, ramp, **kw)

        def poly(self, points, ramp, base=0.5, light=(-0.7, -0.7), bulge=0.0, center=None):
            c = self._pt(center) if center is not None else None
            return self._a.poly(self._pts(points), ramp, base=base, light=light,
                                bulge=bulge * self.k, center=c)

        def limb(self, p0, p1, r0, r1, ramp, **kw):
            return self._a.limb(self._pt(p0), self._pt(p1), r0 * self.k, r1 * self.k, ramp, **kw)

        def line(self, pts, width, col, feather=0.0):
            return self._a.line(self._pts(pts), width * self.k, col, feather=feather * self.k)

        def polyline(self, pts, r, ramp, **kw):
            return self._a.polyline(self._pts(pts), r * self.k, ramp, **kw)

        def glow(self, cx, cy, r, col, strength=0.45, falloff=2.0, mask=None):
            return self._a.glow(cx * self.k, cy * self.k, r * self.k, col, strength=strength,
                                falloff=falloff, mask=mask)

    s = S(inner, k)
    base_key = EVO_BASE.get(key, key)
    emblem, school = BUILDERS[base_key]
    plate(s, school, cat)
    if key in EVO_BASE:
        for r in (22, 19):
            arc(s, 32, 32, r, r * 0.94, 0, math.pi * 2, 1.4, GOLD, base=0.62, steps=24)
        for i in range(6):
            ang = math.radians(i * 60 + 15)
            s.ellipse((32 + math.cos(ang) * 20, 32 + math.sin(ang) * 19), 1.5, 1.3,
                      [rgb('#fff4c8')], base=0.9)
        s.glow(32, 32, 26, '#ffd76b', strength=0.24, falloff=2.6)
    emblem(s)

    a.blend(inner.a, inner.rgb)
    a.rim('#f0f4ff', dx=-1 * k, dy=0, mix=0.24)
    a.rim('#0c0a14', dx=1 * k, dy=0, mix=0.36)
    a.outline(OUTLINE, thickness=max(1, int(round(k))))
    small = a.downsample(native, native).despeckle(1)
    small.outline(OUTLINE, thickness=1)
    return small.quantize(colors=colors)


CAT_DIR = {
    'ability': 'abilities', 'weapon': 'weapons', 'passive': 'passives',
    'evolution': 'evolutions',
}


def main(out_root='../../assets/icons'):
    made = []
    for cat, keys in CATS.items():
        folder = os.path.join(out_root, CAT_DIR[cat])
        if not os.path.isdir(folder):
            os.makedirs(folder)
        for key in keys:
            art = build(key, cat)
            path = os.path.join(folder, key + '.png')
            art.save(path)
            made.append((key, cat, path, art.colors_used()))
    return made


if __name__ == '__main__':
    for key, cat, path, colors in main():
        print('%-14s %-9s %s  %d colors' % (key, cat, path, colors))
