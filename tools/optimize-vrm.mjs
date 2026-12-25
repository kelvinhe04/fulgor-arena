// Aligera un VRM: texturas a WebP, sin normales de morphs, comprimido en gzip.
// Conserva los índices del glTF para no romper la extensión VRM.
import fs from 'fs'; import path from 'path'; import zlib from 'zlib'; import sharp from 'sharp';
const [src, out] = process.argv.slice(2);
export async function optimize(file, dest, max = 1024) {
  const b = fs.readFileSync(file);
  const jl = b.readUInt32LE(12); const j = JSON.parse(b.subarray(20, 20 + jl).toString('utf8'));
  const bin = b.subarray(20 + jl + 8);
  const view = i => { const v = j.bufferViews[i]; return bin.subarray(v.byteOffset || 0, (v.byteOffset || 0) + v.byteLength); };
  const usedA = new Set();
  for (const m of j.meshes) for (const p of m.primitives) {
    if (p.targets) p.targets = p.targets.map(t => ({ POSITION: t.POSITION }));
    if (p.attributes.TANGENT !== undefined) delete p.attributes.TANGENT;
    usedA.add(p.indices); Object.values(p.attributes).forEach(a => usedA.add(a));
    (p.targets || []).forEach(t => usedA.add(t.POSITION));
  }
  (j.skins || []).forEach(s => usedA.add(s.inverseBindMatrices));
  const thumb = j.extensions?.VRM?.meta?.texture;
  const thumbImg = thumb >= 0 ? j.textures[thumb]?.source : -1;
  const imgs = await Promise.all(j.images.map(async (im, i) => {
    if (im.bufferView === undefined) return null;
    const s = sharp(view(im.bufferView)); const md = await s.metadata();
    const m = i === thumbImg ? 8 : max;
    return s.resize({ width: Math.min(m, md.width), height: Math.min(m, md.height), fit: 'inside' }).webp({ quality: 88, alphaQuality: 95, effort: 5 }).toBuffer();
  }));
  const chunks = [], views = []; let off = 0;
  const push = (data, extra = {}) => { const pad = (4 - (off % 4)) % 4; if (pad) { chunks.push(Buffer.alloc(pad)); off += pad; }
    views.push({ buffer: 0, byteOffset: off, byteLength: data.length, ...extra }); chunks.push(data); off += data.length; return views.length - 1; };
  const map = new Map();
  j.accessors.forEach((a, i) => {
    if (!usedA.has(i)) { delete a.bufferView; delete a.byteOffset; a.count = 1; return; }
    if (a.bufferView === undefined) return;
    if (!map.has(a.bufferView)) { const o = j.bufferViews[a.bufferView]; const e = {}; if (o.byteStride) e.byteStride = o.byteStride; if (o.target) e.target = o.target; map.set(a.bufferView, push(view(a.bufferView), e)); }
    a.bufferView = map.get(a.bufferView);
  });
  j.images.forEach((im, i) => { if (imgs[i]) { im.bufferView = push(imgs[i]); im.mimeType = 'image/webp'; } });
  j.bufferViews = views;
  let body = Buffer.concat(chunks); body = Buffer.concat([body, Buffer.alloc((4 - body.length % 4) % 4)]);
  j.buffers = [{ byteLength: body.length }];
  let js = Buffer.from(JSON.stringify(j)); js = Buffer.concat([js, Buffer.alloc((4 - js.length % 4) % 4, 0x20)]);
  const h = Buffer.alloc(20); h.write('glTF', 0); h.writeUInt32LE(2, 4); h.writeUInt32LE(28 + js.length + body.length, 8); h.writeUInt32LE(js.length, 12); h.writeUInt32LE(0x4e4f534a, 16);
  const h2 = Buffer.alloc(8); h2.writeUInt32LE(body.length, 0); h2.writeUInt32LE(0x004e4942, 4);
  const gz = zlib.gzipSync(Buffer.concat([h, js, h2, body]), { level: 9 });
  fs.writeFileSync(dest, gz); return [b.length, gz.length];
}
const list = JSON.parse(fs.readFileSync(new URL('./models.json', import.meta.url)));
fs.mkdirSync(out, { recursive: true });
await Promise.all(Object.entries(list).map(async ([id, rel]) => { const r = await optimize(path.join(src, rel), path.join(out, id + '.bin')); console.log(id, (r[0] / 1e6).toFixed(1) + 'MB ->', (r[1] / 1e6).toFixed(2) + 'MB'); }));
