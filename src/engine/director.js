import * as THREE from 'three';
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
// Reloj del combate: esperas y transiciones que respetan la cámara lenta y las pausas de impacto.
export class Clock {
  constructor() { this.items = []; this.scale = 1; this.to = 1; this.hold = 0; }
  wait(t) { return new Promise(r => this.items.push({ t, r })); }
  tween(d, fn) { let e = 0; return new Promise(r => this.items.push({ fn: dt => { e += dt; const k = Math.min(1, e / d); fn(k); return k >= 1; }, r })); }
  stop(s = .07) { this.hold = Math.max(this.hold, s); }
  slow(v, k = 10) { this.to = v; this.k = k; }
  step(real) { let s = 1; if (this.hold > 0) { this.hold -= real; s = .03; } this.scale += (this.to - this.scale) * (1 - Math.exp(-(this.k || 10) * real)); const dt = real * this.scale * s; const now = this.items; this.items = []; for (const i of now) { let end; if (i.fn) end = i.fn(dt); else end = (i.t -= dt) <= 0; if (end) i.r(); else this.items.push(i); } return dt; }
}
export class Director {
  constructor(camera) { this.c = camera; this.pos = V(0, 1.4, 6); this.look = V(0, 1, 0); this.fov = 32; this.roll = 0; this.k = 8; this.t = 0; this.shake = 0; this.calm = false; this.user = { yaw: 0, pitch: 0, zoom: 1, vy: 0 }; this.focus = V(); this.fn = null; this.st = 0; this.offX = 0; this.offY = 0; this.off = [0, 0]; }
  shot(fn, { cut = true, k = 8 } = {}) { this.fn = fn; this.k = k; this.st = 0; if (cut) { this.apply(1); this.snap = true; } }
  apply(a) { const s = this.fn(this.st); this.pos.lerp(s[0], a); this.look.lerp(s[1], a); this.fov += ((s[2] || 34) - this.fov) * a; this.roll += ((s[3] || 0) - this.roll) * a; this.offT = s[4] || [0, 0]; if (a === 1) this.off = [...this.offT]; }
  update(real, w, h) { this.t += real; this.st += real; if (this.fn) this.apply(1 - Math.exp(-this.k * real)); this.shake *= Math.exp(-5.5 * real); const s = this.calm ? this.shake * .2 : this.shake, t = this.t * 38; const n = o => Math.sin(t + o) * .6 + Math.sin(t * 1.73 + o * 3.1) * .4;
    this.c.position.copy(this.pos).add(V(n(1), n(2), n(3)).multiplyScalar(Math.min(.5, s) * .55)); this.c.up.set(0, 1, 0); this.c.lookAt(this.look.x + n(4) * s * .2, this.look.y + n(5) * s * .2, this.look.z); this.c.rotateZ(this.roll + n(6) * Math.min(.5, s) * .06); const asp = w / h; const ref = 1.55; const f = this.fov * Math.PI / 180; this.c.fov = 2 * Math.atan(Math.tan(f / 2) * Math.max(1, Math.pow(ref / asp, .72))) * 180 / Math.PI; this.c.aspect = asp; this.off.forEach((v, i) => { this.off[i] += (this.offT?.[i] - v || 0) * (1 - Math.exp(-6 * real)); }); this.c.setViewOffset(w, h, this.off[0] * w, this.off[1] * h, w, h); this.c.updateMatrixWorld(); }
}
