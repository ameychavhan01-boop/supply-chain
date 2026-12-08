// Chemicals: a large molecule turning in the air above a chemical complex — tall distillation columns, storage
// spheres, dense pipe racks and a flare — with product pipelines glowing out to users.
import * as THREE from 'three';
import { Scn, Bag, C, rng, flows, plume, bez, mix, V, ring } from '../kit.js';
import { ground, hills, column, tank, molecule, hexRing, truss, sphereDots } from './props.js';

export default function buildChem() {
  const s = new Scn('chem'), r = rng(1201);
  const L = new Bag(1202); ground(L, -50, 40, -44, 12, 0.55, 0.28); hills(L, [[-48, 1.0, 2.4, 0.6, 7]]); L.build(s, null, { spacing: 0.25, dotW: 0.3, lineW: 0.4 });

  /* ---- the complex ---- */
  const P = new Bag(1203);
  for (const [x, z, R, h] of [[3.0, -9, 0.55, 7.5], [4.6, -10.5, 0.45, 9.5], [6.0, -9.2, 0.6, 6.5], [10.5, -12, 0.5, 8], [12.0, -10.5, 0.4, 5.5], [-1.5, -13, 0.5, 6.8]]) column(P, [x, 0, z], R, h);
  for (const [x, z] of [[8.2, -6.2], [10.4, -6.8], [12.6, -7.4]]) { const c = [x, 1.25, z]; sphereDots(P, c, 1.05, 520, C.ice, 0.85, 0, [0.3, 0.6, 1]); P.poly(ring(c, 1.07, 40), C.gold, 1.2); for (const a of [0.7, 2.3, 3.9, 5.5]) P.seg([c[0] + Math.cos(a) * 0.85, 0, c[2] + Math.sin(a) * 0.85], [c[0] + Math.cos(a) * 0.85, 0.85, c[2] + Math.sin(a) * 0.85], C.blue, 0.7); }
  for (const [x, z] of [[-6, -9], [-8.2, -9.6], [-6.8, -11.8]]) tank(P, [x, 0, z], 1.0, 1.4);
  for (const y of [1.6, 2.0, 2.4]) { P.seg([-9, y, -7.2], [15, y, -7.2 - 1.2], C.gold, 0.7); P.seg([-9, y, -7.9], [15, y, -7.9 - 1.2], C.blue, 0.5); }
  for (let x = -9; x <= 15; x += 1.2) { P.seg([x, 0, -7.2 - (x + 9) * 0.05], [x, 2.4, -7.2 - (x + 9) * 0.05], C.blue, 0.45); P.dot([x, 2.5, -7.4 - (x + 9) * 0.05], C.warm, 2.4); }
  for (let i = 0; i < 700; i++) P.dot([-10 + r() * 26, 0.3 + Math.pow(r(), 2) * 5, -8 - r() * 7], r() < 0.75 ? C.warm : C.white, 1.2 + r() * 2);
  const fs = [15.5, 0, -14]; P.seg(fs, [fs[0], 9.5, fs[2]], C.blue, 0.8); P.dot([fs[0], 9.5, fs[2]], C.red, 3);
  P.build(s, null, { spacing: 0.05, dotW: 0.7, lineW: 0.9 });
  plume(s, [fs[0], 9.55, fs[2]], { count: 700, h: 1.3, rad: 0.12, rate: 0.9, size: 0.08, grow: 1.4, wind: [0.4, 0], c1: C.white, c2: C.amber, k: 2.6, seed: 1204, w: 0.6 });

  /* ---- the molecule ---- */
  const MG = new THREE.Group(); MG.position.set(5.8, 10.2, -8); s.add(MG); const Mb = new Bag(1205);
  const a1 = hexRing(1.0, 0, 0, 0, C.gold), a2 = hexRing(1.0, 1.73, 1.0, 0, C.gold).slice(0, 4);
  const atoms = a1.concat([[1.73, 2.0, 0, C.gold], [2.6, 1.5, 0, C.gold], [2.6, 0.5, 0, C.gold], [-1.73, -1.0, 0, C.red, 0.26], [-2.6, -0.5, 0, C.ice, 0.16], [0, -2.0, 0, C.cyan, 0.26], [0.0, -3.0, 0.4, C.ice, 0.16], [3.5, 2.0, 0.2, C.cyan, 0.26], [4.4, 1.5, 0.4, C.ice, 0.16]]);
  const bonds = [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 0], [0, 6], [6, 7], [7, 8], [8, 1], [4, 9], [9, 10], [5, 11], [11, 12], [7, 13], [13, 14]];
  molecule(Mb, [-1.6, 0, 0], atoms, bonds, 1.5);
  for (const [i, j] of [[0, 1], [2, 3], [4, 5]]) { const a = atoms[i], b = atoms[j]; Mb.seg([(a[0] - 1) * 1.5 + 0.12, a[1] * 1.5 - 0.12, 0.15], [(b[0] - 1) * 1.5 + 0.12, b[1] * 1.5 - 0.12, 0.15], C.ice, 0.7); } // double bonds
  Mb.build(s, MG, { spacing: 0.04, dotW: 2.0, lineW: 2.0 });
  const Gl = new Bag(1206); for (const rr of [1.6, 2.4]) Gl.poly(ring([5.6, 0.06, -8], rr * 2, 96), C.cyan, 0.5); Gl.build(s);

  /* ---- product pipelines out to the users ---- */
  const lines = [bez([12, 0.05, -8], [4, 0.05, 2], [-30, 0.05, 4], 40), bez([8, 0.05, -7], [-6, 0.05, -2], [-36, 0.05, -14], 40), bez([14, 0.05, -10], [22, 0.05, -2], [36, 0.05, 4], 40)];
  const Lb = new Bag(1207); lines.forEach(p => { for (let i = 0; i < p.length - 1; i += 2) Lb.seg(p[i], p[i + 1], C.blue, 0.45); }); Lb.build(s, null, { spacing: 0.15, lineW: 0.35 });
  flows(s, lines, { count: 18, trail: 8, speed: 3, size: 0.09, spacing: 0.15, color: C.cyan, head: C.white, k: 3, seed: 1208, w: 0.3 });

  s.ups.push((t, dt, lt) => { MG.rotation.y = lt * 0.16; MG.rotation.x = Math.sin(lt * 0.2) * 0.2; });
  s.cam = { t: [5.2, 5.6, -8], yaw: 0.1, pitch: 0.08, dist: 31, sway: 0.04, distP: 1.3, tP: [4.8, 5.0, -8] };
  s.sky = { star: 1.0, band: 0.55, ang: -0.5, bx: -0.3, bw: 0.1, by: 0.32, band1: '#2A6A8A', band2: '#6A5AA8', hz: '#12305E', hzK: 0.45, hzY: 0.55, top: '#03050C' };
  return s;
}
