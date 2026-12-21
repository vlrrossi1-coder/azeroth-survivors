"""Two champions at 192x192: Tyrande Whisperwind (Night Warrior) and Jaina
Proudmoore. Same layered pipeline, each with her own silhouette and magic."""

import math

from artkit import Art, hue_ramp, rgb
from scale import Scaled
from shapes import blade, offset_poly, spike

OUTLINE = '#0e0c16'

ELF = hue_ramp('#8a6fbe', steps=9, hue_up=0.018, hue_down=0.075, light=(0.38, 1.14))
ELF_D = hue_ramp('#5b4384', steps=6, light=(0.36, 1.0))
TEAL_HAIR = hue_ramp('#2f8f96', steps=9, hue_up=0.012, hue_down=0.055, light=(0.40, 1.16))
SILVER = hue_ramp('#c3cee0', steps=9, light=(0.44, 1.18))
SILVER_D = hue_ramp('#6b7793', steps=6, light=(0.34, 1.0))
WHITE = hue_ramp('#e8eef8', steps=9, light=(0.48, 1.18))
GOLD = hue_ramp('#d8b04e', steps=9, light=(0.44, 1.16))
GOLD_D = hue_ramp('#8a6a24', steps=6, light=(0.34, 1.0))
MOON = hue_ramp('#bcd8ff', steps=8, light=(0.55, 1.22))
MOON_HOT = [rgb('#e8f4ff'), rgb('#f8fcff'), rgb('#ffffff')]
LEATHER = hue_ramp('#5f4229', steps=8, light=(0.38, 1.08))
WOOD = hue_ramp('#6d5a8c', steps=8, light=(0.38, 1.10))

SKIN_H = hue_ramp('#d8a882', steps=9, hue_up=0.020, hue_down=0.070, light=(0.40, 1.16))
BLONDE = hue_ramp('#e8cf8a', steps=9, light=(0.46, 1.18))
BLUE = hue_ramp('#3c5fbf', steps=9, hue_up=0.012, hue_down=0.060, light=(0.34, 1.16))
BLUE_D = hue_ramp('#243a7a', steps=6, light=(0.32, 1.0))
FROST = hue_ramp('#8fe4ff', steps=9, light=(0.52, 1.20))
FROST_HOT = [rgb('#d8f8ff'), rgb('#f0feff'), rgb('#ffffff')]
ICE = hue_ramp('#5fb8e8', steps=8, light=(0.44, 1.16))



def face_detail(a, cx, cy, ramp, shade, eye_y=None, mouth=2.4):
    """Brow, nose, cheek and mouth so the head is not a blank oval at 192 px."""
    ey = cy if eye_y is None else eye_y
    a.ellipse((cx, cy + 3.4), 6.2, 3.6, ramp, base=0.44, light=(-0.5, -0.9))
    a.ellipse((cx, cy - 2.2), 7.0, 3.0, ramp, base=0.60, light=(-0.7, -0.9))
    a.ellipse((cx, ey + 3.2), 1.5, 2.2, ramp, base=0.64, light=(-0.9, -0.5))
    a.line([(cx, ey + 1.4), (cx, ey + 4.6)], 0.9, shade)
    a.line([(cx - mouth, ey + 7.4), (cx + mouth, ey + 7.4)], 0.9, shade)
    a.ellipse((cx - 4.0, ey + 5.4), 1.5, 1.0, ramp, base=0.40, light=(-0.7, -0.6))
    a.ellipse((cx + 4.0, ey + 5.4), 1.5, 1.0, ramp, base=0.40, light=(0.7, -0.6))


def base(a, native):
    k = native / 128.0
    return k


def shadow(a, w=30, h=6):
    a.ellipse((64, 122), w, h, hue_ramp('#0a0812', steps=3, light=(0.6, 0.9)), base=0.4)


