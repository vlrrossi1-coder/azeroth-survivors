"""Orc grunt, 64x64 native: green skin, leather harness, tusks, topknot and a
hand axe. Second enemy at the small in-run format."""

from artkit import Art, hue_ramp, rgb
from shapes import blade, offset_poly

SKIN = hue_ramp('#7f9a3c', steps=9, hue_up=0.015, hue_down=0.075, light=(0.36, 1.14))
STEEL = hue_ramp('#8d97ab', steps=9, light=(0.40, 1.16))
STEEL_D = hue_ramp('#4a5262', steps=6, light=(0.34, 1.0))
CHAIN = hue_ramp('#6b5334', steps=8, light=(0.36, 1.10))
BLUE = hue_ramp('#8f2f24', steps=9, hue_up=0.010, hue_down=0.060, light=(0.36, 1.18))
GOLD = hue_ramp('#d8b04c', steps=8, light=(0.44, 1.14))
LEATHER = hue_ramp('#6a4a2c', steps=7, light=(0.38, 1.06))
HAIR = hue_ramp('#221a16', steps=7, light=(0.42, 1.12))
BONE = hue_ramp('#d3c39c', steps=6, light=(0.45, 1.12))
OUTLINE = '#141018'


def build(native=64, ss=8):
    a = Art(native, native, ss=ss)
    cx = 32.0
    a.ellipse((cx, 61.5), 15, 2.6, hue_ramp('#0c0a10', steps=3, light=(0.6, 0.9)), base=0.4)

    # legs: bare green thighs, leather wraps, heavy boots
    for s in (-1, 1):
        a.limb((cx + 4.0 * s, 34), (cx + 5.8 * s, 47), 4.4, 3.6, SKIN, light=(-0.65 * s, -0.5), base=0.44)
        a.limb((cx + 5.8 * s, 46), (cx + 6.2 * s, 56), 3.6, 2.8, CHAIN, light=(-0.65 * s, -0.5), base=0.40)
        a.poly([(cx + 2.8 * s, 54), (cx + 3.6 * s, 61), (cx + 10 * s, 61), (cx + 9.2 * s, 53),
                (cx + 6.2 * s, 52)], LEATHER, base=0.48, light=(-0.5, -0.9))
        a.line([(cx + 4.0 * s, 58.4), (cx + 9.0 * s, 58.4)], 0.7, LEATHER[6])
        for i in range(2):
            a.line([(cx + (3.6 + i * 2.4) * s, 56), (cx + (3.9 + i * 2.4) * s, 60)], 0.6, SKIN[6])

    # loincloth and belt
    a.poly([(cx - 7.4, 30), (cx + 7.4, 30), (cx + 8.4, 43), (cx, 47), (cx - 8.4, 43)], BLUE, base=0.40,
           light=(-0.6, -0.9), bulge=0.10, center=(cx, 38))
    a.poly([(cx - 8, 28.6), (cx + 8, 28.6), (cx + 7.6, 32.4), (cx - 7.6, 32.4)], LEATHER, base=0.42)
    a.ellipse((cx, 30.4), 2.4, 1.9, BONE, base=0.60)

    # torso: bare chest with harness straps
    a.poly([(cx - 10, 18), (cx - 12, 26), (cx - 8, 33), (cx + 8, 33), (cx + 12, 26), (cx + 10, 18),
            (cx + 6, 14), (cx - 6, 14)], SKIN, base=0.42, light=(-0.8, -0.8), bulge=0.18,
           center=(cx, 24))
    for s in (-1, 1):
        a.ellipse((cx + 4.4 * s, 21), 4.4, 3.4, SKIN, base=0.52, light=(-0.8 * s, -0.7))
        a.ellipse((cx + 7.6 * s, 26), 2.6, 4.4, SKIN_D if False else SKIN, base=0.44,
                  light=(-0.9 * s, -0.5))
    a.poly([(cx - 8, 20), (cx - 1, 26), (cx, 31), (cx - 3, 31), (cx - 9, 25)], LEATHER, base=0.40,
           light=(-0.6, -0.9))
    a.poly([(cx + 8, 20), (cx + 1, 26), (cx, 31), (cx + 3, 31), (cx + 9, 25)], LEATHER, base=0.38,
           light=(0.6, -0.9))

    # arms and shoulders
    for s in (-1, 1):
        a.poly([(cx + 8 * s, 16), (cx + 14 * s, 18), (cx + 14.4 * s, 25), (cx + 8.6 * s, 26)],
               STEEL, base=0.44, light=(-0.8 * s, -0.9), bulge=0.14, center=(cx + 11 * s, 20))
        a.line([(cx + 9 * s, 19), (cx + 13.8 * s, 20)], 0.7, STEEL_D[1])
        a.limb((cx + 10.6 * s, 22), (cx + 12.6 * s, 35), 3.8, 3.0, SKIN, light=(-0.9 * s, -0.5), base=0.44)
        a.ellipse((cx + 12.8 * s, 37), 2.6, 2.4, SKIN, base=0.52, light=(-0.8 * s, -0.7))

    # head: broad orc face, tusks, topknot
    a.limb((cx, 12), (cx, 16), 2.8, 3.2, SKIN, light=(-0.5, -0.8), base=0.36)
    a.ellipse((cx, 9.4), 5.6, 5.6, SKIN, base=0.50, light=(-0.75, -0.9))
    a.ellipse((cx, 12.6), 3.8, 2.6, SKIN, base=0.44, light=(-0.4, -0.9))
    a.poly([(cx - 4.6, 6.6), (cx + 4.6, 6.6), (cx + 4.2, 8.8), (cx - 4.2, 8.8)], SKIN, base=0.34,
           light=(-0.6, -1.0))
    for s in (-1, 1):
        a.ellipse((cx + 1.9 * s, 9.2), 1.0, 0.8, [rgb('#d8c46a'), rgb('#f0e2a0')], base=0.9)
        a.ellipse((cx + 1.9 * s, 9.2), 0.45, 0.45, rgb('#171018'), base=0.6)
        a.poly([(cx + 2.4 * s, 11), (cx + 4.0 * s, 14.6), (cx + 2.8 * s, 15.2), (cx + 1.4 * s, 11.4)],
               BONE, base=0.62, light=(-0.5 * s, -0.9))
        a.limb((cx + 4.6 * s, 6.4), (cx + 5.6 * s, 12), 1.5, 1.2, HAIR, light=(-0.6 * s, -0.5), base=0.34)
    a.ellipse((cx, 4.2), 3.2, 2.2, HAIR, base=0.52, light=(-0.6, -0.9))
    a.limb((cx + 1.6, 4.0), (cx + 4.4, 8.0), 2.0, 1.2, HAIR, light=(0.5, -0.6), base=0.40)

    # axe across the right hand
    a.limb((cx + 13.4, 40.4), (cx + 12.0, 18.4), 1.2, 1.0, LEATHER, light=(-0.7, -0.4), base=0.40)
    head_pts = [(cx + 12.0, 19.4), (cx + 17.4, 12.4), (cx + 21.6, 15.0), (cx + 21.0, 18.4),
                (cx + 14.2, 22.6)]
    a.poly(head_pts, STEEL, base=0.54, light=(-0.8, -0.9), bulge=0.14, center=(cx + 16.8, 17.4))
    a.poly([(cx + 12.6, 19.6), (cx + 16.4, 14.6), (cx + 17.6, 17.6), (cx + 14.0, 21.6)], STEEL_D,
           base=0.38)
    a.line([(cx + 17.4, 12.6), (cx + 21.4, 15.2)], 0.8, STEEL[7])

    a.rim('#c8d48a', dx=-1, dy=0, mix=0.34)
    a.rim('#181420', dx=1, dy=0, mix=0.40)
    a.outline(OUTLINE, thickness=1)
    small = a.downsample(native, native)
    small = small.despeckle(1)
    small.outline(OUTLINE, thickness=1)
    return small.quantize(colors=48)


if __name__ == '__main__':
    import sys
    out = sys.argv[1] if len(sys.argv) > 1 else '/tmp/grunt64.png'
    art = build(64)
    art.save(out)
    print(out, 'colors:', art.colors_used())
