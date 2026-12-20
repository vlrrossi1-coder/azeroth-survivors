"""Garrosh Hellscream, 128x128 native: broad orc silhouette, tusks, black spiked
plate with red accents, and Gorehowl held across the body."""

from artkit import Art, hue_ramp, rgb
from shapes import blade, offset_poly, spike

SKIN = hue_ramp('#8a7a3c', steps=9, hue_up=0.015, hue_down=0.070, light=(0.36, 1.14))
SKIN_D = hue_ramp('#5d5228', steps=6, light=(0.36, 1.0))
HAIR = hue_ramp('#231a18', steps=7, hue_up=0.010, hue_down=0.030, light=(0.42, 1.15))
PLATE = hue_ramp('#3b3a44', steps=9, hue_up=0.010, hue_down=0.055, light=(0.32, 1.16))
PLATE_L = hue_ramp('#6e6f80', steps=7, light=(0.40, 1.12))
DARK = hue_ramp('#1e1d26', steps=6, light=(0.34, 1.0))
LEATHER = hue_ramp('#6a4426', steps=7, hue_up=0.025, light=(0.38, 1.06))
RED = hue_ramp('#b8342a', steps=7, light=(0.40, 1.12))
STEEL = hue_ramp('#8d93a4', steps=9, light=(0.40, 1.18))
STEEL_D = hue_ramp('#3a3f50', steps=6, light=(0.34, 1.0))
BONE = hue_ramp('#d3c39c', steps=6, light=(0.45, 1.12))
OUTLINE = '#150f16'


def legs(a, cx):
    for s in (-1, 1):
        a.limb((cx + 9 * s, 70), (cx + 12 * s, 94), 9.4, 7.4, SKIN, light=(-0.65 * s, -0.5), base=0.44)
        a.limb((cx + 12 * s, 92), (cx + 13 * s, 112), 7.2, 5.2, LEATHER, light=(-0.65 * s, -0.5), base=0.40)
        a.limb((cx + 11 * s, 92), (cx + 13 * s, 100), 8.0, 6.6, PLATE, light=(-0.65 * s, -0.6), base=0.42)
        a.line([(cx + 14 * s, 98), (cx + 15 * s, 110)], 1.1, LEATHER[1])
        a.poly([(cx + 6 * s, 114), (cx + 7 * s, 121), (cx + 21 * s, 121), (cx + 20 * s, 112),
                (cx + 13 * s, 111)], DARK, base=0.38, light=(-0.5, -0.9))
        for i in range(3):
            a.ellipse((cx + (8 + i * 4) * s, 113), 2.0, 1.4, PLATE_L, base=0.52)


def kilt(a, cx):
    a.poly([(cx - 14, 64), (cx + 14, 64), (cx + 17, 86), (cx, 92), (cx - 17, 86)], LEATHER, base=0.40,
           light=(-0.6, -0.9), bulge=0.12, center=(cx, 76))
    for i in (-1, 0, 1):
        a.line([(cx + i * 8, 66), (cx + i * 9, 88)], 1.0, LEATHER[1])
    a.poly([(cx - 16, 60), (cx + 16, 60), (cx + 15, 68), (cx - 15, 68)], PLATE, base=0.42)
    a.ellipse((cx, 64), 5.2, 4.0, BONE, base=0.62, light=(-0.7, -0.8))
    a.ellipse((cx - 1.6, 63.4), 1.1, 1.1, DARK, base=0.22)
    a.ellipse((cx + 1.6, 63.4), 1.1, 1.1, DARK, base=0.22)


