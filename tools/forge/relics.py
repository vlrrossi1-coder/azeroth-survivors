"""Forged relic icons at 64 px, one per relic.

Same plate as the ability icons, but with a gold-violet frame so a relic reads
as treasure and not as a spell. Every emblem is built from primitives here; no
third party artwork.
"""

import math
import os

from artkit import Art, hue_ramp, rgb
from icons import (ARCANE, BLOOD, BRONZE, FEL, FIRE, FROST, GOLD, GOLD_D, HOLY,
                   NATURE, OUTLINE, PHYS, SHADOW, STEEL_D, STEEL_L, VOID, WHITE, arc,
                   bolt, orb, plate, star_rays)
from shapes import spike

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
OUT = os.path.join(ROOT, 'assets', 'icons', 'relics')
SIZE = 64

IRON = hue_ramp('#7d879b', steps=9, light=(0.36, 1.20))
IRON_D = hue_ramp('#3a4252', steps=6, light=(0.32, 1.0))
BONE = hue_ramp('#e2dccc', steps=8, light=(0.50, 1.16))
BONE_D = hue_ramp('#8d8878', steps=6, light=(0.34, 1.0))
LEATHER = hue_ramp('#7a5230', steps=8, light=(0.34, 1.10))
PALE = hue_ramp('#cfe4ff', steps=8, light=(0.46, 1.20))
TEAL = hue_ramp('#5fe0c0', steps=9, light=(0.44, 1.20))


def emblem_eye(s):
    s.poly([(14, 32), (24, 22), (40, 22), (50, 32), (40, 42), (24, 42)], PALE, base=0.44,
           bulge=0.18, center=(32, 32), light=(-0.7, -0.9))
    for r in (0.42, 0.30):
        arc(s, 32, 32, 17 * r + 6, 9 * r + 3, math.pi * 0.05, math.pi * 0.95, 1.1, IRON_D,
            steps=10)
    s.ellipse((32, 32), 6.4, 6.4, FEL, base=0.70, light=(-0.7, -0.9))
    s.poly([(30, 26), (34, 26), (33, 38), (31, 38)], [rgb('#0d1a06')], base=0.9)
    s.glow(32, 32, 16, '#7cf03a', strength=0.34, falloff=2.2)


def emblem_vein(s):
    bolt(s, [(22, 46), (28, 36), (25, 30), (33, 22), (31, 16)], 2.6, TEAL, hot='#e8fffa')
    bolt(s, [(28, 36), (38, 33), (42, 26)], 1.8, TEAL, hot='#e8fffa')
    bolt(s, [(25, 30), (18, 26)], 1.6, TEAL)
    s.glow(31, 30, 20, '#5fe0c0', strength=0.28, falloff=2.4)


def emblem_shard(s):
    s.poly([(32, 12), (41, 30), (36, 48), (28, 48), (23, 30)], FROST, base=0.50,
           bulge=0.22, center=(32, 30), light=(-0.8, -0.9))
    s.poly([(32, 12), (35, 30), (31, 46)], [rgb('#ffffff')], base=0.86)
    s.poly([(23, 30), (28, 48), (32, 44)], STEEL_D, base=0.34)
    s.glow(32, 28, 22, '#8fe4ff', strength=0.30, falloff=2.3)


def emblem_coin(s):
    s.ellipse((32, 32), 16, 16, GOLD, base=0.54, light=(-0.7, -0.9))
    s.ellipse((32, 32), 12.4, 12.4, GOLD_D, base=0.30)
    for i in range(8):
        ang = i * math.pi / 4 + 0.2
        s.ellipse((32 + math.cos(ang) * 14.4, 32 + math.sin(ang) * 14.4), 1.4, 1.4,
                  [rgb('#fff0b8')], base=0.85)
    s.ellipse((32, 31), 8.6, 8.0, BONE, base=0.62, light=(-0.75, -0.9))
    s.ellipse((28.6, 29), 2.6, 2.8, [rgb('#141018')], base=0.95)
    s.ellipse((35.4, 29), 2.6, 2.8, [rgb('#141018')], base=0.95)
    s.poly([(31, 33), (33, 33), (33, 35), (31, 35)], [rgb('#141018')], base=0.95)
    s.poly([(28, 37), (36, 37), (35, 40), (29, 40)], BONE_D, base=0.44)
    for i in range(3):
        s.line([(29.5 + i * 2.5, 37), (29.5 + i * 2.5, 39.6)], 0.9, rgb('#141018'))
    s.glow(32, 32, 20, '#ffd76b', strength=0.26, falloff=2.4)

