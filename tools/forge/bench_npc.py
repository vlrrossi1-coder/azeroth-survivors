"""Comparison sheet for the hub vendors: the hand coded sprite next to the forged one."""

import re
import sys

from PIL import Image

from artkit import on_bg, zoom


def parse_npc(src, key):
    block = re.search(r'\n    %s: \{(.*?)\n    \}' % key, src, re.S).group(1)
    pal_txt = re.search(r'pal: \{(.*?)\}', block, re.S).group(1)
    pal = {k: v for k, v in re.findall(r"([A-Za-z])\s*:\s*'(#[0-9a-fA-F]{3,8})'", pal_txt)}
    rows = re.findall(r"'([^']*)'", re.search(r'rows: \[(.*?)\]', block, re.S).group(1))
    w = max(len(r) for r in rows)
    h = len(rows)
    img = Image.new('RGBA', (w, h), (0, 0, 0, 0))
    px = img.load()
    for y, row in enumerate(rows):
        for x, ch in enumerate(row):
            c = pal.get(ch)
            if not c:
                continue
            c = c.lstrip('#')
            if len(c) == 3:
                c = ''.join(ch * 2 for ch in c)
            px[x, y] = (int(c[0:2], 16), int(c[2:4], 16), int(c[4:6], 16), 255)
    return img


def main(out='/tmp/bench_npc.png'):
    src = open('../../game.js').read()
    pairs = [('lichking', '../../assets/npc/lichking.png'),
             ('garrosh', '../../assets/npc/garrosh.png')]
    out = sys.argv[1] if len(sys.argv) > 1 else '/tmp/bench_npc.png'
    plate = '#241f31'
    tiles = []
    for key, path in pairs:
        old = parse_npc(src, key)
        new = Image.open(path).convert('RGBA')
        tiles.append((on_bg(old, plate), 5))
        tiles.append((on_bg(old.resize((int(old.width * 2.4), int(old.height * 2.4)), Image.NEAREST), plate), 2))
        tiles.append((on_bg(new, plate), 1))
        tiles.append((on_bg(new, plate), 3))
        tiles.append((on_bg(new.resize((124, 124), Image.LANCZOS), plate), 2))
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
    print(out, sheet.size)


if __name__ == '__main__':
    import sys
    main(sys.argv[1] if len(sys.argv) > 1 else '/tmp/bench_npc.png')
