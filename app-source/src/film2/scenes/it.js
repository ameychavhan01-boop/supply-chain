// IT Services: a turning "cloud" of connected nodes floating over a glass tech campus; beams of data rise from the
// offices into the cloud, and arcs carry the work out to clients around the world.
import * as THREE from 'three';
import { Scn, Bag, C, rng, flows, bez, mix, V, ring } from '../kit.js';
import { ground, hills, building, city, sphereDots } from './props.js';

export default function buildIT() {
  const s = new Scn('it'), r = rng(1001);
  const L = new Bag(1002); ground(L, -50, 40, -44, 12, 0.55, 0.28); hills(L, [[-48, 1.0, 2.2, 0.6, 1]]); L.build(s, null, { spacing: 0.25, dotW: 0.3, lineW: 0.4 });

  /* ---- the campus ---- */
  const B = new Bag(1003), roofs = [];
  for (const [x, z, w, h, d, fin] of [[2.5, -7, 4.5, 1.8, 2.6, 18], [8.2, -8.5, 3.6, 2.4, 3.0, 14], [5.2, -12.5, 2.4, 8.4, 2.4, 10], [11.5, -13.5, 3.0, 3.4, 3.0, 12], [-2.2, -11, 3.4, 2.2, 2.6, 12], [9.0, -18, 2.2, 6.2, 2.2, 8]]) {
    building(B, [x, 0, z], w, h, d, { tint: C.white, fins: fin, p: 0.6, ek: 0.65, floor: 0.4 }); roofs.push([x, h, z]); }
  for (let i = 0; i < 600; i++) { const a = r() * 6.283, q = 2 + r() * 6; B.dot([5 + Math.cos(a) * q * 1.4, 0.04, -10 + Math.sin(a) * q * 0.8], C.green, 0.4); } // green campus grounds
  B.build(s, null, { spacing: 0.07, quadW: 1.0 });
  const Ct = new Bag(1009); city(Ct, -40, 22, -24, -36, { core: [-6, -30], hmax: 3.4, R: 12 }); Ct.build(s, null, { spacing: 0.12, quadW: 0.3, dotW: 0.3, lineW: 0.3 });

  /* ---- the cloud: nodes on a sphere, linked to near neighbours, turning ---- */
  const CG = new THREE.Group(); CG.position.set(6.0, 10.4, -10.5); s.add(CG);
  const Cb = new Bag(1004), N = 90, Rc = 3.4, P = [], GA = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < N; i++) { const y = 1 - 2 * (i + 0.5) / N, q = Math.sqrt(1 - y * y), a = i * GA; P.push([Math.cos(a) * q * Rc, y * Rc * 0.7, Math.sin(a) * q * Rc]); }
  for (let i = 0; i < N; i++) { const d = P.map((p, j) => [V.len(V.sub(p, P[i])), j]).sort((a, b) => a[0] - b[0]); for (let k = 1; k <= 3; k++) if (d[k][1] > i) Cb.seg(P[i], P[d[k][1]], C.blue, 0.7); }
  P.forEach((p, i) => sphereDots(Cb, p, i % 7 === 0 ? 0.16 : 0.08, i % 7 === 0 ? 40 : 12, i % 7 === 0 ? C.gold : C.ice, 1.5));
  for (let i = 0; i < 1400; i++) { const u = r() * 2 - 1, a = r() * 6.283, q = Math.sqrt(1 - u * u), rr = Rc * (0.3 + r() * 0.6); Cb.dot([Math.cos(a) * q * rr, u * rr * 0.7, Math.sin(a) * q * rr], C.deep, 0.6); }
  Cb.build(s, CG, { spacing: 0.06, lineW: 1.4, dotW: 1.2 });
  // data beams from the roofs up into the cloud
  const beams = roofs.map(p => [[p[0], p[1], p[2]], [p[0] * 0.6 + 6 * 0.4, (p[1] + 8.6) / 2, p[2] * 0.6 - 10.5 * 0.4], [6 + (p[0] - 6) * 0.3, 8.2, -10.5 + (p[2] + 10.5) * 0.3]]).map(q => bez(q[0], q[1], q[2], 24));
  const Bm = new Bag(1005); beams.forEach(p => Bm.poly(p, C.cyan, 0.35)); Bm.build(s, null, { spacing: 0.1, lineW: 0.4 });
  flows(s, beams, { count: 24, trail: 7, speed: 2.6, size: 0.08, spacing: 0.12, color: C.cyan, head: C.white, k: 3, seed: 1006, w: 0.3 });
  // arcs out to the world
  const arcs = []; for (let k = 0; k < 7; k++) { const tx = -40 + k * 13 + r() * 4, tz = -40 - r() * 6; arcs.push(bez([6, 11, -10.5], [(6 + tx) / 2, 16 + r() * 4, (-10.5 + tz) / 2], [tx, 0.5, tz], 40)); }
  const Ab = new Bag(1007); arcs.forEach(p => Ab.poly(p, C.gold, 0.35)); Ab.build(s, null, { spacing: 0.15, lineW: 0.35 });
  flows(s, arcs, { count: 20, trail: 8, speed: 4, size: 0.09, spacing: 0.16, color: C.gold, head: C.white, k: 3, seed: 1008, w: 0.3 });

  s.ups.push((t, dt, lt) => { CG.rotation.y = lt * 0.07; });
  s.cam = { t: [4.6, 5.4, -9], yaw: 0.08, pitch: 0.06, dist: 29, sway: 0.04, distP: 1.3, tP: [5.0, 5.6, -9] };
  s.sky = { star: 1.1, band: 0.6, ang: -0.5, bx: -0.3, bw: 0.11, by: 0.3, band1: '#2A4F9A', band2: '#5A6AC8', hz: '#12305E', hzK: 0.45, hzY: 0.55, top: '#03050C' };
  return s;
}
