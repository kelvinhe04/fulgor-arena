import * as THREE from 'three';
// Repinta texturas conservando sus sombras, costuras y varios tonos.
const rgb = h => { const n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const ss = (a, b, x) => { x = Math.min(1, Math.max(0, (x - a) / (b - a))); return x * x * (3 - 2 * x); };
function edit(tex, fn) {
  const im = tex.image, c = document.createElement('canvas'); c.width = im.width; c.height = im.height;
  const g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(im, 0, 0); const d = g.getImageData(0, 0, c.width, c.height); fn(d.data); g.putImageData(d, 0, 0);
  const t = new THREE.CanvasTexture(c); t.flipY = tex.flipY; t.colorSpace = tex.colorSpace; t.wrapS = tex.wrapS; t.wrapT = tex.wrapT; t.anisotropy = 4; return t;
}
// Ropa: zonas oscuras -> dark, claras -> light, partes saturadas -> accent
export const paintCloth = (tex, { dark, light, accent }) => { const A = rgb(dark), B = rgb(light), C = rgb(accent);
  return edit(tex, p => { for (let i = 0; i < p.length; i += 4) { const r = p[i], g = p[i + 1], b = p[i + 2], mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (r * .3 + g * .59 + b * .11) / 255, s = mx ? (mx - mn) / mx : 0;
    const k = ss(.36, .62, l), q = ss(.5, .7, s) * ss(.35, .55, mx / 255), da = .5 + l * 3.1, li = .12 + l * .92, ac = .25 + (mx / 255) * .8;
    for (let j = 0; j < 3; j++) { const v = A[j] * Math.min(da, 1.75) * (1 - k) + B[j] * li * k; p[i + j] = v * (1 - q) + C[j] * ac * q; } } }); };
// Gira el tono de un traje que ya tiene varios colores
export const paintHue = (tex, { hue, sat = 1, val = 1 }) => edit(tex, p => { const c = new THREE.Color(), h = {}; const memo = new Map();
  for (let i = 0; i < p.length; i += 4) { const key = (p[i] >> 2 << 12) | (p[i + 1] >> 2 << 6) | p[i + 2] >> 2; let o = memo.get(key);
    if (!o) { c.setRGB(p[i] / 255, p[i + 1] / 255, p[i + 2] / 255).getHSL(h); c.setHSL((h.h + hue + 1) % 1, Math.min(1, h.s * sat), Math.min(1, h.l * val)); o = [c.r * 255, c.g * 255, c.b * 255]; memo.set(key, o); } p[i] = o[0]; p[i + 1] = o[1]; p[i + 2] = o[2]; } });
// Deja el pelo o el iris en grises claros para teñirlo en vivo con el color del material
export const paintGray = (tex, floor = .5) => edit(tex, p => { const hist = new Uint32Array(256); let n = 0;
  for (let i = 0; i < p.length; i += 16) if (p[i + 3] > 40) { hist[(p[i] * .3 + p[i + 1] * .59 + p[i + 2] * .11) | 0]++; n++; }
  const at = f => { let a = 0; for (let k = 0; k < 256; k++) { a += hist[k]; if (a >= n * f) return k; } return 255; }; const lo = at(.03), hi = Math.max(at(.97), lo + 12);
  for (let i = 0; i < p.length; i += 4) { const l = (p[i] * .3 + p[i + 1] * .59 + p[i + 2] * .11 - lo) / (hi - lo); const v = 255 * (floor + (1 - floor) * Math.min(1, Math.max(0, l))); p[i] = p[i + 1] = p[i + 2] = v; } });
