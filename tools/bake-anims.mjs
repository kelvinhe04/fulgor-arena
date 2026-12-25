// Convierte las animaciones CC0 de Quaternius a rotaciones normalizadas de humanoide VRM.
import fs from 'fs'; import path from 'path'; import * as THREE from 'three'; import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
globalThis.self = globalThis; globalThis.ProgressEvent ??= class {};
const [src] = process.argv.slice(2); const FPS = 30;
const fingers = (f, a, b, c, s) => ({ [`${s}${f}Proximal`]: a, [`${s}${f}Intermediate`]: b, [`${s}${f}Distal`]: c });
const map1 = () => { const m = { hips: 'DEF-hips', spine: 'DEF-spine001', chest: 'DEF-spine002', upperChest: 'DEF-spine003', neck: 'DEF-neck', head: 'DEF-head' };
  for (const [s, S] of [['left', 'L'], ['right', 'R']]) { Object.assign(m, { [s + 'Shoulder']: 'DEF-shoulder' + S, [s + 'UpperArm']: 'DEF-upper_arm' + S, [s + 'LowerArm']: 'DEF-forearm' + S, [s + 'Hand']: 'DEF-hand' + S, [s + 'UpperLeg']: 'DEF-thigh' + S, [s + 'LowerLeg']: 'DEF-shin' + S, [s + 'Foot']: 'DEF-foot' + S, [s + 'Toes']: 'DEF-toe' + S });
    for (const [v, q] of [['Index', 'f_index'], ['Middle', 'f_middle'], ['Ring', 'f_ring'], ['Little', 'f_pinky']]) Object.assign(m, fingers(v, `DEF-${q}01${S}`, `DEF-${q}02${S}`, `DEF-${q}03${S}`, s)); } return m; };
const map2 = () => { const m = { hips: 'pelvis', spine: 'spine_01', chest: 'spine_02', upperChest: 'spine_03', neck: 'neck_01', head: 'Head' };
  for (const [s, S] of [['left', '_l'], ['right', '_r']]) { Object.assign(m, { [s + 'Shoulder']: 'clavicle' + S, [s + 'UpperArm']: 'upperarm' + S, [s + 'LowerArm']: 'lowerarm' + S, [s + 'Hand']: 'hand' + S, [s + 'UpperLeg']: 'thigh' + S, [s + 'LowerLeg']: 'calf' + S, [s + 'Foot']: 'foot' + S, [s + 'Toes']: 'ball' + S });
    for (const [v, q] of [['Index', 'index'], ['Middle', 'middle'], ['Ring', 'ring'], ['Little', 'pinky']]) Object.assign(m, fingers(v, `${q}_01${S}`, `${q}_02${S}`, `${q}_03${S}`, s)); } return m; };
const parentOf = { spine: 'hips', chest: 'spine', upperChest: 'chest', neck: 'upperChest', head: 'neck' };
for (const s of ['left', 'right']) { Object.assign(parentOf, { [s + 'Shoulder']: 'upperChest', [s + 'UpperArm']: s + 'Shoulder', [s + 'LowerArm']: s + 'UpperArm', [s + 'Hand']: s + 'LowerArm', [s + 'UpperLeg']: 'hips', [s + 'LowerLeg']: s + 'UpperLeg', [s + 'Foot']: s + 'LowerLeg', [s + 'Toes']: s + 'Foot' });
  for (const f of ['Index', 'Middle', 'Ring', 'Little']) Object.assign(parentOf, { [s + f + 'Proximal']: s + 'Hand', [s + f + 'Intermediate']: s + f + 'Proximal', [s + f + 'Distal']: s + f + 'Intermediate' }); }
