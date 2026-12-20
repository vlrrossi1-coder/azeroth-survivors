"""Three standard enemies at 64x64: night elf sentinel, dwarven rifleman and a
Kirin Tor mage. Each one is built from its own anatomy, equipment and palette,
not from a recolour of the footman."""

from artkit import Art, hue_ramp, rgb
from shapes import blade, offset_poly

OUTLINE = '#12101a'

ELF = hue_ramp('#8a6fbe', steps=9, hue_up=0.018, hue_down=0.075, light=(0.38, 1.14))
ELF_D = hue_ramp('#5d4786', steps=6, light=(0.36, 1.0))
HAIR = hue_ramp('#2c2740', steps=7, light=(0.42, 1.12))
TEAL = hue_ramp('#2f6f74', steps=9, hue_up=0.012, hue_down=0.060, light=(0.36, 1.16))
TEAL_D = hue_ramp('#1d4a50', steps=6, light=(0.34, 1.0))
SILVER = hue_ramp('#9fb0b8', steps=8, light=(0.42, 1.14))
WOOD = hue_ramp('#7a5230', steps=8, hue_up=0.02, light=(0.38, 1.10))

DWARF = hue_ramp('#c08a63', steps=9, hue_up=0.020, hue_down=0.070, light=(0.38, 1.14))
BEARD = hue_ramp('#a05a2c', steps=8, hue_up=0.020, light=(0.40, 1.12))
COAT = hue_ramp('#8f3b2c', steps=9, hue_up=0.012, hue_down=0.060, light=(0.36, 1.16))
COAT_D = hue_ramp('#5c241c', steps=6, light=(0.34, 1.0))
LEATHER = hue_ramp('#6a4a2c', steps=7, light=(0.38, 1.06))
IRON = hue_ramp('#6b7380', steps=8, light=(0.40, 1.12))
IRON_D = hue_ramp('#333a46', steps=6, light=(0.34, 1.0))

ROBE = hue_ramp('#3b4f9c', steps=9, hue_up=0.014, hue_down=0.060, light=(0.34, 1.16))
ROBE_D = hue_ramp('#232f63', steps=6, light=(0.32, 1.0))
ARCANE = hue_ramp('#8f7cff', steps=9, hue_up=0.010, hue_down=0.040, light=(0.50, 1.18))
ARCANE_HOT = [rgb('#c9bcff'), rgb('#e6e0ff'), rgb('#ffffff')]
TRIM = hue_ramp('#c9a94a', steps=7, light=(0.44, 1.14))


def shadow(a, w=15):
    a.ellipse((32, 61.5), w, 2.6, hue_ramp('#0c0a10', steps=3, light=(0.6, 0.9)), base=0.4)


