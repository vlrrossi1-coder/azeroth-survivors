"""Four more champions at 192 px: Uther, Anduin, Khadgar and Velen.

Same 128 unit authoring grid as the rest of the roster, scaled by `Scaled`.
"""

import math

from artkit import Art, hue_ramp, rgb
from bosses2 import OUTLINE, ao, hand, rrect, shadow
from scale import Scaled
from shapes import spike

PLATE = hue_ramp('#c9d3e4', steps=10, light=(0.26, 1.26))
PLATE_D = hue_ramp('#7d879f', steps=8, light=(0.30, 1.14))
PLATE_W = hue_ramp('#eef4ff', steps=9, light=(0.36, 1.20))
STEEL = hue_ramp('#96a0b4', steps=10, light=(0.26, 1.24))
DARKSTEEL = hue_ramp('#2b3247', steps=6, light=(0.34, 1.0))
GOLD = hue_ramp('#d8b04e', steps=10, light=(0.30, 1.26))
GOLD_D = hue_ramp('#8a6a24', steps=6, light=(0.34, 1.0))
HOLY = hue_ramp('#ffe9a8', steps=9, light=(0.48, 1.22))
HOLY_HOT = [rgb('#fff4d0'), rgb('#fffdf0'), rgb('#ffffff')]
WHITE = hue_ramp('#e8eef8', steps=9, light=(0.42, 1.20))
SKIN = hue_ramp('#d8a882', steps=10, hue_up=0.020, hue_down=0.070, light=(0.30, 1.22))
GREY_HAIR = hue_ramp('#c8d0dc', steps=9, light=(0.34, 1.20))
BLONDE = hue_ramp('#e8d49a', steps=10, light=(0.36, 1.24))
DEEP_BLUE = hue_ramp('#22407a', steps=9, light=(0.26, 1.18))
TABARD_BLUE = hue_ramp('#2f5bb5', steps=9, hue_up=0.012, hue_down=0.060, light=(0.26, 1.20))
LEATHER = hue_ramp('#6b4a2a', steps=9, light=(0.26, 1.16))
WOOD = hue_ramp('#7a5230', steps=9, light=(0.26, 1.16))

ROBE = hue_ramp('#4a3f8f', steps=10, hue_up=0.016, hue_down=0.065, light=(0.24, 1.20))
ROBE_D = hue_ramp('#2a2456', steps=6, light=(0.32, 1.0))
ARCANE = hue_ramp('#a888f0', steps=9, light=(0.48, 1.24))
ARCANE_HOT = [rgb('#ded0ff'), rgb('#f2ecff'), rgb('#ffffff')]

DRAENEI = hue_ramp('#6f92d8', steps=10, hue_up=0.014, hue_down=0.060, light=(0.26, 1.22))
DRAENEI_D = hue_ramp('#3d5694', steps=6, light=(0.32, 1.0))
HORN = hue_ramp('#cfd8e8', steps=9, light=(0.40, 1.20))
HORN_D = hue_ramp('#6b7793', steps=6, light=(0.34, 1.0))
VESTMENT = hue_ramp('#e8e4d0', steps=9, light=(0.36, 1.18))


def sspike(a, base, tip, w, ramp, **kw):
    spike(a, base, tip, w * a.k, ramp, **kw)


def leg_plate(a, cx, plate, plate_d, trim):
    for s in (-1, 1):
        a.limb((cx + 8 * s, 76), (cx + 9.4 * s, 100), 8.2, 6.6, plate, light=(-0.6 * s, -0.5), base=0.42)
        a.limb((cx + 9.4 * s, 98), (cx + 10.4 * s, 116), 6.4, 4.8, plate, light=(-0.6 * s, -0.5),
               base=0.44)
        a.ellipse((cx + 9.6 * s, 98), 6.2, 4.8, plate, base=0.54, light=(-0.7 * s, -0.7))
        a.line([(cx + 8.4 * s, 102), (cx + 9.4 * s, 115)], 1.0, plate_d[2])
        a.poly([(cx + 4 * s, 118), (cx + 4 * s, 124), (cx + 18 * s, 124), (cx + 18 * s, 117),
                (cx + 11 * s, 115)], plate, base=0.48, light=(-0.5, -0.9))
        a.line([(cx + 6 * s, 120.5), (cx + 17 * s, 120.5)], 1.0, trim)


def head_guard(a, cx, y=31.5):
    a.poly([(cx - 6.6, y), (cx + 6.6, y), (cx + 7.6, y + 5), (cx, y + 7.6), (cx - 7.6, y + 5)],
           PLATE, base=0.46, light=(-0.7, -0.9), bulge=0.12, center=(cx, y + 3))
    a.line([(cx - 5.6, y + 3.4), (cx + 5.6, y + 3.4)], 1.0, GOLD_D[4])


