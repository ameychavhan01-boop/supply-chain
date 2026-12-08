// Scene 3 — Power & Electrical Equipment at night: a thermal power plant on a lake shore (two lattice-lined
// cooling towers with steam, boiler house, turbine hall, chimney, switchyard), high-voltage pylons carrying
// pulses of power along the shore to a city that lights up block by block, dotted hills with gold ridges.
import * as THREE from 'three';
import { Scn, Bag, C, rng, flows, water, plume, glowDisc, lattice, boxGeo, cylGeo, latheGeo, ring, catenary, mix, V, textDots, dust, seaDots } from '../kit.js';
import { globe } from './earth.js';

function truss(bag, a, b, w, colr, k, n) {
  const d = V.sub(b, a), side = V.mul(V.norm(V.cross(d, [0, 1, 0.001])), w), up = V.mul(V.norm(V.cross(side, d)), w * 0.8);
  const A1 = V.add(a, side), A2 = V.sub(a, side), B1 = V.add(b, side), B2 = V.sub(b, side), A3 = V.add(a, up), B3 = V.add(b, up);
  bag.seg(A1, B1, colr, k, 1.2); bag.seg(A2, B2, colr, k, 1.2); bag.seg(A3, B3, colr, k, 1.0);
  for (let i = 0; i < n; i++) { const t0 = i / n, t1 = (i + 1) / n; bag.seg(V.lerp(A1, B1, t0), V.lerp(A2, B2, t1), colr, k * 0.55, 0.8); bag.seg(V.lerp(A2, B2, t0), V.lerp(A3, B3, t1), colr, k * 0.55, 0.8); bag.seg(V.lerp(A3, B3, t0), V.lerp(A1, B1, t1), colr, k * 0.55, 0.8); }
}

// hyperbolic cooling tower: dark shell, two families of straight ruling lines, lit dots, gold rims
function coolingTower(bag, c, H, rb, rw, seed, eq) {
  const r = rng(seed), y0 = H * 0.72, cc = y0 / Math.sqrt((rb / rw) ** 2 - 1), rad = y => rw * Math.sqrt(1 + ((y - y0) / cc) ** 2);
  bag.body(latheGeo([c[0], 0, c[2]], u => [rad(u * H) * 0.985, u * H], 40, 64), 'tw', { base: '#05070C', rim: C.blue, rimK: 0.28, side: THREE.DoubleSide });
  const u0 = -y0 / cc, u1 = (H - y0) / cc, NL = 44;
  for (let fam = -1; fam <= 1; fam += 2) for (let i = 0; i < NL; i++) {
    const th = i / NL * Math.PI * 2, P = u => [c[0] + rw * (Math.cos(th) - fam * u * Math.sin(th)), y0 + cc * u, c[2] + rw * (Math.sin(th) + fam * u * Math.cos(th))];
    const front = Math.sin(th) > -0.2; // brighter on the side facing the camera
    bag.seg(P(u0), P(u1), C.blue, front ? 0.38 : 0.16, 0.8);
  }
  for (const [y, k, w] of [[0.02, 1.0, 1.3], [H, 1.7, 1.6], [H - 0.18, 0.8, 1.1], [y0, 0.35, 0.9], [H * 0.3, 0.3, 0.9]]) bag.poly(ring([c[0], 0, c[2]], rad(y), 72, y), y === H ? C.gold : (y < 0.1 ? C.gold : C.blue), k, w);
  // dots on the shell: warm light from the plant below, cool moonlight from the upper left
  for (let i = 0; i < 2600; i++) {
    const y = Math.pow(r(), 0.85) * H, a = r() * Math.PI * 2, q = rad(y) * 1.004, n = [Math.cos(a), 0, Math.sin(a)];
    const lit = 0.25 + 0.75 * Math.max(0, n[0] * -0.5 + n[2] * 0.85), low = Math.max(0, 1 - y / (H * 0.55));
    bag.dot([c[0] + n[0] * q, y, c[2] + n[2] * q], mix(C.ice, C.warm, low * 0.8), (0.35 + lit * 0.9) * (0.5 + low * 0.9), 0.028, 0.6);
  }
  // service lights at the base + aviation lights on the rim
  for (let i = 0; i < 10; i++) { const a = -0.3 + i * 0.38; bag.dot([c[0] + Math.cos(a) * rb * 1.02, 0.25, c[2] + Math.sin(a) * rb * 1.02], C.warm, 3, 0.05, 0.4); }
  for (const a of [0.5, 2.6, 4.7]) bag.dot([c[0] + Math.cos(a) * rad(H), H + 0.08, c[2] + Math.sin(a) * rad(H)], C.red, 4, 0.07, 0.9);
  if (eq) for (const p of textDots('EQ', 520, 6)) { const a = Math.PI / 2 - 0.25 - p[0] * 0.34, y = H * 0.45 + p[1] * 1.3; bag.dot([c[0] + Math.cos(a) * rad(y) * 1.01, y, c[2] + Math.sin(a) * rad(y) * 1.01], C.gold, 2.2, 0.03, 0.3); }
  return { top: [c[0], H, c[2]], rt: rad(H) };
}

