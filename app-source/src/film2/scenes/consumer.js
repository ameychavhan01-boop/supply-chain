// Consumer & Retail: a giant floating watch (its hands show the real time) above a glowing shopping street of glass
// storefronts, with delivery routes running from a hub out to the homes in the city behind. Original design, no brands.
import * as THREE from 'three';
import { Scn, Bag, C, rng, flows, bez, mix, V, ring } from '../kit.js';
import { ground, building, city, vring, cylDots } from './props.js';

export default function buildConsumer() {
  const s = new Scn('consumer'), r = rng(601);
  const L = new Bag(602); ground(L, -50, 40, -40, 12, 0.55, 0.3); L.build(s, null, { dotW: 0.3 });

  /* ---- the shopping street: two rows of glass storefronts receding to the left ---- */
  const St = new Bag(603);
  for (let i = 0; i < 9; i++) for (const side of [-1, 1]) {
    const x = 9 - i * 3.1, z = -4.5 + side * 2.6 - i * 0.9, w = 2.7, h = 2.6 + (i % 3) * 0.7;
    St.boxEdges([x, h / 2, z], [w, h, 1.8], C.blue, 0.5, 1, 0.8);
    const fz = z - side * 0.91; // the shop window faces the street
    for (let a = 0; a <= 16; a++) { const t = a / 16 * Math.PI; St.dot([x + Math.cos(t) * 0.9, 1.2 + Math.sin(t) * 0.7, fz], C.gold, 1.4); } // arched window
    for (let k = 0; k < 40; k++) St.dot([x - 0.85 + r() * 1.7, 0.2 + r() * 1.0, fz], r() < 0.6 ? C.warm : C.white, 0.9 + r() * 1.2);
    St.seg([x - 1.3, 2.0, fz - side * 0.2], [x + 1.3, 2.0, fz - side * 0.2], C.gold, 0.9); // awning
    building(St, [x, h, z], w * 0.9, 1.6 + (i % 2), 1.6, { p: 0.45, ek: 0.3 });
  }
  for (let x = -20; x < 12; x += 0.35) St.dot([x, 0.04, -4.5 - (9 - x) * 0.29], C.warm, 1.6); // street lights
  St.build(s, null, { spacing: 0.07, quadW: 1.0 });

  /* ---- the watch ---- */
  const WG = new THREE.Group(); WG.position.set(5.6, 5.0, -4.5); WG.rotation.set(-0.12, -0.32, 0.06); s.add(WG);
  const Wb = new Bag(604), R = 2.6;
  for (const [rr, colr, kk] of [[R * 1.12, C.gold, 1.8], [R * 1.07, C.gold, 1.0], [R, C.ice, 1.2], [R * 0.62, C.blue, 0.6], [R * 0.3, C.gold, 0.9]]) Wb.poly(vring([0, 0, 0], rr, 120), colr, kk);
  cylDots(Wb, [0, 0, -0.45], R * 1.12, 0.45, 1500, C.gold, 0.45, 'z');
  for (let m = 0; m < 60; m++) { const a = m / 60 * 6.283, big = m % 5 === 0; if (big) Wb.seg([Math.sin(a) * R * 0.8, Math.cos(a) * R * 0.8, 0.02], [Math.sin(a) * R * 0.95, Math.cos(a) * R * 0.95, 0.02], C.white, 2.0); else Wb.dot([Math.sin(a) * R * 0.95, Math.cos(a) * R * 0.95, 0.02], C.ice, 1.2); }
  for (let a = 0; a < 6.283; a += 0.05) Wb.dot([Math.sin(a) * R * 1.12, Math.cos(a) * R * 1.12, 0.06], C.white, a % 0.4 < 0.05 ? 2.6 : 0.6); // bezel sparkle
  Wb.boxEdges([R * 1.2, 0, -0.2], [0.35, 0.4, 0.3], C.gold, 1.2); // crown
  for (const sd of [1, -1]) for (let k = 0; k < 9; k++) { const y = sd * (R * 1.1 + k * 0.42), wd = 1.5 - k * 0.04, zz = -0.2 - k * k * 0.03; Wb.seg([-wd, y, zz], [wd, y, zz], C.gold, 0.9 - k * 0.07); Wb.seg([-wd, y, zz], [-wd, y + sd * 0.42, zz - 0.05], C.gold, 0.5); Wb.seg([wd, y, zz], [wd, y + sd * 0.42, zz - 0.05], C.gold, 0.5); } // the bracelet
  Wb.build(s, WG, { spacing: 0.035 });
  const hand = (len, wid, colr, kk, seed) => { const g = new THREE.Group(); WG.add(g); const b = new Bag(seed); b.seg([0, -len * 0.15, 0.08], [0, len, 0.08], colr, kk); b.seg([-wid, 0, 0.08], [0, len, 0.08], colr, kk * 0.6); b.seg([wid, 0, 0.08], [0, len, 0.08], colr, kk * 0.6); b.build(s, g, { spacing: 0.025 }); return g; };
  const hH = hand(R * 0.5, 0.12, C.white, 2.0, 605), hM = hand(R * 0.78, 0.08, C.white, 1.8, 606), hS = hand(R * 0.88, 0.02, C.gold, 2.4, 607);
  const Cp = new Bag(608); for (let k = 0; k < 40; k++) Cp.dot([(r() - 0.5) * 0.2, (r() - 0.5) * 0.2, 0.1], C.gold, 2.4); Cp.build(s, WG);

  /* ---- delivery hub + routes into the city ---- */
  const Ct = new Bag(609); city(Ct, -42, 4, -22, -34, { core: [-16, -28], hmax: 3.6, R: 11 }); Ct.build(s, null, { spacing: 0.12, quadW: 0.7, dotW: 0.6, lineW: 0.6 });
  const H = [10.5, 0, -10]; const Hb = new Bag(610); Hb.boxEdges([H[0], 1.0, H[2]], [4.0, 2.0, 3.0], C.ice, 0.9); for (let i = 0; i < 4; i++) Hb.boxEdges([H[0] - 1.5 + i, 0.35, H[2] + 1.9], [0.7, 0.7, 1.2], C.gold, 0.8); Hb.build(s, null, { spacing: 0.06 });
  const routes = []; for (let k = 0; k < 6; k++) { const tx = -38 + k * 7 + r() * 2, tz = -23 - r() * 9; routes.push(bez([H[0] - 1.5 + (k % 4), 0.05, H[2] + 2.6], [(H[0] + tx) / 2, 0.05, -6 - k], [tx, 0.05, tz], 40)); }
  flows(s, routes, { count: 26, trail: 7, speed: 3.2, size: 0.09, spacing: 0.15, color: C.gold, head: C.white, k: 3.2, seed: 611, w: 0.35 });

  s.ups.push((t, dt, lt) => { const d = new Date(), sec = d.getSeconds() + d.getMilliseconds() / 1000, mn = d.getMinutes() + sec / 60, hr = (d.getHours() % 12) + mn / 60;
    hS.rotation.z = -sec / 60 * 6.283; hM.rotation.z = -mn / 60 * 6.283; hH.rotation.z = -hr / 12 * 6.283; WG.position.y = 5.0 + Math.sin(t * 0.5) * 0.12; });
  s.cam = { t: [3.2, 3.6, -6], yaw: 0.12, pitch: 0.1, dist: 24, sway: 0.04, distP: 1.3, tP: [3.8, 3.8, -6] };
  s.sky = { star: 1.0, band: 0.5, ang: -0.45, bx: -0.3, bw: 0.1, by: 0.34, band1: '#2A4F9A', band2: '#B07A48', hz: '#14305E', hzK: 0.4, hzY: 0.6, top: '#03050C' };
  return s;
}
