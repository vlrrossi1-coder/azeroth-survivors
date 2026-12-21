"""Three world-exclusive enemies forged at 64 px.

The rest of the roster lives in enemies.py; these are the signatures of the
deeper worlds: a fel imp for Antorus, a geist for Icecrown and a bog brute for
Zangarmarsh. Same kit, same light, same one-pixel outline, so they sit next to
the others without looking pasted in.
"""

import os

from artkit import Art, hue_ramp, rgb
from shapes import spike

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
OUT = os.path.join(ROOT, 'assets', 'enemies')
OUTLINE = '#12101a'

IMP_SKIN = hue_ramp('#b23a2a', steps=9, hue_up=0.02, hue_down=0.06, light=(0.30, 1.18))
IMP_SKIN_D = hue_ramp('#6d1f16', steps=6, light=(0.34, 1.0))
FEL = hue_ramp('#7ceb3a', steps=8, light=(0.46, 1.22))
FEL_HOT = [rgb('#eaffd0'), rgb('#ffffff')]
HORN = hue_ramp('#d8c9a8', steps=6, light=(0.42, 1.16))
WING = hue_ramp('#4a1f3a', steps=7, light=(0.34, 1.08))
WING_D = hue_ramp('#2a1020', steps=5, light=(0.32, 1.0))

GEIST_SKIN = hue_ramp('#8fa8b8', steps=9, hue_up=0.012, hue_down=0.05, light=(0.30, 1.20))
GEIST_D = hue_ramp('#45606f', steps=6, light=(0.34, 1.0))
RAG = hue_ramp('#3c4a58', steps=7, light=(0.30, 1.06))
ICE_EYE = hue_ramp('#9ff0ff', steps=6, light=(0.52, 1.24))
BONE = hue_ramp('#d8e2e8', steps=6, light=(0.44, 1.14))

BOG_SKIN = hue_ramp('#5d7a3a', steps=9, hue_up=0.02, hue_down=0.06, light=(0.28, 1.16))
BOG_D = hue_ramp('#33451f', steps=6, light=(0.32, 1.0))
MOSS = hue_ramp('#7ba83c', steps=7, light=(0.40, 1.14))
MUSH = hue_ramp('#78e6d2', steps=6, light=(0.52, 1.20))
BOG_EYE = [rgb('#ffe066'), rgb('#fff6c0')]


def shadow(a, w=14):
    a.ellipse((32, 61.5), w, 2.6, hue_ramp('#0c0a10', steps=3, light=(0.6, 0.9)), base=0.4)


def imp(a):
    """Small fel demon: bat wings, horns, clawed hands, hooves."""
    cx = 32.0
    shadow(a, 11)
    for s in (-1, 1):
        a.poly([(cx + 3 * s, 20), (cx + 24 * s, 6), (cx + 28 * s, 16), (cx + 21 * s, 22),
                (cx + 12 * s, 28)], WING, base=0.40, light=(-0.7 * s, -0.9), bulge=0.18,
               center=(cx + 16 * s, 16))
        a.poly([(cx + 5 * s, 21), (cx + 21 * s, 11), (cx + 24 * s, 19), (cx + 14 * s, 26)],
               WING_D, base=0.30, light=(-0.7 * s, -0.9))
        a.limb((cx + 4 * s, 31), (cx + 6 * s, 42), 3.0, 2.4, IMP_SKIN, light=(-0.7 * s, -0.5),
               base=0.46)
        a.poly([(cx + 3.4 * s, 41), (cx + 9 * s, 41), (cx + 8 * s, 45), (cx + 3 * s, 44)],
               IMP_SKIN_D, base=0.40, light=(-0.5, -0.9))
        a.limb((cx + 7 * s, 23), (cx + 11 * s, 30), 2.6, 2.0, IMP_SKIN, light=(-0.7 * s, -0.5),
               base=0.48)
        a.ellipse((cx + 11.6 * s, 31.6), 2.6, 2.2, IMP_SKIN, base=0.54, light=(-0.7 * s, -0.7))
        for f in range(3):
            a.polyline([(cx + (11.4 + f * 0.9) * s, 33), (cx + (12.2 + f * 1.5) * s, 36)], 0.7,
                       IMP_SKIN_D, base=0.85)
    a.poly([(cx - 6, 18), (cx - 7.4, 30), (cx - 3, 35), (cx + 3, 35), (cx + 7.4, 30),
            (cx + 6, 18)], IMP_SKIN, base=0.48, light=(-0.7, -0.9), bulge=0.14,
           center=(cx, 26))
    a.ellipse((cx, 29), 2.8, 3.0, FEL, base=0.80)
    a.glow(cx, 29, 6, '#7ceb3a', strength=0.26, falloff=2.0)
    a.ellipse((cx, 11.5), 6.2, 6.0, IMP_SKIN, base=0.52, light=(-0.75, -0.9))
    a.ellipse((cx, 14), 4.2, 2.4, IMP_SKIN_D, base=0.34, light=(-0.5, -0.9))
    for s in (-1, 1):
        a.ellipse((cx + 2.4 * s, 10.5), 1.4, 1.1, FEL_HOT, base=0.98)
        a.glow(cx + 2.4 * s, 10.5, 4, '#7ceb3a', strength=0.30, falloff=1.8)
        spike(a, (cx + 4.6 * s, 7.4), (cx + 8.6 * s, 0.6), 2.6, HORN, base_t=0.62,
              light=(-0.7 * s, -0.9))
        a.polyline([(cx + 3.6 * s, 15), (cx + 5.6 * s, 17)], 0.8, BONE, base=0.8)
        a.ellipse((cx + 6.6 * s, 9.6), 1.8, 1.4, IMP_SKIN, base=0.50, light=(-0.8 * s, -0.6))
    a.poly([(cx - 3, 6), (cx + 3, 6), (cx + 2.2, 3.4), (cx - 2.2, 3.4)], HORN, base=0.6,
           light=(-0.7, -0.9))


