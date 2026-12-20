"""The two elite enemies at 96x96: an ancient treant and a water elemental.

Elites are the biggest non-boss bodies on the field, so they get their own
silhouettes: bark and roots for one, a translucent wave column for the other.
"""

import math

from artkit import Art, hue_ramp, rgb
from shapes import offset_poly, spike

OUTLINE = '#0e0c14'

BARK = hue_ramp('#5a4230', steps=9, hue_up=0.015, hue_down=0.055, light=(0.32, 1.12))
BARK_D = hue_ramp('#33241a', steps=6, light=(0.30, 1.0))
BARK_L = hue_ramp('#8d6a48', steps=6, light=(0.42, 1.10))
MOSS = hue_ramp('#4f7a34', steps=8, light=(0.38, 1.12))
MOSS_L = hue_ramp('#7fb04a', steps=6, light=(0.44, 1.14))
LEAF = hue_ramp('#6fa83c', steps=8, light=(0.40, 1.14))
EMBER = hue_ramp('#ff8a3c', steps=8, light=(0.55, 1.20))
EMBER_HOT = [rgb('#ffd08a'), rgb('#ffe8c0'), rgb('#ffffff')]
WATER = hue_ramp('#3f8fd0', steps=9, hue_up=0.014, hue_down=0.050, light=(0.38, 1.18))
WATER_D = hue_ramp('#1f4f84', steps=6, light=(0.32, 1.0))
WATER_L = hue_ramp('#9fe0ff', steps=7, light=(0.50, 1.18))
FOAM = [rgb('#dff8ff'), rgb('#f2feff'), rgb('#ffffff')]


def shadow(a, w, h):
    a.ellipse((48, 92), w, h, hue_ramp('#0a0812', steps=3, light=(0.6, 0.9)), base=0.4)


def treant(a):
    cx, base = 48.0, 92.0
    shadow(a, 30, 5.4)
    # roots
    for s in (-1, 1):
        for i in range(3):
            a.limb((cx + (4 + i * 5) * s, base - 4), (cx + (12 + i * 7) * s, base + 2),
                   3.4 - i * 0.5, 1.6, BARK_D, light=(-0.6 * s, -0.6), base=0.40)
    # trunk: barrel chest with a hollow
    a.poly([(cx - 15, 40), (cx - 20, 60), (cx - 16, base - 6), (cx + 16, base - 6), (cx + 20, 60),
            (cx + 15, 40), (cx + 9, 33), (cx - 9, 33)], BARK, base=0.42, light=(-0.8, -0.6),
           bulge=0.18, center=(cx, 64))
    for i in range(7):
        y = 42 + i * 6
        a.line([(cx - 16 + (i % 2) * 2, y), (cx + 15 - (i % 3), y + 1)], 1.2, BARK_D[1])
    for i in (-1, 1):
        for j in range(4):
            x = cx + i * (6 + j * 3)
            a.line([(x, 40 + j * 2), (x + i * 1.4, 78 - j * 3)], 0.9, BARK_L[1])
        a.line([(cx + i * 15, 44), (cx + i * 17, 78)], 1.6, BARK_D[0])
    a.ellipse((cx, 60), 8.0, 10.0, BARK_D, base=0.20, light=(-0.6, -0.8))
    a.ellipse((cx, 60), 5.0, 6.6, BARK_D, base=0.10)
    # burning eyes deep in the hollow
    for s in (-1, 1):
        a.ellipse((cx + 2.6 * s, 58), 1.9, 1.4, EMBER_HOT, base=0.98)
        a.glow(cx + 2.6 * s, 58, 8, '#ff8a3c', strength=0.34, falloff=1.9)
    # moss on the shoulders and chest
    a.poly([(cx - 18, 42), (cx - 6, 38), (cx + 2, 42), (cx - 12, 47)], MOSS, base=0.46,
           light=(-0.7, -0.9))
    a.poly([(cx + 4, 40), (cx + 17, 44), (cx + 15, 50), (cx + 2, 45)], MOSS, base=0.42,
           light=(0.7, -0.9))
    for i in range(5):
        a.ellipse((cx + (-13 + i * 6), 44 + (i % 2) * 2), 2.2, 1.6, MOSS_L, base=0.54)
    # arms: gnarled branches ending in claws
    for s in (-1, 1):
        a.limb((cx + 16 * s, 46), (cx + 26 * s, 62), 5.0, 3.6, BARK, light=(-0.7 * s, -0.5), base=0.42)
        a.limb((cx + 26 * s, 60), (cx + 30 * s, 76), 3.6, 2.6, BARK, light=(-0.7 * s, -0.5), base=0.40)
        for f in range(3):
            a.limb((cx + 30 * s, 76), (cx + (26 + f * 4) * s, 86 + f * 2), 1.8, 0.8, BARK_D,
                   light=(-0.7 * s, -0.6), base=0.42)
    # crown of branches and leaves
    a.poly([(cx - 12, 34), (cx - 6, 20), (cx, 16), (cx + 6, 20), (cx + 12, 34), (cx, 30)], BARK_L,
           base=0.44, light=(-0.7, -0.9), bulge=0.14, center=(cx, 26))
    for s in (-1, 1):
        a.limb((cx + 5 * s, 24), (cx + 14 * s, 8), 2.6, 1.0, BARK, light=(-0.5 * s, -0.9), base=0.44)
        a.limb((cx + 10 * s, 14), (cx + 18 * s, 12), 1.4, 0.6, BARK_D, light=(-0.5 * s, -0.9),
               base=0.40)
        a.limb((cx + 2 * s, 18), (cx + 5 * s, 4), 1.6, 0.7, BARK, light=(-0.5 * s, -0.9), base=0.42)
    for (lx, ly, r, tone) in ((cx - 15, 15, 5.2, 0.44), (cx + 13, 9, 5.8, 0.54),
                              (cx - 4, 5, 4.8, 0.60), (cx + 18, 18, 4.2, 0.42),
                              (cx + 2, 13, 5.0, 0.50), (cx - 10, 8, 4.0, 0.58)):
        a.ellipse((lx, ly), r + 0.9, r * 0.86 + 0.9, BARK_D, base=0.20, light=(-0.7, -0.9))
        a.ellipse((lx, ly), r, r * 0.82, LEAF, base=tone, light=(-0.7, -0.9))
        a.ellipse((lx - r * 0.32, ly - r * 0.30), r * 0.46, r * 0.34, MOSS_L, base=tone + 0.16)