def tyrande(a, k):
    cx = 64.0
    shadow(a, 29, 5.6)
    # long robe with a silver hem, plus a cape behind
    a.poly([(cx - 13, 40), (cx - 22, 62), (cx - 28, 96), (cx - 20, 122), (cx, 124),
            (cx + 20, 122), (cx + 28, 96), (cx + 22, 62), (cx + 13, 40)], WHITE, base=0.42,
           light=(-0.8, -0.6), bulge=0.12, center=(cx, 84))
    for s in (-1, 1):
        a.line([(cx + 9 * s, 46), (cx + 17 * s, 78), (cx + 21 * s, 110), (cx + 17 * s, 120)],
               1.2, SILVER_D[1])
        a.line([(cx + 15 * s, 52), (cx + 24 * s, 88), (cx + 26 * s, 114)], 1.0, SILVER_D[2])
    # inner robe and sash
    a.poly([(cx - 9, 44), (cx + 9, 44), (cx + 12, 92), (cx, 100), (cx - 12, 92)], SILVER, base=0.44,
           light=(-0.7, -0.9), bulge=0.12, center=(cx, 70))
    a.poly([(cx - 12, 60), (cx + 12, 60), (cx + 11, 66), (cx - 11, 66)], GOLD, base=0.48,
           light=(-0.7, -0.9))
    a.ellipse((cx, 63), 3.6, 3.0, MOON, base=0.74, light=(-0.7, -0.8))
    a.glow(cx, 63, 8, '#bcd8ff', strength=0.26, falloff=2.0)
    # torso: silver breastplate over white cloth
    a.poly([(cx - 12, 34), (cx - 15, 46), (cx - 10, 58), (cx + 10, 58), (cx + 15, 46), (cx + 12, 34),
            (cx + 8, 30), (cx - 8, 30)], SILVER, base=0.46, light=(-0.8, -0.8), bulge=0.18,
           center=(cx, 44))
    a.line([(cx, 36), (cx, 56)], 1.0, SILVER_D[1])
    a.ellipse((cx, 44), 3.4, 3.0, MOON, base=0.76, light=(-0.7, -0.8))
    a.glow(cx, 44, 9, '#bcd8ff', strength=0.24, falloff=2.2)
    for s in (-1, 1):
        a.ellipse((cx + 8 * s, 40), 1.7, 1.7, GOLD, base=0.60)
    # pauldrons with moon crescents
    for s in (-1, 1):
        a.poly([(cx + 11 * s, 30), (cx + 23 * s, 34), (cx + 24 * s, 45), (cx + 12 * s, 46),
                (cx + 10 * s, 39)], SILVER, base=0.46, light=(-0.8 * s, -0.9), bulge=0.16,
               center=(cx + 17 * s, 39))
        pts_c = []
        for i in range(9):
            t = i / 8.0
            ang = math.radians(-100 + 200 * t)
            pts_c.append((cx + 17 * s + math.cos(ang) * 4.6,
                          38 + math.sin(ang) * 4.6))
        a.poly(offset_poly(pts_c, [1.0] * 9), MOON, base=0.70, light=(-0.7, -0.9))
    # arms: left holds the bow of Elune
    for s in (-1, 1):
        a.limb((cx + 17 * s, 38), (cx + 21 * s, 56), 5.6, 4.6, SILVER, light=(-0.7 * s, -0.5),
               base=0.42)
        a.limb((cx + 21 * s, 54), (cx + 19 * s, 72), 4.6, 4.0, ELF, light=(-0.7 * s, -0.5), base=0.44)
        a.ellipse((cx + 18.5 * s, 75), 4.4, 4.0, ELF, base=0.52, light=(-0.7 * s, -0.7))
    # head: long teal hair, silver tiara, glowing eyes
    a.limb((cx, 27), (cx, 33), 4.0, 4.8, ELF, light=(-0.5, -0.8), base=0.36)
    a.ellipse((cx, 21), 8.4, 9.6, ELF, base=0.48, light=(-0.75, -0.9))
    for s in (-1, 1):
        a.poly([(cx + 7.6 * s, 17), (cx + 15.4 * s, 8), (cx + 17.4 * s, 11), (cx + 9.2 * s, 23)],
               ELF, base=0.54, light=(0.6 * s, -0.9))
        a.ellipse((cx + 3.0 * s, 21), 1.6, 1.2, MOON_HOT, base=0.98, light=(-0.6, -0.7))
        a.glow(cx + 3.0 * s, 21, 6, '#bcd8ff', strength=0.30, falloff=1.9)
        a.limb((cx + 8 * s, 18), (cx + 11 * s, 44), 4.4, 3.0, TEAL_HAIR, light=(-0.6 * s, -0.5),
               base=0.42)
        a.limb((cx + 11 * s, 42), (cx + 12 * s, 62), 3.0, 1.8, TEAL_HAIR, light=(-0.6 * s, -0.5),
               base=0.38)
    a.poly([(cx - 8.4, 18), (cx - 7.6, 12), (cx, 8.6), (cx + 7.6, 12), (cx + 8.4, 18), (cx, 15)],
           TEAL_HAIR, base=0.46, light=(-0.7, -0.9), bulge=0.14, center=(cx, 13))
    face_detail(a, cx, 21, ELF, '#513a6e', eye_y=21, mouth=2.2)
    # tiara
    a.poly([(cx - 7, 13.4), (cx + 7, 13.4), (cx + 6, 16), (cx - 6, 16)], SILVER, base=0.52,
           light=(-0.7, -0.9))
    a.ellipse((cx, 13), 2.2, 2.0, MOON, base=0.84, light=(-0.7, -0.8))
    a.glow(cx, 13, 7, '#bcd8ff', strength=0.30, falloff=2.0)
    # quiver on the back, white fletchings over the shoulder
    a.poly([(cx + 16, 40), (cx + 24, 36), (cx + 27, 62), (cx + 19, 66)], WOOD, base=0.36,
           light=(0.7, -0.9))
    for i2 in range(3):
        a.line([(cx + 18.4 + i2 * 2.4, 40 - i2), (cx + 17.4 + i2 * 2.4, 30)], 1.6, WHITE[6])
        a.poly([(cx + 17.4 + i2 * 2.4, 30), (cx + 19.6 + i2 * 2.4, 25.4),
                (cx + 20.6 + i2 * 2.4, 31)], WHITE[4], base=0.70)
    # bow of Elune: heavy silver limbs, bright string, nocked moon arrow
    bx = cx - 22
    limb_pts = [(bx - 1, 18), (bx - 13, 40), (bx - 15, 62), (bx - 10, 84), (bx, 106)]
    a.line(limb_pts, 7.0, WOOD[2])
    a.line(limb_pts, 5.4, SILVER[4])
    a.line(limb_pts, 3.4, SILVER[7])
    a.line([(p[0] - 1.2, p[1]) for p in limb_pts], 1.6, rgb('#f6fbff'))
    for s2 in (-1, 1):
        a.ellipse((bx - 2 + s2 * 1.4, 18 if s2 < 0 else 106), 2.6, 2.2, MOON, base=0.80)
    a.line([(bx - 1, 20), (bx, 104)], 1.9, rgb('#eef8ff'))
    a.line([(bx - 9, 62), (bx + 10, 62)], 2.4, rgb('#f4e9c0'))
    a.poly([(bx + 10, 62), (bx + 20, 58), (bx + 20, 66)], MOON_HOT, base=0.98)
    a.line([(bx + 4, 62), (bx + 16, 62)], 1.0, rgb('#ffffff'))
    a.glow(bx - 4, 62, 26, '#bcd8ff', strength=0.30, falloff=2.2)
    a.glow(bx + 12, 62, 14, '#e8f4ff', strength=0.26, falloff=2.0)


