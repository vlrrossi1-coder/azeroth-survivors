'use strict';

const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { createCanvas } = require('./canvas');
const { writePNG } = require('./png');

const src = fs.readFileSync(path.join(__dirname, '..', 'game.js'), 'utf8');

function grab(name) {
  const i = src.indexOf('var ' + name + ' = ');
  if (i < 0) { throw new Error('missing ' + name); }
  let j = src.indexOf('{', i);
  let depth = 0, k = j;
  for (; k < src.length; k++) {
    if (src[k] === '{') { depth++; }
    else if (src[k] === '}') { depth--; if (!depth) { break; } }
  }
  const body = src.slice(j, k + 1);
  return vm.runInNewContext('(' + body + ')');
}

const which = process.argv[2] || 'npcs';
const out = process.argv[3] || '/tmp/sheet.png';
const zoom = Number(process.argv[4] || 6);

const defs = grab(which);
const keys = Object.keys(defs);
let maxW = 0, maxH = 0;
for (const k of keys) {
  const d = defs[k];
  const w = d.w || (d.rows[0] || '').length;
  const h = d.h || d.rows.length;
  maxW = Math.max(maxW, w);
  maxH = Math.max(maxH, h);
}
const pad = 6;
const cols = Math.min(keys.length, 3);
const rowsN = Math.ceil(keys.length / cols);
const cw = (maxW + pad * 2) * zoom;
const ch = (maxH + pad * 2) * zoom;
const sheet = createCanvas(cw * cols, ch * rowsN);
const g = sheet.getContext('2d');
g.fillStyle = '#101422';
g.fillRect(0, 0, sheet.width, sheet.height);

keys.forEach((key, idx) => {
  const d = defs[key];
  const cx = (idx % cols) * cw;
  const cy = Math.floor(idx / cols) * ch;
  const w = d.w || (d.rows[0] || '').length;
  const h = d.h || d.rows.length;
  g.fillStyle = '#1b2233';
  g.fillRect(cx + pad * zoom - 2, cy + pad * zoom - 2, w * zoom + 4, h * zoom + 4);
  for (let y = 0; y < h; y++) {
    const row = d.rows[y] || '';
    for (let x = 0; x < w; x++) {
      const col = d.pal[row.charAt(x)];
      if (!col) { continue; }
      g.fillStyle = col;
      g.fillRect(cx + (x + pad) * zoom, cy + (y + pad) * zoom, zoom, zoom);
    }
  }
  for (let y = 0; y < h; y++) {
    const row = d.rows[y] || '';
    if (row.length !== w) {
      g.fillStyle = '#ff2a55';
      g.fillRect(cx + pad * zoom, cy + (y + pad) * zoom, 4, zoom);
    }
  }
});

writePNG(out, sheet.width, sheet.height, sheet.getData(), 1);
console.log('wrote', out, sheet.width + 'x' + sheet.height, 'keys:', keys.join(', '));