# --------------------------------------------------------------------------- #
# Uther Lightbringer — the First Paladin
# --------------------------------------------------------------------------- #
def uther(a):
    cx = 64.0
    shadow(a, 32, 5.8)

    a.poly([(cx - 18, 34), (cx + 18, 34), (cx + 26, 60), (cx + 27, 96), (cx + 20, 114),
            (cx, 116), (cx - 20, 114), (cx - 27, 96), (cx - 26, 60)], WHITE, base=0.34,
           light=(-0.85, -0.55), bulge=0.12, center=(cx, 74))
    for s in (-1, 1):
        a.line([(cx + 10 * s, 40), (cx + 18 * s, 70), (cx + 19 * s, 100), (cx + 14 * s, 110)],
               1.3, GOLD[7])

    leg_plate(a, cx, PLATE, PLATE_D, GOLD)
    ao(a, a.ellipse((cx, 74), 17, 5.6, PLATE, base=0.4), 0.28)

    a.poly([(cx - 14, 68), (cx + 14, 68), (cx + 16, 92), (cx + 8, 98), (cx, 96), (cx - 8, 98),
            (cx - 16, 92)], WHITE, base=0.48, light=(-0.7, -0.85), bulge=0.10, center=(cx, 82))
    for i in range(8):
        ang = math.radians(i * 45)
        a.line([(cx + math.cos(ang) * 3.0, 80 + math.sin(ang) * 3.0),
                (cx + math.cos(ang) * 7.0, 80 + math.sin(ang) * 6.4)], 0.9, GOLD[7])
    a.ellipse((cx, 80), 2.8, 2.6, GOLD, base=0.74, light=(-0.6, -0.9))
    a.poly([(cx - 15, 92), (cx + 15, 92), (cx + 15, 96.6), (cx - 15, 96.6)], GOLD, base=0.52,
           light=(-0.7, -0.9))

    a.poly([(cx - 16, 36), (cx + 16, 36), (cx + 19, 54), (cx + 15, 70), (cx, 74), (cx - 15, 70),
            (cx - 19, 54)], PLATE, base=0.50, light=(-0.75, -0.85), bulge=0.20, center=(cx, 52))
    a.poly([(cx - 15, 37), (cx + 15, 37), (cx + 13, 42), (cx - 13, 42)], PLATE_W, base=0.58,
           light=(-0.75, -0.9))
    for s in (-1, 1):
        a.line([(cx + 12 * s, 44), (cx + 7 * s, 66)], 1.2, PLATE_D[2])
        a.line([(cx + 16 * s, 46), (cx + 13 * s, 68)], 1.2, GOLD)
    a.poly([(cx - 5.2, 44), (cx + 5.2, 44), (cx + 6.0, 66), (cx, 70), (cx - 6.0, 66)], WHITE,
           base=0.52, light=(-0.7, -0.9), bulge=0.10, center=(cx, 56))
    for i in range(8):
        ang = math.radians(i * 45)
        a.line([(cx + math.cos(ang) * 2.0, 54 + math.sin(ang) * 2.0),
                (cx + math.cos(ang) * 4.6, 54 + math.sin(ang) * 4.2)], 0.8, GOLD[6])
    a.ellipse((cx, 54), 1.9, 1.8, GOLD, base=0.80, light=(-0.6, -0.9))
    a.glow(cx, 54, 8, '#ffe9a8', strength=0.20, falloff=2.1)

    # massive pauldrons with a light crystal on each
    for s in (-1, 1):
        a.poly([(cx + 11 * s, 32), (cx + 28 * s, 35), (cx + 29 * s, 50), (cx + 13 * s, 54),
                (cx + 9 * s, 42)], PLATE, base=0.50, light=(-0.85 * s, -0.85), bulge=0.20,
               center=(cx + 19 * s, 43))
        a.line([(cx + 13 * s, 38), (cx + 27 * s, 40)], 1.3, GOLD)
        a.line([(cx + 13 * s, 47), (cx + 27 * s, 49)], 1.1, PLATE_D[2])
        a.ellipse((cx + 20 * s, 43), 3.4, 3.0, HOLY, base=0.86, light=(-0.7 * s, -0.8))
        a.glow(cx + 20 * s, 43, 8, '#ffe9a8', strength=0.28, falloff=2.0)

    # arms
    a.limb((cx - 20, 48), (cx - 26, 64), 6.0, 5.0, PLATE, light=(-0.7, -0.5), base=0.46)
    a.limb((cx - 26, 62), (cx - 29, 78), 5.0, 4.2, PLATE, light=(-0.7, -0.5), base=0.46)
    a.limb((cx + 20, 48), (cx + 26, 62), 6.0, 5.0, PLATE, light=(-0.7, -0.5), base=0.46)
    a.limb((cx + 26, 60), (cx + 29, 72), 5.0, 4.2, PLATE, light=(-0.7, -0.5), base=0.46)

    # libram low at the hip: dark cover, bright page edge, gold clasp
    a.poly(rrect(cx - 33, 88, 15, 20, math.radians(14)), rgb('#2a1e10'), base=0.34,
           light=(-0.8, -0.9))
    a.poly(rrect(cx - 32.4, 89.4, 12.4, 17, math.radians(14)), GOLD_D, base=0.56,
           light=(-0.8, -0.9))
    a.line([(cx - 38.6, 96), (cx - 24.4, 92.6)], 1.4, WHITE[7])
    a.line([(cx - 38.2, 98.6), (cx - 24.0, 95.2)], 1.0, WHITE[5])
    a.ellipse((cx - 37.4, 96), 2.2, 3.0, GOLD[8], base=0.80)
    a.glow(cx - 37, 96, 11, '#ffe9a8', strength=0.20, falloff=2.1)

    haft = [(cx + 30, 118), (cx + 30, 86), (cx + 30, 56), (cx + 30, 38)]
    a.line(haft, 5.2, rgb('#241708'))
    a.line(haft, 3.4, LEATHER[4])
    a.line([(cx + 29.2, 116), (cx + 29.2, 40)], 1.2, LEATHER[7])
    for i in range(6):
        a.line([(cx + 26.8, 46 + i * 9), (cx + 33.2, 44 + i * 9)], 1.2, GOLD[6])
    a.poly([(cx + 19, 24), (cx + 38, 22), (cx + 40, 42), (cx + 20, 40)], PLATE, base=0.56,
           light=(-0.85, -0.9), bulge=0.18, center=(cx + 29, 32))
    a.poly([(cx + 38, 23.4), (cx + 47, 27.2), (cx + 47, 36.4), (cx + 39, 40.6)], PLATE,
           base=0.50, light=(-0.85, -0.9), bulge=0.16, center=(cx + 42, 32))
    a.poly([(cx + 18.6, 24.4), (cx + 40, 22.4), (cx + 40, 26.6), (cx + 18.6, 28)], GOLD,
           base=0.58, light=(-0.8, -0.9))
    a.poly([(cx + 18.8, 36.6), (cx + 40, 38.4), (cx + 39, 42.4), (cx + 19, 40.6)], GOLD,
           base=0.52, light=(-0.8, -0.9))
    a.poly([(cx + 22, 27), (cx + 36, 25.6), (cx + 36, 29), (cx + 22, 30.4)], PLATE_W,
           base=0.62, light=(-0.8, -0.9))
    a.ellipse((cx + 29, 32.6), 3.0, 3.0, HOLY_HOT, base=0.95)
    a.ellipse((cx + 29, 32.6), 1.6, 1.4, [rgb('#ffffff')], base=1.0)
    for i in range(6):
        ang = math.radians(i * 60 + 20)
        a.line([(cx + 29 + math.cos(ang) * 4.4, 32.6 + math.sin(ang) * 4.2),
                (cx + 29 + math.cos(ang) * 8.0, 32.6 + math.sin(ang) * 7.4)], 1.1, HOLY[8])
    a.glow(cx + 29, 32.6, 18, '#ffe9a8', strength=0.34, falloff=2.2)

    hand(a, cx - 29, 84, PLATE_W, ang=math.radians(80), r=3.9)
    hand(a, cx + 28, 70, PLATE_W, ang=math.radians(-70), r=3.9)
    a.ellipse((cx + 28, 66.6), 2.2, 1.6, PLATE_W, base=0.62)

    head_guard(a, cx, 31.0)

    # head: weathered, white beard, bald crown
    a.limb((cx, 28), (cx, 35), 4.1, 5.0, SKIN, light=(-0.5, -0.8), base=0.34)
    a.ellipse((cx, 20), 8.2, 9.4, SKIN, base=0.52, light=(-0.75, -0.9))
    a.ellipse((cx, 24.4), 6.4, 3.0, SKIN, base=0.58, light=(-0.6, -0.9))
    a.ellipse((cx, 17.0), 7.0, 2.6, SKIN, base=0.60, light=(-0.7, -0.95))
    a.line([(cx - 6.6, 18.2), (cx - 1.4, 17.2)], 1.0, SKIN[2])
    a.line([(cx + 6.6, 18.2), (cx + 1.4, 17.2)], 1.0, SKIN[2])
    for s in (-1, 1):
        a.ellipse((cx + 3.2 * s, 20.2), 2.4, 1.9, SKIN[1], base=0.62)
        a.ellipse((cx + 3.2 * s, 20.2), 1.8, 1.4, [rgb('#dce8f4')], base=0.86,
                  light=(-0.6, -0.7))
        a.ellipse((cx + 3.4 * s, 20.4), 0.9, 0.9, [rgb('#3d5f7f')], base=0.88)
        a.poly([(cx + 2.2 * s, 18.4), (cx + 4.8 * s, 18.2), (cx + 4.6 * s, 19.2), (cx + 2.0 * s, 19.4)],
               GREY_HAIR, base=0.46, light=(-0.6 * s, -0.9))
    a.ellipse((cx, 23.4), 1.9, 1.3, SKIN, base=0.62, light=(-0.8, -0.9))
    a.line([(cx, 22.0), (cx, 25.4)], 0.9, SKIN[1])
    # full beard and moustache
    a.poly([(cx - 7.4, 25), (cx + 7.4, 25), (cx + 6.4, 32), (cx + 2.4, 38), (cx, 39.4),
            (cx - 2.4, 38), (cx - 6.4, 32)], GREY_HAIR, base=0.52, light=(-0.7, -0.85),
           bulge=0.12, center=(cx, 30))
    a.poly([(cx - 5.2, 24.4), (cx + 5.2, 24.4), (cx + 4.2, 26.6), (cx - 4.2, 26.6)], GREY_HAIR,
           base=0.62, light=(-0.7, -0.85))
    for s in (-1, 1):
        a.line([(cx + 2.4 * s, 27), (cx + 1.8 * s, 36.6)], 0.9, GREY_HAIR[2])
        a.line([(cx + 5.0 * s, 27), (cx + 4.0 * s, 31.6)], 0.9, GREY_HAIR[1])
    a.line([(cx - 6.2, 26.4), (cx + 6.2, 26.4)], 0.9, GREY_HAIR[0])
    a.line([(cx - 5.0, 24.6), (cx + 5.0, 24.6)], 0.8, SKIN[2])
    # hair at the sides under the bald crown
    for s in (-1, 1):
        a.poly([(cx + 6.6 * s, 14.6), (cx + 8.8 * s, 24), (cx + 6.2 * s, 26), (cx + 5.4 * s, 18)],
               GREY_HAIR, base=0.50, light=(-0.6 * s, -0.9))
    a.poly([(cx - 6.4, 13.4), (cx + 6.4, 13.4), (cx + 5.4, 11.4), (cx - 5.4, 11.4)], GREY_HAIR,
           base=0.44, light=(-0.7, -0.9))


