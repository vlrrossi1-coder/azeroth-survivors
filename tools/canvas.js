'use strict';

function parseColor(str) {
  if (typeof str !== 'string') { return [0, 0, 0, 0]; }
  const s = str.trim();
  if (s.charAt(0) === '#') {
    if (s.length === 4) {
      return [parseInt(s[1] + s[1], 16), parseInt(s[2] + s[2], 16), parseInt(s[3] + s[3], 16), 1];
    }
    if (s.length === 7) {
      return [parseInt(s.slice(1, 3), 16), parseInt(s.slice(3, 5), 16), parseInt(s.slice(5, 7), 16), 1];
    }
    if (s.length === 9) {
      return [parseInt(s.slice(1, 3), 16), parseInt(s.slice(3, 5), 16), parseInt(s.slice(5, 7), 16),
        parseInt(s.slice(7, 9), 16) / 255];
    }
  }
  const m = s.match(/rgba?\(([^)]+)\)/);
  if (m) {
    const p = m[1].split(',').map((v) => parseFloat(v));
    return [p[0] | 0, p[1] | 0, p[2] | 0, p.length > 3 ? p[3] : 1];
  }
  const named = { white: [255, 255, 255, 1], black: [0, 0, 0, 1] };
  return named[s] || [0, 0, 0, 1];
}

function mul(m, n) {
  return [
    m[0] * n[0] + m[2] * n[1],
    m[1] * n[0] + m[3] * n[1],
    m[0] * n[2] + m[2] * n[3],
    m[1] * n[2] + m[3] * n[3],
    m[0] * n[4] + m[2] * n[5] + m[4],
    m[1] * n[4] + m[3] * n[5] + m[5]
  ];
}

function invert(m) {
  const det = m[0] * m[3] - m[1] * m[2];
  if (!det) { return null; }
  const a = m[3] / det, b = -m[1] / det, c = -m[2] / det, d = m[0] / det;
  return [a, b, c, d, -(a * m[4] + c * m[5]), -(b * m[4] + d * m[5])];
}

function apply(m, x, y) {
  return [m[0] * x + m[2] * y + m[4], m[1] * x + m[3] * y + m[5]];
}

function Canvas(w, h) {
  this.width = w || 1;
  this.height = h || 1;
  this.style = {};
  this._data = null;
  this._ctx = null;
}

Canvas.prototype.getData = function () {
  const n = this.width * this.height * 4;
  if (!this._data || this._data.length !== n) {
    this._data = new Uint8ClampedArray(n);
  }
  return this._data;
};

Canvas.prototype.reset = function () {
  this._data = new Uint8ClampedArray(this.width * this.height * 4);
  return this._data;
};

Canvas.prototype.getContext = function (type) {
  if (!this._ctx || this._ctx.canvas !== this) { this._ctx = new Ctx(this); }
  return this._ctx;
};

function Ctx(canvas) {
  this.canvas = canvas;
  this.m = [1, 0, 0, 1, 0, 0];
  this.stack = [];
  this.fillStyle = '#000000';
  this.strokeStyle = '#000000';
  this.lineWidth = 1;
  this.globalAlpha = 1;
  this.imageSmoothingEnabled = false;
  this.globalCompositeOperation = 'source-over';
  this.font = '10px sans-serif';
  this.textAlign = 'left';
  this.path = [];
  this.cur = null;
}

Ctx.prototype.setTransform = function (a, b, c, d, e, f) {
  this.m = [a, b, c, d, e, f];
};
Ctx.prototype.resetTransform = function () { this.m = [1, 0, 0, 1, 0, 0]; };
Ctx.prototype.translate = function (x, y) { this.m = mul(this.m, [1, 0, 0, 1, x, y]); };
Ctx.prototype.scale = function (sx, sy) { this.m = mul(this.m, [sx, 0, 0, sy, 0, 0]); };
Ctx.prototype.rotate = function (a) {
  const c = Math.cos(a), s = Math.sin(a);
  this.m = mul(this.m, [c, s, -s, c, 0, 0]);
};
Ctx.prototype.save = function () { this.stack.push(this.m.slice()); };
Ctx.prototype.restore = function () {
  if (this.stack.length) { this.m = this.stack.pop(); }
};

function strict(name, args, required, radii) {
  if (process.env.AZ_LOOSE_CANVAS === '1') { return; }
  if (args.length < required) {
    throw new Error(name + ' called with ' + args.length + ' arguments, a browser requires ' + required);
  }
  for (let i = 0; i < required; i++) {
    const v = args[i];
    if (typeof v === 'number' && !isFinite(v)) {
      throw new Error(name + ' got a non-finite argument at position ' + (i + 1) + ': ' + v);
    }
  }
  if (radii) {
    for (const i of radii) {
      if (args[i] < 0) {
        throw new Error(name + ' got a negative radius at position ' + (i + 1) + ': ' + args[i]);
      }
    }
  }
}

