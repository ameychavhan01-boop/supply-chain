// Solar & Wind: rows of solar panels stretching away to the hills, wind turbines turning on the ridges, an inverter
// station, and power flowing along a line out to the grid.
import * as THREE from 'three';
import { Scn, Bag, C, rng, flows, bez, mix, V, ring } from '../kit.js';
import { ground, hills, powerLine, windTurbine } from './props.js';

export default function buildSolar() {
  const s = new Scn('solar'), r = rng(2401);
  const L = new Bag(2402); ground(L, -50, 40, -46, 12, 0.6, 0.22); hills(L, [[-34, 1.6, 3.2, 0.8, 4], [-46, 2.6, 4.6, 0.55, 7]]); L.build(s, null, { spacing: 0.25, dotW: 0.3, lineW: 0.4 });

  /* ---- the solar field ---- */
  const S = new Bag(2403), tilt = 0.5, pw = 1.6, ph = 1.0;
  for (let row = 0; row < 12; row++) { const z = 2 - row * 2.1, x0 = -6 + row * 0.25, n = 10 + Math.floor(row / 3);
    for (let i = 0; i < n; i++) { const x = x0 + i * (pw + 0.1), y0 = 0.5, c4 = [[x, y0, z], [x + pw, y0, z], [x + pw, y0 + ph * Math.sin(tilt), z - ph * Math.cos(tilt)], [x, y0 + ph * Math.sin(tilt), z - ph * Math.cos(tilt)]];
      S.poly(c4, C.gold, row < 6 ? 1.0 : 0.7, 1, true);
      for (let u = 1; u < 6; u++) S.seg(V.lerp(c4[0], c4[1], u / 6), V.lerp(c4[3], c4[2], u / 6), C.blue, 0.5);
      for (let v = 1; v < 3; v++) S.seg(V.lerp(c4[0], c4[3], v / 3), V.lerp(c4[1], c4[2], v / 3), C.blue, 0.5);
      for (let k = 0; k < 10; k++) { const u = r(), v = r(); S.dot(V.lerp(V.lerp(c4[0], c4[1], u), V.lerp(c4[3], c4[2], u), v), C.ice, 0.5 + r() * 0.8); }
      S.seg([x + 0.3, 0, z - 0.3], [x + 0.3, y0 + 0.1, z - 0.3], C.blue, 0.4); S.seg([x + pw - 0.3, 0, z - 0.3], [x + pw - 0.3, y0 + 0.1, z - 0.3], C.blue, 0.4); } }
  S.build(s, null, { spacing: 0.05, lineW: 1.2, dotW: 1.0 });

  /* ---- wind turbines on the ridge ---- */
  const rotors = [[16, -26, 7.5], [22, -30, 8], [8, -32, 7], [28, -24, 6.5], [-2, -36, 7]].map(([x, z, H], i) => windTurbine(s, s.group, [x, 2.2 + (i % 2) * 0.6, z], H, 2404 + i * 3));

  /* ---- inverter station + power line to the grid ---- */
  const I = new Bag(2420); for (let i = 0; i < 3; i++) { I.boxEdges([24 + i * 1.6, 0.9, -6], [1.2, 1.8, 2.4], C.ice, 1.0); for (let y = 0.3; y < 1.7; y += 0.22) I.dot([24 + i * 1.6 - 0.61, y, -5], C.green, 1.8); }
  const wires = powerLine(I, [[26, -10], [32, -18], [36, -28], [38, -40]], 5.0, 0.45, 0.7); I.build(s, null, { spacing: 0.08, lineW: 0.9 });
  const feeds = []; for (let row = 0; row < 12; row += 2) { const z = 2 - row * 2.1 - 0.2; feeds.push([[-5 + row * 0.25, 0.08, z], [24, 0.08, z], [24, 0.08, -6]]); }
  flows(s, feeds, { count: 26, trail: 8, speed: 4, size: 0.07, spacing: 0.13, color: C.gold, head: C.white, k: 3, seed: 2421, w: 0.3 });
  flows(s, wires, { count: 18, trail: 7, speed: 3.4, size: 0.08, spacing: 0.14, color: C.gold, k: 3, seed: 2422, sample: false });

  s.ups.push((t, dt, lt) => { rotors.forEach((ro, i) => { ro.rotation.z = -lt * (0.55 + i * 0.07) - i; }); });
  s.cam = { t: [7.8, 4.0, -9], yaw: 0.16, pitch: 0.17, dist: 34, sway: 0.04, distP: 1.3, tP: [8.0, 2.8, -7.5] };
  s.sky = { star: 1.1, band: 0.6, ang: -0.45, bx: -0.3, bw: 0.11, by: 0.3, band1: '#2A4F9A', band2: '#B08A48', hz: '#14305E', hzK: 0.45, hzY: 0.55, top: '#03050C' };
  return s;
}
