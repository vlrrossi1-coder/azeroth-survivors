"""Three more champions at 192 px: Malfurion, Thrall and Varian.

Authored on the shared 128 unit grid and scaled by `Scaled`, so proportions stay
identical to the rest of the roster while the boss fills a 192 px canvas.
"""

import math

from artkit import Art, hue_ramp, rgb
from scale import Scaled
from shapes import blade, spike

OUTLINE = '#0e0c16'

ELF = hue_ramp('#7d5f9e', steps=10, hue_up=0.018, hue_down=0.070, light=(0.26, 1.20))
ELF_D = hue_ramp('#4a3468', steps=6, light=(0.34, 1.0))
MOSS_HAIR = hue_ramp('#3f8f78', steps=10, hue_up=0.012, hue_down=0.055, light=(0.26, 1.20))
BEARD = hue_ramp('#a8bfa6', steps=9, light=(0.42, 1.14))
LEATHER = hue_ramp('#6b4a2a', steps=10, light=(0.26, 1.16))
LEATHER_D = hue_ramp('#3e2a18', steps=6, light=(0.34, 1.0))
CLOTH = hue_ramp('#2f6b45', steps=8, light=(0.36, 1.10))
ANTLER = hue_ramp('#9c8060', steps=9, light=(0.46, 1.14))
ANTLER_D = hue_ramp('#5c4a34', steps=6, light=(0.34, 1.0))
FEATHER = hue_ramp('#463227', steps=9, light=(0.22, 1.12))
FEATHER_L = hue_ramp('#a68c66', steps=10, light=(0.32, 1.22))
NATURE = hue_ramp('#7fdc5a', steps=8, light=(0.52, 1.18))
NATURE_HOT = [rgb('#d8ffb0'), rgb('#eeffd8'), rgb('#ffffff')]

ORC = hue_ramp('#5f8f4a', steps=10, hue_up=0.014, hue_down=0.070, light=(0.24, 1.20))
ORC_D = hue_ramp('#33502a', steps=6, light=(0.34, 1.0))
BLACK_HAIR = hue_ramp('#241f2c', steps=8, hue_up=0.015, hue_down=0.05, light=(0.42, 1.12))
PLATE = hue_ramp('#3b4256', steps=10, hue_up=0.015, hue_down=0.070, light=(0.22, 1.26))
PLATE_L = hue_ramp('#7f8ba4', steps=10, light=(0.30, 1.20))
STEEL = hue_ramp('#96a0b4', steps=10, light=(0.28, 1.26))
DARKSTEEL = hue_ramp('#242a3a', steps=6, light=(0.36, 1.0))
GOLD = hue_ramp('#c9a247', steps=10, light=(0.30, 1.24))
GOLD_D = hue_ramp('#7d6122', steps=6, light=(0.34, 1.0))
FUR = hue_ramp('#5a4632', steps=8, light=(0.38, 1.06))
FUR_L = hue_ramp('#a4aeba', steps=10, light=(0.32, 1.20))
DEEP_BLUE = hue_ramp('#22407a', steps=8, light=(0.34, 1.12))
LIGHTNING = hue_ramp('#9ed8ff', steps=8, light=(0.52, 1.20))
STORM_HOT = [rgb('#d8f4ff'), rgb('#f0fdff'), rgb('#ffffff')]
TUSK = hue_ramp('#e4dcc4', steps=7, light=(0.48, 1.12))
EYE_BLUE = [rgb('#5ea8ff'), rgb('#a8d8ff'), rgb('#eaf8ff')]
BLUE_RIM = rgb('#5a6a8e')

SKIN = hue_ramp('#d8a882', steps=10, hue_up=0.020, hue_down=0.070, light=(0.30, 1.22))
BROWN_HAIR = hue_ramp('#5a3a22', steps=9, light=(0.40, 1.14))
CAPE_RED = hue_ramp('#a02a2a', steps=10, hue_up=0.012, hue_down=0.055, light=(0.22, 1.14))
CAPE_RED_D = hue_ramp('#5f1616', steps=6, light=(0.34, 1.0))
HOLY = hue_ramp('#ffd98a', steps=8, light=(0.52, 1.20))
VOID = hue_ramp('#b070e0', steps=8, light=(0.46, 1.18))
EYE_WHITE = [rgb('#c8d4e4'), rgb('#e8eef8'), rgb('#ffffff')]


def shadow(a, w=30, h=5.6):
    a.ellipse((64, 123), w, h, hue_ramp('#0a0812', steps=3, light=(0.6, 0.9)), base=0.4)


def sblade(a, pts, ws, *args, **kw):
    blade(a, pts, [w * a.k for w in ws], *args, **kw)


def sspike(a, base, tip, w, ramp, **kw):
    spike(a, base, tip, w * a.k, ramp, **kw)


CONTACT = rgb('#100c18')


def ao(a, mask, strength=0.34):
    a.blend(mask * strength, CONTACT)


def rrect(cx, cy, w, h, ang=0.0):
    ca, sa = math.cos(ang), math.sin(ang)
    return [(cx + x * ca - y * sa, cy + x * sa + y * ca)
            for x, y in ((-w / 2.0, -h / 2.0), (w / 2.0, -h / 2.0),
                         (w / 2.0, h / 2.0), (-w / 2.0, h / 2.0))]


def hand(a, x, y, ramp, ang=0.0, r=3.6, spread=2.4, fingers=4, tone=0.54):
    a.ellipse((x, y), r * 0.92, r * 0.84, ramp, base=tone, light=(-0.7, -0.7))
    for i in range(fingers):
        t = (i / float(fingers - 1) - 0.5) * 2.0
        ox = math.cos(ang + math.pi / 2) * t * spread
        oy = math.sin(ang + math.pi / 2) * t * spread
        a.limb((x + ox * 0.30, y + oy * 0.30),
               (x + ox + math.cos(ang) * r * 0.95, y + oy + math.sin(ang) * r * 0.95),
               1.15, 0.90, ramp, base=tone + 0.10, light=(-0.7, -0.6))
    for i in range(fingers - 1):
        t = ((i + 0.5) / (fingers - 1.0) - 0.5) * 2.0
        ox = math.cos(ang + math.pi / 2) * t * spread
        oy = math.sin(ang + math.pi / 2) * t * spread
        a.limb((x + ox * 0.36, y + oy * 0.36),
               (x + ox + math.cos(ang) * r * 0.88, y + oy + math.sin(ang) * r * 0.88),
               0.45, 0.40, [ramp[0]], base=0.95)
    a.ellipse((x - math.cos(ang) * r * 0.7, y - math.sin(ang) * r * 0.7), r * 0.42, r * 0.34,
              ramp, base=tone + 0.16, light=(-0.8, -0.8))


