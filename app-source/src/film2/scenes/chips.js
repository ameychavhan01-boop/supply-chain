// Scene 1 — Chips: a processor on a glowing circuit floor, a silicon wafer standing behind it,
// the chip-printing machine (violet light beam) in the fab, and a data-centre aisle where the chips end up.
import * as THREE from 'three';
import { Scn, Bag, C, G, rng, flows, water, boxGeo, cylGeo, bez, mix, V, textDots, dust } from '../kit.js';

export default function buildChips() {
  const s = new Scn('chips'), r = rng(21);
  const B = new Bag(21);       // the floor: dots + circuit traces (kept out of the mirror)
  const paths = [], bluePaths = [];

  /* ---- glossy floor that mirrors everything ---- */
  water(s, 1200, 1200, { str: 0.55, streak: 0.012, rip: 0.12, tint: '#020409', res: 0.5 });
  for (let x = -16; x <= 16; x += 0.4) for (let z = -20; z <= 9; z += 0.4) { const d = Math.hypot(x, z * 1.2); if (d > 3.2) B.dot([x, 0.004, z], C.blue, 0.22 * Math.max(0.15, 1 - d / 18), 0.018, 0); }

  /* ---- circuit traces fanning out from the socket, with 45° bends like a real board ---- */
  const E = 2.75;
  for (const [dx, dz] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
    const ax = -dz, az = dx, n = dx < 0 ? 26 : 20;
    for (let i = 0; i < n; i++) {
      const t = ((i + 0.5) / n) * 2 - 1, sg = t < 0 ? -1 : 1, y = 0.006;
      const p0 = [dx * E + ax * t * 2.5, y, dz * E + az * t * 2.5];
      const o1 = 0.25 + Math.abs(t) * 0.6, p1 = [p0[0] + dx * o1, y, p0[2] + dz * o1];
      const b = 0.3 + Math.abs(t) * (1.2 + r() * 0.8), p2 = [p1[0] + (dx + ax * sg) * b, y, p1[2] + (dz + az * sg) * b];
      const L = (dx < 0 ? 5 : 2.5) + r() * (dx < 0 ? 9 : 6), p3 = [p2[0] + dx * L, y, p2[2] + dz * L];
      const pts = [p0, p1, p2, p3];
      if (r() < 0.45) { const b2 = 0.4 + r() * 1.2, sg2 = r() < 0.5 ? -1 : 1; pts.push([p3[0] + (dx + ax * sg2) * b2, y, p3[2] + (dz + az * sg2) * b2]); const q = pts[pts.length - 1]; pts.push([q[0] + dx * (1 + r() * 4), y, q[2] + dz * (1 + r() * 4)]); }
      const gold = r() < 0.68, c = gold ? C.gold : C.blue;
      B.poly(pts, c, gold ? 0.9 : 0.8, 1.1);
      const e = pts[pts.length - 1]; for (let k = 0; k < 10; k++) { const a = k / 10 * 6.283; B.dot([e[0] + Math.cos(a) * 0.07, y, e[2] + Math.sin(a) * 0.07], c, 1.3, 0.022); }
      B.dot(e, C.white, 2.2, 0.04, 0.4);
      (gold ? paths : bluePaths).push(pts);
    }
  }

  B.build(s, null, { spacing: 0.08, noRefl: true, dotW: 0.5, lineW: 0.6 });
  /* ---- the processor: socket, substrate, capacitors, and the open die with glowing cores ---- */
  const D = new Bag(22);
  D.body(boxGeo([0, 0.06, 0], [5.4, 0.12, 5.4]), 'sock', { base: '#05070B', rim: C.blue, rimK: 0.25 });
  D.boxEdges([0, 0.06, 0], [5.4, 0.12, 5.4], C.gold, 0.7, 1.2, 1.3);
  for (let i = 0; i < 64; i++) { const t = (i + 0.5) / 64 * 5.0 - 2.5; for (const [x, z] of [[t, 2.55], [t, -2.55], [2.55, t], [-2.55, t]]) D.dot([x, 0.125, z], C.gold, 1.0, 0.018); }
  D.body(boxGeo([0, 0.19, 0], [4.4, 0.14, 4.4]), 'sub', { base: '#070A10', rim: C.blue, rimK: 0.3 });
  D.boxEdges([0, 0.19, 0], [4.4, 0.14, 4.4], C.gold, 0.9, 1.3, 1.6);
  for (let i = 0; i < 40; i++) { const t = (i + 0.5) / 40 * 4.1 - 2.05; for (const [x, z] of [[t, 2.12], [t, -2.12], [2.12, t], [-2.12, t]]) D.dot([x, 0.262, z], C.gold, 0.8, 0.016); }
  for (let side = 0; side < 4; side++) for (let i = 0; i < 9; i++) { // small capacitors around the die
    const t = (i - 4) * 0.36, q = 1.62, x = [t, t, q, -q][side], z = [q, -q, t, -t][side], sx = side < 2 ? 0.2 : 0.1, sz = side < 2 ? 0.1 : 0.2;
    D.body(boxGeo([x, 0.3, z], [sx, 0.08, sz]), 'cap', { base: '#0A0C10', rim: C.white, rimK: 0.2 }); D.boxEdges([x, 0.3, z], [sx, 0.08, sz], C.white, 0.5, 0.8, 0.8);
    D.dot([x - (side < 2 ? sx / 2 : 0), 0.34, z - (side < 2 ? 0 : sz / 2)], C.gold, 1.2, 0.025); D.dot([x + (side < 2 ? sx / 2 : 0), 0.34, z + (side < 2 ? 0 : sz / 2)], C.gold, 1.2, 0.025);
  }
  const DY = 0.42; // top of the die
  D.body(boxGeo([0, 0.34, 0], [2.6, 0.16, 2.6]), 'die', { base: '#04060C', rim: C.blue, rimK: 0.6 });
  D.boxEdges([0, 0.34, 0], [2.6, 0.16, 2.6], C.white, 0.9, 1.4, 1.8);
  for (let row = 0; row < 2; row++) for (let cI = 0; cI < 4; cI++) { // 8 cores
    const x0 = -1.18 + cI * 0.6, z0 = row ? 0.16 : -1.18, w = 0.54, d = 1.02, cx = x0 + w / 2, cz = z0 + d / 2;
    D.quad([cx, DY + 0.002, cz], [w / 2, 0, 0], [0, 0, d / 2], C.blue, 0.16);
    D.poly([[x0, DY + 0.004, z0], [x0 + w, DY + 0.004, z0], [x0 + w, DY + 0.004, z0 + d], [x0, DY + 0.004, z0 + d]], C.gold, 1.3, 1.1, true);
    for (let a = 0; a < 2; a++) for (let b = 0; b < 3; b++) D.quad([x0 + 0.14 + a * 0.26, DY + 0.003, z0 + 0.17 + b * 0.33], [0.1, 0, 0], [0, 0, 0.13], C.cyan, 0.32);
    for (let k = 0; k < 70; k++) D.dot([x0 + 0.03 + r() * (w - 0.06), DY + 0.006, z0 + 0.03 + r() * (d - 0.06)], r() < 0.2 ? C.white : C.ice, 0.9 + r() * 1.4, 0.016, 0.9);
  }
  for (let k = 0; k < 9; k++) { const z = -0.1 + k * 0.025; D.seg([-1.18, DY + 0.004, z], [1.18, DY + 0.004, z], C.blue, 0.9, 0.9); }
  for (let i = 0; i < 52; i++) { const t = (i + 0.5) / 52 * 2.4 - 1.2; for (const [x, z] of [[t, 1.26], [t, -1.26], [1.26, t], [-1.26, t]]) D.dot([x, DY + 0.005, z], C.gold, 1.4, 0.02, 0.3); }
  for (const p of textDots('EQ', 420, 3)) D.dot([1.62 + p[0] * 0.7, 0.265, 1.75 - p[1] * 0.7], C.gold, 1.6, 0.018); // "EQ" on the substrate corner
  D.build(s, null, { spacing: 0.04 });

  /* ---- silicon wafer standing behind-left, rainbow sheen on its dies ---- */
  const wg = new THREE.Group(); wg.position.set(0.3, 1.75, -6.3); wg.rotation.y = 0.12; wg.rotation.x = -0.08; s.add(wg);
  const Wb = new Bag(23), WR = 1.55;
  const disc = new THREE.CircleGeometry(WR, 96); disc.translate(0, 0, -0.012); Wb.body(disc, 'w', { base: '#05060A', rim: C.violet, rimK: 0.2 });
  const sheen = [C.violet, C.blue, C.cyan, C.gold, C.violet];
  const P = 0.14, Dd = 0.124;
  for (let i = -12; i <= 12; i++) for (let j = -12; j <= 12; j++) {
    const x = i * P, y = j * P; if ([[-1, -1], [1, -1], [1, 1], [-1, 1]].some(q => Math.hypot(x + q[0] * Dd / 2, y + q[1] * Dd / 2) > WR - 0.08)) continue;
    const h = ((x * 0.35 + y * 0.25) / WR + 1) * 0.5 * 3.99, c = mix(sheen[Math.floor(h)], sheen[Math.floor(h) + 1], h % 1);
    const gl = Math.exp(-Math.pow((x * 0.7 + y * 0.7 - 0.35) / 0.55, 2));
    Wb.quad([x, y, 0.002], [Dd / 2, 0, 0], [0, Dd / 2, 0], c, 0.06 + 0.4 * gl);
    Wb.poly([[x - Dd / 2, y - Dd / 2, 0.004], [x + Dd / 2, y - Dd / 2, 0.004], [x + Dd / 2, y + Dd / 2, 0.004], [x - Dd / 2, y + Dd / 2, 0.004]], c, 0.3 + 0.6 * gl, 0.6, true);
  }
  const rim = []; for (let k = 0; k <= 128; k++) { const a = k / 128 * 6.283; if (Math.abs(a - 4.712) < 0.035) continue; rim.push([Math.cos(a) * WR, Math.sin(a) * WR, 0.004]); }
  for (let k = 0; k < rim.length - 1; k++) Wb.seg(rim[k], rim[k + 1], C.white, 1.6, 1.8);
  for (let k = 0; k < 900; k++) { const a = r() * 6.283, q = WR * Math.sqrt(r()); Wb.dot([Math.cos(a) * q, Math.sin(a) * q, 0.006], C.white, 0.35 + r() * 0.5, 0.012, 0.8); }
  Wb.build(s, wg, { spacing: 0.04 });
  const Hs = new Bag(24); // its stand
  Hs.body(boxGeo([0, -1.65, 0], [1.3, 0.2, 0.6]), 'st', { base: '#06080C' }); Hs.boxEdges([0, -1.65, 0], [1.3, 0.2, 0.6], C.blue, 0.8, 1.1, 1.2);
  for (const x of [-0.5, 0.5]) { Hs.seg([x, -1.55, 0.06], [x, -1.42, 0.06], C.ice, 1.2, 1.6); Hs.seg([x, -1.55, -0.06], [x, -1.42, -0.06], C.ice, 1.2, 1.6); }
  Hs.build(s, wg);

  /* ---- the fab: chip-printing machine with a violet light beam, a robot arm, glass walls, ceiling lights ---- */
  const F = new Bag(25), M = [3.4, 0, -10.6];
  F.body(boxGeo([M[0], 1.75, M[2] - 0.5], [4.6, 3.5, 1.8]), 'litho', { base: '#05070C', rim: C.blue, rimK: 0.35 });
  F.boxEdges([M[0], 1.75, M[2] - 0.5], [4.6, 3.5, 1.8], C.blue, 1.0, 1.4, 1.6);
  const fz = M[2] + 1.405;
  F.boxEdges([M[0] - 0.4, 1.75, M[2] + 0.9], [2.9, 3.5, 1.0], C.ice, 0.9, 1.1, 1.3);
  F.quad([M[0] - 0.4, 1.75, fz], [1.45, 0, 0], [0, 1.75, 0], C.ice, 0.025);
  const bx = M[0] - 0.4, bz = M[2] + 0.9; // the beam: lens column → wafer
  for (let k = 0; k < 6; k++) F.poly(Array.from({ length: 25 }, (_, i) => [bx + Math.cos(i / 24 * 6.283) * (0.34 - k * 0.025), 2.55 + k * 0.08, bz + Math.sin(i / 24 * 6.283) * (0.34 - k * 0.025)]), C.violet, 1.3, 1.1);
  for (let k = 0; k < 1600; k++) { const y = 1.15 + r() * 1.4, q = (0.06 + (2.55 - y) * 0.24) * Math.sqrt(r()), a = r() * 6.283; F.dot([bx + Math.cos(a) * q, y, bz + Math.sin(a) * q], r() < 0.2 ? C.white : C.violet, 1.2 + r(), 0.02, 0.7); }
  F.seg([bx, 2.55, bz], [bx, 1.15, bz], C.violet, 4, 2.4);
  const stage = []; for (let i = 0; i <= 48; i++) { const a = i / 48 * 6.283; stage.push([bx + Math.cos(a) * 0.62, 1.12, bz + Math.sin(a) * 0.62]); } F.poly(stage, C.gold, 1.5, 1.4);
  for (let k = 0; k < 260; k++) { const a = r() * 6.283, q = 0.6 * Math.sqrt(r()); F.dot([bx + Math.cos(a) * q, 1.125, bz + Math.sin(a) * q], C.gold, 0.9, 0.02, 0.5); }
  for (let i = 0; i < 4; i++) for (let j = 0; j < 7; j++) F.quad([M[0] + 1.35 + i * 0.16, 0.9 + j * 0.26, M[2] + 0.402], [0.05, 0, 0], [0, 0.06, 0], (i + j) % 3 ? C.blue : C.gold, 1.2 + (j % 2));
  F.body(boxGeo([M[0] - 4.0, 1.2, M[2] - 0.6], [2.2, 2.4, 2.2]), 'litho', { base: '#05070C', rim: C.blue, rimK: 0.35 });
  F.boxEdges([M[0] - 4.0, 1.2, M[2] - 0.6], [2.2, 2.4, 2.2], C.blue, 0.9, 1.2, 1.4);
  for (let i = 0; i < 3; i++) F.quad([M[0] - 4.6 + i * 0.6, 1.6, M[2] + 0.505], [0.22, 0, 0], [0, 0.5, 0], i === 1 ? C.gold : C.blue, 0.18);
  for (let k = 0; k < 5; k++) F.seg([M[0] - 2.3 + k * 0.5, 3.5, M[2] - 0.6], [M[0] - 2.3 + k * 0.5, 5.6, M[2] - 0.6], C.blue, 0.5, 0.9);
  // glass walls of the clean room + ceiling light panels
  for (let x = -14; x <= 18; x += 1.6) F.seg([x, 0, -14.5], [x, 6.4, -14.5], C.blue, 0.2, 0.8);
  F.seg([-14, 6.4, -14.5], [18, 6.4, -14.5], C.blue, 0.5, 1); F.seg([-14, 0.02, -14.5], [18, 0.02, -14.5], C.blue, 0.6, 1);
  F.build(s, null, { spacing: 0.06 });
  // robot arm passing wafers
  const arm = new THREE.Group(); arm.position.set(M[0] - 2.5, 0, M[2] + 1.9); s.add(arm);
  const A = new Bag(26);
  A.body(cylGeo([0, 0, 0], 0.35, 0.3, 0.5, 24), 'arm', { base: '#06080C', rim: C.white, rimK: 0.3 });
  const j1 = [0, 0.5, 0], j2 = [0.25, 1.75, 0.35], j3 = [1.1, 2.0, 0.95], j4 = [1.25, 1.75, 1.05];
  [[j1, j2], [j2, j3], [j3, j4]].forEach(([a, b]) => { A.seg(a, b, C.white, 1.2, 2.6); A.seg(V.add(a, [0.06, 0, 0]), V.add(b, [0.06, 0, 0]), C.blue, 0.8, 1); });
  [j1, j2, j3].forEach(p => { for (let k = 0; k < 16; k++) { const a = k / 16 * 6.283; A.dot([p[0] + Math.cos(a) * 0.1, p[1] + Math.sin(a) * 0.1, p[2]], C.gold, 1.6, 0.025); } });
  for (let k = 0; k < 160; k++) { const a = r() * 6.283, q = 0.32 * Math.sqrt(r()); A.dot([j4[0] + Math.cos(a) * q, j4[1] - 0.02, j4[2] + Math.sin(a) * q], mix(C.violet, C.cyan, r()), 1.1, 0.018, 0.6); }
  A.build(s, arm, { spacing: 0.05 });

  /* ---- data centre: two rows of server racks down an aisle, blinking lights, cable trays ---- */
  const R = new Bag(27);
  for (const [rx, face] of [[6.4, 1], [9.4, -1]]) for (let k = 0; k < 11; k++) {
    const z = -2.2 - k * 1.12, c = [rx, 1.35, z], fx = rx + face * 0.56;
    R.body(boxGeo(c, [1.1, 2.7, 1.06]), 'rack', { base: '#05070B', rim: C.blue, rimK: 0.25 });
    R.boxEdges(c, [1.1, 2.7, 1.06], C.blue, 0.55, 1.0, 0.9);
    R.seg([fx, 0.05, z - 0.5], [fx, 2.68, z - 0.5], C.ice, 0.9, 1.1); R.seg([fx, 0.05, z + 0.5], [fx, 2.68, z + 0.5], C.ice, 0.9, 1.1);
    for (let q = 0; q < 14; q++) {
      const y = 0.25 + q * 0.17; R.seg([fx, y, z - 0.46], [fx, y, z + 0.46], C.blue, 0.22, 0.7);
      const nL = 2 + Math.floor(r() * 4); for (let l = 0; l < nL; l++) { const t = r(); R.dot([fx + face * 0.004, y + 0.07, z - 0.4 + l * 0.07], t < 0.55 ? C.cyan : t < 0.8 ? C.white : C.gold, 2.2 + r() * 2, 0.026, 0.9); }
    }
  }
  R.seg([7.6, 0.01, -1.4], [7.6, 0.01, -14], C.cyan, 1.4, 1.6); R.seg([8.2, 0.01, -1.4], [8.2, 0.01, -14], C.cyan, 1.4, 1.6);
  for (let z = -1.6; z > -14; z -= 0.6) R.quad([7.9, 0.012, z], [0.22, 0, 0], [0, 0, 0.05], C.cyan, 0.5);
  const trays = [];
  for (const tx of [6.4, 9.4]) { R.seg([tx - 0.3, 3.05, -1.4], [tx - 0.3, 3.05, -14], C.gold, 0.8, 1.1); R.seg([tx + 0.3, 3.05, -1.4], [tx + 0.3, 3.05, -14], C.gold, 0.8, 1.1); for (let z = -1.6; z > -14; z -= 0.8) R.seg([tx - 0.3, 3.05, z], [tx + 0.3, 3.05, z], C.gold, 0.6, 0.9); trays.push([[tx, 3.08, -1.4], [tx, 3.08, -14]]); }
  R.build(s, null, { spacing: 0.06 });

  /* ---- the chain as light: wafer → machine → chip → data centre ---- */
  const S = [bez([0.3, 3.4, -6.4], [1.2, 5.6, -8.6], [M[0] - 0.9, 3.6, M[2] + 0.9]), bez([M[0] - 0.4, 0.9, M[2] + 1.6], [1.2, 2.8, -4.6], [0.2, 0.6, -1.4]), bez([1.4, 0.6, -0.4], [4.6, 4.6, -1.2], [7.9, 3.2, -5.5])];
  const Sb = new Bag(28); S.forEach(p => Sb.poly(p, C.gold, 0.35, 1));
  dust(Sb, [-9, 0.3, -12, 12, 6, 4], 1400, C.ice, 0.55, 0.018);
  Sb.build(s, null, { spacing: 0.1, dotW: 0.3 });
  flows(s, S, { count: 46, trail: 8, speed: 1.6, size: 0.07, spacing: 0.1, color: C.gold, k: 3.2, seed: 31 });
  flows(s, paths, { count: 120, trail: 6, speed: 1.4, size: 0.05, spacing: 0.08, color: C.gold, k: 3, seed: 32, w: 0.3, noRefl: true });
  flows(s, bluePaths, { count: 50, trail: 6, speed: 1.2, size: 0.05, spacing: 0.08, color: C.blue, head: C.ice, k: 3, seed: 33, dir: -1, w: 0.3, noRefl: true });
  flows(s, trays, { count: 24, trail: 8, speed: 2.2, size: 0.05, spacing: 0.09, color: C.cyan, k: 3, seed: 34, sample: false });

  s.ups.push((t, dt, lt) => { arm.rotation.y = 0.5 * Math.sin(t * 0.35); });
  s.cam = { t: [2.3, 1.4, -4.2], yaw: 0.1, pitch: 0.32, dist: 20.5, sway: 0.045, distP: 1.05, tP: [2.6, 1.6, -4.6] };
  s.sky = { star: 0.75, band: 0.55, ang: -0.35, bx: -0.2, bw: 0.1, by: 0.36, band1: '#3B2C8E', band2: '#3A6FD0', hz: '#2A1E6A', hzK: 0.15, hzY: 0.86, top: '#05040F' };
  return s;
}
