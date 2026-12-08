// Industrial Machinery: three huge interlocking gears turning together in a machine hall, a CNC machine cutting
// with sparks, an overhead gantry crane carrying a turbine rotor, and portal frames of the hall receding behind.
import * as THREE from 'three';
import { Scn, Bag, C, rng, flows, plume, mix, V, ring } from '../kit.js';
import { ground, gear, lattice, truss, vring, cylDots } from './props.js';

export default function buildMachinery() {
  const s = new Scn('machinery'), r = rng(701);
  const L = new Bag(702); ground(L, -44, 36, -36, 10, 0.45, 0.28); for (let x = -44; x <= 36; x += 3) L.seg([x, 0.02, -36], [x, 0.02, 10], C.deep, 0.22); L.build(s, null, { spacing: 0.3, dotW: 0.3, lineW: 0.3 });

  /* ---- the gears (standing, facing you), meshing ---- */
  const GG = new THREE.Group(); GG.position.set(4.2, 0, -3.4); GG.rotation.y = -0.32; s.add(GG);
  const specs = [[0, 3.6, 3.2, 24, C.gold], [5.3, 2.2, 1.95, 14, C.ice], [3.9, 6.4, 1.35, 10, C.blue]];
  const gears = specs.map(([x, y, R, n, colr], i) => { const g = new THREE.Group(); g.position.set(x, y, 0); GG.add(g); const b = new Bag(703 + i); gear(b, R, n, 0.5, colr); b.build(s, g, { spacing: 0.04 }); return { g, R, n }; });
  gears[2].g.rotation.z = 0.15; gears[1].g.rotation.z = Math.PI / 14;
  const Sb = new Bag(706); for (const [x, y] of [[0, 3.6], [5.3, 2.2], [3.9, 6.4]]) { Sb.seg([x, y, -0.5], [x, y, -1.4], C.ice, 1.2); } // shafts
  lattice(Sb, [0, 0, -1.2], 3.4, 0.5, 0.3, 4, C.blue, 0.6, 1, { g: 1 }); lattice(Sb, [5.3, 0, -1.2], 2.0, 0.4, 0.3, 3, C.blue, 0.6, 1, { g: 1 });
  Sb.build(s, GG, { spacing: 0.05 });

  /* ---- machine hall: portal frames + gantry crane with a turbine rotor ---- */
  const Hl = new Bag(707);
  for (let z = -6; z >= -30; z -= 4) { lattice(Hl, [-14, 0, z], 7, 0.25, 0.25, 6, C.blue, 0.5, 1, { g: 1 }); lattice(Hl, [12, 0, z], 7, 0.25, 0.25, 6, C.blue, 0.5, 1, { g: 1 }); truss(Hl, [-14, 7, z], [-1, 8.6, z], 0.2, C.blue, 0.45, 10); truss(Hl, [12, 7, z], [-1, 8.6, z], 0.2, C.blue, 0.45, 10); }
  for (const x of [-12.5, 10.5]) Hl.seg([x, 6, -6], [x, 6, -30], C.gold, 0.9); // crane rails
  const gz = -13; truss(Hl, [-12.5, 6.1, gz], [10.5, 6.1, gz], 0.3, C.gold, 1.0, 26); Hl.boxEdges([-2, 5.7, gz], [1.2, 0.6, 1.0], C.ice, 1.0);
  Hl.seg([-2, 5.4, gz], [-2, 3.4, gz], C.ice, 0.7);
  // turbine rotor hanging from the crane: shaft + stages of blades
  for (let x = -6; x <= 2; x += 0.08) Hl.dot([x, 3.0, gz], C.ice, 0.8);
  for (let st = 0; st < 7; st++) { const x = -5.2 + st * 1.1, R = 0.55 + st * 0.12; Hl.poly(vring([x, 3.0, gz], R, 40, 'x'), C.gold, 0.9); for (let k = 0; k < 18; k++) { const a = k / 18 * 6.283; Hl.seg([x, 3 + Math.sin(a) * 0.2, gz + Math.cos(a) * 0.2], [x + 0.12, 3 + Math.sin(a + 0.2) * R, gz + Math.cos(a + 0.2) * R], C.gold, 0.5); } }
  Hl.seg([-5.5, 3.2, gz], [-2, 3.4, gz], C.ice, 0.5); Hl.seg([1.5, 3.2, gz], [-2, 3.4, gz], C.ice, 0.5);
  for (let x = -13; x < 11; x += 1.1) Hl.dot([x, 8.2, -18], C.white, 2.2);
  Hl.build(s, null, { spacing: 0.07 });

  /* ---- CNC machine (left-front) cutting a part ---- */
  const Cn = new Bag(708), M = [-4.6, 0, -2.2];
  Cn.boxEdges([M[0], 1.3, M[2]], [3.2, 2.6, 2.2], C.ice, 0.9, 1, 1.2); Cn.boxEdges([M[0], 0.35, M[2]], [3.4, 0.7, 2.4], C.blue, 0.8);
  for (let x = M[0] - 1.4; x < M[0] + 1.5; x += 0.14) Cn.seg([x, 2.6, M[2] + 1.1], [x, 0.7, M[2] + 1.1], C.blue, 0.12);
  Cn.seg([M[0] + 0.3, 2.5, M[2]], [M[0] + 0.3, 1.4, M[2]], C.white, 1.2); cylDots(Cn, [M[0] + 0.3, 1.6, M[2]], 0.18, 0.9, 120, C.ice, 1.0);
  Cn.poly(vring([M[0] - 0.3, 1.0, M[2]], 0.35, 30, 'x'), C.gold, 1.2);
  for (let i = 0; i < 6; i++) Cn.dot([M[0] + 1.3, 2.2 - i * 0.12, M[2] + 1.12], i < 2 ? C.green : C.cyan, 2.4);
  Cn.build(s, null, { spacing: 0.05 });
  plume(s, [M[0] + 0.3, 1.35, M[2]], { count: 500, h: -0.6, rad: 0.04, rate: 1.2, size: 0.022, grow: 3, wind: [0.5, 0.4], c1: C.white, c2: C.amber, k: 3, seed: 709, w: 0.3 });
  // power to the machines
  const ln = [[[-20, 0.03, 3], [-10, 0.03, 0], [-4.6, 0.03, -1.1]], [[20, 0.03, 4], [9, 0.03, 0], [4.2, 0.03, -2.8]]].map(p => { const o = []; for (let i = 0; i <= 30; i++) { const u = i / 30, a = p[0], b = p[1], c = p[2]; o.push([(1 - u) * (1 - u) * a[0] + 2 * u * (1 - u) * b[0] + u * u * c[0], 0.03, (1 - u) * (1 - u) * a[2] + 2 * u * (1 - u) * b[2] + u * u * c[2]]); } return o; });
  flows(s, ln, { count: 12, trail: 8, speed: 3, size: 0.08, spacing: 0.14, color: C.gold, k: 3, seed: 710, w: 0.3 });

  s.ups.push((t, dt, lt) => { const a = lt * 0.18; gears[0].g.rotation.z = a; gears[1].g.rotation.z = -a * 24 / 14 + Math.PI / 14; gears[2].g.rotation.z = -a * 24 / 10 + 0.15; });
  s.cam = { t: [4.6, 4.0, -5], yaw: 0.1, pitch: 0.1, dist: 35, sway: 0.04, distP: 1.3, tP: [3.0, 3.6, -5] };
  s.sky = { star: 0.8, band: 0.45, ang: -0.45, bx: -0.3, bw: 0.1, by: 0.34, band1: '#2A4F9A', band2: '#A8804A', hz: '#14305E', hzK: 0.35, hzY: 0.6, top: '#03050C' };
  return s;
}
