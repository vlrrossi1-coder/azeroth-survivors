"""Layered pixel-art construction kit.

Draw at a supersampled resolution with continuous shading, then downsample to the
native pixel grid, add crisp outlines and rim light there, and finally reduce the
image to a small hand-sized palette. That keeps the deliberate pixel clusters of
good pixel art instead of soft gradients or 12x12 blocks.
"""

import colorsys
import math

import numpy as np
from PIL import Image, ImageDraw

def shift(m, dy, dx):
    """Shift a mask with zero fill, so nothing wraps from one edge to the other."""
    out = np.zeros_like(m)
    h, w = m.shape
    ys0, ys1 = max(0, dy), min(h, h + dy)
    xs0, xs1 = max(0, dx), min(w, w + dx)
    yd0, yd1 = max(0, -dy), min(h, h - dy)
    xd0, xd1 = max(0, -dx), min(w, w - dx)
    out[ys0:ys1, xs0:xs1] = m[yd0:yd1, xd0:xd1]
    return out


BAYER4 = np.array([
    [0, 8, 2, 10],
    [12, 4, 14, 6],
    [3, 11, 1, 9],
    [15, 7, 13, 5],
], dtype=np.float32) / 16.0


def flat_color(col):
    """A single colour from a hex string, an array or a ramp."""
    if isinstance(col, (list, tuple)) and len(col) and isinstance(col[0], np.ndarray):
        return col[int(round(0.62 * (len(col) - 1)))]
    if isinstance(col, np.ndarray):
        return col
    return rgb(col)


def rgb(h):
    h = h.lstrip('#')
    return np.array([int(h[i:i + 2], 16) for i in (0, 2, 4)], dtype=np.float32)


def ramp(hexes):
    return [rgb(h) for h in hexes]


def hue_ramp(base, steps=7, hue_up=0.05, hue_down=0.09, sat_up=-0.15, sat_down=0.16,
             light=(0.30, 1.10), warm=0.010):
    """Dark-to-light ramp that shifts hue and saturation like hand picked clusters."""
    if isinstance(base, str):
        base = rgb(base)
    r, g, b = [float(c) / 255.0 for c in base]
    h, s, v = colorsys.rgb_to_hsv(r, g, b)
    out = []
    for i in range(steps):
        t = i / (steps - 1.0)
        lv = light[0] + (light[1] - light[0]) * t
        hh = (h + hue_down * (1 - t) - hue_up * t + warm * t) % 1.0
        ss = min(1.0, max(0.0, s + sat_down * (1 - t) + sat_up * t))
        vv = min(1.0, max(0.0, v * lv))
        rr, gg, bb = colorsys.hsv_to_rgb(hh, ss, vv)
        out.append(np.array([rr, gg, bb], dtype=np.float32) * 255.0)
    return out


