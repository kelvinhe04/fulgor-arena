import * as THREE from 'three'; import { emptyPose } from './clips.js';
// Poses propias. Brazos y piernas se definen por dirección: [hacia dónde va el tramo superior, hacia dónde va el inferior].
// +X es la izquierda del peleador, +Y arriba, +Z el frente.
const D = Math.PI / 180;
export const POSES = {
  // Carga: agachado, puños cerrados a la altura de las costillas, codos atrás.
  carga: { y: -.13, hips: [8, 0, 0], spine: [10, 0, 0], chest: [6, 0, 0], neck: [-6, 0, 0], head: [-10, 0, 0], LA: [[.55, -.72, -.25], [.05, -.35, .9]], RA: [[-.55, -.72, -.25], [-.05, -.35, .9]], LL: [[.42, -.85, .32], [.12, -.94, -.34]], RL: [[-.42, -.85, .25], [-.14, -.94, -.34]], hand: 'fist', shake: 1 },
  // Estallido: pecho abierto, brazos abiertos en diagonal, cabeza hacia arriba.
  estallido: { y: -.05, hips: [-4, 0, 0], spine: [-10, 0, 0], chest: [-12, 0, 0], neck: [-10, 0, 0], head: [-18, 0, 0], LA: [[.86, -.42, -.2], [.8, .02, .4]], RA: [[-.86, -.42, -.2], [-.8, .02, .4]], LL: [[.34, -.92, .12], [.16, -.97, -.18]], RL: [[-.34, -.92, .06], [-.16, -.97, -.18]], hand: 'claw', shake: .7 },
  // Canalizar: una palma extendida al frente y la otra sujetando la muñeca, cuerpo de perfil.
  canalizar: { y: -.12, hips: [4, 38, 0], spine: [4, 6, 0], chest: [4, 8, 0], neck: [0, -20, 0], head: [0, -26, 0], LA: [[.55, -.55, .3], [-.55, .1, .75]], RA: [[-.62, -.62, -.4], [.35, .35, .8]], LL: [[.5, -.8, .35], [.12, -.98, -.18]], RL: [[-.46, -.84, -.2], [-.3, -.9, -.3]], hand: 'claw', shake: .5 },
  disparo: { y: -.15, hips: [6, 30, 0], spine: [6, 4, 0], chest: [6, 4, 0], neck: [-2, -16, 0], head: [-4, -20, 0], LA: [[-.1, .02, 1], [-.32, .02, .95]], RA: [[-.75, -.35, .5], [.25, .22, .92]], LL: [[.36, -.74, .58], [.08, -.98, -.2]], RL: [[-.4, -.82, -.4], [-.2, -.86, -.46]], hand: 'palm', shake: .55 },
  // Alzar: ambos brazos sosteniendo un peso enorme sobre la cabeza.
  alzar: { y: -.03, hips: [-3, 0, 0], spine: [-6, 0, 0], chest: [-8, 0, 0], neck: [-12, 0, 0], head: [-16, 0, 0], LA: [[.5, .84, .05], [.12, .97, .1]], RA: [[-.5, .84, .05], [-.12, .97, .1]], LL: [[.24, -.96, .1], [.1, -.98, -.12]], RL: [[-.24, -.96, .02], [-.12, -.98, -.14]], hand: 'palm', shake: .3 },
  lanzar: { y: -.16, hips: [16, 0, 0], spine: [20, 0, 0], chest: [14, 0, 0], neck: [-14, 0, 0], head: [-18, 0, 0], LA: [[.3, -.2, .93], [.05, -.25, .96]], RA: [[-.3, -.2, .93], [-.05, -.25, .96]], LL: [[.28, -.76, .58], [.05, -.98, -.2]], RL: [[-.28, -.86, -.4], [-.2, -.8, -.56]], hand: 'palm' },
  // Conjuro: un brazo en alto señalando al cielo.
  invocar: { y: -.02, hips: [0, -14, 0], spine: [-4, -4, 0], chest: [-6, -4, 0], neck: [-6, 10, 0], head: [-14, 10, 0], LA: [[.45, -.86, .1], [.25, -.9, .35]], RA: [[-.28, .95, .1], [-.04, .99, .08]], LL: [[.22, -.96, .16], [.08, -.99, -.1]], RL: [[-.24, -.96, -.08], [-.14, -.97, -.18]], hand: 'palm' },
  golpeSuelo: { y: -.42, hips: [30, 10, 0], spine: [18, 6, 0], chest: [10, 6, 0], neck: [-20, -6, 0], head: [-22, -6, 0], LA: [[.6, -.5, -.5], [.4, .1, -.9]], RA: [[-.25, -.9, .35], [.02, -.98, .18]], LL: [[.4, -.2, .9], [.05, -.97, -.25]], RL: [[-.35, -.72, -.2], [-.12, -.3, -.95]], hand: 'fist' },
  patada: { y: .02, hips: [-14, 60, 8], spine: [0, -10, -6], chest: [0, -10, 0], neck: [0, -20, 0], head: [6, -26, 0], LA: [[.6, -.6, .4], [.1, .3, .9]], RA: [[-.7, -.5, -.4], [-.3, .2, .9]], LL: [[.99, .1, .1], [.99, .06, -.02]], RL: [[-.1, -.99, 0], [-.05, -.97, -.2]], hand: 'fist', air: 1 },
  vuelo: { y: .02, hips: [26, 0, 0], spine: [6, 0, 0], chest: [4, 0, 0], neck: [-14, 0, 0], head: [-16, 0, 0], LA: [[.5, -.8, -.35], [.32, -.86, -.4]], RA: [[-.5, -.8, -.35], [-.32, -.86, -.4]], LL: [[.1, -.95, -.2], [.05, -.85, -.5]], RL: [[-.12, -.88, .42], [-.05, -.75, -.66]], hand: 'fist', air: 1 },
  flotar: { y: .06, hips: [2, 0, 0], spine: [-2, 0, 0], chest: [-4, 0, 0], neck: [2, 0, 0], head: [6, 0, 0], LA: [[.42, -.88, -.05], [.36, -.9, .2]], RA: [[-.42, -.88, -.05], [-.36, -.9, .2]], LL: [[.08, -.98, .14], [.03, -.94, -.32]], RL: [[-.1, -.97, .02], [-.04, -.9, -.42]], hand: 'relax', air: 1 },
  guardia: { y: -.1, hips: [6, -24, 0], spine: [8, -4, 0], chest: [4, -4, 0], neck: [-4, 14, 0], head: [-4, 16, 0], LA: [[.38, -.7, .6], [-.3, .62, .72]], RA: [[-.55, -.78, .2], [.25, .55, .8]], LL: [[.34, -.86, .4], [.1, -.96, -.26]], RL: [[-.4, -.86, -.22], [-.2, -.9, -.4]], hand: 'fist' },
  triunfo: { y: 0, hips: [0, 14, 0], spine: [-4, 2, 0], chest: [-4, 0, 0], neck: [0, -6, 0], head: [-6, -8, 4], LA: [[.5, -.84, -.2], [-.55, .1, .55]], RA: [[-.5, .8, .3], [.1, .95, .2]], LL: [[.12, -.99, .06], [.05, -.99, -.08]], RL: [[-.18, -.97, .06], [-.12, -.98, -.1]], hand: 'fist' }
};
const HAND = { fist: [78, 88, 55], claw: [22, 48, 38], palm: [4, 6, 4], relax: [16, 22, 14] };
const e = new THREE.Euler(), v = new THREE.Vector3(), rest = new THREE.Vector3(), w1 = new THREE.Quaternion(), w2 = new THREE.Quaternion();
const cache = {};
export function getPose(name) {
  if (cache[name]) return cache[name];
  const s = POSES[name], o = emptyPose(); o.p.set(0, 1 + s.y, 0); o.air = s.air; o.shake = s.shake || 0; o.curl = { fist: 1, claw: .3, palm: .1, relax: .5 }[s.hand] ?? .5;
  const rot = (b, a) => a && o.q[b].setFromEuler(e.set(a[0] * D, a[1] * D, a[2] * D, 'YXZ'));
  rot('hips', s.hips); rot('spine', s.spine); rot('chest', s.chest); rot('neck', s.neck); rot('head', s.head);
  const limb = (up, low, d, restDir) => { rest.fromArray(restDir); w1.setFromUnitVectors(rest, v.fromArray(d[0]).normalize()); w2.setFromUnitVectors(rest, v.fromArray(d[1]).normalize()); o.q[up].copy(w1); o.q[low].copy(w1).invert().multiply(w2); };
  limb('leftUpperArm', 'leftLowerArm', s.LA, [1, 0, 0]); limb('rightUpperArm', 'rightLowerArm', s.RA, [-1, 0, 0]);
  limb('leftUpperLeg', 'leftLowerLeg', s.LL, [0, -1, 0]); limb('rightUpperLeg', 'rightLowerLeg', s.RL, [0, -1, 0]);
  const h = HAND[s.hand || 'relax'];
  for (const [sd, k] of [['left', -1], ['right', 1]]) {
    for (const f of ['Index', 'Middle', 'Ring', 'Little']) ['Proximal', 'Intermediate', 'Distal'].forEach((j, i) => o.q[sd + f + j].setFromEuler(e.set(0, 0, k * h[i] * D)));
    if (s.hand === 'palm') o.q[sd + 'Hand'].setFromEuler(e.set(0, 0, -k * 62 * D));
    // pies planos: compensan la inclinación de la espinilla
    if (!s.air) { const ll = s[sd === 'left' ? 'LL' : 'RL'][1]; w2.setFromUnitVectors(rest.set(0, -1, 0), v.fromArray(ll).normalize()); o.q[sd + 'Foot'].copy(w2).invert(); }
    else o.q[sd + 'Foot'].setFromEuler(e.set(38 * D, 0, 0));
  }
  return cache[name] = o;
}
