"""Xavius, Signore dell'Incubo, 192x192 native.

A satyr: digitigrade goat legs with cloven hooves, matted fur, a horned skull and
fel fire in the eye sockets, twin curse blades held low. Built with the same
layered pipeline as the other champions, drawn at 128 units and scaled.
"""

import math

from artkit import Art, hue_ramp, rgb
from shapes import blade, offset_poly, spike

SKIN = hue_ramp('#6e5a8e', steps=9, hue_up=0.018, hue_down=0.070, light=(0.34, 1.14))
SKIN_D = hue_ramp('#43355c', steps=7, light=(0.32, 1.0))
FUR = hue_ramp('#2f2a40', steps=8, light=(0.34, 1.10))
FUR_D = hue_ramp('#1a1728', steps=6, light=(0.30, 1.0))
HORN = hue_ramp('#c8bda8', steps=8, light=(0.44, 1.16))
HORN_D = hue_ramp('#7a7263', steps=6, light=(0.34, 1.0))
HOOF = hue_ramp('#2a2434', steps=6, light=(0.36, 1.02))
KILT = hue_ramp('#5b2a3c', steps=9, hue_up=0.015, hue_down=0.055, light=(0.30, 1.12))
KILT_D = hue_ramp('#331727', steps=6, light=(0.30, 1.0))
PLATE = hue_ramp('#3a4a5c', steps=8, hue_up=0.012, hue_down=0.05, light=(0.34, 1.14))
PLATE_L = hue_ramp('#7c8fa4', steps=7, light=(0.42, 1.14))
FEL = hue_ramp('#7cf03a', steps=10, hue_up=0.010, hue_down=0.030, light=(0.50, 1.26))
FEL_HOT = [rgb('#dcffb0'), rgb('#f4ffe0'), rgb('#ffffff')]
OUTLINE = '#0c0a14'


def xav(a, cx, y):
    return (cx, y)


def hoof(a, cx, cy, side):
    a.poly([(cx - 6.6, cy - 5), (cx + 6.6, cy - 5), (cx + 8.0, cy + 5), (cx + 1.0, cy + 5.8),
            (cx - 1.0, cy + 5.8), (cx - 8.0, cy + 5)], HOOF, base=0.44,
           light=(-0.6 * side, -0.9), bulge=0.12, center=(cx, cy))
    a.line([(cx - 0.7, cy - 5), (cx - 0.7, cy + 5)], 1.1, rgb('#0a0810'))
    a.poly([(cx - 7.0, cy + 3.0), (cx + 7.0, cy + 3.0), (cx + 6.2, cy + 5.8),
            (cx - 6.2, cy + 5.8)], FUR_D, base=0.30)


def legs(a, cx, k_side):
    for s in (-1, 1):
        hip = (cx + 10 * s, 76)
        knee = (cx + 12 * s, 96)
        ankle = (cx + 10 * s, 108)
        a.limb(hip, knee, 11.0, 7.4, FUR, light=(-0.6 * s, -0.5), base=0.40)
        a.limb(knee, ankle, 6.4, 4.4, FUR, light=(-0.6 * s, -0.5), base=0.36)
        a.ellipse((cx + 12 * s, 94), 7.0, 6.2, SKIN_D, base=0.34, light=(-0.6 * s, -0.8))
        for i in range(3):
            a.line([(cx + (8.4 + i * 1.4) * s, 84), (cx + (9.6 + i * 1.6) * s, 90)], 1.1,
                   FUR_D[0])
        hoof(a, cx + 10.6 * s, 114, s)


def mantle(a, cx):
    a.poly([(cx - 20, 44), (cx - 12, 38), (cx, 34), (cx + 12, 38), (cx + 20, 44),
            (cx + 15, 50), (cx, 46), (cx - 15, 50)], FUR, base=0.36,
           light=(-0.8, -0.9), bulge=0.12, center=(cx, 42))
    for i in range(5):
        x = cx - 14 + i * 7
        a.limb((x, 46), (x + (i - 2) * 1.6, 55), 2.6, 1.2, FUR_D, base=0.30)
    a.polyline([(cx - 18, 45), (cx, 38), (cx + 18, 45)], 1.2, FUR_D[1], base=0.5)