def emblem_mirror(s):
    s.ellipse((32, 28), 13, 16, GOLD, base=0.46, light=(-0.7, -0.9))
    s.ellipse((32, 28), 10, 13, STEEL_L, base=0.60, light=(-0.8, -0.9))
    s.ellipse((32, 28), 6.4, 8.6, [rgb('#eaf6ff')], base=0.74)
    s.poly([(28, 18), (33, 20), (29, 38), (25, 33)], [rgb('#ffffff')], base=0.86)
    s.poly([(35, 20), (38, 24), (36, 34), (34, 32)], STEEL_D, base=0.38)
    s.poly([(28, 44), (36, 44), (34, 54), (30, 54)], GOLD_D, base=0.48,
           light=(-0.7, -0.9))
    s.poly([(27, 54), (37, 54), (34, 58), (30, 58)], GOLD, base=0.50)
    s.glow(32, 26, 22, '#cfe4ff', strength=0.24, falloff=2.6)

def emblem_feather(s):
    s.poly([(44, 14), (30, 30), (24, 44), (26, 48), (34, 40), (42, 24)], PALE, base=0.48,
           bulge=0.20, center=(34, 30), light=(-0.8, -0.9))
    s.line([(26, 46), (43, 16)], 1.4, IRON_D)
    for i in range(5):
        t = 0.16 + i * 0.16
        x0 = 26 + (43 - 26) * t
        y0 = 46 + (16 - 46) * t
        s.line([(x0, y0), (x0 + 5 - i, y0 - 3 - i)], 1.0, rgb('#9fb4cc'))
    s.glow(34, 30, 20, '#dff0ff', strength=0.22, falloff=2.4)


def emblem_goblet(s):
    s.poly([(22, 14), (42, 14), (38, 32), (32, 36), (26, 32)], STEEL_L, base=0.46,
           bulge=0.16, center=(32, 22), light=(-0.8, -0.9))
    s.ellipse((32, 20), 8.4, 5.4, NATURE, base=0.62, light=(-0.7, -0.9))
    s.ellipse((32, 20), 4.6, 2.8, [rgb('#d8ff9a')], base=0.86)
    s.poly([(30, 36), (34, 36), (33, 48), (31, 48)], IRON, base=0.44)
    s.poly([(24, 50), (40, 50), (37, 54), (27, 54)], GOLD_D, base=0.46, light=(-0.7, -0.9))
    s.glow(32, 22, 18, '#8ff05a', strength=0.28, falloff=2.4)


def emblem_vial(s):
    s.poly([(27, 12), (37, 12), (37, 20), (41, 28), (41, 46), (37, 52), (27, 52), (23, 46),
            (23, 28), (27, 20)], STEEL_L, base=0.36, bulge=0.12, center=(32, 34),
           light=(-0.8, -0.9))
    s.ellipse((32, 38), 8.4, 9.0, VOID, base=0.60, light=(-0.7, -0.9))
    s.ellipse((32, 38), 4.4, 4.6, [rgb('#f0d8ff')], base=0.80)
    s.poly([(26, 8), (38, 8), (37, 14), (27, 14)], LEATHER, base=0.50, light=(-0.7, -0.9))
    s.glow(32, 38, 20, '#c070e8', strength=0.30, falloff=2.3)


def emblem_skull(s):
    s.ellipse((32, 28), 13, 13, BONE, base=0.56, light=(-0.7, -0.9))
    s.poly([(24, 36), (40, 36), (37, 46), (27, 46)], BONE_D, base=0.44, light=(-0.7, -0.9))
    s.ellipse((26.6, 27), 3.4, 3.8, [rgb('#101820')], base=0.9)
    s.ellipse((37.4, 27), 3.4, 3.8, [rgb('#101820')], base=0.9)
    s.ellipse((26.6, 27), 1.5, 1.6, FROST, base=0.92)
    s.ellipse((37.4, 27), 1.5, 1.6, FROST, base=0.92)
    for i in range(3):
        s.line([(28 + i * 4, 38), (28 + i * 4, 45)], 1.2, rgb('#2a3040'))
    for ang in (-0.6, 0.6):
        spike(s, (32 + math.sin(ang) * 12, 18), (32 + math.sin(ang) * 20, 10), 4.2, FROST)
    s.glow(32, 30, 22, '#8fe4ff', strength=0.26, falloff=2.4)