Ctx.prototype.beginPath = function () { this.path = []; this.cur = null; };
Ctx.prototype.moveTo = function (x, y) {
  this.cur = [apply(this.m, x, y)];
  this.path.push(this.cur);
};
Ctx.prototype.lineTo = function (x, y) {
  if (!this.cur) { this.moveTo(x, y); return; }
  this.cur.push(apply(this.m, x, y));
};
Ctx.prototype.closePath = function () { this.cur = null; };
Ctx.prototype.rect = function (x, y, w, h) {
  this.moveTo(x, y);
  this.lineTo(x + w, y);
  this.lineTo(x + w, y + h);
  this.lineTo(x, y + h);
  this.closePath();
};
Ctx.prototype.arc = function (cx, cy, r, a0, a1) {
  strict('arc', arguments, 5, [2]);
  const steps = Math.max(8, Math.min(64, Math.ceil(r * 1.4)));
  const span = (a1 - a0) || Math.PI * 2;
  const pts = [];
  for (let i = 0; i <= steps; i++) {
    const a = a0 + (span * i) / steps;
    pts.push(apply(this.m, cx + Math.cos(a) * r, cy + Math.sin(a) * r));
  }
  this.path.push(pts);
  this.cur = pts;
};
Ctx.prototype.quadraticCurveTo = function (cx, cy, x, y) { this.lineTo(x, y); };
Ctx.prototype.bezierCurveTo = function (a, b, c, d, x, y) { this.lineTo(x, y); };
Ctx.prototype.ellipse = function (cx, cy, rx, ry, rot, a0, a1) {
  strict('ellipse', arguments, 7, [2, 3]);
  const steps = 28;
  const pts = [];
  for (let i = 0; i <= steps; i++) {
    const a = (Math.PI * 2 * i) / steps;
    pts.push(apply(this.m, cx + Math.cos(a) * rx, cy + Math.sin(a) * ry));
  }
  this.path.push(pts);
  this.cur = pts;
};

function blend(data, W, H, x, y, col, alpha) {
  if (x < 0 || y < 0 || x >= W || y >= H) { return; }
  const i = (y * W + x) * 4;
  const a = alpha * col[3];
  if (a <= 0) { return; }
  if (a >= 1) {
    data[i] = col[0]; data[i + 1] = col[1]; data[i + 2] = col[2]; data[i + 3] = 255;
    return;
  }
  data[i] = col[0] * a + data[i] * (1 - a);
  data[i + 1] = col[1] * a + data[i + 1] * (1 - a);
  data[i + 2] = col[2] * a + data[i + 2] * (1 - a);
  data[i + 3] = Math.max(data[i + 3], Math.round(255 * a));
}

Ctx.prototype.fillPolys = function (polys, col, alpha) {
  const cv = this.canvas;
  const W = cv.width, H = cv.height;
  const data = cv.getData();
  let minY = Infinity, maxY = -Infinity, minX = Infinity, maxX = -Infinity;
  for (const p of polys) {
    for (const pt of p) {
      if (pt[1] < minY) { minY = pt[1]; }
      if (pt[1] > maxY) { maxY = pt[1]; }
      if (pt[0] < minX) { minX = pt[0]; }
      if (pt[0] > maxX) { maxX = pt[0]; }
    }
  }
  if (!isFinite(minY)) { return; }
  const y0 = Math.max(0, Math.floor(minY));
  const y1 = Math.min(H - 1, Math.ceil(maxY));
  const x0 = Math.max(0, Math.floor(minX));
  const x1 = Math.min(W - 1, Math.ceil(maxX));
  if (y1 < y0 || x1 < x0) { return; }
  const acc = new Float64Array(x1 - x0 + 2);
  for (let y = y0; y <= y1; y++) {
    acc.fill(0);
    const sy = y + 0.5;
    for (const p of polys) {
      for (let i = 0; i < p.length; i++) {
        const a = p[i], b = p[(i + 1) % p.length];
        if (a[1] === b[1]) { continue; }
        if ((sy >= a[1] && sy < b[1]) || (sy >= b[1] && sy < a[1])) {
          const t = (sy - a[1]) / (b[1] - a[1]);
          const x = a[0] + (b[0] - a[0]) * t;
          const dir = b[1] > a[1] ? 1 : -1;
          const ix = Math.floor(x - x0);
          if (ix >= 0 && ix < acc.length) { acc[ix] += dir; }
        }
      }
    }
    let wind = 0;
    for (let ix = 0; ix < acc.length; ix++) {
      if (!acc[ix]) { continue; }
      const prev = wind;
      wind += acc[ix];
      if (prev === 0 && wind !== 0) {
        acc[ix] = 1;
      } else if (prev !== 0 && wind === 0) {
        acc[ix] = -1;
      } else {
        acc[ix] = 0;
      }
    }
    let span = -1;
    for (let ix = 0; ix <= acc.length; ix++) {
      const v = ix < acc.length ? acc[ix] : 0;
      if (v === 1) { span = ix; }
      else if (v === -1 && span >= 0) {
        for (let x = x0 + span; x < x0 + ix; x++) {
          blend(data, W, H, x, y, col, alpha);
        }
        span = -1;
      }
    }
  }
};

