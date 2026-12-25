import * as THREE from 'three'; import { NOISE } from './glsl.js';
// Piedra viva: placas de basalto separadas por grietas de luz. Sirve para la piel de un peleador y para rocas sueltas.
const CELLS = `
vec3 h33(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.xxy+p.yxx)*p.zyx);}
vec3 cells(vec3 x){vec3 n=floor(x),f=fract(x);float a=8.,b=8.,id=0.;for(int k=-1;k<=1;k++)for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){vec3 g=vec3(i,j,k),o=h33(n+g+50.);float d=length(g+o*.9-f);if(d<a){b=a;a=d;id=o.x;}else if(d<b)b=d;}return vec3(a,b-a,id);}
vec3 slab(float id,float l,float n){vec3 c=mix(vec3(.052,.05,.075),vec3(.15,.135,.165),id);c=mix(c,vec3(.10,.15,.15),step(.72,id)*.6);return c*(l>.5?1.75:l>.1?1.1:.62)*(.86+.28*n);}
vec3 lava(vec3 a,vec3 b,float w){return mix(b*b*1.1,mix(b*1.25,a,w*w),w);}
`;
const SKIN_V = `#include <common>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
varying vec3 vP,vNw,vE;
void main(){
#include <beginnormal_vertex>
#include <skinbase_vertex>
#include <skinnormal_vertex>
#include <begin_vertex>
#include <morphtarget_vertex>
#include <skinning_vertex>
vec4 w=modelMatrix*vec4(transformed,1.);vP=position;vNw=normalize(mat3(modelMatrix)*objectNormal);w.xyz+=vNw*.0012;vE=cameraPosition-w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`;
// uReach: hasta dónde llegan las grietas desde el pecho. uStone: cuánto avanza la piedra desde los puños.
const SKIN_F = `uniform float uReach,uStone,uGlow,uT,uFill;uniform vec3 uC,uE,uL;varying vec3 vP,vNw,vE;${NOISE}${CELLS}
void main(){vec3 q=vP+(vec3(n3(vP*17.),n3(vP*17.+9.),n3(vP*17.+21.))-.5)*.035;vec3 c=cells(q*vec3(13.,10.,13.)),c2=cells(q*31.);
float head=smoothstep(1.57,1.66,vP.y);float d=length((vP-vec3(0.,1.36,.1))*vec3(1.,1.,.6))+head*.85;float ds=1.-abs(vP.x)+head*.32;
float k=smoothstep(uReach,uReach-.14,d+(c.z-.5)*.2),ks=step(ds+(c.z-.5)*.22,uStone);float wd=(.03+.06*k)*(1.-.55*head);float line=smoothstep(wd,wd*.3,c.y)*k;float hair=smoothstep(.05,.0,c2.y)*k*.45*step(.45,c2.z);
vec3 n=normalize(vNw);float l=dot(n,uL);float rim=pow(1.-abs(dot(n,normalize(vE))),3.);vec3 s=slab(c.z,l,n3(vP*60.));s*=1.-.55*smoothstep(.16,.05,c.y);s+=uE*rim*.55*uGlow;
float pu=.78+.22*sin(uT*4.-d*9.);float g=max(line,hair)*(1.-.35*head);vec3 m=lava(uC,uE,smoothstep(.45,1.,line))*pu*(.6+.55*uGlow);vec3 col=mix(s,m,g);float a=max(ks,g*mix(.92,1.,ks));col=mix(col,vec3(1.5),uFill*.8);if(a<.02)discard;gl_FragColor=vec4(col,a);}`;
export const rockSkin = light => new THREE.ShaderMaterial({ vertexShader: SKIN_V, fragmentShader: SKIN_F, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2, uniforms: { uReach: { value: 0 }, uStone: { value: 0 }, uGlow: { value: 0 }, uT: { value: 0 }, uFill: { value: 0 }, uC: { value: new THREE.Color() }, uE: { value: new THREE.Color() }, uL: { value: light } } });
// Roca suelta. uHeat: brillo de las grietas
export const rockMat = (aura, light, scale = 3.2) => new THREE.ShaderMaterial({ uniforms: { uC: { value: aura.mid.clone() }, uE: { value: aura.edge.clone() }, uL: { value: light }, uHeat: { value: 1 }, uSc: { value: scale }, uT: { value: 0 } }, vertexShader: 'varying vec3 vP,vNw,vE;void main(){vec4 w=modelMatrix*vec4(position,1.);vP=position;vNw=normalize(mat3(modelMatrix)*normal);vE=cameraPosition-w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}',
  fragmentShader: `uniform vec3 uC,uE,uL;uniform float uHeat,uSc,uT;varying vec3 vP,vNw,vE;${NOISE}${CELLS}
void main(){vec3 q=vP+(vec3(n3(vP*5.),n3(vP*5.+9.),n3(vP*5.+21.))-.5)*.14;vec3 c=cells(q*uSc);vec3 n=normalize(vNw);float l=dot(n,uL);float rim=pow(1.-abs(dot(n,normalize(vE))),2.6);vec3 s=slab(c.z,l,n3(vP*14.))*1.5;s*=1.-.5*smoothstep(.12,.03,c.y);s+=uE*rim*.8*uHeat;float g=smoothstep(.055,.015,c.y)*uHeat;vec3 m=lava(uC,uE,g)*(1.2+.5*sin(uT*6.+c.z*6.));gl_FragColor=vec4(mix(s,m,clamp(g,0.,1.)),1.);}` });
// Bloque irregular de cantera
export function chunk(w, h, d, seed = 1, round = .22) { const g = new THREE.BoxGeometry(w, h, d, 3, 3, 3), P = g.attributes.position, v = new THREE.Vector3(), s = new THREE.Vector3(w, h, d).multiplyScalar(.5), m = Math.min(w, h, d); for (let i = 0; i < P.count; i++) { v.fromBufferAttribute(P, i); const u = v.clone().divide(s), k = Math.abs(u.x) ** 4 + Math.abs(u.y) ** 4 + Math.abs(u.z) ** 4, r = 1 - round * Math.max(0, k - 1) * .5; const n = Math.sin((v.x * 12.9 + v.y * 78.2 + v.z * 37.7 + seed) * 7.13); v.multiplyScalar(r + n * .035); v.addScaledVector(u, m * .01 * n); P.setXYZ(i, v.x, v.y, v.z); } const f = g.toNonIndexed(); f.computeVertexNormals(); g.dispose(); return f; }
// Puño cerrado gigante: nudillos hacia -Y (la dirección en que cae), dedos doblados hacia +Z y pulgar cruzado por delante
export function stoneFist(mat) {
  const g = new THREE.Group(), add = (w, h, d, x, y, z, s, rx = 0, ry = 0, rz = 0) => { const o = new THREE.Mesh(chunk(w, h, d, s, .34), mat); o.position.set(x, y, z); o.rotation.set(rx, ry, rz); g.add(o); return o; };
  add(1.62, 1.02, .82, 0, .3, -.16, 3); add(1.2, .5, .86, .02, .98, -.1, 7, 0, 0, .04); add(1.46, .42, 1.1, 0, 1.4, -.08, 11, 0, 0, -.05); add(1.3, .5, .98, 0, 1.84, -.08, 13, 0, 0, .06);
  for (let i = 0; i < 4; i++) { const x = -.63 + i * .42, L = [.0, .09, .06, -.05][i], w = [.37, .41, .4, .35][i]; add(w, .5, .66, x, -.36 - L, .1, 20 + i, .1); add(w, .62, .36, x, -.1 - L * .6, .56, 30 + i, -.06); add(w * .96, .32, .42, x, .32, .44, 40 + i, .25); }
  add(.42, .5, .6, .86, .42, .22, 51, .2, 0, -.35); add(.86, .36, .36, .46, .22, .86, 57, 0, .28, .16); add(.4, .32, .32, -.1, .13, .92, 59, 0, -.05, .1); return g; }