def geist(a):
    """Gaunt undead soldier: torn tabard, ribs, one burning eye, long claws."""
    cx = 32.0
    shadow(a, 12)
    for s in (-1, 1):
        a.limb((cx + 4 * s, 33), (cx + 5 * s, 48), 2.6, 2.0, GEIST_SKIN, light=(-0.6 * s, -0.5),
               base=0.44)
        a.poly([(cx + 2.6 * s, 47), (cx + 7 * s, 47), (cx + 7.4 * s, 53), (cx + 2 * s, 53)],
               GEIST_D, base=0.40, light=(-0.5, -0.9))
        a.limb((cx + 7 * s, 19), (cx + 10 * s, 27), 2.8, 2.0, GEIST_SKIN, light=(-0.7 * s, -0.5),
               base=0.48)
        a.limb((cx + 10 * s, 26), (cx + 8.6 * s, 33), 1.8, 1.6, GEIST_SKIN, base=0.44)
        for f in range(3):
            a.polyline([(cx + (8 + f * 0.8) * s, 33), (cx + (8.6 + f * 1.4) * s, 37)], 0.6,
                       BONE, base=0.85)
    a.poly([(cx - 6, 15), (cx - 7.6, 28), (cx - 4, 34), (cx + 4, 34), (cx + 7.6, 28),
            (cx + 6, 15)], RAG, base=0.38, light=(-0.7, -0.9), bulge=0.12, center=(cx, 24))
    for r in range(3):
        a.polyline([(cx - 4.4, 20 + r * 3.4), (cx + 4.4, 20 + r * 3.4)], 0.8, BONE, base=0.70)
    a.poly([(cx - 4.6, 24), (cx + 4.6, 24), (cx + 2.6, 40), (cx, 43), (cx - 2.6, 40)], RAG,
           base=0.30)
    a.polyline([(cx - 4.4, 30), (cx - 2, 36)], 0.9, GEIST_D, base=0.7)
    a.polyline([(cx + 4.4, 30), (cx + 2, 36)], 0.9, GEIST_D, base=0.7)
    a.ellipse((cx, 10), 5.4, 5.6, GEIST_SKIN, base=0.50, light=(-0.75, -0.9))
    a.poly([(cx - 5.6, 7.4), (cx - 3, 11), (cx - 0.6, 7), (cx + 1.6, 11), (cx + 4, 7),
            (cx + 5.6, 12), (cx - 5.6, 12)], GEIST_D, base=0.42)
    a.ellipse((cx - 2.1, 10), 1.5, 1.3, [rgb('#101820')], base=0.5)
    a.ellipse((cx + 2.1, 10), 1.5, 1.3, ICE_EYE, base=0.95)
    a.glow(cx + 2.1, 10, 5, '#9ff0ff', strength=0.30, falloff=1.8)
    a.polyline([(cx + 2, 13), (cx + 2.2, 15)], 0.7, BONE, base=0.9)
    a.poly([(cx - 3.4, 14), (cx + 3.4, 14), (cx + 2.4, 17), (cx - 2.4, 17)], GEIST_D, base=0.34)
    for s in (-1, 1):
        a.poly([(cx + 5 * s, 12), (cx + 8.6 * s, 5), (cx + 9.6 * s, 7), (cx + 6.4 * s, 13)],
               BONE, base=0.52, light=(-0.7 * s, -0.9))


