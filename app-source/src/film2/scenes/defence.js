// Defence: an air-defence radar station on a hill — a turning radar panel sweeping rings of signal, a white geodesic
// radome — an aircraft hangar with a jet (original shape) on the lit runway, and a patrol ship offshore.
import * as THREE from 'three';
import { Scn, Bag, C, rng, flows, bez, mix, V, ring, seaDots } from '../kit.js';
import { ground, hills, lattice, waves, sphereDots, truss } from './props.js';

export default function buildDefence() {
  const s = new Scn('defence'), r = rng(1701);
  const L = new Bag(1702); ground(L, -50, 40, -44, 2, 0.55, 0.26); hills(L, [[-44, 1.2, 2.8, 0.6, 5], [-56, 2.2, 4.4, 0.4, 8]]); L.build(s, null, { spacing: 0.25, dotW: 0.3, lineW: 0.4 });
  seaDots(s, [-40, 34, 3, 16], 0.45, { seed: 1703, w: 0.15 });

  /* ---- the radar hill ---- */
  const Hl = new Bag(1704), HC = [8, 0, -9];
  for (let i = 0; i < 2600; i++) { const a = r() * 6.283, q = Math.sqrt(r()) * 6.5, h = 2.2 * Math.pow(1 - q / 6.5, 1.4); Hl.dot([HC[0] + Math.cos(a) * q, h, HC[2] + Math.sin(a) * q * 0.7], r() < 0.12 ? C.gold : C.deep, 0.5 + (h / 2.2) * 0.6); }
  for (let k = 1; k <= 4; k++) { const q = k * 1.4, h = 2.2 * Math.pow(1 - q / 6.5, 1.4); Hl.poly(ring([HC[0], h, HC[2]], q, 80).map(p => [p[0], p[1], HC[2] + (p[2] - HC[2]) * 0.7]), C.blue, 0.4); }
  Hl.build(s, null, { spacing: 0.15, dotW: 1.2, lineW: 1.0 });
  const top = [HC[0], 2.2, HC[2]];
  const Rp = new Bag(1705); lattice(Rp, top, 2.4, 0.5, 0.3, 3, C.blue, 0.9, 1, { g: 1 }); Rp.build(s, null, { spacing: 0.05 });
  const RG = new THREE.Group(); RG.position.set(top[0], top[1] + 2.6, top[2]); s.add(RG); const Rb = new Bag(1706);
  for (let i = 0; i <= 16; i++) Rb.seg([-1.8 + i * 0.225, -1.0, 0.0], [-1.8 + i * 0.225, 1.0, 0.25], C.gold, 0.8);
  for (let j = 0; j <= 8; j++) Rb.seg([-1.8, -1.0 + j * 0.25, j * 0.03], [1.8, -1.0 + j * 0.25, j * 0.03], C.gold, 0.8);
  for (let i = 0; i < 300; i++) Rb.dot([-1.8 + r() * 3.6, -1 + r() * 2, 0.15], C.ice, 1.2);
  Rb.boxEdges([0, -1.3, -0.3], [0.6, 0.6, 0.6], C.ice, 1); Rb.build(s, RG, { spacing: 0.04, lineW: 1.6, dotW: 1.4 });
  waves(s, null, [top[0], top[1] + 2.6, top[2]], { rings: 4, per: 160, arc: 1.4, rate: 0.35, r0: 1.2, r1: 16, k: 1.6, colr: C.ice });
  // radome
  const Dm = new Bag(1707), DC = [12.4, 1.0, -10.6], DR = 2.1;
  for (let i = 0; i < 1500; i++) { const u = r() * 1.05 - 0.05, a = r() * 6.283, q = Math.sqrt(Math.max(0, 1 - u * u)); Dm.dot([DC[0] + Math.cos(a) * q * DR, DC[1] + u * DR, DC[2] + Math.sin(a) * q * DR], C.white, 0.75); }
  for (let k = 0; k < 10; k++) { const a = k / 10 * 3.1416; const arc = []; for (let i = 0; i <= 24; i++) { const t = i / 24 * Math.PI; arc.push([DC[0] + Math.cos(t) * Math.cos(a) * DR, DC[1] + Math.sin(t) * DR, DC[2] + Math.cos(t) * Math.sin(a) * DR]); } Dm.poly(arc, C.ice, 0.6); }
  for (let y = 0.3; y < 1; y += 0.3) Dm.poly(ring([DC[0], DC[1] + y * DR, DC[2]], DR * Math.sqrt(1 - y * y), 48), C.ice, 0.5);
  Dm.poly(ring([DC[0], DC[1], DC[2]], DR, 48), C.gold, 1.2); Dm.build(s, null, { spacing: 0.06, dotW: 1.2, lineW: 1.2 });

  /* ---- runway, hangar and a jet ---- */
  const Rw = new Bag(1708), rz = -2.6;
  for (const dz of [-1.0, 1.0]) for (let x = -34; x < 18; x += 0.55) Rw.dot([x, 0.04, rz + dz], C.white, 1.6);
  for (let x = -34; x < 18; x += 1.6) Rw.seg([x, 0.03, rz], [x + 0.8, 0.03, rz], C.ice, 0.6);
  for (let k = 0; k < 6; k++) Rw.dot([18.4 + k * 0.4, 0.05, rz], C.green, 3);
  // hangar (half-cylinder ribs)
  const hc = [-2.0, 0, -8.8]; for (let x = -2.6; x <= 2.6; x += 0.65) { const arc = []; for (let i = 0; i <= 20; i++) { const t = i / 20 * Math.PI; arc.push([hc[0] + x, Math.sin(t) * 2.2, hc[2] + Math.cos(t) * 2.6]); } Rw.poly(arc, C.blue, 0.7); }
  for (let i = 0; i < 40; i++) Rw.dot([hc[0] - 2.6 + r() * 5.2, 0.1, hc[2] + 2.65], C.warm, 2);
  // the jet (delta wing, twin tails) on the apron
  const J = [2.6, 0.45, -4.6], jet = (x, y, z) => [J[0] + x, J[1] + y, J[2] + z];
  Rw.poly([jet(2.6, 0, 0), jet(0.6, 0.12, 0.35), jet(-1.9, 0.1, 0.32), jet(-2.2, 0.05, 0), jet(-1.9, 0.1, -0.32), jet(0.6, 0.12, -0.35), jet(2.6, 0, 0)], C.ice, 1.4);
  for (const sd of [1, -1]) { Rw.poly([jet(0.8, 0.05, 0.3 * sd), jet(-1.4, 0, 2.0 * sd), jet(-1.9, 0, 1.9 * sd), jet(-1.8, 0.05, 0.3 * sd)], C.white, 1.2); Rw.poly([jet(-1.3, 0.1, 0.28 * sd), jet(-1.95, 1.0, 0.55 * sd), jet(-2.2, 1.0, 0.6 * sd), jet(-2.1, 0.1, 0.3 * sd)], C.white, 1.0); }
  Rw.poly([jet(1.7, 0.2, 0), jet(1.0, 0.38, 0.18), jet(0.4, 0.3, 0), jet(1.0, 0.38, -0.18), jet(1.7, 0.2, 0)], C.cyan, 1.2);
  for (let i = 0; i < 60; i++) Rw.dot(jet(-2.25 - r() * 0.15, 0.05 + r() * 0.1, (r() - 0.5) * 0.4), C.amber, 1.6);
  Rw.build(s, null, { spacing: 0.04, lineW: 1.2, dotW: 1.1 });

  /* ---- a patrol ship offshore ---- */
  const Sh = new Bag(1709), SZ = 9, SX = -2;
  const hull = []; for (let i = 0; i <= 30; i++) { const u = i / 30, x = SX - 4 + u * 8, w = 0.6 * Math.sqrt(Math.max(0, 1 - Math.pow(Math.max(0, u - 0.6) / 0.4, 2))); hull.push([x, 0.6, SZ + w]); }
  Sh.poly(hull.concat(hull.slice().reverse().map(p => [p[0], p[1], 2 * SZ - p[2]])), C.ice, 1.1, 1, true); Sh.boxEdges([SX - 0.6, 1.1, SZ], [2.2, 1.0, 0.9], C.ice, 1.0); Sh.seg([SX, 1.6, SZ], [SX, 3.0, SZ], C.ice, 0.9); Sh.dot([SX, 3.05, SZ], C.red, 3);
  Sh.build(s, null, { spacing: 0.05 });

  s.ups.push((t, dt, lt) => { RG.rotation.y = lt * 0.7; });
  s.cam = { t: [8.2, 2.8, -6.4], yaw: 0.16, pitch: 0.13, dist: 23, sway: 0.04, distP: 1.3, tP: [5.4, 3.4, -5.5] };
  s.sky = { star: 1.1, band: 0.55, ang: -0.45, bx: -0.3, bw: 0.1, by: 0.32, band1: '#2A4F9A', band2: '#5A6A9A', hz: '#12305E', hzK: 0.45, hzY: 0.55, top: '#03050C' };
  return s;
}