Ctx.prototype.doFill = function (col, alpha) {
  if (!this.path.length) { return; }
  this.fillPolys(this.path, col, alpha);
};

Ctx.prototype.fill = function () {
  this.doFill(parseColor(this.fillStyle), this.globalAlpha);
};

Ctx.prototype.stroke = function () {
  const col = parseColor(this.strokeStyle);
  const lw = Math.max(0.6, this.lineWidth * Math.sqrt(Math.abs(this.m[0] * this.m[3] - this.m[1] * this.m[2])) || this.lineWidth);
  const hw = lw / 2;
  const quads = [];
  for (const p of this.path) {
    for (let i = 0; i < p.length - 1; i++) {
      const a = p[i], b = p[i + 1];
      const dx = b[0] - a[0], dy = b[1] - a[1];
      const len = Math.hypot(dx, dy) || 1;
      const nx = (-dy / len) * hw, ny = (dx / len) * hw;
      quads.push([
        [a[0] + nx, a[1] + ny], [b[0] + nx, b[1] + ny],
        [b[0] - nx, b[1] - ny], [a[0] - nx, a[1] - ny]
      ]);
    }
  }
  if (quads.length) { this.fillPolys(quads, col, this.globalAlpha); }
};

Ctx.prototype.fillRect = function (x, y, w, h) {
  strict('fillRect', arguments, 4, null);
  const p = [
    apply(this.m, x, y), apply(this.m, x + w, y),
    apply(this.m, x + w, y + h), apply(this.m, x, y + h)
  ];
  const axisAligned = (p[0][1] === p[1][1] && p[1][0] === p[2][0]);
  if (axisAligned) {
    const cv = this.canvas;
    const data = cv.getData();
    if (this.globalCompositeOperation === 'source-in') {
      const col = parseColor(this.fillStyle);
      const x0 = Math.max(0, Math.round(Math.min(p[0][0], p[2][0])));
      const x1 = Math.min(cv.width, Math.round(Math.max(p[0][0], p[2][0])));
      const y0 = Math.max(0, Math.round(Math.min(p[0][1], p[2][1])));
      const y1 = Math.min(cv.height, Math.round(Math.max(p[0][1], p[2][1])));
      for (let yy = y0; yy < y1; yy++) {
        for (let xx = x0; xx < x1; xx++) {
          const i = (yy * cv.width + xx) * 4;
          if (data[i + 3] > 0) {
            data[i] = col[0];
            data[i + 1] = col[1];
            data[i + 2] = col[2];
            data[i + 3] = Math.round(data[i + 3] * this.globalAlpha);
          } else {
            data[i] = data[i + 1] = data[i + 2] = data[i + 3] = 0;
          }
        }
      }
      return;
    }
    const col = parseColor(this.fillStyle);
    const alpha = this.globalAlpha;
    const x0 = Math.max(0, Math.round(Math.min(p[0][0], p[2][0])));
    const x1 = Math.min(cv.width, Math.round(Math.max(p[0][0], p[2][0])));
    const y0 = Math.max(0, Math.round(Math.min(p[0][1], p[2][1])));
    const y1 = Math.min(cv.height, Math.round(Math.max(p[0][1], p[2][1])));
    for (let yy = y0; yy < y1; yy++) {
      for (let xx = x0; xx < x1; xx++) { blend(data, cv.width, cv.height, xx, yy, col, alpha); }
    }
    return;
  }
  this.fillPolys([p], parseColor(this.fillStyle), this.globalAlpha);
};

Ctx.prototype.clearRect = function (x, y, w, h) {
  const cv = this.canvas;
  const data = cv.getData();
  const p0 = apply(this.m, x, y), p1 = apply(this.m, x + w, y + h);
  const x0 = Math.max(0, Math.floor(Math.min(p0[0], p1[0])));
  const x1 = Math.min(cv.width, Math.ceil(Math.max(p0[0], p1[0])));
  const y0 = Math.max(0, Math.floor(Math.min(p0[1], p1[1])));
  const y1 = Math.min(cv.height, Math.ceil(Math.max(p0[1], p1[1])));
  for (let yy = y0; yy < y1; yy++) {
    for (let xx = x0; xx < x1; xx++) {
      const i = (yy * cv.width + xx) * 4;
      data[i] = 0; data[i + 1] = 0; data[i + 2] = 0; data[i + 3] = 0;
    }
  }
};

