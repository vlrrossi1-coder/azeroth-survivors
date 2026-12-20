"""The seven equippable weapons at 128x128 native, plus 56 px icon mips.

Each weapon is built from its own silhouette and materials: fel crescents, a
corrupted greatsword, an arcane staff, a lunar shortblade, a void tome, a soul
scythe and a light hammer.
"""

import math

from artkit import Art, hue_ramp, rgb, shift
from shapes import edge_line, offset_poly, spike

OUTLINE = '#100d16'

STEEL = hue_ramp('#9aa4bc', steps=9, light=(0.44, 1.18))
STEEL_D = hue_ramp('#454c60', steps=6, light=(0.34, 1.0))
GOLD = hue_ramp('#d8b04e', steps=9, light=(0.44, 1.16))
GOLD_D = hue_ramp('#8a6a24', steps=6, light=(0.34, 1.0))
LEATHER = hue_ramp('#5f4229', steps=8, light=(0.38, 1.08))
WOOD = hue_ramp('#7a5230', steps=8, light=(0.38, 1.10))
FEL = hue_ramp('#63e62c', steps=9, hue_up=0.010, hue_down=0.045, light=(0.50, 1.15))
FEL_D = hue_ramp('#2f7d19', steps=6, light=(0.42, 1.05))
CORRUPT = hue_ramp('#6b3a9c', steps=9, hue_up=0.010, hue_down=0.060, light=(0.36, 1.14))
CORRUPT_D = hue_ramp('#33204f', steps=6, light=(0.32, 1.0))
ARCANE = hue_ramp('#8f7cff', steps=9, light=(0.50, 1.18))
ARCANE_HOT = [rgb('#d8d0ff'), rgb('#f0ecff'), rgb('#ffffff')]
VOID = hue_ramp('#4a2f7a', steps=9, light=(0.34, 1.12))
VOID_D = hue_ramp('#221336', steps=6, light=(0.30, 1.0))
BONE = hue_ramp('#cfc0a0', steps=8, light=(0.44, 1.12))
SOUL = hue_ramp('#6ee0c0', steps=8, light=(0.50, 1.16))
HOLY = hue_ramp('#ffe9a8', steps=9, light=(0.50, 1.20))
HOLY_HOT = [rgb('#fff8dd'), rgb('#ffffff'), rgb('#ffffff')]


def grip(a, p0, p1, r=2.4, ramp=None):
    a.limb(p0, p1, r, r * 0.92, ramp or LEATHER, light=(-0.7, -0.4), base=0.40)
    dx = (p1[0] - p0[0])
    dy = (p1[1] - p0[1])
    n = 5
    for i in range(1, n):
        t = i / float(n)
        x = p0[0] + dx * t
        y = p0[1] + dy * t
        a.line([(x - dy * 0.09, y + dx * 0.09), (x + dy * 0.09, y - dx * 0.09)], 0.8, GOLD_D[2])


def blade(a, pts, widths, body, dark, hot='#e8f0ff', light=(-0.7, -0.8), glow=None):
    a.poly(offset_poly(pts, [w * 1.22 for w in widths]), dark, base=0.20, light=light)
    a.poly(offset_poly(pts, widths), body, base=0.52, light=light)
    a.poly(offset_poly(pts, [w * 0.42 for w in widths]), dark, base=0.32, light=light)
    a.line(edge_line(pts, widths, side=-1.0, shrink=0.80), 1.3, rgb(hot))
    if glow:
        tip = pts[-1]
        a.glow(tip[0], tip[1], glow[0], glow[1], strength=glow[2], falloff=2.2)


