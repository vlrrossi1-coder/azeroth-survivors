"""Downscale a native sprite into display-size mipmaps.

A 256 px character drawn at 62 px with nearest sampling turns to mush, so each
display size gets its own mip: area average down, then a small palette, so the
in-game pixels stay deliberate instead of noisy.
"""

import sys

from PIL import Image


def quantize_rgba(img, colors):
    rgb = img.convert('RGB')
    alpha = img.split()[3]
    q = rgb.quantize(colors=colors, method=Image.MEDIANCUT, dither=Image.NONE).convert('RGB')
    out = q.convert('RGBA')
    out.putalpha(alpha)
    return out


def make(src_path, out_prefix, sizes, colors=56):
    src = Image.open(src_path).convert('RGBA')
    made = []
    for h in sizes:
        w = max(1, int(round(h * src.width / src.height)))
        small = src.resize((w, h), Image.LANCZOS)
        small = quantize_rgba(small, colors)
        path = '%s_%d.png' % (out_prefix, h)
        small.save(path)
        made.append((path, small.size))
    return made


if __name__ == '__main__':
    src = sys.argv[1]
    prefix = sys.argv[2]
    sizes = [int(x) for x in sys.argv[3:]] or [96, 62]
    for path, size in make(src, prefix, sizes):
        print(path, size)
