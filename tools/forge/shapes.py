"""Reusable geometry for weapon and armour shapes."""

import math

from artkit import rgb


def offset_poly(pts, widths):
    left, right = [], []
    n = len(pts)
    for i in range(n):
        x, y = pts[i]
        if i == 0:
            dx, dy = pts[1][0] - x, pts[1][1] - y
        elif i == n - 1:
            dx, dy = x - pts[-2][0], y - pts[-2][1]
        else:
            dx, dy = pts[i + 1][0] - pts[i - 1][0], pts[i + 1][1] - pts[i - 1][1]
        ln = math.hypot(dx, dy) or 1.0
        nx, ny = -dy / ln, dx / ln
        left.append((x + nx * widths[i], y + ny * widths[i]))
        right.append((x - nx * widths[i], y - ny * widths[i]))
    return left + right[::-1]


def edge_line(pts, widths, side=1.0, shrink=0.55, push=0.0):
    n = len(pts)
    out = []
    for i in range(n):
        x, y = pts[i]
        if i == 0:
            dx, dy = pts[1][0] - pts[0][0], pts[1][1] - pts[0][1]
        elif i == n - 1:
            dx, dy = pts[-1][0] - pts[-2][0], pts[-1][1] - pts[-2][1]
        else:
            dx, dy = pts[i + 1][0] - pts[i - 1][0], pts[i + 1][1] - pts[i - 1][1]
        ln = math.hypot(dx, dy) or 1.0
        nx, ny = -dy / ln, dx / ln
        w = widths[i] * shrink + push
        out.append((x + nx * w * side, y + ny * w * side))
    return out


def blade(a, pts, widths, dark, body, hot_a='#eaffc0', hot_b='#b6ff6a', light=(-0.65, -0.75),
          base_dark=0.22, base_body=0.58, glow_col='#7cf03a', glow_r=5, glow_str=0.22):
    a.poly(offset_poly(pts, [w * 1.18 for w in widths]), dark, base=base_dark, light=light)
    a.poly(offset_poly(pts, [w * 0.80 for w in widths]), body, base=base_body, light=light)
    a.line(edge_line(pts, widths, side=1.0, shrink=0.42), 1.5, rgb(hot_b))
    a.line(edge_line(pts, widths, side=-1.0, shrink=0.72), 1.2, rgb(hot_a))
    tip = pts[-1]
    a.glow(tip[0], tip[1], glow_r, glow_col, strength=glow_str, falloff=2.2)


def spike(a, base, tip, w, ramp, base_t=0.45, light=(-0.6, -0.9)):
    """A tapered horn or armour spike built from a triangle with a shaded spine."""
    bx, by = base
    tx, ty = tip
    mid1 = (bx - w * 0.5, by)
    mid2 = (bx + w * 0.5, by)
    a.poly([mid1, (tx, ty), mid2], ramp, base=base_t, light=light)
    a.line([((bx - w * 0.15), by), (tx, ty)], 1.0, ramp[0])
