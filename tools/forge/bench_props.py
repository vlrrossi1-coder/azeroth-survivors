import sys

from PIL import Image, ImageDraw

from artkit import on_bg
import props

ORDER = ['fountain', 'gate', 'throne', 'armory', 'statue', 'brazier', 'torch', 'codex']

def main(out='docs/art/bench-props.png', zoom=2):
    arts = {k: props.build(k) for k in ORDER}
    imgs = {k: on_bg(a.image(), '#2a2438') for k, a in arts.items()}
    pad = 14
    cell_w = max(i.width for i in imgs.values()) + pad * 2
    cell_h = max(i.height for i in imgs.values()) + pad * 2 + 26
    cols = 4
    rows = (len(ORDER) + cols - 1) // cols
    big = Image.new('RGB', (cell_w * cols, cell_h * rows), '#1a1626')
    d = ImageDraw.Draw(big)
    for n, k in enumerate(ORDER):
        cx = (n % cols) * cell_w
        cy = (n // cols) * cell_h
        im = imgs[k]
        big.paste(im, (cx + (cell_w - im.width) // 2, cy + 26 + (cell_h - 26 - im.height) // 2))
        d.text((cx + 8, cy + 8), '%s  %dx%d' % (k, arts[k].w, arts[k].h), fill='#cfe8ff')
        d.rectangle([cx, cy, cx + cell_w - 1, cy + cell_h - 1], outline='#3a3350')
    big.save(out)
    zoomed = big.resize((big.width * zoom // 2, big.height * zoom // 2), Image.NEAREST)
    zout = out.replace('.png', '-zoom.png')
    zoomed.save(zout)
    print(out, big.size)
    print(zout, zoomed.size)

if __name__ == '__main__':
    main(*sys.argv[1:])
