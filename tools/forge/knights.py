"""Stormwind knight and Silver Hand paladin, 64x64 native.

Heavy plate silhouettes: the knight carries a lance and a lion shield, the paladin
a two handed hammer and a halo.
"""

import math

from artkit import Art, hue_ramp, rgb

OUTLINE = '#12101a'

HPLATE = hue_ramp('#6d7793', steps=9, light=(0.42, 1.16))
HPLATE_D = hue_ramp('#39415a', steps=6, light=(0.32, 1.0))
SPLATE = hue_ramp('#c9d3e4', steps=9, light=(0.46, 1.18))
SPLATE_D = hue_ramp('#7d879f', steps=6, light=(0.34, 1.0))
TABARD = hue_ramp('#2f5bb5', steps=9, hue_up=0.012, hue_down=0.060, light=(0.36, 1.18))
WHITE = hue_ramp('#e8eef8', steps=9, light=(0.48, 1.18))
GOLD = hue_ramp('#d8b04e', steps=9, light=(0.44, 1.16))
HOLY = hue_ramp('#ffe9a8', steps=9, light=(0.52, 1.20))
STEEL = hue_ramp('#a8b2c8', steps=9, light=(0.44, 1.18))
WOOD = hue_ramp('#7a5230', steps=8, light=(0.38, 1.10))
SKIN = hue_ramp('#c08b63', steps=8, light=(0.38, 1.14))


def shadow(a, w=15):
    a.ellipse((32, 61.5), w, 2.6, hue_ramp('#0a0812', steps=3, light=(0.6, 0.9)), base=0.4)


def legs(a, plate, plate_d, boot=None):
    for s in (-1, 1):
        a.limb((32 + 4.2 * s, 36), (32 + 5.6 * s, 47), 4.0, 3.4, plate, light=(-0.65 * s, -0.5), base=0.42)
        a.limb((32 + 5.6 * s, 46), (32 + 6.0 * s, 56), 3.4, 2.8, plate, light=(-0.65 * s, -0.5), base=0.40)
        a.poly([(32 + 3.0 * s, 55), (32 + 3.8 * s, 61), (32 + 10.0 * s, 61), (32 + 9.2 * s, 54),
                (32 + 6.0 * s, 53)], boot or plate_d, base=0.44, light=(-0.5, -0.9))
        a.poly([(32 + 3.2 * s, 33), (32 + 9.4 * s, 33), (32 + 9.8 * s, 40), (32 + 3.0 * s, 40)],
               plate_d, base=0.40, light=(-0.6 * s, -0.8))


