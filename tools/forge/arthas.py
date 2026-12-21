"""Arthas, the Lich King, 128x128 native: layered cape, spiked plate, Helm of
Domination with cyan eye light, Frostmourne held point down."""

from artkit import Art, hue_ramp, rgb
from shapes import blade, offset_poly, spike

PLATE = hue_ramp('#525d7c', steps=9, hue_up=0.015, hue_down=0.075, light=(0.34, 1.16))
PLATE_D = hue_ramp('#2b3247', steps=7, light=(0.34, 1.0))
PLATE_L = hue_ramp('#8f9cba', steps=7, light=(0.42, 1.12))
DARKSTEEL = hue_ramp('#20263a', steps=6, light=(0.36, 1.0))
CAPE = hue_ramp('#3b3562', steps=8, hue_up=0.020, hue_down=0.06, light=(0.34, 1.05))
CAPE_D = hue_ramp('#221f3d', steps=6, light=(0.34, 1.0))
FUR = hue_ramp('#6f7893', steps=6, light=(0.40, 1.06))
ICE = hue_ramp('#7fe4ff', steps=8, hue_up=0.01, hue_down=0.03, light=(0.55, 1.20))
ICE_HOT = [rgb('#c9f6ff'), rgb('#e8ffff'), rgb('#ffffff')]
BONE = hue_ramp('#cfd8e8', steps=7, light=(0.45, 1.12))
HORN = hue_ramp('#59637a', steps=7, light=(0.40, 1.08))
OUTLINE = '#100d1a'


def cape(a, cx):
    a.poly([(cx - 15, 40), (cx - 26, 62), (cx - 32, 98), (cx - 26, 120), (cx - 4, 122),
            (cx + 4, 122), (cx + 26, 120), (cx + 32, 98), (cx + 26, 62), (cx + 15, 40)],
           CAPE, base=0.42, light=(-0.8, -0.6), bulge=0.10, center=(cx, 78))
    for s in (-1, 1):
        a.line([(cx + 11 * s, 46), (cx + 20 * s, 74), (cx + 24 * s, 106), (cx + 21 * s, 118)], 1.2, CAPE_D[0])
        a.line([(cx + 17 * s, 50), (cx + 26 * s, 80), (cx + 29 * s, 110)], 1.0, CAPE_D[1])
    for s in (-1, 1):
        a.line([(cx + 6 * s, 44), (cx + 9 * s, 72), (cx + 12 * s, 104), (cx + 10 * s, 118)], 1.0, CAPE_D[2])
        a.line([(cx + 13 * s, 48), (cx + 16 * s, 84), (cx + 18 * s, 112)], 1.0, CAPE[6])
        a.ellipse((cx + 14 * s, 42), 4.0, 3.0, PLATE_L, base=0.50, light=(-0.8 * s, -0.9))
    a.poly([(cx - 26, 120), (cx + 26, 120), (cx + 24, 124), (cx - 24, 124)], CAPE_D, base=0.3)


def legs(a, cx):
    for s in (-1, 1):
        a.limb((cx + 8 * s, 70), (cx + 11 * s, 94), 8.2, 6.8, PLATE, light=(-0.6 * s, -0.5), base=0.40)
        a.limb((cx + 11 * s, 92), (cx + 12.5 * s, 114), 6.6, 4.8, PLATE, light=(-0.6 * s, -0.5), base=0.38)
        # knee cop and greave ridge
        a.ellipse((cx + 11 * s, 92), 6.2, 5.0, PLATE_L, base=0.44, light=(-0.7 * s, -0.7))
        a.line([(cx + 12 * s, 96), (cx + 12.5 * s, 112)], 1.1, PLATE_D[0])
        # sabaton
        a.poly([(cx + 5 * s, 116), (cx + 6 * s, 122), (cx + 20 * s, 122), (cx + 19 * s, 114),
                (cx + 12 * s, 113)], DARKSTEEL, base=0.40, light=(-0.5, -0.9))
        a.line([(cx + 7 * s, 119), (cx + 19 * s, 119)], 1.0, PLATE_L[1])


