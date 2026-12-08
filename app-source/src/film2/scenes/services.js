// Business Services: a glass office tower cut open to show floor after floor of desks and screens, in front of a glowing
// world map on the ground where India is lit and arcs carry the work out to clients worldwide.
import * as THREE from 'three';
import { Scn, Bag, C, rng, flows, bez, mix, V, ring, landDots, cityHeat } from '../kit.js';
import { ground } from './props.js';

export default function buildServices() {
  const s = new Scn('services'), r = rng(1801);
  const L = new Bag(1802); ground(L, -50, 40, -30, 12, 0.55, 0.26); L.build(s, null, { dotW: 0.3 });

  /* ---- a holographic world map on the ground behind (India lit), arcs rising to clients ---- */
  const MX = 0, MZ = -26, SX = 34 / 180, SZ = 14 / 90, mp = (lo, la) => [MX + lo * SX, 0.06, MZ - la * SZ];
  const Mb = new Bag(1803);
  for (const [lo, la] of landDots(1, 2)) { if (la < -58) continue; const h = cityHeat(lo, la), india = lo > 68 && lo < 90 && la > 7 && la < 34;
    Mb.dot(mp(lo, la), india ? C.gold : h > 0.05 ? mix(C.ice, C.gold, Math.min(1, h * 1.5)) : mix(C.blue, C.ice, 0.4), india ? 2.8 : 1.5 + h * 1.6); }
  for (let lo = -180; lo <= 180; lo += 30) Mb.seg(mp(lo, -58), mp(lo, 78), C.deep, 0.35); for (let la = -45; la <= 75; la += 30) Mb.seg(mp(-180, la), mp(180, la), C.deep, 0.35);
  Mb.build(s, null, { spacing: 0.25, dotW: 2.6, lineW: 0.4 });
  const IN = mp(78, 21), CL = [[-74, 40.7], [-0.1, 51.5], [8.7, 50.1], [139.7, 35.7], [151.2, -33.9], [55.3, 25.3], [103.8, 1.35], [-118.2, 34], [-46.6, -23.5], [18.4, -33.9]];
  const arcs = CL.map(c => { const B = mp(c[0], c[1]), d = V.len(V.sub(B, IN)); return bez(IN, [(IN[0] + B[0]) / 2, 2 + d * 0.32, (IN[2] + B[2]) / 2], B, 40); });
  const Ab = new Bag(1804); arcs.forEach(p => Ab.poly(p, C.gold, 0.6)); CL.forEach(c => Ab.dot(mp(c[0], c[1]), C.white, 3)); for (let i = 0; i < 160; i++) { const a = r() * 6.283, q = Math.sqrt(r()) * 1.2; Ab.dot([IN[0] + Math.cos(a) * q, 0.1, IN[2] + Math.sin(a) * q], C.gold, 2.2); }
  Ab.build(s, null, { spacing: 0.12, lineW: 1.0, dotW: 1.2 });
  flows(s, arcs, { count: 34, trail: 9, speed: 5, size: 0.12, spacing: 0.2, color: C.gold, head: C.white, k: 3.2, seed: 1805, w: 0.4 });

  /* ---- the office tower, cut open ---- */
  const T = new Bag(1806), X = 5.6, Z = -6, Wt = 3.6, D = 2.8, fl = 14, fh = 0.62;
  for (let f = 0; f <= fl; f++) { const y = f * fh;
    T.poly([[X - Wt / 2, y, Z - D / 2], [X + Wt / 2, y, Z - D / 2], [X + Wt / 2, y, Z + D / 2], [X - Wt / 2, y, Z + D / 2]], C.ice, f % 5 === 0 ? 1.2 : 0.6, 1, true);
    if (f < fl) for (let dx = -Wt / 2 + 0.35; dx < Wt / 2 - 0.2; dx += 0.55) for (let dz = -D / 2 + 0.4; dz < D / 2 - 0.2; dz += 0.6) { // desk + screen + person-light
      const c = [X + dx, y + 0.25, Z + dz]; T.seg([c[0] - 0.18, c[1], c[2]], [c[0] + 0.18, c[1], c[2]], C.gold, 0.8); if (r() < 0.8) T.dot([c[0], c[1] + 0.18, c[2] - 0.08], r() < 0.7 ? C.cyan : C.white, 1.8); }
  }
  for (const [dx, dz] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) T.seg([X + dx * Wt / 2, 0, Z + dz * D / 2], [X + dx * Wt / 2, fl * fh, Z + dz * D / 2], C.blue, 1.0);
  for (let x = X - Wt / 2; x <= X + Wt / 2 + 1e-6; x += Wt / 12) T.seg([x, 0, Z - D / 2], [x, fl * fh, Z - D / 2], C.blue, 0.35); // back glass fins
  T.seg([X, fl * fh, Z], [X, fl * fh + 1.6, Z], C.ice, 0.9); T.dot([X, fl * fh + 1.65, Z], C.red, 3.5);
  T.build(s, null, { spacing: 0.04, lineW: 1.4, dotW: 1.3 });
  // smaller towers beside
  const B = new Bag(1807); for (const [x, z, w, h] of [[10, -9, 2.2, 6], [1.2, -10, 2.0, 5], [13, -12, 2.0, 7.5], [-2.5, -13, 2.4, 4.4]]) { B.boxEdges([x, h / 2, z], [w, h, w], C.blue, 0.5); for (let y = 0.3; y < h; y += 0.34) for (let u = -w / 2 + 0.12; u < w / 2; u += 0.22) if (r() < 0.5) B.quad([x + u, y, z + w / 2 + 0.01], [0.05, 0, 0], [0, 0.07, 0], C.warm, 0.8 + r()); }
  B.build(s, null, { spacing: 0.07, quadW: 0.7 });

  s.cam = { t: [5.0, 2.6, -13], yaw: 0.08, pitch: 0.36, dist: 31, sway: 0.04, distP: 1.3, tP: [4.8, 4.6, -6] };
  s.sky = { star: 1.1, band: 0.5, ang: -0.5, bx: -0.3, bw: 0.1, by: 0.34, band1: '#2A4F9A', band2: '#A8804A', hz: '#0B1E3F', hzK: 0.2, hzY: 0.45, top: '#03050C' };
  return s;
}
