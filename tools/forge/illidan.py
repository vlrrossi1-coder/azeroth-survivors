"""Illidan Stormrage, forged at 128, 192 or 256 px.

Rebuilt from scratch: real anatomy (shoulders, elbows, hands with fingers, hooves),
demon wings behind, ram horns, the blindfold with fel light, and above all the two
warglaives gripped in his hands instead of floating next to the body.
"""

import math

import numpy as np

from artkit import Art, hue_ramp, rgb
from scale import Scaled
from shapes import blade, spike

OUTLINE = '#120d1c'

SKIN = hue_ramp('#9468c4', steps=11, hue_up=0.018, hue_down=0.085, light=(0.28, 1.22))
SKIN_D = hue_ramp('#5f3f84', steps=7, light=(0.30, 1.0))
SKIN_L = hue_ramp('#c9a8e8', steps=8, light=(0.44, 1.20))
HAIR = hue_ramp('#2a1f3d', steps=9, hue_up=0.012, hue_down=0.040, light=(0.30, 1.16))
HAIR_L = hue_ramp('#5a4a8c', steps=7, light=(0.38, 1.16))
PANTS = hue_ramp('#6b4a2a', steps=10, hue_up=0.020, hue_down=0.060, light=(0.26, 1.16))
PANTS_D = hue_ramp('#3e2a18', steps=7, light=(0.28, 1.0))
LEATHER = hue_ramp('#4a3324', steps=8, light=(0.26, 1.10))
METAL = hue_ramp('#8d97ab', steps=10, light=(0.26, 1.26))
METAL_D = hue_ramp('#2b3247', steps=7, light=(0.30, 1.0))
GOLD = hue_ramp('#d8b04e', steps=10, light=(0.28, 1.26))
GOLD_D = hue_ramp('#7d6122', steps=6, light=(0.32, 1.0))
FEL = hue_ramp('#63e62c', steps=12, hue_up=0.010, hue_down=0.045, light=(0.42, 1.28))
FEL_HOT = [rgb('#d8ff8a'), rgb('#efffbe'), rgb('#ffffff')]
WING = hue_ramp('#33254e', steps=9, hue_up=0.014, hue_down=0.045, light=(0.24, 1.12))
WING_MEM = hue_ramp('#4a2f6e', steps=9, light=(0.26, 1.10))
HORN = hue_ramp('#5b4a6b', steps=10, light=(0.28, 1.22))
HORN_D = hue_ramp('#2a213a', steps=6, light=(0.30, 1.0))
TOOTH = hue_ramp('#e8e0cc', steps=8, light=(0.44, 1.18))


def paste(dst, src, dx, dy):
    """Composite a supersampled layer onto the canvas at an integer pixel offset."""
    a = np.zeros_like(dst.a)
    rgb = np.zeros_like(dst.rgb)
    H, W = a.shape
    x0 = max(0, dx)
    y0 = max(0, dy)
    x1 = min(W, W + dx)
    y1 = min(H, H + dy)
    if x1 <= x0 or y1 <= y0:
        return
    a[y0:y1, x0:x1] = src.a[y0 - dy:y1 - dy, x0 - dx:x1 - dx]
    rgb[y0:y1, x0:x1] = src.rgb[y0 - dy:y1 - dy, x0 - dx:x1 - dx]
    dst.blend(a, rgb)


def handglaive(a, s):
    hx, hy = 64 + 26 * s, 83
    warglaive(a, hx, hy, s)
    a.ellipse((hx, hy), 4.6, 4.2, LEATHER, base=0.50, light=(-0.7, -0.7))
    a.ellipse((hx, hy - 0.6), 3.4, 3.0, SKIN, base=0.56, light=(-0.7, -0.7))
    for i in range(3):
        dy = -2.4 + i * 2.4
        a.line([(hx - 3.6, hy + dy), (hx + 3.4, hy + dy + 0.3)], 1.0, SKIN[1])
    a.ellipse((hx - 1.4 * s, hy - 2.4), 1.6, 1.3, SKIN, base=0.66, light=(-0.8, -0.9))


def shadow(a):
    a.ellipse((64, 124), 26, 5.2, hue_ramp('#0a0812', steps=3, light=(0.6, 0.9)), base=0.42)


