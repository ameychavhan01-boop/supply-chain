// Textiles & Apparel: a long sheet of woven cloth flowing and rippling out of a loom; behind it, rows of spinning
// bobbins feed hundreds of threads into the loom; cotton plants glow in the field in front.
import * as THREE from 'three';
import { Scn, Bag, C, rng, flows, bez, mix, V, ring } from '../kit.js';
import { ground, cloth, cylDots, sphereDots, truss } from './props.js';

export default function buildTextile() {
  const s = new Scn('textile'), r = rng(1901);
  const L = new Bag(1902); ground(L, -50, 40, -40, 12, 0.5, 0.26); L.build(s, null, { dotW: 0.3 });

  /* ---- spinning bobbins and threads feeding the loom ---- */
  const Sp = new Bag(1903), LX = 1.0, LZ = -6.0, LY = 2.6; // loom front beam
  for (let row = 0; row < 4; row++) for (let i = 0; i < 12; i++) { const x = -4.5 + i * 0.75, z = -10.5 - row * 1.3, c = [x, 0.4 + row * 0.15, z];
    cylDots(Sp, c, 0.16, 0.9, 50, row % 2 ? C.gold : C.ice, 1.0); Sp.poly(ring([c[0], c[1] + 0.9, c[2]], 0.16, 12), C.white, 1.2);
    Sp.seg([c[0], c[1] + 0.9, c[2]], [LX - 3.2 + (i + row * 12) * 0.135, LY + 0.1, LZ - 0.6], row % 2 ? C.gold : C.ice, 0.35); }
  // the loom frame
  Sp.boxEdges([LX, 1.4, LZ - 0.4], [7.0, 2.8, 1.4], C.blue, 0.9); truss(Sp, [LX - 3.5, 2.9, LZ - 0.4], [LX + 3.5, 2.9, LZ - 0.4], 0.14, C.blue, 0.7, 12);
  for (let x = LX - 3.3; x < LX + 3.4; x += 0.12) Sp.seg([x, LY + 0.1, LZ - 0.6], [x, LY - 0.05, LZ + 0.2], C.ice, 0.5); // warp threads into the shed
  for (let i = 0; i < 8; i++) Sp.dot([LX - 3.3 + i * 0.95, 2.95, LZ - 0.4], C.white, 2.6);
  Sp.build(s, null, { spacing: 0.05, lineW: 1.1 });

  /* ---- the cloth flowing out toward you and to the right ---- */
  const CG = new THREE.Group(); CG.position.set(LX - 3.3, LY - 0.1, LZ + 0.2); CG.rotation.set(-0.28, 0.0, 0); s.add(CG);
  cloth(s, CG, [0, 0, 0], 6.6, 7.2, { step: 0.055, amp: 0.7, seed: 1904, c1: C.gold, c2: C.cyan, wt: 2.4 });

  /* ---- fabric rolls + cotton field ---- */
  const F = new Bag(1905);
  for (const [x, z, colr] of [[10.5, -4.5, C.gold], [11.0, -6.2, C.cyan], [9.6, -7.6, C.violet]]) { cylDots(F, [x - 1.2, 0.5, z], 0.5, 2.4, 500, colr, 0.8, 'x'); for (let w = 0; w <= 2.4; w += 0.3) F.poly(ring([0, 0, 0], 0.5, 24).map(p => [x - 1.2 + w, 0.5 + p[2], z + p[0]]), colr, 0.4); }
  for (let i = 0; i < 160; i++) { const x = -18 + r() * 14, z = -2 + r() * 10, h = 0.4 + r() * 0.5; F.seg([x, 0, z], [x, h, z], C.green, 0.5); sphereDots(F, [x, h + 0.08, z], 0.09, 10, C.white, 1.3); }
  F.build(s, null, { spacing: 0.05 });
  const tr = [bez([10, 0.05, -4], [0, 0.05, 2], [-30, 0.05, -12], 40), bez([10, 0.05, -7], [20, 0.05, 0], [34, 0.05, -14], 40)];
  flows(s, tr, { count: 12, trail: 7, speed: 3, size: 0.08, spacing: 0.14, color: C.gold, head: C.white, k: 3, seed: 1906, w: 0.3 });

  s.cam = { t: [1.6, 4.0, -5], yaw: 0.2, pitch: 0.12, dist: 21, sway: 0.04, distP: 1.3, tP: [3.0, 2.6, -4] };
  s.sky = { star: 1.0, band: 0.55, ang: -0.45, bx: -0.3, bw: 0.1, by: 0.32, band1: '#4A3A9A', band2: '#B07A48', hz: '#1A2A5A', hzK: 0.45, hzY: 0.55, top: '#04040C' };
  return s;
}
