// AI & Data Centres: looking down the cold aisle of a huge data hall — two long rows of server racks blinking, cable
// trays overhead carrying pulses of data, and a glowing AI chip floating at the far end.
import * as THREE from 'three';
import { Scn, Bag, C, rng, flows, mix, V, ring } from '../kit.js';
import { rack, vring, sphereDots } from './props.js';

export default function buildDC() {
  const s = new Scn('dc'), r = rng(2201);
  const F = new Bag(2202);
  for (let x = -6; x <= 6; x += 0.6) F.seg([x, 0.01, 4], [x, 0.01, -48], C.deep, 0.35); // floor tiles
  for (let z = 4; z >= -48; z -= 0.6) F.seg([-6, 0.01, z], [6, 0.01, z], C.deep, 0.25);
  for (let z = 3; z > -46; z -= 1.2) { F.dot([0, 0.02, z], C.cyan, 1.4); }
  F.build(s, null, { spacing: 0.2, lineW: 0.3, dotW: 0.5 });

  /* ---- the two rows of racks ---- */
  const R = new Bag(2203);
  for (const side of [-1, 1]) for (let i = 0; i < 64; i++) { const z = 1.5 - i * 0.68; rack(R, [side * 1.45, 0, z], 2.2, 0.62, 1.0, C.blue); }
  for (const side of [-1, 1]) { R.seg([side * 0.95, 2.5, 2], [side * 0.95, 2.5, -42], C.gold, 1.0); R.seg([side * 0.95, 2.6, 2], [side * 0.95, 2.6, -42], C.gold, 0.6); } // cable trays
  for (let z = 2; z > -42; z -= 0.4) R.seg([-0.95, 2.5, z], [0.95, 2.5, z], C.blue, 0.18); // aisle roof (containment)
  for (let z = 1; z > -42; z -= 2.2) for (const sd of [-1, 1]) R.dot([sd * 2.5, 3.4, z], C.white, 1.8);
  R.build(s, null, { spacing: 0.05, lineW: 1.2, dotW: 1.3 });
  const trays = [-1, 1].map(sd => [[sd * 0.95, 2.55, -42], [sd * 0.95, 2.55, 2]]);
  flows(s, trays.concat(trays.map(p => p.slice().reverse())), { count: 40, trail: 9, speed: 6, size: 0.05, spacing: 0.1, color: C.cyan, head: C.white, k: 3, seed: 2204, w: 0.4 });

  /* ---- the AI chip floating at the end of the aisle ---- */
  const CG = new THREE.Group(); CG.position.set(0, 1.7, -24); s.add(CG); const Cb = new Bag(2205), S = 0.9;
  Cb.poly([[-S, -S, 0], [S, -S, 0], [S, S, 0], [-S, S, 0], [-S, -S, 0]], C.gold, 1.6); Cb.poly([[-S * 0.62, -S * 0.62, 0.02], [S * 0.62, -S * 0.62, 0.02], [S * 0.62, S * 0.62, 0.02], [-S * 0.62, S * 0.62, 0.02], [-S * 0.62, -S * 0.62, 0.02]], C.white, 1.6);
  for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) Cb.poly([[-0.5 + i * 0.26, -0.5 + j * 0.26, 0.03], [-0.3 + i * 0.26, -0.5 + j * 0.26, 0.03], [-0.3 + i * 0.26, -0.3 + j * 0.26, 0.03], [-0.5 + i * 0.26, -0.3 + j * 0.26, 0.03], [-0.5 + i * 0.26, -0.5 + j * 0.26, 0.03]], C.cyan, 1.2);
  for (let k = 0; k < 14; k++) for (const [ux, uy, dx, dy] of [[1, 0, 0, 1], [-1, 0, 0, 1], [0, 1, 1, 0], [0, -1, 1, 0]]) { const o = -S + 0.1 + k * (2 * S - 0.2) / 13; Cb.seg([ux * S + dx * o, uy * S + dy * o, 0], [ux * (S + 0.35) + dx * o, uy * (S + 0.35) + dy * o, 0], C.gold, 0.8); }
  for (const rr of [1.6, 2.1]) Cb.poly(vring([0, 0, -0.1], rr, 80), C.cyan, 0.5);
  Cb.build(s, CG, { spacing: 0.025, lineW: 2.2, dotW: 2.0 });
  const beams = []; for (let k = 0; k < 8; k++) { const sd = k % 2 ? 1 : -1, z = -6 - k * 2.2; beams.push([[sd * 1.0, 1.2 + (k % 3) * 0.4, z], [sd * 0.5, 1.5, (z - 24) / 2], [0, 1.7, -23.8]]); }
  flows(s, beams, { count: 16, trail: 8, speed: 3, size: 0.05, spacing: 0.1, color: C.gold, head: C.white, k: 3, seed: 2206, sample: false });

  s.ups.push((t, dt, lt) => { CG.rotation.y = Math.sin(lt * 0.3) * 0.4; CG.position.y = 1.7 + Math.sin(t * 0.7) * 0.08; });
  s.cam = { t: [0.0, 1.55, -10], yaw: -0.04, pitch: 0.02, dist: 12.5, sway: 0.025, distP: 1.0, tP: [0, 1.6, -10] };
  s.sky = { star: 0.25, band: 0.2, ang: -0.45, bx: -0.3, bw: 0.1, by: 0.32, band1: '#1A2A5A', band2: '#2A3A6A', hz: '#0A1830', hzK: 0.6, hzY: 0.5, top: '#020308' };
  return s;
}
