"""Grommash Hellscream, 128x128 native.

Green orc, black topknot, tusks, bare scarred chest with a leather harness, one
spiked pauldron and Gorehowl held head-down in his right fist. Same layered
pipeline as the other champions: draw at 128 units, supersample, downsample,
outline on the pixel grid, quantise.
"""

from artkit import Art, hue_ramp, rgb
from shapes import blade, spike

SKIN = hue_ramp('#7f9a3c', steps=9, hue_up=0.015, hue_down=0.075, light=(0.34, 1.16))
SKIN_D = hue_ramp('#57682a', steps=7, light=(0.32, 1.0))
HAIR = hue_ramp('#241a14', steps=7, light=(0.44, 1.16))
STEEL = hue_ramp('#9aa3b6', steps=9, light=(0.40, 1.18))
STEEL_D = hue_ramp('#4d5563', steps=6, light=(0.32, 1.0))
LEATHER = hue_ramp('#6a4a2c', steps=8, light=(0.34, 1.14))
LEATHER_D = hue_ramp('#3a2716', steps=6, light=(0.32, 1.0))
BONE = hue_ramp('#d3c39c', steps=7, light=(0.44, 1.16))
WARP = hue_ramp('#a8302a', steps=7, light=(0.36, 1.12))
AXE = hue_ramp('#8e96a8', steps=9, light=(0.36, 1.20))
AXE_D = hue_ramp('#3f4652', steps=6, light=(0.30, 1.0))
OUTLINE = '#0d0a12'


def legs(a, cx):
    for s in (-1, 1):
        a.limb((cx + 11 * s, 82), (cx + 13 * s, 102), 9.6, 6.6, SKIN, light=(-0.6 * s, -0.5),
               base=0.40)
        a.limb((cx + 13 * s, 102), (cx + 12 * s, 114), 6.6, 5.2, LEATHER, base=0.38,
               light=(-0.6 * s, -0.5))
        for i in range(2):
            a.polyline([(cx + (9 + i * 3) * s, 104), (cx + (9.5 + i * 3) * s, 113)], 1.1, LEATHER_D,
                       base=0.62)
        a.poly([(cx + 6 * s, 114), (cx + 19 * s, 114), (cx + 19 * s, 124), (cx + 5 * s, 124)],
               LEATHER_D, base=0.42, light=(-0.6 * s, -0.9))
        a.ellipse((cx + 13 * s, 113), 7.4, 4.0, STEEL_D, base=0.36, light=(-0.6 * s, -0.8))


def loincloth(a, cx):
    a.poly([(cx - 15, 72), (cx + 15, 72), (cx + 18, 90), (cx, 96), (cx - 18, 90)], WARP,
           base=0.36, light=(-0.7, -0.9), bulge=0.12, center=(cx, 82))
    a.poly([(cx - 16, 70), (cx + 16, 70), (cx + 16, 77), (cx - 16, 77)], LEATHER, base=0.40)
    a.ellipse((cx, 73.5), 5.6, 4.2, BONE, base=0.34, light=(-0.7, -0.9))
    a.poly([(cx - 3, 70), (cx + 3, 70), (cx + 2, 60), (cx - 2, 60)], BONE, base=0.42)


def torso(a, cx):
    a.poly([(cx - 20, 40), (cx - 25, 58), (cx - 17, 74), (cx + 17, 74), (cx + 25, 58),
            (cx + 20, 40), (cx + 12, 33), (cx - 12, 33)], SKIN, base=0.44,
           light=(-0.8, -0.9), bulge=0.20, center=(cx, 54))
    for s in (-1, 1):
        a.ellipse((cx + 9 * s, 48), 9.0, 7.0, SKIN, base=0.54, light=(-0.8 * s, -0.8))
        a.ellipse((cx + 14 * s, 58), 5.4, 9.0, SKIN, base=0.46, light=(-0.9 * s, -0.5))
    a.poly([(cx - 16, 44), (cx - 2, 56), (cx, 66), (cx - 6, 66), (cx - 18, 54)], LEATHER,
           base=0.40, light=(-0.6, -0.9))
    a.poly([(cx + 16, 44), (cx + 2, 56), (cx, 66), (cx + 6, 66), (cx + 18, 54)], LEATHER,
           base=0.36, light=(0.6, -0.9))
    for i in range(3):
        a.polyline([(cx - 7 + i * 2, 58 + i * 3), (cx + 5 - i * 2, 60 + i * 3)], 1.0, SKIN_D,
                   base=0.5)
    a.ellipse((cx + 6, 46), 3.2, 2.0, SKIN_D, base=0.52)