class Art(object):
    def __init__(self, w, h, ss=1):
        self.ss = ss
        self.w = w
        self.h = h
        self.W = int(round(w * ss))
        self.H = int(round(h * ss))
        self.rgb = np.zeros((self.H, self.W, 3), dtype=np.float32)
        self.a = np.zeros((self.H, self.W), dtype=np.float32)
        yy, xx = np.mgrid[0:self.H, 0:self.W]
        self.xx = xx.astype(np.float32)
        self.yy = yy.astype(np.float32)
        self.bayer = np.tile(BAYER4, (self.H // 4 + 1, self.W // 4 + 1))[:self.H, :self.W]

    def _p(self, p):
        return (p[0] * self.ss, p[1] * self.ss)

    def _r(self, r):
        return r * self.ss

    # ---------- palette ----------
    def lerp_ramp(self, t, col_ramp):
        if isinstance(col_ramp, np.ndarray) and col_ramp.ndim == 1:
            col_ramp = [col_ramp, col_ramp]
        if isinstance(col_ramp, np.ndarray) and col_ramp.ndim == 2:
            col_ramp = [c for c in col_ramp]
        n = len(col_ramp)
        tt = np.clip(t, 0.0, 1.0) * (n - 1)
        i0 = np.floor(tt).astype(np.int32)
        i1 = np.minimum(i0 + 1, n - 1)
        f = (tt - i0)[..., None]
        table = np.stack(col_ramp, axis=0)
        return table[i0] * (1 - f) + table[i1] * f

    # ---------- compositing ----------
    def blend(self, mask, col):
        m = np.clip(mask, 0.0, 1.0)
        if isinstance(col, (list, tuple)):
            col = np.asarray(col, dtype=np.float32)
        if np.isscalar(col) or (isinstance(col, np.ndarray) and col.ndim == 1):
            col = np.ones((self.H, self.W, 3), dtype=np.float32) * np.asarray(col, dtype=np.float32)
        m3 = m[..., None]
        a_out = m + self.a * (1.0 - m)
        num = col * m3 + self.rgb * self.a[..., None] * (1.0 - m3)
        self.rgb = num / np.maximum(a_out[..., None], 1e-6)
        self.a = a_out

    def paint(self, mask, t, col_ramp):
        self.blend(mask, self.lerp_ramp(t, col_ramp))

    # ---------- primitives ----------
    def capsule_sdf(self, p0, p1, r0, r1):
        x0, y0 = self._p(p0)
        x1, y1 = self._p(p1)
        r0 = self._r(r0)
        r1 = self._r(r1)
        px = self.xx - x0
        py = self.yy - y0
        dx = x1 - x0
        dy = y1 - y0
        l2 = dx * dx + dy * dy
        u = np.zeros_like(px) if l2 < 1e-9 else np.clip((px * dx + py * dy) / l2, 0.0, 1.0)
        cx = x0 + u * dx
        cy = y0 + u * dy
        d = np.sqrt((self.xx - cx) ** 2 + (self.yy - cy) ** 2)
        r = r0 + (r1 - r0) * u
        lat = ((self.xx - cx) * (-dy) + (self.yy - cy) * dx) / (math.sqrt(l2) or 1.0)
        return d - r, np.clip(lat / np.maximum(r, 1e-3), -1.0, 1.0), u, r

    def limb(self, p0, p1, r0, r1, col_ramp, light=(-0.7, -0.6), base=0.42, glow_side=None, ao=0.0):
        sd, latn, u, r = self.capsule_sdf(p0, p1, r0, r1)
        mask = (sd <= 0).astype(np.float32)
        lx, ly = light
        n = math.hypot(lx, ly) or 1.0
        across = np.clip(-latn * (lx / n), -1.0, 1.0)
        round_ = np.sqrt(np.maximum(0.0, 1.0 - latn * latn))
        t = base + 0.40 * across + 0.16 * round_ - ao * np.clip(-sd / 4.0, 0, 1)
        self.paint(mask, t, col_ramp)
        return mask

    def ellipse(self, center, rx, ry, col_ramp, base=0.5, light=(-0.7, -0.7), rot=0.0, squash=1.0):
        cx, cy = self._p(center)
        rx = self._r(rx)
        ry = self._r(ry)
        dx = self.xx - cx
        dy = self.yy - cy
        if rot:
            ca, sa = math.cos(rot), math.sin(rot)
            dx, dy = dx * ca + dy * sa, -dx * sa + dy * ca
        nx = dx / max(rx, 1e-3)
        ny = dy / max(ry * squash, 1e-3)
        d = nx * nx + ny * ny
        mask = (d <= 1.0).astype(np.float32)
        lx, ly = light
        n = math.hypot(lx, ly) or 1.0
        nz = np.sqrt(np.maximum(0.0, 1.0 - np.minimum(1.0, d)))
        t = base + 0.30 * (-nx * lx / n) + 0.34 * (-ny * ly / n) + 0.12 * nz
        self.paint(mask, t, col_ramp)
        return mask

    def poly(self, points, col_ramp, base=0.5, light=(-0.7, -0.7), bulge=0.0, center=None):
        img = Image.new('L', (self.W, self.H), 0)
        ImageDraw.Draw(img).polygon([(float(x * self.ss), float(y * self.ss)) for x, y in points], fill=255)
        mask = (np.asarray(img, dtype=np.float32) / 255.0)
        lx, ly = light
        n = math.hypot(lx, ly) or 1.0
        if bulge:
            if center is None:
                xs = [p[0] for p in points]
                ys = [p[1] for p in points]
                center = (sum(xs) / len(xs), sum(ys) / len(ys))
            ccx, ccy = self._p(center)
            rr = 8.0 * self.ss
            dx = (self.xx - ccx) / rr
            dy = (self.yy - ccy) / rr
            d = np.sqrt(dx * dx + dy * dy)
            nz = np.sqrt(np.maximum(0.0, 1.0 - np.minimum(1.0, d)))
            t = base + bulge * (nz - 0.55) + 0.22 * (dx * lx + dy * ly) / n
        else:
            t = base + np.zeros_like(self.xx)
        self.paint(mask, t, col_ramp)
        return mask

    def polyline(self, pts, r, col_ramp, base=0.7, taper=True, light=(-0.7, -0.7)):
        n = len(pts)
        for i in range(n - 1):
            f0 = 1.0 - 0.75 * i / max(1, n - 1) if taper else 1.0
            f1 = 1.0 - 0.75 * (i + 1) / max(1, n - 1) if taper else 1.0
            self.limb(pts[i], pts[i + 1], r * f0, r * f1, col_ramp, light=light, base=base)

    def line(self, pts, width, col, feather=0.0):
        img = Image.new('L', (self.W, self.H), 0)
        d = ImageDraw.Draw(img)
        d.line([(float(x * self.ss), float(y * self.ss)) for x, y in pts], fill=255,
               width=max(1, int(round(width * self.ss))), joint='curve')
        mask = np.asarray(img, dtype=np.float32) / 255.0
        self.blend(mask, flat_color(col))

    def fill_under(self, mask, col, strength=0.5):
        self.blend(mask * strength, flat_color(col))

    # ---------- finishing ----------
    def outline(self, col, inside=True, thickness=1):
        thickness = max(1, int(round(thickness * self.ss)))
        a = self.a > 0.55
        grown = np.zeros_like(a)
        inner = np.zeros_like(a)
        for dy in range(-thickness, thickness + 1):
            for dx in range(-thickness, thickness + 1):
                if dx == 0 and dy == 0:
                    continue
                grown |= shift(a, dy, dx)
        grown &= ~a
        c = rgb(col) if isinstance(col, str) else np.asarray(col, dtype=np.float32)
        self.blend(grown.astype(np.float32), c)
        if inside:
            er = _erode(a, thickness)
            ring = a & ~er
            self.blend(ring.astype(np.float32) * 0.85, c)

    def rim(self, col, dx=1, dy=0, min_alpha=0.5, mix=0.55):
        dx = int(round(dx * self.ss))
        dy = int(round(dy * self.ss))
        a = self.a > min_alpha
        nb = shift(a, dy, dx)
        sel = a & ~nb
        c = rgb(col) if isinstance(col, str) else np.asarray(col, dtype=np.float32)
        self.rgb = np.where(sel[..., None], self.rgb * (1 - mix) + c * mix, self.rgb)

    def glow(self, cx, cy, r, col, strength=0.45, falloff=2.0, mask=None):
        cx, cy = self._p((cx, cy))
        r = self._r(r)
        d = np.sqrt((self.xx - cx) ** 2 + (self.yy - cy) ** 2) / max(r, 1e-3)
        f = np.clip(1.0 - d, 0.0, 1.0) ** falloff * strength
        c = rgb(col) if isinstance(col, str) else np.asarray(col, dtype=np.float32)
        if mask is not None:
            f = f * mask
        self.rgb = self.rgb * (1 - f[..., None]) + c * f[..., None]

    def shade(self, t):
        self.rgb = self.rgb * t

    # ---------- output ----------
    def image(self):
        arr = np.zeros((self.H, self.W, 4), dtype=np.uint8)
        arr[..., :3] = np.clip(self.rgb, 0, 255).astype(np.uint8)
        arr[..., 3] = np.clip(self.a * 255.0, 0, 255).astype(np.uint8)
        return Image.fromarray(arr, 'RGBA')

    def downsample(self, w=None, h=None):
        """Area average down to the native grid, in premultiplied alpha."""
        w = w or self.w
        h = h or self.h
        img = self.image().convert('RGBA')
        pre = Image.new('RGB', img.size, (0, 0, 0))
        alpha = img.split()[3]
        pre.paste(img.convert('RGB'), (0, 0), alpha)
        pre = pre.resize((w, h), Image.BOX)
        alpha = alpha.resize((w, h), Image.BOX)
        out = Art(w, h)
        out.rgb = np.asarray(pre, dtype=np.float32).copy()
        af = np.asarray(alpha, dtype=np.float32) / 255.0
        out.a = af
        # un-premultiply so colours are not dark fringes
        denom = np.maximum(af, 1e-3)[..., None]
        out.rgb = np.clip(out.rgb / denom, 0, 255)
        out.rgb = out.rgb * af[..., None] + 0 * out.rgb
        out.rgb = np.where(af[..., None] > 0.02, np.clip(out.rgb / np.maximum(af[..., None], 1e-3), 0, 255), 0)
        out.a = (af > 0.42).astype(np.float32)
        out.rgb = out.rgb * out.a[..., None]
        return out

    def despeckle(self, passes=1):
        for _ in range(passes):
            a = self.a > 0.5
            cnt = np.zeros_like(a, dtype=np.int32)
            for dy in (-1, 0, 1):
                for dx in (-1, 0, 1):
                    if dx == 0 and dy == 0:
                        continue
                    cnt += shift(a, dy, dx).astype(np.int32)
            lone = a & (cnt <= 1)
            self.a = np.where(lone, 0.0, self.a)
            self.rgb = self.rgb * (self.a > 0.5)[..., None]
        return self

    def quantize(self, colors=56):
        """Reduce to a small palette, the way a pixel artist picks clusters."""
        arr = np.asarray(self.image()).reshape(-1, 4)
        solid = arr[arr[:, 3] > 128][:, :3]
        if len(solid) == 0:
            return self
        probe = Image.fromarray(solid.reshape(-1, 1, 3).astype(np.uint8), 'RGB')
        pal = probe.quantize(colors=colors, method=Image.MEDIANCUT, dither=Image.NONE)
        table = np.array(pal.getpalette()[:colors * 3], dtype=np.float32).reshape(-1, 3)
        used = np.unique(np.asarray(pal))
        table = table[used]
        rgbpx = arr[:, :3].astype(np.float32)
        d = ((rgbpx[:, None, :] - table[None, :, :]) ** 2).sum(axis=2)
        nearest = table[np.argmin(d, axis=1)]
        out = arr.copy()
        sel = arr[:, 3] > 128
        out[sel, :3] = nearest[sel].astype(np.uint8)
        res = Art(self.w, self.h)
        shaped = out.reshape(self.h, self.w, 4)
        res.rgb = shaped[..., :3].astype(np.float32)
        res.a = shaped[..., 3].astype(np.float32) / 255.0
        return res

    def save(self, path):
        self.image().save(path)

    def colors_used(self):
        arr = np.asarray(self.image()).reshape(-1, 4)
        solid = arr[arr[:, 3] > 128]
        return len(set(map(tuple, solid[:, :3].tolist())))


def _erode(a, n=1):
    out = a.copy()
    for _ in range(n):
        e = out.copy()
        e[1:, :] &= out[:-1, :]
        e[:-1, :] &= out[1:, :]
        e[:, 1:] &= out[:, :-1]
        e[:, :-1] &= out[:, 1:]
        out = e
    return out


def zoom(src, factor):
    return src.resize((src.width * factor, src.height * factor), Image.NEAREST)


def on_bg(img, bg='#3a2f52'):
    plate = Image.new('RGBA', img.size, bg)
    plate.alpha_composite(img.convert('RGBA'))
    return plate


def sheet(tiles, path, bg='#23202e', pad=10):
    imgs = [(zoom(im, s) if s != 1 else im.convert('RGBA')) for im, s in tiles]
    w = sum(i.width for i in imgs) + pad * (len(imgs) + 1)
    h = max(i.height for i in imgs) + pad * 2
    out = Image.new('RGBA', (w, h), bg)
    x = pad
    for im in imgs:
        out.alpha_composite(im, (x, pad + (h - pad * 2 - im.height) // 2))
        x += im.width + pad
    out.save(path)
    return path
