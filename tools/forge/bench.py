"""Benchmark sheet: old hand-coded sprite against the new forged sprite.

Reads the ASCII sprite straight out of game.js so the comparison stays honest,
then shows native resolution, 400% nearest-neighbour zoom and gameplay sizes.
"""

import json
import re
import sys

from PIL import Image

from artkit import on_bg, zoom


def old_hero(path='../../game.js'):
    src = open(path).read()
    sprite = re.search(r'var HERO_SPRITE = \[(.*?)\];', src, re.S).group(1)
    rows = re.findall(r"'([^']*)'", sprite)
    pal = re.search(r'var HERO_PAL = \{(.*?)\};', src, re.S).group(1)
    colors = dict(re.findall(r"([A-Za-z0-9_']+)\s*:\s*'(#[0-9a-fA-F]{3,8})'", pal))
    colors = {k.strip("'"): v for k, v in colors.items()}
    w = max(len(r) for r in rows)
    h = len(rows)
    img = Image.new('RGBA', (w, h), (0, 0, 0, 0))
    px = img.load()
    for y, row in enumerate(rows):
        for x, ch in enumerate(row):
            c = colors.get(ch)
            if not c:
                continue
            c = c.lstrip('#')
            if len(c) == 3:
                c = ''.join(ch * 2 for ch in c)
            px[x, y] = (int(c[0:2], 16), int(c[2:4], 16), int(c[4:6], 16), 255)
    return img


def main():
    new_path = sys.argv[1] if len(sys.argv) > 1 else '/tmp/illidan128.png'
    out = sys.argv[2] if len(sys.argv) > 2 else '/tmp/bench_illidan.png'
    new = Image.open(new_path).convert('RGBA')
    old = old_hero()

    plate = '#241f31'
    tiles = [
        (on_bg(old, plate), 6),
        (on_bg(old.resize((52, 72), Image.NEAREST), plate), 3),
        (on_bg(new, plate), 1),
        (on_bg(new, plate), 4),
        (on_bg(new.resize((48, 48), Image.LANCZOS), plate), 4),
        (on_bg(new.resize((32, 32), Image.NEAREST), plate), 6),
    ]
    pad = 12
    w = sum(t[0].width * t[1] for t in tiles) + pad * (len(tiles) + 1)
    h = max(t[0].height * t[1] for t in tiles) + pad * 2
    sheet = Image.new('RGBA', (w, h), '#15121d')
    x = pad
    for img, s in tiles:
        big = zoom(img, s)
        sheet.alpha_composite(big, (x, pad + (h - pad * 2 - big.height) // 2))
        x += big.width + pad
    sheet.save(out)
    print(out, sheet.size, 'new colors:', len(set(map(tuple, [p[:3] for p in new.getdata() if p[3] > 128]))))


if __name__ == '__main__':
    main()
