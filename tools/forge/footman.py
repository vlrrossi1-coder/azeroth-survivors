"""Stormwind footman, 64x64 native: chainmail, blue and gold tabard, kite shield,
short sword. Standard enemy benchmark for the small in-run format."""

from artkit import Art, hue_ramp, rgb
from shapes import blade, offset_poly

SKIN = hue_ramp('#c08b63', steps=8, hue_up=0.020, hue_down=0.070, light=(0.38, 1.14))
STEEL = hue_ramp('#8d97ab', steps=9, light=(0.40, 1.16))
STEEL_D = hue_ramp('#4a5262', steps=6, light=(0.34, 1.0))
CHAIN = hue_ramp('#69718a', steps=8, light=(0.36, 1.10))
BLUE = hue_ramp('#2f5bb5', steps=9, hue_up=0.010, hue_down=0.060, light=(0.36, 1.18))
GOLD = hue_ramp('#d8b04c', steps=8, light=(0.44, 1.14))
LEATHER = hue_ramp('#6a4a2c', steps=7, light=(0.38, 1.06))
HAIR = hue_ramp('#5a3a24', steps=6, light=(0.40, 1.10))
OUTLINE = '#141018'


def build(native=64, ss=8):
    a = Art(native, native, ss=ss)
    cx = 32.0
    a.ellipse((cx, 61.5), 15, 2.6, hue_ramp('#0c0a10', steps=3, light=(0.6, 0.9)), base=0.4)

    # legs: mail chausses with leather boots
    for s in (-1, 1):
        a.limb((cx + 3.4 * s, 34), (cx + 5.2 * s, 47), 4.0, 3.2, CHAIN, light=(-0.65 * s, -0.5), base=0.42)
        a.limb((cx + 5.2 * s, 46), (cx + 5.6 * s, 57), 3.2, 2.4, CHAIN, light=(-0.65 * s, -0.5), base=0.40)
        a.poly([(cx + 2.4 * s, 55), (cx + 3.2 * s, 61), (cx + 9.4 * s, 61), (cx + 8.6 * s, 54),
                (cx + 5.6 * s, 53)], LEATHER, base=0.42, light=(-0.5, -0.9))
        a.line([(cx + 2.8 * s, 58), (cx + 9 * s, 58)], 0.7, LEATHER[1])

    # tabard
    a.poly([(cx - 7.6, 30), (cx + 7.6, 30), (cx + 8.6, 44), (cx, 48), (cx - 8.6, 44)], BLUE, base=0.42,
           light=(-0.6, -0.9), bulge=0.10, center=(cx, 38))
    a.poly([(cx - 1.2, 34), (cx + 1.2, 34), (cx + 1.2, 43), (cx - 1.2, 43)], GOLD, base=0.52)
    a.ellipse((cx, 31.4), 2.6, 1.8, GOLD, base=0.66, light=(-0.6, -0.9))
    a.line([(cx - 7.4, 36), (cx + 7.4, 36)], 0.7, GOLD[3])

    # chest mail and pauldrons
    a.poly([(cx - 9.6, 20), (cx - 11.6, 27), (cx - 7.6, 32), (cx + 7.6, 32), (cx + 11.6, 27),
            (cx + 9.6, 20), (cx + 5.6, 17), (cx - 5.6, 17)], CHAIN, base=0.42, light=(-0.8, -0.8),
           bulge=0.16, center=(cx, 25))
    for y in (21, 24, 27):
        for x in range(-8, 9, 3):
            a.ellipse((cx + x, y), 0.8, 0.7, STEEL, base=0.56)
    for s in (-1, 1):
        a.poly([(cx + 8 * s, 18), (cx + 13.6 * s, 20), (cx + 14 * s, 26), (cx + 8.6 * s, 27)],
               STEEL, base=0.46, light=(-0.8 * s, -0.9), bulge=0.14, center=(cx + 11 * s, 22))
        a.line([(cx + 9 * s, 21), (cx + 13.4 * s, 22)], 0.7, STEEL_D[1])

    # arms
    a.limb((cx - 10.4, 24), (cx - 12.2, 36), 3.4, 2.8, CHAIN, light=(-0.9, -0.5), base=0.42)
    a.limb((cx + 10.4, 24), (cx + 12.2, 36), 3.4, 2.8, CHAIN, light=(0.9, -0.5), base=0.42)
    a.ellipse((cx - 12.4, 38), 2.4, 2.2, SKIN, base=0.54, light=(-0.8, -0.7))
    a.ellipse((cx + 12.4, 38), 2.4, 2.2, SKIN, base=0.54, light=(0.8, -0.7))

    # head: hair, open helm with nasal guard
    a.limb((cx, 14), (cx, 17), 2.4, 2.8, SKIN, light=(-0.5, -0.8), base=0.38)
    a.ellipse((cx, 11), 5.0, 5.4, SKIN, base=0.50, light=(-0.75, -0.9))
    a.ellipse((cx, 13.6), 3.6, 2.4, SKIN, base=0.44, light=(-0.4, -0.9))
    for s in (-1, 1):
        a.ellipse((cx + 1.9 * s, 11.2), 0.9, 0.7, [rgb('#2a2028'), rgb('#3c3040')], base=0.8)
        a.ellipse((cx + 4.6 * s, 12.4), 1.6, 2.0, HAIR, base=0.44, light=(-0.6 * s, -0.6))
    a.poly([(cx - 5.4, 8), (cx + 5.4, 8), (cx + 5.8, 12.6), (cx + 3.6, 13.4), (cx - 3.6, 13.4),
            (cx - 5.8, 12.6)], STEEL, base=0.52, light=(-0.8, -0.9), bulge=0.18, center=(cx, 10.5))
    a.poly([(cx - 0.9, 11), (cx + 0.9, 11), (cx + 0.9, 15), (cx - 0.9, 15)], STEEL_D, base=0.44)
    a.line([(cx - 3.4, 9.2), (cx + 3.4, 9.2)], 0.6, STEEL[6])

    # kite shield on the left arm
    a.poly([(cx - 22.4, 19), (cx - 12.4, 20), (cx - 12.8, 34), (cx - 17.4, 42), (cx - 22, 34)],
           GOLD, base=0.52, light=(-0.9, -0.7), bulge=0.12, center=(cx - 17.4, 28))
    a.poly([(cx - 21.2, 21), (cx - 13.6, 21.8), (cx - 14, 33.4), (cx - 17.4, 39.6), (cx - 20.8, 33.4)],
           BLUE, base=0.52, light=(-0.9, -0.7), bulge=0.10, center=(cx - 17.4, 28))
    a.ellipse((cx - 17.4, 27), 2.4, 3.2, GOLD, base=0.78, light=(-0.8, -0.9))
    a.line([(cx - 17.4, 21.6), (cx - 17.4, 36)], 0.6, GOLD[7])
    a.ellipse((cx - 17.4, 28.4), 1.2, 1.0, BLUE[2], base=0.6)

    # short sword in the right hand
    pts = [(cx + 14.6, 18.4), (cx + 16.4, 13.6), (cx + 17.6, 10.4)]
    blade(a, pts, [2.4, 2.0, 0.9], STEEL_D, STEEL, hot_a='#e8eef8', hot_b='#c8d2e4',
          base_dark=0.28, base_body=0.64, glow_col='#b9c8e8', glow_r=2.4, glow_str=0.10)
    a.poly([(cx + 12.6, 19.6), (cx + 16.6, 18.2), (cx + 16.9, 19.8), (cx + 13.1, 21)],
           GOLD, base=0.56, light=(-0.7, -0.9))
    a.limb((cx + 14.2, 20.4), (cx + 12.6, 24.4), 1.3, 1.2, LEATHER, light=(-0.7, -0.5), base=0.40)

    a.rim('#cfd8ea', dx=-1, dy=0, mix=0.36)
    a.rim('#1c2234', dx=1, dy=0, mix=0.40)
    a.outline(OUTLINE, thickness=1)
    small = a.downsample(native, native)
    small = small.despeckle(1)
    small.outline(OUTLINE, thickness=1)
    return small.quantize(colors=48)


if __name__ == '__main__':
    import sys
    out = sys.argv[1] if len(sys.argv) > 1 else '/tmp/footman64.png'
    art = build(64)
    art.save(out)
    print(out, 'colors:', art.colors_used())
