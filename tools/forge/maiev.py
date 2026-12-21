"""Maiev Shadowsong, 192x192 native: the Warden.

Hooded mask with burning eyes, spiked violet plate, layered coat, chains and the
Umbra Crescent, built with the same layered pipeline as the protagonist.
"""

import math

from artkit import Art, hue_ramp, rgb
from shapes import offset_poly, spike

SKIN = hue_ramp('#7e63ad', steps=9, hue_up=0.018, hue_down=0.075, light=(0.38, 1.14))
PLATE = hue_ramp('#3c3a5e', steps=9, hue_up=0.014, hue_down=0.055, light=(0.32, 1.16))
PLATE_L = hue_ramp('#6f6c98', steps=8, light=(0.40, 1.14))
PLATE_D = hue_ramp('#232140', steps=6, light=(0.32, 1.0))
CLOTH = hue_ramp('#2f2b52', steps=9, hue_up=0.016, hue_down=0.050, light=(0.30, 1.12))
CLOTH_D = hue_ramp('#1b1834', steps=6, light=(0.30, 1.0))
HAIR = hue_ramp('#20192f', steps=8, light=(0.42, 1.16))
STEEL = hue_ramp('#a8b0c8', steps=9, light=(0.42, 1.20))
STEEL_D = hue_ramp('#4a5068', steps=6, light=(0.32, 1.0))
EYE = hue_ramp('#6ef0c8', steps=8, hue_up=0.010, hue_down=0.030, light=(0.55, 1.22))
EYE_HOT = [rgb('#c8fff0'), rgb('#e8fffa'), rgb('#ffffff')]
CHAIN = hue_ramp('#7c819a', steps=8, light=(0.42, 1.14))
OUTLINE = '#0e0c18'


def crescent(a, cx, cy, r, thick, s):
    """Umbra Crescent: a ring blade with two long horns and a grip."""
    steps = 26
    pts = []
    for i in range(steps + 1):
        t = i / steps
        ang = math.radians(-118 + 236 * t)
        pts.append((cx + math.cos(ang) * r * s, cy + math.sin(ang) * r))
    widths = [thick * (0.35 + 0.9 * math.sin(math.pi * (i / steps))) for i in range(steps + 1)]
    a.poly(offset_poly(pts, [w * 1.25 for w in widths]), STEEL_D, base=0.22, light=(-0.7, -0.8))
    a.poly(offset_poly(pts, widths), STEEL, base=0.52, light=(-0.7, -0.8))
    a.poly(offset_poly(pts, [w * 0.45 for w in widths]), STEEL_D, base=0.30, light=(-0.7, -0.8))
    a.line(pts, 1.6, rgb('#e8f0ff'))
    for tip in (pts[0], pts[-1]):
        a.glow(tip[0], tip[1], 6, '#9ff0ff', strength=0.20, falloff=2.2)
    # grip
    a.limb((cx - 3 * s, cy + r * 0.5), (cx + 10 * s, cy + r * 1.05), 2.6, 2.2, PLATE_D,
           light=(-0.7, -0.5), base=0.36)
    a.ellipse((cx + 1 * s, cy + r * 0.62), 3.4, 3.0, PLATE_L, base=0.50, light=(-0.7, -0.8))


def chains(a, cx, y0, y1, side):
    for i in range(7):
        y = y0 + (y1 - y0) * i / 6.0
        x = cx + side * (2 + math.sin(i * 0.9) * 2.4)
        a.ellipse((x, y), 2.0, 1.5, CHAIN, base=0.54, light=(-0.6, -0.8))


