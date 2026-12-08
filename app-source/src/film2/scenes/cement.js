// Cement: a long rotary kiln glowing hot at its lower end, the tall preheater tower of cyclones, a row of cement silos,
// limestone quarry terraces behind, and trucks carrying cement out to building sites.
import * as THREE from 'three';
import { Scn, Bag, C, rng, flows, plume, bez, mix, V, ring } from '../kit.js';
import { ground, silo, lattice, truss, vring, cylDots } from './props.js';

export default function buildCement() {
  const s = new Scn('cement'), r = rng(1301);
  const L = new Bag(1302); ground(L, -50, 40, -44, 12, 0.55, 0.28); L.build(s, null, { dotW: 0.3 });

  /* ---- quarry terraces behind (stepped benches) ---- */
  const Q = new Bag(1303), qc = [-6, 0, -34];
  for (let k = 0; k < 7; k++) { const a = 16 - k * 1.9, b = 6 - k * 0.7, y = 7 - k * 1.0, pts = []; for (let i = 0; i <= 90; i++) { const t = Math.PI + i / 90 * Math.PI; pts.push([qc[0] + Math.cos(t) * a, y, qc[2] - Math.sin(t) * b * -1]); } Q.poly(pts, k % 2 ? C.gold : C.ice, 0.5); for (let i = 0; i < 200; i++) { const t = Math.PI + r() * Math.PI; Q.dot([qc[0] + Math.cos(t) * (a - r() * 1.6), y - r() * 0.9, qc[2] + Math.sin(t) * b], C.deep, 0.55); } }
  Q.build(s, null, { spacing: 0.15, dotW: 0.5, lineW: 0.6 });

  /* ---- the kiln (inclined, turning) ---- */
  const A = [0.5, 1.7, -3.2], B = [12.5, 3.4, -6.6], ax = V.norm(V.sub(B, A)), len = V.len(V.sub(B, A));
  const KG = new THREE.Group(); KG.position.set(A[0], A[1], A[2]); KG.quaternion.setFromUnitVectors(new THREE.Vector3(1, 0, 0), new THREE.Vector3(...ax)); s.add(KG);
  const K = new Bag(1304), R = 1.05;
  cylDots(K, [0, 0, 0], R, len, 3600, C.ice, 0.6, 'x', [0, 0.7, 0.7]);
  for (let x = 0; x <= len; x += 0.9) K.poly(vring([x, 0, 0], R, 40, 'x'), C.blue, 0.45);
  for (const x of [1.2, len * 0.45, len * 0.85]) { K.poly(vring([x, 0, 0], R + 0.18, 48, 'x'), C.gold, 1.4); K.poly(vring([x + 0.3, 0, 0], R + 0.18, 48, 'x'), C.gold, 0.9); }
  for (let i = 0; i < 700; i++) { const x = Math.pow(r(), 2) * len * 0.35, a = r() * 6.283, q = Math.sqrt(r()) * R * 0.9; K.dot([x, Math.cos(a) * q, Math.sin(a) * q], r() < 0.6 ? C.amber : C.gold, 1.4 + (1 - x / (len * 0.35)) * 2); } // the flame inside
  K.poly(vring([0, 0, 0], R, 40, 'x'), C.amber, 2.2);
  K.build(s, KG, { spacing: 0.05 });
  const Kp = new Bag(1305); for (const t of [0.1, 0.45, 0.85]) { const p = V.add(A, V.mul(ax, len * t)); lattice(Kp, [p[0], 0, p[2]], p[1] - R - 0.2, 0.5, 0.4, 3, C.blue, 0.7, 1, { g: 1 }); } Kp.build(s, null, { spacing: 0.06 });
  plume(s, [A[0] - 0.4, A[1], A[2]], { count: 500, h: 1.2, rad: 0.4, rate: 0.5, size: 0.04, grow: 1.4, wind: [-0.3, 0], c1: C.gold, c2: C.amber, k: 2.0, seed: 1306, w: 0.4 });

  /* ---- preheater tower ---- */
  const T = new Bag(1307), tx = 14.2, tz = -7.4;
  lattice(T, [tx, 0, tz], 13, 1.4, 1.2, 10, C.blue, 0.7, 1, { g: 1 });
  for (let k = 0; k < 4; k++) { const y = 3.8 + k * 2.4, cx = tx + (k % 2 ? 0.55 : -0.55), pts = []; T.poly(ring([cx, y + 1.0, tz], 0.75, 32), C.gold, 1.1);
    for (let a = 0; a < 6.283; a += 0.5) T.seg([cx + Math.cos(a) * 0.75, y + 1.0, tz + Math.sin(a) * 0.75], [cx + Math.cos(a) * 0.2, y - 0.4, tz + Math.sin(a) * 0.2], C.ice, 0.6); }
  T.seg([tx, 13, tz], [tx - 1.5, 16, tz], C.ice, 1.0); T.dot([tx, 13.2, tz], C.red, 3);
  T.build(s, null, { spacing: 0.06 });
  plume(s, [tx - 1.5, 16, tz], { count: 600, h: 4, rad: 0.25, rate: 0.06, size: 0.07, grow: 2, wind: [0.5, 0], c1: C.ice, c2: C.blue, k: 0.3, seed: 1308, w: 0.3 });

  /* ---- cement silos ---- */
  const S = new Bag(1309); for (let i = 0; i < 4; i++) silo(S, [-3.4 - i * 2.8, 0, -10 - i * 0.4], 1.2, 7 - i * 0.3, C.ice); truss(S, [-2.2, 7.6, -10], [-12.8, 7.2, -11.2], 0.16, C.gold, 0.8, 12); S.build(s, null, { spacing: 0.06 });
  const roads = [bez([-6, 0.05, -8], [-10, 0.05, 2], [-34, 0.05, 6], 40), bez([-9, 0.05, -9], [-22, 0.05, -4], [-40, 0.05, -18], 40)];
  const Rd = new Bag(1310); roads.forEach(p => { for (let i = 0; i < p.length - 1; i += 2) Rd.seg(p[i], p[i + 1], C.blue, 0.4); }); Rd.build(s, null, { spacing: 0.15, lineW: 0.35 });
  flows(s, roads, { count: 12, trail: 6, speed: 3, size: 0.09, spacing: 0.15, color: C.gold, head: C.white, k: 3, seed: 1311, w: 0.3 });

  s.ups.push((t, dt, lt) => { KG.rotateX(dt * 0.35); });
  s.cam = { t: [7.6, 5.4, -6.5], yaw: 0.16, pitch: 0.1, dist: 38, sway: 0.04, distP: 1.3, tP: [6.5, 4.6, -6.5] };
  s.sky = { star: 1.0, band: 0.5, ang: -0.45, bx: -0.3, bw: 0.1, by: 0.32, band1: '#2A4F9A', band2: '#B08048', hz: '#1E2A44', hzK: 0.45, hzY: 0.55, top: '#03050C' };
  return s;
}
