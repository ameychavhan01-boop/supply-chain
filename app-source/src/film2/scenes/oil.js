// Scene 2 — Oil & Gas at night: an offshore rig with its flare, a tanker sailing past with a wake,
// a refinery glittering on the far shore, glowing pipeline routes, and the moon on the water.
import * as THREE from 'three';
import { Scn, Bag, C, G, rng, flows, water, plume, seaDots, glowDisc, sphereDots, lattice, boxGeo, cylGeo, ring, bez, mix, V, textDots, dust } from '../kit.js';

function truss(bag, a, b, w, colr, k, n) { // a thin boom: two rails + zigzag
  const d = V.sub(b, a), side = V.mul(V.norm(V.cross(d, [0, 1, 0.001])), w), up = V.mul(V.norm(V.cross(side, d)), w * 0.8);
  const A1 = V.add(a, side), A2 = V.sub(a, side), B1 = V.add(b, V.mul(side, 0.35)), B2 = V.sub(b, V.mul(side, 0.35)), A3 = V.add(a, up), B3 = V.add(b, V.mul(up, 0.35));
  bag.seg(A1, B1, colr, k, 1.3); bag.seg(A2, B2, colr, k, 1.3); bag.seg(A3, B3, colr, k, 1.1);
  for (let i = 0; i < n; i++) { const t0 = i / n, t1 = (i + 1) / n; bag.seg(V.lerp(A1, B1, t0), V.lerp(A2, B2, t1), colr, k * 0.6, 0.8); bag.seg(V.lerp(A2, B2, t0), V.lerp(A3, B3, t1), colr, k * 0.6, 0.8); bag.seg(V.lerp(A3, B3, t0), V.lerp(A1, B1, t1), colr, k * 0.6, 0.8); }
}