def plate_skirt(a, cx):
    a.poly([(cx - 16, 62), (cx + 16, 62), (cx + 18, 84), (cx + 10, 90), (cx, 88), (cx - 10, 90),
            (cx - 18, 84)], PLATE_D, base=0.44, light=(-0.7, -0.8), bulge=0.12, center=(cx, 74))
    for i in (-1, 0, 1):
        a.poly([(cx + i * 10 - 3, 64), (cx + i * 10 + 3, 64), (cx + i * 10 + 4, 86), (cx + i * 10, 88),
                (cx + i * 10 - 4, 86)], PLATE, base=0.42, light=(-0.6, -0.9))
    a.poly([(cx - 17, 60), (cx + 17, 60), (cx + 16, 66), (cx - 16, 66)], DARKSTEEL, base=0.42)
    a.ellipse((cx, 63), 4.0, 3.4, BONE, base=0.60, light=(-0.7, -0.8))


def torso(a, cx):
    a.poly([(cx - 16, 40), (cx - 19, 50), (cx - 14, 62), (cx + 14, 62), (cx + 19, 50), (cx + 16, 40),
            (cx + 11, 36), (cx - 11, 36)], PLATE, base=0.42, light=(-0.8, -0.8), bulge=0.20,
           center=(cx, 48))
    # gorget and collar spikes
    a.poly([(cx - 12, 33), (cx + 12, 33), (cx + 10, 40), (cx - 10, 40)], DARKSTEEL, base=0.44)
    for s in (-1, 1):
        spike(a, (cx + 10 * s, 36), (cx + 16 * s, 26), 4.0, PLATE_L, base_t=0.5)
    # chest detail: skull rivets and a rune channel
    a.line([(cx, 44), (cx, 60)], 1.4, PLATE_D[0])
    a.ellipse((cx, 50), 3.2, 2.6, ICE, base=0.80, light=(-0.7, -0.8))
    a.glow(cx, 50, 7, '#7fe4ff', strength=0.28, falloff=2.0)
    for s in (-1, 1):
        a.ellipse((cx + 8 * s, 46), 1.6, 1.6, PLATE_L, base=0.62)
        a.ellipse((cx + 8 * s, 55), 1.4, 1.4, PLATE_L, base=0.58)


def shoulders(a, cx):
    for s in (-1, 1):
        a.poly([(cx + 13 * s, 34), (cx + 26 * s, 38), (cx + 27 * s, 50), (cx + 16 * s, 50),
                (cx + 12 * s, 44)], PLATE, base=0.44, light=(-0.8 * s, -0.9), bulge=0.16,
               center=(cx + 20 * s, 43))
        a.poly([(cx + 14 * s, 34), (cx + 25 * s, 38), (cx + 24 * s, 42), (cx + 14 * s, 39)],
               PLATE_L, base=0.50)
        spike(a, (cx + 22 * s, 40), (cx + 33 * s, 24), 5.0, PLATE_L, base_t=0.52)
        spike(a, (cx + 18 * s, 38), (cx + 24 * s, 20), 4.0, PLATE, base_t=0.46)
        a.ellipse((cx + 21 * s, 45), 2.0, 2.0, ICE, base=0.78, light=(-0.7, -0.7))
        a.glow(cx + 21 * s, 45, 5, '#7fe4ff', strength=0.22, falloff=1.8)


def arms(a, cx):
    for s in (-1, 1):
        a.limb((cx + 21 * s, 48), (cx + 24 * s, 66), 6.4, 5.2, PLATE, light=(-0.7 * s, -0.5), base=0.40)
        a.limb((cx + 24 * s, 64), (cx + 20 * s, 82), 5.4, 4.6, PLATE, light=(-0.7 * s, -0.5), base=0.40)
        a.line([(cx + 22 * s, 52), (cx + 25 * s, 64)], 1.2, PLATE_L[1])
        a.line([(cx + 24 * s, 68), (cx + 21 * s, 80)], 1.1, PLATE_L[1])
        a.ellipse((cx + 19.5 * s, 84), 4.6, 4.4, DARKSTEEL, base=0.44, light=(-0.7 * s, -0.7))


