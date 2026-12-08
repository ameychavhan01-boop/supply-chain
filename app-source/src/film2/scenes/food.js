// Food & FMCG: a huge circular farm field with a turning irrigation arm (center pivot), patchwork fields of crop rows,
// tall grain silos and a food plant, and trucks carrying food along glowing roads to the city.
import * as THREE from 'three';
import { Scn, Bag, C, rng, flows, plume, bez, mix, V, ring } from '../kit.js';
import { ground, hills, silo, building, city, truss, cylDots } from './props.js';

export default function buildFood() {
  const s = new Scn('food'), r = rng(801);
  const L = new Bag(802); ground(L, -50, 40, -44, 12, 0.6, 0.22); hills(L, [[-46, 1.0, 2.4, 0.7, 6], [-58, 2.0, 4.0, 0.45, 2]]); L.build(s, null, { spacing: 0.25, dotW: 0.3, lineW: 0.4 });

  /* ---- the circular field + pivot arm ---- */
  const P = [1.5, 0, -5.5], R = 7.5, F = new Bag(803);
  for (let rr = 0.5; rr <= R; rr += 0.2) { const n = Math.round(rr * 46), crop = rr < R * 0.55 ? C.green : mix(C.green, C.gold, 0.6); for (let k = 0; k < n; k++) { const a = k / n * 6.283 + r() * 0.02; F.dot([P[0] + Math.cos(a) * rr, 0.06 + r() * 0.08, P[2] + Math.sin(a) * rr], crop, 1.0 + r() * 0.6); } }
  F.poly(ring(P, R, 160), C.gold, 1.0); F.poly(ring(P, R + 0.25, 160), C.blue, 0.5);
  // patchwork fields around (rows of crops), some under the words on the left
  for (const [x0, z0, w, d, ang, colr] of [[-14, -2, 8, 6, 0.1, C.gold], [-15, -10, 9, 6, 0.2, C.green], [10, -1, 7, 5, -0.15, C.gold], [11, -16, 8, 6, 0.05, C.green], [-6, -16, 7, 5, -0.1, C.gold]]) {
    for (let u = 0; u <= w; u += 0.35) { const pts = []; for (let v = 0; v <= d; v += 0.5) pts.push(V.add([x0, 0.05, z0], V.rotY([u, 0, -v], ang))); F.poly(pts, colr, 0.35); }
    const c4 = [[0, 0], [w, 0], [w, d], [0, d]].map(q => V.add([x0, 0.05, z0], V.rotY([q[0], 0, -q[1]], ang))); F.poly(c4, C.blue, 0.4, 1, true);
  }
  F.build(s, null, { spacing: 0.18, dotW: 2.2, lineW: 0.5 });
  const AG = new THREE.Group(); AG.position.set(P[0], 0, P[2]); s.add(AG); const A = new Bag(804);
  A.poly(ring([0, 0, 0], 0.3, 20, 1.6), C.ice, 1.2); A.seg([0, 0, 0], [0, 1.9, 0], C.ice, 1.2);
  for (let k = 0; k < 6; k++) { const x0 = k * R / 6, x1 = (k + 1) * R / 6; truss(A, [x0, 1.6, 0], [x1, 1.6, 0], 0.16, C.ice, 0.9, 4); A.seg([x1, 0, 0.35], [x1, 1.5, 0], C.blue, 0.8); A.seg([x1, 0, -0.35], [x1, 1.5, 0], C.blue, 0.8); A.poly([[x1 - 0.25, 0.25, 0.4], [x1 + 0.25, 0.25, 0.4]], C.gold, 1); }
  for (let x = 0.3; x < R; x += 0.35) for (let y = 0.2; y < 1.5; y += 0.25) if (r() < 0.6) A.dot([x + (r() - 0.5) * 0.1, y, (r() - 0.5) * 0.25], C.cyan, 0.7); // water spray
  A.build(s, AG, { spacing: 0.05, dotW: 1.5, lineW: 1.5 });

  /* ---- silos + food plant ---- */
  const S = new Bag(805);
  for (const [x, z] of [[9.0, -8.6], [11.0, -9.2], [13.0, -9.8], [10.0, -11.2], [12.0, -11.8]]) silo(S, [x, 0, z], 0.95, 5.2, C.gold);
  truss(S, [9, 6.2, -8.6], [13, 6.2, -9.8], 0.15, C.ice, 0.8, 8);
  building(S, [7.5, 0, -13.5], 4.2, 2.6, 2.6, { tint: C.white, p: 0.6, ek: 0.6 }); building(S, [5.0, 0, -15.5], 2.2, 4.0, 2.2, { p: 0.5 });
  S.build(s, null, { spacing: 0.06, dotW: 1.4, lineW: 1.4 });
  plume(s, [5.0, 4.1, -15.5], { count: 500, h: 3, rad: 0.2, rate: 0.06, size: 0.06, grow: 2, wind: [0.4, 0], c1: C.ice, c2: C.blue, k: 0.25, seed: 806, w: 0.3 });

  /* ---- city + food routes ---- */
  const Ct = new Bag(807); for (let i = 0; i < 700; i++) Ct.dot([-44 + r() * 40, 0.1 + Math.pow(r(), 3) * 2, -30 - r() * 10], r() < 0.7 ? C.warm : C.white, 0.6 + r()); Ct.build(s, null, { dotW: 0.4 });
  const roads = [bez([9, 0.05, -12], [-2, 0.05, -18], [-18, 0.05, -24], 40), bez([12, 0.05, -13], [4, 0.05, -26], [-30, 0.05, -25], 40), bez([7, 0.05, -12], [-10, 0.05, -12], [-36, 0.05, -23], 40)];
  const Rb = new Bag(808); roads.forEach(p => { for (let i = 0; i < p.length - 1; i += 2) Rb.seg(p[i], p[i + 1], C.blue, 0.45); }); Rb.build(s, null, { spacing: 0.15, lineW: 0.35 });
  flows(s, roads, { count: 18, trail: 6, speed: 3.0, size: 0.09, spacing: 0.15, color: C.gold, head: C.white, k: 3, seed: 809, w: 0.3 });

  s.ups.push((t, dt, lt) => { AG.rotation.y = -0.6 - lt * 0.06; });
  s.cam = { t: [5.6, 1.8, -7], yaw: 0.12, pitch: 0.3, dist: 26, sway: 0.04, distP: 1.3, tP: [3.0, 1.6, -7] };
  s.sky = { star: 1.05, band: 0.55, ang: -0.45, bx: -0.3, bw: 0.11, by: 0.32, band1: '#2A4F9A', band2: '#B08A48', hz: '#14305E', hzK: 0.45, hzY: 0.55, top: '#03050C' };
  return s;
}