def sentinel(a):
    cx = 32.0
    shadow(a, 13)
    for s in (-1, 1):
        a.limb((cx + 3.2 * s, 33), (cx + 4.6 * s, 46), 3.4, 2.8, ELF, light=(-0.65 * s, -0.5), base=0.44)
        a.limb((cx + 4.6 * s, 45), (cx + 5.0 * s, 56), 2.8, 2.2, TEAL, light=(-0.65 * s, -0.5), base=0.42)
        a.poly([(cx + 2.4 * s, 55), (cx + 3.0 * s, 61), (cx + 8.2 * s, 61), (cx + 7.6 * s, 54),
                (cx + 5.0 * s, 53)], TEAL_D, base=0.42, light=(-0.5, -0.9))
    # hip wrap and belt
    a.poly([(cx - 6.4, 30), (cx + 6.4, 30), (cx + 7.4, 38), (cx, 41), (cx - 7.4, 38)], TEAL, base=0.42,
           light=(-0.6, -0.9), bulge=0.10, center=(cx, 34))
    a.poly([(cx - 6.8, 28.4), (cx + 6.8, 28.4), (cx + 6.4, 31.4), (cx - 6.4, 31.4)], SILVER, base=0.48)
    # slim torso, leather bodice
    a.poly([(cx - 7.4, 17), (cx - 8.6, 24), (cx - 6.4, 31), (cx + 6.4, 31), (cx + 8.6, 24),
            (cx + 7.4, 17), (cx + 4.4, 14.4), (cx - 4.4, 14.4)], TEAL, base=0.40, light=(-0.8, -0.8),
           bulge=0.14, center=(cx, 23))
    a.line([(cx, 17), (cx, 30)], 0.7, TEAL_D[1])
    for s in (-1, 1):
        a.ellipse((cx + 5.2 * s, 19.6), 2.2, 2.0, SILVER, base=0.52, light=(-0.8 * s, -0.8))
    # arms: left holds the bow, right is free
    a.limb((cx - 8.4, 19), (cx - 11.4, 31), 2.8, 2.2, ELF, light=(-0.9, -0.5), base=0.44)
    a.limb((cx - 11.4, 30), (cx - 12.6, 40), 2.2, 1.8, ELF, light=(-0.9, -0.5), base=0.44)
    a.ellipse((cx - 12.8, 42), 2.0, 1.8, ELF, base=0.54, light=(-0.8, -0.7))
    a.limb((cx + 8.4, 19), (cx + 11.2, 31), 2.8, 2.2, ELF, light=(0.9, -0.5), base=0.44)
    a.limb((cx + 11.2, 30), (cx + 12.2, 40), 2.2, 1.8, ELF, light=(0.9, -0.5), base=0.44)
    a.ellipse((cx + 12.4, 42), 2.0, 1.8, ELF, base=0.54, light=(0.8, -0.7))
    # head, long ears, braid
    a.limb((cx, 12), (cx, 15), 2.0, 2.4, ELF, light=(-0.5, -0.8), base=0.38)
    a.ellipse((cx, 9.4), 4.4, 4.6, ELF, base=0.50, light=(-0.75, -0.9))
    for s in (-1, 1):
        a.poly([(cx + 3.6 * s, 8.4), (cx + 8.4 * s, 3.6), (cx + 9.6 * s, 5.4), (cx + 5.0 * s, 11)],
               ELF, base=0.54, light=(0.7 * s, -0.9))
        a.ellipse((cx + 1.7 * s, 9.6), 0.8, 0.7, [rgb('#3a2a4a'), rgb('#54406a')], base=0.8)
    a.poly([(cx - 4.6, 5.6), (cx + 4.6, 5.6), (cx + 4.2, 9.4), (cx - 4.2, 9.4)], HAIR, base=0.46,
           light=(-0.7, -0.9), bulge=0.12, center=(cx, 7.6))
    a.limb((cx + 3.4, 7), (cx + 6.6, 20), 2.0, 1.4, HAIR, light=(0.6, -0.5), base=0.42)
    a.limb((cx + 6.2, 19), (cx + 7.4, 31), 1.4, 1.0, HAIR, light=(0.6, -0.5), base=0.40)
    # curved bow
    a.line([(cx - 12.6, 16), (cx - 15.6, 26), (cx - 14.6, 38), (cx - 12.6, 46)], 1.6, WOOD[5])
    a.line([(cx - 12.6, 16), (cx - 15.4, 26), (cx - 14.4, 38), (cx - 12.6, 46)], 0.8, WOOD[7])
    a.line([(cx - 12.6, 16.6), (cx - 12.6, 45.4)], 0.6, rgb('#d8d2c0'))
    # quiver over the shoulder
    a.limb((cx + 6.6, 14), (cx + 9.6, 26), 2.2, 1.8, LEATHER, light=(0.7, -0.5), base=0.40)
    for i in range(3):
        a.line([(cx + 7.4 + i * 0.8, 13.4), (cx + 6.6 + i * 0.8, 10.6)], 0.6, SILVER[6])


