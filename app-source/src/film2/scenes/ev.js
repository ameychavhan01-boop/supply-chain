// EV Batteries: a battery pack opened up — rows of cylinder cells glowing at their tops, one module lifted out above it —
// with energy flowing into an electric car at its charger, lithium brine ponds and grid storage units behind.
import * as THREE from 'three';
import { Scn, Bag, C, rng, flows, bez, mix, V, ring } from '../kit.js';
import { ground, car, cylDots, sphereDots } from './props.js';

export default function buildEV() {
  const s = new Scn('ev'), r = rng(2101);
  const L = new Bag(2102); ground(L, -50, 40, -44, 12, 0.5, 0.26); L.build(s, null, { dotW: 0.3 });

  /* ---- lithium brine ponds (left-back, under the words) ---- */
  const Pd = new Bag(2103);
  for (let i = 0; i < 6; i++) { const x0 = -22 + (i % 3) * 6.2, z0 = -14 - Math.floor(i / 3) * 5, colr = [C.cyan, C.green, C.ice][i % 3];
    Pd.poly([[x0, 0.05, z0], [x0 + 5.6, 0.05, z0], [x0 + 5.6, 0.05, z0 - 4.4], [x0, 0.05, z0 - 4.4]], C.white, 0.6, 1, true);
    for (let k = 0; k < 500; k++) Pd.dot([x0 + 0.2 + r() * 5.2, 0.04, z0 - 0.2 - r() * 4.0], colr, 0.35 + r() * 0.4); }
  Pd.build(s, null, { dotW: 0.5, lineW: 0.6, spacing: 0.1 });
  // grid storage units (containers with cooling grilles)
  for (let i = 0; i < 4; i++) { const c = [9.5 + i * 1.6, 1.0, -14 - i * 0.3]; Pd.boxEdges(c, [1.3, 2.0, 3.6], C.ice, 0.8); }

  /* ---- the battery pack ---- */
  const P = new Bag(2104), O = [1.2, 0.3, -3.6], nx = 12, nz = 7, sp = 0.42;
  P.boxEdges([O[0] + nx * sp / 2 - sp / 2, O[1] + 0.35, O[2] - nz * sp / 2 + sp / 2], [nx * sp + 0.3, 0.9, nz * sp + 0.3], C.blue, 1.0);
  for (let i = 0; i < nx; i++) for (let k = 0; k < nz; k++) { const c = [O[0] + i * sp, O[1], O[2] - k * sp]; if (i >= 4 && i < 8 && k >= 2 && k < 5) continue; // the lifted module's place
    cylDots(P, c, 0.16, 0.7, 26, C.ice, 0.55); P.poly(ring([c[0], c[1] + 0.72, c[2]], 0.16, 14), C.gold, 1.3); P.dot([c[0], c[1] + 0.74, c[2]], C.white, 2.2); }
  for (let i = 0; i < nx; i++) P.seg([O[0] + i * sp, O[1] + 0.78, O[2] + 0.1], [O[0] + i * sp, O[1] + 0.78, O[2] - nz * sp + 0.3], C.gold, 0.6); // bus bars
  P.build(s, null, { spacing: 0.04, lineW: 1.4, dotW: 1.4 });
  const MG = new THREE.Group(); MG.position.set(O[0] + 4 * sp, O[1] + 1.9, O[2] - 2 * sp); s.add(MG); const Mb = new Bag(2105);
  Mb.boxEdges([1.5 * sp, 0.35, -1 * sp], [4 * sp + 0.15, 0.85, 3 * sp + 0.15], C.cyan, 1.3);
  for (let i = 0; i < 4; i++) for (let k = 0; k < 3; k++) { const c = [i * sp, 0, -k * sp]; cylDots(Mb, c, 0.16, 0.7, 30, C.white, 0.7); Mb.poly(ring([c[0], 0.72, c[2]], 0.16, 14), C.gold, 1.6); Mb.dot([c[0], 0.74, c[2]], C.white, 3); }
  Mb.build(s, MG, { spacing: 0.035, lineW: 1.5, dotW: 1.5 });
  for (const [dx, dz] of [[-0.3, 0.3], [2 * sp, 0.3]]) P.seg([MG.position.x + dx, O[1] + 0.9, MG.position.z + dz], [MG.position.x + dx, MG.position.y, MG.position.z + dz], C.cyan, 0.4);

  /* ---- the car at its charger ---- */
  const Cb = new Bag(2106); car(Cb, [9.6, 0.02, -5.2], 4.4, { colr: C.white, k: 1.3 });
  const ch = [12.6, 0, -6.8]; Cb.boxEdges([ch[0], 0.9, ch[2]], [0.5, 1.8, 0.4], C.ice, 1.2); for (let y = 0.4; y < 1.6; y += 0.2) Cb.dot([ch[0] - 0.26, y, ch[2] + 0.21], C.green, 2.0);
  Cb.build(s, null, { spacing: 0.035, lineW: 1.4, dotW: 1.2 });
  const cable = bez([ch[0] - 0.2, 1.2, ch[2] + 0.2], [12.2, 0.2, -5.6], [11.6, 0.9, -5.6], 20);
  const flowsP = [bez([O[0] + nx * sp, 0.5, O[2] - 1.2], [6.5, 0.2, -5.5], [ch[0], 0.05, ch[2]], 30), cable, bez([10, 0.05, -14], [11.5, 0.05, -10], [ch[0], 0.05, ch[2] - 0.2], 24)];
  const Fb = new Bag(2107); flowsP.forEach(p => Fb.poly(p, C.blue, 0.5)); Fb.build(s, null, { spacing: 0.06, lineW: 0.5 });
  flows(s, flowsP, { count: 20, trail: 8, speed: 2.6, size: 0.08, spacing: 0.12, color: C.green, head: C.white, k: 3, seed: 2108, w: 0.3 });

  s.ups.push((t, dt, lt) => { MG.position.y = O[1] + 1.9 + Math.sin(t * 0.8) * 0.12; MG.rotation.y = Math.sin(t * 0.3) * 0.08; });
  s.cam = { t: [5.8, 1.6, -5], yaw: 0.28, pitch: 0.3, dist: 18, sway: 0.04, distP: 1.3, tP: [5.0, 1.8, -5] };
  s.sky = { star: 1.0, band: 0.55, ang: -0.45, bx: -0.3, bw: 0.1, by: 0.32, band1: '#2A6A8A', band2: '#5A9A6A', hz: '#12305E', hzK: 0.4, hzY: 0.6, top: '#03050C' };
  return s;
}