def hand(a, x, y, ang=1.5, r=3.9, spread=2.5, tone=0.54):
    a.ellipse((x, y), r * 0.94, r * 0.86, SKIN, base=tone, light=(-0.7, -0.7))
    for i in range(4):
        t = (i / 3.0 - 0.5) * 2.0
        ox = math.cos(ang + math.pi / 2) * t * spread
        oy = math.sin(ang + math.pi / 2) * t * spread
        a.limb((x + ox * 0.28, y + oy * 0.28),
               (x + ox + math.cos(ang) * r * 0.92, y + oy + math.sin(ang) * r * 0.92),
               1.2, 0.95, SKIN, base=tone + 0.10, light=(-0.7, -0.6))
    for i in range(3):
        t = ((i + 0.5) / 3.0 - 0.5) * 2.0
        ox = math.cos(ang + math.pi / 2) * t * spread
        oy = math.sin(ang + math.pi / 2) * t * spread
        a.limb((x + ox * 0.34, y + oy * 0.34),
               (x + ox + math.cos(ang) * r * 0.86, y + oy + math.sin(ang) * r * 0.86),
               0.5, 0.45, [SKIN[1]], base=0.95)


def wings(a):
    spans = {
        -1: [(50, 46), (36, 44), (24, 34), (20, 22), (30, 24), (33, 14), (41, 22), (48, 16),
             (51, 30), (56, 38)],
        1: [(78, 46), (92, 44), (104, 34), (108, 22), (98, 24), (95, 14), (87, 22), (80, 16),
            (77, 30), (72, 38)],
    }
    for s in (-1, 1):
        centre = (38, 30) if s < 0 else (90, 30)
        a.poly(spans[s], WING, base=0.32, light=(-0.85 * s, -0.75), bulge=0.12, center=centre)
        root = (54, 44) if s < 0 else (74, 44)
        for i in range(3):
            tip = ((28 + i * 6), 20 + i * 4) if s < 0 else ((100 - i * 6), 20 + i * 4)
            mid = ((root[0] + tip[0]) / 2 + 3 * s, (root[1] + tip[1]) / 2 - 3)
            a.polyline([root, mid, tip], 2.2, WING_MEM, base=0.44, taper=True,
                       light=(-0.8 * s, -0.8))
        a.line([root, (24, 34) if s < 0 else (104, 34)], 1.3, SKIN[2])
        a.line([root, (33, 15) if s < 0 else (95, 15)], 1.1, WING_MEM[7])
        a.glow((21 if s < 0 else 107), 24, 6, '#2f7d19', strength=0.10, falloff=2.0)


def legs(a, only=None):
    for s in ((-1, 1) if only is None else (only,)):
        a.limb((64 + 7 * s, 74), (64 + 8.5 * s, 96), 7.4, 6.0, PANTS, light=(-0.6 * s, -0.5),
               base=0.42)
        a.limb((64 + 8.5 * s, 94), (64 + 9.5 * s, 108), 6.0, 4.6, PANTS, light=(-0.6 * s, -0.5),
               base=0.40)
        a.ellipse((64 + 8.5 * s, 94), 5.8, 4.4, PANTS, base=0.50, light=(-0.7 * s, -0.7))
        for i in range(3):
            a.line([(64 + (4 + i * 1.4) * s, 80 + i * 5), (64 + (13 + i * 1.2) * s, 80 + i * 5)],
                   1.0, PANTS_D[2])
        a.limb((64 + 9.5 * s, 106), (64 + 10 * s, 114), 4.6, 4.0, SKIN, light=(-0.6 * s, -0.5),
               base=0.44)
        a.poly([(64 + 5 * s, 114), (64 + 3 * s, 122), (64 + 9 * s, 124), (64 + 15 * s, 121),
                (64 + 15 * s, 115)], HORN, base=0.46, light=(-0.5, -0.9))
        a.line([(64 + 6 * s, 118), (64 + 13 * s, 117)], 1.0, HORN_D[2])


def torso(a):
    a.poly([(52, 44), (76, 44), (79, 60), (75, 72), (64, 76), (53, 72), (49, 60)], SKIN,
           base=0.50, light=(-0.78, -0.85), bulge=0.20, center=(64, 56))
    for s in (-1, 1):
        a.ellipse((64 + 5.4 * s, 54), 4.8, 3.8, SKIN, base=0.58, light=(-0.7 * s, -0.85))
        a.ellipse((64 + 4.6 * s, 64), 3.6, 2.6, SKIN, base=0.46, light=(-0.7 * s, -0.85))
    a.line([(64, 47), (64, 72)], 1.0, SKIN_D[1])
    a.poly([(56, 45), (72, 45), (74, 50), (66, 53), (58, 50)], LEATHER, base=0.46,
           light=(-0.75, -0.9))
    a.poly([(52, 62), (76, 62), (75, 68), (64, 71), (53, 68)], LEATHER, base=0.48,
           light=(-0.7, -0.9))
    a.ellipse((64, 65), 3.4, 2.8, GOLD, base=0.58, light=(-0.7, -0.85))
    a.ellipse((64, 65), 1.5, 1.3, FEL[11], base=0.92)
    a.glow(64, 65, 8, '#63e62c', strength=0.24, falloff=2.0)
    for s in (-1, 1):
        a.poly([(52 + 6 * s, 72), (64 - 2 * s, 72), (64 - 1 * s, 84), (52 + 7 * s, 82)],
               PANTS, base=0.44, light=(-0.7, -0.85))
    # fel tattoos
    for i in range(4):
        t = i / 3.0
        a.line([(54 + t * 6, 47 + t * 14), (57 + t * 6, 50 + t * 14)], 1.0, FEL[10])
        a.line([(74 - t * 6, 47 + t * 14), (71 - t * 6, 50 + t * 14)], 1.0, FEL[10])
    a.line([(60, 57), (64, 60), (68, 57)], 1.0, FEL[11])