def tail(a, cx):
    pts = [(cx - 6, 84), (cx - 18, 90), (cx - 26, 84), (cx - 30, 74)]
    for i in range(len(pts) - 1):
        a.limb(pts[i], pts[i + 1], 3.6 - i * 0.7, 3.0 - i * 0.7, FUR, base=0.34,
               light=(-0.7, -0.6))
    a.poly([(cx - 30, 78), (cx - 36, 72), (cx - 30, 68), (cx - 26, 72)], FUR_D, base=0.42,
           light=(-0.8, -0.9))


def torso(a, cx):
    a.poly([(cx - 17, 44), (cx - 21, 60), (cx - 16, 78), (cx + 16, 78), (cx + 21, 60),
            (cx + 17, 44), (cx + 10, 36), (cx - 10, 36)], SKIN, base=0.46,
           light=(-0.8, -0.9), bulge=0.20, center=(cx, 56))
    a.ellipse((cx - 8.2, 54), 6.8, 5.6, SKIN, base=0.56, light=(-0.8, -0.9))
    a.ellipse((cx + 8.2, 54), 6.8, 5.6, SKIN, base=0.52, light=(0.8, -0.9))
    a.poly([(cx - 2, 46), (cx + 2, 46), (cx + 1.4, 72), (cx - 1.4, 72)], SKIN_D, base=0.34)
    for r in range(3):
        a.polyline([(cx - 11, 60 + r * 4.2), (cx + 11, 59 + r * 4.2)], 1.1, SKIN_D, base=0.55)
    a.polyline([(cx - 10, 50), (cx - 4, 64), (cx + 6, 68)], 1.0, FEL, base=0.72)
    a.glow(cx, 58, 16, '#7cf03a', strength=0.12, falloff=2.4)


def kilt(a, cx):
    a.poly([(cx - 16, 74), (cx + 16, 74), (cx + 20, 96), (cx + 8, 90), (cx, 100),
            (cx - 8, 90), (cx - 20, 96)], KILT, base=0.38, light=(-0.8, -0.7),
           bulge=0.10, center=(cx, 82))
    for i in range(4):
        x = cx - 9 + i * 6
        a.line([(x, 74), (x + (i - 1.5) * 1.6, 92)], 1.0, KILT_D[0])
    a.poly([(cx - 17, 71), (cx + 17, 71), (cx + 17, 77), (cx - 17, 77)], PLATE, base=0.40)
    a.ellipse((cx, 74), 6.0, 4.6, PLATE_L, base=0.52, light=(-0.7, -0.9))


def head(a, cx):
    a.limb((cx, 32), (cx, 42), 5.6, 6.6, SKIN, base=0.40, light=(-0.6, -0.8))
    a.poly([(cx - 9, 22), (cx - 11, 30), (cx - 7, 38), (cx + 7, 38), (cx + 11, 30),
            (cx + 9, 22), (cx, 17)], SKIN, base=0.48, light=(-0.8, -0.9), bulge=0.16,
           center=(cx, 28))
    a.poly([(cx - 4.6, 32), (cx + 4.6, 32), (cx + 3.4, 37), (cx - 3.4, 37)], SKIN_D,
           base=0.40, light=(-0.7, -0.9))
    a.polyline([(cx - 3.4, 34), (cx + 3.4, 34)], 0.8, rgb('#20180f'), base=0.8)
    for s in (-1, 1):
        a.ellipse((cx + 3.0 * s, 27), 2.2, 1.8, FEL_HOT, base=0.95)
        a.glow(cx + 3.0 * s, 27, 6, '#7cf03a', strength=0.34, falloff=1.9)
        # long curved horns sweeping back
        pts = [(cx + 5.4 * s, 22), (cx + 10 * s, 16), (cx + 13 * s, 8), (cx + 13.5 * s, 1)]
        for i in range(len(pts) - 1):
            a.limb(pts[i], pts[i + 1], 4.4 - i * 1.1, 3.2 - i * 1.0, HORN,
                   base=0.52 + i * 0.06, light=(-0.6 * s, -0.9))
        a.line(pts, 0.9, HORN_D[0])
        # pointed ears
        a.poly([(cx + 6.6 * s, 26), (cx + 12 * s, 20), (cx + 9.4 * s, 29)], SKIN, base=0.52,
               light=(0.8 * s, -0.8))
    # mane between the horns
    a.poly([(cx - 7, 19), (cx + 7, 19), (cx + 4, 9), (cx, 13), (cx - 4, 9)], FUR, base=0.40,
           light=(-0.7, -0.9))