def jaina(a, k):
    cx = 64.0
    shadow(a, 28, 5.4)
    # frost aura behind
    a.glow(cx, 60, 58, '#8fe4ff', strength=0.10, falloff=3.0)
    # wide arcane mantle: a broad silhouette that no other caster shares
    a.poly([(cx - 30, 44), (cx - 16, 30), (cx + 16, 30), (cx + 30, 44), (cx + 26, 74),
            (cx + 14, 88), (cx - 14, 88), (cx - 26, 74)], BLUE, base=0.34,
           light=(-0.7, -0.9), bulge=0.16, center=(cx, 58))
    for s2 in (-1, 1):
        a.line([(cx + 27 * s2, 50), (cx + 22 * s2, 84)], 1.4, BLUE_D[2])
        a.line([(cx + 20 * s2, 38), (cx + 15 * s2, 86)], 1.0, BLUE_D[1])
    # three frost shards circling the caster
    import math as _m
    for i2 in range(3):
        ang = -0.9 + i2 * 1.15
        ox = cx + _m.cos(ang) * 30
        oy = 52 + _m.sin(ang) * 12
        a.poly([(ox, oy - 7), (ox + 3.6, oy), (ox, oy + 7), (ox - 3.6, oy)], FROST, base=0.78,
               light=(-0.7, -0.9))
        a.glow(ox, oy, 9, '#8fe4ff', strength=0.22, falloff=2.2)
    # long coat with a blue tabard
    a.poly([(cx - 12, 38), (cx - 21, 62), (cx - 26, 96), (cx - 18, 122), (cx, 124),
            (cx + 18, 122), (cx + 26, 96), (cx + 21, 62), (cx + 12, 38)], WHITE, base=0.44,
           light=(-0.8, -0.6), bulge=0.12, center=(cx, 84))
    for s in (-1, 1):
        a.line([(cx + 10 * s, 44), (cx + 18 * s, 76), (cx + 21 * s, 108), (cx + 17 * s, 120)],
               1.2, SILVER_D[1])
    a.poly([(cx - 9, 40), (cx + 9, 40), (cx + 12, 94), (cx, 102), (cx - 12, 94)], BLUE, base=0.42,
           light=(-0.7, -0.9), bulge=0.12, center=(cx, 68))
    a.line([(cx, 42), (cx, 100)], 1.2, BLUE_D[1])
    for s in (-1, 1):
        a.line([(cx + 5 * s, 46), (cx + 7 * s, 96)], 0.9, GOLD_D[2])
    # belt and frost gem
    a.poly([(cx - 12, 58), (cx + 12, 58), (cx + 11, 64), (cx - 11, 64)], GOLD, base=0.50,
           light=(-0.7, -0.9))
    a.ellipse((cx, 61), 3.6, 3.0, FROST, base=0.78, light=(-0.7, -0.8))
    a.glow(cx, 61, 9, '#8fe4ff', strength=0.30, falloff=2.0)
    # torso, white with gold trim
    a.poly([(cx - 12, 32), (cx - 15, 44), (cx - 10, 56), (cx + 10, 56), (cx + 15, 44), (cx + 12, 32),
            (cx + 8, 28), (cx - 8, 28)], WHITE, base=0.46, light=(-0.8, -0.8), bulge=0.18,
           center=(cx, 42))
    a.line([(cx - 9, 36), (cx, 46), (cx + 9, 36)], 1.2, GOLD[5])
    for s in (-1, 1):
        a.poly([(cx + 10 * s, 30), (cx + 21 * s, 33), (cx + 22 * s, 43), (cx + 11 * s, 45),
                (cx + 9 * s, 38)], WHITE, base=0.48, light=(-0.8 * s, -0.9), bulge=0.16,
               center=(cx + 15 * s, 37))
        a.line([(cx + 11 * s, 35), (cx + 21 * s, 37)], 1.0, GOLD[5])
        a.ellipse((cx + 4.6 * s, 36), 1.4, 1.4, FROST, base=0.72)
    # arms: right holds the staff
    for s in (-1, 1):
        a.limb((cx + 14 * s, 36), (cx + 18 * s, 54), 5.4, 4.4, WHITE, light=(-0.7 * s, -0.5),
               base=0.44)
        a.limb((cx + 18 * s, 52), (cx + 17 * s, 70), 4.4, 3.8, WHITE, light=(-0.7 * s, -0.5),
               base=0.44)
        a.ellipse((cx + 16.6 * s, 73), 4.2, 3.8, SKIN_H, base=0.54, light=(-0.7 * s, -0.7))
    # head: blonde hair with a white lock, circlet
    a.limb((cx, 25), (cx, 31), 3.8, 4.6, SKIN_H, light=(-0.5, -0.8), base=0.36)
    a.ellipse((cx, 19), 8.0, 9.2, SKIN_H, base=0.50, light=(-0.75, -0.9))
    a.poly([(cx - 8.4, 16), (cx - 7.6, 9.6), (cx, 6.4), (cx + 7.6, 9.6), (cx + 8.4, 16), (cx, 13)],
           BLONDE, base=0.48, light=(-0.7, -0.9), bulge=0.14, center=(cx, 11))
    for s in (-1, 1):
        a.limb((cx + 8 * s, 14), (cx + 10 * s, 36), 4.0, 2.6, BLONDE, light=(-0.6 * s, -0.5),
               base=0.42)
        a.ellipse((cx + 2.9 * s, 19), 1.5, 1.2, FROST_HOT, base=0.98, light=(-0.6, -0.7))
        a.glow(cx + 2.9 * s, 19, 5.5, '#8fe4ff', strength=0.28, falloff=1.9)
    face_detail(a, cx, 19, SKIN_H, '#8a5f45', eye_y=19, mouth=2.2)
    a.limb((cx - 6, 10), (cx - 8, 30), 2.0, 1.4, WHITE, light=(-0.6, -0.5), base=0.56)
    a.line([(cx - 6.6, 15), (cx + 6.6, 15)], 1.4, GOLD[6])
    a.ellipse((cx, 15), 1.6, 1.4, FROST, base=0.86)
    # staff with a frost crystal
    sx = cx + 22
    a.limb((sx, 110), (sx + 2, 24), 2.4, 2.0, WOOD, light=(-0.8, -0.4), base=0.40)
    a.poly([(sx - 5, 24), (sx + 8, 24), (sx + 9, 30), (sx - 6, 30)], GOLD, base=0.50,
           light=(-0.7, -0.9))
    a.poly([(sx + 1.5, 4), (sx + 8, 14), (sx + 1.5, 26), (sx - 5, 14)], ICE, base=0.56,
           light=(-0.8, -0.9))
    a.poly([(sx + 1.5, 8), (sx + 5, 15), (sx + 1.5, 22), (sx - 2, 15)], FROST_HOT, base=0.92)
    a.glow(sx + 1.5, 15, 18, '#8fe4ff', strength=0.34, falloff=2.1)
    # floating frost shards
    for (hx, hy, hr) in ((cx - 24, 40, 3.0), (cx - 28, 62, 2.4), (cx + 30, 52, 2.6)):
        a.ellipse((hx, hy), hr, hr * 1.6, ICE, base=0.62, light=(-0.7, -0.8))
        a.glow(hx, hy, hr * 2.6, '#8fe4ff', strength=0.16, falloff=2.2)


BUILDERS = {
    'tyrande': tyrande,
    'jaina': jaina,
}


def build(key, native=192, ss=None, colors=64):
    k = native / 128.0
    ss = ss or max(2, int(round(1024.0 / max(64, native))))
    a = Art(native, native, ss=ss)
    inner = Scaled(Art(native, native, ss=ss), k)
    BUILDERS[key](inner, k)
    a.blend(inner.a, inner.rgb)
    a.rim('#e8eef8', dx=-1 * k, dy=0, mix=0.34)
    a.rim('#14122a', dx=1 * k, dy=0, mix=0.42)
    a.outline(OUTLINE, thickness=max(1, int(round(k))))
    small = a.downsample(native, native).despeckle(1)
    small.outline(OUTLINE, thickness=1)
    return small.quantize(colors=colors)


if __name__ == '__main__':
    import sys
    for key in BUILDERS:
        art = build(key)
        path = '/tmp/%s192.png' % key
        art.save(path)
        print(path, 'colors:', art.colors_used())
