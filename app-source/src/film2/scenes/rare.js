// Rare Earths & Magnets: a big electric motor cut open — copper coils on the stator, a spinning rotor of gold and blue
// magnets with field lines looping between them — in front of an open-pit mine and a refinery.
import * as THREE from 'three';
import { Scn, Bag, C, rng, flows, plume, bez, mix, V, ring } from '../kit.js';
import { ground, hills, vring, cylDots, column, tank, windTurbine } from './props.js';

export default function buildRare() {
  const s = new Scn('rare'), r = rng(2001);
  const L = new Bag(2002); ground(L, -50, 40, -44, 12, 0.55, 0.26); L.build(s, null, { dotW: 0.3 });

  /* ---- open-pit mine (stepped rings) behind ---- */
  const M = new Bag(2003), mc = [-8, 0, -24];
  for (let k = 0; k < 9; k++) { const a = 15 - k * 1.5, b = 7 - k * 0.7, y = -k * 0.9 + 0.1, pts = []; for (let i = 0; i <= 100; i++) { const t = i / 100 * 6.283; pts.push([mc[0] + Math.cos(t) * a, y, mc[2] + Math.sin(t) * b]); } M.poly(pts, k % 2 ? C.gold : C.ice, 0.55);
    for (let i = 0; i < 220; i++) { const t = r() * 6.283, q = 1 - r() * 0.09; M.dot([mc[0] + Math.cos(t) * a * q, y - r() * 0.85, mc[2] + Math.sin(t) * b * q], C.deep, 0.6); } }
  for (let i = 0; i < 4; i++) M.dot([mc[0] - 6 + i * 3, -2.5 - i, mc[2] + 2], C.amber, 3);
  M.build(s, null, { spacing: 0.12, dotW: 0.6, lineW: 0.6 });
  const Rf = new Bag(2004); column(Rf, [10.5, 0, -16], 0.5, 6); column(Rf, [12, 0, -17], 0.4, 4.5); tank(Rf, [14, 0, -15], 1.1, 1.6); tank(Rf, [8.5, 0, -18.5], 1.0, 1.4); Rf.build(s, null, { spacing: 0.08, dotW: 0.6, lineW: 0.6 });
  const WT = windTurbine(s, s.group, [18, 0, -22], 6.5, 2005);

  /* ---- the motor (axis toward you), cut open ---- */
  const MG = new THREE.Group(); MG.position.set(4.6, 3.6, -5); MG.rotation.y = -0.42; s.add(MG);
  const St = new Bag(2006), Ro = 3.0, Ri = 2.0, Dp = 2.2;
  for (const z of [0, -Dp]) { St.poly(vring([0, 0, z], Ro, 120), C.ice, 1.2); St.poly(vring([0, 0, z], Ri - 0.05, 120), C.ice, 0.8); }
  for (let a = 0; a < 6.283; a += 0.26) St.seg([Math.cos(a) * Ro, Math.sin(a) * Ro, 0], [Math.cos(a) * Ro, Math.sin(a) * Ro, -Dp], C.blue, 0.5);
  const NS = 24; for (let k = 0; k < NS; k++) { const a = k / NS * 6.283, c = Math.cos(a), sn = Math.sin(a); // stator teeth wound with copper
    for (let w = 0; w < 7; w++) { const rr = Ri + 0.15 + w * 0.1, hw = 0.13; St.poly([[c * rr - sn * hw, sn * rr + c * hw, 0.08], [c * rr + sn * hw, sn * rr - c * hw, 0.08], [c * rr + sn * hw, sn * rr - c * hw, -Dp - 0.08], [c * rr - sn * hw, sn * rr + c * hw, -Dp - 0.08]], C.copper, 0.55, 1, true); } }
  for (let i = 0; i < 1500; i++) { const a = r() * 6.283, q = Ri + 0.1 + r() * (Ro - Ri - 0.1); St.dot([Math.cos(a) * q, Math.sin(a) * q, 0.02], C.copper, 0.6); }
  St.build(s, MG, { spacing: 0.04, lineW: 1.3, dotW: 1.2 });
  const RT = new THREE.Group(); MG.add(RT); const Rb = new Bag(2007), NP = 8;
  for (let k = 0; k < NP; k++) { const a0 = k / NP * 6.283, a1 = (k + 0.82) / NP * 6.283, colr = k % 2 ? C.gold : C.blue, pts = [];
    for (let i = 0; i <= 10; i++) { const a = a0 + (a1 - a0) * i / 10; pts.push([Math.cos(a) * 1.85, Math.sin(a) * 1.85, 0.05]); } for (let i = 10; i >= 0; i--) { const a = a0 + (a1 - a0) * i / 10; pts.push([Math.cos(a) * 1.35, Math.sin(a) * 1.35, 0.05]); }
    Rb.poly(pts, colr, 1.6, 1, true); for (let i = 0; i < 160; i++) { const a = a0 + r() * (a1 - a0), q = 1.35 + r() * 0.5; Rb.dot([Math.cos(a) * q, Math.sin(a) * q, -r() * Dp], colr, 1.1); } }
  Rb.poly(vring([0, 0, 0.05], 1.3, 60), C.ice, 1.0); Rb.poly(vring([0, 0, 0.05], 0.35, 30), C.white, 1.4);
  for (let z = 1.2; z >= -Dp - 1.2; z -= 0.08) for (let k = 0; k < 6; k++) { const a = k / 6 * 6.283; Rb.dot([Math.cos(a) * 0.3, Math.sin(a) * 0.3, z], C.ice, 0.9); } // shaft
  for (let k = 0; k < NP; k++) { const a = (k + 0.41) / NP * 6.283, b = (k + 1.41) / NP * 6.283, m = (a + b) / 2, pts = []; // field lines between neighbouring poles
    for (let i = 0; i <= 16; i++) { const u = i / 16, ang = a + (b - a) * u, rr = 1.9 + Math.sin(Math.PI * u) * 0.55; pts.push([Math.cos(ang) * rr, Math.sin(ang) * rr, 0.25]); } Rb.poly(pts, C.cyan, 0.7); }
  Rb.build(s, RT, { spacing: 0.04, lineW: 1.3, dotW: 1.2 });

  /* ---- ore to refinery to motor ---- */
  const lanes = [bez([-2, 0.05, -18], [4, 0.05, -14], [10.5, 0.05, -16], 30), bez([10.5, 0.05, -15], [8, 0.05, -8], [4.6, 0.05, -4], 30)];
  flows(s, lanes, { count: 14, trail: 7, speed: 2.4, size: 0.09, spacing: 0.14, color: C.gold, head: C.white, k: 3, seed: 2008, w: 0.3 });

  s.ups.push((t, dt, lt) => { RT.rotation.z = -lt * 0.5; WT.rotation.z = -lt * 0.8; });
  s.cam = { t: [3.6, 3.4, -6], yaw: 0.1, pitch: 0.12, dist: 22, sway: 0.04, distP: 1.3, tP: [4.0, 3.6, -6] };
  s.sky = { star: 1.05, band: 0.55, ang: -0.45, bx: -0.3, bw: 0.1, by: 0.32, band1: '#3A3A9A', band2: '#A8804A', hz: '#14305E', hzK: 0.45, hzY: 0.55, top: '#03050C' };
  return s;
}
