// Fallback scene for a chain that has no picture yet: a slowly turning holographic tower, one ring per level,
// one dot per company (made from the chain's real counts). Keeps the film working if a new chain is added.
import * as THREE from 'three';
import { Scn, Bag, C, rng, ring, mix } from '../kit.js';
export default function generic(c) {
  const s = new Scn('gen-' + c.id), r = rng(7), b = new Bag(8), T = new THREE.Group(); s.add(T);
  const L = Math.max(2, c.lv || 5), N = Math.max(8, c.n || 30);
  for (let i = 0; i < L; i++) { const y = 0.6 + i * 1.3, R = 3.2 - i * 0.22; b.poly(ring([0, 0, 0], R, 96, y), i % 2 ? C.blue : C.gold, 0.9);
    for (let k = 0; k < 120; k++) { const a = r() * 6.283; b.dot([Math.cos(a) * R * (0.2 + r() * 0.8), y, Math.sin(a) * R * (0.2 + r() * 0.8)], C.deep, 0.5); } }
  for (let j = 0; j < N; j++) { const i = j % L, y = 0.6 + i * 1.3, a = r() * 6.283, R = (3.2 - i * 0.22) * (0.5 + r() * 0.45); b.dot([Math.cos(a) * R, y + 0.05, Math.sin(a) * R], mix(C.gold, C.white, r()), 2.4); }
  for (let k = 0; k < 6; k++) { const a = k / 6 * 6.283; b.seg([Math.cos(a) * 3.2, 0.6, Math.sin(a) * 3.2], [Math.cos(a) * (3.2 - (L - 1) * 0.22), 0.6 + (L - 1) * 1.3, Math.sin(a) * (3.2 - (L - 1) * 0.22)], C.blue, 0.6); }
  for (let x = -20; x <= 20; x += 0.6) for (let z = -20; z <= 8; z += 0.6) b.dot([x, 0, z], C.deep, 0.25);
  b.build(s, T, { spacing: 0.06 });
  s.ups.push((t, dt, lt) => { T.rotation.y = lt * 0.08; });
  s.cam = { t: [0, 3.2, 0], yaw: 0.2, pitch: 0.18, dist: 22, distP: 1.3, tP: [0, 3, 0] };
  s.sky = { star: 1.0, band: 0.5, ang: -0.5, bx: -0.3, bw: 0.1, by: 0.3, band1: '#2A4F9A', band2: '#6A5AA8', hz: '#10285A', hzK: 0.4, hzY: 0.5, top: '#03050C' };
  return s;
}