def feather(a, x, y, ang, ln, wd, ramp, spine=None):
    dx, dy = math.cos(ang) * ln, math.sin(ang) * ln
    nx, ny = -dy / ln, dx / ln
    a.limb((x, y), (x + dx, y + dy), wd * 0.52, wd * 0.16, ramp, base=0.40, light=(-0.7, -0.9))
    vane = [(x + dx * 0.14, y + dy * 0.14),
            (x + dx * 0.42 + nx * wd, y + dy * 0.42 + ny * wd),
            (x + dx * 0.94, y + dy * 0.94),
            (x + dx * 0.42 - nx * wd, y + dy * 0.42 - ny * wd)]
    a.poly(vane, ramp, base=0.52, light=(-0.7, -0.90), bulge=0.10, center=(x + dx * 0.5, y + dy * 0.5))
    a.line([(x + dx * 0.10, y + dy * 0.10), (x + dx * 0.88, y + dy * 0.88)], 0.8,
           spine if spine is not None else ramp[6])
    a.line([(x + dx * 0.34 + nx * wd * 0.55, y + dy * 0.34 + ny * wd * 0.55),
            (x + dx * 0.62 + nx * wd * 0.30, y + dy * 0.62 + ny * wd * 0.30)], 0.7, ramp[1])


# --------------------------------------------------------------------------- #
# Malfurion Stormrage — the Archdruid
# --------------------------------------------------------------------------- #
def malfurion(a):
    cx = 64.0
    shadow(a, 31, 5.6)

    # feathered mantle: a dark base, then a fan of individual feathers
    a.poly([(cx - 20, 38), (cx, 30), (cx + 20, 38), (cx + 29, 58), (cx + 27, 88),
            (cx + 15, 104), (cx, 108), (cx - 15, 104), (cx - 27, 88), (cx - 29, 58)],
           FEATHER, base=0.24, light=(-0.85, -0.55), bulge=0.10, center=(cx, 68))
    for s in (-1, 1):
        for i in range(4):
            base_ang = math.radians(-40 + i * 30)
            ang = base_ang if s > 0 else math.pi - base_ang
            feather(a, cx + 15 * s, 42 + i * 8.4, ang, 16.5 - i * 2.2, 3.6 - i * 0.35,
                    FEATHER_L if i % 2 == 0 else FEATHER)
        for i in range(3):
            base_ang = math.radians(-72 + i * 22)
            ang = base_ang if s > 0 else math.pi - base_ang
            feather(a, cx + 8 * s, 34 + i * 3.4, ang, 9.0 - i * 1.2, 2.4, FEATHER_L)

    ao(a, a.ellipse((cx, 66), 20, 9, FEATHER, base=0.3), 0.42)
    for s in (-1, 1):
        a.line([(cx - 21 * s, 44), (cx - 27 * s, 62), (cx - 25 * s, 88)], 1.0, FEATHER_L[7])

    # legs: bare thighs, wrapped shins, low boots
    for s in (-1, 1):
        a.limb((cx + 8 * s, 80), (cx + 9 * s, 102), 7.6, 6.0, ELF, light=(-0.6 * s, -0.5), base=0.40)
        a.ellipse((cx + 9 * s, 100), 6.0, 4.8, ELF, base=0.48, light=(-0.7 * s, -0.7))
        a.limb((cx + 9 * s, 100), (cx + 10 * s, 118), 6.0, 4.2, LEATHER, light=(-0.6 * s, -0.5),
               base=0.40)
        for i in range(3):
            a.line([(cx + (4.6 + i * 1.2) * s, 104 + i * 4.0), (cx + (14.0 + i * 1.0) * s, 104 + i * 4.0)],
                   1.1, LEATHER[6])
        a.poly([(cx + 3.4 * s, 120), (cx + 3.4 * s, 124), (cx + 16.6 * s, 124), (cx + 16.6 * s, 118),
                (cx + 10 * s, 116)], LEATHER_D, base=0.44, light=(-0.5, -0.9))
        a.line([(cx + 5 * s, 121), (cx + 15.6 * s, 121)], 1.0, LEATHER[5])

    # leaf plate skirt
    for i in range(5):
        t = (i - 2) / 2.0
        px = cx + t * 11.5
        a.poly([(px - 5.2, 72), (px + 5.2, 72), (px + 4.4, 86 + abs(t) * 3), (px, 90),
                (px - 4.4, 86 + abs(t) * 3)], CLOTH, base=0.44, light=(-0.7, -0.85),
               bulge=0.10, center=(px, 80))
        a.line([(px, 74), (px, 88)], 0.9, CLOTH[6])

    # bare chest with a narrow harness
    a.poly([(cx - 12.5, 42), (cx + 12.5, 42), (cx + 14, 58), (cx + 10.5, 72), (cx, 75),
            (cx - 10.5, 72), (cx - 14, 58)], ELF, base=0.48, light=(-0.75, -0.85), bulge=0.18,
           center=(cx, 56))
    for s in (-1, 1):
        a.ellipse((cx + 5.2 * s, 52), 4.6, 3.6, ELF, base=0.56, light=(-0.7 * s, -0.85))
        a.ellipse((cx + 5.2 * s, 63), 3.6, 2.6, ELF, base=0.44, light=(-0.7 * s, -0.85))
    a.line([(cx, 45), (cx, 71)], 1.0, ELF_D[1])
    a.poly([(cx - 13, 43), (cx - 9.4, 42), (cx + 8.4, 68), (cx + 4.6, 71)], LEATHER, base=0.48,
           light=(-0.7, -0.85))
    a.poly([(cx + 13, 43), (cx + 9.4, 42), (cx - 8.4, 68), (cx - 4.6, 71)], LEATHER, base=0.44,
           light=(-0.7, -0.85))
    a.ellipse((cx, 56), 3.2, 3.0, GOLD, base=0.62, light=(-0.7, -0.85))
    a.ellipse((cx, 56), 1.5, 1.4, NATURE, base=0.84)
    a.glow(cx, 56, 7, '#7fdc5a', strength=0.16, falloff=2.0)
    a.line([(cx - 11.4, 45), (cx - 12.4, 66)], 1.0, ELF[8])
    a.line([(cx + 3.0, 45), (cx + 2.4, 70)], 0.8, ELF[1])

    ao(a, a.ellipse((cx, 70), 15, 6.0, LEATHER, base=0.4), 0.30)

    # waist sash and belt
    a.poly([(cx - 13.5, 70), (cx + 13.5, 70), (cx + 12.5, 77), (cx, 80), (cx - 12.5, 77)],
           LEATHER, base=0.46, light=(-0.7, -0.9))
    a.ellipse((cx, 74), 4.0, 3.2, GOLD, base=0.60, light=(-0.7, -0.85))
    a.ellipse((cx, 74), 1.9, 1.6, NATURE, base=0.84)
    a.glow(cx, 74, 7, '#7fdc5a', strength=0.26, falloff=2.0)

    # shoulders sit on top of the mantle
    for s in (-1, 1):
        ao(a, a.ellipse((cx + 15 * s, 50), 8.0, 4.0, LEATHER, base=0.4), 0.34)
        a.ellipse((cx + 15 * s, 44), 7.2, 5.8, LEATHER, base=0.46, light=(-0.75 * s, -0.85))
        a.ellipse((cx + 15 * s, 43), 4.4, 3.4, FEATHER_L, base=0.50, light=(-0.7 * s, -0.85))

    # arms: left hangs open, right grips the staff
    a.limb((cx - 16, 48), (cx - 21, 66), 5.6, 4.4, ELF, light=(-0.7, -0.5), base=0.46)
    a.limb((cx - 21, 64), (cx - 21, 80), 4.6, 3.6, ELF, light=(-0.7, -0.5), base=0.44)
    a.limb((cx + 16, 48), (cx + 25, 54), 5.6, 4.4, ELF, light=(-0.7, -0.9), base=0.48)
    a.limb((cx + 24, 54), (cx + 31, 52), 4.6, 3.8, ELF, light=(-0.7, -0.9), base=0.46)
    for s in (-1, 1):
        a.limb((cx + 20 * s, 60), (cx + 20.5 * s, 74), 4.3, 3.9, LEATHER, light=(-0.6 * s, -0.5),
               base=0.46)

    # gnarled staff
    staff = [(cx + 37, 126), (cx + 35.5, 104), (cx + 36.5, 82), (cx + 35, 60), (cx + 36, 40),
             (cx + 35.5, 30)]
    a.line(staff, 4.2, LEATHER_D[1])
    a.line(staff, 2.8, LEATHER[4])
    a.line([(p[0] - 1.1, p[1]) for p in staff], 1.0, LEATHER[7])
    for i in range(4):
        vy = 46 + i * 20
        a.polyline([(cx + 35.6, vy), (cx + 39.4, vy - 4.6), (cx + 42.6, vy - 2.4),
                    (cx + 39.6, vy + 1.6)], 1.5, NATURE, base=0.54, light=(-0.7, -0.8))
        a.polyline([(cx + 35.6, vy + 7), (cx + 32.4, vy + 2.6), (cx + 29.2, vy + 4.6),
                    (cx + 32.4, vy + 8.4)], 1.5, CLOTH, base=0.54, light=(-0.7, -0.8))
    a.ellipse((cx + 35.5, 25), 7.4, 7.2, NATURE, base=0.64, light=(-0.7, -0.9))
    a.ellipse((cx + 35.5, 25), 4.2, 4.0, NATURE_HOT, base=0.88, light=(-0.6, -0.8))
    a.ellipse((cx + 34.4, 23.8), 1.5, 1.3, [rgb('#ffffff')], base=1.0)
    for i in range(5):
        ang = math.radians(16 + i * 72)
        lx = cx + 35.5 + math.cos(ang) * 8.6
        ly = 25 + math.sin(ang) * 8.4
        a.polyline([(cx + 35.5, 25), (lx, ly),
                    (lx + math.cos(ang) * 3.6, ly + math.sin(ang) * 3.6)], 2.3, CLOTH,
                   base=0.52, light=(-0.7, -0.8))
    a.glow(cx + 35.5, 25, 15, '#8ff05a', strength=0.24, falloff=2.1)
    ao(a, a.ellipse((cx + 35.5, 25), 7.4, 7.2, NATURE, base=0.3), 0.0)

    # hands, drawn over the props so the grip reads
    hand(a, cx - 21, 84, ELF, ang=math.radians(95), r=3.8)
    hand(a, cx + 32, 52.5, ELF, ang=math.radians(6), r=3.9, spread=2.6)
    a.ellipse((cx + 33.5, 50.4), 1.6, 1.4, ELF, base=0.60, light=(-0.7, -0.8))

    # head: purple skin, teal hair, glowing eyes, braided beard
    a.limb((cx, 30), (cx, 35), 4.0, 4.8, ELF, light=(-0.5, -0.8), base=0.34)
    a.ellipse((cx, 20), 10.4, 11.6, MOSS_HAIR, base=0.34, light=(-0.7, -0.9))
    a.ellipse((cx, 21), 8.2, 9.0, ELF, base=0.50, light=(-0.75, -0.9))
    # cheekbones and brow
    a.ellipse((cx, 24.4), 6.4, 3.2, ELF, base=0.56, light=(-0.6, -0.9))
    a.ellipse((cx, 17.0), 7.0, 2.6, ELF, base=0.58, light=(-0.7, -0.95))
    a.line([(cx - 6.4, 18.2), (cx - 1.4, 17.0)], 0.9, ELF_D[0])
    a.line([(cx + 6.4, 18.2), (cx + 1.4, 17.0)], 0.9, ELF_D[0])
    a.line([(cx, 20.0), (cx, 24.0)], 1.0, ELF_D[2])
    a.ellipse((cx, 24.2), 1.9, 1.3, ELF, base=0.62, light=(-0.8, -0.9))
    a.line([(cx - 3.0, 27.6), (cx + 3.0, 27.6)], 1.0, ELF_D[0])
    a.line([(cx - 1.6, 26.4), (cx + 1.6, 26.4)], 0.7, ELF[8])
    for s in (-1, 1):
        a.ellipse((cx + 3.4 * s, 20.4), 2.8, 2.0, ELF_D, base=0.66)
        a.ellipse((cx + 3.4 * s, 20.4), 2.3, 1.7, NATURE_HOT, base=0.98, light=(-0.6, -0.7))
        a.ellipse((cx + 3.4 * s, 20.4), 0.9, 0.8, [rgb('#2f6b2a')], base=0.9)
        a.glow(cx + 3.4 * s, 20.4, 8, '#8ff05a', strength=0.36, falloff=1.9)
    # ears, long and pointed
    for s in (-1, 1):
        a.poly([(cx + 7.4 * s, 19), (cx + 18.4 * s, 10.4), (cx + 19.6 * s, 13.6),
                (cx + 8.6 * s, 24)], ELF, base=0.56, light=(0.6 * s, -0.9))
        a.line([(cx + 8.6 * s, 19.6), (cx + 17.4 * s, 12.6)], 0.9, ELF_D[1])
    # hair: fringe and long locks outside the face
    a.poly([(cx - 8.4, 16.6), (cx - 7.4, 11.4), (cx, 8.4), (cx + 7.4, 11.4), (cx + 8.4, 16.6),
            (cx + 4.4, 13.4), (cx, 15.6), (cx - 4.4, 13.4)], MOSS_HAIR, base=0.46,
           light=(-0.7, -0.9), bulge=0.14, center=(cx, 12))
    for s in (-1, 1):
        a.limb((cx + 9.4 * s, 16), (cx + 12.6 * s, 40), 4.2, 2.8, MOSS_HAIR, light=(-0.6 * s, -0.5),
               base=0.40)
        a.limb((cx + 12.4 * s, 38), (cx + 13.4 * s, 56), 2.8, 1.7, MOSS_HAIR, light=(-0.6 * s, -0.5),
               base=0.36)
    # braided beard, narrow enough to leave the mouth visible
    a.poly([(cx - 6.2, 27), (cx + 6.2, 27), (cx + 4.6, 36), (cx + 2.0, 44), (cx, 46),
            (cx - 2.0, 44), (cx - 4.6, 36)], BEARD, base=0.46, light=(-0.7, -0.85), bulge=0.12,
           center=(cx, 35))
    for s in (-1, 1):
        a.line([(cx + 2.4 * s, 28.6), (cx + 1.8 * s, 43)], 0.9, BEARD[6])
        a.line([(cx + 4.6 * s, 28.6), (cx + 3.4 * s, 38)], 0.9, BEARD[7])
    a.poly([(cx - 3.4, 26.4), (cx + 3.4, 26.4), (cx + 2.4, 28.4), (cx - 2.4, 28.4)], BEARD,
           base=0.56, light=(-0.7, -0.85))
    a.ellipse((cx, 43.2), 2.3, 1.9, GOLD, base=0.62, light=(-0.7, -0.85))

    # antlers, tall enough to break the silhouette, rimmed dark against the hair
    for s in (-1, 1):
        beams = [([(cx + 3.6 * s, 13), (cx + 7.4 * s, 7.4), (cx + 9.8 * s, 2.4)], 3.4, ANTLER),
                 ([(cx + 5.8 * s, 9.8), (cx + 2.4 * s, 5.0), (cx + 1.0 * s, 2.4)], 2.3, ANTLER),
                 ([(cx + 8.2 * s, 5.8), (cx + 11.6 * s, 3.8), (cx + 15.8 * s, 3.2)], 2.1, ANTLER_D),
                 ([(cx + 6.8 * s, 7.8), (cx + 1.0 * s, 8.2)], 1.8, ANTLER_D)]
        for pts, r, ramp in beams:
            a.polyline(pts, r * 1.55, [ANTLER_D[0]], base=0.95, taper=True)
        for pts, r, ramp in beams:
            a.polyline(pts, r, ramp, base=0.56, taper=True, light=(-0.6 * s, -0.95))
        for t in (0.10, 0.55):
            a.ellipse((cx + 6.0 * s, 12.0 - t * 9.0), 2.0, 1.7, ANTLER, base=0.66,
                      light=(-0.6 * s, -0.95))
        a.ellipse((cx + 9.8 * s, 2.4), 1.7, 1.5, ANTLER, base=0.70, light=(-0.6 * s, -0.95))