def emblem_bell(s):
    s.poly([(32, 10), (40, 16), (43, 30), (46, 40), (18, 40), (21, 30), (24, 16)], GOLD,
           base=0.50, bulge=0.20, center=(32, 28), light=(-0.85, -0.9))
    s.poly([(26, 16), (30, 12), (31, 26), (28, 38), (23, 38), (24, 28)], [rgb('#ffeeb0')],
           base=0.70)
    s.poly([(16, 40), (48, 40), (46, 45), (18, 45)], GOLD_D, base=0.46,
           light=(-0.7, -0.9))
    s.poly([(18, 34), (46, 34), (46, 40), (18, 40)], GOLD, base=0.34)
    s.ellipse((32, 50), 4.6, 4.0, GOLD_D, base=0.52, light=(-0.7, -0.9))
    s.poly([(30, 6), (34, 6), (34, 11), (30, 11)], IRON, base=0.46)
    s.glow(32, 30, 24, '#ffd76b', strength=0.30, falloff=2.3)

def emblem_heart(s):
    s.ellipse((25, 26), 9, 9, BLOOD, base=0.54, light=(-0.7, -0.9))
    s.ellipse((39, 26), 9, 9, BLOOD, base=0.54, light=(-0.7, -0.9))
    s.poly([(17, 28), (47, 28), (32, 50)], BLOOD, base=0.50, light=(-0.7, -0.9))
    s.ellipse((27, 24), 4.4, 3.4, FIRE, base=0.72)
    for i in range(3):
        spike(s, (32 + (i - 1) * 7, 20), (32 + (i - 1) * 9, 8 + abs(i - 1) * 3), 4.0, FIRE)
    s.glow(32, 30, 22, '#ff8a3c', strength=0.30, falloff=2.4)


def emblem_hoof(s):
    s.poly([(20, 44), (26, 26), (38, 26), (44, 44)], LEATHER, base=0.44, bulge=0.16,
           center=(32, 34), light=(-0.8, -0.9))
    s.poly([(24, 44), (40, 44), (38, 52), (26, 52)], IRON_D, base=0.40, light=(-0.7, -0.9))
    bolt(s, [(44, 40), (50, 30), (46, 24)], 2.0, FIRE, hot='#fff0b8')
    bolt(s, [(20, 40), (14, 32), (18, 26)], 1.8, FIRE, hot='#fff0b8')
    s.glow(32, 40, 22, '#ff8a3c', strength=0.26, falloff=2.4)


def emblem_blade(s):
    s.poly([(44, 12), (50, 18), (34, 44), (28, 42), (30, 34)], STEEL_L, base=0.52,
           bulge=0.18, center=(38, 28), light=(-0.8, -0.9))
    s.line([(31, 35), (45, 14)], 1.3, rgb('#ffffff'))
    s.poly([(24, 44), (34, 40), (36, 44), (26, 49)], GOLD_D, base=0.46, light=(-0.7, -0.9))
    s.poly([(22, 46), (26, 42), (20, 54), (17, 53)], LEATHER, base=0.44, light=(-0.7, -0.9))
    s.glow(38, 26, 20, '#cfe4ff', strength=0.24, falloff=2.4)


def emblem_stars(s):
    for (px, py, r) in ((32, 30, 9), (20, 40, 5), (44, 42, 4.4), (42, 20, 3.6), (22, 20, 3.2)):
        s.ellipse((px, py), r, r, ARCANE, base=0.62, light=(-0.7, -0.9))
        s.ellipse((px, py), r * 0.45, r * 0.45, [rgb('#ffffff')], base=0.92)
        star_rays(s, px, py, 4, r * 1.1, r * 2.0, 1.1, rgb('#e8dcff'), phase=0.4)
    s.glow(32, 32, 24, '#a888f0', strength=0.30, falloff=2.4)