def bogbeast(a):
    """Hunched swamp brute: broad mossy back with mushrooms, heavy clawed fists."""
    cx = 32.0
    shadow(a, 18)
    for s in (-1, 1):
        a.limb((cx + 7 * s, 40), (cx + 9 * s, 52), 4.4, 3.4, BOG_SKIN, light=(-0.6 * s, -0.5),
               base=0.42)
        a.poly([(cx + 4.6 * s, 51), (cx + 13 * s, 51), (cx + 13.6 * s, 56), (cx + 4 * s, 56)],
               BOG_D, base=0.40, light=(-0.5, -0.9))
    a.poly([(cx - 17, 24), (cx - 20, 38), (cx - 9, 44), (cx + 9, 44), (cx + 20, 38),
            (cx + 17, 24), (cx + 8, 18), (cx - 8, 18)], BOG_SKIN, base=0.42,
           light=(-0.8, -0.8), bulge=0.24, center=(cx, 31))
    a.poly([(cx - 15, 20), (cx - 6, 14), (cx + 8, 16), (cx + 16, 22), (cx + 4, 21),
            (cx - 8, 22)], MOSS, base=0.46, light=(-0.7, -0.9))
    for i in range(3):
        mx = cx - 9 + i * 8
        my = 15 + (i % 2) * 2
        a.ellipse((mx, my), 3.0, 1.8, MUSH, base=0.74, light=(-0.7, -0.9))
        a.polyline([(mx, my + 2.4), (mx, my + 5)], 1.0, hue_ramp('#dffcf4', steps=4), base=0.85)
    a.ellipse((cx, 24), 7.6, 6.0, BOG_D, base=0.30)
    for s in (-1, 1):
        a.ellipse((cx + 3.4 * s, 23), 1.5, 1.3, BOG_EYE, base=0.94)
        a.glow(cx + 3.4 * s, 23, 4, '#ffe066', strength=0.22, falloff=1.9)
        a.limb((cx + 16 * s, 28), (cx + 21 * s, 38), 4.8, 3.8, BOG_SKIN, light=(-0.7 * s, -0.5),
               base=0.46)
        a.ellipse((cx + 21.6 * s, 41), 4.8, 4.0, BOG_D, base=0.44, light=(-0.7 * s, -0.7))
        for f in range(3):
            a.polyline([(cx + (19.6 + f * 1.4) * s, 43), (cx + (20.4 + f * 1.8) * s, 47)], 0.8,
                       BONE, base=0.6)
        a.poly([(cx + 4 * s, 27), (cx + 6.6 * s, 31), (cx + 3.6 * s, 33)], BONE, base=0.68)
    a.polyline([(cx - 9, 30), (cx - 3, 34), (cx + 4, 33), (cx + 9, 29)], 1.0, BOG_D, base=0.55)


BUILDERS = {'imp': imp, 'geist': geist, 'bogbeast': bogbeast}
RIMS = {'imp': '#e8b98a', 'geist': '#cfe4ff', 'bogbeast': '#c8e896'}


def build(key, native=64, ss=8, colors=48):
    a = Art(native, native, ss=ss)
    k = native / 64.0
    inner = Art(native, native, ss=ss)
    BUILDERS[key](inner)
    a.blend(inner.a, inner.rgb)
    a.rim(RIMS[key], dx=-1 * k, dy=0, mix=0.34)
    a.rim('#181422', dx=1 * k, dy=0, mix=0.40)
    a.outline(OUTLINE, thickness=k)
    small = a.downsample(native, native).despeckle(1)
    small.outline(OUTLINE, thickness=1)
    return small.quantize(colors=colors)


if __name__ == '__main__':
    os.makedirs(OUT, exist_ok=True)
    for key in BUILDERS:
        art = build(key)
        path = os.path.join(OUT, key + '.png')
        art.save(path)
        print(path, art.image().size, 'colors:', art.colors_used())