def rifleman(a):
    cx = 32.0
    shadow(a, 14)
    # short legs, wide stance
    for s in (-1, 1):
        a.limb((cx + 3.6 * s, 36), (cx + 5.2 * s, 47), 3.8, 3.2, COAT_D, light=(-0.65 * s, -0.5), base=0.42)
        a.limb((cx + 5.2 * s, 46), (cx + 5.6 * s, 56), 3.2, 2.6, COAT_D, light=(-0.65 * s, -0.5), base=0.40)
        a.poly([(cx + 2.6 * s, 55), (cx + 3.4 * s, 61), (cx + 9.2 * s, 61), (cx + 8.4 * s, 54),
                (cx + 5.6 * s, 53)], IRON_D, base=0.42, light=(-0.5, -0.9))
    # barrel torso in a red coat
    a.poly([(cx - 9, 20), (cx - 11, 30), (cx - 8, 34), (cx + 8, 34), (cx + 11, 30), (cx + 9, 20),
            (cx + 5, 17), (cx - 5, 17)], COAT, base=0.42, light=(-0.8, -0.8), bulge=0.16,
           center=(cx, 26))
    a.poly([(cx - 7.6, 22), (cx - 2.4, 26), (cx + 7.6, 22), (cx + 7.6, 31), (cx - 7.6, 31)], LEATHER,
           base=0.40, light=(-0.7, -0.8))
    a.line([(cx, 21), (cx, 33)], 0.7, COAT_D[1])
    a.poly([(cx - 9.6, 20), (cx + 9.6, 20), (cx + 9, 23), (cx - 9, 23)], LEATHER, base=0.44)
    # arms: both on the gun
    a.limb((cx - 9.4, 22), (cx - 12.6, 32), 3.2, 2.6, COAT, light=(-0.9, -0.5), base=0.42)
    a.limb((cx + 9.4, 22), (cx + 11.6, 30), 3.2, 2.6, COAT, light=(0.9, -0.5), base=0.42)
    a.ellipse((cx - 13.4, 33.4), 2.4, 2.2, DWARF, base=0.54, light=(-0.8, -0.7))
    a.ellipse((cx + 12.2, 31.4), 2.4, 2.2, DWARF, base=0.54, light=(0.8, -0.7))
    # head: broad face, big beard, braids
    a.limb((cx, 14), (cx, 17), 2.6, 3.0, DWARF, light=(-0.5, -0.8), base=0.36)
    a.ellipse((cx, 10.6), 5.2, 5.2, DWARF, base=0.50, light=(-0.75, -0.9))
    for s in (-1, 1):
        a.ellipse((cx + 1.9 * s, 10.4), 0.9, 0.8, [rgb('#33241c'), rgb('#4a3327')], base=0.8)
        a.poly([(cx + 4.4 * s, 8), (cx + 6.4 * s, 11), (cx + 5.2 * s, 12), (cx + 3.4 * s, 9.4)],
               DWARF, base=0.56, light=(-0.6 * s, -0.9))
    a.poly([(cx - 5.2, 12.4), (cx + 5.2, 12.4), (cx + 4.2, 20), (cx, 23), (cx - 4.2, 20)], BEARD,
           base=0.44, light=(-0.6, -0.9), bulge=0.12, center=(cx, 17))
    a.ellipse((cx, 14.4), 3.4, 1.4, BEARD, base=0.56, light=(-0.7, -0.9))
    for s in (-1, 1):
        a.limb((cx + 2.6 * s, 18), (cx + 3.4 * s, 24), 1.4, 1.0, BEARD, light=(-0.6 * s, -0.5), base=0.40)
    # blunderbuss
    a.limb((cx - 14.6, 36.4), (cx + 8.4, 27.4), 1.6, 1.3, IRON_D, light=(-0.8, -0.6), base=0.40)
    a.poly([(cx + 7.4, 25.6), (cx + 12.6, 24.2), (cx + 13.2, 27.4), (cx + 8.0, 28.6)], IRON, base=0.52,
           light=(-0.8, -0.9))
    a.poly([(cx - 15.4, 34.4), (cx - 11.6, 33.2), (cx - 11.2, 37.4), (cx - 15.6, 38)], WOOD, base=0.42,
           light=(-0.7, -0.9))
    a.line([(cx - 8.6, 33.4), (cx - 2.2, 31.2)], 0.7, IRON_D[0])