def arms(a, only=None):
    for s in ((-1, 1) if only is None else (only,)):
        a.ellipse((64 + 17 * s, 47), 7.0, 5.6, SKIN, base=0.54, light=(-0.8 * s, -0.85))
        a.limb((64 + 17 * s, 48), (64 + 23 * s, 64), 5.6, 4.6, SKIN, light=(-0.7, -0.5),
               base=0.46)
        a.ellipse((64 + 23 * s, 64), 4.6, 4.0, SKIN, base=0.54, light=(-0.7 * s, -0.7))
        a.limb((64 + 23 * s, 64), (64 + 26 * s, 79), 4.6, 3.7, SKIN, light=(-0.7, -0.5),
               base=0.46)
        for i in range(2):
            a.line([(64 + (24 + i * 1.2) * s, 70), (64 + (26 + i * 1.0) * s, 74)], 0.9, SKIN_D[2])
        a.poly([(64 + 21 * s, 56), (64 + 26 * s, 54), (64 + 27 * s, 62), (64 + 22 * s, 64)],
               LEATHER, base=0.46, light=(-0.8 * s, -0.85))


def warglaive(a, hx, hy, s):
    # a visible grip bar through the fist, so the weapon reads as held
    a.limb((hx - 0.6, hy - 7), (hx + 0.6, hy + 7), 2.4, 2.4, LEATHER, light=(-0.7, -0.6),
           base=0.40)
    a.limb((hx - 0.4, hy - 7), (hx + 0.4, hy + 7), 1.1, 1.1, METAL_D, light=(-0.7, -0.6),
           base=0.54)
    for dy in (-6.4, 6.4):
        a.ellipse((hx, hy + dy), 2.0, 1.5, GOLD, base=0.60, light=(-0.7, -0.85))
    up = [(hx + 0.4, hy - 6.4), (hx + 6 * s, hy - 11), (hx + 9.5 * s, hy - 19),
          (hx + 8 * s, hy - 27)]
    blade(a, up, [2.9, 3.1, 2.4, 0.9], [FEL[0]], FEL, hot_a='#eaffc0', hot_b='#b6ff6a',
          glow_col='#63e62c', glow_r=7, glow_str=0.24, base_body=0.62)
    down = [(hx + 0.4, hy + 6.4), (hx + 5.6 * s, hy + 11), (hx + 8 * s, hy + 18),
            (hx + 5.6 * s, hy + 24)]
    blade(a, down, [2.6, 2.4, 1.8, 0.7], [FEL[1]], FEL, hot_a='#eaffc0', hot_b='#b6ff6a',
          glow_col='#63e62c', glow_r=6, glow_str=0.20, base_body=0.58)
    a.glow(hx + 0.4 * s, hy, 10, '#63e62c', strength=0.22, falloff=2.1)
    return (hx, hy)