def head(a, cx):
    a.limb((cx, 26), (cx, 38), 9.0, 11.0, SKIN, base=0.38, light=(-0.6, -0.8))
    a.poly([(cx - 14, 14), (cx - 16, 22), (cx - 10, 34), (cx + 10, 34), (cx + 16, 22),
            (cx + 14, 14), (cx, 9)], SKIN, base=0.46, light=(-0.8, -0.9), bulge=0.16,
           center=(cx, 22))
    a.poly([(cx - 9, 12), (cx + 9, 12), (cx + 7, 16), (cx - 7, 16)], HAIR, base=0.42)
    # brow ridge and eyes
    a.poly([(cx - 11, 20), (cx - 2, 22), (cx - 11, 24)], SKIN_D, base=0.44)
    a.poly([(cx + 11, 20), (cx + 2, 22), (cx + 11, 24)], SKIN_D, base=0.44)
    for s in (-1, 1):
        a.ellipse((cx + 6.0 * s, 22), 2.6, 2.0, [rgb('#fff0b0'), rgb('#ffd85c'), rgb('#c8862a')],
                  base=0.14)
        a.glow(cx + 6.0 * s, 22, 5, '#ffcf4a', strength=0.26, falloff=2.0)
        a.poly([(cx + (3 + 0) * s, 26), (cx + 8 * s, 27), (cx + 7 * s, 29), (cx + 3 * s, 28)],
               SKIN_D, base=0.40)
        # tusks
        a.poly([(cx + 4.6 * s, 32), (cx + 9.4 * s, 32), (cx + 8.6 * s, 23),
                (cx + 5.4 * s, 24)], BONE, base=0.72, light=(-0.6 * s, -0.9))
        # ears
        a.poly([(cx + 14 * s, 20), (cx + 20 * s, 15), (cx + 16 * s, 25)], SKIN, base=0.50,
               light=(0.8 * s, -0.8))
    a.poly([(cx - 6, 29), (cx + 6, 29), (cx + 4, 34), (cx - 4, 34)], SKIN_D, base=0.52)
    a.polyline([(cx - 5, 31), (cx + 5, 31)], 1.6, rgb('#2a1a16'), base=0.8)
    for s in (-1, 1):
        a.poly([(cx + 5.4 * s, 33), (cx + 9.0 * s, 32), (cx + 8.0 * s, 25),
                (cx + 6.0 * s, 26)], BONE, base=0.86, light=(-0.6 * s, -0.9))
        a.polyline([(cx + 6.4 * s, 32), (cx + 7.4 * s, 26)], 0.8, BONE[1], base=0.8)
    # topknot
    a.poly([(cx - 5, 11), (cx + 5, 11), (cx + 3, 3), (cx - 3, 3)], HAIR, base=0.44,
           light=(-0.7, -0.9))
    for i in range(3):
        a.limb((cx + (i - 1) * 3, 6), (cx - 10 - i * 2, 20 + i * 4), 3.0, 1.2, HAIR,
               base=0.36, light=(-0.8, -0.7))
    a.polyline([(cx - 8, 6), (cx + 8, 6)], 1.0, BONE, base=0.5)


