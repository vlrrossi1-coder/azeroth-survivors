"""Sylvanas Windrunner, Regina Banshee, 192x192 native.

A dark ranger: hooded cloak in tattered violet, a pale dead face with two red
coals for eyes, long elf ears poking out of the hood, a bone-tipped recurve bow
held down at her side and a quiver over the shoulder. Same layered pipeline as
the other champions, drawn at 128 units and scaled.
"""

from artkit import Art, hue_ramp, rgb
from shapes import blade, spike

CLOAK = hue_ramp('#2e2144', steps=9, hue_up=0.020, hue_down=0.060, light=(0.30, 1.16))
CLOAK_D = hue_ramp('#1b1428', steps=7, light=(0.30, 1.0))
SKIN = hue_ramp('#8d95ab', steps=8, light=(0.40, 1.12))
SKIN_D = hue_ramp('#5c6377', steps=6, light=(0.34, 1.0))
LEATHER = hue_ramp('#3b2a22', steps=8, light=(0.32, 1.12))
LEATHER_D = hue_ramp('#241812', steps=6, light=(0.30, 1.0))
BONE = hue_ramp('#d6cdb4', steps=8, light=(0.44, 1.16))
BONE_D = hue_ramp('#8b8268', steps=6, light=(0.34, 1.0))
METAL = hue_ramp('#6d7788', steps=7, light=(0.36, 1.14))
RED = [rgb('#e01020'), rgb('#ff2a24'), rgb('#ff6a50')]
OUTLINE = '#0a0810'
BOW = hue_ramp('#4a3524', steps=7, light=(0.34, 1.12))


def quiver(a, cx):
    a.poly([(cx + 14, 42), (cx + 26, 36), (cx + 30, 64), (cx + 18, 68)], LEATHER, base=0.40,
           light=(-0.7, -0.8), bulge=0.10, center=(cx + 22, 52))
    a.polyline([(cx + 16, 44), (cx + 27, 38)], 1.2, BONE_D, base=0.55)
    for i in range(4):
        x = cx + 17 + i * 3
        a.line([(x, 38 - i * 0.5), (x + 3, 24 - i * 1.5)], 1.3, BONE, feather=0.5)
        a.poly([(x + 1, 22 - i * 1.5), (x + 6, 19 - i * 1.5), (x + 3, 27 - i * 1.5)],
               RED, base=0.72)


def cloak(a, cx):
    a.poly([(cx - 22, 44), (cx - 30, 84), (cx - 26, 112), (cx - 12, 104), (cx, 110),
            (cx + 12, 104), (cx + 26, 112), (cx + 30, 84), (cx + 22, 44), (cx + 8, 36),
            (cx - 8, 36)], CLOAK, base=0.40, light=(-0.8, -0.9), bulge=0.16,
           center=(cx, 64))
    for i in range(5):
        x = cx - 20 + i * 10
        a.polyline([(x, 78), (x + (i - 2) * 2, 108 - (i % 2) * 6)], 1.1, CLOAK_D, base=0.55)
    a.poly([(cx - 26, 106), (cx - 18, 98), (cx - 12, 112), (cx - 20, 118)], CLOAK_D,
           base=0.34, light=(-0.8, -0.7))
    a.poly([(cx + 20, 100), (cx + 28, 94), (cx + 30, 112), (cx + 22, 116)], CLOAK_D,
           base=0.34, light=(0.8, -0.7))


def legs(a, cx):
    for s in (-1, 1):
        a.limb((cx + 8 * s, 78), (cx + 10 * s, 100), 8.0, 5.6, LEATHER,
               light=(-0.6 * s, -0.5), base=0.36)
        a.limb((cx + 10 * s, 100), (cx + 9 * s, 116), 5.6, 4.6, LEATHER, base=0.34)
        a.ellipse((cx + 10 * s, 99), 6.0, 4.0, BONE_D, base=0.42, light=(-0.6 * s, -0.8))
        a.poly([(cx + (5 + 0) * s, 116), (cx + 14 * s, 116), (cx + 14 * s, 122),
                (cx + 5 * s, 122)], LEATHER_D, base=0.38, light=(-0.6 * s, -0.8))
        a.line([(cx + 6 * s, 121), (cx + 13 * s, 121)], 1.0, METAL, feather=0.3)


def torso(a, cx):
    a.poly([(cx - 14, 44), (cx - 17, 62), (cx - 13, 80), (cx + 13, 80), (cx + 17, 62),
            (cx + 14, 44), (cx + 8, 36), (cx - 8, 36)], CLOAK, base=0.46,
           light=(-0.8, -0.9), bulge=0.18, center=(cx, 56))
    a.poly([(cx - 11, 52), (cx + 11, 52), (cx + 8, 70), (cx - 8, 70)], LEATHER,
           base=0.40, light=(-0.7, -0.9))
    for r in range(3):
        a.polyline([(cx - 9, 56 + r * 5), (cx + 9, 55 + r * 5)], 1.1, BONE, base=0.52)
    a.poly([(cx - 16, 46), (cx + 16, 46), (cx + 16, 52), (cx - 16, 52)], LEATHER_D,
           base=0.42)
    a.ellipse((cx, 49), 4.2, 3.0, BONE, base=0.58, light=(-0.7, -0.9))