def head(a):
    # hair sits behind the face: mass first, face on top, fringe last
    a.ellipse((64, 25), 10.8, 11.6, HAIR, base=0.32, light=(-0.7, -0.9))
    for s in (-1, 1):
        a.limb((64 + 9.6 * s, 22), (64 + 11.8 * s, 46), 4.4, 3.0, HAIR, light=(-0.6 * s, -0.5),
               base=0.38)
        a.limb((64 + 11.6 * s, 44), (64 + 12.6 * s, 60), 3.0, 1.8, HAIR, light=(-0.6 * s, -0.5),
               base=0.34)

    a.limb((64, 34), (64, 41), 4.4, 5.2, SKIN, light=(-0.5, -0.8), base=0.32)
    a.ellipse((64, 26), 8.8, 9.8, SKIN, base=0.54, light=(-0.78, -0.92))
    a.ellipse((64, 30.4), 6.6, 3.2, SKIN, base=0.60, light=(-0.6, -0.9))
    a.ellipse((64, 21.6), 7.2, 2.8, SKIN, base=0.60, light=(-0.7, -0.95))
    for s in (-1, 1):
        a.ellipse((64 + 5.6 * s, 24.4), 2.6, 2.0, SKIN_D, base=0.54)
        a.ellipse((64 + 5.6 * s, 24.4), 3.4, 1.5, FEL, base=0.88)
        a.ellipse((64 + 5.6 * s, 24.4), 2.1, 0.8, FEL_HOT, base=0.98)
        a.glow(64 + 5.6 * s, 24.4, 9, '#63e62c', strength=0.36, falloff=1.9)
        a.poly([(64 + 8.2 * s, 24), (64 + 17.8 * s, 15.2), (64 + 18.8 * s, 18.8),
                (64 + 9.2 * s, 28.4)], SKIN, base=0.58, light=(0.6 * s, -0.9))
        a.line([(64 + 9.0 * s, 24.6), (64 + 16.8 * s, 17.4)], 0.9, SKIN_D[1])
    a.poly([(56, 25.4), (72, 25.4), (71, 28.6), (57, 28.6)], HAIR, base=0.20, light=(-0.7, -0.9))
    a.line([(57.4, 27.0), (70.6, 27.0)], 1.0, FEL[6])
    a.ellipse((64, 32.4), 2.0, 1.4, SKIN, base=0.64, light=(-0.8, -0.9))
    a.line([(64, 30.8), (64, 33.4)], 0.9, SKIN_D[1])
    a.line([(61, 35.4), (67, 35.4)], 1.0, SKIN_D[0])
    a.poly([(55.4, 19.4), (57.0, 12.6), (64, 9.4), (71.0, 12.6), (72.6, 19.4), (68.0, 15.0),
            (64, 16.6), (60.0, 15.0)], HAIR, base=0.46, light=(-0.7, -0.9), bulge=0.14,
           center=(64, 14))
    a.line([(58.6, 13.8), (64, 11.4), (69.4, 13.8)], 1.0, HAIR_L[5])
    # ram horns: one clean sweep back on each side, ribbed, equal on both sides
    for s in (-1, 1):
        horn = [(64 + 6.0 * s, 17.4), (64 + 10.4 * s, 12.4), (64 + 13.4 * s, 6.6),
                (64 + 18.4 * s, 3.2), (64 + 23.6 * s, 3.6)]
        a.polyline(horn, 3.2, [HORN_D[0]], base=0.95, taper=True)
        a.polyline(horn, 2.2, HORN, base=0.58, taper=True, light=(-0.6 * s, -0.95))
        for t in (0.26, 0.5, 0.74):
            hx2 = 64 + (6.0 + t * 17.6) * s
            hy2 = 17.4 - t * 13.8
            a.line([(hx2 - 1.5, hy2 + 1.1), (hx2 + 1.5, hy2 - 1.1)], 0.8, HORN_D[1])


def build(native=256, ss=None, colors=56, pose=None):
    pose = pose or {}
    k = native / 128.0
    ss = ss or max(2, int(round(1024.0 / max(64, native))))
    a = Art(native, native, ss=ss)
    shadow(Scaled(a, k))

    def part(fn, args, dx, dy):
        art = Art(native, native, ss=ss)
        fn(Scaled(art, k), *args)
        paste(a, art, int(round(dx * k * ss)), int(round(dy * k * ss)))

    part(wings, (), 0, pose.get('wing', 0.0))
    for s in (-1, 1):
        key = 'legA' if s < 0 else 'legB'
        part(legs, (s,), pose.get(key + 'x', 0.0), pose.get(key, 0.0))
    part(torso, (), pose.get('lean', 0.0) * 0.4, pose.get('bob', 0.0))
    for s in (-1, 1):
        key = 'armA' if s < 0 else 'armB'
        part(arms, (s,), 0, pose.get(key, 0.0))
        part(handglaive, (s,), 0, pose.get(key, 0.0))
    part(head, (), pose.get('lean', 0.0) * 0.5, pose.get('bob', 0.0) * 1.2)

    a.rim('#c9a8e8', dx=-1 * k, dy=0, mix=0.34)
    a.rim('#241a3a', dx=1 * k, dy=0, mix=0.40)
    a.outline(OUTLINE, thickness=max(1, int(round(k))))
    small = a.downsample(native, native).despeckle(1)
    small.outline(OUTLINE, thickness=1)
    return small.quantize(colors=colors)


if __name__ == '__main__':
    import sys
    out = sys.argv[1] if len(sys.argv) > 1 else '/tmp/illidan.png'
    native = int(sys.argv[2]) if len(sys.argv) > 2 else 256
    art = build(native)
    art.save(out)
    print(out, native, 'colors:', art.colors_used())