export default function buildOil() {
  const s = new Scn('oil'), r = rng(41);
  water(s, 320, 88, { z: 17, str: 1.0, streak: 0.075, rip: 1.0, tint: '#02060D', sky: '#1B3566', res: 0.5 });
  seaDots(s, [-26, 26, -20, 14], 0.34, { k: 0.9, seed: 4 });

  /* ---- offshore rig ---- */
  const RG = new THREE.Group(); RG.position.set(4.2, 0, -1.2); RG.rotation.y = -0.35; s.add(RG);
  const Rb = new Bag(42);
  const legs = [[1.7, 1.3], [-1.7, 1.3], [1.7, -1.3], [-1.7, -1.3]];
  for (const [x, z] of legs) {
    Rb.body(cylGeo([x, 0, z], 0.24, 0.22, 2.4, 20), 'leg', { base: '#06080C', rim: C.blue, rimK: 0.35 });
    Rb.seg([x + 0.23, 0, z + 0.05], [x + 0.21, 2.35, z + 0.05], C.gold, 0.9, 1.2); Rb.seg([x - 0.05, 0, z + 0.23], [x - 0.05, 2.35, z + 0.21], C.blue, 0.8, 1);
    for (let k = 0; k < 40; k++) { const a = r() * 6.283, q = 0.3 + r() * 0.25; Rb.dot([x + Math.cos(a) * q, 0.04, z + Math.sin(a) * q], C.ice, 0.9 + r(), 0.025, 0.9); }
  }
  for (const y of [0.55, 1.45]) for (let i = 0; i < 4; i++) { const a = legs[[0, 1, 3, 2][i]], b = legs[[1, 3, 2, 0][i]]; Rb.seg([a[0], y, a[1]], [b[0], y + 0.9, b[1]], C.blue, 0.7, 1); Rb.seg([b[0], y, b[1]], [a[0], y + 0.9, a[1]], C.blue, 0.7, 1); Rb.seg([a[0], y, a[1]], [b[0], y, b[1]], C.blue, 0.6, 1); }
  Rb.body(boxGeo([0, 2.55, 0], [5.0, 0.4, 3.8]), 'deck', { base: '#06080C', rim: C.gold, rimK: 0.2 }); Rb.boxEdges([0, 2.55, 0], [5.0, 0.4, 3.8], C.gold, 1.0, 1.3, 1.6);
  Rb.body(boxGeo([0.2, 3.45, 0], [4.4, 0.3, 3.2]), 'deck', { base: '#06080C', rim: C.gold, rimK: 0.2 }); Rb.boxEdges([0.2, 3.45, 0], [4.4, 0.3, 3.2], C.gold, 0.9, 1.2, 1.5);
  for (let i = 0; i <= 25; i++) { const x = -2.5 + i * 0.2; Rb.dot([x, 2.78, 1.9], C.warm, 2.2, 0.04, 0.3); Rb.dot([x, 2.78, -1.9], C.warm, 1.6, 0.04, 0.3); }
  for (let i = 0; i <= 18; i++) { const z = -1.9 + i * 0.21; Rb.dot([2.5, 2.78, z], C.warm, 2.2, 0.04, 0.3); Rb.dot([-2.5, 2.78, z], C.warm, 1.6, 0.04, 0.3); }
  for (const [x, z] of [[-2, 1.5], [2.1, 1.5], [-2, -1.4], [2.1, -1.4], [0, 1.5], [0, -1.4]]) Rb.seg([x, 2.75, z], [x, 3.3, z], C.blue, 0.8, 1.1);
  // process modules with pipes + lights
  for (const [x, z, w, h, d] of [[-1.3, 0.6, 1.4, 0.9, 1.4], [0.3, 0.7, 1.2, 1.2, 1.2], [-0.5, -0.8, 2.0, 0.7, 1.0]]) {
    Rb.body(boxGeo([x, 3.6 + h / 2, z], [w, h, d]), 'mod', { base: '#07090D', rim: C.blue, rimK: 0.3 }); Rb.boxEdges([x, 3.6 + h / 2, z], [w, h, d], C.blue, 0.8, 1.0, 1.2);
    for (let k = 0; k < 6; k++) Rb.dot([x - w / 2 + r() * w, 3.65 + r() * h, z + d / 2 + 0.01], C.warm, 2 + r() * 2, 0.035, 0.5);
    for (let k = 0; k < 3; k++) Rb.seg([x - w / 2, 3.75 + k * 0.22, z + d / 2 + 0.06], [x + w / 2, 3.75 + k * 0.22, z + d / 2 + 0.06], C.gold, 0.7, 1);
  }
  // living quarters + helideck (no letters on the deck), "EQ" sign on the block
  const LQ = [1.75, 4.45, 0.2];
  Rb.body(boxGeo(LQ, [1.3, 1.7, 2.6]), 'mod', { base: '#07090D', rim: C.blue, rimK: 0.3 }); Rb.boxEdges(LQ, [1.3, 1.7, 2.6], C.ice, 0.9, 1.1, 1.3);
  for (let row = 0; row < 6; row++) for (let col = 0; col < 10; col++) if (r() < 0.8) Rb.quad([LQ[0] - 0.652, 3.78 + row * 0.25, LQ[2] - 1.1 + col * 0.24], [0, 0, 0.055], [0, 0.045, 0], C.warm, 0.8 + r() * 1.0);
  for (let row = 0; row < 6; row++) for (let col = 0; col < 4; col++) if (r() < 0.8) Rb.quad([LQ[0] - 0.45 + col * 0.3, 3.78 + row * 0.25, LQ[2] + 1.302], [0.055, 0, 0], [0, 0.045, 0], C.warm, 0.8 + r() * 1.0);
  for (const p of textDots('EQ', 380, 5)) Rb.dot([LQ[0] - 0.66, 5.0 + p[1] * 0.9, LQ[2] + 0.6 - p[0] * 0.9], C.gold, 2.4, 0.03);
  const hd = [LQ[0] + 0.5, 5.45, LQ[2]];
  const oct = []; for (let i = 0; i <= 8; i++) { const a = i / 8 * 6.283 + 0.39; oct.push([hd[0] + Math.cos(a) * 1.25, hd[1], hd[2] + Math.sin(a) * 1.25]); }
  Rb.poly(oct, C.gold, 1.5, 1.6); Rb.poly(ring(hd, 0.7, 40, 0.01), C.ice, 1.2, 1.3);
  for (let i = 0; i < 24; i++) { const a = i / 24 * 6.283; Rb.dot([hd[0] + Math.cos(a) * 1.2, hd[1] + 0.03, hd[2] + Math.sin(a) * 1.2], i % 2 ? C.gold : C.white, 2.6, 0.04, 0.6); }
  Rb.body(cylGeo([hd[0], hd[1] - 0.06, hd[2]], 1.25, 1.25, 0.06, 8), 'mod', { base: '#07090D', rim: C.blue, rimK: 0.3 });
  for (const a of [0.4, 2.0, 3.6, 5.1]) Rb.seg([hd[0] + Math.cos(a) * 1.15, hd[1] - 0.05, hd[2] + Math.sin(a) * 1.15], [LQ[0], 3.7, LQ[2] + Math.sin(a) * 0.8], C.blue, 0.6, 0.9);
  // derrick
  const dk = lattice(Rb, [-0.7, 3.6, 0], 5.4, 0.62, 0.14, 11, C.gold, 1.1, 1.1);
  Rb.dot(V.add(dk.top, [0, 0.12, 0]), C.red, 4, 0.08, 0.9); for (let k = 0; k < 7; k++) Rb.dot([-0.7 + (r() - 0.5) * 0.5, 4 + k * 0.7, (r() - 0.5) * 0.5], C.warm, 2.4, 0.04, 0.4);
  // two cranes
  for (const [x, z, a2, L] of [[-2.1, 1.6, 2.3, 3.4], [1.2, -1.6, -0.9, 3.0]]) {
    Rb.body(cylGeo([x, 2.75, z], 0.18, 0.16, 1.2, 16), 'mod', { base: '#07090D', rim: C.blue, rimK: 0.3 }); Rb.boxEdges([x, 4.1, z], [0.5, 0.35, 0.45], C.warm, 1.1, 1, 1.2);
    const tip = [x + Math.cos(a2) * L, 4.1 + L * 0.62, z + Math.sin(a2) * L]; truss(Rb, [x, 4.05, z], tip, 0.12, C.warm, 1.0, 9);
    Rb.dot(tip, C.red, 3.5, 0.06, 0.9); Rb.seg(tip, [tip[0], tip[1] - 1.6, tip[2]], C.white, 0.5, 0.8);
  }
  // flare boom + flame
  const fb0 = [-2.4, 3.1, 0.4], fb1 = [-6.2, 6.3, 1.4]; truss(Rb, fb0, fb1, 0.16, C.gold, 1.0, 12);
  Rb.build(s, RG, { spacing: 0.06 });
  RG.updateMatrixWorld(true);
  const fw = new THREE.Vector3(...fb1).applyMatrix4(RG.matrixWorld);
  plume(s, [fw.x, fw.y + 0.05, fw.z], { count: 2200, h: 1.9, rad: 0.16, rate: 0.85, size: 0.07, grow: 1.4, wind: [0.35, 0], c1: C.white, c2: C.amber, k: 3.2, seed: 7, w: 1.5 });
  plume(s, [fw.x, fw.y + 0.05, fw.z], { count: 600, h: 3.2, rad: 0.3, rate: 0.35, size: 0.05, grow: 2.2, wind: [0.6, 0], c1: C.amber, c2: C.gold, k: 1.1, seed: 8, w: 0.4 });
  glowDisc(s, [fw.x, fw.y + 0.5, fw.z], 2.2, C.amber, 0.9, { core: 0.04 });

  /* ---- tanker sailing past, with a wake ---- */
  const TK = new THREE.Group(); TK.position.set(-0.6, 0, 3.2); TK.rotation.y = 0.32; s.add(TK);
  const Tb = new Bag(43), L2 = 3.2, HW = 0.62;
  const sh = new THREE.Shape(); sh.moveTo(-L2, -HW); sh.lineTo(L2 - 0.9, -HW); sh.quadraticCurveTo(L2 + 0.15, -HW * 0.6, L2 + 0.35, 0); sh.quadraticCurveTo(L2 + 0.15, HW * 0.6, L2 - 0.9, HW); sh.lineTo(-L2, HW); sh.lineTo(-L2, -HW);
  const hull = new THREE.ExtrudeGeometry(sh, { depth: 0.9, bevelEnabled: false, curveSegments: 16 }); hull.rotateX(-Math.PI / 2); hull.scale(1, 0.67, 1);
  Tb.body(hull, 'hull', { base: '#05070B', rim: C.blue, rimK: 0.3 });
  const outl = sh.getPoints(16).map(p => [p.x, 0.6, -p.y]); Tb.poly(outl, C.gold, 1.4, 1.5, true); Tb.poly(outl.map(p => [p[0], 0.02, p[2] * 0.97]), C.blue, 0.8, 1.1, true);
  for (const p of outl) if (r() < 0.6) Tb.dot([p[0], 0.64, p[2]], C.warm, 2, 0.035, 0.3);
  for (const z of [-0.12, 0, 0.12]) Tb.seg([-2.1, 0.66, z], [2.4, 0.66, z], C.gold, 0.8, 1);
  for (let x = -1.9; x < 2.4; x += 0.55) { Tb.seg([x, 0.66, -0.4], [x, 0.66, 0.4], C.gold, 0.6, 0.9); Tb.dot([x, 0.72, 0], C.warm, 2.4, 0.04, 0.4); }
  const BR = [-2.55, 1.35, 0];
  Tb.body(boxGeo(BR, [0.9, 1.5, 1.15]), 'hull', { base: '#05070B', rim: C.blue, rimK: 0.3 }); Tb.boxEdges(BR, [0.9, 1.5, 1.15], C.ice, 0.9, 1, 1.4);
  Tb.seg([-2.2, 2.05, -0.95], [-2.2, 2.05, 0.95], C.ice, 1.0, 1.2);
  for (let row = 0; row < 5; row++) for (let col = 0; col < 7; col++) if (r() < 0.85) Tb.quad([BR[0] + 0.452, 0.82 + row * 0.24, -0.42 + col * 0.14], [0, 0, 0.04], [0, 0.04, 0], C.warm, 0.9 + r());
  for (let row = 0; row < 5; row++) for (let col = 0; col < 4; col++) if (r() < 0.8) Tb.quad([BR[0] - 0.3 + col * 0.2, 0.82 + row * 0.24, 0.577], [0.04, 0, 0], [0, 0.04, 0], C.warm, 0.9 + r());
  Tb.body(cylGeo([-2.9, 2.1, 0], 0.16, 0.14, 0.6, 16), 'hull', { base: '#05070B', rim: C.blue, rimK: 0.3 }); Tb.poly(ring([-2.9, 2.5, 0], 0.15, 20), C.gold, 1.2, 1.2);
  Tb.seg([-2.55, 2.1, 0], [-2.55, 2.9, 0], C.white, 0.8, 1); Tb.dot([-2.55, 2.92, 0], C.white, 4, 0.06, 0.6); Tb.dot([2.9, 1.1, 0], C.white, 3, 0.05, 0.6); Tb.seg([2.9, 0.6, 0], [2.9, 1.1, 0], C.white, 0.6, 0.9);
  Tb.build(s, TK, { spacing: 0.06 });
  const Wk = new Bag(49);
  for (let k = 0; k < 1100; k++) { const u = r(), x = -L2 - u * 6, sp = 0.45 + u * 1.4, side = r() < 0.5 ? -1 : 1, z = side * (sp * (0.6 + 0.4 * r())) + (r() - 0.5) * 0.2; Wk.dot([x, 0.03, z * (r() < 0.35 ? r() : 1)], C.ice, (1 - u) * 0.9 + 0.15, 0.022, 0.9); }
  for (let k = 0; k < 400; k++) { const x = -L2 + r() * (2 * L2 + 0.3), side = r() < 0.5 ? -1 : 1; Wk.dot([x, 0.03, side * (HW + 0.05 + r() * 0.2)], C.ice, 0.5 + r() * 0.5, 0.02, 0.9); }
  Wk.build(s, TK, { noRefl: true, dotW: 0.5 });
  plume(s, [0, 0, 0], { parent: TK, count: 400, h: 1.6, rad: 0.12, rate: 0.12, size: 0.04, wind: [-0.6, 0], c1: C.blue, c2: C.ice, k: 0.35, seed: 9, sample: false });
  TK.children[TK.children.length - 1].position.set(-2.9, 2.45, 0);

  /* ---- refinery on the far shore ---- */
  const F = new Bag(44), ZS = -26;
  for (let x = -40; x <= 40; x += 0.45) for (let z = ZS - 0.3; z > ZS - 9; z -= 0.45) F.dot([x + (r() - 0.5) * 0.2, 0.2, z], C.deep, 0.35, 0.03, 0);
  F.seg([-60, 0.21, ZS], [60, 0.21, ZS], C.blue, 0.5, 1);
  for (let x = -40; x <= 40; x += 0.5) { const h = 1.5 + 1.2 * Math.sin(x * 0.13) + 0.8 * Math.sin(x * 0.37 + 1); for (let y = 0.3; y < h; y += 0.45) F.dot([x + (r() - 0.5) * 0.3, y, ZS - 9 - r() * 2], C.deep, 0.55, 0.05, 0); }
  for (let i = 0; i < 9; i++) { const c = [-15 + (i % 3) * 2.3, 0.2, ZS - 2.2 - Math.floor(i / 3) * 2.3], R0 = 0.95; F.body(cylGeo(c, R0, R0, 1.3, 28), 'tank', { base: '#05070B', rim: C.blue, rimK: 0.3 });
    F.poly(ring([c[0], 1.5, c[2]], R0, 36), C.gold, 1.0, 1.2); F.poly(ring([c[0], 0.22, c[2]], R0, 36), C.blue, 0.7, 1);
    for (let k = 0; k < 5; k++) F.dot([c[0] + Math.cos(k * 1.3) * R0, 0.3 + r() * 1.2, c[2] + Math.abs(Math.sin(k * 1.3)) * R0], C.warm, 2.2, 0.06, 0.5); }
  for (const [x, h, R0] of [[-3.5, 6.2, 0.34], [-2.4, 5.0, 0.28], [-1.3, 7.0, 0.38], [0.2, 4.4, 0.26], [8.5, 5.6, 0.32]]) {
    const c = [x, 0.2, ZS - 3]; F.body(cylGeo(c, R0, R0 * 0.85, h, 18), 'col', { base: '#05070B', rim: C.blue, rimK: 0.35 });
    for (let y = 1; y < h; y += 0.85) { F.poly(ring([x, y, c[2]], R0 + 0.12, 24), C.gold, 1.1, 1.1); for (let k = 0; k < 4; k++) F.dot([x + Math.cos(k * 1.6 + y) * (R0 + 0.12), y + 0.05, c[2] + Math.sin(k * 1.6 + y) * (R0 + 0.12)], C.warm, 2.6, 0.06, 0.5); }
    F.dot([x, h + 0.35, c[2]], C.red, 4, 0.09, 0.9);
  }
  for (const x of [3.0, 5.2, 12.5]) { const c = [x, 1.25, ZS - 3.2]; F.body(new THREE.SphereGeometry(0.95, 24, 16).translate(c[0], c[1], c[2]), 'tank', { base: '#05070B', rim: C.blue, rimK: 0.3 }); sphereDots(F, c, 0.96, 380, C.ice, 0.8, 0.035, [0.3, 0.6, 1]); F.poly(ring(c, 0.97, 36), C.gold, 1.1, 1.2); for (const a of [0.6, 2.2, 3.8, 5.4]) F.seg([c[0] + Math.cos(a) * 0.8, 0.2, c[2] + Math.sin(a) * 0.8], [c[0] + Math.cos(a) * 0.8, 0.9, c[2] + Math.sin(a) * 0.8], C.blue, 0.7, 1); }
  for (const y of [1.2, 1.5]) F.seg([-17, y, ZS - 0.8], [16, y, ZS - 0.8], C.gold, 0.8, 1.1);
  for (let x = -17; x <= 16; x += 1.5) F.seg([x, 0.2, ZS - 0.8], [x, 1.5, ZS - 0.8], C.blue, 0.5, 0.9);
  for (let i = 0; i < 14; i++) { const w = 0.8 + r() * 1.8, h = 0.6 + r() * 1.6, c = [-9 + i * 1.95 + r() * 0.6, 0.2 + h / 2, ZS - 5 - r() * 2]; F.body(boxGeo(c, [w, h, 1]), 'blk', { base: '#05070B', rim: C.blue, rimK: 0.25 }); F.boxEdges(c, [w, h, 1], C.blue, 0.5, 0.9, 0.8);
    for (let k = 0; k < 8; k++) if (r() < 0.75) F.quad([c[0] - w / 2 + 0.12 + r() * (w - 0.24), c[1] - h / 2 + 0.12 + r() * (h - 0.24), c[2] + 0.505], [0.06, 0, 0], [0, 0.05, 0], C.warm, 2 + r() * 2); }
  for (let k = 0; k < 900; k++) F.dot([-22 + r() * 44, 0.3 + Math.pow(r(), 2) * 4, ZS - 0.5 - r() * 7], r() < 0.75 ? C.warm : C.white, 1.4 + r() * 2.4, 0.045, 0.8);
  const fs = [15.5, 0.2, ZS - 4]; F.seg(fs, [fs[0], 9, fs[2]], C.blue, 0.8, 1.2); F.dot([fs[0], 9, fs[2]], C.red, 3, 0.08, 0.9);
  for (let x = -6; x <= -5; x += 1) F.seg([x, 0.25, ZS], [x, 0.25, ZS + 8], C.blue, 0.7, 1.1);
  for (let z = ZS; z <= ZS + 8; z += 0.6) F.dot([-5.5, 0.3, z], C.warm, 2.2, 0.05, 0.4);
  const RF = new THREE.Group(); RF.position.x = 9; s.add(RF); F.build(s, RF, { spacing: 0.12, dotW: 0.6 });
  plume(s, [fs[0] + 9, 9.05, fs[2]], { count: 700, h: 1.2, rad: 0.12, rate: 0.9, size: 0.09, grow: 1.4, wind: [0.4, 0], c1: C.white, c2: C.amber, k: 2.6, seed: 12, w: 0.6 });
  glowDisc(s, [fs[0] + 9, 9.4, fs[2]], 1.6, C.amber, 0.7, { core: 0.03 });

  /* ---- pipelines on the sea floor, shown as light routes ---- */
  RG.updateMatrixWorld(true);
  const rigW = new THREE.Vector3(-1.5, 0.02, 0).applyMatrix4(RG.matrixWorld);
  const P1 = bez([rigW.x, 0.02, rigW.z], [2.0, 0.02, -12], [6.0, 0.02, ZS + 0.5]), P2 = bez([3.5, 0.02, ZS + 8], [1.5, 0.02, -8], [-0.6, 0.02, 1.6]), P3 = bez([rigW.x + 2, 0.02, rigW.z - 1], [12, 0.02, -10], [17, 0.02, ZS + 0.5]);
  const Pb = new Bag(45); [P1, P2, P3].forEach(p => { for (let i = 0; i < p.length - 1; i += 2) Pb.seg(p[i], p[i + 1], C.gold, 0.55, 1.1); });
  Pb.build(s, null, { spacing: 0.15, lineW: 0.4, noRefl: true });
  flows(s, [P1, P3], { count: 34, trail: 8, speed: 2.2, size: 0.09, spacing: 0.14, color: C.gold, k: 3, seed: 46, w: 0.3, noRefl: true });
  flows(s, [P2.slice().reverse()], { count: 12, trail: 8, speed: 2.0, size: 0.09, spacing: 0.14, color: C.amber, k: 3, seed: 47, sample: false, noRefl: true });

  /* ---- moon ---- */
  glowDisc(s, [26, 17, -90], 11, C.ice, 1.3, { core: 0.16 });
  const Mb = new Bag(48); sphereDots(Mb, [26, 17, -89], 1.7, 900, C.white, 1.1, 0.12, [-0.4, 0.3, 1]); Mb.build(s, null, { dotW: 0.5 });

  s.ups.push((t, dt, lt) => { TK.position.x = -0.6 + lt * 0.05; TK.position.y = Math.sin(t * 0.7) * 0.02; TK.rotation.z = Math.sin(t * 0.5) * 0.008; });
  s.cam = { t: [3.6, 3.4, -4.5], yaw: -0.08, pitch: 0.1, dist: 30, sway: 0.04, distP: 1.35, tP: [2.4, 2.6, -2.5] };
  s.sky = { star: 1.0, band: 0.5, ang: -0.25, bx: 0.1, bw: 0.1, by: 0.32, band1: '#1E3C7A', band2: '#6A5AA8', hz: '#123366', hzK: 0.7, hzY: 0.56, top: '#03050C' };
  return s;
}