def pauldron(a, cx):
    s = -1
    a.poly([(cx + 19 * s, 36), (cx + 30 * s, 34), (cx + 32 * s, 48), (cx + 20 * s, 52)],
           STEEL, base=0.44, light=(-0.8 * s, -0.9), bulge=0.14, center=(cx + 25 * s, 43))
    a.line([(cx + 21 * s, 41), (cx + 31 * s, 39)], 1.2, STEEL_D[1])
    for i in range(3):
        spike(a, (cx + (20 + i * 5) * s, 35), (cx + (14 + i * 6) * s, 18), 4.6, BONE,
              base_t=0.70, light=(-0.5 * s, -0.9))


def arms(a, cx):
    # left arm hangs, fist closed
    a.limb((cx - 22, 42), (cx - 28, 62), 8.6, 7.0, SKIN, light=(0.7, -0.5), base=0.42)
    a.limb((cx - 28, 62), (cx - 26, 76), 7.0, 5.8, SKIN, base=0.40)
    a.ellipse((cx - 26, 80), 7.0, 6.2, SKIN_D, base=0.46, light=(-0.7, -0.8))
    for f in range(3):
        a.polyline([(cx - 30 + f * 3, 83), (cx - 31 + f * 3, 88)], 1.2, SKIN, base=0.6)
    # right arm grips the axe
    a.limb((cx + 22, 42), (cx + 30, 60), 8.6, 7.0, SKIN, light=(-0.7, -0.5), base=0.42)
    a.limb((cx + 30, 60), (cx + 33, 74), 7.0, 5.8, SKIN, base=0.40)
    a.ellipse((cx + 34, 78), 6.6, 6.0, SKIN_D, base=0.46, light=(0.7, -0.8))


def gorehowl(a):
    """The axe: long haft down the right side, double blade head at the top."""
    hx, hy = 106.0, 96.0
    a.limb((hx, hy), (hx - 6, 34), 3.4, 3.0, LEATHER, light=(0.7, -0.6), base=0.46)
    a.polyline([(hx, 92), (hx - 6, 36)], 1.0, LEATHER_D[2], base=0.6)
    head_pts = [(hx - 6, 34), (hx - 22, 26), (hx - 26, 12), (hx - 12, 18), (hx - 6, 26)]
    blade(a, head_pts, [7.0, 8.4, 8.0, 5.0, 2.0], AXE_D, AXE, hot_a='#c8d6ea', hot_b='#8fa0bc',
          light=(0.6, -0.8), base_dark=0.30, base_body=0.58)
    a.poly([(hx - 2, 34), (hx + 10, 30), (hx + 12, 16), (hx + 2, 22)], AXE, base=0.46,
           light=(-0.6, -0.8))
    a.ellipse((hx - 6, 32), 4.6, 3.4, STEEL_D, base=0.42)
    for i in range(3):
        a.polyline([(hx - 4 + i, 92), (hx - 4 + i, 78)], 1.2, LEATHER_D, base=0.6)


def build(native=128, ss=None, colors=64):
    ss = ss or max(2, 720 // max(64, native))
    a = Art(native, native, ss=ss)
    cx = 64.0

    a.ellipse((64, 122), 30, 5.5, hue_ramp('#08060e', steps=3, light=(0.6, 0.9)), base=0.38)

    inner = Art(native, native, ss=ss)
    legs(inner, cx)
    loincloth(inner, cx)
    torso(inner, cx)
    head(inner, cx)
    pauldron(inner, cx)
    arms(inner, cx)
    gorehowl(inner)

    a.blend(inner.a, inner.rgb)
    a.rim('#d8c8a8', dx=-1, dy=0, mix=0.38)
    a.rim('#100c16', dx=1, dy=0, mix=0.44)
    a.outline(OUTLINE, thickness=1)
    small = a.downsample(native, native).despeckle(1)
    small.outline(OUTLINE, thickness=1)
    return small.quantize(colors=colors)


if __name__ == '__main__':
    import sys
    out = sys.argv[1] if len(sys.argv) > 1 else '/tmp/grommash.png'
    native = int(sys.argv[2]) if len(sys.argv) > 2 else 128
    art = build(native)
    art.save(out)
    print(out, native, 'colors:', art.colors_used())
