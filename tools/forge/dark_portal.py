"""Portale Oscuro: dalla reference agli asset di gioco.

Sorgente: assets/source/dark_portal_ref.jpg (pixel art fornita dall'utente, usata
come materiale di partenza per il portale del gioco).

Il fondale viene separato con regole di colore (cielo viola, pianeta e terreno
arancione fuori), poi la sagoma dell'arco elimina il bordo rettangolare, cosi
l'immagine resta un cancello in piedi nel mondo e non un quadro.

Uscite:
  assets/art/portal/dark_portal.png        128 px, oggetto nel mondo
  assets/art/portal/dark_portal_icon.png    64 px, HUD e Crocevia
  assets/art/portal/dark_portal_hero.png   512 px, fondale della transizione
"""

import os

from PIL import Image, ImageDraw, ImageFilter

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
SRC = os.path.join(ROOT, 'assets/source/dark_portal_ref.jpg')
OUT = os.path.join(ROOT, 'assets/art/portal')


def keep_pixel(r, g, b):
    sat = max(r, g, b) - min(r, g, b)
    lum = (r * 299 + g * 587 + b * 114) // 1000
    if sat < 40 and lum > 34:
        return True
    if g >= r - 6 and g >= b + 8 and lum > 50:
        return True
    return lum < 32


def arch_alpha(w, h):
    canvas = Image.new('L', (w, h), 0)
    draw = ImageDraw.Draw(canvas)
    inset = 5
    draw.pieslice([inset, inset, w - inset - 1, h + inset], 180, 360, fill=255)
    draw.rectangle([inset, int(h * 0.35), w - inset - 1, h - inset], fill=255)
    canvas = canvas.filter(ImageFilter.GaussianBlur(3))
    canvas = canvas.point(lambda v: 255 if v > 110 else 0)
    return canvas.filter(ImageFilter.GaussianBlur(1.1))


def main():
    im = Image.open(SRC).convert('RGB')
    w, h = im.size
    px = im.load()

    cut = Image.new('L', (w, h), 0)
    cp = cut.load()
    kept = 0
    for x in range(w):
        for y in range(h):
            if keep_pixel(*px[x, y]):
                cp[x, y] = 255
                kept += 1

    mask = Image.composite(cut, Image.new('L', (w, h), 0), arch_alpha(w, h))
    obj = im.convert('RGBA')
    obj.putalpha(mask)

    os.makedirs(OUT, exist_ok=True)
    world = obj.resize((128, round(128 * h / w)), Image.NEAREST)
    world.save(os.path.join(OUT, 'dark_portal.png'))
    icon = obj.resize((64, round(64 * h / w)), Image.NEAREST)
    icon.save(os.path.join(OUT, 'dark_portal_icon.png'))
    hero = im.resize((512, round(512 * h / w)), Image.LANCZOS)
    hero.save(os.path.join(OUT, 'dark_portal_hero.png'))

    print('pixel conservati: %.1f%%' % (100.0 * kept / (w * h)))
    for name in ('dark_portal.png', 'dark_portal_icon.png', 'dark_portal_hero.png'):
        path = os.path.join(OUT, name)
        size = Image.open(path).size
        print('%-22s %sx%s  %.1f KB' % (name, size[0], size[1], os.path.getsize(path) / 1024.0))


if __name__ == '__main__':
    main()
