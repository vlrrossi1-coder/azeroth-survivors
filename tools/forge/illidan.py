"""Illidan Stormrage, 128x128 native.

Construction order: silhouette blocks, anatomy, cloth, armour, hair, fel tattoos,
blindfold and face, the two warglaives, rim light and outline. Everything is drawn
at 4x and averaged down to the native pixel grid before the palette is reduced.
"""

import math

import numpy as np

from artkit import Art, hue_ramp, rgb

SKIN = hue_ramp('#9468c4', steps=9, hue_up=0.018, hue_down=0.085, light=(0.40, 1.18))
SKIN_SH = hue_ramp('#63437f', steps=6, light=(0.40, 0.95))
HAIR = hue_ramp('#241a33', steps=8, hue_up=0.010, hue_down=0.035, light=(0.45, 1.15), sat_up=-0.08)
CLOTH = hue_ramp('#7a5340', steps=7, hue_up=0.030, hue_down=0.06, light=(0.40, 1.02))
CLOTH_D = hue_ramp('#4a3440', steps=6, light=(0.40, 1.0))
LEATHER = hue_ramp('#453026', steps=6, light=(0.42, 1.05))
STEEL = hue_ramp('#59617a', steps=8, hue_up=0.015, light=(0.42, 1.10))
STEEL_D = hue_ramp('#2e3446', steps=5, light=(0.40, 1.0))
GOLD = hue_ramp('#d0a94e', steps=8, light=(0.45, 1.12))
FEL = hue_ramp('#63e62c', steps=9, hue_up=0.010, hue_down=0.045, light=(0.50, 1.15))
FEL_D = hue_ramp('#2f7d19', steps=6, light=(0.42, 1.05))
FEL_HOT = [rgb('#d8ff8a'), rgb('#ecffb8'), rgb('#ffffff')]
BONE = hue_ramp('#c9b592', steps=5, light=(0.45, 1.1))
OUTLINE = '#170f24'


def offset_poly(pts, widths):
    left, right = [], []
    n = len(pts)
    for i in range(n):
        x, y = pts[i]
        if i == 0:
            dx, dy = pts[1][0] - x, pts[1][1] - y
        elif i == n - 1:
            dx, dy = x - pts[-2][0], y - pts[-2][1]
        else:
            dx, dy = pts[i + 1][0] - pts[i - 1][0], pts[i + 1][1] - pts[i - 1][1]
        ln = math.hypot(dx, dy) or 1.0
        nx, ny = -dy / ln, dx / ln
        left.append((x + nx * widths[i], y + ny * widths[i]))
        right.append((x - nx * widths[i], y - ny * widths[i]))
    return left + right[::-1]


def edge_line(pts, widths, side=1.0, shrink=0.55, push=0.0):
    n = len(pts)
    out = []
    for i in range(n):
        x, y = pts[i]
        if i == 0:
            dx, dy = pts[1][0] - pts[0][0], pts[1][1] - pts[0][1]
        elif i == n - 1:
            dx, dy = pts[-1][0] - pts[-2][0], pts[-1][1] - pts[-2][1]
        else:
            dx, dy = pts[i + 1][0] - pts[i - 1][0], pts[i + 1][1] - pts[i - 1][1]
        ln = math.hypot(dx, dy) or 1.0
        nx, ny = -dy / ln, dx / ln
        w = widths[i] * shrink + push
        out.append((x + nx * w * side, y + ny * w * side))
    return out


def blade(a, pts, widths, s, light=(-0.65, -0.75)):
    """A fel blade slice: dark spine, green body, hot inner edge."""
    a.poly(offset_poly(pts, [w * 1.18 for w in widths]), FEL_D, base=0.22, light=light)
    a.poly(offset_poly(pts, [w * 0.80 for w in widths]), FEL, base=0.58, light=light)
    inner = edge_line(pts, widths, side=1.0, shrink=0.42)
    a.line(inner, 1.5, rgb('#b6ff6a'))
    outer = edge_line(pts, widths, side=-1.0, shrink=0.72)
    a.line(outer, 1.2, rgb('#eaffc0'))
    tip = pts[-1]
    a.glow(tip[0], tip[1], 5, '#7cf03a', strength=0.22, falloff=2.2)


