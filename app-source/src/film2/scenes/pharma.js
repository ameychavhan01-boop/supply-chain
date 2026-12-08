// Pharma & Healthcare: a tall DNA double helix turning slowly above a medicine plant (steel reactors and pipes),
// molecules floating around it, and a hospital with lit windows behind.
import * as THREE from 'three';
import { Scn, Bag, C, rng, flows, bez, mix, V, ring } from '../kit.js';
import { ground, hills, building, molecule, hexRing, cylDots, sphereDots } from './props.js';

export default function buildPharma() {
  const s = new Scn('pharma'), r = rng(501);
  const L = new Bag(502); ground(L, -50, 40, -40, 10, 0.55, 0.3); hills(L, [[-44, 1.0, 2.4, 0.7, 3], [-56, 2.0, 4.0, 0.45, 5]]); L.build(s, null, { spacing: 0.25, dotW: 0.35, lineW: 0.4 });

  /* ---- DNA helix ---- */
  const HX = new THREE.Group(); HX.position.set(4.0, 0.8, -7); s.add(HX);
  const Hb = new Bag(503), R = 1.35, Hh = 11.5, turns = 3.2, n = 220, s1 = [], s2 = [];
  for (let i = 0; i <= n; i++) { const u = i / n, a = u * turns * 6.283, y = u * Hh; s1.push([Math.cos(a) * R, y, Math.sin(a) * R]); s2.push([Math.cos(a + Math.PI) * R, y, Math.sin(a + Math.PI) * R]); }
  Hb.poly(s1, C.gold, 1.5); Hb.poly(s2, C.blue, 1.5);
  for (let i = 0; i <= n; i += 2) { sphereDots(Hb, s1[i], 0.09, 8, C.gold, 1.4); sphereDots(Hb, s2[i], 0.09, 8, C.cyan, 1.4); }
  for (let i = 0; i <= n; i += 5) { const a = s1[i], b = s2[i], m = V.lerp(a, b, 0.5); Hb.seg(a, m, C.warm, 0.9); Hb.seg(m, b, C.ice, 0.9); Hb.dot(m, C.white, 2.4); }
  Hb.build(s, HX, { spacing: 0.035 });
  // rings of light at the base of the helix
  const Bs = new Bag(504); for (const rr of [2.2, 2.6, 3.2]) Bs.poly(ring([4.0, 0.05, -7], rr, 96), rr < 2.3 ? C.gold : C.blue, rr < 2.3 ? 1.2 : 0.6); Bs.build(s, null, { spacing: 0.05 });

  /* ---- molecules floating ---- */
  const MG = new THREE.Group(); s.add(MG); const Mb = new Bag(505);
  const ring6 = hexRing(0.7, 0, 0, 0, C.gold); const atoms = ring6.concat([[1.4, 0.4, 0, C.ice, 0.18], [2.1, 0, 0, C.red, 0.2], [-1.4, 0.4, 0, C.cyan, 0.2], [-1.4, 1.2, 0.3, C.ice, 0.16]]);
  const bonds = [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 0], [0, 6], [6, 7], [3, 8], [8, 9]];
  molecule(Mb, [8.6, 6.6, -6], atoms, bonds, 0.9); molecule(Mb, [-0.6, 8.2, -9], atoms, bonds, 0.7);
  molecule(Mb, [9.2, 2.6, -2.5], hexRing(0.5, 0, 0, 0, C.cyan).concat([[1.0, 0.3, 0, C.gold, 0.18]]), [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 0], [0, 6]], 0.8);
  Mb.build(s, MG, { spacing: 0.04 });

  /* ---- the medicine plant: steel reactors with domes, pipes ---- */
  const P = new Bag(506);
  for (const [x, z, Rv, h] of [[-0.6, -4.2, 0.9, 2.6], [1.6, -3.2, 0.75, 2.2], [-2.8, -6.6, 0.95, 3.0], [9.6, -9.6, 0.8, 2.4], [11.6, -8.0, 0.7, 2.0]]) {
    cylDots(P, [x, 0.4, z], Rv, h, Math.round(Rv * h * 120), C.ice, 0.6, 'y', [0.5, 0.5, 1]); for (const y of [0.4, 0.4 + h]) P.poly(ring([x, y, z], Rv, 40), C.gold, 1.0);
    for (let k = 0; k < 80; k++) { const a = r() * 6.283, u = r(), q = Rv * Math.sqrt(1 - u * u); P.dot([x + Math.cos(a) * q, 0.4 + h + u * Rv * 0.6, z + Math.sin(a) * q], C.ice, 0.8); }
    for (const a of [0.6, 2.2, 3.8, 5.4]) P.seg([x + Math.cos(a) * Rv, 0, z + Math.sin(a) * Rv], [x + Math.cos(a) * Rv, 0.4, z + Math.sin(a) * Rv], C.blue, 0.7);
    P.dot([x + Rv * 0.7, 0.4 + h * 0.5, z + Rv * 0.7], C.green, 3);
  }
  for (const y of [1.2, 1.5, 3.0]) P.poly([[-2.8, y, -6.6], [-0.6, y, -4.2], [1.6, y, -3.2], [5.0, y, -5.0], [9.6, y, -9.6], [11.6, y, -8.0]], C.gold, 0.6);
  P.build(s, null, { spacing: 0.05 });

  /* ---- hospital + city behind ---- */
  const Hs = new Bag(507);
  building(Hs, [-8.5, 0, -14], 6.0, 4.2, 2.6, { tint: C.white, p: 0.7, fins: 10, ek: 0.6 }); building(Hs, [-8.5, 0, -18], 3.0, 7.2, 2.4, { tint: C.white, p: 0.65, mast: 1.0 });
  const cr = [-8.5, 5.0, -12.68]; Hs.seg([cr[0] - 0.55, cr[1], cr[2]], [cr[0] + 0.55, cr[1], cr[2]], C.green, 2.4); Hs.seg([cr[0], cr[1] - 0.55, cr[2]], [cr[0], cr[1] + 0.55, cr[2]], C.green, 2.4);
  for (const [x, z, w, h] of [[-15, -20, 2, 3.6], [-2, -21, 2.4, 4.6], [3, -24, 2, 3.2], [-20, -24, 2.6, 5], [13, -22, 2.4, 3.8]]) building(Hs, [x, 0, z], w, h, 2, { p: 0.5, ek: 0.4 });
  Hs.build(s, null, { spacing: 0.08, quadW: 1.1 });
  // supply routes: plant -> hospital -> city
  const rt = [bez([1.6, 0.05, -3.2], [-3, 0.05, -8], [-8.5, 0.05, -12.6]), bez([-2.8, 0.05, -6.6], [-12, 0.05, -10], [-15, 0.05, -19])];
  flows(s, rt, { count: 14, trail: 8, speed: 2.4, size: 0.08, spacing: 0.13, color: C.green, head: C.white, k: 2.8, seed: 508, w: 0.3 });

  s.ups.push((t, dt, lt) => { HX.rotation.y = lt * 0.12; MG.position.y = Math.sin(t * 0.5) * 0.15; });
  s.cam = { t: [3.2, 4.8, -7], yaw: 0.1, pitch: 0.07, dist: 27, sway: 0.04, distP: 1.3, tP: [2.8, 4.8, -7] };
  s.sky = { star: 1.0, band: 0.55, ang: -0.5, bx: -0.3, bw: 0.11, by: 0.3, band1: '#2A6A8A', band2: '#6A5AA8', hz: '#123A5A', hzK: 0.45, hzY: 0.5, top: '#03060C' };
  return s;
}