def emblem_brazier(s):
    s.poly([(18, 36), (46, 36), (42, 50), (22, 50)], IRON, base=0.44, bulge=0.14,
           center=(32, 42), light=(-0.8, -0.9))
    s.poly([(22, 50), (42, 50), (38, 55), (26, 55)], IRON_D, base=0.38)
    for ang, h in ((-0.5, 12), (0, 18), (0.5, 12)):
        spike(s, (32 + math.sin(ang) * 8, 36), (32 + math.sin(ang) * 12, 36 - h), 6.0, FIRE)
    s.ellipse((32, 32), 6.0, 5.0, [rgb('#fff2c0')], base=0.82)
    s.glow(32, 32, 22, '#ff8a3c', strength=0.34, falloff=2.2)


def emblem_needle(s):
    s.poly([(46, 14), (50, 18), (26, 46), (22, 42)], STEEL_L, base=0.54, bulge=0.12,
           center=(36, 30), light=(-0.8, -0.9))
    s.ellipse((22, 46), 4.0, 4.0, IRON_D, base=0.40)
    s.line([(44, 16), (46, 18)], 1.4, rgb('#ffffff'))
    bolt(s, [(26, 42), (18, 34)], 1.2, SHADOW, hot='#efe0ff')
    bolt(s, [(30, 38), (40, 34)], 1.0, SHADOW)
    s.glow(24, 42, 18, '#b070e0', strength=0.26, falloff=2.4)


def emblem_seed(s):
    s.ellipse((32, 42), 9, 8, NATURE, base=0.48, light=(-0.7, -0.9))
    s.ellipse((32, 42), 4.6, 4.0, [rgb('#e8ffd0')], base=0.74)
    s.line([(32, 34), (32, 18)], 2.0, NATURE)
    s.poly([(32, 24), (42, 18), (38, 26), (32, 30)], NATURE, base=0.56,
           light=(-0.8, -0.9), bulge=0.16, center=(36, 24))
    s.poly([(32, 20), (22, 14), (26, 24), (32, 26)], NATURE, base=0.50,
           light=(0.8, -0.9), bulge=0.16, center=(28, 20))
    s.glow(32, 34, 22, '#8ff05a', strength=0.28, falloff=2.3)


def emblem_chains(s):
    arc(s, 25, 24, 10, 13, 0, math.pi * 2, 4.2, IRON, steps=16, base=0.48)
    arc(s, 25, 24, 10, 13, 0, math.pi * 2, 1.6, STEEL_L, steps=16, base=0.72)
    arc(s, 39, 38, 10, 13, 0, math.pi * 2, 4.2, IRON_D, steps=16, base=0.42)
    arc(s, 39, 38, 10, 13, 0, math.pi * 2, 1.6, IRON, steps=16, base=0.66)
    s.poly([(28, 30), (36, 34), (34, 36), (26, 32)], IRON, base=0.46, light=(-0.7, -0.9))
    s.glow(32, 30, 20, '#c8d4e4', strength=0.22, falloff=2.6)

def emblem_fang(s):
    s.poly([(24, 12), (40, 12), (44, 22), (36, 34), (32, 52), (28, 34), (20, 22)], BONE,
           base=0.56, bulge=0.22, center=(32, 26), light=(-0.85, -0.9))
    s.poly([(26, 12), (31, 13), (30, 34), (28, 44)], [rgb('#ffffff')], base=0.86)
    s.poly([(36, 14), (40, 17), (36, 30), (34, 34)], BONE_D, base=0.40)
    s.ellipse((32, 54), 2.6, 2.2, BONE_D, base=0.44)
    s.poly([(20, 14), (28, 10), (26, 18), (20, 20)], BONE_D, base=0.40)
    s.ellipse((24, 46), 3.4, 4.0, BLOOD, base=0.60, light=(-0.7, -0.9))
    s.poly([(22, 50), (26, 50), (24, 55)], BLOOD, base=0.52)
    s.glow(32, 28, 22, '#e8e0d0', strength=0.20, falloff=2.6)