def warglaive(a, hx, hy, s):
    gy = hy
    a.glow(hx, gy, 22, '#5ce02a', strength=0.10, falloff=3.0)
    upper = [(hx + 1 * s, gy - 5), (hx + 5 * s, gy - 14), (hx + 11 * s, gy - 22), (hx + 19 * s, gy - 28),
             (hx + 27 * s, gy - 31), (hx + 33 * s, gy - 29)]
    uw = [3.6, 4.0, 3.8, 3.0, 1.9, 0.6]
    lower = [(hx + 1 * s, gy + 5), (hx + 7 * s, gy + 13), (hx + 15 * s, gy + 18), (hx + 24 * s, gy + 21),
             (hx + 31 * s, gy + 26), (hx + 34 * s, gy + 32)]
    lw = [3.8, 4.0, 3.4, 2.5, 1.5, 0.5]
    hook_u = [(hx + 9 * s, gy - 20), (hx + 5 * s, gy - 28), (hx + 1 * s, gy - 34)]
    hook_d = [(hx + 6 * s, gy + 12), (hx + 3 * s, gy + 21), (hx + 1 * s, gy + 28)]

    blade(a, lower, lw, s, light=(-0.5, 0.85))
    blade(a, upper, uw, s)

    # gold boss around the grip
    a.ellipse((hx, gy), 7.4, 7.4, GOLD, base=0.46, light=(-0.8, -0.7))
    a.ellipse((hx, gy), 5.0, 5.0, STEEL_D, base=0.44, light=(-0.8, -0.7))
    a.ellipse((hx, gy), 2.7, 3.0, FEL, base=0.72, light=(-0.7, -0.7))
    a.glow(hx, gy, 4.5, '#d4ff9a', strength=0.55, falloff=1.4)
    # grip
    a.limb((hx - 1.4 * s, gy - 8), (hx - 1.4 * s, gy + 8), 1.7, 1.7, LEATHER, light=(-0.7, -0.4), base=0.42)


def face(a, cx, cy):
    """Blindfolded face: brow, nose, cheeks, jaw, mouth, glowing eye slits."""
    k = 1.0
    a.ellipse((cx * k, (cy + 2) * k), 8.6 * k, 9.6 * k, SKIN, base=0.48, light=(-0.75, -0.8))
    # cheeks and jaw
    for s in (-1, 1):
        a.ellipse(((cx + 4.2 * s) * k, (cy + 5) * k), 4.0 * k, 4.0 * k, SKIN, base=0.44, light=(-0.8 * s, -0.5))
    a.ellipse((cx * k, (cy + 8.4) * k), 5.4 * k, 3.2 * k, SKIN, base=0.42, light=(-0.4, -0.9))
    # nose
    a.ellipse((cx * k, (cy + 4.2) * k), 1.9 * k, 3.0 * k, SKIN, base=0.62, light=(-0.9, -0.5))
    a.line([(cx * k, (cy + 2) * k), (cx * k, (cy + 6) * k)], 1.0 * k, rgb('#573c6f'))
    # mouth
    a.line([((cx - 2.6) * k, (cy + 8.6) * k), ((cx + 2.6) * k, (cy + 8.6) * k)], 1.0 * k, rgb('#6b3f57'))
    # blindfold
    a.poly([((cx - 9.4) * k, (cy - 1.6) * k), ((cx + 9.4) * k, (cy - 1.6) * k),
            ((cx + 8.6) * k, (cy + 1.8) * k), ((cx - 8.6) * k, (cy + 1.8) * k)],
           LEATHER, base=0.46, light=(-0.6, -0.9))
    a.line([((cx - 8.6) * k, (cy - 1.0) * k), ((cx + 8.6) * k, (cy - 1.0) * k)], 1.0 * k, rgb('#6a5b4a'))
    # cloth tails
    a.limb(((cx - 9.2) * k, (cy + 0.2) * k), ((cx - 15.5) * k, (cy + 3.4) * k), 1.1 * k, 0.7 * k, LEATHER,
           light=(-0.6, -0.6), base=0.44)
    a.limb(((cx + 9.2) * k, (cy + 0.2) * k), ((cx + 16) * k, (cy + 4.0) * k), 1.1 * k, 0.7 * k, LEATHER,
           light=(0.6, -0.6), base=0.44)
    # fel light through the cloth
    for s in (-1, 1):
        a.ellipse(((cx + 3.4 * s) * k, (cy + 0.4) * k), 2.0 * k, 0.8 * k, FEL_HOT, base=0.95, light=(-0.6, -0.6))
    a.glow(cx * k, cy * k, 7.0 * k, '#63e62c', strength=0.18, falloff=2.2)