def helm(a, cx):
    a.limb((cx, 30), (cx, 37), 5.0, 5.6, PLATE_D, light=(-0.5, -0.8), base=0.36)
    # skull crown
    a.poly([(cx - 9, 14), (cx + 9, 14), (cx + 10, 24), (cx + 7, 32), (cx, 35), (cx - 7, 32),
            (cx - 10, 24)], PLATE_L, base=0.60, light=(-0.8, -0.9), bulge=0.20, center=(cx, 24))
    a.line([(cx - 6, 17), (cx + 6, 17)], 1.0, ICE[1])
    a.poly([(cx - 5, 31), (cx + 5, 31), (cx + 3.4, 35.5), (cx - 3.4, 35.5)], BONE, base=0.56,
           light=(-0.6, -0.9))
    # face void with cheek plates
    a.poly([(cx - 6.5, 22), (cx + 6.5, 22), (cx + 5.5, 31), (cx, 33), (cx - 5.5, 31)], DARKSTEEL, base=0.10)
    for s in (-1, 1):
        a.poly([(cx + 6.5 * s, 21), (cx + 9.5 * s, 22), (cx + 8.5 * s, 31), (cx + 5.5 * s, 30)],
               PLATE_L, base=0.44)
        a.ellipse((cx + 3.2 * s, 25), 2.1, 1.3, ICE_HOT, base=0.98, light=(-0.6, -0.6))
        a.glow(cx + 3.2 * s, 25, 6.5, '#7fe4ff', strength=0.34, falloff=1.8)
        # crown spikes
        spike(a, (cx + 7 * s, 15), (cx + 13 * s, 4), 4.2, PLATE_L, base_t=0.52, light=(-0.7 * s, -0.9))
        spike(a, (cx + 3.6 * s, 13), (cx + 6 * s, 3), 3.0, PLATE, base_t=0.44)
        # big horns curling out and up
        a.poly([(cx + 9 * s, 20), (cx + 17 * s, 10), (cx + 22 * s, 12), (cx + 18 * s, 17),
                (cx + 12 * s, 26)], HORN, base=0.44, light=(-0.7 * s, -0.9))
        a.line([(cx + 10 * s, 22), (cx + 17 * s, 12)], 1.0, HORN[0])
    a.line([(cx, 32), (cx, 35)], 1.0, PLATE_D[0])


