"""Interface frames forged as pixels, not as CSS boxes.

The panels, the level-up cards and the HUD bars used to be flat rectangles with a
1 px border. Here they are drawn the way the rest of the game is: an iron bevel
lit from the top left, a darker reverse on the bottom right, rivets at the
corners and a thin fel hairline inside. Every frame is a nine-slice, so one image
dresses a 200 px panel and a 400 px one without stretching the bevel.

Images are authored at three pixels per art pixel: the browser draws the border
at a third of that on a 1x screen and one-to-one on a retina phone, so the bevel
stays a crisp line instead of a grey smear.
"""

import os

import numpy as np

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
OUT = os.path.join(ROOT, 'assets', 'ui')

SS = 2

IRON_LIGHT = (156, 170, 196)
IRON = (92, 104, 128)
IRON_MID = (56, 66, 86)
IRON_DARK = (16, 21, 33)
IRON_OUT = (7, 9, 15)
FIELD = (11, 15, 26)
GOLD_LIGHT = (232, 198, 108)
GOLD = (176, 138, 58)
GOLD_MID = (124, 94, 34)
GOLD_DARK = (62, 44, 16)
FEL = (124, 235, 58)
BLOOD = (168, 52, 48)


def blank(w, h):
    return np.zeros((h, w, 4), dtype=np.float32)


def put(a, x, y, col, alpha=1.0):
    if x < 0 or y < 0 or y >= a.shape[0] or x >= a.shape[1]:
        return
    a[y, x, 0:3] = col
    a[y, x, 3] = alpha


def hline(a, x0, x1, y, col, alpha=1.0):
    for x in range(x0, x1 + 1):
        put(a, x, y, col, alpha)


def vline(a, x, y0, y1, col, alpha=1.0):
    for y in range(y0, y1 + 1):
        put(a, x, y, col, alpha)


def scale(a, ss):
    return np.repeat(np.repeat(a, ss, axis=0), ss, axis=1)


def save(a, name):
    h, w = a.shape[0], a.shape[1]
    rgba = np.zeros((h, w, 4), dtype=np.uint8)
    rgba[:, :, 0:3] = np.clip(a[:, :, 0:3], 0, 255).astype(np.uint8)
    rgba[:, :, 3] = np.clip(a[:, :, 3] * 255.0, 0, 255).astype(np.uint8)
    import struct
    import zlib
    raw = b''.join(b'\x00' + rgba[y].tobytes() for y in range(h))

    def chunk(tag, data):
        c = struct.pack('>I', len(data)) + tag + data
        return c + struct.pack('>I', zlib.crc32(tag + data) & 0xffffffff)

    png = (b'\x89PNG\r\n\x1a\n'
           + chunk(b'IHDR', struct.pack('>IIBBBBB', w, h, 8, 6, 0, 0, 0))
           + chunk(b'IDAT', zlib.compress(raw, 9))
           + chunk(b'IEND', b''))
    path = os.path.join(OUT, name)
    with open(path, 'wb') as f:
        f.write(png)
    return path, (w, h), len(png)


def bevel(a, size, ring, light, mid, dark, out=IRON_OUT, alpha=1.0, inset=0):
    """One iron ring: outer hairline, lit top-left, shadowed bottom-right."""
    x0, y0 = inset, inset
    x1, y1 = size - 1 - inset, size - 1 - inset
    hline(a, x0, x1, y0, out, alpha)
    hline(a, x0, x1, y1, out, alpha)
    vline(a, x0, y0, y1, out, alpha)
    vline(a, x1, y0, y1, out, alpha)
    if ring <= 0:
        return
    x0, y0, x1, y1 = x0 + 1, y0 + 1, x1 - 1, y1 - 1
    hline(a, x0, x1, y0, light, alpha)
    vline(a, x0, y0, y1, light, alpha)
    hline(a, x0, x1, y1, dark, alpha)
    vline(a, x1, y0, y1, dark, alpha)
    if ring <= 1:
        return
    x0, y0, x1, y1 = x0 + 1, y0 + 1, x1 - 1, y1 - 1
    hline(a, x0, x1, y0, mid, alpha)
    hline(a, x0, x1, y0 + 1, mid, alpha)
    vline(a, x0, y0, y1, mid, alpha)
    hline(a, x0, x1, y1, dark, alpha)
    vline(a, x1, y0, y1, dark, alpha)


def rivet(a, cx, cy, light, mid, dark):
    put(a, cx, cy, light)
    put(a, cx + 1, cy, mid)
    put(a, cx, cy + 1, mid)
    put(a, cx + 1, cy + 1, dark)


def mix(c, k):
    return tuple(max(0, min(255, int(round(v * k)))) for v in c)