def wglaive(a):
    cx, cy = 64, 66
    a.glow(cx, cy, 44, '#5ce02a', strength=0.12, falloff=3.0)
    for direction, span in ((1, 1), (-1, -1)):
        pts = [(cx + direction * 2, cy - 2), (cx + direction * 16, cy - 26),
               (cx + direction * 34, cy - 40), (cx + direction * 50, cy - 34)]
        widths = [5.0, 6.4, 4.6, 0.8]
        blade(a, pts, widths, FEL, FEL_D, hot='#d8ff8a', glow=(8, '#7cf03a', 0.26))
        pts2 = [(cx + direction * 2, cy + 2), (cx + direction * 14, cy + 26),
                (cx + direction * 30, cy + 40), (cx + direction * 46, cy + 36)]
        widths2 = [5.0, 6.0, 4.2, 0.7]
        blade(a, pts2, widths2, FEL, FEL_D, hot='#d8ff8a', glow=(8, '#7cf03a', 0.26))
    a.ellipse((cx, cy), 13, 13, GOLD, base=0.46, light=(-0.8, -0.8))
    a.ellipse((cx, cy), 9, 9, STEEL_D, base=0.42, light=(-0.8, -0.8))
    a.ellipse((cx, cy), 5, 5.4, FEL, base=0.78, light=(-0.7, -0.7))
    a.glow(cx, cy, 9, '#d4ff9a', strength=0.5, falloff=1.5)
    grip(a, (cx, cy + 6), (cx, cy + 34), 2.8)


def wchaos(a):
    pts = [(40, 108), (58, 74), (78, 40), (96, 20)]
    widths = [3.0, 5.6, 6.0, 1.2]
    blade(a, pts, widths, CORRUPT, CORRUPT_D, hot='#c8a6ff', glow=(8, '#a06bff', 0.22))
    a.line([(44, 104), (92, 26)], 1.6, rgb('#c9a8ff'))
    for i in range(4):
        t = 0.22 + i * 0.16
        x = 40 + (96 - 40) * t
        y = 108 + (20 - 108) * t
        a.line([(x - 4, y + 1), (x + 3, y - 4)], 0.9, rgb('#e8d8ff'))
    # crossguard and skull pommel
    a.poly([(26, 96), (56, 112), (62, 104), (32, 88)], STEEL, base=0.48, light=(-0.7, -0.8))
    a.poly([(28, 94), (54, 109), (56, 105), (30, 90)], STEEL_D, base=0.40)
    a.ellipse((44, 100), 6, 5.4, BONE, base=0.56, light=(-0.7, -0.8))
    a.ellipse((42, 99), 1.4, 1.4, CORRUPT_D, base=0.24)
    a.ellipse((46, 99), 1.4, 1.4, CORRUPT_D, base=0.24)
    grip(a, (30, 116), (16, 92), 3.0)
    a.ellipse((14, 88), 4.6, 4.0, GOLD, base=0.52, light=(-0.7, -0.8))


def wflame(a):
    a.limb((64, 118), (64, 44), 3.4, 3.0, WOOD, light=(-0.8, -0.4), base=0.42)
    for y in (60, 78, 96):
        a.ellipse((64, y), 4.2, 2.2, GOLD_D, base=0.46, light=(-0.7, -0.8))
    a.poly([(52, 44), (76, 44), (70, 34), (58, 34)], GOLD, base=0.50, light=(-0.7, -0.9))
    a.ellipse((64, 26), 12, 14, ARCANE, base=0.56, light=(-0.7, -0.9))
    a.ellipse((64, 26), 7, 8.6, ARCANE, base=0.72, light=(-0.7, -0.9))
    a.ellipse((61, 22), 3.4, 4.0, ARCANE_HOT, base=0.95)
    a.glow(64, 26, 22, '#9f8cff', strength=0.34, falloff=2.2)
    for ang in (200, 250, 300):
        ax = 64 + math.cos(math.radians(ang)) * 14
        ay = 26 + math.sin(math.radians(ang)) * 15
        spike(a, (ax, ay), (ax + math.cos(math.radians(ang)) * 12,
                            ay + math.sin(math.radians(ang)) * 12), 3.4, ARCANE, base_t=0.58)
    a.ellipse((64, 116), 4.0, 3.0, GOLD, base=0.50)


