import * as THREE from 'three';
let meta, data;
export async function loadClips(base) {
  const [m, d] = await Promise.all([fetch(base + 'anims/clips.json').then(r => r.json()), fetch(base + 'anims/clips.bin').then(r => r.arrayBuffer())]);
  meta = m; data = new Int16Array(d);
}
export const clipInfo = n => meta.clips[n];
export const clipBones = () => meta.bones;
const qa = new THREE.Quaternion(), qb = new THREE.Quaternion();
// Escribe en out = {q: {hueso: Quaternion}, p: Vector3}
export function sampleClip(name, time, out) {
  const c = meta.clips[name], stride = 3 + meta.bones.length * 4, dur = (c.frames - 1) / meta.fps;
  let t = c.loop ? ((time % dur) + dur) % dur : Math.min(Math.max(time, 0), dur);
  const f = t * meta.fps, i0 = Math.min(Math.floor(f), c.frames - 1), i1 = Math.min(i0 + 1, c.frames - 1), a = f - i0;
  const o0 = c.start + i0 * stride, o1 = c.start + i1 * stride;
  out.p.set(data[o0] + (data[o1] - data[o0]) * a, data[o0 + 1] + (data[o1 + 1] - data[o0 + 1]) * a, data[o0 + 2] + (data[o1 + 2] - data[o0 + 2]) * a).divideScalar(8000);
  meta.bones.forEach((b, k) => { const u = o0 + 3 + k * 4, v = o1 + 3 + k * 4;
    qa.set(data[u], data[u + 1], data[u + 2], data[u + 3]).normalize(); qb.set(data[v], data[v + 1], data[v + 2], data[v + 3]).normalize(); out.q[b].copy(qa).slerp(qb, a); });
  return out;
}
export const emptyPose = () => ({ q: Object.fromEntries(meta.bones.map(b => [b, new THREE.Quaternion()])), p: new THREE.Vector3(0, 1, 0) });
export const copyPose = (a, b) => { for (const k in a.q) a.q[k].copy(b.q[k]); a.p.copy(b.p); return a; };
export const mixPose = (a, b, t) => { for (const k in a.q) a.q[k].slerp(b.q[k], t); a.p.lerp(b.p, t); return a; };