def plate(size, band, ring_light, ring_mid, ring_dark, hair, studs=True):
    """A raised frame, lit from the top left.

    The top and left bands run from the specular edge inward through the metal
    steps into the shadow line; the bottom and right run the other way, from the
    dark edge back up to a half-lit lip. That opposition is what makes a border
    read as a bevelled slab instead of four flat strips. A rivet with its own
    black outline sits in each corner, because a stud drawn in the colours of the
    band it sits on is invisible.

    `band` is the thickness in art pixels: ten for a full panel, seven for the
    level-up cards, where a heavy frame would eat the icon and the text.
    """
    a = blank(size, size)
    lite, mid, dark = ring_light, ring_mid, ring_dark
    spec = mix(lite, 1.35)
    up = [spec, lite, mix(lite, 0.86), mid, mix(mid, 0.86), mix(dark, 1.5)]
    down = [mix(dark, 0.8), dark, mix(dark, 1.35), mid, mix(mid, 0.8), mix(lite, 0.62)]

    def sample(ramp, t):
        i = int(round(t * (len(ramp) - 1)))
        return ramp[max(0, min(len(ramp) - 1, i))]

    hline(a, 0, size - 1, 0, IRON_OUT)
    hline(a, 0, size - 1, size - 1, IRON_OUT)
    vline(a, 0, 0, size - 1, IRON_OUT)
    vline(a, size - 1, 0, size - 1, IRON_OUT)
    for off in range(1, band):
        t = (off - 1) / float(max(1, band - 2))
        col_up = sample(up, t)
        col_dn = sample(down, t)
        hline(a, off, size - 1 - off, off, col_up)
        vline(a, off, off, size - 1 - off, col_up)
        hline(a, off, size - 1 - off, size - 1 - off, col_dn)
        vline(a, size - 1 - off, off, size - 1 - off, col_dn)
        put(a, off, size - 1 - off, mix(col_up, 0.7))
        put(a, size - 1 - off, off, mix(col_dn, 0.7))
    hline(a, band, size - 1 - band, band, IRON_OUT)
    vline(a, band, band, size - 1 - band, IRON_OUT)
    hline(a, band, size - 1 - band, size - 1 - band, IRON_OUT)
    vline(a, size - 1 - band, band, size - 1 - band, IRON_OUT)
    hline(a, band + 1, size - 2 - band, band + 1, hair, 0.45)
    vline(a, band + 1, band + 1, size - 2 - band, hair, 0.18)

    if studs:
        span = 5 if band >= 9 else 3
        pad = 2 if band >= 9 else 1
        spots = [(pad, pad), (size - pad - span - 1, pad),
                 (pad, size - pad - span - 1), (size - pad - span - 1, size - pad - span - 1)]
        for sx, sy in spots:
            for i in range(span + 2):
                for j in range(span + 2):
                    put(a, sx + i, sy + j, IRON_OUT)
            for i in range(1, span + 1):
                for j in range(1, span + 1):
                    put(a, sx + i, sy + j, mix(mid, 1.1))
            for i in range(1, span + 1):
                put(a, sx + i, sy + 1, lite)
            for j in range(1, span + 1):
                put(a, sx + 1, sy + j, lite)
            put(a, sx + 2, sy + 2, spec)
            put(a, sx + span - 1, sy + span - 1, dark)

    rng = np.random.RandomState(size)
    for i in range(size * 4):
        x = rng.randint(2, size - 2)
        y = rng.randint(2, size - 2)
        if a[y, x, 3] <= 0:
            continue
        put(a, x, y, dark if (x + y) % 3 else spec, 0.16)
    return a


def rail(w, h, light, mid, dark, out=IRON_OUT):
    a = blank(w, h)
    hline(a, 0, w - 1, 0, out)
    hline(a, 0, w - 1, h - 1, out)
    vline(a, 0, 0, h - 1, out)
    vline(a, w - 1, 0, h - 1, out)
    hline(a, 1, w - 2, 1, light)
    vline(a, 1, 1, h - 2, light, 0.85)
    hline(a, 1, w - 2, h - 2, dark)
    vline(a, w - 2, 1, h - 2, dark)
    hline(a, 2, w - 3, 2, mid, 0.9)
    for x in range(2, w - 2, 6):
        put(a, x, 2, light, 0.5)
    return a


def ornament(w, h, light, mid, dark, gem):
    """Just the centrepiece: a faceted diamond with two flanking dashes.

    Section titles need an ornament that keeps its shape at any width, so the
    line behind it stays a CSS border and the sprite is only the jewel.
    """
    a = blank(w, h)
    cy = h // 2
    cx = w // 2
    for dy in range(-3, 4):
        span = 3 - abs(dy)
        for dx in range(-span, span + 1):
            edge = abs(dy) + abs(dx) >= span + 1
            put(a, cx + dx, cy + dy, mid if edge else gem)
    put(a, cx, cy - 3, light)
    put(a, cx - 1, cy - 2, light)
    put(a, cx - 2, cy, dark)
    put(a, cx + 2, cy, dark)
    put(a, cx, cy + 3, dark)
    hline(a, cx - 5, cx - 3, cy, mid, 0.85)
    hline(a, cx + 3, cx + 5, cy, mid, 0.85)
    put(a, cx - 6, cy, dark)
    put(a, cx + 6, cy, dark)
    return a


def main():
    if not os.path.isdir(OUT):
        os.makedirs(OUT)
    made = []
    made.append(('plate.png', scale(plate(64, 10, IRON_LIGHT, IRON, IRON_DARK, FEL), SS), 18))
    made.append(('plate_thin.png', scale(plate(40, 7, IRON_LIGHT, IRON, IRON_DARK, FEL), SS), 10))
    made.append(('plate_gold.png',
                 scale(plate(64, 10, GOLD_LIGHT, GOLD, GOLD_DARK, GOLD_LIGHT), SS), 18))
    made.append(('plate_thin_gold.png',
                 scale(plate(40, 7, GOLD_LIGHT, GOLD, GOLD_DARK, GOLD_LIGHT), SS), 10))
    made.append(('rail.png', scale(rail(20, 9, IRON_LIGHT, IRON_MID, IRON_DARK), SS), 4))
    made.append(('rail_hud.png', scale(rail(12, 7, IRON_LIGHT, IRON_MID, IRON_DARK), SS), 3))
    made.append(('ornament.png', scale(ornament(16, 11, GOLD_LIGHT, GOLD, GOLD_DARK, FEL), 4), 0))
    for name, arr, slice_art in made:
        path, dim, nbytes = save(arr, name)
        print(name, dim, 'slice', slice_art * SS, nbytes // 1024, 'KB')


if __name__ == '__main__':
    main()