def head(a, cx):
    a.limb((cx, 32), (cx, 42), 5.0, 6.0, SKIN_D, base=0.36)
    # hood
    a.poly([(cx - 12, 26), (cx - 13, 14), (cx - 4, 4), (cx + 4, 4), (cx + 13, 14),
            (cx + 12, 26), (cx + 8, 34), (cx - 8, 34)], CLOAK, base=0.44,
           light=(-0.8, -0.9), bulge=0.18, center=(cx, 20))
    # face in the hood shadow
    a.poly([(cx - 8, 18), (cx + 8, 18), (cx + 7, 32), (cx - 7, 32)], SKIN_D,
           base=0.30, light=(-0.7, -0.9))
    a.poly([(cx - 7, 22), (cx + 7, 22), (cx + 6, 31), (cx - 6, 31)], SKIN, base=0.40,
           light=(-0.7, -0.9))
    a.polyline([(cx - 6, 20), (cx + 6, 20)], 1.4, CLOAK_D, base=0.7)
    for s in (-1, 1):
        a.ellipse((cx + 3.4 * s, 25), 1.9, 1.5, RED, base=0.10)
        a.glow(cx + 3.4 * s, 25, 4, '#e8101c', strength=0.16, falloff=2.2)
        # long elf ear poking out of the hood
        a.poly([(cx + 8 * s, 24), (cx + 26 * s, 6), (cx + 12 * s, 28)], SKIN, base=0.62,
               light=(0.8 * s, -0.8))
        a.polyline([(cx + 11 * s, 23), (cx + 22 * s, 9)], 0.9, SKIN_D, base=0.55)
    a.polyline([(cx - 3, 29), (cx + 3, 29)], 0.9, rgb('#2a1c22'), base=0.7)


def bow(a, cx):
    """Recurve bow held low in the right hand."""
    pts = [(cx + 26, 34), (cx + 34, 52), (cx + 32, 74), (cx + 24, 92), (cx + 18, 100)]
    for i in range(len(pts) - 1):
        a.limb(pts[i], pts[i + 1], 2.6 - i * 0.3, 2.2 - i * 0.3, BOW, base=0.46,
               light=(0.7, -0.6))
    a.line([(cx + 26, 34), (cx + 18, 100)], 0.9, rgb('#cfd8e0'))
    a.ellipse((cx + 27, 66), 3.0, 2.2, LEATHER_D, base=0.5)
    for p in (pts[0], pts[-1]):
        spike(a, p, (p[0] - 3, p[1] - 5), 3.2, BONE, base_t=0.55)


def arms(a, cx):
    # left arm hanging, bony fingers
    a.limb((cx - 14, 48), (cx - 20, 66), 6.4, 4.8, CLOAK, light=(0.7, -0.5), base=0.40)
    a.limb((cx - 20, 66), (cx - 18, 80), 4.8, 3.8, SKIN, base=0.38)
    a.ellipse((cx - 18, 82), 4.6, 4.0, BONE_D, base=0.46, light=(-0.7, -0.8))
    for f in range(3):
        a.polyline([(cx - 21 + f * 2, 84), (cx - 22 + f * 2, 89)], 0.9, BONE, base=0.62)
    # right arm to the bow
    a.limb((cx + 14, 48), (cx + 22, 64), 6.4, 4.8, CLOAK, light=(-0.7, -0.5), base=0.40)
    a.limb((cx + 22, 64), (cx + 26, 74), 4.8, 3.6, SKIN, base=0.38)
    a.ellipse((cx + 27, 76), 4.4, 3.8, BONE_D, base=0.46, light=(0.7, -0.8))


def skull_pauldron(a, cx):
    a.ellipse((cx - 15, 45), 7.0, 5.6, BONE, base=0.46, light=(-0.7, -0.9))
    a.ellipse((cx - 15, 45), 3.4, 2.4, BONE_D, base=0.4)
    a.ellipse((cx + 15, 45), 7.0, 5.6, BONE, base=0.42, light=(0.7, -0.9))
    for s in (-1, 1):
        a.ellipse((cx + 3.0 * s, 44), 1.5, 1.3, RED, base=0.10)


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
    cloak(inner, cx)
    legs(inner, cx)
    torso(inner, cx)
    head(inner, cx)
    skull_pauldron(inner, cx)
    quiver(inner, cx)
    arms(inner, cx)
    bow(inner, cx)

    a.blend(inner.a, inner.rgb)
    a.rim('#c8b8e8', dx=-1 * k, dy=0, mix=0.38)
    a.rim('#120c1e', dx=1 * k, dy=0, mix=0.44)
    a.outline(OUTLINE, thickness=k)
    small = a.downsample(native, native).despeckle(1)
    small.outline(OUTLINE, thickness=1)
    return small.quantize(colors=colors)


if __name__ == '__main__':
    import sys
    out = sys.argv[1] if len(sys.argv) > 1 else '/tmp/sylvanas192.png'
    native = int(sys.argv[2]) if len(sys.argv) > 2 else 192
    art = build(native)
    art.save(out)
    print(out, native, 'colors:', art.colors_used())
