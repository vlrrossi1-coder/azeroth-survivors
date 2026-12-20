"""Draw on the 128 unit character grid and land it on any native canvas.

Every character is authored with the same proportions, in a 128 unit box. A
`Scaled` proxy multiplies coordinates, radii and line widths by the canvas
scale, so the same drawing code produces a crisp 192 px boss instead of a small
128 px figure floating in the corner of a bigger image.
"""


class Scaled(object):
    def __init__(self, art, k=1.0):
        self._a = art
        self.k = float(k)

    def __getattr__(self, name):
        return getattr(self._a, name)

    def _pt(self, p):
        return (p[0] * self.k, p[1] * self.k)

    def _pts(self, pts):
        return [(p[0] * self.k, p[1] * self.k) for p in pts]

    def ellipse(self, center, rx, ry, ramp, base=0.5, light=(-0.7, -0.7), rot=0.0, squash=1.0):
        return self._a.ellipse(self._pt(center), rx * self.k, ry * self.k, ramp,
                               base=base, light=light, rot=rot, squash=squash)

    def poly(self, points, ramp, base=0.5, light=(-0.7, -0.7), bulge=0.0, center=None):
        c = self._pt(center) if center is not None else None
        return self._a.poly(self._pts(points), ramp, base=base, light=light,
                            bulge=bulge * self.k, center=c)

    def limb(self, p0, p1, r0, r1, ramp, light=(-0.7, -0.6), base=0.42, glow_side=None, ao=0.0):
        return self._a.limb(self._pt(p0), self._pt(p1), r0 * self.k, r1 * self.k, ramp,
                            light=light, base=base, glow_side=glow_side, ao=ao * self.k)

    def line(self, pts, width, col, feather=0.0):
        return self._a.line(self._pts(pts), width * self.k, col, feather=feather * self.k)

    def polyline(self, pts, r, ramp, base=0.7, taper=True, light=(-0.7, -0.7)):
        return self._a.polyline(self._pts(pts), r * self.k, ramp, base=base, taper=taper, light=light)

    def glow(self, cx, cy, r, col, strength=0.45, falloff=2.0, mask=None):
        return self._a.glow(cx * self.k, cy * self.k, r * self.k, col,
                            strength=strength, falloff=falloff, mask=mask)


def widths(ws, k):
    return [w * k for w in ws]