def build(native=128, ss=None, detail=1.0):
    """detail scales the amount of micro decoration (hair strands, runes, rivets)."""
    ss = ss or max(2, 512 // max(64, native))
    a = Art(native, native, ss=ss)
    k = native / 128.0
    cx = 64.0

    def P(x, y):
        return (x * k, y * k)

    def R(r):
        return r * k

    # ground shadow
    a.ellipse(P(64, 121.5), R(31), R(6.0), hue_ramp('#0d0917', steps=3, light=(0.6, 0.9)), base=0.4)

    # hair behind the shoulders
    a.limb(P(64, 16), P(56, 44), R(9.5), R(9.0), HAIR, light=(-0.5, -0.6), base=0.34)
    a.limb(P(64, 16), P(72, 44), R(9.5), R(9.0), HAIR, light=(0.5, -0.6), base=0.32)
    a.limb(P(56, 40), P(52, 66), R(8.0), R(4.0), HAIR, light=(-0.5, -0.5), base=0.30)
    a.limb(P(72, 40), P(76, 66), R(8.0), R(4.0), HAIR, light=(0.5, -0.5), base=0.30)

    # legs
    for s in (-1, 1):
        a.limb(P(cx + 7.5 * s, 69), P(cx + 11 * s, 94), R(8.6), R(6.6), CLOTH, light=(-0.7 * s, -0.5), base=0.50)
        a.limb(P(cx + 11 * s, 93), P(cx + 12.5 * s, 114), R(6.4), R(4.4), CLOTH, light=(-0.7 * s, -0.5), base=0.46)
        for f in range(3):
            a.line([P(cx + (4 + f * 2.4) * s, 76 + f * 4), P(cx + (3 + f * 2.6) * s, 92 + f * 4)],
                   R(0.9), rgb('#3f2c2c'))
        a.limb(P(cx + 12.5 * s, 112), P(cx + 13 * s, 118), R(5.2), R(4.8), LEATHER, light=(-0.6 * s, -0.4),
               base=0.44)
        a.poly([P(cx + 6 * s, 116), P(cx + 7 * s, 122), P(cx + 20 * s, 122), P(cx + 19 * s, 115),
                P(cx + 13 * s, 113)], LEATHER, base=0.46, light=(-0.5, -0.9))
        for i in range(5):
            a.ellipse(P(cx + (6.4 + i * 2.8) * s, 112 + (i % 2) * 1.0), R(2.2), R(1.5), BONE, base=0.52,
                      light=(-0.5, -0.9))

    a.limb(P(64, 70), P(64, 100), R(2.2), R(1.4), CLOTH_D, light=(-0.4, -0.5), base=0.22)

    # pelvis, belt, loincloth
    a.ellipse(P(cx, 69), R(14.5), R(8.8), CLOTH_D, base=0.44, light=(-0.6, -0.8))
    a.poly([P(cx - 15.5, 62.5), P(cx + 15.5, 62.5), P(cx + 14, 67.5), P(cx - 14, 67.5)], LEATHER, base=0.44,
           light=(-0.5, -0.9))
    a.poly([P(cx - 4.6, 61.6), P(cx + 4.6, 61.6), P(cx + 3.6, 72), P(cx - 3.6, 72)], GOLD, base=0.52,
           light=(-0.7, -0.8))
    a.ellipse(P(cx, 66.4), R(2.6), R(2.6), GOLD, base=0.72, light=(-0.7, -0.7))
    a.glow(P(cx, 66.4)[0], P(cx, 66.4)[1], R(5), '#ffcf6a', strength=0.16, falloff=1.8)
    a.poly([P(cx - 7.5, 68), P(cx + 7.5, 68), P(cx + 9.5, 90), P(cx, 95), P(cx - 9.5, 90)], CLOTH, base=0.40,
           light=(-0.5, -0.9))
    a.line([P(cx, 70), P(cx - 1.2, 82), P(cx, 93)], R(1.0), rgb('#3b2828'))

    # torso
    a.poly([P(cx - 15, 43), P(cx - 17.5, 52), P(cx - 12.5, 62), P(cx + 12.5, 62), P(cx + 17.5, 52),
            P(cx + 15, 43), P(cx + 10, 38), P(cx - 10, 38)], SKIN, base=0.42, light=(-0.75, -0.7), bulge=0.22,
           center=P(cx, 50))
    for s in (-1, 1):
        a.ellipse(P(cx + 6.6 * s, 47.5), R(6.6), R(5.4), SKIN, base=0.52, light=(-0.8 * s, -0.7))
        a.ellipse(P(cx + 4.6 * s, 56.5), R(4.3), R(3.4), SKIN, base=0.48, light=(-0.8 * s, -0.6))
        a.ellipse(P(cx + 4.4 * s, 61.8), R(3.9), R(3.0), SKIN, base=0.45, light=(-0.8 * s, -0.6))
        a.ellipse(P(cx + 13.6 * s, 52), R(3.2), R(6.0), SKIN_SH, base=0.40, light=(-0.8 * s, -0.6))
    a.line([P(cx, 43), P(cx, 62)], R(0.8), rgb('#4e3468'))
    a.ellipse(P(cx, 43.5), R(9.5), R(2.2), SKIN_SH, base=0.20, light=(-0.5, -1.0))
    for s in (-1, 1):
        a.ellipse(P(cx + 12.5 * s, 47), R(3.4), R(7.0), SKIN_SH, base=0.22, light=(-0.9 * s, -0.4))
        a.ellipse(P(cx + 15.5 * s, 40), R(3.0), R(2.4), SKIN_SH, base=0.24, light=(-0.6, -0.9))

    # arms
    for s in (-1, 1):
        a.ellipse(P(cx + 17.5 * s, 44), R(8.2), R(8.4), SKIN, base=0.54, light=(-0.8 * s, -0.7))
        a.limb(P(cx + 19 * s, 46), P(cx + 23.5 * s, 66), R(6.4), R(4.8), SKIN, light=(-0.7 * s, -0.5), base=0.48)
        a.limb(P(cx + 23.5 * s, 65), P(cx + 25 * s, 84), R(5.0), R(3.9), SKIN, light=(-0.7 * s, -0.5), base=0.48)
        a.limb(P(cx + 14.5 * s, 48), P(cx + 20 * s, 62), R(1.1), R(1.0), SKIN_SH, light=(-0.6 * s, -0.4), base=0.24)
        a.ellipse(P(cx + 24.2 * s, 86), R(4.4), R(4.0), SKIN, base=0.52, light=(-0.7 * s, -0.6))
        a.limb(P(cx + 24 * s, 81), P(cx + 24.4 * s, 88), R(4.6), R(4.4), LEATHER, light=(-0.7, -0.4), base=0.38)
        # pauldron
        a.poly([P(cx + 12 * s, 37.5), P(cx + 24 * s, 39.5), P(cx + 25 * s, 48), P(cx + 13 * s, 47)],
               STEEL, base=0.46, light=(-0.7 * s, -0.9), bulge=0.18, center=P(cx + 18 * s, 43))
        a.line([P(cx + 13 * s, 41), P(cx + 24 * s, 42.5)], R(1.0), rgb('#20263a'))
        a.ellipse(P(cx + 19 * s, 43), R(2.2), R(2.2), FEL, base=0.66, light=(-0.7, -0.7))
        a.glow(P(cx + 19 * s, 43)[0], P(cx + 19 * s, 43)[1], R(4.5), '#63e62c', strength=0.22, falloff=1.8)

    # fel tattoos
    for s in (-1, 1):
        a.polyline([P(cx + 2.6 * s, 45), P(cx + 8 * s, 49), P(cx + 4.6 * s, 54), P(cx + 9 * s, 58)],
                   R(0.85), FEL, base=0.72)
        a.polyline([P(cx + 20 * s, 50), P(cx + 23 * s, 56), P(cx + 22 * s, 63)], R(0.8), FEL, base=0.70)
        a.polyline([P(cx + 22 * s, 69), P(cx + 24.6 * s, 75), P(cx + 23.6 * s, 82)], R(0.7), FEL, base=0.68)

    # neck and head
    a.limb(P(cx, 32), P(cx, 40), R(4.4), R(5.6), SKIN, light=(-0.5, -0.8), base=0.40)
    a.ellipse(P(cx, 23.5), R(9.0), R(10.8), SKIN, base=0.50, light=(-0.7, -0.9))
    for s in (-1, 1):
        a.poly([P(cx + 7.2 * s, 17), P(cx + 15.5 * s, 3.5), P(cx + 20.5 * s, 7.0), P(cx + 20.0 * s, 11.5),
                P(cx + 11 * s, 24)], SKIN, base=0.58, light=(0.7 * s, -0.9))
        a.poly([P(cx + 10 * s, 14), P(cx + 15 * s, 7), P(cx + 17.5 * s, 9), P(cx + 12 * s, 19)],
               SKIN_SH, base=0.36, light=(0.7 * s, -0.9))
    face(a, cx, 22)

    # hair: fringe, side locks, top knot
    a.limb(P(cx - 1, 12.5), P(cx - 4.5, 27), R(4.4), R(3.0), HAIR, light=(-0.6, -0.7), base=0.44)
    a.limb(P(cx + 1, 12.5), P(cx + 4.5, 27), R(4.0), R(2.6), HAIR, light=(0.6, -0.7), base=0.40)
    a.limb(P(cx - 7.5, 15), P(cx - 10, 34), R(3.4), R(2.2), HAIR, light=(-0.6, -0.6), base=0.40)
    a.limb(P(cx + 7.5, 15), P(cx + 10, 34), R(3.4), R(2.2), HAIR, light=(0.6, -0.6), base=0.38)
    a.ellipse(P(cx, 11.5), R(4.8), R(3.4), HAIR, base=0.56, light=(-0.6, -0.9))
    a.poly([P(cx - 1.7, 7.4), P(cx + 1.7, 7.4), P(cx + 1.7, 11.6), P(cx - 1.7, 11.6)], GOLD, base=0.58,
           light=(-0.7, -0.9))

    # warglaives
    warglaive(a, cx - 23.5, 87, -1)
    warglaive(a, cx + 23.5, 87, 1)

    # hands on the grips
    for s in (-1, 1):
        hx = cx + 24.4 * s
        a.ellipse(P(hx, 87), R(4.4), R(4.6), SKIN, base=0.54, light=(-0.7 * s, -0.7))
        for f in range(3):
            a.limb(P(hx + (2.6 - f * 1.6) * s, 84.6), P(hx + (2.8 - f * 1.6) * s, 89.4), R(1.1), R(0.9),
                   SKIN, light=(-0.7 * s, -0.6), base=0.52)
        a.limb(P(hx + 3.4 * s, 85.6), P(hx + 3.6 * s, 88.4), R(1.1), R(1.0), SKIN, light=(-0.7 * s, -0.5),
               base=0.50)
        a.glow(P(hx, 87)[0], P(hx, 87)[1], R(9), '#8dff4a', strength=0.20, falloff=2.0)

    # finishing at supersampled size, then native grid and palette
    a.rim('#a98fe0', dx=-1 * k, dy=0, mix=0.45)
    a.rim('#3b2c58', dx=1 * k, dy=0, mix=0.40)
    a.outline(OUTLINE, thickness=k)
    small = a.downsample(native, native)
    small = small.despeckle(1)
    small.outline(OUTLINE, thickness=1)
    small = small.quantize(colors=54)
    return small


if __name__ == '__main__':
    import sys
    out = sys.argv[1] if len(sys.argv) > 1 else '/tmp/illidan.png'
    native = int(sys.argv[2]) if len(sys.argv) > 2 else 256
    art = build(native)
    art.save(out)
    print(out, native, 'colors:', art.colors_used())
