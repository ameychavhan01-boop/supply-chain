// Scene 0 — the Earth: dotted continents, gold city lights, trade arcs with moving pulses, an orbit of dots.
import * as THREE from 'three';
import { Scn, Bag, C, rng, ll, landDots, cityHeat, CITIES, flows, mix, V } from '../kit.js';

export function globe(s, R, opt = {}) {
  const g = new THREE.Group(), r = rng(opt.seed || 11), bag = new Bag(opt.seed || 11);
  for (const [lo, la] of landDots(R, opt.sub || 2)) {
    const h = cityHeat(lo, la), p = ll(lo, la, R * 1.002);
    const c = h > 0.04 ? mix(C.blue, C.gold, Math.min(1, h * 1.5)) : mix(C.blue, C.ice, r() * 0.25);
    bag.dot(p, c, (opt.landK || 1) * (0.75 + h * 1.7 + r() * 0.35), opt.dot || 0.034, h > 0.25 ? 0.45 : 0.15);
  }
  const NO = opt.ocean || 7000, GA = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < NO; i++) { const y = 1 - 2 * (i + 0.5) / NO, q = Math.sqrt(1 - y * y), a = i * GA; bag.dot([Math.cos(a) * q * R, y * R, Math.sin(a) * q * R], C.deep, 0.32, (opt.dot || 0.034) * 0.7, 0); }
  for (const c of CITIES) { const p = ll(c[0], c[1], R * 1.004); bag.dot(p, C.gold, 3.4, (opt.dot || 0.034) * 1.9, 0.35); for (let k = 0; k < 6; k++) { const q = ll(c[0] + (r() - 0.5) * 3, c[1] + (r() - 0.5) * 2.2, R * 1.003); bag.dot(q, C.gold, 1.6, (opt.dot || 0.034) * 1.1, 0.5); } }
  // faint grid of latitude / longitude
  for (let la = -60; la <= 60; la += 30) { const pts = []; for (let lo = -180; lo <= 180; lo += 4) pts.push(ll(lo, la, R * 1.001)); bag.poly(pts, C.blue, la === 0 ? 0.35 : 0.16, 0.8); }
  for (let lo = -180; lo < 180; lo += 30) { const pts = []; for (let la = -84; la <= 84; la += 4) pts.push(ll(lo, la, R * 1.001)); bag.poly(pts, C.blue, 0.14, 0.8); }
  bag.build(s, g, { spacing: 0.12, lineW: 0.25 * (opt.w || 1), dotW: opt.w || 1 });
  // an invisible sphere hides the far side of the globe (only depth, no colour)
  const body = new THREE.Mesh(new THREE.SphereGeometry(R * 0.997, 64, 40), new THREE.MeshBasicMaterial({ colorWrite: false, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 4 }));
  body.renderOrder = 0; g.add(body);
  return g;
}

