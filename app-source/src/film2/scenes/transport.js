// Transport & Logistics: a container port at night — a big container ship at the quay, two ship-to-shore cranes,
// stacks of containers, a freight train leaving along the yard, and a plane climbing away overhead.
import * as THREE from 'three';
import { Scn, Bag, C, rng, flows, bez, mix, V, ring, seaDots } from '../kit.js';
import { ground, containers, lattice, truss, plane } from './props.js';

export default function buildTransport() {
  const s = new Scn('transport'), r = rng(1501);
  const L = new Bag(1502); ground(L, -50, 40, -44, -2, 0.55, 0.26); L.build(s, null, { dotW: 0.3 });
  seaDots(s, [-40, 34, -1.5, 14], 0.42, { seed: 1503, w: 0.2 });
  const Qy = new Bag(1504); Qy.seg([-40, 0.3, -1.6], [34, 0.3, -1.6], C.gold, 1.2); for (let x = -40; x < 34; x += 0.4) Qy.dot([x, 0.32, -1.7], C.warm, 1.4); Qy.build(s, null, { spacing: 0.1 });

  /* ---- the ship alongside the quay (bow to the right) ---- */
  const SG = new THREE.Group(); SG.position.set(3.5, 0, 1.6); s.add(SG); const Sb = new Bag(1505), Ls = 10.5, Ws = 1.6;
  const deck = []; for (let i = 0; i <= 40; i++) { const u = i / 40, x = -Ls / 2 + u * Ls, w = u > 0.82 ? Ws * Math.sqrt(Math.max(0, 1 - Math.pow((u - 0.82) / 0.18, 2))) : Ws; deck.push([x, 1.3, w]); }
  const outline = deck.concat(deck.slice().reverse().map(p => [p[0], p[1], -p[2]])); Sb.poly(outline.map(p => [p[0], p[1], p[2]]), C.gold, 1.4, 1, true); Sb.poly(outline.map(p => [p[0], 0.05, p[2] * 0.85]), C.blue, 0.8, 1, true);
  for (let i = 0; i < outline.length; i += 2) Sb.seg([outline[i][0], 1.3, outline[i][2]], [outline[i][0], 0.05, outline[i][2] * 0.85], C.blue, 0.35);
  containers(Sb, [-4.2, 1.3, 1.25], 6, 4, 6, { L: 1.15 });
  Sb.boxEdges([-4.9, 2.6, 0], [1.0, 2.6, 3.0], C.ice, 1.1); for (let y = 1.6; y < 3.8; y += 0.3) for (let z = -1.3; z < 1.4; z += 0.22) if (r() < 0.7) Sb.dot([-4.39, y, z], C.warm, 2);
  Sb.build(s, SG, { spacing: 0.05, lineW: 1.3, dotW: 1.3 });

  /* ---- ship-to-shore cranes ---- */
  const Cr = new Bag(1506);
  for (const x of [1.2, 6.6]) { for (const z of [-2.6, -5.6]) for (const dx of [-1.0, 1.0]) Cr.seg([x + dx, 0, z], [x + dx, 6.8, z], C.gold, 1.2);
    for (const dx of [-1.0, 1.0]) { Cr.seg([x + dx, 6.8, -5.6], [x + dx, 6.8, -2.6], C.gold, 1.0); Cr.seg([x + dx, 3.2, -5.6], [x + dx, 3.2, -2.6], C.gold, 0.7); Cr.seg([x + dx, 0, -5.6], [x + dx, 3.2, -2.6], C.gold, 0.5); }
    truss(Cr, [x, 7.2, -8.5], [x, 7.2, 4.6], 0.32, C.gold, 1.0, 22); Cr.seg([x, 9.6, -5.6], [x, 7.2, 4.6], C.ice, 0.7); Cr.seg([x, 9.6, -5.6], [x, 7.2, -8.5], C.ice, 0.7); Cr.seg([x, 6.8, -4.1], [x, 9.6, -5.6], C.gold, 1.0);
    Cr.boxEdges([x, 6.7, 2.2], [0.8, 0.5, 0.8], C.ice, 1.2); Cr.seg([x, 6.4, 2.2], [x, 3.6, 2.2], C.ice, 0.6); Cr.boxEdges([x, 3.3, 2.2], [1.2, 0.5, 0.5], C.amber, 1.2); Cr.dot([x, 9.7, -5.6], C.red, 3.5); }
  // the container yard + trucks
  containers(Cr, [-14, 0, -6], 8, 3, 5, { L: 1.15 }); containers(Cr, [10.5, 0, -7.5], 5, 3, 4, { L: 1.15 });
  Cr.build(s, null, { spacing: 0.05, lineW: 1.2 });

  /* ---- freight train along the yard ---- */
  const Tr = new Bag(1507), tz = -10.8;
  for (const dz of [-0.35, 0.35]) Tr.seg([-40, 0.08, tz + dz], [34, 0.08, tz + dz], C.ice, 0.8); for (let x = -40; x < 34; x += 0.6) Tr.seg([x, 0.04, tz - 0.5], [x, 0.04, tz + 0.5], C.blue, 0.35);
  const TG = new THREE.Group(); s.add(TG); const Tw = new Bag(1508);
  Tw.boxEdges([0, 0.9, tz], [3.2, 1.6, 1.1], C.gold, 1.2); Tw.dot([1.62, 1.2, tz], C.white, 4); for (let i = 1; i <= 7; i++) containers(Tw, [-1.6 - i * 3.0 - 1.1, 0.35, tz + 0.25], 2, 1, 1, { L: 1.3 });
  Tw.build(s, TG, { spacing: 0.06 });

  /* ---- plane climbing away ---- */
  const PG = new THREE.Group(); s.add(PG); const Pb = new Bag(1509); plane(Pb, [0, 0, 0], 4.2); Pb.build(s, PG, { spacing: 0.04, dotW: 1.4, lineW: 1.4 });
  const fp = bez([-30, 4, -30], [-6, 9, -18], [22, 17, -12], 40); const Fp = new Bag(1510); for (let i = 0; i < fp.length - 1; i += 2) Fp.seg(fp[i], fp[i + 1], C.blue, 0.3); Fp.build(s, null, { spacing: 0.2, lineW: 0.3 });

  s.ups.push((t, dt, lt) => { TG.position.x = -4 + ((lt * 0.6) % 30) - 15; SG.position.y = Math.sin(t * 0.6) * 0.03;
    const u = 0.45 + ((lt * 0.025) % 0.55), a = 1 - u, p = V.add(V.add(V.mul(fp[0], a * a), V.mul([-6, 9, -18], 2 * a * u)), V.mul(fp[fp.length - 1], u * u)), d = V.norm(V.sub(V.add(V.add(V.mul(fp[0], -2 * a), V.mul([-6, 9, -18], 2 - 4 * u)), V.mul(fp[fp.length - 1], 2 * u)), [0, 0, 0]));
    PG.position.set(p[0], p[1], p[2]); PG.rotation.set(0, -Math.atan2(d[2], d[0]), Math.asin(d[1]) * 0.8); });
  s.cam = { t: [3.4, 3.6, -3], yaw: 0.22, pitch: 0.15, dist: 31, sway: 0.04, distP: 1.3, tP: [3.6, 3.8, -3] };
  s.sky = { star: 1.0, band: 0.55, ang: -0.45, bx: -0.3, bw: 0.1, by: 0.32, band1: '#2A4F9A', band2: '#A8804A', hz: '#14305E', hzK: 0.45, hzY: 0.55, top: '#03050C' };
  return s;
}