def wmoon(a):
    pts = [(46, 92), (58, 70), (70, 52), (80, 40)]
    widths = [2.6, 4.4, 4.0, 0.8]
    blade(a, pts, widths, STEEL, STEEL_D, hot='#ffffff', glow=(5, '#cfe6ff', 0.18))
    a.line([(50, 88), (77, 45)], 1.1, rgb('#e8f4ff'))
    cx, cy = 42, 96
    pts_c = []
    for i in range(13):
        t = i / 12.0
        ang = math.radians(-110 + 220 * t)
        pts_c.append((cx + math.cos(ang) * 13, cy + math.sin(ang) * 13))
    a.poly(offset_poly(pts_c, [2.8] * 13), GOLD, base=0.52, light=(-0.7, -0.8))
    a.line(pts_c, 0.9, rgb('#fff2c8'))
    a.ellipse((cx, cy), 4.2, 3.8, STEEL, base=0.58, light=(-0.7, -0.8))
    grip(a, (38, 104), (26, 120), 2.6)
    a.ellipse((24, 122), 3.4, 3.0, GOLD, base=0.50, light=(-0.7, -0.8))


def wvoid(a):
    """A closed grimoire lying at an angle: cover, spine ridge, page block, clasp."""
    cover = [(30, 34), (86, 26), (98, 84), (42, 96)]
    a.poly(cover, VOID, base=0.44, light=(-0.85, -0.8), bulge=0.14, center=(64, 62))
    # pages showing along the lower edge
    a.poly([(34, 90), (90, 80), (96, 92), (42, 100)], BONE, base=0.62, light=(-0.8, -0.9))
    for i in range(4):
        a.line([(36 + i * 1.6, 92 + i * 1.6), (92 - i * 1.2, 82 + i * 1.6)], 0.7, rgb('#a89878'))
    # spine on the left, stitched
    a.poly([(30, 34), (40, 33), (52, 95), (42, 96)], VOID_D, base=0.34, light=(-0.9, -0.7))
    for i in range(4):
        a.line([(33 + i * 2.4, 44 + i * 13), (37 + i * 2.4, 44 + i * 13)], 0.8, GOLD_D[3])
    # corner fittings
    a.poly([(84, 27), (98, 26), (99, 38), (86, 39)], GOLD, base=0.50, light=(-0.7, -0.9))
    a.poly([(44, 92), (56, 90), (57, 98), (45, 99)], GOLD, base=0.46, light=(-0.7, -0.9))
    # glowing sigil on the cover
    a.ellipse((66, 58), 12, 12, VOID_D, base=0.22)
    a.line([(66, 44), (66, 72)], 1.2, rgb('#c9a8ff'))
    a.line([(54, 58), (78, 58)], 1.2, rgb('#c9a8ff'))
    a.ellipse((66, 58), 5.0, 5.4, ARCANE, base=0.86)
    a.glow(66, 58, 16, '#a06bff', strength=0.34, falloff=2.0)
    for ang in (30, 150, 270):
        ax = 66 + math.cos(math.radians(ang)) * 7.4
        ay = 58 + math.sin(math.radians(ang)) * 7.4
        a.ellipse((ax, ay), 1.3, 1.3, ARCANE_HOT, base=0.96)
    # clasp and ribbon
    a.poly([(88, 60), (100, 58), (101, 70), (89, 72)], GOLD, base=0.52, light=(-0.7, -0.9))
    a.ellipse((94, 65), 2.0, 2.0, VOID_D, base=0.30)
    a.poly([(60, 96), (66, 96), (67, 112), (62, 108), (58, 112)], CORRUPT, base=0.46,
           light=(-0.6, -0.9))


