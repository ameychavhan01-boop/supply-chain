// Telecom: a tall lattice tower with antenna panels and microwave dishes sending out rings of signal, glowing fibre
// lines under the ground running into the city, and a satellite passing overhead.
import * as THREE from 'three';
import { Scn, Bag, C, rng, flows, bez, mix, V, ring } from '../kit.js';
import { ground, hills, city, lattice, waves, vring, sphereDots } from './props.js';

export default function buildTelecom() {
  const s = new Scn('telecom'), r = rng(1401);
  const L = new Bag(1402); ground(L, -50, 40, -44, 12, 0.55, 0.26); hills(L, [[-46, 1.0, 2.4, 0.6, 2]]); L.build(s, null, { spacing: 0.25, dotW: 0.3, lineW: 0.4 });

  /* ---- the tower ---- */
  const T = new Bag(1403), O = [5.5, 0, -7], H = 15;
  const t = lattice(T, O, H, 1.1, 0.35, 16, C.blue, 1.0, 1, { g: 1.15 });
  for (let i = 0; i < 40; i++) T.dot([O[0], 0.3 + i * H / 40, O[2]], i % 4 ? C.ice : C.red, i % 4 ? 0.6 : 2.2);
  for (const [y, n] of [[H - 0.9, 3], [H - 2.6, 3]]) for (let k = 0; k < n; k++) { const a = k / n * 6.283 + 0.4, c = [O[0] + Math.cos(a) * 0.75, y, O[2] + Math.sin(a) * 0.75], nn = [Math.cos(a), 0, Math.sin(a)], tg = [-Math.sin(a), 0, Math.cos(a)];
    for (let q = 0; q <= 10; q++) T.seg(V.add(c, V.add(V.mul(tg, -0.22), [0, -0.6 + q * 0.12, 0])), V.add(c, V.add(V.mul(tg, 0.22), [0, -0.6 + q * 0.12, 0])), C.white, 0.6); // antenna panel
    T.boxEdges(c, [0.1, 1.2, 0.1], C.ice, 1.0); }
  for (const [y, a] of [[H * 0.55, -0.4], [H * 0.68, 2.2], [H * 0.45, 0.9]]) { const c = [O[0] + Math.cos(a) * 1.0, y, O[2] + Math.sin(a) * 1.0]; // microwave dishes
    for (let rr = 0.15; rr <= 0.75; rr += 0.15) T.poly(ring([0, 0, 0], rr, 32).map(p => V.add(c, V.rotY([p[0] * 0.25 * (1 - rr), p[0], p[2]], a))), C.gold, 0.9); }
  T.dot([O[0], H + 1.2, O[2]], C.red, 4); T.seg(t.top, [O[0], H + 1.2, O[2]], C.ice, 0.9);
  T.build(s, null, { spacing: 0.05, lineW: 1.5, dotW: 1.4 });
  waves(s, null, [O[0], H - 1.8, O[2]], { rings: 5, per: 260, rate: 0.22, r0: 0.6, r1: 13, k: 1.6, colr: C.ice });
  waves(s, null, [O[0], H - 1.8, O[2]], { rings: 3, per: 200, rate: 0.16, r0: 0.6, r1: 7, k: 1.2, colr: C.gold, stand: true, ry: -0.3 });

  /* ---- city + fibre under the ground ---- */
  const Ct = new Bag(1404); city(Ct, -40, 18, -20, -34, { core: [-8, -27], hmax: 4, R: 12 }); Ct.build(s, null, { spacing: 0.12, quadW: 0.4, dotW: 0.35, lineW: 0.35 });
  const fib = []; for (let k = 0; k < 8; k++) { const tx = -36 + k * 7 + r() * 2, tz = -20 - r() * 10; fib.push(bez([O[0], -0.05, O[2]], [(O[0] + tx) / 2, -0.05, 3 - k * 2], [tx, -0.05, tz], 40)); }
  const Fb = new Bag(1405); fib.forEach(p => { for (let i = 0; i < p.length - 1; i++) Fb.seg(p[i], p[i + 1], C.cyan, 0.4); }); Fb.build(s, null, { spacing: 0.15, lineW: 0.4 });
  flows(s, fib, { count: 32, trail: 8, speed: 4.4, size: 0.08, spacing: 0.14, color: C.cyan, head: C.white, k: 3, seed: 1406, w: 0.3 });

  /* ---- satellite ---- */
  const SG = new THREE.Group(); SG.position.set(-8, 19, -26); s.add(SG); const Sb = new Bag(1407);
  Sb.boxEdges([0, 0, 0], [0.6, 0.6, 0.9], C.gold, 1.4); for (const sd of [-1, 1]) { Sb.boxEdges([sd * 1.6, 0, 0], [2.2, 0.04, 0.8], C.blue, 1.2); for (let x = 0.6; x < 2.7; x += 0.18) Sb.seg([sd * x, 0, -0.4], [sd * x, 0, 0.4], C.blue, 0.6); }
  Sb.poly(ring([0, -0.45, 0], 0.32, 24), C.white, 1.2); Sb.build(s, SG, { spacing: 0.03 });
  const sat = [[-30, 19, -40], [-8, 19, -26], [20, 18, -18]]; const orbit = bez(sat[0], sat[1], sat[2], 30);
  const Ob = new Bag(1408); for (let i = 0; i < orbit.length - 1; i += 2) Ob.seg(orbit[i], orbit[i + 1], C.blue, 0.35); Ob.build(s, null, { spacing: 0.2, lineW: 0.3 });

  s.ups.push((t2, dt, lt) => { const u = ((lt * 0.012) % 1); const a = 1 - u, p = V.add(V.add(V.mul(sat[0], a * a), V.mul(sat[1], 2 * a * u)), V.mul(sat[2], u * u)); SG.position.set(p[0], p[1], p[2]); SG.rotation.y = lt * 0.1; });
  s.cam = { t: [4.2, 6.4, -8], yaw: 0.1, pitch: 0.07, dist: 33, sway: 0.04, distP: 1.3, tP: [4.6, 6.6, -8] };
  s.sky = { star: 1.1, band: 0.6, ang: -0.5, bx: -0.3, bw: 0.11, by: 0.3, band1: '#2A4F9A', band2: '#5A6AC8', hz: '#12305E', hzK: 0.45, hzY: 0.55, top: '#03050C' };
  return s;
}
