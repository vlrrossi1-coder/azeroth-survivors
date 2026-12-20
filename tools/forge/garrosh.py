"""Garrosh Hellscream, 128x128 native: broad orc silhouette, tusks, black spiked
plate with red accents, and Gorehowl held across the body."""

from artkit import Art, hue_ramp, ramp, rgb
from shapes import blade, offset_poly, spike

SKIN = ramp(['#2b1610', '#3b1e12', '#4d2716', '#5f301a', '#713a1f', '#834526',
             '#92502c', '#a05a33', '#ab6640', '#b7764f', '#c2865f'])
SKIN_D = ramp(['#24120c', '#331a10', '#432113', '#532a18', '#63321d'])
SKIN_L = ramp(['#a05a33', '#ab6640', '#b7764f', '#c2865f'])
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
        a.ellipse((cx + 3.6 * s, 24.5), 2.2, 1.3, [rgb('#f0c860'), rgb('#fff0b0')], base=0.92)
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
    hx = cx + 27.0
    # haft, from the fist down to the counterweight
    a.limb((hx, 30), (hx + 1, 104), 3.6, 2.8, LEATHER, light=(-0.7, -0.4), base=0.40)
    a.limb((hx - 0.8, 32), (hx + 0.2, 102), 1.6, 1.2, LEATHER[6], base=0.62)
    for i2 in range(6):
        a.line([(hx - 3.4, 44 + i2 * 8), (hx + 3.4, 45 + i2 * 8)], 0.9, DARK[1])
    a.poly([(hx - 3.4, 34), (hx + 3.4, 34), (hx + 3.0, 30), (hx - 3.0, 30)], PLATE_L,
           base=0.52, light=(-0.7, -0.9))
    a.ellipse((hx + 0.6, 105), 3.6, 3.0, PLATE_L, base=0.54, light=(-0.7, -0.9))
    a.ellipse((hx + 0.6, 105), 1.4, 1.2, DARK, base=0.24)
    # head of Gorehowl: one heavy crescent blade to the left, spike on the right
    edge = [(hx - 2, 24), (hx - 14, 22), (hx - 24, 26), (hx - 30, 34), (hx - 28, 44),
            (hx - 18, 50), (hx - 6, 50), (hx - 2, 44)]
    a.poly(edge, DARK, base=0.20, light=(-0.85, -0.7), bulge=0.12, center=(hx - 16, 36))
    inner = [(hx - 3, 27), (hx - 13, 25), (hx - 21, 29), (hx - 25, 35), (hx - 23, 42),
             (hx - 15, 47), (hx - 7, 47), (hx - 3, 42)]
    a.poly(inner, STEEL, base=0.58, light=(-0.85, -0.7), bulge=0.10, center=(hx - 14, 36))
    a.poly([(hx - 6, 30), (hx - 8, 34), (hx - 20, 36), (hx - 22, 33), (hx - 12, 30)],
           STEEL_D, base=0.44, light=(-0.85, -0.8))
    for k in range(3):
        a.line([(hx - 22 + k * 5, 27 + k * 0.6), (hx - 20 + k * 5, 45 - k * 0.4)], 0.8, PLATE_L[3])
    a.line([(hx - 3, 26), (hx - 25, 34)], 1.4, PLATE_L[5])
    # notched back spike
    a.poly([(hx + 2, 30), (hx + 11, 26), (hx + 9, 36), (hx + 2, 40)], STEEL, base=0.52,
           light=(0.8, -0.9))
    a.poly([(hx + 2, 40), (hx + 7, 44), (hx + 2, 47)], STEEL_D, base=0.46)
    return (hx, 84)


def build(native=128, ss=4, pose=None):
    from layers import paste
    pose = pose or {}
    k = native / 128.0
    a = Art(native, native, ss=ss)
    cx = 64.0
    a.ellipse((cx, 122), 31, 5.6, hue_ramp('#0c0a10', steps=3, light=(0.6, 0.9)), base=0.4)

    def part(fns, dy):
        art = Art(native, native, ss=ss)
        for fn in fns:
            fn(art, cx)
        paste(a, art, 0, int(round(dy * k * ss)))

    part([legs], 0)
    part([kilt], 0)
    bob = pose.get('bob', 0.0)
    part([torso, shoulders, arms], bob * 0.6)
    part([head], bob)
    part([gorehowl], 0)

    a.rim('#e8b98a', dx=-1 * max(1, int(round(k))), dy=0, mix=0.36)
    a.rim('#241812', dx=1 * max(1, int(round(k))), dy=0, mix=0.42)
    a.outline(OUTLINE, thickness=max(1, int(round(k))))
    small = a.downsample(native, native)
    small.outline(OUTLINE, thickness=1)
    return small.quantize(colors=56)


if __name__ == '__main__':
    import sys
    out = sys.argv[1] if len(sys.argv) > 1 else '/tmp/garrosh.png'
    build(128).save(out)
    print(out)