const bones = ['hips', ...Object.keys(parentOf)];
const want = {
  a: ['Idle_Loop', 'Punch_Jab', 'Punch_Cross', 'Hit_Chest', 'Hit_Head', 'Spell_Simple_Enter', 'Spell_Simple_Idle_Loop', 'Spell_Simple_Shoot', 'Spell_Simple_Exit', 'Jump_Start', 'Jump_Loop', 'Jump_Land', 'Roll', 'Death01', 'Sprint_Loop', 'Sword_Attack', 'Swim_Idle_Loop', 'Punch_Enter', 'Crouch_Idle_Loop'],
  b: ['Melee_Hook', 'Melee_Hook_Rec', 'Hit_Knockback', 'Chest_Open', 'Idle_FoldArms_Loop', 'NinjaJump_Start', 'NinjaJump_Idle_Loop', 'NinjaJump_Land', 'OverhandThrow', 'LayToIdle', 'Idle_Shield_Loop', 'Sword_Regular_A', 'Sword_Regular_B', 'Sword_Regular_C', 'Yes'] };
const files = { a: ['universal_animation_librarystandard/Animation Library[Standard]/Godot/AnimationLibrary_Godot_Standard.glb', map1()], b: ['universal_animation_library_2standard/Universal Animation Library 2 [Standard]/Unreal-Godot/UAL2_Standard.glb', map2()] };
const meta = { fps: FPS, bones, clips: {} }; const data = [];
for (const k of ['a', 'b']) {
  const [f, m] = files[k]; const buf = fs.readFileSync(path.join(src, f));
  const g = await new GLTFLoader().parseAsync(buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength), '');
  const node = {}; for (const b of bones) { node[b] = g.scene.getObjectByName(m[b]); if (!node[b]) console.log('falta', k, b, m[b]); }
  const mixer = new THREE.AnimationMixer(g.scene); const world = b => node[b].getWorldQuaternion(new THREE.Quaternion());
  const sample = (clip, t) => { mixer.stopAllAction(); const a = mixer.clipAction(clip); a.reset().play(); a.setLoop(THREE.LoopOnce); a.clampWhenFinished = true; mixer.setTime(t); g.scene.updateMatrixWorld(true); };
  const T = g.animations.find(a => a.name === 'A_TPose'); sample(T, 0);
  const rest = Object.fromEntries(bones.map(b => [b, world(b).invert()])); const hipY = node.hips.getWorldPosition(new THREE.Vector3()).y;
  const la = node.leftUpperArm.getWorldPosition(new THREE.Vector3()), lh = node.leftHand.getWorldPosition(new THREE.Vector3()); console.log(k, 'hipY', hipY.toFixed(3), 'brazo izq dir', lh.sub(la).normalize().toArray().map(x => x.toFixed(2)).join(','));
  for (const name of want[k]) { const clip = g.animations.find(a => a.name === name); const n = Math.max(2, Math.round(clip.duration * FPS) + 1); const start = data.length; const prev = {};
    for (let i = 0; i < n; i++) { sample(clip, Math.min(clip.duration - 1e-4, i / FPS)); const W = Object.fromEntries(bones.map(b => [b, world(b).multiply(rest[b])]));
      const p = node.hips.getWorldPosition(new THREE.Vector3()).divideScalar(hipY); data.push(...[p.x, p.y, p.z].map(v => Math.round(Math.max(-3.9, Math.min(3.9, v)) * 8000)));
      for (const b of bones) { const q = parentOf[b] ? W[parentOf[b]].clone().invert().multiply(W[b]) : W[b].clone(); if (prev[b] && prev[b].dot(q) < 0) q.set(-q.x, -q.y, -q.z, -q.w); prev[b] = q; data.push(...[q.x, q.y, q.z, q.w].map(v => Math.round(v * 32000))); } }
    meta.clips[name.replace(/_Loop$/, '')] = { start, frames: n, loop: /_Loop$/.test(name) }; }
}
fs.writeFileSync('public/anims/clips.json', JSON.stringify(meta)); fs.writeFileSync('public/anims/clips.bin', Buffer.from(new Int16Array(data).buffer));
console.log(Object.entries(meta.clips).map(([n, c]) => n + ':' + (c.frames / FPS).toFixed(2)).join(' ')); console.log((data.length * 2 / 1e6).toFixed(2) + 'MB');