def elemental(a):
    cx, base = 48.0, 92.0
    shadow(a, 26, 4.6)
    # water column: wider at the bottom, curling crest at the top
    pts = [(cx - 20, base), (cx - 24, 74), (cx - 20, 56), (cx - 14, 44), (cx - 8, 34),
           (cx, 30), (cx + 8, 34), (cx + 14, 44), (cx + 20, 56), (cx + 24, 74), (cx + 20, base)]
    a.poly(pts, WATER, base=0.44, light=(-0.8, -0.7), bulge=0.16, center=(cx, 66))
    # inner light and darker depth
    a.poly([(cx - 12, base - 2), (cx - 14, 72), (cx - 9, 52), (cx - 3, 42), (cx, 40),
            (cx + 3, 42), (cx + 9, 52), (cx + 14, 72), (cx + 12, base - 2)], WATER_L, base=0.56,
           light=(-0.7, -0.8), bulge=0.14, center=(cx, 64))
    a.poly([(cx - 5, base - 4), (cx - 6, 66), (cx, 54), (cx + 6, 66), (cx + 5, base - 4)], WATER_D,
           base=0.34, light=(-0.6, -0.8))
    # crest: a curling wave above the head
    crest = [(cx - 10, 32), (cx - 4, 22), (cx + 6, 18), (cx + 16, 22), (cx + 12, 28), (cx + 4, 26),
             (cx - 2, 30)]
    a.poly(crest, WATER, base=0.50, light=(-0.7, -0.9), bulge=0.12, center=(cx + 2, 24))
    a.poly([(cx - 8, 30), (cx - 2, 23), (cx + 5, 21), (cx + 2, 26), (cx - 4, 28)], WATER_L,
           base=0.62, light=(-0.7, -0.9))
    for (fx, fy, r) in ((cx + 14, 20, 3.0), (cx + 8, 16, 2.2), (cx - 6, 26, 2.0), (cx + 18, 26, 2.4)):
        a.ellipse((fx, fy), r, r, FOAM, base=0.96)
    # core: a glowing heart of the tide
    a.ellipse((cx, 56), 7.0, 8.4, WATER_L, base=0.70, light=(-0.7, -0.8))
    a.ellipse((cx, 56), 3.6, 4.4, FOAM, base=0.98)
    a.glow(cx, 56, 20, '#9fe0ff', strength=0.30, falloff=2.2)
    # arms: looping water streams with droplet fists
    for s in (-1, 1):
        stream = [(cx + 16 * s, 50), (cx + 26 * s, 46), (cx + 32 * s, 56), (cx + 30 * s, 68)]
        a.line(stream, 4.6, WATER[5])
        a.line(stream, 2.4, WATER_L[5])
        a.ellipse((cx + 30 * s, 70), 5.0, 4.6, WATER_L, base=0.62, light=(-0.7 * s, -0.7))
        for i in range(3):
            a.ellipse((cx + (26 + i * 3) * s, 74 + i * 1.6), 1.6, 1.6, FOAM, base=0.9)
    # wave skirt at the base
    skirt = [(cx - 22, base - 2), (cx - 14, base - 7), (cx - 6, base - 2), (cx + 2, base - 8),
             (cx + 10, base - 2), (cx + 18, base - 7), (cx + 23, base - 2), (cx + 22, base + 2),
             (cx - 21, base + 2)]
    a.poly(skirt, WATER, base=0.52, light=(-0.7, -0.9), bulge=0.10, center=(cx, base))
    a.line([(cx - 20, base - 1), (cx - 6, base - 3), (cx + 6, base - 2), (cx + 21, base - 1)], 1.2,
           FOAM[0])
    for (fx, fz) in ((-16, base - 5), (-2, base - 5), (12, base - 4)):
        a.ellipse((cx + fx, fz), 2.2, 1.4, FOAM, base=0.88)


BUILDERS = {
    'treant': treant,
    'elemental': elemental,
}


def build(key, native=96, ss=None, colors=56):
    ss = ss or max(2, 576 // max(64, native))
    a = Art(native, native, ss=ss)
    k = native / 64.0
    inner = Art(native, native, ss=ss)
    BUILDERS[key](inner)
    a.blend(inner.a, inner.rgb)
    a.rim('#c8e8ff', dx=-1 * k, dy=0, mix=0.26)
    a.rim('#101018', dx=1 * k, dy=0, mix=0.38)
    a.outline(OUTLINE, thickness=k * 0.75)
    small = a.downsample(native, native).despeckle(1)
    small.outline(OUTLINE, thickness=1)
    return small.quantize(colors=colors)


if __name__ == '__main__':
    for key in BUILDERS:
        art = build(key)
        path = '/tmp/%s96.png' % key
        art.save(path)
        print(path, 'colors:', art.colors_used())