def knight(a):
    cx = 32.0
    shadow(a)
    legs(a, HPLATE, HPLATE_D)
    # tabard and chest plate
    a.poly([(cx - 6.6, 30), (cx + 6.6, 30), (cx + 8.0, 46), (cx, 50), (cx - 8.0, 46)], TABARD,
           base=0.42, light=(-0.6, -0.9), bulge=0.10, center=(cx, 38))
    a.ellipse((cx, 33), 2.4, 2.0, GOLD, base=0.62, light=(-0.6, -0.9))
    a.line([(cx - 6.6, 40), (cx + 6.6, 40)], 0.7, GOLD[4])
    a.poly([(cx - 9.4, 19), (cx - 11.4, 27), (cx - 7.4, 33), (cx + 7.4, 33), (cx + 11.4, 27),
            (cx + 9.4, 19), (cx + 5.4, 16), (cx - 5.4, 16)], HPLATE, base=0.44,
           light=(-0.8, -0.8), bulge=0.16, center=(cx, 25))
    for s in (-1, 1):
        a.poly([(cx + 8 * s, 17), (cx + 14 * s, 19), (cx + 14.4 * s, 27), (cx + 8.6 * s, 28)],
               SPLATE, base=0.46, light=(-0.8 * s, -0.9), bulge=0.14, center=(cx + 11 * s, 22))
        a.line([(cx + 9 * s, 20), (cx + 13.8 * s, 21)], 0.7, HPLATE_D[1])
        a.limb((cx + 11 * s, 24), (cx + 12.6 * s, 36), 3.2, 2.6, HPLATE, light=(-0.9 * s, -0.5),
               base=0.42)
        a.ellipse((cx + 12.8 * s, 38), 2.4, 2.2, SPLATE, base=0.50, light=(-0.8 * s, -0.7))
    # helm with a blue plume
    a.limb((cx, 13), (cx, 16), 2.6, 3.0, SPLATE, light=(-0.5, -0.8), base=0.38)
    a.ellipse((cx, 10), 5.0, 5.2, SPLATE, base=0.50, light=(-0.75, -0.9))
    a.poly([(cx - 2.4, 9), (cx + 2.4, 9), (cx + 2.0, 14), (cx - 2.0, 14)], HPLATE_D, base=0.14)
    a.line([(cx - 2.0, 10.4), (cx + 2.0, 10.4)], 0.7, rgb('#8fd0ff'))
    a.line([(cx - 4.6, 7.2), (cx - 2.2, 8.4)], 0.6, SPLATE[7])
    a.poly([(cx - 1.2, 6), (cx + 1.2, 6), (cx + 2.2, 2), (cx - 2.2, 2)], TABARD, base=0.44,
           light=(-0.6, -0.9))
    # lance
    a.limb((cx + 12.8, 58), (cx + 15.0, 6), 2.0, 1.6, WOOD, light=(-0.7, -0.4), base=0.44)
    a.line([(cx + 13.4, 52), (cx + 14.6, 10)], 0.7, WOOD[6])
    a.poly([(cx + 14.4, 12), (cx + 19.0, 15), (cx + 15.6, 19), (cx + 14.0, 17)], TABARD, base=0.48,
           light=(-0.6, -0.9))
    a.poly([(cx + 13.4, 3), (cx + 16.6, 3), (cx + 15.0, 7), (cx + 14.0, 3)], STEEL, base=0.54,
           light=(-0.7, -0.9))
    a.poly([(cx + 12.6, 18), (cx + 17.2, 18), (cx + 16.6, 22), (cx + 13.2, 22)], TABARD, base=0.44)
    # lion shield
    a.poly([(cx - 21.4, 20), (cx - 12.6, 21), (cx - 13, 34), (cx - 17, 41.5), (cx - 21, 34)],
           HPLATE, base=0.46, light=(-0.9, -0.7), bulge=0.12, center=(cx - 17, 28))
    a.poly([(cx - 20.2, 22), (cx - 13.8, 22.8), (cx - 14.2, 33), (cx - 17, 39), (cx - 19.8, 33)],
           TABARD, base=0.48, light=(-0.9, -0.7), bulge=0.10, center=(cx - 17, 28))
    a.ellipse((cx - 17, 27), 2.6, 2.2, GOLD, base=0.72, light=(-0.8, -0.9))
    a.line([(cx - 17, 22.4), (cx - 17, 34)], 0.7, GOLD[6])


