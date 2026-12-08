// Fertilizer & Agrochemicals: a fertiliser plant — a tall prilling tower, ammonia storage spheres, a reformer and a
// granule store dome — feeding rows of green crops that stretch away under the stars.
import * as THREE from 'three';
import { Scn, Bag, C, rng, flows, plume, bez, mix, V, ring } from '../kit.js';
import { ground, hills, column, truss, lattice, cylDots, sphereDots } from './props.js';

export default function buildFert() {
  const s = new Scn('fert'), r = rng(1601);
  const L = new Bag(1602); ground(L, -50, 40, -44, -6, 0.6, 0.24); hills(L, [[-48, 1.0, 2.4, 0.6, 9]]); L.build(s, null, { spacing: 0.25, dotW: 0.3, lineW: 0.4 });

  /* ---- crop rows in front (green), gently rolling ---- */
  const F = new Bag(1603);
  for (let z = -5; z <= 12; z += 0.5) { const pts = []; for (let x = -40; x <= 34; x += 0.5) { const y = 0.12 + Math.sin(x * 0.15 + z * 0.3) * 0.25 + 0.25; pts.push([x, y, z]); if (r() < 0.55) F.dot([x + r() * 0.3, y + 0.12 + r() * 0.15, z], r() < 0.85 ? C.green : C.gold, 0.6 + r() * 0.6); } F.poly(pts, C.green, 0.28); }
  F.build(s, null, { spacing: 0.25, dotW: 0.9, lineW: 0.5 });

  /* ---- the plant ---- */
  const P = new Bag(1604), PT = [5.0, 0, -10];
  cylDots(P, PT, 1.25, 15, 3200, C.ice, 0.65, 'y', [0.4, 0.4, 1]); for (let y = 0; y <= 15; y += 2.5) P.poly(ring([PT[0], y, PT[2]], 1.27, 48), C.gold, y === 15 ? 1.6 : 0.7);
  P.boxEdges([PT[0], 16, PT[2]], [2.0, 2.0, 2.0], C.gold, 1.1); P.dot([PT[0], 17.3, PT[2]], C.red, 4);
  for (let i = 0; i < 40; i++) P.dot([PT[0] + (r() - 0.5) * 1.6, 0.2 + r() * 14.6, PT[2] + 1.3], C.white, 2.2); // lit windows up the tower
  for (const [x, z] of [[10.5, -7.5], [12.8, -8.4], [10.8, -10.4]]) { const c = [x, 1.4, z]; sphereDots(P, c, 1.2, 600, C.ice, 0.85, 0, [0.3, 0.6, 1]); P.poly(ring(c, 1.22, 40), C.gold, 1.3); for (const a of [0.7, 2.3, 3.9, 5.5]) P.seg([c[0] + Math.cos(a), 0, c[2] + Math.sin(a)], [c[0] + Math.cos(a), 1.0, c[2] + Math.sin(a)], C.blue, 0.7); }
  for (const [x, z, R, h] of [[0.5, -12.5, 0.5, 7], [1.8, -11.8, 0.4, 5.5]]) column(P, [x, 0, z], R, h);
  P.boxEdges([-3.5, 1.6, -11], [4.0, 3.2, 2.2], C.blue, 0.9); for (let k = 0; k < 6; k++) { P.seg([-5.2 + k * 0.7, 3.2, -11], [-5.2 + k * 0.7, 6.4, -11], C.ice, 0.7); P.dot([-5.2 + k * 0.7, 6.5, -11], C.amber, 2.6); } // reformer stacks
  for (let i = 0; i < 1500; i++) { const u = r() * 2 - 1, a = r() * Math.PI; P.dot([15.5 + Math.cos(a) * 2.6 * Math.sqrt(1 - u * u) * (u > -0.2 ? 1 : 1), Math.abs(Math.sin(a)) * 2.4 * Math.sqrt(1 - u * u), -13 + u * 3], C.gold, 0.55); } // granule store dome
  for (const y of [1.6, 2.0]) P.poly([[-3.5, y, -10], [0.5, y, -11.5], [5, y, -9], [10.5, y, -7.5], [15.5, y, -11]], C.gold, 0.7);
  P.build(s, null, { spacing: 0.05, lineW: 1.4, dotW: 1.3 });
  plume(s, [PT[0], 17.1, PT[2]], { count: 900, h: 5, rad: 0.5, rate: 0.05, size: 0.08, grow: 1.6, wind: [0.4, 0], c1: C.ice, c2: C.blue, k: 0.35, seed: 1605, w: 0.3 });

  /* ---- fertiliser travelling out to the fields ---- */
  const lanes = [bez([15.5, 0.3, -10], [8, 0.4, 0], [-10, 0.6, 6], 40), bez([5, 0.3, -9], [-6, 0.4, -4], [-30, 0.6, 4], 40), bez([12, 0.3, -8], [20, 0.4, 2], [30, 0.6, 8], 40)];
  flows(s, lanes, { count: 20, trail: 8, speed: 3, size: 0.09, spacing: 0.15, color: C.gold, head: C.white, k: 3, seed: 1606, w: 0.3 });

  s.cam = { t: [5.6, 7.2, -7.5], yaw: 0.1, pitch: 0.1, dist: 41, sway: 0.04, distP: 1.3, tP: [5.2, 5.6, -7.5] };
  s.sky = { star: 1.1, band: 0.6, ang: -0.5, bx: -0.3, bw: 0.11, by: 0.3, band1: '#2A4F9A', band2: '#B08A48', hz: '#12305E', hzK: 0.45, hzY: 0.55, top: '#03050C' };
  return s;
}
