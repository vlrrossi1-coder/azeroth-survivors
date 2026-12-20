"""Composite supersampled layers onto a canvas at integer pixel offsets.

The characters are drawn part by part (cape, legs, torso, arms, head, weapon) on
their own buffers so a pose can shift one limb without smearing the rest. Offsets
are rounded to whole supersampled pixels, so nothing is ever resampled.
"""

import numpy as np


def paste(dst, src, dx, dy):
    a = np.zeros_like(dst.a)
    rgb = np.zeros_like(dst.rgb)
    H, W = a.shape
    x0 = max(0, dx)
    y0 = max(0, dy)
    x1 = min(W, W + dx)
    y1 = min(H, H + dy)
    if x1 <= x0 or y1 <= y0:
        return
    a[y0:y1, x0:x1] = src.a[y0 - dy:y1 - dy, x0 - dx:x1 - dx]
    rgb[y0:y1, x0:x1] = src.rgb[y0 - dy:y1 - dy, x0 - dx:x1 - dx]
    dst.blend(a, rgb)