Ctx.prototype.strokeRect = function (x, y, w, h) {
  this.beginPath();
  this.rect(x, y, w, h);
  this.stroke();
};

Ctx.prototype.drawImage = function (img) {
  if (process.env.AZ_LOOSE_CANVAS !== '1' && arguments.length !== 3 && arguments.length !== 5 && arguments.length !== 9) {
    throw new Error('drawImage called with ' + arguments.length + ' arguments');
  }
  let sx = 0, sy = 0, sw = img.width, sh = img.height, dx = 0, dy = 0, dw = sw, dh = sh;
  if (arguments.length === 3) { dx = arguments[1]; dy = arguments[2]; }
  else if (arguments.length === 5) {
    dx = arguments[1]; dy = arguments[2]; dw = arguments[3]; dh = arguments[4];
  } else if (arguments.length >= 9) {
    sx = arguments[1]; sy = arguments[2]; sw = arguments[3]; sh = arguments[4];
    dx = arguments[5]; dy = arguments[6]; dw = arguments[7]; dh = arguments[8];
  }
  for (const v of [sx, sy, sw, sh, dx, dy, dw, dh]) {
    if (!Number.isFinite(v)) { throw new Error('drawImage with a non-finite argument: ' + [sx, sy, sw, sh, dx, dy, dw, dh].join(',')); }
  }
  const cvs = img && img._canvas ? img._canvas : img;
  const src = cvs && cvs.getData ? cvs.getData() : null;
  if (!src) { return; }
  const dst = this.canvas.getData();
  const W = this.canvas.width, H = this.canvas.height;
  const inv = invert(this.m);
  if (!inv) { return; }
  const c0 = apply(this.m, dx, dy);
  const c1 = apply(this.m, dx + dw, dy);
  const c2 = apply(this.m, dx + dw, dy + dh);
  const c3 = apply(this.m, dx, dy + dh);
  const minX = Math.max(0, Math.floor(Math.min(c0[0], c1[0], c2[0], c3[0])));
  const maxX = Math.min(W, Math.ceil(Math.max(c0[0], c1[0], c2[0], c3[0])));
  const minY = Math.max(0, Math.floor(Math.min(c0[1], c1[1], c2[1], c3[1])));
  const maxY = Math.min(H, Math.ceil(Math.max(c0[1], c1[1], c2[1], c3[1])));
  const alpha = this.globalAlpha;
  const srcW = cvs.width, srcH = cvs.height;
  for (let y = minY; y < maxY; y++) {
    for (let x = minX; x < maxX; x++) {
      const ux = inv[0] * (x + 0.5) + inv[2] * (y + 0.5) + inv[4];
      const uy = inv[1] * (x + 0.5) + inv[3] * (y + 0.5) + inv[5];
      if (ux < dx || uy < dy || ux >= dx + dw || uy >= dy + dh) { continue; }
      const tx = Math.floor(sx + ((ux - dx) / dw) * sw);
      const ty = Math.floor(sy + ((uy - dy) / dh) * sh);
      if (tx < 0 || ty < 0 || tx >= srcW || ty >= srcH) { continue; }
      const si = (ty * srcW + tx) * 4;
      const a = (src[si + 3] / 255) * alpha;
      if (a <= 0) { continue; }
      blend(dst, W, H, x, y, [src[si], src[si + 1], src[si + 2], src[si + 3] / 255], alpha);
    }
  }
};

Ctx.prototype.fillText = function () {};
Ctx.prototype.strokeText = function () {};
Ctx.prototype.measureText = function (s) { return { width: String(s).length * 5 }; };
Ctx.prototype.createLinearGradient = function () { return { addColorStop() {} }; };
Ctx.prototype.createRadialGradient = function () { return { addColorStop() {} }; };
Ctx.prototype.createPattern = function () { return null; };
Ctx.prototype.setLineDash = function () {};
Ctx.prototype.clip = function () {};
Ctx.prototype.createImageData = function (w, h) {
  return { width: w, height: h, data: new Uint8ClampedArray(w * h * 4) };
};
Ctx.prototype.getImageData = function (x, y, w, h) {
  const data = this.canvas.getData();
  const out = new Uint8ClampedArray(w * h * 4);
  for (let yy = 0; yy < h; yy++) {
    for (let xx = 0; xx < w; xx++) {
      const si = ((y + yy) * this.canvas.width + (x + xx)) * 4;
      const di = (yy * w + xx) * 4;
      out[di] = data[si]; out[di + 1] = data[si + 1];
      out[di + 2] = data[si + 2]; out[di + 3] = data[si + 3];
    }
  }
  return { width: w, height: h, data: out };
};
Ctx.prototype.putImageData = function () {};

function createCanvas(w, h) { return new Canvas(w, h); }

module.exports = { createCanvas, Canvas, parseColor };