def emblem_crown(s):
    s.poly([(16, 46), (48, 46), (45, 30), (37, 38), (32, 22), (27, 38), (19, 30)], GOLD,
           base=0.52, bulge=0.18, center=(32, 36), light=(-0.85, -0.9))
    s.poly([(16, 40), (48, 40), (48, 46), (16, 46)], GOLD_D, base=0.36)
    s.line([(18, 46), (46, 46)], 1.6, rgb('#fff0c0'))
    for (px, py) in ((19, 30), (32, 22), (45, 30)):
        spike(s, (px, py + 5), (px, py - 4), 4.4, GOLD, base_t=0.72)
        s.ellipse((px, py + 5), 2.2, 2.2, [rgb('#fff6d0')], base=0.9)
    for (px, col) in ((24, '#ff5c7a'), (32, '#7cf03a'), (40, '#8fe4ff')):
        s.ellipse((px, 43), 2.4, 2.4, [rgb(col)], base=0.92)
    s.glow(32, 34, 24, '#ffd76b', strength=0.32, falloff=2.3)

def emblem_flask(s):
    """Pozzo del vuoto: a fiala con un vortice dentro."""
    s.poly([(25, 14), (39, 14), (39, 22), (44, 34), (44, 48), (38, 54), (26, 54), (20, 48),
            (20, 34), (25, 22)], STEEL_L, base=0.34, bulge=0.14, center=(32, 34),
           light=(-0.8, -0.9))
    s.ellipse((32, 40), 9.0, 8.0, VOID, base=0.58)
    for i in range(3):
        arc(s, 32, 40, 7.0 - i * 1.6, 6.0 - i * 1.4, 0.4 + i, 0.4 + i + math.pi * 1.3, 1.2,
            [rgb('#f0d8ff')], steps=10)
    s.poly([(24, 10), (40, 10), (39, 16), (25, 16)], LEATHER, base=0.48)
    s.glow(32, 40, 20, '#c070e8', strength=0.28, falloff=2.3)


BUILDERS = {
    'r_occhio': (emblem_eye, 'fel'),
    'r_vena': (emblem_vein, 'nature'),
    'r_scheggia': (emblem_shard, 'frost'),
    'r_moneta': (emblem_coin, 'gold'),
    'r_specchio': (emblem_mirror, 'arcane'),
    'r_piuma': (emblem_feather, 'frost'),
    'r_calice': (emblem_goblet, 'nature'),
    'r_teschio': (emblem_skull, 'frost'),
    'r_campana': (emblem_bell, 'gold'),
    'r_cuore': (emblem_heart, 'fire'),
    'r_scia': (emblem_hoof, 'fire'),
    'r_lama': (emblem_blade, 'phys'),
    'r_polvere': (emblem_stars, 'arcane'),
    'r_braciere': (emblem_brazier, 'fire'),
    'r_ago': (emblem_needle, 'shadow'),
    'r_seme': (emblem_seed, 'nature'),
    'r_catene': (emblem_chains, 'phys'),
    'r_zanna': (emblem_fang, 'blood'),
    'r_corona': (emblem_crown, 'holy'),
    'r_pozzo': (emblem_flask, 'void'),
}


class Scaled(object):
    """Wraps an Art so emblems can be written at the 64 px design scale."""

    def __init__(self, art, k):
        self._a = art
        self.k = k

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


def build(key, native=SIZE, ss=8, colors=48):
    a = Art(native, native, ss=ss)
    k = native / float(SIZE)
    inner = Art(native, native, ss=ss)
    s = Scaled(inner, k)
    emblem, school = BUILDERS[key]
    plate(s, school, 'relic')
    emblem(s)
    a.blend(inner.a, inner.rgb)
    a.rim('#f4ecff', dx=-1 * k, dy=0, mix=0.24)
    a.rim('#0c0a14', dx=1 * k, dy=0, mix=0.36)
    a.outline(OUTLINE, thickness=max(1, int(round(k))))
    small = a.downsample(native, native).despeckle(1)
    small.outline(OUTLINE, thickness=1)
    return small.quantize(colors=colors)


if __name__ == '__main__':
    if not os.path.isdir(OUT):
        os.makedirs(OUT)
    for key in BUILDERS:
        art = build(key)
        path = os.path.join(OUT, key + '.png')
        art.save(path)
        print(path, art.image().size, art.colors_used())
