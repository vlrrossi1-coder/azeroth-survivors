"""Low-resolution fallbacks for the three world enemies.

Every enemy in game.js carries a pixel drawing that shows before its forged
64 px picture loads, so a slow phone never shows a hole on the field. These
three take their silhouette from their own forged sprite: frame 0 of the walk
strip becomes the idle drawing, frame 1 the second frame, both downsampled to
the small grid and snapped to a hand-picked palette so the eyes and the glow
still read at twenty pixels tall.
"""

import os

import numpy as np
from PIL import Image

from newunits import (BOG_D, BOG_SKIN, BONE, FEL, GEIST_SKIN, HORN, ICE_EYE,
                      IMP_SKIN, IMP_SKIN_D, MOSS, MUSH, RAG, WING, rgb)

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
FRAME = 64
LETTERS = 'KAZYXWVUTSRQPNM'

UNITS = {
    'imp': {'w': 16, 'h': 20, 'cut': 50, 'pal': [
        ('#12101a', None), (IMP_SKIN[4], None), (IMP_SKIN[7], None), (IMP_SKIN_D[1], None),
        (FEL[5], None), (FEL[1], None), (HORN[4], None), (WING[1], None),
        (rgb('#eaffd0'), None)]},
    'geist': {'w': 16, 'h': 20, 'cut': 55, 'pal': [
        ('#12101a', None), (GEIST_SKIN[4], None), (GEIST_SKIN[7], None),
        (GEIST_SKIN[1], None), (RAG[3], None), (ICE_EYE[5], None), (ICE_EYE[1], None),
        (BONE[5], None)]},
    'bogbeast': {'w': 20, 'h': 22, 'cut': 57, 'pal': [
        ('#12101a', None), (BOG_SKIN[4], None), (BOG_SKIN[7], None), (BOG_D[1], None),
        (MOSS[5], None), (MUSH[5], None), (rgb('#ffe066'), None)]},
}


def frames(key):
    """Frame 0 and 1 of the walk strip, shrunk to the fallback grid."""
    spec = UNITS[key]
    sheet = Image.open(os.path.join(ROOT, 'assets', 'enemies', key + '_walk.png')).convert('RGBA')
    out = []
    for i in range(2):
        crop = sheet.crop((i * FRAME, 0, (i + 1) * FRAME, spec['cut']))
        prem = Image.new('RGB', crop.size, (0, 0, 0))
        prem.paste(crop.convert('RGB'), (0, 0), crop.split()[3])
        px = np.asarray(prem.resize((spec['w'], spec['h']), Image.BOX), dtype=np.float32)
        alpha = np.asarray(crop.split()[3].resize((spec['w'], spec['h']), Image.BOX),
                           dtype=np.float32) / 255.0
        px[alpha <= 0.5] = 0.0
        out.append((px, alpha))
    return out


def color_of(col):
    return col if isinstance(col, np.ndarray) else rgb(col)


def table(key):
    return np.stack([color_of(col) for col, _ in UNITS[key]['pal']])


def rows_for(px, alpha, tab, lettermap):
    d = ((px[:, :, None, :] - tab[None, None, :, :]) ** 2).sum(axis=3)
    idx = np.argmin(d, axis=2)
    rows = []
    for y in range(px.shape[0]):
        rows.append(''.join(lettermap[idx[y, x]] if alpha[y, x] > 0.5 else '.'
                            for x in range(px.shape[1])))
    return rows


def trim_rows(a, b):
    """Drop empty rows top and bottom, keeping both frames the same height."""
    top = 0
    while top < len(a) and not a[top].strip('.') and not b[top].strip('.'):
        top += 1
    bottom = len(a)
    while bottom > top and not a[bottom - 1].strip('.') and not b[bottom - 1].strip('.'):
        bottom -= 1
    return a[top:bottom], b[top:bottom]


def build(key):
    tab = table(key)
    lettermap = LETTERS[:len(tab)]
    pair = frames(key)
    rows = rows_for(pair[0][0], pair[0][1], tab, lettermap)
    rows2 = rows_for(pair[1][0], pair[1][1], tab, lettermap)
    rows, rows2 = trim_rows(rows, rows2)
    pal = {}
    for i, (col, _) in enumerate(UNITS[key]['pal']):
        c = color_of(col)
        pal[LETTERS[i]] = '#%02x%02x%02x' % tuple(int(round(v)) for v in c)
    return {'w': len(rows[0]), 'h': len(rows), 'pal': pal, 'rows': rows, 'rows2': rows2}


def js(entry, indent='      '):
    pal = ', '.join("'%s': '%s'" % (k, v) for k, v in entry['pal'].items())
    out = [indent + 'w: %d, h: %d, scale: 1,' % (entry['w'], entry['h'])]
    out.append(indent + 'pal: { ' + pal + ' },')
    out.append(indent + 'rows: [')
    out.append(',\n'.join(indent + "  '" + r + "'" for r in entry['rows']))
    out.append(indent + '],')
    out.append(indent + 'rows2: [')
    out.append(',\n'.join(indent + "  '" + r + "'" for r in entry['rows2']))
    out.append(indent + ']')
    return '\n'.join(out)


def preview(key, entry, scale=8):
    img = Image.new('RGBA', (entry['w'] * 2 + 6, entry['h']), (0, 0, 0, 0))
    for f, rows in enumerate((entry['rows'], entry['rows2'])):
        for y, line in enumerate(rows):
            for x, ch in enumerate(line):
                if ch == '.':
                    continue
                c = entry['pal'][ch]
                img.putpixel((x + f * (entry['w'] + 6), y),
                             (int(c[1:3], 16), int(c[3:5], 16), int(c[5:7], 16), 255))
    big = img.resize((img.width * scale, img.height * scale), Image.NEAREST)
    plate = Image.new('RGBA', big.size, '#2a2636')
    plate.alpha_composite(big)
    plate.save('/tmp/fallback_%s.png' % key)


if __name__ == '__main__':
    for key in UNITS:
        entry = build(key)
        preview(key, entry)
        print('    ' + key + ': {')
        print(js(entry) + ',')
        print('    },')