# --------------------------------------------------------------------------- #
# Anduin Wrynn — the High King
# --------------------------------------------------------------------------- #
def anduin(a):
    cx = 64.0
    shadow(a, 30, 5.6)

    a.poly([(cx - 16, 34), (cx + 16, 34), (cx + 24, 60), (cx + 26, 96), (cx + 18, 114),
            (cx, 116), (cx - 18, 114), (cx - 26, 96), (cx - 24, 60)], TABARD_BLUE, base=0.36,
           light=(-0.85, -0.55), bulge=0.12, center=(cx, 74))
    for s in (-1, 1):
        a.line([(cx + 9 * s, 40), (cx + 16 * s, 72), (cx + 17 * s, 100)], 1.2, GOLD[7])

    leg_plate(a, cx, PLATE_W, PLATE_D, GOLD)
    ao(a, a.ellipse((cx, 74), 16, 5.4, PLATE_W, base=0.4), 0.26)

    a.poly([(cx - 13, 68), (cx + 13, 68), (cx + 15, 90), (cx + 7, 96), (cx, 94), (cx - 7, 96),
            (cx - 15, 90)], WHITE, base=0.50, light=(-0.7, -0.85), bulge=0.10, center=(cx, 81))
    for s in (-1, 1):
        a.line([(cx + 12 * s, 70), (cx + 13.6 * s, 90)], 1.1, GOLD)
    a.poly([(cx - 14, 90), (cx + 14, 90), (cx + 14, 94.6), (cx - 14, 94.6)], GOLD, base=0.52,
           light=(-0.7, -0.9))

    # lighter plate than Varian: white steel with a gold lion
    a.poly([(cx - 15, 36), (cx + 15, 36), (cx + 18, 54), (cx + 14, 70), (cx, 74), (cx - 14, 70),
            (cx - 18, 54)], PLATE_W, base=0.50, light=(-0.75, -0.85), bulge=0.20, center=(cx, 53))
    a.poly([(cx - 14, 37), (cx + 14, 37), (cx + 12, 42), (cx - 12, 42)], PLATE_W, base=0.60,
           light=(-0.75, -0.9))
    for s in (-1, 1):
        a.line([(cx + 11 * s, 44), (cx + 7 * s, 66)], 1.1, PLATE_D[2])
        a.line([(cx + 15 * s, 46), (cx + 12 * s, 68)], 1.2, GOLD)
    a.ellipse((cx, 54), 6.0, 5.6, GOLD, base=0.58, light=(-0.7, -0.85))
    for i in range(9):
        ang = math.radians(-160 + i * 40)
        a.line([(cx + math.cos(ang) * 4.8, 54 + math.sin(ang) * 4.6),
                (cx + math.cos(ang) * 7.6, 54 + math.sin(ang) * 7.2)], 1.1, GOLD[8])
    a.ellipse((cx, 54), 3.6, 3.4, GOLD_D, base=0.50)
    a.poly([(cx - 2.8, 52.6), (cx + 2.8, 52.6), (cx + 2.2, 56.2), (cx, 57.4), (cx - 2.2, 56.2)],
           GOLD, base=0.66, light=(-0.7, -0.9))
    a.glow(cx, 54, 10, '#ffe9a8', strength=0.16, falloff=2.2)

    for s in (-1, 1):
        a.poly([(cx + 11 * s, 33), (cx + 25 * s, 36), (cx + 26 * s, 48), (cx + 12 * s, 51),
                (cx + 9 * s, 42)], PLATE_W, base=0.52, light=(-0.85 * s, -0.85), bulge=0.18,
               center=(cx + 18 * s, 42))
        a.line([(cx + 12 * s, 39), (cx + 25 * s, 41)], 1.2, GOLD)
        a.ellipse((cx + 18 * s, 43.6), 3.0, 2.6, GOLD, base=0.60, light=(-0.8 * s, -0.9))
        a.ellipse((cx + 18 * s, 42.8), 1.4, 1.2, GOLD_D, base=0.48)

    a.limb((cx - 18, 48), (cx - 22, 64), 5.4, 4.6, PLATE_W, light=(-0.7, -0.5), base=0.48)
    a.limb((cx - 22, 62), (cx - 24, 78), 4.6, 4.0, PLATE_W, light=(-0.7, -0.5), base=0.48)
    a.limb((cx + 18, 48), (cx + 22, 60), 5.4, 4.6, PLATE_W, light=(-0.7, -0.5), base=0.48)
    a.limb((cx + 22, 58), (cx + 25, 68), 4.6, 4.0, PLATE_W, light=(-0.7, -0.5), base=0.48)

    # lion-headed mace in the right hand, holy light in the left
    mace = [(cx - 24, 86), (cx - 27, 72), (cx - 29, 58)]
    a.line(mace, 3.0, LEATHER[2])
    a.line(mace, 2.0, LEATHER[5])
    a.ellipse((cx - 29.4, 52), 5.0, 4.6, GOLD, base=0.62, light=(-0.8, -0.9))
    for i in range(9):
        ang = math.radians(-172 + i * 38)
        a.polyline([(cx - 29.4 + math.cos(ang) * 4.2, 52 + math.sin(ang) * 4.0),
                    (cx - 29.4 + math.cos(ang) * 8.0, 52 + math.sin(ang) * 7.6)], 1.7, GOLD,
                   base=0.64, light=(-0.8, -0.9))
    a.ellipse((cx - 29.4, 52.6), 3.6, 3.2, GOLD_D, base=0.52, light=(-0.8, -0.9))
    a.poly([(cx - 32.6, 49.4), (cx - 30.0, 48.0), (cx - 30.4, 50.4)], GOLD, base=0.68,
           light=(-0.8, -0.9))
    a.poly([(cx - 26.2, 49.4), (cx - 28.8, 48.0), (cx - 28.4, 50.4)], GOLD, base=0.68,
           light=(-0.8, -0.9))
    a.poly([(cx - 31.8, 53.4), (cx - 27.0, 53.4), (cx - 28.2, 56.4), (cx - 30.6, 56.4)], GOLD,
           base=0.70, light=(-0.8, -0.9))
    a.ellipse((cx - 31.0, 51.6), 0.9, 0.8, GOLD_D[0], base=0.8)
    a.ellipse((cx - 27.8, 51.6), 0.9, 0.8, GOLD_D[0], base=0.8)
    hand(a, cx - 24.4, 88, PLATE_W, ang=math.radians(-76), r=3.8)

    a.glow(cx + 27, 68, 24, '#ffe9a8', strength=0.34, falloff=2.2)
    a.ellipse((cx + 27, 68), 6.2, 5.8, HOLY, base=0.76, light=(-0.7, -0.8))
    a.ellipse((cx + 27, 68), 3.6, 3.4, HOLY_HOT, base=0.98)
    for i in range(8):
        ang = math.radians(i * 45 + 14)
        a.line([(cx + 27 + math.cos(ang) * 7.2, 68 + math.sin(ang) * 6.8),
                (cx + 27 + math.cos(ang) * 12.6, 68 + math.sin(ang) * 11.8)], 1.3, HOLY_HOT[0])
        a.line([(cx + 27 + math.cos(ang) * 12.6, 68 + math.sin(ang) * 11.8),
                (cx + 27 + math.cos(ang) * 14.4, 68 + math.sin(ang) * 13.4)], 0.8, HOLY[8])
    hand(a, cx + 25.4, 72, PLATE_W, ang=math.radians(96), r=3.6)

    # heavy libram held open: gold covers, bright pages, holy light
    a.poly(rrect(cx - 34, 78, 16, 20, math.radians(-10)), GOLD_D, base=0.44,
           light=(-0.8, -0.9))
    a.poly(rrect(cx - 33.4, 79.4, 13.4, 17, math.radians(-10)), PLATE_W, base=0.72,
           light=(-0.8, -0.9))
    a.line([(cx - 26.6, 79), (cx - 26.6, 95)], 1.2, GOLD[7])
    for i2 in range(4):
        a.line([(cx - 32, 82 + i2 * 3.6), (cx - 21.4, 81 + i2 * 3.6)], 0.8, GOLD_D[3])
    a.ellipse((cx - 26.6, 88), 2.8, 3.4, HOLY, base=0.90)
    a.glow(cx - 26, 88, 14, '#ffe9a8', strength=0.30, falloff=2.1)

    # halo ring floating above the crown
    a.ellipse((cx, 5.6), 9.4, 3.0, GOLD, base=0.86, light=(-0.6, -1.0))
    a.ellipse((cx, 5.6), 7.4, 1.8, [rgb('#0b0f18')], base=0.30)
    a.glow(cx, 5.6, 16, '#ffe9a8', strength=0.34, falloff=2.0)

    head_guard(a, cx, 31.0)

    # head: young, clean shaven, blond
    a.limb((cx, 28), (cx, 35), 3.9, 4.8, SKIN, light=(-0.5, -0.8), base=0.34)
    a.ellipse((cx, 20), 7.8, 9.0, SKIN, base=0.54, light=(-0.75, -0.9))
    a.ellipse((cx, 24.0), 6.2, 3.0, SKIN, base=0.60, light=(-0.6, -0.9))
    a.ellipse((cx, 17.2), 6.8, 2.4, SKIN, base=0.62, light=(-0.7, -0.95))
    a.line([(cx - 6.2, 18.2), (cx - 1.2, 17.4)], 0.9, SKIN[2])
    a.line([(cx + 6.2, 18.2), (cx + 1.2, 17.4)], 0.9, SKIN[2])
    for s in (-1, 1):
        a.ellipse((cx + 3.0 * s, 20.4), 2.2, 1.8, SKIN[1], base=0.62)
        a.ellipse((cx + 3.0 * s, 20.4), 1.7, 1.4, [rgb('#dce8f4')], base=0.88, light=(-0.6, -0.7))
        a.ellipse((cx + 3.2 * s, 20.6), 0.9, 0.9, [rgb('#3f7fb0')], base=0.90)
    a.ellipse((cx, 23.4), 1.7, 1.2, SKIN, base=0.64, light=(-0.8, -0.9))
    a.line([(cx, 22.2), (cx, 25.0)], 0.8, SKIN[1])
    a.line([(cx - 2.2, 26.6), (cx + 2.2, 26.6)], 0.9, SKIN[2])
    a.poly([(cx - 7.6, 18.8), (cx - 7.4, 12.6), (cx, 9.6), (cx + 7.4, 12.6), (cx + 7.6, 18.8),
            (cx + 4.4, 14.6), (cx + 0.8, 16.4), (cx - 2.6, 14.2), (cx - 5.2, 16.6)], BLONDE,
           base=0.50, light=(-0.7, -0.9), bulge=0.14, center=(cx, 13))
    for s in (-1, 1):
        a.poly([(cx + 6.6 * s, 14.2), (cx + 8.0 * s, 22), (cx + 5.2 * s, 21.4), (cx + 5.2 * s, 15.4)],
               BLONDE, base=0.48, light=(-0.6 * s, -0.9))
    a.ellipse((cx, 12.4), 3.0, 1.6, GOLD, base=0.62, light=(-0.7, -0.9))
    a.ellipse((cx, 12.4), 1.4, 0.9, GOLD_D, base=0.50)


