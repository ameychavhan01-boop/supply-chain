// Construction & Real Estate: a skyscraper rising floor by floor (top floors still a steel skeleton) with a tower crane,
// a cable-stayed bridge over the water in front, and finished lit towers behind.
import * as THREE from 'three';
import { Scn, Bag, C, rng, flows, bez, mix, V, ring } from '../kit.js';
import { ground, building, city, towerCrane, lattice } from './props.js';
import { seaDots } from '../kit.js';

export default function buildConstruction() {
  const s = new Scn('construction'), r = rng(901);
  const L = new Bag(902); ground(L, -50, 40, -44, -4, 0.55, 0.28); L.build(s, null, { dotW: 0.3 });
  seaDots(s, [-40, 34, -3, 14], 0.4, { seed: 903, w: 0.15 });

  /* ---- the rising tower ---- */
  const T = new Bag(904), X = 6.5, Z = -11, Wt = 3.2, floors = 22, fh = 0.62, built = 15;
  for (let f = 0; f <= floors; f++) { const y = f * fh, done = f < built;
    const c4 = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(q => [X + q[0] * Wt / 2, y, Z + q[1] * Wt / 2]); T.poly(c4, done ? C.ice : C.gold, done ? 0.7 : 1.2, 1, true);
    if (done) for (let u = -Wt / 2 + 0.15; u < Wt / 2; u += 0.22) { if (r() < 0.62) T.quad([X + u, y + fh * 0.5, Z + Wt / 2 + 0.01], [0.06, 0, 0], [0, 0.12, 0], r() < 0.8 ? C.warm : C.white, 0.8 + r()); if (r() < 0.45) T.quad([X + Wt / 2 + 0.01, y + fh * 0.5, Z + u], [0, 0, 0.06], [0, 0.12, 0], C.warm, 0.6 + r()); }
    else { for (const q of [[-1, -1], [1, -1], [1, 1], [-1, 1], [0, -1], [0, 1], [-1, 0], [1, 0]]) if (f < floors) T.seg([X + q[0] * Wt / 2, y, Z + q[1] * Wt / 2], [X + q[0] * Wt / 2, y + fh, Z + q[1] * Wt / 2], C.gold, 1.0);
      for (let k = 0; k < 8; k++) T.dot([X + (r() - 0.5) * Wt, y + 0.05, Z + (r() - 0.5) * Wt], C.amber, 2.4); } // work lights
  }
  T.boxEdges([X, floors * fh / 2, Z], [1.2, floors * fh, 1.2], C.blue, 0.5); // concrete core
  towerCrane(T, [X - 2.6, 0, Z + 0.4], floors * fh + 3.2, 7.5, -0.45, C.gold);
  T.build(s, null, { spacing: 0.05, quadW: 1.6, lineW: 1.6, dotW: 1.4 });

  /* ---- finished towers + city behind ---- */
  const B = new Bag(905);
  for (const [x, z, w, h] of [[11.5, -15, 2.4, 10], [1.8, -16, 2.2, 8.5], [-2.6, -19, 2.6, 11], [15, -19, 2.2, 7.5], [-7, -15, 2.0, 6.5]]) building(B, [x, 0, z], w, h, w, { tint: C.white, fins: 8, p: 0.6, mast: 1.0, ek: 0.5 });
  B.build(s, null, { spacing: 0.08, quadW: 0.8, lineW: 0.7 });
  const Ct = new Bag(908); city(Ct, -40, 20, -24, -36, { core: [-12, -30], hmax: 4, R: 12 }); Ct.build(s, null, { spacing: 0.12, quadW: 0.3, dotW: 0.3, lineW: 0.3 });

  /* ---- cable-stayed bridge over the water ---- */
  const Br = new Bag(906), Y = 1.4, Zb = 1.0, px = 1.5, PH = 9;
  for (const dz of [-0.6, 0.6]) Br.seg([-30, Y, Zb + dz], [24, Y, Zb + dz], C.gold, 1.2);
  for (let x = -30; x < 24; x += 0.5) Br.dot([x, Y + 0.05, Zb], C.warm, 1.8); // deck lights
  Br.poly([[px - 0.9, 0, Zb], [px, PH, Zb], [px + 0.9, 0, Zb]], C.ice, 1.4); Br.seg([px - 0.45, Y + 1.6, Zb], [px + 0.45, Y + 1.6, Zb], C.ice, 1.0);
  for (let k = 1; k <= 12; k++) { const top = [px, PH - k * 0.2, Zb]; for (const sd of [-1, 1]) Br.seg(top, [px + sd * k * 1.6, Y, Zb], C.ice, 0.7); }
  Br.dot([px, PH + 0.1, Zb], C.red, 3.5);
  for (const x of [-22, -12, 14]) Br.seg([x, 0, Zb], [x, Y, Zb], C.blue, 0.8);
  Br.build(s, null, { spacing: 0.06, lineW: 1.3, dotW: 1.3 });
  flows(s, [[[-30, Y + 0.08, Zb - 0.3], [24, Y + 0.08, Zb - 0.3]], [[24, Y + 0.08, Zb + 0.3], [-30, Y + 0.08, Zb + 0.3]]], { count: 16, trail: 6, speed: 4, size: 0.08, spacing: 0.14, color: C.white, head: C.white, k: 2.6, seed: 907, w: 0.3 });

  s.cam = { t: [6.0, 5.4, -7], yaw: 0.08, pitch: 0.07, dist: 37, sway: 0.04, distP: 1.3, tP: [4.2, 5.2, -7] };
  s.sky = { star: 1.0, band: 0.55, ang: -0.5, bx: -0.3, bw: 0.1, by: 0.32, band1: '#2A4F9A', band2: '#A8804A', hz: '#14305E', hzK: 0.45, hzY: 0.55, top: '#03050C' };
  return s;
}