def arms(a, cx, side):
    s = side
    a.ellipse((cx + 17 * s, 46), 8.0, 7.0, PLATE, base=0.44, light=(-0.7 * s, -0.9))
    spike(a, (cx + 18 * s, 42), (cx + 24 * s, 30), 5.4, PLATE_L, base_t=0.52,
          light=(-0.6 * s, -0.9))
    spike(a, (cx + 14 * s, 44), (cx + 10 * s, 30), 4.4, PLATE_L, base_t=0.48)
    a.limb((cx + 16 * s, 52), (cx + 22 * s, 66), 6.6, 5.2, SKIN, light=(-0.7 * s, -0.5),
           base=0.44)
    a.limb((cx + 22 * s, 66), (cx + 20 * s, 78), 5.2, 4.2, SKIN, base=0.40)
    a.ellipse((cx + 20 * s, 79), 5.2, 4.6, SKIN_D, base=0.46, light=(-0.7 * s, -0.8))
    for f in range(3):
        a.polyline([(cx + (16 + f * 1.6) * s, 82), (cx + (17 + f * 2) * s, 87)], 1.0,
                   HORN, base=0.62)


def cursed_blade(a, ax, ay, side, k):
    """Curva lama del Fel che punta a terra."""
    pts = [(ax, ay), (ax + 10 * side, ay + 10), (ax + 15 * side, ay + 26), (ax + 8 * side, ay + 34)]
    widths = [3.4, 3.0, 2.2, 0.6]
    blade(a, pts, widths, SKIN_D, FEL, hot_a='#f4ffe0', hot_b='#b6ff6a',
          light=(-0.6 * side, -0.9), base_dark=0.26, base_body=0.62,
          glow_col='#7cf03a', glow_r=7, glow_str=0.26)
    a.ellipse((ax, ay - 1), 3.6, 2.6, PLATE_L, base=0.52, light=(-0.7, -0.9))


def build(native=192, ss=None, colors=64):
    ss = ss or max(2, 640 // max(64, native))
    a = Art(native, native, ss=ss)
    k = native / 128.0
    cx = 64.0

    def P(x, y):
        return (x * k, y * k)

    def R(r):
        return r * k

    a.ellipse(P(64, 122), R(28), R(5.5), hue_ramp('#08060e', steps=3, light=(0.6, 0.9)),
              base=0.38)

    inner = Art(native, native, ss=ss)
    tail(inner, cx)
    legs(inner, cx, k)
    torso(inner, cx)
    mantle(inner, cx)
    kilt(inner, cx)
    head(inner, cx)
    arms(inner, cx, -1)
    arms(inner, cx, 1)
    cursed_blade(inner, 30, 72, -1, k)
    cursed_blade(inner, 98, 72, 1, k)

    a.blend(inner.a, inner.rgb)
    a.rim('#c8a8e0', dx=-1 * k, dy=0, mix=0.40)
    a.rim('#141024', dx=1 * k, dy=0, mix=0.44)
    a.outline(OUTLINE, thickness=k)
    small = a.downsample(native, native).despeckle(1)
    small.outline(OUTLINE, thickness=1)
    return small.quantize(colors=colors)


if __name__ == '__main__':
    import sys
    out = sys.argv[1] if len(sys.argv) > 1 else '/tmp/xavius192.png'
    native = int(sys.argv[2]) if len(sys.argv) > 2 else 192
    art = build(native)
    art.save(out)
    print(out, native, 'colors:', art.colors_used())