# --------------------------------------------------------------------------- #
# Thrall — the World Shaman
# --------------------------------------------------------------------------- #
def thrall(a):
    cx = 64.0
    shadow(a, 33, 6.0)

    # cloak
    a.poly([(cx - 19, 36), (cx + 19, 36), (cx + 25, 62), (cx + 23, 96), (cx + 12, 116),
            (cx, 118), (cx - 12, 116), (cx - 23, 96), (cx - 25, 62)], DARKSTEEL, base=0.32,
           light=(-0.85, -0.55), bulge=0.10, center=(cx, 74))
    a.line([(cx, 40), (cx, 114)], 1.1, PLATE[2])
    for s in (-1, 1):
        a.line([(cx + 11 * s, 42), (cx + 18 * s, 80), (cx + 16 * s, 108)], 1.0, PLATE[1])

    ao(a, a.ellipse((cx, 94), 16, 9, PLATE, base=0.4), 0.30)

    # legs in plate
    for s in (-1, 1):
        a.limb((cx + 9 * s, 76), (cx + 10 * s, 100), 8.2, 6.6, PLATE, light=(-0.6 * s, -0.5), base=0.40)
        a.limb((cx + 10 * s, 98), (cx + 11 * s, 116), 6.4, 4.8, DARKSTEEL, light=(-0.6 * s, -0.5),
               base=0.42)
        a.ellipse((cx + 10 * s, 98), 6.2, 4.8, PLATE_L, base=0.46, light=(-0.7 * s, -0.7))
        a.poly([(cx + 4 * s, 119), (cx + 4 * s, 124), (cx + 18 * s, 124), (cx + 18 * s, 118),
                (cx + 11 * s, 116)], DARKSTEEL, base=0.44, light=(-0.5, -0.9))
        a.line([(cx + 6 * s, 120.5), (cx + 17 * s, 120.5)], 1.0, GOLD_D[4])

    # plate skirt
    a.poly([(cx - 16, 68), (cx + 16, 68), (cx + 18, 88), (cx + 9, 94), (cx, 92), (cx - 9, 94),
            (cx - 18, 88)], PLATE, base=0.42, light=(-0.7, -0.85), bulge=0.10, center=(cx, 80))
    for s in (-1, 1):
        a.line([(cx + 7 * s, 70), (cx + 9.6 * s, 92)], 1.0, DARKSTEEL[0])
        a.ellipse((cx + 12.6 * s, 84), 3.4, 3.2, GOLD, base=0.52, light=(-0.7 * s, -0.8))

    # torso: dark plate, blue tabard, gold trim
    a.poly([(cx - 15, 38), (cx + 15, 38), (cx + 18, 56), (cx + 14, 70), (cx, 74),
            (cx - 14, 70), (cx - 18, 56)], PLATE, base=0.46, light=(-0.75, -0.85), bulge=0.18,
           center=(cx, 54))
    a.poly([(cx - 5.6, 40), (cx + 5.6, 40), (cx + 6.6, 66), (cx, 70), (cx - 6.6, 66)], DEEP_BLUE,
           base=0.48, light=(-0.7, -0.9), bulge=0.10, center=(cx, 54))
    for s in (-1, 1):
        a.line([(cx + 5.0 * s, 42), (cx + 6.0 * s, 66)], 1.0, GOLD)
        a.line([(cx + 13 * s, 44), (cx + 11 * s, 68)], 1.0, GOLD_D[5])
    a.poly([(cx - 15, 60), (cx + 15, 60), (cx + 15, 64.4), (cx - 15, 64.4)], PLATE_L, base=0.48,
           light=(-0.7, -0.9))
    # totem buckle
    a.ellipse((cx, 67), 4.8, 4.2, GOLD, base=0.54, light=(-0.7, -0.85))
    a.ellipse((cx, 67), 2.4, 2.0, DARKSTEEL, base=0.42)
    a.ellipse((cx, 67), 1.2, 1.0, LIGHTNING, base=0.86)
    a.glow(cx, 67, 6, '#9ed8ff', strength=0.24, falloff=2.0)

    ao(a, a.ellipse((cx, 72), 17, 5.6, PLATE, base=0.4), 0.26)

    # fur collar over the shoulders
    a.poly([(cx - 20, 36), (cx, 40), (cx + 20, 36), (cx + 17, 44), (cx, 47), (cx - 17, 44)],
           FUR_L, base=0.46, light=(-0.85, -0.85), bulge=0.14, center=(cx, 41))
    for i in range(7):
        t = (i - 3) / 3.0
        a.ellipse((cx + t * 16, 38 + abs(t) * 4.4), 3.2, 2.6, FUR_L, base=0.52 if i % 2 else 0.42,
                  light=(-0.7, -0.9))

    # pauldrons
    for s in (-1, 1):
        a.poly([(cx + 11 * s, 34), (cx + 27 * s, 36), (cx + 28 * s, 48), (cx + 13 * s, 51),
                (cx + 10 * s, 42)], PLATE, base=0.46, light=(-0.85 * s, -0.85), bulge=0.18,
               center=(cx + 19 * s, 42))
        a.line([(cx + 13 * s, 39), (cx + 26 * s, 41)], 1.1, GOLD_D[5])
        sspike(a, (cx + 20 * s, 35), (cx + 21 * s, 27), 4.4, STEEL, base_t=0.52)

    for s in (-1, 1):
        ao(a, a.ellipse((cx + 18 * s, 50), 8.0, 4.0, PLATE, base=0.4), 0.32)
        a.line([(cx - 13 * s, 40), (cx - 16 * s, 62)], 1.0, PLATE_L[7])

    # arms: both hands on the haft
    a.limb((cx - 19, 48), (cx - 25, 62), 6.2, 5.0, PLATE, light=(-0.7, -0.5), base=0.44)
    a.limb((cx - 25, 60), (cx - 29, 76), 5.0, 4.2, ORC, light=(-0.7, -0.5), base=0.46)
    a.limb((cx + 19, 48), (cx + 24, 58), 6.2, 5.0, PLATE, light=(-0.7, -0.5), base=0.44)
    a.limb((cx + 24, 56), (cx + 27, 66), 5.0, 4.2, ORC, light=(-0.7, -0.5), base=0.46)
    for s in (-1, 1):
        a.ellipse((cx + 22 * s, 56), 4.8, 3.8, PLATE_L, base=0.48, light=(-0.7 * s, -0.9))

    # Doomhammer: haft held two handed, head high to the right
    haft = [(cx - 30, 116), (cx - 16, 96), (cx, 70), (cx + 14, 44), (cx + 24, 20)]
    a.polyline(haft, 3.4, LEATHER_D, base=0.40, taper=False, light=(-0.7, -0.6))
    a.polyline(haft, 2.4, LEATHER, base=0.52, taper=False, light=(-0.7, -0.6))
    for i in range(6):
        t = 0.12 + i * 0.15
        px = cx - 30 + t * 54
        py = 116 - t * 96
        a.line([(px - 4.4, py + 1.2), (px + 3.6, py - 3.4)], 1.2, GOLD_D[4])
    hx, hy = cx + 28, 22
    head = rrect(hx, hy, 21, 17, math.radians(-12))
    a.poly(head, STEEL, base=0.52, light=(-0.8, -0.9), bulge=0.16, center=(hx, hy))
    a.poly(rrect(hx, hy - 6.6, 22.4, 4.2, math.radians(-12)), GOLD, base=0.56, light=(-0.8, -0.9))
    a.poly(rrect(hx, hy + 6.6, 22.4, 4.2, math.radians(-12)), GOLD, base=0.50, light=(-0.8, -0.9))
    a.poly(rrect(hx, hy, 6.2, 19, math.radians(-12)), DARKSTEEL, base=0.40, light=(-0.8, -0.9))
    for s in (-1, 1):
        wxp = hx + 10.0 * s * math.cos(math.radians(-12))
        wyp = hy + 10.0 * s * math.sin(math.radians(-12))
        a.poly(rrect(wxp, wyp, 3.4, 15, math.radians(-12)), PLATE_L, base=0.52,
               light=(-0.85 * s, -0.9), bulge=0.14, center=(wxp, wyp))
        a.ellipse((wxp, wyp), 2.2, 2.0, LIGHTNING, base=0.88, light=(-0.6, -0.8))
        a.glow(wxp, wyp, 6, '#9ed8ff', strength=0.28, falloff=1.9)
    a.poly(rrect(hx, hy, 3.0, 13, math.radians(-12)), GOLD, base=0.62, light=(-0.8, -0.9))
    for i in range(3):
        a.line([(hx - 8.4, hy - 3.0 + i * 3.2), (hx + 8.4, hy - 3.6 + i * 3.2)], 0.8, DARKSTEEL[3])
    # storm arcs off the hammer
    for ox, oy, mx, my, ex, ey in ((-14, -8, -20, -14, -18, -22), (13, -10, 18, -18, 15, -25)):
        a.polyline([(hx + ox, hy + oy), (hx + mx, hy + my), (hx + ex, hy + ey)], 1.6, LIGHTNING,
                   base=0.70, light=(-0.7, -0.9))
        a.glow(hx + ex, hy + ey, 6, '#9ed8ff', strength=0.30, falloff=1.8)

    # hands on the haft
    hand(a, cx - 26, 82, ORC, ang=math.radians(-62), r=4.2, spread=2.6)
    hand(a, cx + 10, 52, ORC, ang=math.radians(-62), r=4.2, spread=2.6)
    a.ellipse((cx - 26, 78.4), 2.2, 1.6, ORC, base=0.60, light=(-0.7, -0.9))
    a.ellipse((cx + 10, 48.4), 2.2, 1.6, ORC, base=0.60, light=(-0.7, -0.9))

    # head: broad orc face, heavy brow, tusks, black topknot
    a.limb((cx, 30), (cx, 36), 4.6, 5.4, ORC, light=(-0.5, -0.8), base=0.34)
    a.ellipse((cx, 21), 9.4, 10.2, ORC, base=0.50, light=(-0.75, -0.9))
    # jaw
    a.poly([(cx - 8.6, 24), (cx + 8.6, 24), (cx + 7.0, 31), (cx, 33.4), (cx - 7.0, 31)], ORC,
           base=0.48, light=(-0.7, -0.85), bulge=0.10, center=(cx, 28))
    # brow ridge, deeper and squarer than an elf
    a.poly([(cx - 8.4, 16.4), (cx + 8.4, 16.4), (cx + 7.4, 20.4), (cx, 21.4), (cx - 7.4, 20.4)],
           ORC, base=0.60, light=(-0.75, -0.95))
    a.line([(cx - 7.6, 20.2), (cx - 1.6, 19.4)], 1.0, ORC_D[0])
    a.line([(cx + 7.6, 20.2), (cx + 1.6, 19.4)], 1.0, ORC_D[0])
    for s in (-1, 1):
        a.ellipse((cx + 3.6 * s, 21.4), 3.0, 2.2, ORC_D, base=0.62)
        a.ellipse((cx + 3.6 * s, 21.4), 2.0, 1.5, EYE_BLUE, base=0.86, light=(-0.6, -0.7))
        a.ellipse((cx + 3.6 * s, 21.4), 1.0, 0.9, [rgb('#16304f')], base=0.8)
        a.glow(cx + 3.6 * s, 21.4, 6, '#8fd8ff', strength=0.24, falloff=1.9)
        a.limb((cx + 3.6 * s, 29.8), (cx + 4.6 * s, 26.6), 1.4, 1.3, ORC_D, light=(-0.6, -0.8),
               base=0.34)
        a.polyline([(cx + 3.4 * s, 29.4), (cx + 5.0 * s, 24.6)], 1.9, TUSK, base=0.80,
                   light=(-0.6 * s, -0.9))
        a.ellipse((cx + 8.6 * s, 24), 1.5, 2.0, ORC_D, base=0.44)
    a.line([(cx - 5.0, 28.4), (cx + 5.0, 28.4)], 0.9, ORC_D[1])
    a.ellipse((cx, 26.6), 1.9, 1.4, ORC, base=0.58, light=(-0.8, -0.9))
    # nose and mouth
    a.line([(cx, 22.4), (cx, 26.2)], 1.0, ORC_D[2])
    # hair: shaved sides, black topknot and braids
    a.poly([(cx - 8.8, 15.4), (cx - 6.4, 8.4), (cx, 5.4), (cx + 6.4, 8.4), (cx + 8.8, 15.4),
            (cx + 3.4, 12.4), (cx, 13.6), (cx - 3.4, 12.4)], BLACK_HAIR, base=0.44,
           light=(-0.7, -0.9), bulge=0.16, center=(cx, 10))
    a.limb((cx, 7.4), (cx, 2.6), 3.0, 2.0, BLACK_HAIR, light=(-0.6, -0.9), base=0.50)
    a.line([(cx - 2.0, 8.0), (cx - 1.4, 3.4)], 0.9, BLUE_RIM)
    a.line([(cx - 7.0, 12.0), (cx - 5.0, 7.0)], 0.8, BLUE_RIM)
    a.limb((cx + 1.0, 3.0), (cx + 9.0, 12.0), 2.2, 1.6, BLACK_HAIR, light=(-0.6, -0.5), base=0.42)
    a.limb((cx + 8.4, 14), (cx + 10.6, 30), 1.9, 1.4, BLACK_HAIR, light=(-0.6, -0.5), base=0.40)
    a.ellipse((cx + 10.4, 32), 1.8, 1.6, GOLD, base=0.58)
    for s in (-1, 1):
        a.limb((cx + 8.6 * s, 18), (cx + 11.0 * s, 30), 2.4, 1.7, BLACK_HAIR, light=(-0.6 * s, -0.5),
               base=0.42)
        a.ellipse((cx + 11.2 * s, 32), 1.7, 1.5, GOLD, base=0.56)


