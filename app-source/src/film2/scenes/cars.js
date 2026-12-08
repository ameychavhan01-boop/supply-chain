// Cars & Auto Parts: a finished car on a glowing turntable in the assembly hall, two robot arms welding with sparks,
// car bodies still being built on the line behind, a tall stack of tyres and racks of parts. Original car shape, no brands.
import * as THREE from 'three';
import { Scn, Bag, C, rng, flows, plume, mix, V, ring } from '../kit.js';
import { ground, car, robotArm, vring, lattice, truss } from './props.js';

export default function buildCars() {
  const s = new Scn('cars'), r = rng(401);
  const L = new Bag(402); ground(L, -40, 34, -34, 10, 0.45, 0.28);
  for (let x = -40; x <= 34; x += 3) L.seg([x, 0.02, -34], [x, 0.02, 10], C.deep, 0.25); // floor tiles
  L.build(s, null, { spacing: 0.3, dotW: 0.3, lineW: 0.3 });

  /* ---- the hero car on a turntable ---- */
  const TT = new THREE.Group(); TT.position.set(2.6, 0.12, -1.2); s.add(TT);
  const Tb = new Bag(403); for (const rr of [3.0, 2.85, 2.2]) Tb.poly(ring([0, 0, 0], rr, 96), rr > 2.8 ? C.gold : C.blue, rr > 2.8 ? 1.6 : 0.8);
  for (let i = 0; i < 700; i++) { const a = r() * 6.283, q = Math.sqrt(r()) * 3.0; Tb.dot([Math.cos(a) * q, 0, Math.sin(a) * q], C.blue, 0.35); }
  Tb.build(s, TT, { spacing: 0.05 });
  const CG = new THREE.Group(); TT.add(CG); const Cb = new Bag(404); car(Cb, [0, 0.02, 0], 4.6, { colr: C.white, k: 1.5 }); Cb.build(s, CG, { spacing: 0.03, lineW: 1.6 });

  /* ---- assembly line behind: bodies in progress under a gantry ---- */
  const A = new Bag(405);
  for (let i = 0; i < 4; i++) { const x = -3.5 - i * 5.6, z = -8.5 - i * 1.2; car(A, [x, 0.9, z], 4.4, { colr: i < 2 ? C.blue : C.deep, k: 0.75 - i * 0.12 });
    A.boxEdges([x, 0.45, z], [5.0, 0.9, 2.2], C.gold, 0.6); }
  for (let x = -26; x <= 4; x += 4.2) { const z = -9.5 - (x + 26) * -0.04; lattice(A, [x, 0, -6.2], 4.6, 0.18, 0.18, 5, C.blue, 0.6, 1, { g: 1 }); lattice(A, [x, 0, -12.8], 4.6, 0.18, 0.18, 5, C.blue, 0.5, 1, { g: 1 }); truss(A, [x, 4.6, -6.2], [x, 4.6, -12.8], 0.16, C.blue, 0.6, 6); }
  truss(A, [-26, 4.6, -6.2], [4, 4.6, -6.2], 0.16, C.gold, 0.8, 30);
  for (let x = -26; x < 4; x += 0.7) A.dot([x, 4.45, -9.5], C.white, 2.2); // ceiling lights
  // robot arms welding the nearest body
  const tips = [robotArm(A, [-1.2, 0, -6.6], 1.1, -0.35, -1.1), robotArm(A, [-6.0, 0, -11.2], 1.0, -0.2, -0.9, 1.4, 1.2, C.ice)];
  // tyres stacked on the right
  for (let j = 0; j < 7; j++) { const y = 0.22 + j * 0.42, c = [9.2, y, -2.8]; for (const rr of [0.62, 0.5, 0.36]) A.poly(ring(c, rr, 48), rr > 0.6 ? C.white : rr > 0.4 ? C.blue : C.gold, rr > 0.6 ? 0.9 : 0.6);
    for (let k = 0; k < 24; k++) { const a = k / 24 * 6.283; A.seg([c[0] + Math.cos(a) * 0.5, y - 0.18, c[2] + Math.sin(a) * 0.5], [c[0] + Math.cos(a) * 0.62, y, c[2] + Math.sin(a) * 0.62], C.ice, 0.4); } }
  for (let j = 0; j < 5; j++) { const c = [10.6, 0.22 + j * 0.42, -4.4]; A.poly(ring(c, 0.62, 48), C.white, 0.8); A.poly(ring(c, 0.36, 32), C.gold, 0.6); }
  // parts racks on the left (under the words)
  for (let i = 0; i < 4; i++) { const x = -9 - i * 2.4; A.boxEdges([x, 1.4, -2.5], [2.0, 2.8, 0.9], C.blue, 0.5); for (let y = 0.5; y < 2.8; y += 0.6) { A.seg([x - 1, y, -2.05], [x + 1, y, -2.05], C.blue, 0.4); for (let k = 0; k < 6; k++) A.dot([x - 0.8 + k * 0.32, y + 0.1, -2.0], r() < 0.5 ? C.gold : C.ice, 1.4); } }
  A.build(s, null, { spacing: 0.05 });
  tips.forEach((p, i) => plume(s, p, { count: 500, h: -0.8, rad: 0.04, rate: 1.1, size: 0.022, grow: 3, wind: [0.4 - i * 0.8, 0.2], c1: C.white, c2: C.amber, k: 3, seed: 406 + i, w: 0.3 }));
  // energy lines in the floor leading to the car
  const ln = [[[-24, 0.03, -4], [-8, 0.03, -3], [-0.4, 0.03, -1.4]], [[-20, 0.03, 2], [-6, 0.03, 1.2], [-0.4, 0.03, -0.6]]].map(p => { const o = []; for (let i = 0; i <= 30; i++) { const u = i / 30, a = p[0], b = p[1], c = p[2]; o.push([(1 - u) * (1 - u) * a[0] + 2 * u * (1 - u) * b[0] + u * u * c[0], 0.03, (1 - u) * (1 - u) * a[2] + 2 * u * (1 - u) * b[2] + u * u * c[2]]); } return o; });
  flows(s, ln, { count: 14, trail: 8, speed: 3, size: 0.08, spacing: 0.14, color: C.gold, k: 3, seed: 409, w: 0.3 });

  s.ups.push((t, dt, lt) => { CG.rotation.y = 0.55 + lt * 0.05; });
  s.cam = { t: [0.6, 1.5, -2.6], yaw: 0.36, pitch: 0.17, dist: 16.5, sway: 0.04, distP: 1.2, tP: [1.8, 1.6, -2.4] };
  s.sky = { star: 0.8, band: 0.45, ang: -0.4, bx: -0.3, bw: 0.1, by: 0.34, band1: '#2A4F9A', band2: '#6A5AA8', hz: '#14305E', hzK: 0.35, hzY: 0.6, top: '#03050C' };
  return s;
}