# --------------------------------------------------------------------------- #
# Khadgar — Guardian of the Arcane
# --------------------------------------------------------------------------- #
def khadgar(a):
    cx = 64.0
    shadow(a, 30, 5.6)

    # long robe, hem on the ground, no visible legs
    a.poly([(cx - 13, 44), (cx + 13, 44), (cx + 18, 74), (cx + 24, 118), (cx + 14, 124),
            (cx, 124), (cx - 14, 124), (cx - 24, 118), (cx - 18, 74)], ROBE, base=0.38,
           light=(-0.85, -0.60), bulge=0.12, center=(cx, 86))
    for s in (-1, 1):
        a.line([(cx + 6 * s, 50), (cx + 9 * s, 84), (cx + 13 * s, 120)], 1.1, ROBE_D[1])
        a.line([(cx + 14 * s, 52), (cx + 20 * s, 96), (cx + 22 * s, 118)], 1.0, ROBE[8])
    a.poly([(cx - 24, 118), (cx + 24, 118), (cx + 22, 124), (cx - 22, 124)], GOLD, base=0.46,
           light=(-0.7, -0.9))

    # gold sash and belt
    a.poly([(cx - 14, 66), (cx + 14, 66), (cx + 13, 73), (cx, 76), (cx - 13, 73)], GOLD,
           base=0.52, light=(-0.7, -0.85))
    a.ellipse((cx, 71), 3.8, 3.2, ARCANE, base=0.78, light=(-0.7, -0.85))
    a.glow(cx, 71, 9, '#a888f0', strength=0.26, falloff=2.0)

    # over robe
    a.poly([(cx - 11, 40), (cx + 11, 40), (cx + 15, 60), (cx + 12, 84), (cx - 12, 84),
            (cx - 15, 60)], ROBE, base=0.44, light=(-0.8, -0.85), bulge=0.16, center=(cx, 62))
    a.line([(cx, 42), (cx, 82)], 1.0, ROBE_D[0])
    for s in (-1, 1):
        a.poly([(cx + 4 * s, 42), (cx + 11 * s, 44), (cx + 12 * s, 60), (cx + 3 * s, 60)],
               ROBE_D, base=0.48, light=(-0.7 * s, -0.9))
        a.line([(cx + 8 * s, 44), (cx + 9 * s, 60)], 1.0, GOLD[6])

    # wide sleeves and arms
    a.limb((cx - 14, 46), (cx - 22, 62), 7.0, 6.2, ROBE, light=(-0.7, -0.5), base=0.44)
    a.limb((cx + 14, 46), (cx + 21, 56), 7.0, 6.2, ROBE, light=(-0.7, -0.5), base=0.44)
    a.limb((cx - 22, 60), (cx - 26, 72), 5.6, 4.4, ROBE, light=(-0.7, -0.5), base=0.42)
    a.poly([(cx - 33, 66), (cx - 21, 70), (cx - 19, 80), (cx - 30, 82)], ROBE_D, base=0.48,
           light=(-0.8, -0.85), bulge=0.12, center=(cx - 26, 75))
    a.limb((cx + 21, 54), (cx + 27, 44), 5.6, 4.4, ROBE, light=(-0.7, -0.5), base=0.44)

    # staff with a floating crystal, held in the left hand
    staff = [(cx - 33, 124), (cx - 33, 96), (cx - 32, 68), (cx - 32, 42), (cx - 32, 26)]
    a.line(staff, 4.4, WOOD[2])
    a.line(staff, 3.0, WOOD[5])
    a.line([(p[0] - 1.2, p[1]) for p in staff], 1.0, WOOD[8])
    for i in range(3):
        a.ellipse((cx - 32.4, 38 + i * 22), 3.0, 2.6, GOLD, base=0.52, light=(-0.7, -0.85))
    for s in (-1, 1):
        a.polyline([(cx - 32, 26), (cx - 32 + 5.4 * s, 20), (cx - 32 + 8.4 * s, 13)], 2.2, GOLD,
                   base=0.54, light=(-0.7, -0.9))
    a.ellipse((cx - 32, 12), 6.2, 6.0, ARCANE, base=0.72, light=(-0.7, -0.9))
    a.ellipse((cx - 32, 12), 3.4, 3.2, ARCANE_HOT, base=0.92)
    a.glow(cx - 32, 12, 20, '#a888f0', strength=0.34, falloff=2.1)
    hand(a, cx - 30.4, 68, SKIN, ang=math.radians(88), r=3.7)

    # arcane orb in the raised right hand plus floating runes
    a.ellipse((cx + 30, 38), 5.6, 5.2, ARCANE, base=0.74, light=(-0.7, -0.85))
    a.ellipse((cx + 30, 38), 2.8, 2.6, ARCANE_HOT, base=0.94)
    a.glow(cx + 30, 38, 16, '#a888f0', strength=0.30, falloff=2.2)
    hand(a, cx + 28, 44, SKIN, ang=math.radians(-84), r=3.6)
    glyphs = [
        [(44, 26), (44, 34), (41, 31), (47, 31)],
        [(46, 70), (42, 74), (46, 78), (50, 74), (46, 70)],
        [(20, 84), (20, 92), (17, 88), (23, 88)],
        [(38, 96), (35, 98), (38, 102)],
    ]
    for i, g in enumerate(glyphs):
        a.line(g, 1.5, ARCANE[8])
        a.line(g, 0.7, ARCANE_HOT[0])
        a.glow(g[0][0], g[0][1] + 2, 8, '#a888f0', strength=0.20, falloff=2.0)

    # head: older mage, grey hair, trimmed beard
    a.limb((cx, 30), (cx, 37), 3.8, 4.6, SKIN, light=(-0.5, -0.8), base=0.34)
    a.poly([(cx - 12, 34), (cx + 12, 34), (cx + 10, 42), (cx, 45), (cx - 10, 42)], ROBE_D,
           base=0.42, light=(-0.7, -0.9), bulge=0.12, center=(cx, 38))
    a.ellipse((cx, 20), 7.8, 9.0, SKIN, base=0.52, light=(-0.75, -0.9))
    a.ellipse((cx, 24.0), 6.0, 2.8, SKIN, base=0.58, light=(-0.6, -0.9))
    a.ellipse((cx, 17.0), 6.8, 2.6, SKIN, base=0.58, light=(-0.7, -0.95))
    a.line([(cx - 6.2, 18.2), (cx - 1.2, 17.4)], 0.9, SKIN[2])
    a.line([(cx + 6.2, 18.2), (cx + 1.2, 17.4)], 0.9, SKIN[2])
    for s in (-1, 1):
        a.ellipse((cx + 3.0 * s, 20.2), 2.2, 1.7, SKIN[1], base=0.62)
        a.ellipse((cx + 3.0 * s, 20.2), 1.7, 1.3, [rgb('#e8f4ff')], base=0.90,
                  light=(-0.6, -0.7))
        a.ellipse((cx + 3.2 * s, 20.4), 0.9, 0.9, [rgb('#3a6a8f')], base=0.90)
    a.ellipse((cx, 23.4), 1.8, 1.2, SKIN, base=0.64, light=(-0.8, -0.9))
    a.line([(cx, 22.2), (cx, 25.2)], 0.8, SKIN[1])
    a.poly([(cx - 6.4, 25.4), (cx + 6.4, 25.4), (cx + 5.0, 32), (cx + 1.8, 36), (cx, 37),
            (cx - 1.8, 36), (cx - 5.0, 32)], GREY_HAIR, base=0.56, light=(-0.7, -0.85),
           bulge=0.12, center=(cx, 29))
    a.poly([(cx - 4.6, 24.8), (cx + 4.6, 24.8), (cx + 3.6, 26.6), (cx - 3.6, 26.6)], GREY_HAIR,
           base=0.66, light=(-0.7, -0.85))
    a.poly([(cx - 7.8, 18.4), (cx - 7.6, 11.8), (cx, 8.8), (cx + 7.6, 11.8), (cx + 7.8, 18.4),
            (cx + 3.0, 13.6), (cx - 2.0, 15.0), (cx - 5.6, 13.2)], GREY_HAIR, base=0.50,
           light=(-0.7, -0.9), bulge=0.14, center=(cx, 12))