# --------------------------------------------------------------------------- #
# Varian Wrynn — the Lion of Stormwind
# --------------------------------------------------------------------------- #
def varian(a):
    cx = 64.0
    shadow(a, 31, 5.8)

    # cape
    a.poly([(cx - 15, 36), (cx + 15, 36), (cx + 28, 62), (cx + 30, 96), (cx + 22, 116),
            (cx, 119), (cx - 22, 116), (cx - 30, 96), (cx - 28, 62)], CAPE_RED, base=0.36,
           light=(-0.85, -0.55), bulge=0.12, center=(cx, 78))
    for s in (-1, 1):
        a.line([(cx + 8 * s, 42), (cx + 16 * s, 70), (cx + 18 * s, 100), (cx + 14 * s, 112)],
               1.4, CAPE_RED[7])
        a.line([(cx + 11 * s, 40), (cx + 22 * s, 68), (cx + 24 * s, 98), (cx + 18 * s, 114)],
               1.2, CAPE_RED_D[1])
        a.line([(cx + 19 * s, 46), (cx + 27 * s, 78), (cx + 27 * s, 100)], 1.0, CAPE_RED_D[2])
    a.poly([(cx - 22, 114), (cx + 22, 114), (cx + 20, 120), (cx - 20, 120)], CAPE_RED_D, base=0.32)

    # legs
    for s in (-1, 1):
        a.limb((cx + 8 * s, 76), (cx + 9 * s, 100), 8.0, 6.4, PLATE_L, light=(-0.6 * s, -0.5), base=0.42)
        a.limb((cx + 9 * s, 98), (cx + 10 * s, 116), 6.2, 4.6, STEEL, light=(-0.6 * s, -0.5), base=0.44)
        a.ellipse((cx + 9.4 * s, 98), 6.0, 4.8, STEEL, base=0.52, light=(-0.7 * s, -0.7))
        a.line([(cx + 8 * s, 102), (cx + 9 * s, 115)], 1.0, GOLD_D[4])
        a.poly([(cx + 4 * s, 118), (cx + 4 * s, 124), (cx + 17.6 * s, 124), (cx + 17.6 * s, 117),
                (cx + 11 * s, 115)], STEEL, base=0.48, light=(-0.5, -0.9))
        a.line([(cx + 6 * s, 120), (cx + 16.6 * s, 120)], 1.0, GOLD)

    ao(a, a.ellipse((cx, 72), 16, 5.6, PLATE_L, base=0.4), 0.28)

    # blue tabard with gold hem
    a.poly([(cx - 13, 68), (cx + 13, 68), (cx + 15, 90), (cx + 8, 96), (cx, 94), (cx - 8, 96),
            (cx - 15, 90)], DEEP_BLUE, base=0.46, light=(-0.7, -0.85), bulge=0.10, center=(cx, 81))
    a.line([(cx, 70), (cx, 92)], 1.0, GOLD_D[2])
    for s in (-1, 1):
        a.line([(cx + 12 * s, 70), (cx + 13.8 * s, 90)], 1.1, GOLD)
    a.poly([(cx - 14, 90), (cx + 14, 90), (cx + 14, 94.6), (cx - 14, 94.6)], GOLD, base=0.52,
           light=(-0.7, -0.9))

    # breastplate
    a.poly([(cx - 15, 38), (cx + 15, 38), (cx + 18, 56), (cx + 14, 70), (cx, 74),
            (cx - 14, 70), (cx - 18, 56)], STEEL, base=0.48, light=(-0.75, -0.85), bulge=0.20,
           center=(cx, 54))
    a.poly([(cx - 14, 39), (cx + 14, 39), (cx + 12, 43.6), (cx - 12, 43.6)], PLATE_L, base=0.58,
           light=(-0.75, -0.9))
    for s in (-1, 1):
        a.line([(cx + 11 * s, 44), (cx + 6 * s, 66)], 1.1, PLATE_L[2])
        a.line([(cx + 15 * s, 48), (cx + 12 * s, 68)], 1.1, GOLD_D[4])

    # gold lion on the chest
    a.ellipse((cx, 54), 6.6, 6.2, GOLD, base=0.56, light=(-0.7, -0.85))
    for i in range(10):
        ang = math.radians(-160 + i * 36)
        a.polyline([(cx + math.cos(ang) * 5.4, 54 + math.sin(ang) * 5.2),
                    (cx + math.cos(ang) * 8.6, 54 + math.sin(ang) * 8.4)], 1.5, GOLD,
                   base=0.62, light=(-0.7, -0.9))
    a.ellipse((cx, 54.4), 4.2, 3.8, GOLD_D, base=0.50, light=(-0.7, -0.85))
    a.poly([(cx - 3.4, 52.4), (cx + 3.4, 52.4), (cx + 2.6, 56.6), (cx, 58), (cx - 2.6, 56.6)],
           GOLD, base=0.64, light=(-0.7, -0.9))
    a.ellipse((cx - 1.7, 53.4), 0.9, 0.8, GOLD_D[1], base=0.7)
    a.ellipse((cx + 1.7, 53.4), 0.9, 0.8, GOLD_D[1], base=0.7)

    # lion-head pauldrons
    for s in (-1, 1):
        a.poly([(cx + 11 * s, 34), (cx + 25 * s, 36), (cx + 26 * s, 48), (cx + 12 * s, 51),
                (cx + 10 * s, 42)], STEEL, base=0.48, light=(-0.85 * s, -0.85), bulge=0.18,
               center=(cx + 18 * s, 42))
        for i in range(7):
            ang = math.radians(-170 + i * 34)
            a.polyline([(cx + 18 * s + math.cos(ang) * 4.4, 41 + math.sin(ang) * 4.0),
                        (cx + 18 * s + math.cos(ang) * 8.2, 41 + math.sin(ang) * 7.4)], 1.9, GOLD,
                       base=0.56, light=(-0.75 * s, -0.9))
        a.ellipse((cx + 18 * s, 41), 4.2, 3.8, GOLD, base=0.60, light=(-0.8 * s, -0.9))
        a.ellipse((cx + 18 * s, 40.4), 2.4, 2.0, GOLD_D, base=0.48, light=(-0.7, -0.9))
        a.ellipse((cx + 17 * s, 39.6), 0.9, 0.8, DARKSTEEL, base=0.30)
        a.ellipse((cx + 19.2 * s, 39.6), 0.9, 0.8, DARKSTEEL, base=0.30)

    for s in (-1, 1):
        ao(a, a.ellipse((cx + 18 * s, 50), 8.0, 4.0, STEEL, base=0.4), 0.32)
    a.line([(cx - 13.6, 40), (cx - 15.6, 66)], 1.0, STEEL[9])
    a.line([(cx + 3.0, 40), (cx + 2.2, 70)], 0.8, PLATE[2])

    # arms
    a.limb((cx - 19, 48), (cx - 23, 64), 5.6, 4.6, STEEL, light=(-0.7, -0.5), base=0.44)
    a.limb((cx - 23, 62), (cx - 25, 78), 4.6, 4.0, STEEL, light=(-0.7, -0.5), base=0.46)
    a.limb((cx + 19, 48), (cx + 23, 64), 5.6, 4.6, STEEL, light=(-0.7, -0.5), base=0.44)
    a.limb((cx + 23, 62), (cx + 25, 78), 4.6, 4.0, STEEL, light=(-0.7, -0.5), base=0.46)
    for s in (-1, 1):
        a.ellipse((cx + 22 * s, 60), 4.8, 3.8, PLATE_L, base=0.48, light=(-0.7 * s, -0.9))

    # Shalamayne split in two: sun blade and void blade, hilts below the hands
    sblade(a, [(cx - 25, 74), (cx - 30, 56), (cx - 34, 36), (cx - 36, 20)], [2.6, 2.3, 1.9, 1.3],
           GOLD_D, GOLD,
           hot_a='#fff8e0', hot_b='#ffe08a', glow_col='#ffd98a', glow_r=8, glow_str=0.24)
    sblade(a, [(cx + 25, 74), (cx + 30, 56), (cx + 34, 36), (cx + 36, 20)], [2.6, 2.3, 1.9, 1.3],
           DARKSTEEL, PLATE_L,
           hot_a='#f0dcff', hot_b='#b070e0', glow_col='#b070e0', glow_r=8, glow_str=0.24)
    for s, ramp in ((-1, GOLD), (1, STEEL)):
        a.poly([(cx + 25 * s - 6.2, 76.4), (cx + 25 * s + 6.2, 76.4), (cx + 25 * s + 5.4, 79.4),
                (cx + 25 * s - 5.4, 79.4)], GOLD, base=0.54, light=(-0.7, -0.9))
        a.limb((cx + 25 * s, 78), (cx + 25 * s, 86), 2.4, 2.2, LEATHER_D, light=(-0.6, -0.5), base=0.44)
        for i in range(2):
            a.line([(cx + 24 * s, 80 + i * 2.6), (cx + 26 * s, 80 + i * 2.6)], 0.8, GOLD_D[4])
        a.ellipse((cx + 25 * s, 88), 2.4, 2.2, GOLD, base=0.58, light=(-0.7, -0.85))
    hand(a, cx - 27, 82, SKIN, ang=math.radians(-78), r=3.9, spread=2.4)
    hand(a, cx + 27, 82, SKIN, ang=math.radians(-102), r=3.9, spread=2.4)

    # gorget under the jaw, so the head does not sit straight on the plate
    a.poly([(cx - 6.4, 31), (cx + 6.4, 31), (cx + 7.4, 36), (cx, 38.6), (cx - 7.4, 36)], STEEL,
           base=0.44, light=(-0.7, -0.9), bulge=0.12, center=(cx, 34))
    a.line([(cx - 5.4, 34.4), (cx + 5.4, 34.4)], 1.0, GOLD_D[4])

    # head: tanned, short brown hair, short beard, stern eyes
    a.limb((cx, 30), (cx, 36), 4.2, 5.0, SKIN, light=(-0.5, -0.8), base=0.34)
    a.ellipse((cx, 21), 8.0, 9.2, SKIN, base=0.52, light=(-0.75, -0.9))
    a.poly([(cx - 7.8, 18.6), (cx + 7.8, 18.6), (cx + 6.8, 22.0), (cx, 22.8), (cx - 6.8, 22.0)],
           SKIN, base=0.60, light=(-0.7, -0.95))
    a.line([(cx - 7.0, 20.4), (cx - 1.4, 19.6)], 0.9, BROWN_HAIR[1])
    a.line([(cx + 7.0, 20.4), (cx + 1.4, 19.6)], 0.9, BROWN_HAIR[1])
    for s in (-1, 1):
        a.ellipse((cx + 3.0 * s, 21.0), 2.4, 1.9, SKIN[2], base=0.60)
        a.ellipse((cx + 3.0 * s, 21.0), 1.9, 1.5, EYE_WHITE, base=0.84, light=(-0.6, -0.7))
        a.ellipse((cx + 3.2 * s, 21.2), 1.0, 1.0, [rgb('#2f4a6b')], base=0.86)
        a.poly([(cx + 2.0 * s, 19.4), (cx + 4.6 * s, 19.2), (cx + 4.4 * s, 20.0),
                (cx + 1.8 * s, 20.2)], BROWN_HAIR, base=0.44, light=(-0.6 * s, -0.9))
    a.ellipse((cx, 24.0), 1.8, 1.3, SKIN, base=0.60, light=(-0.8, -0.9))
    a.line([(cx, 22.6), (cx, 25.0)], 0.9, BROWN_HAIR[2])
    a.line([(cx - 2.4, 27.4), (cx + 2.4, 27.4)], 0.9, BROWN_HAIR[1])
    a.poly([(cx - 6.6, 25.4), (cx + 6.6, 25.4), (cx + 5.4, 30.4), (cx, 32.4), (cx - 5.4, 30.4)],
           BROWN_HAIR, base=0.48, light=(-0.7, -0.85), bulge=0.10, center=(cx, 28))
    a.poly([(cx - 4.4, 25.0), (cx + 4.4, 25.0), (cx + 3.6, 26.8), (cx - 3.6, 26.8)], BROWN_HAIR,
           base=0.54, light=(-0.7, -0.85))
    # hair with a defined fringe
    a.poly([(cx - 8.2, 19.0), (cx - 7.8, 12.4), (cx, 9.0), (cx + 7.8, 12.4), (cx + 8.2, 19.0),
            (cx + 4.6, 14.4), (cx + 1.0, 16.2), (cx - 2.6, 14.0), (cx - 5.4, 16.6)], BROWN_HAIR,
           base=0.46, light=(-0.7, -0.9), bulge=0.14, center=(cx, 13))
    for s in (-1, 1):
        a.poly([(cx + 7.2 * s, 13.6), (cx + 8.6 * s, 22), (cx + 5.4 * s, 21), (cx + 5.6 * s, 14.6)],
               BROWN_HAIR, base=0.44, light=(-0.6 * s, -0.9))
    a.line([(cx + 5.0, 19.2), (cx + 6.4, 22.2)], 0.8, SKIN[2])


BUILDERS = {
    'malfurion': (malfurion, '#d8e8c0'),
    'thrall': (thrall, '#cfe0ff'),
    'varian': (varian, '#ffe9c0'),
}


def build(key, native=192, ss=None, colors=64):
    fn, rim = BUILDERS[key]
    k = native / 128.0
    ss = ss or max(2, int(round(1024.0 / max(64, native))))
    a = Art(native, native, ss=ss)
    inner = Scaled(Art(native, native, ss=ss), k)
    fn(inner)
    a.blend(inner.a, inner.rgb)
    a.rim(rim, dx=-1 * k, dy=0, mix=0.30)
    a.rim('#14122a', dx=1 * k, dy=0, mix=0.40)
    a.outline(OUTLINE, thickness=1)
    small = a.downsample(native, native).despeckle(1)
    small.outline(OUTLINE, thickness=1)
    return small.quantize(colors=colors)


if __name__ == '__main__':
    import sys
    keys = sys.argv[1:] or list(BUILDERS)
    for key in keys:
        art = build(key)
        path = '/tmp/%s192.png' % key
        art.save(path)
        print(path, 'colors:', art.colors_used())