// lattice pylon with three cross-arms each side; returns the 6 wire points + the earth-wire peak
function pylon(bag, o, dir, H) {
  const t = lattice(bag, o, H, 0.42, 0.13, 7, C.blue, 0.9, 1.0, { g: 1.1 }), sc = H / 7.4;
  const nx = -dir[2], nz = dir[0], pts = [];
  for (const [y, L0] of [[H * 0.66, 1.35], [H * 0.8, 1.7], [H * 0.94, 1.35]]) for (const sd of [-1, 1]) { const L = L0 * sc;
    const hw = t.hw(y), A = [o[0] + nx * hw * sd, o[1] + y, o[2] + nz * hw * sd], A2 = [A[0], A[1] + 0.32 * sc, A[2]], T = [o[0] + nx * L * sd, o[1] + y + 0.04, o[2] + nz * L * sd];
    bag.seg(A, T, C.blue, 0.9, 1.0); bag.seg(A2, T, C.blue, 0.7, 0.9); bag.seg(V.lerp(A, T, 0.5), V.lerp(A2, T, 0.5), C.blue, 0.5, 0.8);
    const I = [T[0], T[1] - 0.42 * sc, T[2]]; bag.seg(T, I, C.ice, 0.9, 1.0);
    for (let k = 1; k < 5; k++) bag.dot([T[0], T[1] - k * 0.085 * sc, T[2]], C.ice, 1.6, 0.025, 0.5);
    pts.push(I);
  }
  const pk = [o[0], o[1] + H + 0.55 * sc, o[2]]; bag.seg(t.top, pk, C.blue, 0.9, 1.0); bag.dot(pk, C.red, 3.5, 0.06, 0.95);
  return { pts, pk };
}