def wsoul(a):
    a.limb((32, 124), (88, 22), 3.4, 2.8, WOOD, light=(-0.8, -0.5), base=0.38)
    a.limb((34, 124), (28, 106), 3.4, 2.4, BONE, light=(-0.7, -0.5), base=0.46)
    pts = [(86, 20), (108, 24), (122, 40), (120, 62), (108, 78), (104, 60), (100, 40), (92, 28)]
    widths = [3.0, 7.0, 8.4, 7.4, 5.4, 3.2, 2.4, 1.0]
    a.poly(offset_poly(pts, [w * 1.24 for w in widths]), VOID_D, base=0.22, light=(-0.8, -0.8))
    a.poly(offset_poly(pts, widths), STEEL_D, base=0.46, light=(-0.85, -0.85))
    a.poly(offset_poly(pts, [w * 0.55 for w in widths]), VOID_D, base=0.34, light=(-0.85, -0.85))
    a.line(edge_line(pts, widths, side=1.0, shrink=0.74), 1.8, rgb('#9ef0d8'))
    a.line([(90, 24), (110, 42), (114, 62)], 1.2, rgb('#e8fff8'))
    a.glow(112, 48, 18, '#6ee0c0', strength=0.20, falloff=2.4)
    a.ellipse((62, 62), 7.0, 7.6, SOUL, base=0.74, light=(-0.7, -0.8))
    a.ellipse((60, 60), 2.6, 2.8, [rgb('#e8fff8'), rgb('#ffffff'), rgb('#ffffff')], base=0.96)
    a.glow(62, 62, 15, '#6ee0c0', strength=0.30, falloff=2.2)
    for i in range(4):
        a.ellipse((38 + i * 3.4, 114 - i * 6), 2.0, 1.6, BONE, base=0.52)


def wlight(a):
    a.limb((60, 122), (68, 40), 3.6, 3.2, WOOD, light=(-0.8, -0.5), base=0.42)
    a.poly([(48, 40), (84, 40), (88, 20), (44, 20)], STEEL, base=0.50, light=(-0.85, -0.9),
           bulge=0.16, center=(66, 30))
    a.poly([(50, 38), (82, 38), (84, 26), (48, 26)], STEEL_D, base=0.40)
    a.poly([(44, 20), (88, 20), (86, 12), (46, 12)], GOLD, base=0.52, light=(-0.8, -0.9))
    a.poly([(46, 44), (86, 44), (84, 38), (48, 38)], GOLD, base=0.48, light=(-0.8, -0.9))
    for i in range(3):
        a.ellipse((52 + i * 12, 32), 2.0, 2.0, HOLY, base=0.86)
        a.glow(52 + i * 12, 32, 7, '#ffe9a8', strength=0.24, falloff=2.0)
    a.ellipse((66, 16), 4.4, 3.2, HOLY_HOT, base=0.95)
    a.glow(66, 16, 16, '#ffe9a8', strength=0.30, falloff=2.2)
    a.limb((62, 118), (58, 126), 3.4, 2.6, GOLD, light=(-0.7, -0.5), base=0.46)


BUILDERS = {
    'wglaive': wglaive,
    'wchaos': wchaos,
    'wflame': wflame,
    'wmoon': wmoon,
    'wvoid': wvoid,
    'wsoul': wsoul,
    'wlight': wlight,
}


def build(key, native=128, ss=None, colors=56):
    ss = ss or max(2, 512 // max(64, native))
    a = Art(native, native, ss=ss)
    k = native / 128.0
    inner = Art(native, native, ss=ss)
    BUILDERS[key](inner)
    a.blend(inner.a, inner.rgb)
    a.rim('#e8eef8', dx=-1 * k, dy=0, mix=0.30)
    a.rim('#181422', dx=1 * k, dy=0, mix=0.40)
    a.outline(OUTLINE, thickness=k)
    small = a.downsample(native, native).despeckle(1)
    small.outline(OUTLINE, thickness=1)
    return small.quantize(colors=colors)


if __name__ == '__main__':
    import sys
    for key in BUILDERS:
        art = build(key)
        path = '/tmp/%s.png' % key
        art.save(path)
        print(path, 'colors:', art.colors_used())