def torso(a, cx):
    a.poly([(cx - 19, 42), (cx - 22, 54), (cx - 15, 64), (cx + 15, 64), (cx + 22, 54), (cx + 19, 42),
            (cx + 12, 35), (cx - 12, 35)], SKIN, base=0.42, light=(-0.8, -0.7), bulge=0.22,
           center=(cx, 50))
    for s in (-1, 1):
        a.ellipse((cx + 8 * s, 48), 8.0, 6.4, SKIN, base=0.52, light=(-0.8 * s, -0.7))
        a.ellipse((cx + 5.4 * s, 58), 5.0, 4.0, SKIN, base=0.48, light=(-0.8 * s, -0.6))
        a.ellipse((cx + 15 * s, 54), 3.6, 7.0, SKIN_D, base=0.34, light=(-0.9 * s, -0.5))
    a.line([(cx, 44), (cx, 63)], 0.9, SKIN_D[0])
    # harness straps across the chest
    a.poly([(cx - 16, 44), (cx - 2, 54), (cx, 60), (cx - 4, 61), (cx - 17, 50)], LEATHER, base=0.42,
           light=(-0.6, -0.9))
    a.poly([(cx + 16, 44), (cx + 2, 54), (cx, 60), (cx + 4, 61), (cx + 17, 50)], DARK, base=0.40,
           light=(0.6, -0.9))
    a.ellipse((cx, 56), 3.4, 3.0, PLATE_L, base=0.60, light=(-0.7, -0.8))


def shoulders(a, cx):
    for s in (-1, 1):
        a.poly([(cx + 15 * s, 34), (cx + 30 * s, 38), (cx + 31 * s, 52), (cx + 18 * s, 53),
                (cx + 14 * s, 46)], PLATE, base=0.40, light=(-0.8 * s, -0.9), bulge=0.18,
               center=(cx + 23 * s, 44))
        a.poly([(cx + 16 * s, 34), (cx + 27 * s, 37), (cx + 26 * s, 41), (cx + 16 * s, 39)],
               PLATE_L, base=0.48)
        spike(a, (cx + 26 * s, 40), (cx + 38 * s, 26), 5.6, PLATE_L, base_t=0.52)
        spike(a, (cx + 20 * s, 37), (cx + 27 * s, 20), 4.4, PLATE, base_t=0.44)
        a.poly([(cx + 22 * s, 47), (cx + 30 * s, 50), (cx + 29 * s, 55), (cx + 21 * s, 52)], RED,
               base=0.46, light=(-0.7 * s, -0.8))


def arms(a, cx):
    for s in (-1, 1):
        a.ellipse((cx + 20 * s, 46), 8.6, 8.8, SKIN, base=0.52, light=(-0.8 * s, -0.7))
        a.limb((cx + 22 * s, 48), (cx + 26 * s, 68), 7.6, 6.0, SKIN, light=(-0.7 * s, -0.5), base=0.46)
        a.limb((cx + 26 * s, 66), (cx + 24 * s, 84), 6.2, 4.8, SKIN, light=(-0.7 * s, -0.5), base=0.46)
        a.limb((cx + 25 * s, 70), (cx + 25.6 * s, 80), 6.4, 5.6, LEATHER, light=(-0.7, -0.4), base=0.38)
        a.ellipse((cx + 23 * s, 86), 5.2, 4.6, SKIN, base=0.54, light=(-0.7 * s, -0.7))