export default function buildPower() {
  const s = new Scn('power'), r = rng(61);

  /* ---- the lake in front, mirror-still ---- */
  water(s, 400, 240, { z: 119, str: 0.7, streak: 0.04, rip: 0.35, tint: '#02050C', sky: '#16305E', res: 0.5 });
  seaDots(s, [-40, 34, 0.5, 24], 0.36, { k: 0.95, seed: 62, w: 0.15 });
  const Sh = new Bag(63);
  Sh.seg([-70, 0.06, -1], [70, 0.06, -1], C.blue, 0.7, 1.1);
  for (let x = -40; x <= 34; x += 0.7) if (r() < 0.55) Sh.dot([x, 0.12, -1.1], r() < 0.5 ? C.warm : C.ice, 1 + r() * 1.6, 0.035, 0.7);
  Sh.build(s, null, { dotW: 0.4 });

  /* ---- dotted land + hills with gold ridge lines ---- */
  const Ld = new Bag(64);
  for (let x = -60; x <= 50; x += 0.5) for (let z = -1.6; z > -41; z -= 0.5) { const f = 1 + z / 60; Ld.dot([x + (r() - 0.5) * 0.25, 0.02, z + (r() - 0.5) * 0.25], C.deep, 0.32 * f, 0.03, 0); }
  const RID = [[-42, 0.8, 2.2, 0.9, 1], [-52, 1.4, 3.4, 0.62, 2], [-64, 2.2, 4.6, 0.42, 3]];
  for (const [z, base, amp, kk, sd] of RID) {
    const hh = x => base + amp * (0.55 * Math.sin(x * 0.075 + sd * 1.7) + 0.3 * Math.sin(x * 0.19 + sd) + 0.15 * Math.sin(x * 0.43 + sd * 3.1)) * 0.5 + amp * 0.5, line = [];
    for (let x = -90; x <= 80; x += 0.6) { const h = Math.max(0.4, hh(x)); line.push([x, h, z]); for (let y = h; y > 0; y -= 0.3 + r() * 0.15) { const near = Math.max(0, 1 - (h - y) / 1.8); Ld.dot([x + (r() - 0.5) * 0.4, y, z - r() * 1.5], near > 0.6 && r() < 0.18 ? C.gold : C.deep, (0.55 + near * 1.2) * kk, 0.05 + (sd - 1) * 0.02, 0.2); } }
    for (let i = 0; i < line.length - 1; i++) { const x = line[i][0], f = Math.min(1, Math.max(0, (x + 26) / 22)); if (f > 0.02) Ld.seg(line[i], line[i + 1], C.gold, 0.85 * kk * f * f, 1.2); }
  }
  Ld.build(s, null, { spacing: 0.25, dotW: 0.35, lineW: 0.5 });

  /* ---- the power plant ---- */
  const Pb = new Bag(65);
  const T1 = coolingTower(Pb, [3.6, 0, -10.5], 7.6, 2.55, 1.55, 66, true), T2 = coolingTower(Pb, [9.2, 0, -13], 7.6, 2.55, 1.55, 67, false);
  // boiler house: tall block with stair lights and window strips
  const BH = [-0.8, 3.0, -8.2], BS = [2.6, 6.0, 2.4];
  Pb.body(boxGeo(BH, BS), 'b', { base: '#06080D', rim: C.blue, rimK: 0.3 }); Pb.boxEdges(BH, BS, C.gold, 0.8, 1.1, 1.5);
  for (let row = 0; row < 11; row++) for (let col = 0; col < 8; col++) if (r() < 0.72) Pb.quad([BH[0] - 1.1 + col * 0.31, 0.5 + row * 0.5, BH[2] + BS[2] / 2 + 0.01], [0.06, 0, 0], [0, 0.07, 0], C.warm, 0.7 + r() * 1.0);
  for (let row = 0; row < 11; row++) for (let col = 0; col < 6; col++) if (r() < 0.6) Pb.quad([BH[0] + BS[0] / 2 + 0.01, 0.5 + row * 0.5, BH[2] - 0.9 + col * 0.36], [0, 0, 0.06], [0, 0.07, 0], C.warm, 0.5 + r() * 0.8);
  for (let y = 0.6; y < 6; y += 0.5) Pb.seg([BH[0] - 1.32, y, BH[2] + 1.0], [BH[0] - 1.32, y + 0.5, BH[2] + 0.6], C.gold, 0.6, 0.9);
  // turbine hall: long, low, with a glowing clerestory band and big window bays
  const TH = [-6.0, 1.5, -6.0], TS = [7.2, 3.0, 2.8];
  Pb.body(boxGeo(TH, TS), 'b', { base: '#06080D', rim: C.blue, rimK: 0.3 }); Pb.boxEdges(TH, TS, C.gold, 0.8, 1.1, 1.6);
  Pb.body(boxGeo([TH[0], 3.25, TH[2]], [7.0, 0.5, 2.4]), 'b', { base: '#06080D', rim: C.blue, rimK: 0.3 }); Pb.boxEdges([TH[0], 3.25, TH[2]], [7.0, 0.5, 2.4], C.blue, 0.7, 1.0, 1.0);
  for (let col = 0; col < 12; col++) { const x = TH[0] - 3.3 + col * 0.6; Pb.quad([x, 2.5, TH[2] + TS[2] / 2 + 0.01], [0.22, 0, 0], [0, 0.16, 0], C.warm, 1.1); for (let row = 0; row < 3; row++) if (r() < 0.65) Pb.quad([x, 0.55 + row * 0.5, TH[2] + TS[2] / 2 + 0.01], [0.16, 0, 0], [0, 0.11, 0], C.ice, 0.4 + r() * 0.5); }
  for (const p of textDots('EQ', 300, 7)) Pb.dot([TH[0] + 2.6 + p[0] * 0.9, 1.6 + p[1] * 0.9, TH[2] + TS[2] / 2 + 0.03], C.gold, 2.0, 0.03);
  // chimney with aviation lights and a thin smoke trail
  const CH = [1.0, 0, -12.2];
  Pb.body(cylGeo(CH, 0.5, 0.32, 12, 24), 'b', { base: '#06080D', rim: C.blue, rimK: 0.35 });
  for (let y = 1.5; y < 12; y += 1.5) Pb.poly(ring([CH[0], 0, CH[2]], 0.5 - y / 12 * 0.18 + 0.02, 30, y), C.blue, 0.45, 0.9);
  Pb.poly(ring([CH[0], 0, CH[2]], 0.34, 30, 12), C.gold, 1.5, 1.4);
  for (const y of [4, 8, 11.8]) for (const a of [0.8, 2.4, 4.0, 5.6]) Pb.dot([CH[0] + Math.cos(a) * (0.5 - y / 12 * 0.18 + 0.03), y, CH[2] + Math.sin(a) * (0.5 - y / 12 * 0.18 + 0.03)], C.red, 3.5, 0.06, 0.95);
  // flue duct boiler → chimney, coal conveyor gallery up to the boiler
  truss(Pb, [BH[0] + 1.3, 4.6, BH[2] - 0.6], [CH[0] - 0.4, 4.6, CH[2] + 0.4], 0.22, C.blue, 0.7, 6);
  truss(Pb, [8.0, 0.2, -5.0], [BH[0] + 1.3, 5.2, BH[2] + 0.3], 0.14, C.gold, 0.5, 14);
  // coal yard: dotted mounds
  for (const [cx, cz, R0, h] of [[10.6, -5.6, 1.6, 1.1], [13.2, -7.0, 1.3, 0.9]]) for (let i = 0; i < 700; i++) { const a = r() * 6.283, q = Math.sqrt(r()) * R0, y = h * (1 - q / R0); Pb.dot([cx + Math.cos(a) * q, y + 0.02, cz + Math.sin(a) * q * 0.7], r() < 0.2 ? C.gold : C.deep, 0.5 + (1 - q / R0) * 0.8, 0.03, 0.3); }
  // plant roads and yard lights
  for (let x = -11; x <= 14; x += 0.55) { Pb.dot([x, 0.05, -3.0], C.warm, 1.6, 0.04, 0.6); if (r() < 0.35) Pb.dot([x, 0.05, -2.2 - r() * 10], C.warm, 1.0 + r(), 0.035, 0.6); }
  for (const x of [-10, -6, -2, 2, 6, 10]) { Pb.seg([x, 0, -2.9], [x, 1.0, -2.9], C.blue, 0.6, 0.9); Pb.dot([x, 1.02, -2.9], C.warm, 3.2, 0.06, 0.3); }
  dust(Pb, [-6, 0.2, -14, 14, 6, -3], 500, C.ice, 0.5, 0.02);
  Pb.build(s, null, { spacing: 0.08 });
  // steam from the towers (big, slow, lit warm from below) + chimney smoke
  for (const [T, sd] of [[T1, 70], [T2, 71]]) {
    plume(s, T.top, { count: 5200, h: 7.5, rad: T.rt * 0.75, rate: 0.04, size: 0.1, grow: 1.1, wind: [0.32, -0.05], c1: C.warm, c2: C.ice, k: 0.26, seed: sd, w: 1.6 });
    plume(s, T.top, { count: 1400, h: 3.2, rad: T.rt * 0.85, rate: 0.07, size: 0.07, grow: 0.6, wind: [0.2, 0], c1: C.white, c2: C.ice, k: 0.38, seed: sd + 10, sample: false });
  }
  plume(s, [CH[0], 12.1, CH[2]], { count: 700, h: 4.5, rad: 0.2, rate: 0.06, size: 0.07, grow: 2.2, wind: [0.7, 0], c1: C.ice, c2: C.blue, k: 0.3, seed: 72, w: 0.4 });

  /* ---- switchyard ---- */
  const Sw = new Bag(73), SX = -12.6, SZ = -5.2, bus = [];
  for (let i = 0; i < 5; i++) { const x = SX - 2 + i * 1.0; for (const z of [SZ - 1.0, SZ + 1.0]) Sw.seg([x, 0, z], [x, 2.3, z], C.blue, 0.8, 1.0); Sw.seg([x, 2.3, SZ - 1.0], [x, 2.3, SZ + 1.0], C.blue, 0.8, 1.0);
    for (const z of [SZ - 0.5, SZ, SZ + 0.5]) { Sw.seg([x, 2.3, z], [x, 1.95, z], C.ice, 0.8, 0.9); Sw.dot([x, 1.95, z], C.ice, 2.2, 0.04, 0.5); } }
  for (const z of [SZ - 0.5, SZ, SZ + 0.5]) { const b = [[SX - 2, 1.95, z], [SX + 2, 1.95, z]]; Sw.seg(b[0], b[1], C.gold, 1.1, 1.2); bus.push(b); }
  for (let i = 0; i < 3; i++) { const c = [SX - 1.4 + i * 1.4, 0.45, SZ + 2.2]; Sw.body(boxGeo(c, [0.9, 0.9, 0.7]), 's', { base: '#06080D', rim: C.blue, rimK: 0.3 }); Sw.boxEdges(c, [0.9, 0.9, 0.7], C.gold, 0.9, 1.0, 1.3);
    for (let k = 0; k < 5; k++) Sw.seg([c[0] - 0.35 + k * 0.17, 0.1, c[2] + 0.37], [c[0] - 0.35 + k * 0.17, 0.8, c[2] + 0.37], C.blue, 0.5, 0.8);
    for (const dx of [-0.25, 0, 0.25]) { Sw.seg([c[0] + dx, 0.9, c[2]], [c[0] + dx, 1.35, c[2]], C.ice, 0.8, 0.9); Sw.dot([c[0] + dx, 1.38, c[2]], C.ice, 2.4, 0.04, 0.5); }
    Sw.dot([c[0] + 0.3, 0.7, c[2] + 0.36], C.warm, 3, 0.05, 0.4); }
  // cables from the turbine hall to the transformers
  for (let i = 0; i < 3; i++) Sw.poly(catenary([TH[0] - 3.4, 2.6, TH[2] + 0.4 * (i - 1)], [SX - 1.4 + i * 1.4, 1.38, SZ + 2.2], 0.3, 16), C.gold, 0.8, 1.0);
  Sw.build(s, null, { spacing: 0.08 });
  flows(s, bus, { count: 8, trail: 6, speed: 1.6, size: 0.07, spacing: 0.1, color: C.gold, k: 3, seed: 74, sample: false });

  /* ---- high-voltage line along the shore to the city ---- */
  const Pl = new Bag(75), PY = [[-14.2, -10.6], [-15.4, -17.0], [-15.9, -23.4]], tops = [];
  for (let i = 0; i < PY.length; i++) { const a = PY[Math.max(0, i - 1)], b = PY[Math.min(PY.length - 1, i + 1)], d = V.norm([b[0] - a[0], 0, b[1] - a[1]]); tops.push(pylon(Pl, [PY[i][0], 0, PY[i][1]], d, 4.0)); }
  const gant = [[SX - 2, 2.3, SZ - 0.5], [SX - 2, 2.3, SZ], [SX - 2, 2.3, SZ + 0.5], [SX - 2, 2.3, SZ - 0.5], [SX - 2, 2.3, SZ], [SX - 2, 2.3, SZ + 0.5]];
  const SUB = [-15.6, 0, -28.6], sub = []; for (let k = 0; k < 6; k++) sub.push([SUB[0] + (k % 2 ? 0.5 : -0.5), 2.0, SUB[2] + (Math.floor(k / 2) - 1) * 0.5]);
  const wires = []; for (let k = 0; k < 6; k++) wires.push([]);
  const span = (A, B, sag) => { for (let k = 0; k < 6; k++) { const pts = catenary(A[k], B[k], sag, 28); Pl.poly(pts, C.gold, 0.75, 1.0); wires[k].push(...(wires[k].length ? pts.slice(1) : pts)); } };
  span(gant, tops[0].pts, 0.35);
  for (let i = 0; i < tops.length - 1; i++) { span(tops[i].pts, tops[i + 1].pts, 0.42); Pl.poly(catenary(tops[i].pk, tops[i + 1].pk, 0.3, 24), C.blue, 0.6, 0.8); }
  span(tops[tops.length - 1].pts, sub, 0.4);
  // substation at the city edge
  for (const dx of [-1, 1]) { Pl.seg([SUB[0] + dx, 0, SUB[2] - 1], [SUB[0] + dx, 2.4, SUB[2] - 1], C.blue, 0.8, 1); Pl.seg([SUB[0] + dx, 0, SUB[2] + 1], [SUB[0] + dx, 2.4, SUB[2] + 1], C.blue, 0.8, 1); Pl.seg([SUB[0] + dx, 2.4, SUB[2] - 1], [SUB[0] + dx, 2.4, SUB[2] + 1], C.blue, 0.8, 1); }
  Pl.body(boxGeo([SUB[0], 0.5, SUB[2] + 1.8], [1.6, 1.0, 0.9]), 's', { base: '#06080D', rim: C.blue, rimK: 0.3 }); Pl.boxEdges([SUB[0], 0.5, SUB[2] + 1.8], [1.6, 1.0, 0.9], C.gold, 1.0, 1, 1.4);
  Pl.build(s, null, { spacing: 0.09, lineW: 0.8 });
  flows(s, wires, { count: 46, trail: 9, speed: 3.2, size: 0.085, spacing: 0.13, color: C.gold, head: C.white, k: 3.4, seed: 76, w: 0.5 });
  const sg = glowDisc(s, [SUB[0], 1.6, SUB[2]], 2.2, C.gold, 0.35, { core: 0.0 });

  /* ---- the city: lights come on block by block, starting at the substation ---- */
  const Ct = new Bag(77), CTr = [];
  for (let gx = 0; gx < 13; gx++) for (let gz = 0; gz < 6; gz++) {
    if (r() < 0.12) continue;
    const x = -22 + gx * 1.75 + (r() - 0.5) * 0.3, z = -30.5 - gz * 1.9 + (r() - 0.5) * 0.3, w = 0.8 + r() * 0.6, d = 0.8 + r() * 0.6;
    const core = Math.max(0, 1 - Math.hypot(x + 10, z + 35) / 9), h = 0.6 + Math.pow(r(), 1.6) * 2.2 + core * core * 3.8;
    const c = [x, h / 2, z]; Ct.body(boxGeo(c, [w, h, d]), 'c', { base: '#05070C', rim: C.blue, rimK: 0.22 }); Ct.boxEdges(c, [w, h, d], C.blue, 0.35, 0.8, h > 5 ? 1.0 : 0.6);
    const on = 0.5 + Math.hypot(x - SUB[0], z - SUB[2]) * 0.16 + r() * 0.35, tint = h > 4 ? C.white : C.warm;
    for (let y = 0.35; y < h - 0.2; y += 0.34) for (let u = -w / 2 + 0.16; u < w / 2 - 0.1; u += 0.22) if (r() < 0.62) Ct.quad([x + u, y, z + d / 2 + 0.01], [0.05, 0, 0], [0, 0.07, 0], tint, 0.9 + r() * 1.4, on + r() * 0.25);
    for (let y = 0.35; y < h - 0.2; y += 0.34) for (let u = -d / 2 + 0.16; u < d / 2 - 0.1; u += 0.22) if (r() < 0.45) Ct.quad([x + w / 2 + 0.01, y, z + u], [0, 0, 0.05], [0, 0.07, 0], tint, 0.6 + r() * 1.0, on + r() * 0.25);
    if (h > 4) { Ct.seg([x, h, z], [x, h + 0.9, z], C.ice, 0.8, 0.9); Ct.dot([x, h + 0.92, z], C.red, 3.5, 0.06, 0.95); }
  }
  // streets: dotted lights + pulses running out from the substation
  for (let gz = 0; gz <= 6; gz++) { const z = -29.6 - gz * 1.9; for (let x = -23; x < 0; x += 0.32) Ct.dot([x, 0.05, z], C.warm, 1.2 + r() * 0.8, 0.03, 0.7); CTr.push([[SUB[0], 0.06, z], [-23, 0.06, z]], [[SUB[0], 0.06, z], [0, 0.06, z]]); }
  Ct.build(s, null, { spacing: 0.1, quadW: 1.4 });
  flows(s, CTr, { count: 30, trail: 6, speed: 2.4, size: 0.07, spacing: 0.1, color: C.gold, head: C.white, k: 2.6, seed: 78, sample: false, noRefl: true });

  /* ---- a huge night Earth rising behind the hills ---- */
  const EG = new THREE.Group(); EG.position.set(4, -34, -150); EG.rotation.set(0.5, -0.9, 0.15); s.add(EG);
  EG.add(globe(s, 46, { seed: 79, dot: 0.26, sub: 1, ocean: 9000, landK: 0.75, atmK: 1.2, haloK: 0.32, sun: [-0.2, 1, 0.3] }));
  s.ups.push((t, dt, lt) => { EG.rotation.y = -0.9 + lt * 0.006; sg.material.uniforms.uK.value = 0.3 + 0.08 * Math.sin(t * 2.1); });

  s.cam = { t: [-1.5, 4.4, -13], yaw: 0.1, pitch: 0.06, dist: 58, sway: 0.04, distP: 0.95, tP: [-2.5, 3.6, -13] };
  s.sky = { star: 1.1, band: 0.6, ang: -0.55, bx: -0.3, bw: 0.11, by: 0.3, band1: '#2A4F9A', band2: '#C88A3A', hz: '#10285A', hzK: 0.55, hzY: 0.5, top: '#03050C' };
  return s;
}
