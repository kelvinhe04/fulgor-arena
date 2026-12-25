import * as THREE from 'three'; import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'; import { VRMLoaderPlugin, VRMUtils } from '@pixiv/three-vrm';
import { sampleClip, emptyPose, copyPose, mixPose, clipInfo } from './clips.js'; import { getPose } from './poses.js'; import { paintCloth, paintHue, paintGray } from './paint.js'; import { rockSkin } from './rock.js';
const loader = new GLTFLoader(); loader.register(p => new VRMLoaderPlugin(p)); const bytes = {};
export const prefetch = (base, id) => bytes[id] ??= fetch(`${base}models/${id}.bin`).then(r => { if (!r.ok) throw new Error('No se pudo cargar el modelo ' + id); return new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer(); }).catch(e => { delete bytes[id]; throw e; });
const parse = async (base, id) => { const g = await loader.parseAsync((await prefetch(base, id)).slice(0), ''); return g.userData.vrm; };
const C = h => new THREE.Color(h), tmpQ = new THREE.Quaternion(), tmpV = new THREE.Vector3(), damp = (a, b, k, dt) => a + (b - a) * (1 - Math.exp(-k * dt));
const HULL_V = `#include <common>
#include <skinning_pars_vertex>
uniform float uT,uAmp,uUp; varying float vF; varying float vN;
float h3(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
void main(){
#include <beginnormal_vertex>
#include <skinbase_vertex>
#include <skinnormal_vertex>
#include <begin_vertex>
#include <skinning_vertex>
vec4 w=modelMatrix*vec4(transformed,1.);vec3 n=normalize(mat3(modelMatrix)*objectNormal);
float a=n3(vec3(w.x*7.,w.y*5.-uT*7.,w.z*7.));w.xyz+=n*uAmp*(.45+a);w.y+=uUp*a*a*smoothstep(-.3,.9,n.y+.35);
vN=a;vF=abs(dot(n,normalize(cameraPosition-w.xyz)));gl_Position=projectionMatrix*viewMatrix*w;}`;
const HULL_F = `uniform vec3 uC;uniform float uA;varying float vF;varying float vN;void main(){gl_FragColor=vec4(uC*(1.1+vN),uA*(.35+.65*vF));}`;
const SHADOW_V = `#include <common>
#include <skinning_pars_vertex>
uniform vec3 uL;void main(){
#include <begin_vertex>
#include <skinbase_vertex>
#include <skinning_vertex>
vec4 w=modelMatrix*vec4(transformed,1.);w.xyz-=uL*(max(w.y,0.)/uL.y);w.y=.012;gl_Position=projectionMatrix*viewMatrix*w;}`;
const LIGHT = new THREE.Vector3(-.55, 1.25, .75).normalize();
export class Fighter {
  static async create(def, base) {
    const [vrm, donor] = await Promise.all([parse(base, def.body), def.hair !== def.body ? parse(base, def.hair) : null]); return new Fighter(def, vrm, donor);
  }
  constructor(def, vrm, donor) {
    this.def = def; this.vrm = vrm; this.root = new THREE.Group(); this.inner = new THREE.Group(); this.root.add(this.inner); VRMUtils.rotateVRM0(vrm); this.inner.add(vrm.scene);
    this.flip = vrm.meta.metaVersion === '0' ? -1 : 1; this.springs = [vrm.springBoneManager].filter(Boolean); this.hairMats = []; this.eyeMats = []; this.allMats = []; this.skinMats = []; this.bodyMeshes = [];
    if (donor) this.graftHair(donor);
    this.paint(); this.makeShells();
    this.height = 0; this.time = Math.random() * 9; this.cur = emptyPose(); this.from = emptyPose(); this.over = emptyPose(); this.overW = 0; this.overT = 0; this.shake = 0; this.fadeT = 1; this.fadeD = .2; this.speed = 1; this.clip = 'Idle'; this.clipT = 0;
    this.hipH = vrm.humanoid.normalizedRestPose.hips.position[1]; this.form = 0; this.look = this.formColors(0); this.target = this.look; this.fill = 0; this.fillC = C('#fff'); this.power = 0; this.powerTo = 0; this.lift = 0; this.liftTo = 0; this.buildS = def.build || 1; this.scaleTo = 1; this.scaleN = 1; this.blink = 2; this.expr = {}; this.exprTo = {}; this.hp = 100; this.wind = new THREE.Vector3();
    vrm.scene.traverse(o => { o.frustumCulled = false; }); this.applyLook(1);
  }
  graftHair(d) {
    this.vrm.scene.traverse(o => { if (o.isMesh && this.matName(o).includes('HAIR')) o.visible = false; });
    const head = this.vrm.humanoid.getRawBoneNode('head'), dh = d.humanoid.getRawBoneNode('head'), keep = [];
    d.scene.traverse(o => { if (o.isMesh && this.matName(o).includes('HAIR')) keep.push(o); });
    const g = new THREE.Group(); g.name = 'peinado'; this.vrm.scene.add(g); keep.forEach(o => { g.add(o); o.position.set(0, 0, 0); o.quaternion.identity(); o.scale.set(1, 1, 1); });
    const fx = this.def.hairFix || {}; dh.position.set(0, fx.y || 0, fx.z || 0); dh.quaternion.identity(); dh.scale.setScalar(fx.s || 1); head.add(dh);
    // Los huesos del donante que no cuelgan de la cabeza se redirigen a ella para que el pelo no se estire
    const under = new Set(); dh.traverse(o => under.add(o)); const done = new Set();
    keep.forEach(o => { const s = o.skeleton; if (done.has(s)) return; done.add(s); const h = s.bones.indexOf(dh); if (h < 0) return; s.bones.forEach((b, i) => { if (!under.has(b)) { s.bones[i] = dh; s.boneInverses[i].copy(s.boneInverses[h]); } }); });
    if (d.springBoneManager) { d.springBoneManager.joints.forEach(j => { j.colliderGroups = []; }); this.springs.push(d.springBoneManager); this.donor = d; }
  }
  matName(o) { return (Array.isArray(o.material) ? o.material[0] : o.material)?.name || ''; }
  paint() {
    const { def } = this, swap = (mats, fn) => { const src = mats[0].map; if (!src) return; const t = fn(src); mats.forEach(m => { m.map = t; if (m.shadeMultiplyTexture !== undefined) m.shadeMultiplyTexture = t; }); };
    const seen = new Set(), memo = new Map(), once = (tex, key, fn) => { const k = tex.uuid + key; if (!memo.has(k)) memo.set(k, fn(tex)); return memo.get(k); };
    this.vrm.scene.traverse(o => {
      if (!o.isMesh) return; const all = Array.isArray(o.material) ? o.material : [o.material], n = all[0].name, mats = all.filter(m => !seen.has(m)); mats.forEach(m => seen.add(m)); this.allMats.push(...mats);
      const small = /Eye|Mouth|Brow/.test(n); if (def.hide?.some(h => n.includes(h))) { o.visible = false; return; } if (!small && o.visible) this.bodyMeshes.push(o); if (!mats.length) return;
      mats.forEach(m => { if ('shadingToonyFactor' in m) { m.shadingToonyFactor = .92; m.shadingShiftFactor = /Face_00_SKIN/.test(n) ? .12 : -.08; m.giEqualizationFactor = .9; m.parametricRimColorFactor?.set(0, 0, 0); if (m.matcapFactor) m.matcapFactor.set(0, 0, 0); } if (m.isOutline && !small) { m.outlineWidthFactor = .0022; } });
      if (/HAIR/.test(n)) { swap(mats, t => once(t, 'h', x => paintGray(x, .55))); this.hairMats.push(...mats); }
      else if (/EyeIris/.test(n)) { swap(mats, t => once(t, 'i', x => paintGray(x, .12))); this.eyeMats.push(...mats); }
      else if (/SKIN/.test(n)) { this.skinMats.push(...mats); if (def.skin) mats.forEach(m => { m.color?.multiply(C(def.skin)); m.shadeColorFactor?.multiply(C(def.skin)).multiplyScalar(.95); }); }
      else if (/CLOTH/.test(n)) { const part = n.match(/_\d\d_\d\d_([A-Za-z]+)/)?.[1]; const c = def.cloth?.[part] || def.cloth?.Tops; if (def.hue && def.hue.hue) swap(mats, t => once(t, 'u', x => paintHue(x, def.hue))); else if (c) swap(mats, t => once(t, part, x => paintCloth(x, { dark: c[0], light: c[1], accent: c[2] }))); }
    });
  }
  makeShells() {
    const mk = (amp, up, a) => new THREE.ShaderMaterial({ vertexShader: HULL_V, fragmentShader: HULL_F, uniforms: { uT: { value: 0 }, uAmp: { value: amp }, uUp: { value: up }, uA: { value: 0 }, uC: { value: C('#fff') } }, side: THREE.BackSide, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending });
    this.hull = [mk(.016, .05, 1), mk(.05, .22, .5)]; this.hullBase = [.5, .2];
    this.shadowMat = new THREE.ShaderMaterial({ vertexShader: SHADOW_V, fragmentShader: 'uniform float uA;void main(){gl_FragColor=vec4(.05,.03,.16,uA);}', uniforms: { uL: { value: LIGHT }, uA: { value: .42 } }, transparent: true, depthWrite: false, stencilWrite: true, stencilRef: 1, stencilFunc: THREE.NotEqualStencilFunc, stencilZPass: THREE.ReplaceStencilOp, polygonOffset: true, polygonOffsetFactor: -2 });
    this.shells = []; const add = (m, mat, order) => { const s = new THREE.SkinnedMesh(m.geometry, mat); s.bind(m.skeleton, m.bindMatrix); s.frustumCulled = false; s.renderOrder = order; m.parent.add(s); s.position.copy(m.position); s.quaternion.copy(m.quaternion); s.scale.copy(m.scale); return s; };
    for (const m of [...this.bodyMeshes]) { this.hull.forEach((h, i) => this.shells.push(add(m, h, 6 + i))); add(m, this.shadowMat, 1); }
    // Piel de piedra: solo para quien la tiene en su ficha
    if (this.def.rock) { this.rock = rockSkin(LIGHT); this.reach = this.stone = 0; this.rocks = this.bodyMeshes.filter(m => /SKIN/.test(this.matName(m))).map(m => { const s = add(m, this.rock, 2); s.morphTargetInfluences = m.morphTargetInfluences; return s; }); }
  }
  formColors(i) { const f = this.def.forms[i]; return { hair: C(f.hair), eye: C(f.eye), core: C(f.aura[0]), mid: C(f.aura[1]), edge: C(f.aura[2]) }; }
  setForm(i, instant) { this.form = i; const f = this.def.forms[i]; this.target = this.formColors(i); this.liftTo = f.lift || 0; this.scaleTo = f.scale || 1; this.reachTo = f.reach || 0; this.stoneTo = f.stone || 0; if (instant) { this.reach = this.reachTo; this.stone = this.stoneTo; } this.powerTo = this.def.fusion ? .55 + i * .22 : [0, .45, .75, 1][i]; if (instant) { this.look = this.formColors(i); this.power = this.powerTo; this.lift = this.liftTo; this.scaleN = this.scaleTo; } }
  get aura() { return this.look; }
  applyLook() {
    const L = this.look, p = this.power, hs = C('#ffffff');
    for (const m of this.hairMats) { m.color?.copy(L.hair).multiplyScalar(1.12); if (m.shadeColorFactor) m.shadeColorFactor.copy(L.hair).multiplyScalar(.5).lerp(L.edge, .16); if (m.outlineColorFactor) m.outlineColorFactor.copy(L.hair).multiplyScalar(.22); }
    for (const m of this.eyeMats) { m.color?.copy(L.eye).multiplyScalar(1.6); m.shadeColorFactor?.copy(L.eye).multiplyScalar(1.3); }
    for (const m of this.allMats) { if (!m.emissive) continue; const hair = this.hairMats.includes(m), eye = this.eyeMats.includes(m); m.emissive.copy(hair ? L.hair : eye ? L.eye : L.mid).multiplyScalar(hair ? p * (this.rock ? .1 : .2) : eye ? p * .3 : 0).lerp(this.fillC, this.fill); m.emissiveIntensity = 1 + this.fill * 1.6;
      if (m.parametricRimColorFactor && !eye) { m.parametricRimColorFactor.copy(L.mid).multiplyScalar(.2 + p * .55); m.parametricRimFresnelPowerFactor = 3.4; m.parametricRimLiftFactor = .02; m.rimLightingMixFactor = .1; } }
    this.hull.forEach((h, i) => { h.uniforms.uA.value = this.hullBase[i] * (p * (this.rock ? .5 : .85) + this.fill * .6); h.uniforms.uC.value.copy(i ? L.edge : L.mid).lerp(hs, i ? .1 : .3); });
    this.shells.forEach(s => { s.visible = p + this.fill > .02; });
    if (this.rock) { const u = this.rock.uniforms; u.uReach.value = this.reach; u.uStone.value = this.stone; u.uGlow.value = .35 + p * .65; u.uFill.value = this.fill; u.uC.value.copy(L.core); u.uE.value.copy(L.mid); this.rocks.forEach(s => { s.visible = this.reach + this.stone > .02; }); }
  }
  play(clip, { fade = .16, speed = 1, from = 0 } = {}) { copyPose(this.from, this.cur); this.fadeT = 0; this.fadeD = fade; this.clip = clip; this.clipT = from; this.speed = speed; this.overT = 0; if (this.overW > .5) this.overW = 0; this.baseOnly = false; const i = clipInfo(clip); return (i.frames - 1) / 30 / speed; }
  pose(name, k = 14) { if (!name) { this.overT = 0; return; } const p = getPose(name); if (this.overW > .05) { copyPose(this.from, this.cur); this.fadeT = 0; this.fadeD = 1.6 / k; this.overW = 1; } copyPose(this.over, p); this.over.shake = p.shake; this.over.air = p.air; this.over.curl = p.curl; this.overT = 1; this.overK = k; }
  idle(fade = .3) { this.pose(null); this.play(this.idleClip || 'Idle', { fade }); }
  face(expr) { this.exprTo = expr || {}; }
  bone(n, out = new THREE.Vector3()) { return this.vrm.humanoid.getRawBoneNode(n).getWorldPosition(out); }
  center(out = new THREE.Vector3()) { return this.bone('spine', out); }
  hand(out = new THREE.Vector3()) { return this.bone('leftMiddleProximal', out); }
  lookToward(v) { this.root.rotation.y = Math.atan2(v.x - this.root.position.x, v.z - this.root.position.z); }
  update(dt, real = dt) {
    this.time += dt; this.clipT += dt * this.speed; const cur = this.cur; sampleClip(this.clip, this.clipT, cur);
    this.overW = this.overT > this.overW ? Math.min(this.overT, this.overW + dt * (this.overK || 14) * .6) : damp(this.overW, this.overT, 9, dt); if (this.overW < .004) this.overW = 0;
    if (this.overW) mixPose(cur, this.over, this.overW * this.overW * (3 - 2 * this.overW));
    if (this.fadeT < 1) { this.fadeT = Math.min(1, this.fadeT + dt / this.fadeD); const e = this.fadeT * this.fadeT * (3 - 2 * this.fadeT); mixPose(this.from, cur, 0); const keep = this._k ??= emptyPose(); copyPose(keep, this.from); mixPose(keep, cur, e); copyPose(cur, keep); }
    const H = this.vrm.humanoid, F = this.flip, sh = (this.over.shake || 0) * this.overW * .011;
    for (const b in cur.q) { const n = H.getNormalizedBoneNode(b); if (!n) continue; const q = cur.q[b]; n.quaternion.set(q.x * F, q.y, q.z * F, q.w); }
    const cl = this.curl = damp(this.curl ?? .8, this.overW > .5 ? this.over.curl ?? .8 : .8, 14, dt); for (const [sd, k] of [['left', 1], ['right', -1]]) { const a = H.getNormalizedBoneNode(sd + 'ThumbMetacarpal'), b = H.getNormalizedBoneNode(sd + 'ThumbProximal'), c = H.getNormalizedBoneNode(sd + 'ThumbDistal'); a?.rotation.set(.35 * cl * F, .5 * cl * k, -.35 * cl * k * F); b?.rotation.set(0, .75 * cl * k, 0); c?.rotation.set(0, .8 * cl * k, 0); }
    const br = Math.sin(this.time * 2.1) * .012; const ch = H.getNormalizedBoneNode('chest'); if (ch && this.overW) ch.quaternion.multiply(tmpQ.setFromAxisAngle(tmpV.set(1, 0, 0), br * 2 * F));
    const hip = H.getNormalizedBoneNode('hips'); hip.position.set((cur.p.x + (Math.random() - .5) * sh) * F * this.hipH, (cur.p.y + (Math.random() - .5) * sh) * this.hipH, cur.p.z * F * this.hipH);
    // expresiones y parpadeo
    const em = this.vrm.expressionManager; if (em) { for (const k of ['angry', 'happy', 'surprised', 'sad', 'aa', 'oh', 'relaxed']) { this.expr[k] = damp(this.expr[k] || 0, this.exprTo[k] || 0, 12, dt); em.setValue(k, this.expr[k]); } this.blink -= dt; const b = this.blink < .14 ? 1 - Math.abs(this.blink - .07) / .07 : 0; if (this.blink < 0) this.blink = 1.5 + Math.random() * 4; em.setValue('blink', (this.exprTo.angry || this.exprTo.aa) ? 0 : b); }
    // colores, escala y pelo
    const k = 1 - Math.exp(-(this.colorK || 5) * dt); for (const c in this.look) this.look[c].lerp(this.target[c], k); this.power = damp(this.power, this.powerTo, 5, dt); this.lift = damp(this.lift, this.liftTo, 4, dt); this.scaleN = damp(this.scaleN, this.scaleTo, 4, dt); if (this.rock) { this.rock.uniforms.uT.value = this.time; this.reach = damp(this.reach, this.reachTo, 3.2, dt); this.stone = damp(this.stone, this.stoneTo, 2.6, dt); }
    const s = this.scaleN, w = 1 + (this.buildS - 1); this.inner.scale.set(s * w, s * (1 + (w - 1) * .35), s * w); this.applyLook(); this.hull.forEach(h => { h.uniforms.uT.value = this.time; }); this.shadowMat.uniforms.uA.value = .42 * Math.max(0, 1 - Math.max(0, this.root.position.y) * .16) * (this.root.visible ? 1 : 0);
    this.ground(dt); this.hairPhysics(); const step = Math.min(dt, .033); this.vrm.update(step); if (this.donor) { this.donor.humanoid.autoUpdateHumanBones = false; this.springs[1]?.update(step); }
  }
  // Apoya en el suelo el pie más bajo cuando la pose no es aérea
  ground(dt) {
    const H = this.vrm.humanoid; this.footRest ??= H.normalizedRestPose.leftToes ? this.restToe() : .02; let want = 0;
    if (this.overW > .05 && !this.over.air) { this.inner.updateMatrixWorld(true); let m = 9; for (const b of ['leftToes', 'rightToes', 'leftFoot', 'rightFoot']) { const n = H.getNormalizedBoneNode(b); if (!n) continue; n.getWorldPosition(tmpV); m = Math.min(m, tmpV.y - (b.endsWith('Foot') ? this.footRest.f : this.footRest.t) * this.inner.scale.y); } want = -(m - this.root.position.y - this.inner.position.y) * this.overW; }
    this.inner.position.y = damp(this.inner.position.y, want, 22, dt);
  }
  restToe() { const H = this.vrm.humanoid, y = b => { let s = 0, n = b; const P = H.normalizedRestPose; const chain = { leftToes: ['leftToes', 'leftFoot', 'leftLowerLeg', 'leftUpperLeg', 'hips'], leftFoot: ['leftFoot', 'leftLowerLeg', 'leftUpperLeg', 'hips'] }[n]; for (const c of chain) s += P[c].position[1]; return s; }; return { t: y('leftToes'), f: y('leftFoot') }; }
  hairPhysics() {
    const L = this.lift, t = this.time; for (const sm of this.springs) for (const j of sm.joints) { const st = j.settings, o = j.__o ??= { g: st.gravityPower, d: st.gravityDir.clone(), s: st.stiffness, r: st.dragForce, hair: /hair/i.test(j.bone.name) }; if (!o.hair) continue;
      if (L < .02 && this.wind.lengthSq() < .001) { st.gravityPower = o.g; st.gravityDir.copy(o.d); st.stiffness = o.s; continue; }
      const a = Math.sin(t * 7 + j.bone.id * .7) * .22, b = Math.cos(t * 5.3 + j.bone.id) * .18; if (this.rock) { const y = this.root.rotation.y; st.gravityDir.set(a - Math.sin(y) * 1.15 + this.wind.x, .5 + this.wind.y, b - Math.cos(y) * 1.15 + this.wind.z).normalize(); } else st.gravityDir.set(a + this.wind.x, 1, b + this.wind.z).normalize(); st.gravityPower = o.g * (1 - Math.min(1, L)) + L * (.75 + .3 * Math.sin(t * 9 + j.bone.id)); st.stiffness = o.s * (1 - .35 * Math.min(1, L)); st.dragForce = .42; }
  }
  // Copia congelada de la silueta para estelas de velocidad
  ghost(color, life = .35) {
    const g = new THREE.Group(), mat = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: .5, depthWrite: false, blending: THREE.AdditiveBlending }); const sk = new Map();
    for (const m of this.bodyMeshes) { let s = sk.get(m.skeleton); if (!s) { s = m.skeleton.clone(); s.update(); s.computeBoneTexture(); s.update = () => { }; sk.set(m.skeleton, s); } const c = new THREE.SkinnedMesh(m.geometry, mat); c.bindMode = 'detached'; c.bind(s, m.bindMatrix); c.matrixAutoUpdate = false; c.matrix.copy(m.matrixWorld); c.bindMatrixInverse.copy(m.matrixWorld).invert(); c.frustumCulled = false; g.add(c); }
    let t = 0; return { obj: g, update(dt) { t += dt; mat.opacity = .5 * (1 - t / life); return t < life; }, dispose() { mat.dispose(); sk.forEach(s => s.boneTexture?.dispose()); } };
  }
  dispose() { this.root.removeFromParent(); VRMUtils.deepDispose(this.root); }
}
export { LIGHT };