def build(native=192, ss=None, colors=64):
    ss = ss or max(2, 640 // max(64, native))
    a = Art(native, native, ss=ss)
    k = native / 128.0
    cx = 64.0

    def P(x, y):
        return (x * k, y * k)

    def R(r):
        return r * k

    a.ellipse(P(64, 122), R(30), R(6), hue_ramp('#0a0812', steps=3, light=(0.6, 0.9)), base=0.4)

    # coat behind: layered panels
    a.poly([P(cx - 14, 44), P(cx - 24, 66), P(cx - 30, 100), P(cx - 22, 122), P(cx - 2, 124),
            P(cx + 2, 124), P(cx + 22, 122), P(cx + 30, 100), P(cx + 24, 66), P(cx + 14, 44)],
           CLOTH, base=0.40, light=(-0.8, -0.6), bulge=0.12, center=P(cx, 84))
    for s in (-1, 1):
        a.line([P(cx + 10 * s, 48), P(cx + 19 * s, 76), P(cx + 23 * s, 108), P(cx + 19 * s, 120)],
               R(1.2), CLOTH_D[0])
        a.line([P(cx + 16 * s, 52), P(cx + 25 * s, 82), P(cx + 28 * s, 112)], R(1.0), CLOTH_D[1])
        a.line([P(cx + 22 * s, 60), P(cx + 29 * s, 92), P(cx + 30 * s, 114)], R(0.9), PLATE_D[1])

    # legs: armoured greaves under the coat
    for s in (-1, 1):
        a.limb(P(cx + 8 * s, 74), P(cx + 11 * s, 96), R(8.4), R(6.6), PLATE, light=(-0.65 * s, -0.5),
               base=0.40)
        a.limb(P(cx + 11 * s, 94), P(cx + 12.5 * s, 116), R(6.4), R(4.6), PLATE, light=(-0.65 * s, -0.5),
               base=0.38)
        a.ellipse(P(cx + 11 * s, 94), R(6.4), R(5.0), PLATE_L, base=0.44, light=(-0.7 * s, -0.7))
        a.poly([P(cx + 6 * s, 116), P(cx + 7 * s, 122), P(cx + 20 * s, 122), P(cx + 19 * s, 114),
                P(cx + 13 * s, 113)], PLATE_D, base=0.40, light=(-0.5, -0.9))
        a.line([P(cx + 8 * s, 119), P(cx + 19 * s, 119)], R(1.0), PLATE_L[5])

    # tabard and belt
    a.poly([P(cx - 11, 66), P(cx + 11, 66), P(cx + 13, 92), P(cx, 98), P(cx - 13, 92)], CLOTH_D,
           base=0.42, light=(-0.7, -0.9), bulge=0.10, center=P(cx, 80))
    a.poly([P(cx - 13, 63), P(cx + 13, 63), P(cx + 12, 68), P(cx - 12, 68)], PLATE_L, base=0.46)
    a.ellipse(P(cx, 65.5), R(4.0), R(3.2), EYE, base=0.72, light=(-0.7, -0.8))
    a.glow(P(cx, 65.5)[0], P(cx, 65.5)[1], R(7), '#6ef0c8', strength=0.24, falloff=2.0)

    # torso armour with a high collar
    a.poly([P(cx - 13, 40), P(cx - 16, 52), P(cx - 11, 64), P(cx + 11, 64), P(cx + 16, 52),
            P(cx + 13, 40), P(cx + 9, 36), P(cx - 9, 36)], PLATE, base=0.42, light=(-0.8, -0.8),
           bulge=0.18, center=P(cx, 48))
    for i in range(3):
        a.line([P(cx - 9 + i * 9, 44), P(cx - 8 + i * 9, 60)], R(1.0), PLATE_D[1])
    a.poly([P(cx - 9, 33), P(cx + 9, 33), P(cx + 7, 38), P(cx - 7, 38)], PLATE_D, base=0.44)
    a.ellipse(P(cx, 46), R(3.4), R(3.0), EYE, base=0.70, light=(-0.7, -0.8))
    a.glow(P(cx, 46)[0], P(cx, 46)[1], R(8), '#6ef0c8', strength=0.20, falloff=2.2)

    # shoulders: layered spiked pauldrons
    for s in (-1, 1):
        a.poly([P(cx + 12 * s, 33), P(cx + 25 * s, 37), P(cx + 26 * s, 49), P(cx + 14 * s, 50),
                P(cx + 11 * s, 43)], PLATE, base=0.44, light=(-0.8 * s, -0.9), bulge=0.16,
               center=P(cx + 19 * s, 42))
        a.poly([P(cx + 13 * s, 33), P(cx + 24 * s, 36), P(cx + 23 * s, 40), P(cx + 13 * s, 38)],
               PLATE_L, base=0.50)
        spike(a, P(cx + 22 * s, 38), P(cx + 33 * s, 24), R(4.6), PLATE_L, base_t=0.50)
        spike(a, P(cx + 17 * s, 36), P(cx + 22 * s, 21), R(3.6), PLATE, base_t=0.44)
        a.line([P(cx + 14 * s, 44), P(cx + 25 * s, 46)], R(1.0), PLATE_D[0])

    # arms
    for s in (-1, 1):
        a.limb(P(cx + 20 * s, 48), P(cx + 23 * s, 66), R(6.2), R(5.0), PLATE, light=(-0.7 * s, -0.5),
               base=0.40)
        a.limb(P(cx + 23 * s, 64), P(cx + 20 * s, 82), R(5.2), R(4.4), PLATE, light=(-0.7 * s, -0.5),
               base=0.40)
        a.ellipse(P(cx + 19.5 * s, 85), R(4.6), R(4.2), PLATE_L, base=0.44, light=(-0.7 * s, -0.7))
        for f in range(3):
            a.limb(P(cx + (17 + f * 1.8) * s, 84), P(cx + (16.2 + f * 1.8) * s, 89), R(1.1), R(0.9),
                   PLATE_L, light=(-0.7 * s, -0.6), base=0.46)

    # hood and mask
    a.limb(P(cx, 31), P(cx, 37), R(4.4), R(5.2), SKIN, light=(-0.5, -0.8), base=0.36)
    a.ellipse(P(cx, 24), R(9.0), R(10.6), SKIN, base=0.48, light=(-0.75, -0.9))
    a.poly([P(cx - 9.6, 26), P(cx - 9, 15), P(cx - 4, 9.5), P(cx, 8.6), P(cx + 4, 9.5), P(cx + 9, 15),
            P(cx + 9.6, 26), P(cx + 7, 22), P(cx + 4, 27), P(cx - 4, 27), P(cx - 7, 22)], CLOTH,
           base=0.44, light=(-0.8, -0.9), bulge=0.16, center=P(cx, 18))
    a.poly([P(cx - 8, 26), P(cx + 8, 26), P(cx + 6.4, 35), P(cx, 37.5), P(cx - 6.4, 35)], PLATE_D,
           base=0.30, light=(-0.6, -0.9))
    for s in (-1, 1):
        a.ellipse(P(cx + 3.2 * s, 27), R(1.9), R(1.2), EYE_HOT, base=0.98, light=(-0.6, -0.7))
        a.glow(P(cx + 3.2 * s, 27)[0], P(cx + 3.2 * s, 27)[1], R(6.5), '#6ef0c8', strength=0.34,
               falloff=1.9)
        # long ears poking out of the hood
        a.poly([P(cx + 8.4 * s, 20), P(cx + 17 * s, 11), P(cx + 19 * s, 14), P(cx + 10 * s, 26)],
               SKIN, base=0.52, light=(0.6 * s, -0.9))
        # hair tails
        a.limb(P(cx + 8 * s, 24), P(cx + 12 * s, 44), R(3.4), R(2.2), HAIR, light=(-0.6 * s, -0.5),
               base=0.36)
    # chains from the pauldron
    chains(a, P(cx + 22, 50)[0], P(cx + 22, 50)[1], P(cx + 22, 74)[1], 1)
    chains(a, P(cx - 22, 50)[0], P(cx - 22, 50)[1], P(cx - 22, 70)[1], -1)

    # Umbra Crescent on the right hand: heavy ring blade with a bright edge
    cxp, cyp = P(cx + 26, 74)
    crescent(a, cxp, cyp, R(22), R(5.2), 1)
    crescent(a, cxp, cyp, R(22), R(3.0), 1)
    a.glow(cxp, cyp, R(34), '#9ff0ff', strength=0.18, falloff=2.6)
    a.line([(cxp - R(22), cyp - R(1)), (cxp + R(22), cyp - R(1))], R(1.6), rgb('#c8f2ff'))

    a.rim('#b4a6e0', dx=-1 * k, dy=0, mix=0.42)
    a.rim('#161430', dx=1 * k, dy=0, mix=0.42)
    a.outline(OUTLINE, thickness=k)
    small = a.downsample(native, native).despeckle(1)
    small.outline(OUTLINE, thickness=1)
    return small.quantize(colors=colors)


if __name__ == '__main__':
    import sys
    out = sys.argv[1] if len(sys.argv) > 1 else '/tmp/maiev192.png'
    native = int(sys.argv[2]) if len(sys.argv) > 2 else 192
    art = build(native)
    art.save(out)
    print(out, native, 'colors:', art.colors_used())
