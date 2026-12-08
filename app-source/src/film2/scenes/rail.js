// Railways: a fast passenger train gliding along a viaduct, overhead wire masts and lit signals beside the line, power
// pulsing along the rails, and a station canopy glowing behind. Original train shape, no brands.
import * as THREE from 'three';
import { Scn, Bag, C, rng, flows, bez, mix, V, ring } from '../kit.js';
import { ground, hills, building, vring } from './props.js';

export default function buildRail() {
  const s = new Scn('rail'), r = rng(2301);
  const L = new Bag(2302); ground(L, -50, 40, -44, 12, 0.55, 0.26); hills(L, [[-44, 1.0, 2.6, 0.6, 3], [-56, 2.2, 4.4, 0.4, 6]]); L.build(s, null, { spacing: 0.25, dotW: 0.3, lineW: 0.4 });

  /* ---- the viaduct (runs from left-back to right-front) ---- */
  const A = [-36, 0, -20], B = [22, 0, 2], dir = V.norm(V.sub(B, A)), nrm = [-dir[2], 0, dir[0]], Y = 2.2, len = V.len(V.sub(B, A));
  const P = t => V.add(A, V.mul(dir, t)), V3 = new Bag(2303);
  for (const sd of [-1, 1]) { V3.seg(V.add(V.add(A, V.mul(nrm, sd * 1.4)), [0, Y, 0]), V.add(V.add(B, V.mul(nrm, sd * 1.4)), [0, Y, 0]), C.blue, 0.8); for (const g of [0.36]) V3.seg(V.add(V.add(A, V.mul(nrm, sd * g)), [0, Y + 0.12, 0]), V.add(V.add(B, V.mul(nrm, sd * g)), [0, Y + 0.12, 0]), C.ice, 1.0); }
  for (let t = 0; t < len; t += 0.5) V3.seg(V.add(V.add(P(t), V.mul(nrm, -0.55)), [0, Y + 0.06, 0]), V.add(V.add(P(t), V.mul(nrm, 0.55)), [0, Y + 0.06, 0]), C.blue, 0.3);
  for (let t = 2; t < len; t += 5) { const p = P(t); for (const sd of [-0.9, 0.9]) V3.seg(V.add(p, V.mul(nrm, sd)), V.add(V.add(p, V.mul(nrm, sd)), [0, Y, 0]), C.blue, 0.8); // piers + arches
    const arc = []; for (let i = 0; i <= 12; i++) { const u = i / 12; arc.push(V.add(V.add(P(t + u * 5), V.mul(nrm, 1.0)), [0, Y - 0.2 - Math.sin(Math.PI * u) * 0.9, 0])); } V3.poly(arc, C.blue, 0.4); }
  // overhead line masts + wire, signals
  for (let t = 3; t < len; t += 6) { const p = V.add(P(t), V.mul(nrm, -1.3)); V3.seg(V.add(p, [0, Y, 0]), V.add(p, [0, Y + 3.2, 0]), C.ice, 0.9); V3.seg(V.add(p, [0, Y + 3.0, 0]), V.add(V.add(P(t), V.mul(nrm, 0.2)), [0, Y + 3.0, 0]), C.ice, 0.7); V3.dot(V.add(p, [0, Y + 3.25, 0]), C.white, 1.6); }
  V3.seg(V.add(V.add(A, V.mul(nrm, -0.1)), [0, Y + 2.75, 0]), V.add(V.add(B, V.mul(nrm, -0.1)), [0, Y + 2.75, 0]), C.gold, 0.7);
  for (let t = 6; t < len; t += 12) { const p = V.add(P(t), V.mul(nrm, 1.25)); V3.seg(V.add(p, [0, Y, 0]), V.add(p, [0, Y + 1.6, 0]), C.ice, 0.8); V3.dot(V.add(p, [0, Y + 1.5, 0]), t % 24 < 12 ? C.green : C.red, 3.4); V3.dot(V.add(p, [0, Y + 1.25, 0]), C.amber, 1.0); }
  V3.build(s, null, { spacing: 0.06, lineW: 1.0 });
  const rails = [-0.36, 0.36].map(g => [V.add(V.add(A, V.mul(nrm, g)), [0, Y + 0.14, 0]), V.add(V.add(B, V.mul(nrm, g)), [0, Y + 0.14, 0])]);
  flows(s, rails, { count: 20, trail: 10, speed: 7, size: 0.07, spacing: 0.16, color: C.gold, head: C.white, k: 3, seed: 2304, w: 0.3 });

  /* ---- the train (nose toward +x along the line), sliding slowly ---- */
  const TG = new THREE.Group(); s.add(TG); const Tb = new Bag(2305), cars = 5, cl = 3.4, Wt = 0.62, Ht = 0.95;
  for (let c = 0; c < cars; c++) { const x0 = -c * (cl + 0.12), nose = c === 0;
    const prof = nose ? [[x0 - cl, 0.1], [x0 - cl, Ht], [x0 - 1.4, Ht], [x0 + 0.4, 0.62], [x0 + 0.9, 0.3], [x0 + 1.0, 0.1]] : [[x0 - cl, 0.1], [x0 - cl, Ht], [x0, Ht], [x0, 0.1]];
    for (const z of [-Wt, Wt]) { Tb.poly(prof.map(p => [p[0], p[1], z]), C.white, 1.2); Tb.seg([prof[0][0], 0.1, z], [prof[prof.length - 1][0], 0.1, z], C.ice, 0.8);
      for (let x = x0 - cl + 0.3; x < (nose ? x0 - 1.5 : x0 - 0.2); x += 0.32) Tb.quad([x, 0.66, z * 1.01], [0.11, 0, 0], [0, 0.1, 0], C.warm, 1.4); // windows
      Tb.seg([x0 - cl + 0.1, 0.45, z * 1.01], [nose ? x0 + 0.6 : x0 - 0.1, 0.45, z * 1.01], C.gold, 1.2); }
    for (let x = x0 - cl; x <= (nose ? x0 - 1.4 : x0); x += 0.3) Tb.seg([x, Ht, -Wt], [x, Ht + 0.06, 0], C.ice, 0.4), Tb.seg([x, Ht + 0.06, 0], [x, Ht, Wt], C.ice, 0.4);
    if (nose) { for (let k = 0; k <= 6; k++) { const u = k / 6; Tb.poly([[x0 - 1.4 + u * 1.8, Ht - u * 0.6, -Wt * (1 - u * 0.5)], [x0 - 1.4 + u * 1.8, Ht - u * 0.6 + 0.04, 0], [x0 - 1.4 + u * 1.8, Ht - u * 0.6, Wt * (1 - u * 0.5)]], C.white, 0.6); }
      Tb.seg([x0 + 0.95, 0.32, -0.35], [x0 + 0.95, 0.32, 0.35], C.white, 3); Tb.poly([[x0 - 1.0, 0.9, -0.5], [x0 + 0.2, 0.66, -0.45], [x0 + 0.2, 0.66, 0.45], [x0 - 1.0, 0.9, 0.5]], C.cyan, 1.0); }
    if (c === 2 || c === 5) { Tb.seg([x0 - cl / 2, Ht + 0.06, 0], [x0 - cl / 2 + 0.6, Ht + 0.9, 0], C.ice, 0.8); Tb.seg([x0 - cl / 2 + 0.6, Ht + 0.9, 0], [x0 - cl / 2 + 1.0, Ht + 0.9, 0], C.ice, 0.8); } }
  Tb.build(s, TG, { spacing: 0.04, lineW: 1.6, dotW: 1.5, quadW: 1.3 });
  TG.quaternion.setFromUnitVectors(new THREE.Vector3(1, 0, 0), new THREE.Vector3(...dir));

  /* ---- station canopy behind ---- */
  const St = new Bag(2306); const sc = [-8, 0, -18];
  for (let x = -8; x <= 8; x += 1.0) { const arc = []; for (let i = 0; i <= 16; i++) { const t2 = i / 16 * Math.PI; arc.push([sc[0] + x, 2.6 + Math.sin(t2) * 2.2, sc[2] + Math.cos(t2) * 4]); } St.poly(arc, C.ice, 0.55); }
  for (let i = 0; i < 300; i++) St.dot([sc[0] - 8 + r() * 16, 0.4 + r() * 2.0, sc[2] - 3 + r() * 6], C.warm, 0.8 + r());
  building(St, [-20, 0, -24], 3, 5, 2.5, { p: 0.5 }); building(St, [4, 0, -26], 2.6, 6.5, 2.4, { p: 0.5, mast: 1 });
  St.build(s, null, { spacing: 0.08, dotW: 0.7, lineW: 0.7, quadW: 0.6 });

  s.ups.push((t, dt, lt) => { const d = 46 + ((lt * 0.45) % 16); const p = V.add(P(d), [0, Y + 0.14, 0]); TG.position.set(p[0], p[1], p[2]); });
  s.cam = { t: [5.2, 2.8, -4.4], yaw: 0.5, pitch: 0.15, dist: 19, sway: 0.04, distP: 1.3, tP: [4.6, 2.8, -4] };
  s.sky = { star: 1.05, band: 0.55, ang: -0.45, bx: -0.3, bw: 0.1, by: 0.32, band1: '#2A4F9A', band2: '#A8804A', hz: '#14305E', hzK: 0.45, hzY: 0.55, top: '#03050C' };
  return s;
}
