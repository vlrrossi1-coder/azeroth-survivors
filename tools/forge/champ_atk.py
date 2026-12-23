"""Attack animation for the champions, built from the approved sprites.

The idle sheet breathes: it lifts the head band a pixel or two. An attack needs
more than breathing, so this strip borrows the same two-band split and pushes it
into a real pose cycle: crouch, wind the shoulders back, throw the whole torso
forward with a bloom in the champion's own colour, then settle. Every move is a
whole number of pixels, so nothing gets resampled and the pixel art stays crisp.

Four frames per champion, saved as a strip next to the static sprite.
"""

import os

from PIL import Image, ImageChops, ImageFilter

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
ENEMIES = os.path.join(ROOT, 'assets', 'enemies')

# name -> frame size, matching champ_anim.py
CHAMPIONS = {
    'maiev': 192, 'tyrande': 192, 'malfurion': 192, 'jaina': 192, 'thrall': 192,
    'varian': 192, 'uther': 192, 'anduin': 192, 'khadgar': 192, 'velen': 192,
    'xavius': 128, 'sylvanas': 128, 'grommash': 128, 'aman': 384,
}

# name -> the colour its magic burns in (BOSS_ROSTER.col in game.js)
GLOW = {
    'maiev': '#b58bff', 'tyrande': '#c8e8ff', 'malfurion': '#4aa826', 'jaina': '#8fd7ff',
    'thrall': '#7cc6ff', 'varian': '#aab6c8', 'uther': '#ffd76b', 'anduin': '#ffe89a',
    'khadgar': '#b58bff', 'velen': '#8ff0ff', 'xavius': '#7cf03a',
    'sylvanas': '#a86ae0', 'grommash': '#ff7a3a', 'aman': '#ffd76b',
}

COLS = 4

# lean in pixels at the top of the sprite (feet stay planted), lift, bloom
POSES = [
    (0, 3, 0.00),
    (-10, -2, 0.30),
    (14, 2, 0.66),
    (5, 1, 0.18),
]


def lean_frame(src, lean, dy, amp):
    """Shear the sprite forward or back row by row, then lift it whole.

    Shifting the head band sideways would tear the neck open, so the whole
    silhouette leans instead: every row moves by a whole number of pixels, the
    feet stay put and the pixel grid is never resampled.
    """
    w, h = src.size
    n = int(round(lean * amp))
    out = Image.new('RGBA', (w, h), (0, 0, 0, 0))
    for y in range(h):
        t = 1.0 - (y / max(1, h - 1))
        dx = int(round(n * t))
        out.paste(src.crop((0, y, w, y + 1)), (dx, y + dy))
    return out


def rgb_of(hexcol):
    return tuple(int(hexcol[i:i + 2], 16) for i in (1, 3, 5))


def bloom(src, colour, strength, size):
    """A stepped, pixel-art aura in the champion's own colour behind the figure.

    A blurred halo would band and would cost fifty kilobytes of PNG; three
    dilation rings on the silhouette cost nothing and look hand-made.
    """
    mask = src.getchannel('A').point(lambda v: 255 if v > 30 else 0)
    r1 = mask.filter(ImageFilter.MaxFilter(3))
    r2 = r1.filter(ImageFilter.MaxFilter(5))
    r3 = r2.filter(ImageFilter.MaxFilter(7))
    rings = [
        (ImageChops.subtract(r1, mask), strength * 0.55),
        (ImageChops.subtract(r2, r1), strength * 0.34),
        (ImageChops.subtract(r3, r2), strength * 0.20),
    ]
    out = Image.new('RGBA', src.size, (0, 0, 0, 0))
    layer = Image.new('RGBA', src.size, rgb_of(colour) + (0,))
    for ring, a in rings:
        layer.putalpha(ring.point(lambda v, a=a: int(v * a)))
        out.alpha_composite(layer)
    out.alpha_composite(src)
    return out


def main():
    for key, size in CHAMPIONS.items():
        path = os.path.join(ENEMIES, key + '.png')
        if not os.path.exists(path):
            print('missing', key)
            continue
        src = Image.open(path).convert('RGBA')
        sheet = Image.new('RGBA', (src.width * COLS, src.height), (0, 0, 0, 0))
        amp = size / 192.0
        for i, (lean, dy, glow) in enumerate(POSES):
            fr = lean_frame(src, lean, int(round(dy * amp)), amp)
            if glow > 0:
                fr = bloom(fr, GLOW.get(key, '#ffffff'), glow, size)
            sheet.paste(fr, (i * src.width, 0))
        out = os.path.join(ENEMIES, key + '_atk.png')
        sheet.save(out, optimize=True)
        print(os.path.basename(out), sheet.size, os.path.getsize(out) // 1024, 'KB')


if __name__ == '__main__':
    main()
