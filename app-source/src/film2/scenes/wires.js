// Wires & Cables: a giant high-voltage cable cut open in layers (copper strands, insulation, gold screen, sheath)
// snaking away across the land with power pulsing toward you, cable drums on the right, copper cathodes, a power line far back.
import * as THREE from 'three';
import { Scn, Bag, C, rng, flows, bez, mix, V } from '../kit.js';
import { ground, hills, powerLine, vring, cylDots } from './props.js';

export default function buildWires() {
  const s = new Scn('wires'), r = rng(201);
  const L = new Bag(202); ground(L, -50, 40, -40, 10, 0.55, 0.3); hills(L, [[-46, 1.2, 2.6, 0.8, 2], [-58, 2.2, 4.4, 0.5, 4]]); L.build(s, null, { spacing: 0.25, dotW: 0.35, lineW: 0.4 });

  /* ---- the cable: a path from far left-back to the cut face in front ---- */
  const path = [...bez([34, 1.7, -30], [14, 1.7, -24], [9, 1.7, -12]).slice(0, -1), ...bez([9, 1.7, -12], [5.2, 1.7, -6], [5.2, 1.7, 0])];
  const cum = [0]; for (let i = 1; i < path.length; i++) cum.push(cum[i - 1] + V.len(V.sub(path[i], path[i - 1])));
  const at = d => { let i = 1; while (i < cum.length - 1 && cum[i] < d) i++; const t = (d - cum[i - 1]) / (cum[i] - cum[i - 1]); return V.lerp(path[i - 1], path[i], t); };
  const tanAt = d => V.norm(V.sub(at(Math.min(cum[cum.length - 1], d + 0.05)), at(Math.max(0, d - 0.05))));
  const R = 1.55, B = new Bag(203), len = cum[cum.length - 1];
  for (let d = 0; d < len - 0.1; d += 0.42) { // sheath rings along the body + helical lay lines
    const p = at(d), t = tanAt(d), n1 = V.norm(V.cross(t, [0, 1, 0])), n2 = V.cross(n1, t), pts = [];
    for (let k = 0; k <= 40; k++) { const a = k / 40 * 6.283; pts.push(V.add(p, V.add(V.mul(n1, Math.cos(a) * R), V.mul(n2, Math.sin(a) * R)))); }
    B.poly(pts, C.deep, 0.5 + 0.5 * (d / len));
    for (let h = 0; h < 6; h++) { const a = h / 6 * 6.283 + d * 0.35; B.dot(V.add(p, V.add(V.mul(n1, Math.cos(a) * R * 1.01), V.mul(n2, Math.sin(a) * R * 1.01))), C.gold, 1.2); }
  }
  // the cut face at z = 0 (facing you): stepped like a cable cut-away
  const F = [5.2, 1.7, 0];
  const strands = [[0, 0]]; for (let ringN = 1; ringN <= 3; ringN++) for (let k = 0; k < ringN * 6; k++) { const a = k / (ringN * 6) * 6.283; strands.push([Math.cos(a) * ringN * 0.24, Math.sin(a) * ringN * 0.24]); }
  for (const [sx, sy] of strands) { // copper strands stick out the furthest
    for (let z = 0; z <= 1.05; z += 0.09) B.poly(vring([F[0] + sx, F[1] + sy, F[2] + z], 0.11, 12), C.copper, z > 0.95 ? 1.6 : 0.7);
    for (let k = 0; k < 14; k++) { const a = r() * 6.283, q = Math.sqrt(r()) * 0.1; B.dot([F[0] + sx + Math.cos(a) * q, F[1] + sy + Math.sin(a) * q, F[2] + 1.06], C.warm, 2.2); }
  }
  for (const [rr, z1, colr, kk] of [[0.98, 0.7, C.cyan, 1.0], [1.18, 0.7, C.blue, 1.0], [1.3, 0.38, C.gold, 1.3], [1.42, 0.18, C.ice, 0.8], [R, 0.0, C.deep, 1.1]]) {
    B.poly(vring([F[0], F[1], F[2] + z1], rr, 72), colr, kk * 1.3); if (z1 > 0) B.poly(vring([F[0], F[1], F[2]], rr, 72), colr, kk * 0.5);
    for (let a = 0; a < 6.283; a += 0.35) B.seg([F[0] + Math.cos(a) * rr, F[1] + Math.sin(a) * rr, F[2]], [F[0] + Math.cos(a) * rr, F[1] + Math.sin(a) * rr, F[2] + z1], colr, kk * 0.4);
    for (let k = 0; k < 260; k++) { const a = r() * 6.283, q = rr - r() * 0.1; B.dot([F[0] + Math.cos(a) * q, F[1] + Math.sin(a) * q, F[2] + z1 + 0.01], colr, kk * 0.7); }
  }
  for (let k = 0; k < 90; k++) { const a = k / 90 * 6.283 * 3, z = 0.18 + (k / 90) * 0.2; B.dot([F[0] + Math.cos(a) * 1.3, F[1] + Math.sin(a) * 1.3, F[2] + z], C.gold, 1.8); } // screen wires
  B.build(s, null, { spacing: 0.05 });
  // power pulsing along the strands toward you
  const fl = []; for (let h = 0; h < 7; h++) { const a = h / 7 * 6.283, q = h ? 0.48 : 0, pts = []; for (let d = 0; d <= len; d += 0.5) { const p = at(d), t = tanAt(d), n1 = V.norm(V.cross(t, [0, 1, 0])), n2 = V.cross(n1, t); pts.push(V.add(p, V.add(V.mul(n1, Math.cos(a) * q), V.mul(n2, Math.sin(a) * q)))); } pts.push([F[0] + Math.cos(a) * q, F[1] + Math.sin(a) * q, 1.1]); fl.push(pts); }
  flows(s, fl, { count: 40, trail: 9, speed: 4.2, size: 0.11, spacing: 0.16, color: C.gold, head: C.white, k: 3.4, seed: 204, w: 0.5 });

  /* ---- cable drums on the right ---- */
  const D = new Bag(205);
  for (const [x, z, Rd, wd] of [[-2.4, -6.5, 2.1, 1.7], [-6.4, -11, 1.7, 1.4], [0.6, -14, 1.5, 1.2]]) {
    const y = Rd + 0.05;
    for (const sx of [-wd / 2, wd / 2]) { D.poly(vring([x + sx, y, z], Rd, 64, 'x'), C.gold, 1.1); D.poly(vring([x + sx, y, z], Rd * 0.3, 24, 'x'), C.ice, 0.9); for (let k = 0; k < 8; k++) { const a = k / 8 * 6.283; D.seg([x + sx, y + Math.sin(a) * Rd * 0.3, z + Math.cos(a) * Rd * 0.3], [x + sx, y + Math.sin(a) * Rd, z + Math.cos(a) * Rd], C.gold, 0.5); } }
    cylDots(D, [x - wd / 2, y, z], Rd * 0.82, wd, 1600, C.copper, 0.75, 'x', [0, 0.6, 1]);
    for (let w = -wd / 2 + 0.08; w < wd / 2; w += 0.12) D.poly(vring([x + w, y, z], Rd * 0.82, 48, 'x'), C.copper, 0.35);
  }
  // copper cathode plates stacked (left, partly under the words)
  for (let i = 0; i < 3; i++) for (let j = 0; j < 8; j++) D.boxEdges([10.6 + i * 1.3, 0.06 + j * 0.09, -1.5], [1.1, 0.05, 1.1], C.copper, 0.9);
  D.build(s, null, { spacing: 0.06 });

  /* ---- a power line across the back ---- */
  const Pl = new Bag(206), wires = powerLine(Pl, [[-34, -34], [-20, -35], [-6, -36], [8, -37], [22, -38]], 5.2, 0.5, 0.6);
  Pl.build(s, null, { spacing: 0.12, lineW: 0.6 });
  flows(s, wires, { count: 30, trail: 7, speed: 3.4, size: 0.08, spacing: 0.14, color: C.gold, k: 3, seed: 207, sample: false });

  s.cam = { t: [5.8, 2.4, -3.4], yaw: -0.42, pitch: 0.13, dist: 17, sway: 0.04, distP: 1.3, tP: [5.6, 2.4, -3.4] };
  s.sky = { star: 1.0, band: 0.55, ang: -0.45, bx: -0.3, bw: 0.1, by: 0.3, band1: '#2A4F9A', band2: '#B07A48', hz: '#14305E', hzK: 0.45, hzY: 0.5, top: '#03050C' };
  return s;
}