def head(a, cx):
    a.limb((cx, 30), (cx, 36), 5.6, 6.6, SKIN, light=(-0.5, -0.8), base=0.36)
    a.ellipse((cx, 24), 9.6, 10.4, SKIN, base=0.50, light=(-0.75, -0.9))
    a.ellipse((cx, 30), 6.6, 4.6, SKIN, base=0.44, light=(-0.4, -0.9))
    # heavy brow and small eyes
    a.poly([(cx - 8, 20), (cx + 8, 20), (cx + 7, 23.5), (cx - 7, 23.5)], SKIN_D, base=0.30,
           light=(-0.6, -1.0))
    for s in (-1, 1):
        a.ellipse((cx + 3.6 * s, 24.5), 2.2, 1.3, [rgb('#c8b06a'), rgb('#e8d99a')], base=0.9)
        a.ellipse((cx + 3.6 * s, 24.5), 0.9, 0.9, rgb('#1a1410'), base=0.5)
        # tusks
        a.poly([(cx + 4.4 * s, 27), (cx + 7.6 * s, 33.5), (cx + 5.6 * s, 34.5), (cx + 2.8 * s, 28.4)],
               BONE, base=0.62, light=(-0.5 * s, -0.9))
        # braids with rings
        a.limb((cx + 8.4 * s, 20), (cx + 10 * s, 40), 2.4, 1.8, HAIR, light=(-0.6 * s, -0.5), base=0.34)
        a.ellipse((cx + 9.6 * s, 34), 1.5, 1.1, PLATE_L, base=0.56)
        a.ellipse((cx + 10 * s, 39), 1.3, 1.0, PLATE_L, base=0.50)
    # topknot
    a.ellipse((cx, 13), 5.6, 4.0, HAIR, base=0.52, light=(-0.6, -0.9))
    a.limb((cx + 1, 12), (cx + 5, 20), 3.4, 2.0, HAIR, light=(0.5, -0.6), base=0.40)
    # jaw shadow
    a.ellipse((cx, 33), 5.6, 2.2, SKIN_D, base=0.24, light=(-0.5, -1.0))


def gorehowl(a, cx):
    pts = [(cx + 30, 76), (cx + 20, 66), (cx + 8, 58), (cx - 6, 52), (cx - 20, 48)]
    widths = [3.0, 5.0, 6.2, 6.0, 4.4]
    a.poly(offset_poly(pts, [w * 1.28 for w in widths]), DARK, base=0.22, light=(-0.8, -0.7))
    a.poly(offset_poly(pts, widths), STEEL, base=0.56, light=(-0.85, -0.7))
    a.poly(offset_poly(pts, [w * 0.62 for w in widths]), STEEL_D, base=0.40, light=(-0.85, -0.7))
    a.line([(cx + 30, 74), (cx - 20, 49)], 1.6, PLATE_L[4])
    for i, (bx, by) in enumerate(((cx + 6, 54), (cx - 4, 50), (cx - 14, 47))):
        a.poly([(bx, by), (bx - 3, by - 8), (bx - 6, by - 1)], STEEL, base=0.52, light=(-0.8, -0.9))
    # haft and wraps
    a.limb((cx + 32, 78), (cx + 44, 100), 2.6, 2.2, LEATHER, light=(-0.7, -0.4), base=0.40)
    a.limb((cx + 28, 72), (cx + 33, 79), 3.4, 2.8, LEATHER, light=(-0.7, -0.4), base=0.38)
    for i in range(4):
        a.line([(cx + 34 + i * 2.4, 82 + i * 4.6), (cx + 37 + i * 2.4, 83 + i * 4.6)], 0.9, DARK[1])
    a.ellipse((cx + 46, 104), 3.4, 3.0, PLATE_L, base=0.52, light=(-0.7, -0.9))


def build(native=128, ss=4):
    a = Art(native, native, ss=ss)
    cx = 64.0
    a.ellipse((cx, 122), 31, 5.6, hue_ramp('#0c0a10', steps=3, light=(0.6, 0.9)), base=0.4)

    legs(a, cx)
    kilt(a, cx)
    torso(a, cx)
    shoulders(a, cx)
    arms(a, cx)
    head(a, cx)
    gorehowl(a, cx)

    a.rim('#c9b06a', dx=-1, dy=0, mix=0.38)
    a.rim('#20202a', dx=1, dy=0, mix=0.42)
    a.outline(OUTLINE, thickness=1)
    small = a.downsample(native, native)
    small = small.despeckle(1)
    small.outline(OUTLINE, thickness=1)
    return small.quantize(colors=56)


if __name__ == '__main__':
    import sys
    out = sys.argv[1] if len(sys.argv) > 1 else '/tmp/garrosh128.png'
    art = build(128)
    art.save(out)
    print(out, 'colors:', art.colors_used())
