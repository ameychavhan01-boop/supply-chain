// Banks & Finance: a financial district at night, a giant vault door standing in front, a floating 3D market chart
// above the towers, and payments travelling as light between the buildings.
import * as THREE from 'three';
import { Scn, Bag, C, rng, flows, bez, mix, V, ring } from '../kit.js';
import { ground, building, city, vring, cylDots } from './props.js';

export default function buildBanks() {
  const s = new Scn('banks'), r = rng(301);
  const L = new Bag(302); ground(L, -50, 40, -40, 10, 0.55, 0.3); L.build(s, null, { dotW: 0.3 });

  /* ---- the district: tall glass towers (right) and a wider city behind ---- */
  const T = new Bag(303), tops = [];
  for (const [x, z, w, h, d] of [[7.5, -10, 2.0, 11, 2.0], [10.6, -13, 1.7, 8.5, 1.7], [4.6, -14, 1.6, 9.5, 1.6], [13.2, -9, 1.5, 6.5, 1.5], [1.6, -11.5, 1.4, 6.2, 1.4], [-1.6, -15, 1.6, 7.6, 1.6], [9.2, -17.5, 2.2, 12.5, 2.2]]) {
    building(T, [x, 0, z], w, h, d, { tint: h > 9 ? C.white : C.warm, fins: Math.round(w * 4), p: 0.55, mast: 1.2, ek: 0.55, floor: 0.3 }); tops.push([x, h, z]);
  }
  city(T, -30, 16, -19, -30, { core: [-8, -24], hmax: 3.5, R: 10, grid: 1.8 });
  T.build(s, null, { spacing: 0.07, quadW: 1.2 });
  // payments: arcs from tower to tower
  const arcs = []; for (let i = 0; i < tops.length; i++) for (let j = i + 1; j < tops.length; j++) if (r() < 0.55) { const a = tops[i], b = tops[j], m = [(a[0] + b[0]) / 2, Math.max(a[1], b[1]) + 2.2, (a[2] + b[2]) / 2]; arcs.push(bez(a, m, b, 28)); }
  const A = new Bag(304); arcs.forEach(p => A.poly(p, C.blue, 0.35)); A.build(s, null, { spacing: 0.12, lineW: 0.5 });
  flows(s, arcs, { count: 36, trail: 8, speed: 3.0, size: 0.09, spacing: 0.15, color: C.gold, head: C.white, k: 3.2, seed: 305, w: 0.4 });

  /* ---- a floating market chart (3D candles + trend line) over the city ---- */
  const H = new Bag(306), cx = -7.5, cz = -7, base = 4.4; let v = 1.0; const line = [];
  for (let i = 0; i < 22; i++) {
    const x = cx + i * 0.42, o = v, cl = Math.max(0.3, v + (r() - 0.38) * 0.7), hi = Math.max(o, cl) + r() * 0.3, lo = Math.min(o, cl) - r() * 0.3, up = cl >= o, colr = up ? C.gold : C.blue;
    const y0 = base + Math.min(o, cl), y1 = base + Math.max(o, cl); H.boxEdges([x, (y0 + y1) / 2, cz], [0.22, Math.max(0.06, y1 - y0), 0.22], colr, 1.0);
    for (let k = 0; k < 18; k++) H.dot([x + (r() - 0.5) * 0.2, y0 + r() * (y1 - y0), cz + 0.11], colr, 1.4);
    H.seg([x, base + lo, cz], [x, y0, cz], colr, 0.7); H.seg([x, y1, cz], [x, base + hi, cz], colr, 0.7);
    line.push([x, base + cl + 0.9, cz]); v = cl;
  }
  for (let i = 0; i < line.length - 1; i++) H.seg(line[i], line[i + 1], C.white, 1.2);
  for (let x = cx - 0.3; x < cx + 9.3; x += 0.6) H.seg([x, base - 0.2, cz], [x + 0.3, base - 0.2, cz], C.blue, 0.4);
  for (let y = 0; y < 4; y += 1) H.seg([cx - 0.3, base + y, cz - 0.2], [cx + 9.2, base + y, cz - 0.2], C.deep, 0.35);
  H.build(s, null, { spacing: 0.05 });
  flows(s, [line], { count: 5, trail: 10, speed: 2.2, size: 0.1, spacing: 0.12, color: C.gold, head: C.white, k: 3.6, seed: 307, sample: false });

  /* ---- the vault door, standing on the plaza ---- */
  const VG = new THREE.Group(); VG.position.set(4.2, 3.0, -2.5); VG.rotation.y = -0.38; s.add(VG);
  const Vb = new Bag(308), R = 2.9;
  for (const [rr, colr, kk] of [[R, C.gold, 2.0], [R * 0.96, C.gold, 1.2], [R * 0.93, C.gold, 1.1], [R * 0.78, C.ice, 1.2], [R * 0.52, C.blue, 1.4], [R * 0.2, C.white, 1.6]]) Vb.poly(vring([0, 0, 0], rr, 96), colr, kk);
  for (let k = 0; k < 24; k++) { const a = k / 24 * 6.283; Vb.seg([Math.cos(a) * R * 0.93, Math.sin(a) * R * 0.93, 0], [Math.cos(a) * R, Math.sin(a) * R, 0], C.gold, 1.0); }
  for (let k = 0; k < 12; k++) { const a = k / 12 * 6.283; for (let q = 0; q < 10; q++) Vb.dot([Math.cos(a) * (R * 0.85), Math.sin(a) * (R * 0.85), 0.05 + q * 0.03], C.white, 1.8); } // locking bolts
  cylDots(Vb, [0, 0, -0.6], R, 0.6, 1400, C.gold, 0.5, 'z');
  Vb.build(s, VG, { spacing: 0.04 });
  const wheel = new THREE.Group(); VG.add(wheel); const Wb = new Bag(309);
  for (let k = 0; k < 5; k++) { const a = k / 5 * 6.283; Wb.seg([0, 0, 0.12], [Math.cos(a) * R * 0.5, Math.sin(a) * R * 0.5, 0.12], C.gold, 1.4); Wb.dot([Math.cos(a) * R * 0.52, Math.sin(a) * R * 0.52, 0.14], C.white, 3); }
  for (let k = 0; k < 60; k++) { const a = k / 60 * 6.283; Wb.dot([Math.cos(a) * R * 0.33, Math.sin(a) * R * 0.33, 0.13], k % 5 ? C.gold : C.white, k % 5 ? 0.9 : 2.2); } // the dial
  Wb.build(s, wheel, { spacing: 0.04 });
  const Fl = new Bag(310); for (let i = 0; i < 400; i++) { const a = r() * 6.283, q = Math.sqrt(r()) * 4.2; Fl.dot([4.2 + Math.cos(a) * q, 0.03, -1.6 + Math.sin(a) * q * 0.6], C.gold, 0.6 * (1 - q / 4.2) + 0.2); } Fl.build(s, null, { dotW: 0.4 });

  s.ups.push((t, dt, lt) => { wheel.rotation.z = Math.sin(lt * 0.25) * 0.6; });
  s.cam = { t: [3.0, 3.4, -6], yaw: 0.1, pitch: 0.1, dist: 30, sway: 0.04, distP: 1.25, tP: [2.8, 4.2, -6] };
  s.sky = { star: 1.0, band: 0.55, ang: -0.55, bx: -0.3, bw: 0.1, by: 0.32, band1: '#2A4F9A', band2: '#A8804A', hz: '#13305F', hzK: 0.5, hzY: 0.5, top: '#03050C' };
  return s;
}