# --------------------------------------------------------------------------- #
# Velen — the Prophet of the Light
# --------------------------------------------------------------------------- #
def velen(a):
    cx = 64.0
    shadow(a, 31, 5.8)

    # radiance behind the prophet
    a.glow(cx, 44, 46, '#fff0c0', strength=0.16, falloff=2.4)

    # long vestment with a blue stole
    a.poly([(cx - 13, 44), (cx + 13, 44), (cx + 19, 76), (cx + 25, 116), (cx + 14, 124),
            (cx, 124), (cx - 14, 124), (cx - 25, 116), (cx - 19, 76)], VESTMENT, base=0.40,
           light=(-0.85, -0.60), bulge=0.12, center=(cx, 86))
    for s in (-1, 1):
        a.line([(cx + 6 * s, 50), (cx + 10 * s, 86), (cx + 14 * s, 120)], 1.1, GOLD[6])
        a.line([(cx + 15 * s, 54), (cx + 20 * s, 96), (cx + 22 * s, 118)], 1.0, GOLD_D[5])
    a.poly([(cx - 6, 46), (cx + 6, 46), (cx + 7, 92), (cx, 100), (cx - 7, 92)], DEEP_BLUE,
           base=0.46, light=(-0.7, -0.9), bulge=0.10, center=(cx, 70))
    for i in range(4):
        a.ellipse((cx, 56 + i * 11), 3.0, 2.6, HOLY, base=0.72, light=(-0.7, -0.85))
    a.poly([(cx - 25, 116), (cx + 25, 116), (cx + 23, 123), (cx - 23, 123)], GOLD, base=0.48,
           light=(-0.7, -0.9))

    # shoulders and arms
    a.poly([(cx - 12, 38), (cx + 12, 38), (cx + 16, 56), (cx + 12, 74), (cx, 78), (cx - 12, 74),
            (cx - 16, 56)], VESTMENT, base=0.46, light=(-0.8, -0.85), bulge=0.16, center=(cx, 58))
    for s in (-1, 1):
        a.poly([(cx + 11 * s, 36), (cx + 23 * s, 39), (cx + 24 * s, 50), (cx + 12 * s, 53),
                (cx + 9 * s, 44)], GOLD, base=0.50, light=(-0.85 * s, -0.85), bulge=0.18,
               center=(cx + 17 * s, 45))
        a.ellipse((cx + 17 * s, 45), 3.2, 2.8, HOLY, base=0.76, light=(-0.8 * s, -0.9))
    a.limb((cx - 17, 50), (cx - 23, 66), 6.0, 5.0, VESTMENT, light=(-0.7, -0.5), base=0.44)
    a.limb((cx - 23, 64), (cx - 27, 78), 5.0, 4.2, DRAENEI, light=(-0.7, -0.5), base=0.44)
    a.limb((cx + 17, 50), (cx + 23, 62), 6.0, 5.0, VESTMENT, light=(-0.7, -0.5), base=0.44)
    a.limb((cx + 23, 60), (cx + 27, 70), 5.0, 4.2, DRAENEI, light=(-0.7, -0.5), base=0.44)

    # staff of light, tall in the left hand
    staff = [(cx - 31, 124), (cx - 31, 96), (cx - 30, 66), (cx - 30, 40), (cx - 30, 24)]
    a.line(staff, 4.0, WOOD[2])
    a.line(staff, 2.8, GOLD_D[2])
    a.line([(p[0] - 1.1, p[1]) for p in staff], 1.0, GOLD[7])
    for s in (-1, 1):
        a.polyline([(cx - 30, 24), (cx - 30 + 6.0 * s, 19), (cx - 30 + 9.4 * s, 11)], 2.0, GOLD,
                   base=0.56, light=(-0.7, -0.9))
    a.ellipse((cx - 30, 12), 6.0, 5.8, HOLY, base=0.74, light=(-0.7, -0.9))
    a.ellipse((cx - 30, 12), 3.2, 3.0, HOLY_HOT, base=0.96)
    a.glow(cx - 30, 12, 20, '#ffe9a8', strength=0.34, falloff=2.1)
    hand(a, cx - 28.4, 76, DRAENEI, ang=math.radians(90), r=3.4, fingers=4, tone=0.56)

    a.ellipse((cx + 28, 72), 5.2, 4.8, HOLY, base=0.74, light=(-0.7, -0.8))
    a.ellipse((cx + 28, 72), 2.8, 2.6, HOLY_HOT, base=0.96)
    a.glow(cx + 28, 72, 17, '#ffe9a8', strength=0.30, falloff=2.2)
    hand(a, cx + 27, 66, DRAENEI, ang=math.radians(-80), r=3.4, fingers=4, tone=0.56)

    # head: blue draenei, glowing eyes, white beard, swept horns
    a.limb((cx, 30), (cx, 37), 4.0, 4.8, DRAENEI, light=(-0.5, -0.8), base=0.34)
    a.ellipse((cx, 21), 8.8, 9.8, DRAENEI, base=0.54, light=(-0.75, -0.9))
    a.ellipse((cx, 25.0), 6.2, 3.0, DRAENEI, base=0.58, light=(-0.6, -0.9))
    a.ellipse((cx, 18.0), 6.8, 2.6, DRAENEI, base=0.58, light=(-0.7, -0.95))
    a.line([(cx - 6.2, 19.2), (cx - 1.2, 18.4)], 0.9, DRAENEI_D[1])
    a.line([(cx + 6.2, 19.2), (cx + 1.2, 18.4)], 0.9, DRAENEI_D[1])
    for s in (-1, 1):
        a.ellipse((cx + 3.0 * s, 21.2), 2.4, 1.9, DRAENEI_D, base=0.64)
        a.ellipse((cx + 3.0 * s, 21.2), 1.8, 1.4, HOLY_HOT, base=0.98)
        a.glow(cx + 3.0 * s, 21.2, 8, '#ffe9a8', strength=0.34, falloff=1.9)
    a.ellipse((cx, 24.2), 1.8, 1.2, DRAENEI, base=0.62, light=(-0.8, -0.9))
    a.line([(cx, 23.0), (cx, 26.0)], 0.8, DRAENEI_D[1])
    # long white beard with tendrils
    a.poly([(cx - 6.6, 26), (cx + 6.6, 26), (cx + 5.4, 34), (cx + 2.6, 42), (cx, 44),
            (cx - 2.6, 42), (cx - 5.4, 34)], GREY_HAIR, base=0.56, light=(-0.7, -0.85),
           bulge=0.12, center=(cx, 33))
    for s in (-1, 1):
        a.line([(cx + 2.4 * s, 28), (cx + 1.8 * s, 41.6)], 0.9, GREY_HAIR[2])
        a.polyline([(cx + 5.6 * s, 28), (cx + 7.6 * s, 34), (cx + 7.0 * s, 40)], 1.6, GREY_HAIR,
                   base=0.52, light=(-0.7 * s, -0.85))
    a.ellipse((cx, 41.4), 2.2, 1.8, GOLD, base=0.62, light=(-0.7, -0.85))
    # forehead plate and horns
    a.poly([(cx - 6.4, 15.4), (cx + 6.4, 15.4), (cx + 5.4, 12.4), (cx, 10.4), (cx - 5.4, 12.4)],
           GOLD, base=0.54, light=(-0.7, -0.9))
    a.ellipse((cx, 13.4), 1.8, 1.6, HOLY_HOT, base=0.94)
    for s in (-1, 1):
        horn = [(cx + 6.4 * s, 15), (cx + 10.4 * s, 10), (cx + 14.4 * s, 6.6), (cx + 19.4 * s, 5.2),
                (cx + 23.4 * s, 6.6)]
        a.polyline(horn, 3.4, [HORN_D[0]], base=0.95, taper=True)
        a.polyline(horn, 2.4, HORN, base=0.58, taper=True, light=(-0.6 * s, -0.95))
        for t in (0.24, 0.46, 0.68, 0.86):
            hx2 = cx + (6.4 + t * 17.0) * s
            hy2 = 15.0 - t * 9.0
            a.line([(hx2 - 1.6, hy2 + 1.4), (hx2 + 1.4, hy2 - 1.4)], 0.8, HORN_D[2])
        a.ellipse((cx + 23.4 * s, 6.6), 1.6, 1.4, HORN, base=0.66, light=(-0.6 * s, -0.95))
        a.polyline([(cx + 9.0 * s, 12.0), (cx + 12.0 * s, 16.6)], 1.5, HORN, base=0.50,
                   taper=True, light=(-0.6 * s, -0.95))
    # tendrils from the jaw
    for s in (-1, 1):
        a.polyline([(cx + 4.4 * s, 28), (cx + 6.4 * s, 33), (cx + 6.0 * s, 38)], 1.5, DRAENEI,
                   base=0.54, light=(-0.7 * s, -0.85))


BUILDERS = {
    'uther': (uther, '#ffe9c0'),
    'anduin': (anduin, '#e8f0ff'),
    'khadgar': (khadgar, '#d8ccff'),
    'velen': (velen, '#fff0c0'),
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