export default function buildEarth() {
  const s = new Scn('earth'), R = 5, r = rng(12);
  const tilt = new THREE.Group(); tilt.rotation.z = 0.3; tilt.rotation.x = 0.18; s.add(tilt);
  const spin = new THREE.Group(); tilt.add(spin);
  spin.add(globe(s, R, { seed: 11, haloK: 0.55, atmK: 1.8 }));
  // trade arcs between big hubs, pulses running along them
  const HUB = { IN: [78, 21], CN: [114, 30], JP: [139, 36], US: [-97, 38], DE: [10, 51], AE: [54, 24], BR: [-47, -15], AU: [134, -25], KR: [127.8, 36.3], TW: [121, 23.7], SG: [103.8, 1.3], SA: [45, 24], ZA: [28, -26], NL: [4.9, 52.4], MX: [-99, 19.4], RU: [37.6, 55.7] };
  const pairs = [['IN', 'US'], ['IN', 'CN'], ['IN', 'AE'], ['IN', 'DE'], ['IN', 'SG'], ['IN', 'JP'], ['IN', 'SA'], ['IN', 'ZA'], ['IN', 'AU'], ['CN', 'US'], ['TW', 'US'], ['KR', 'DE'], ['JP', 'AU'], ['BR', 'CN'], ['NL', 'US'], ['MX', 'US'], ['RU', 'CN'], ['AE', 'NL'], ['SG', 'AU'], ['SA', 'CN'], ['TW', 'NL'], ['KR', 'US'], ['IN', 'NL'], ['IN', 'RU']];
  const arcs = [], bag = new Bag(13);
  for (const [a, b] of pairs) {
    const A = V.norm(ll(HUB[a][0], HUB[a][1], 1)), B = V.norm(ll(HUB[b][0], HUB[b][1], 1)), om = Math.acos(Math.max(-1, Math.min(1, V.dot(A, B)))), pts = [];
    for (let i = 0; i <= 48; i++) { const u = i / 48, f1 = Math.sin((1 - u) * om) / Math.sin(om), f2 = Math.sin(u * om) / Math.sin(om), h = R * (1.005 + (0.06 + om * 0.16) * Math.sin(Math.PI * u)); pts.push([(A[0] * f1 + B[0] * f2) * h, (A[1] * f1 + B[1] * f2) * h, (A[2] * f1 + B[2] * f2) * h]); }
    const india = a === 'IN' || b === 'IN';
    bag.poly(pts, india ? C.gold : C.blue, india ? 1.1 : 0.8, india ? 1.5 : 1.1); arcs.push(pts);
  }
  for (const k in HUB) { const p = ll(HUB[k][0], HUB[k][1], R * 1.01); bag.dot(p, k === 'IN' ? C.gold : C.white, k === 'IN' ? 5 : 2.6, k === 'IN' ? 0.16 : 0.1, 0.3); }
  bag.build(s, spin, { spacing: 0.1, lineW: 1.2 });
  flows(s, arcs, { parent: spin, count: 70, trail: 7, speed: 2.2, size: 0.07, spacing: 0.09, color: C.gold, k: 3.2, seed: 9, w: 0.4 });
  flows(s, arcs.map(p => p.slice().reverse()), { parent: spin, count: 30, trail: 6, speed: 1.6, size: 0.055, spacing: 0.08, color: C.blue, head: C.ice, k: 2.6, seed: 19, sample: false });
  // orbit: a tilted ring of fine dots around the globe
  const ring = new THREE.Group(); ring.rotation.x = 1.25; ring.rotation.y = 0.35; tilt.add(ring);
  const rb = new Bag(14);
  for (let i = 0; i < 5200; i++) { const a = r() * Math.PI * 2, q = 6.9 + (r() - 0.5) * 0.18 + (r() < 0.25 ? (r() - 0.5) * 0.9 : 0); rb.dot([Math.cos(a) * q, (r() - 0.5) * 0.05, Math.sin(a) * q], r() < 0.12 ? C.gold : C.blue, 0.5 + r() * 0.9, 0.02 + r() * 0.012, 0.4); }
  rb.build(s, ring, { dotW: 0.35 });
  const orbit = []; for (let i = 0; i <= 120; i++) { const a = i / 120 * Math.PI * 2; orbit.push([Math.cos(a) * 6.9, 0, Math.sin(a) * 6.9]); }
  flows(s, [orbit], { parent: ring, count: 10, trail: 10, speed: 1.4, size: 0.08, spacing: 0.12, color: C.gold, k: 3, seed: 4, sample: false });
  s.ups.push((t, dt, lt) => { spin.rotation.y = -1.25 + lt * 0.035; ring.rotation.z = lt * 0.02; });
  s.cam = { t: [0.2, 0, 0], yaw: 0, pitch: 0.1, dist: 26, sway: 0.04, distP: 1.0, tP: [0, -1.0, 0] };
  s.sky = { star: 1.15, band: 0.55, ang: -0.62, bx: -0.35, bw: 0.12, by: 0.2, band1: '#2A4F9A', band2: '#A8804A', hz: '#0B1E3F', hzK: 0.0, hzY: 0.0, top: '#03060D' };
  return s;
}