def frostmourne(a, cx):
    """Broad runeblade point down: dark outline, cold steel, glowing rune channel."""
    pts = [(cx, 121), (cx - 1.5, 110), (cx, 99), (cx + 0.5, 88)]
    widths = [1.2, 5.6, 7.0, 5.4]
    a.poly(offset_poly(pts, [w * 1.30 for w in widths]), DARKSTEEL, base=0.20, light=(-0.7, -0.8))
    a.poly(offset_poly(pts, [w for w in widths]), PLATE_L, base=0.64, light=(-0.75, -0.85))
    a.poly(offset_poly(pts, [w * 0.52 for w in widths]), PLATE, base=0.42, light=(-0.75, -0.85))
    a.line([(cx, 118), (cx + 0.4, 90)], 2.4, ICE[5])
    a.line([(cx - 5.0, 117), (cx - 2.6, 93)], 1.4, ICE_HOT[1])
    a.line([(cx + 5.0, 114), (cx + 2.8, 95)], 1.2, PLATE_L[6])
    for ry in (112, 106, 100, 94):
        a.ellipse((cx + 0.6, ry), 1.2, 1.0, ICE_HOT[2], base=0.96)
    a.line([(cx - 1.2, 119), (cx - 1.2, 90)], 0.7, ICE[7])
    for s_ in (-1, 1):
        for by, bl in ((108, 7), (98, 6), (90, 5)):
            a.poly([(cx + 5.0 * s_, by), (cx + (5.0 + bl) * s_, by - 5), (cx + 4.6 * s_, by - 2)],
                   PLATE_L, base=0.54, light=(-0.6, -0.9))
    a.glow(cx, 106, 16, '#7fe4ff', strength=0.20, falloff=2.4)

    # crossguard: wide wings with a bone skull boss
    a.poly([(cx - 8, 82), (cx + 8, 82), (cx + 8, 89), (cx - 8, 89)], DARKSTEEL, base=0.30)
    a.poly([(cx - 18, 81), (cx + 18, 81), (cx + 13, 88), (cx - 13, 88)], PLATE, base=0.48,
           light=(-0.8, -0.9))
    for s_ in (-1, 1):
        a.poly([(cx + 13 * s_, 80), (cx + 21 * s_, 76), (cx + 19 * s_, 85), (cx + 12 * s_, 87)],
               PLATE_L, base=0.52, light=(-0.7 * s_, -0.9))
        a.line([(cx + 14 * s_, 82), (cx + 19 * s_, 79)], 1.0, PLATE_D[0])
    a.ellipse((cx, 85.5), 4.6, 4.0, BONE, base=0.66, light=(-0.7, -0.9))
    a.ellipse((cx - 1.5, 85), 1.1, 1.1, DARKSTEEL, base=0.24)
    a.ellipse((cx + 1.5, 85), 1.1, 1.1, DARKSTEEL, base=0.24)
    a.line([(cx - 2, 88.4), (cx + 2, 88.4)], 0.8, DARKSTEEL[1])

    # grip, wraps, pommel
    a.limb((cx, 64), (cx, 82), 3.0, 3.2, DARKSTEEL, light=(-0.7, -0.5), base=0.34)
    for i in range(5):
        a.line([(cx - 3.0, 66 + i * 3.2), (cx + 3.0, 66 + i * 3.2)], 0.9, PLATE_L[1])
    a.ellipse((cx, 61), 4.2, 3.6, PLATE_L, base=0.54, light=(-0.7, -0.9))
    a.ellipse((cx, 61), 1.8, 1.6, ICE, base=0.82)
    a.glow(cx, 61, 6, '#7fe4ff', strength=0.26, falloff=1.8)


def torso_etch(a, cx):
    for s in (-1, 1):
        a.ellipse((cx + 5.0 * s, 75), 4.6, 3.8, DARKSTEEL, base=0.46, light=(-0.7 * s, -0.7))
        for f in range(3):
            a.limb((cx + (3.2 + f * 1.6) * s, 72.4), (cx + (3.6 + f * 1.6) * s, 77.8), 1.2, 1.0,
                   PLATE_L, light=(-0.7 * s, -0.6), base=0.48)


def build(native=128, ss=4, pose=None):
    from layers import paste
    pose = pose or {}
    k = native / 128.0
    a = Art(native, native, ss=ss)
    cx = 64.0
    a.ellipse((cx, 122), 30, 5.5, hue_ramp('#0c0a14', steps=3, light=(0.6, 0.9)), base=0.4)

    def part(fns, dy):
        art = Art(native, native, ss=ss)
        for fn in fns:
            fn(art, cx)
        paste(a, art, 0, int(round(dy * k * ss)))

    part([cape], 0)
    part([legs], 0)
    part([plate_skirt], 0)
    bob = pose.get('bob', 0.0)
    part([torso, shoulders, arms], bob * 0.6)
    part([helm], bob)
    part([frostmourne], 0)
    part([torso_etch], 0)

    a.rim('#c8d8f0', dx=-1 * max(1, int(round(k))), dy=0, mix=0.36)
    a.rim('#1c2436', dx=1 * max(1, int(round(k))), dy=0, mix=0.44)
    a.outline(OUTLINE, thickness=max(1, int(round(k))))
    small = a.downsample(native, native)
    small = small.despeckle(1)
    small.outline(OUTLINE, thickness=1)
    return small.quantize(colors=56)


if __name__ == '__main__':
    import sys
    out = sys.argv[1] if len(sys.argv) > 1 else '/tmp/arthas128.png'
    art = build(128)
    art.save(out)
    print(out, 'colors:', art.colors_used())