def kirintor(a):
    cx = 32.0
    shadow(a, 14)
    # long robe: one shape with folds, no visible legs
    a.poly([(cx - 8, 18), (cx - 10, 30), (cx - 13, 46), (cx - 14, 60), (cx + 14, 60), (cx + 13, 46),
            (cx + 10, 30), (cx + 8, 18), (cx + 5, 14), (cx - 5, 14)], ROBE, base=0.40,
           light=(-0.8, -0.8), bulge=0.18, center=(cx, 34))
    for i in (-1, 0, 1):
        a.line([(cx + i * 6, 24), (cx + i * 7.6, 58)], 1.0, ROBE_D[1])
    a.line([(cx - 13.4, 58.4), (cx + 13.4, 58.4)], 1.0, TRIM[5])
    a.poly([(cx - 9, 26), (cx + 9, 26), (cx + 8, 30), (cx - 8, 30)], TRIM, base=0.46, light=(-0.7, -0.9))
    # hood and shadowed face with two arcane eyes
    a.poly([(cx - 7.4, 16), (cx - 6, 8), (cx, 4.6), (cx + 6, 8), (cx + 7.4, 16), (cx + 4, 15),
            (cx - 4, 15)], ROBE, base=0.46, light=(-0.8, -0.9), bulge=0.16, center=(cx, 11))
    a.poly([(cx - 4.6, 9.4), (cx + 4.6, 9.4), (cx + 4, 15), (cx - 4, 15)], ROBE_D, base=0.18)
    for s in (-1, 1):
        a.ellipse((cx + 2.0 * s, 12.2), 1.2, 0.9, ARCANE, base=0.92)
        a.glow(cx + 2.0 * s, 12.2, 4.4, '#9f8cff', strength=0.32, falloff=1.8)
    a.line([(cx - 6.4, 16.4), (cx + 6.4, 16.4)], 0.9, TRIM[6])
    # sleeves and hands
    a.limb((cx - 7.6, 20), (cx - 12.4, 30), 3.4, 2.4, ROBE, light=(-0.9, -0.5), base=0.42)
    a.limb((cx + 7.6, 20), (cx + 12.4, 30), 3.4, 2.4, ROBE, light=(0.9, -0.5), base=0.42)
    a.ellipse((cx - 13, 31.6), 2.0, 1.8, DWARF, base=0.52, light=(-0.8, -0.7))
    a.ellipse((cx + 13, 31.6), 2.0, 1.8, DWARF, base=0.52, light=(0.8, -0.7))
    # staff with a floating orb
    a.limb((cx + 14.4, 60), (cx + 15.6, 16), 1.2, 1.0, WOOD, light=(0.8, -0.4), base=0.38)
    a.poly([(cx + 13.6, 16), (cx + 17.6, 16), (cx + 18.4, 19), (cx + 12.8, 19)], TRIM, base=0.48,
           light=(-0.7, -0.9))
    a.ellipse((cx + 15.6, 13), 2.8, 2.8, ARCANE, base=0.72, light=(-0.7, -0.8))
    a.glow(cx + 15.6, 13, 7.5, '#9f8cff', strength=0.36, falloff=2.0)
    a.ellipse((cx + 14.8, 12.2), 1.0, 0.9, ARCANE_HOT, base=0.95)
    # floating rune beside the shoulder
    for i, (rx, ry) in enumerate(((cx - 17.4, 20), (cx - 18.6, 24.4))):
        a.line([(rx, ry), (rx + 1.6, ry + 1.4)], 0.6, ARCANE[6])


BUILDERS = {
    'sentinel': sentinel,
    'rifleman': rifleman,
    'kirintor': kirintor,
}


def build(key, native=64, ss=8, colors=48):
    a = Art(native, native, ss=ss)
    k = native / 64.0
    inner = Art(native, native, ss=ss)
    BUILDERS[key](inner)
    a.blend(inner.a, inner.rgb)
    a.rim('#d8d2e8', dx=-1 * k, dy=0, mix=0.34)
    a.rim('#181422', dx=1 * k, dy=0, mix=0.40)
    a.outline(OUTLINE, thickness=k)
    small = a.downsample(native, native).despeckle(1)
    small.outline(OUTLINE, thickness=1)
    return small.quantize(colors=colors)


if __name__ == '__main__':
    import sys
    for key in BUILDERS:
        art = build(key)
        path = '/tmp/%s64.png' % key
        art.save(path)
        print(path, 'colors:', art.colors_used())
