// Steel & Metals: a blast furnace with its hot stoves and pipes, a ladle pouring a glowing stream of molten steel,
// giant steel coils in front, and ore travelling up a long conveyor from the stockpiles.
import * as THREE from 'three';
import { Scn, Bag, C, rng, flows, plume, bez, mix, V, ring } from '../kit.js';
import { ground, hills, truss, lattice, vring, cylDots } from './props.js';

export default function buildSteel() {
  const s = new Scn('steel'), r = rng(1101);
  const L = new Bag(1102); ground(L, -50, 40, -44, 12, 0.55, 0.28); hills(L, [[-48, 1.2, 2.6, 0.6, 4]]); L.build(s, null, { spacing: 0.25, dotW: 0.3, lineW: 0.4 });

  /* ---- blast furnace ---- */
  const B = new Bag(1103), F = [5.5, 0, -9];
  const prof = y => y < 2 ? 1.7 : y < 5 ? 1.7 + (y - 2) / 3 * 0.45 : y < 6 ? 2.15 : 2.15 - (y - 6) / 4 * 1.05; // hearth, belly, shaft
  for (let y = 0; y <= 10; y += 0.22) { const R = prof(y), n = Math.round(R * 26); for (let k = 0; k < n; k++) { const a = k / n * 6.283 + y; const lit = 0.35 + 0.65 * Math.max(0, Math.cos(a - 0.9)); B.dot([F[0] + Math.cos(a) * R, y, F[2] + Math.sin(a) * R], y < 2 ? C.amber : C.ice, (y < 2 ? 1.2 : 0.7) * lit); } }
  for (const y of [2, 5, 6, 10]) B.poly(ring([F[0], y, F[2]], prof(y) + 0.05, 48), C.gold, 1.2);
  B.poly(ring([F[0], 3.2, F[2]], 2.6, 48), C.gold, 1.0); for (let k = 0; k < 12; k++) { const a = k / 12 * 6.283; B.seg([F[0] + Math.cos(a) * 2.6, 3.2, F[2] + Math.sin(a) * 2.6], [F[0] + Math.cos(a) * 1.75, 1.6, F[2] + Math.sin(a) * 1.75], C.gold, 0.7); } // bustle pipe + tuyeres
  lattice(B, [F[0], 10, F[2]], 4.2, 0.9, 0.5, 5, C.blue, 0.7, 1, { g: 1 });
  for (const sd of [-1, 1]) B.poly(bez([F[0] + sd * 0.6, 13.5, F[2]], [F[0] + sd * 2.5, 15, F[2] - 1], [F[0] + sd * 3.6, 8, F[2] - 2.5]), C.ice, 1.0); // uptakes / downcomers
  // three hot stoves
  for (let i = 0; i < 3; i++) { const c = [11 + i * 2.5, 0, -11.5 - i * 0.6]; cylDots(B, c, 1.05, 8, 1100, C.ice, 0.6, 'y', [0.4, 0.4, 1]); for (let k = 0; k < 120; k++) { const a = r() * 6.283, u = r(); B.dot([c[0] + Math.cos(a) * 1.05 * Math.sqrt(1 - u * u), 8 + u * 1.05, c[2] + Math.sin(a) * 1.05 * Math.sqrt(1 - u * u)], C.ice, 0.7); } B.poly(ring([c[0], 8, c[2]], 1.08, 40), C.gold, 1.1); B.poly(ring([c[0], 0.05, c[2]], 1.08, 40), C.blue, 0.6); }
  B.seg([F[0] + 2.6, 3.2, F[2]], [16, 3.2, -12.7], C.gold, 1.0);
  // cast house glow
  for (let i = 0; i < 300; i++) B.dot([F[0] - 2.5 + r() * 5, 0.05 + r() * 0.2, F[2] + 2 + r() * 2], r() < 0.5 ? C.amber : C.gold, 1.2 + r() * 1.5);
  B.build(s, null, { spacing: 0.05 });

  /* ---- ladle pouring molten steel ---- */
  const LD = new THREE.Group(); LD.position.set(0.5, 4.6, -4.0); LD.rotation.z = -0.5; s.add(LD); const Lb = new Bag(1104);
  cylDots(Lb, [0, -1.0, 0], 1.0, 1.8, 900, C.ice, 0.7, 'y', [0.3, 0.5, 1]); Lb.poly(ring([0, 0.8, 0], 1.02, 40), C.gold, 1.4); Lb.poly(ring([0, -1, 0], 1.0, 40), C.blue, 0.7);
  for (let k = 0; k < 220; k++) { const a = r() * 6.283, q = Math.sqrt(r()) * 0.95; Lb.dot([Math.cos(a) * q, 0.78, Math.sin(a) * q], C.amber, 2.2); } // molten surface
  Lb.seg([-1.1, 0.4, 0], [-1.1, 2.6, 0], C.gold, 1.0); Lb.seg([1.1, 0.4, 0], [1.1, 2.6, 0], C.gold, 1.0); Lb.seg([-1.1, 2.6, 0], [1.1, 2.6, 0], C.gold, 1.0);
  Lb.build(s, LD, { spacing: 0.05 });
  LD.updateMatrixWorld(true); const lip = new THREE.Vector3(1.0, 0.8, 0).applyMatrix4(LD.matrixWorld);
  plume(s, [lip.x, lip.y, lip.z], { count: 1400, h: -lip.y + 0.3, rad: 0.06, rate: 0.9, size: 0.05, grow: 0.4, wind: [0.08, 0], c1: C.white, c2: C.amber, k: 3.0, seed: 1105, w: 1.2 });
  plume(s, [lip.x + 0.25, 0.3, lip.z], { count: 700, h: 1.6, rad: 0.3, rate: 0.7, size: 0.035, grow: 2.4, wind: [0.2, 0.1], c1: C.gold, c2: C.amber, k: 2.4, seed: 1106, w: 0.5 }); // sparks
  const Pl = new Bag(1107); for (let i = 0; i < 400; i++) { const a = r() * 6.283, q = Math.sqrt(r()) * 1.2; Pl.dot([lip.x + 0.25 + Math.cos(a) * q, 0.08, lip.z + Math.sin(a) * q * 0.7], C.amber, 1.8 * (1.2 - q) + 0.3); } Pl.build(s);

  /* ---- steel coils in front ---- */
  const Co = new Bag(1108);
  for (const [x, z] of [[9.6, -2.0], [12.2, -2.6], [10.9, -4.6], [13.6, -5.0]]) { const y = 1.05;
    for (const sx of [-0.75, 0.75]) for (let rr = 0.35; rr <= 1.05; rr += 0.07) Co.poly(vring([x + sx, y, z], rr, 48, 'x'), mix(C.ice, C.white, rr), sx > 0 ? 0.55 : 0.3);
    cylDots(Co, [x - 0.75, y, z], 1.05, 1.5, 700, C.ice, 0.55, 'x', [0.2, 0.8, 1]); }
  Co.build(s, null, { spacing: 0.04 });

  /* ---- ore conveyor from the stockpiles (left, under the words) ---- */
  const Cv = new Bag(1109); truss(Cv, [-16, 0.4, -2], [2.5, 9.8, -8.4], 0.3, C.blue, 0.7, 30);
  for (const [x, z, R0] of [[-18, -3, 2.6], [-14, -7, 2.2], [-21, -8, 2.0]]) for (let i = 0; i < 900; i++) { const a = r() * 6.283, q = Math.sqrt(r()) * R0; Cv.dot([x + Math.cos(a) * q, (1 - q / R0) * R0 * 0.6, z + Math.sin(a) * q * 0.7], r() < 0.25 ? C.amber : C.deep, 0.5 + (1 - q / R0) * 0.5); }
  Cv.build(s, null, { spacing: 0.08 });
  flows(s, [[[-16, 0.75, -2], [2.5, 10.1, -8.4]]], { count: 10, trail: 4, speed: 1.6, size: 0.1, spacing: 0.2, color: C.amber, head: C.gold, k: 2.6, seed: 1110, w: 0.3 });

  s.cam = { t: [6.2, 5.6, -6.5], yaw: 0.12, pitch: 0.08, dist: 38, sway: 0.04, distP: 1.3, tP: [5.0, 4.8, -6.5] };
  s.sky = { star: 1.0, band: 0.5, ang: -0.45, bx: -0.3, bw: 0.1, by: 0.32, band1: '#2A4F9A', band2: '#C07A40', hz: '#24203A', hzK: 0.5, hzY: 0.55, top: '#03050C' };
  return s;
}