def paladin(a):
    cx = 32.0
    shadow(a)
    a.glow(cx, 20, 26, '#ffe9a8', strength=0.10, falloff=2.4)
    legs(a, SPLATE, SPLATE_D)
    # white tabard with a gold sun
    a.poly([(cx - 7.0, 28), (cx + 7.0, 28), (cx + 8.6, 48), (cx, 53), (cx - 8.6, 48)], WHITE,
           base=0.48, light=(-0.6, -0.9), bulge=0.10, center=(cx, 38))
    for i in range(8):
        ang = math.radians(i * 45)
        a.line([(cx + math.cos(ang) * 2.4, 36 + math.sin(ang) * 2.4),
                (cx + math.cos(ang) * 5.2, 36 + math.sin(ang) * 5.2)], 0.7, GOLD[6])
    a.ellipse((cx, 36), 2.2, 2.2, GOLD, base=0.76, light=(-0.6, -0.9))
    # plate torso
    a.poly([(cx - 9.4, 18), (cx - 11.4, 27), (cx - 7.4, 33), (cx + 7.4, 33), (cx + 11.4, 27),
            (cx + 9.4, 18), (cx + 5.4, 15), (cx - 5.4, 15)], SPLATE, base=0.46,
           light=(-0.8, -0.8), bulge=0.16, center=(cx, 24))
    a.line([(cx, 17), (cx, 32)], 0.8, SPLATE_D[2])
    for s in (-1, 1):
        a.poly([(cx + 8 * s, 16), (cx + 14 * s, 18), (cx + 14.4 * s, 26), (cx + 8.6 * s, 27)],
               SPLATE, base=0.48, light=(-0.8 * s, -0.9), bulge=0.14, center=(cx + 11 * s, 21))
        a.line([(cx + 9 * s, 19), (cx + 13.8 * s, 20)], 0.8, GOLD[5])
        a.limb((cx + 11 * s, 23), (cx + 12.6 * s, 35), 3.2, 2.6, SPLATE, light=(-0.9 * s, -0.5),
               base=0.44)
        a.ellipse((cx + 12.8 * s, 37), 2.4, 2.2, SPLATE, base=0.52, light=(-0.8 * s, -0.7))
    # head, open helm, halo
    a.limb((cx, 12), (cx, 15), 2.4, 2.8, SKIN, light=(-0.5, -0.8), base=0.38)
    a.ellipse((cx, 9.2), 4.6, 4.8, SKIN, base=0.52, light=(-0.75, -0.9))
    ring = []
    for i in range(15):
        ang = math.radians(360 * i / 14.0)
        ring.append((cx + math.cos(ang) * 6.4, 1.2 + math.sin(ang) * 2.0))
    a.line(ring, 1.0, HOLY[8])
    a.line([(p[0], p[1] + 0.7) for p in ring], 0.5, rgb('#fff6dc'))
    a.glow(cx, 1.6, 14, '#ffe9a8', strength=0.26, falloff=2.4)
    a.poly([(cx - 5.2, 7.4), (cx + 5.2, 7.4), (cx + 5.6, 11), (cx + 3.4, 12), (cx - 3.4, 12),
            (cx - 5.6, 11)], SPLATE, base=0.52, light=(-0.8, -0.9), bulge=0.16, center=(cx, 9))
    a.poly([(cx - 0.9, 10), (cx + 0.9, 10), (cx + 0.9, 14), (cx - 0.9, 14)], SPLATE_D, base=0.42)
    for s in (-1, 1):
        a.ellipse((cx + 1.8 * s, 8.2), 0.8, 0.7, [rgb('#3a2a1a'), rgb('#54402a')], base=0.8)
    # two handed hammer, held up on the right so it never covers the helmet
    a.limb((cx + 10.0, 58), (cx + 15.0, 24), 2.0, 1.8, WOOD, light=(-0.7, -0.4), base=0.44)
    a.limb((cx + 15.0, 26), (cx + 16.4, 18), 1.8, 1.7, SPLATE_D, light=(-0.7, -0.4), base=0.44)
    head = [(cx + 7.0, 20), (cx + 25.0, 20), (cx + 26.4, 8), (cx + 6.0, 8)]
    a.poly(head, SPLATE, base=0.54, light=(-0.85, -0.9), bulge=0.18, center=(cx + 16, 14))
    a.poly([(cx + 6.2, 8), (cx + 26.2, 8), (cx + 25.0, 4), (cx + 7.4, 4)], GOLD, base=0.58,
           light=(-0.8, -0.9))
    a.poly([(cx + 6.4, 22), (cx + 26.0, 22), (cx + 24.8, 26), (cx + 7.6, 26)], GOLD, base=0.52,
           light=(-0.8, -0.9))
    a.line([(cx + 8.4, 11.4), (cx + 24.0, 11.4)], 0.9, GOLD[7])
    a.line([(cx + 8.4, 17.0), (cx + 24.0, 17.0)], 0.8, SPLATE_D[1])
    a.ellipse((cx + 16, 14), 2.6, 2.6, HOLY, base=0.92)
    a.glow(cx + 16, 14, 15, '#ffe9a8', strength=0.28, falloff=2.2)
    a.ellipse((cx + 9.6, 58), 2.4, 2.2, SKIN, base=0.54, light=(-0.8, -0.7))


BUILDERS = {
    'knight': knight,
    'paladin': paladin,
}


def build(key, native=64, ss=8, colors=48):
    a = Art(native, native, ss=ss)
    k = native / 64.0
    inner = Art(native, native, ss=ss)
    BUILDERS[key](inner)
    a.blend(inner.a, inner.rgb)
    a.rim('#dfe8f4', dx=-1 * k, dy=0, mix=0.32)
    a.rim('#151420', dx=1 * k, dy=0, mix=0.40)
    a.outline(OUTLINE, thickness=k)
    small = a.downsample(native, native).despeckle(1)
    small.outline(OUTLINE, thickness=1)
    return small.quantize(colors=colors)


if __name__ == '__main__':
    for key in BUILDERS:
        art = build(key)
        path = '/tmp/%s64.png' % key
        art.save(path)
        print(path, 'colors:', art.colors_used())
