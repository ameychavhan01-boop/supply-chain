// Shared parts for the chain scenes: all original designs drawn as dots / dotted lines (no real brands or logos).
import * as THREE from 'three';
import { Bag, C, G, DOT_FS, rng, ring, vring, catenary, bez, lattice, truss, mix, V, cylDots, sphereDots } from '../kit.js';

/* ---------- land ---------- */
// flat dotted ground; fades toward the back
export function ground(bag, x0, x1, z0, z1, step = 0.5, k = 0.32, colr = C.deep) {
  const r = bag.r; for (let x = x0; x <= x1; x += step) for (let z = z1; z >= z0; z -= step) { const f = 1 - 0.6 * (z1 - z) / Math.max(1, z1 - z0); bag.dot([x + (r() - 0.5) * step * 0.5, 0.02, z + (r() - 0.5) * step * 0.5], colr, k * f); }
}
// rows of dotted hills; gold ridge lines fade out toward the left (so they never cross the title)
export function hills(bag, rows, opt = {}) {
  const r = bag.r, x0 = opt.x0 == null ? -90 : opt.x0, x1 = opt.x1 == null ? 80 : opt.x1, fadeX = opt.fadeX == null ? -26 : opt.fadeX;
  for (const [z, base, amp, kk, sd] of rows) {
    const hh = x => base + amp * (0.55 * Math.sin(x * 0.075 + sd * 1.7) + 0.3 * Math.sin(x * 0.19 + sd) + 0.15 * Math.sin(x * 0.43 + sd * 3.1)) * 0.5 + amp * 0.5;
    let prev = null;
    for (let x = x0; x <= x1; x += 0.6) {
      const h = Math.max(0.4, hh(x)), p = [x, h, z];
      for (let y = h; y > 0; y -= 0.34 + r() * 0.16) { const near = Math.max(0, 1 - (h - y) / 1.8); bag.dot([x + (r() - 0.5) * 0.4, y, z - r() * 1.5], near > 0.6 && r() < 0.18 ? C.gold : C.deep, (0.55 + near * 1.2) * kk); }
      if (prev) { const f = Math.min(1, Math.max(0, (x - fadeX) / 22)); if (f > 0.02) bag.seg(prev, p, opt.ridge || C.gold, 0.85 * kk * f * f); }
      prev = p;
    }
  }
}

/* ---------- buildings ---------- */
// box building with lit windows on the front (+z) and side (+x) faces; on = time it lights up (-1 = always)
export function building(bag, c, w, h, d, opt = {}) {
  const r = bag.r, x = c[0], z = c[2], y0 = c[1] || 0, tint = opt.tint || C.warm, p = opt.p == null ? 0.6 : opt.p, on = opt.on == null ? -1 : opt.on;
  bag.boxEdges([x, y0 + h / 2, z], [w, h, d], opt.edge || C.blue, opt.ek || 0.45, 1, opt.topK || (h > 4 ? 1.0 : 0.6));
  const fy = opt.floor || 0.34, fx = opt.col || 0.22;
  for (let y = y0 + 0.3; y < y0 + h - 0.15; y += fy) {
    for (let u = -w / 2 + 0.14; u < w / 2 - 0.08; u += fx) if (r() < p) bag.quad([x + u, y, z + d / 2 + 0.01], [0.05, 0, 0], [0, 0.07, 0], tint, 0.9 + r() * 1.3, on < 0 ? -1 : on + r() * 0.3);
    for (let u = -d / 2 + 0.14; u < d / 2 - 0.08; u += fx) if (r() < p * 0.75) bag.quad([x + w / 2 + 0.01, y, z + u], [0, 0, 0.05], [0, 0.07, 0], tint, 0.6 + r() * 1.0, on < 0 ? -1 : on + r() * 0.3);
  }
  if (opt.fins) for (let u = -w / 2; u <= w / 2 + 1e-6; u += w / opt.fins) bag.seg([x + u, y0, z + d / 2 + 0.02], [x + u, y0 + h, z + d / 2 + 0.02], opt.edge || C.blue, 0.4);
  if (opt.mast && h > 3) { bag.seg([x, y0 + h, z], [x, y0 + h + opt.mast, z], C.ice, 0.8); bag.dot([x, y0 + h + opt.mast + 0.02, z], C.red, 3.5); }
}
// a city block grid; core = [x, z] of the tallest part; on(x, z) = when each building lights (optional)
export function city(bag, x0, x1, z0, z1, opt = {}) {
  const r = bag.r, gs = opt.grid || 1.75, core = opt.core || [(x0 + x1) / 2, (z0 + z1) / 2], R = opt.R || 9, hmax = opt.hmax || 4;
  for (let x = x0; x <= x1; x += gs) for (let z = z0; z >= z1; z -= gs * 1.08) {
    if (r() < 0.12) continue;
    const xx = x + (r() - 0.5) * 0.3, zz = z + (r() - 0.5) * 0.3, w = 0.7 + r() * 0.55, d = 0.7 + r() * 0.55, cr = Math.max(0, 1 - Math.hypot(xx - core[0], zz - core[1]) / R);
    const h = 0.5 + Math.pow(r(), 1.6) * (opt.hb || 2.0) + cr * cr * hmax;
    building(bag, [xx, 0, zz], w, h, d, { tint: h > hmax * 0.8 ? C.white : C.warm, on: opt.on ? opt.on(xx, zz) : -1, mast: h > hmax * 0.9 ? 0.8 : 0, ek: 0.32 });
  }
  if (opt.streets !== false) for (let z = z0 + 0.9; z >= z1; z -= gs * 2.16) for (let x = x0 - 0.5; x < x1 + 0.5; x += 0.3) bag.dot([x, 0.05, z], C.warm, 1.0 + r() * 0.8);
}

/* ---------- energy ---------- */
// lattice pylon with three cross-arms each side; returns the 6 wire points + the earth-wire peak
export function pylon(bag, o, dir, H) {
  const t = lattice(bag, o, H, 0.42, 0.13, 7, C.blue, 0.9, 1.0, { g: 1.1 }), sc = H / 7.4;
  const nx = -dir[2], nz = dir[0], pts = [];
  for (const [y, L0] of [[H * 0.66, 1.35], [H * 0.8, 1.7], [H * 0.94, 1.35]]) for (const sd of [-1, 1]) {
    const L = L0 * sc, hw = t.hw(y), A = [o[0] + nx * hw * sd, o[1] + y, o[2] + nz * hw * sd], A2 = [A[0], A[1] + 0.32 * sc, A[2]], T = [o[0] + nx * L * sd, o[1] + y + 0.04, o[2] + nz * L * sd];
    bag.seg(A, T, C.blue, 0.9); bag.seg(A2, T, C.blue, 0.7);
    const I = [T[0], T[1] - 0.42 * sc, T[2]]; bag.seg(T, I, C.ice, 0.9); pts.push(I);
  }
  const pk = [o[0], o[1] + H + 0.55 * sc, o[2]]; bag.seg(t.top, pk, C.blue, 0.9); bag.dot(pk, C.red, 3.5);
  return { pts, pk };
}
// a line of pylons along a list of [x, z] points; returns the 6 conductor paths (for pulses)
export function powerLine(bag, P, H, sag = 0.42, k = 0.75) {
  const tops = P.map((p, i) => { const a = P[Math.max(0, i - 1)], b = P[Math.min(P.length - 1, i + 1)]; return pylon(bag, [p[0], 0, p[1]], V.norm([b[0] - a[0], 0, b[1] - a[1]]), H); });
  const wires = [[], [], [], [], [], []];
  for (let i = 0; i < tops.length - 1; i++) { for (let k2 = 0; k2 < 6; k2++) { const pts = catenary(tops[i].pts[k2], tops[i + 1].pts[k2], sag, 24); bag.poly(pts, C.gold, k); wires[k2].push(...(wires[k2].length ? pts.slice(1) : pts)); } bag.poly(catenary(tops[i].pk, tops[i + 1].pk, sag * 0.7, 20), C.blue, 0.5); }
  return wires;
}
// a three-blade wind turbine; returns the rotor group (spin it in ups)
export function windTurbine(s, parent, pos, H, seed = 1) {
  const b = new Bag(seed); for (let y = 0; y < H; y += 0.12) { const R = 0.22 - y / H * 0.1; for (let k = 0; k < 6; k++) { const a = k / 6 * 6.283 + y; b.dot([pos[0] + Math.cos(a) * R, pos[1] + y, pos[2] + Math.sin(a) * R], C.ice, 0.6); } }
  b.seg([pos[0], pos[1], pos[2]], [pos[0], pos[1] + H, pos[2]], C.blue, 0.7); b.boxEdges([pos[0], pos[1] + H, pos[2] - 0.2], [0.3, 0.3, 0.8], C.ice, 1); b.dot([pos[0], pos[1] + H + 0.2, pos[2]], C.red, 3);
  b.build(s, parent, { spacing: 0.08 });
  const rot = new THREE.Group(); rot.position.set(pos[0], pos[1] + H, pos[2] + 0.25); parent.add(rot);
  const rb = new Bag(seed + 1), L = H * 0.62;
  for (let k = 0; k < 3; k++) { const a = k / 3 * 6.283, d = [Math.cos(a), Math.sin(a), 0], n = [-Math.sin(a), Math.cos(a), 0];
    const pts = [], pts2 = []; for (let i = 0; i <= 14; i++) { const u = i / 14, wd = 0.2 * Math.sin(Math.PI * Math.min(1, u * 1.3 + 0.1)) * (1 - u * 0.6); pts.push(V.add(V.mul(d, 0.2 + u * L), V.mul(n, wd))); pts2.push(V.add(V.mul(d, 0.2 + u * L), V.mul(n, -wd * 0.3))); }
    rb.poly(pts, C.white, 1.0); rb.poly(pts2, C.ice, 0.7); rb.dot(V.mul(d, L + 0.2), C.red, 2.5); }
  sphereDots(rb, [0, 0, 0], 0.22, 60, C.white, 1.2); rb.build(s, rot, { spacing: 0.05 });
  return rot;
}

/* ---------- industry ---------- */
// storage tank: dotted shell + gold top ring + a few lights
export function tank(bag, c, R, h, n, colr = C.ice, k = 0.8) {
  cylDots(bag, c, R, h, n || Math.round(R * h * 90), colr, k, 'y', [0.4, 0.4, 1]); bag.poly(ring([c[0], c[1] + h, c[2]], R, 40), C.gold, 1.1); bag.poly(ring(c, R, 40), C.blue, 0.6);
  for (let i = 0; i < 4; i++) bag.dot([c[0] + Math.cos(i * 1.7) * R, c[1] + 0.3 + bag.r() * h * 0.8, c[2] + Math.abs(Math.sin(i * 1.7)) * R], C.warm, 2.4);
}
// silo with a cone roof
export function silo(bag, c, R, h, colr = C.gold) {
  cylDots(bag, c, R, h, Math.round(R * h * 110), colr, 0.55, 'y', [0.5, 0.3, 1]);
  for (let y = 0; y <= h; y += h / 5) bag.poly(ring([c[0], c[1] + y, c[2]], R, 36), C.gold, y === h ? 1.2 : 0.45);
  const top = [c[0], c[1] + h + R * 0.7, c[2]]; for (let k = 0; k < 10; k++) { const a = k / 10 * 6.283; bag.seg([c[0] + Math.cos(a) * R, c[1] + h, c[2] + Math.sin(a) * R], top, C.gold, 0.6); }
  bag.dot(top, C.red, 3);
}
// distillation column with ring platforms
export function column(bag, c, R, h) {
  cylDots(bag, c, R, h, Math.round(R * h * 120), C.ice, 0.55, 'y', [0.5, 0.4, 1]);
  for (let y = 1; y < h; y += 0.9) { bag.poly(ring([c[0], c[1] + y, c[2]], R + 0.14, 28), C.gold, 1.0); for (let k = 0; k < 3; k++) bag.dot([c[0] + Math.cos(k * 2.1 + y) * (R + 0.14), c[1] + y + 0.04, c[2] + Math.sin(k * 2.1 + y) * (R + 0.14)], C.warm, 2.4); }
  bag.seg([c[0] + R + 0.2, c[1], c[2]], [c[0] + R + 0.2, c[1] + h, c[2]], C.blue, 0.6); bag.dot([c[0], c[1] + h + 0.3, c[2]], C.red, 3.5);
}
// industrial robot arm (base, shoulder, elbow, wrist); returns the tool tip
export function robotArm(bag, base, a1, a2, a3, L1 = 1.4, L2 = 1.2, colr = C.gold) {
  for (let k = 0; k < 3; k++) bag.poly(ring([base[0], base[1] + k * 0.18, base[2]], 0.42 - k * 0.06, 28), C.blue, 0.9);
  const sh = [base[0], base[1] + 0.6, base[2]], el = [sh[0] + Math.cos(a1) * L1, sh[1] + Math.sin(a1) * L1, sh[2]], wr = [el[0] + Math.cos(a2) * L2, el[1] + Math.sin(a2) * L2, el[2]], tip = [wr[0] + Math.cos(a3) * 0.45, wr[1] + Math.sin(a3) * 0.45, wr[2]];
  for (const [p, q, w] of [[sh, el, 0.14], [el, wr, 0.1], [wr, tip, 0.06]]) { for (const dz of [-w, w]) bag.seg([p[0], p[1], p[2] + dz], [q[0], q[1], q[2] + dz], colr, 1.0); bag.seg([p[0], p[1] + w, p[2]], [q[0], q[1] + w, q[2]], colr, 0.6); }
  for (const j of [sh, el, wr]) sphereDots(bag, j, 0.14, 50, C.white, 1.1);
  bag.seg([base[0], base[1], base[2]], sh, colr, 1.0); bag.dot(tip, C.white, 3.5);
  return tip;
}
// a gear in the x-y plane (faces +z): teeth outline, rim, spokes, hub
export function gear(bag, R, teeth, depth = 0.4, colr = C.gold) {
  const pts = [], n = teeth * 4, th = R * 0.12;
  for (let i = 0; i <= n; i++) { const a = i / n * 6.283, q = i % 4, rr = q === 1 || q === 2 ? R + th : R - th * 0.2; pts.push([Math.cos(a) * rr, Math.sin(a) * rr, 0]); }
  bag.poly(pts, colr, 1.4); bag.poly(pts.map(p => [p[0], p[1], -depth]), colr, 0.6);
  for (let i = 0; i < n; i += 2) bag.seg(pts[i], [pts[i][0], pts[i][1], -depth], colr, 0.35);
  bag.poly(vring([0, 0, 0], R * 0.78, 64), C.blue, 0.9); bag.poly(vring([0, 0, 0], R * 0.22, 32), C.ice, 1.0); bag.poly(vring([0, 0, 0], R * 0.1, 20), C.white, 1.2);
  for (let k = 0; k < 6; k++) { const a = k / 6 * 6.283 + 0.26; bag.seg([Math.cos(a) * R * 0.22, Math.sin(a) * R * 0.22, 0], [Math.cos(a) * R * 0.78, Math.sin(a) * R * 0.78, 0], C.blue, 0.8); }
  for (let i = 0; i < 400; i++) { const a = bag.r() * 6.283, q = R * (0.78 + bag.r() * 0.2); bag.dot([Math.cos(a) * q, Math.sin(a) * q, -bag.r() * depth], colr, 0.5); }
}
// tower crane: mast, jib, counter-jib, hook
export function towerCrane(bag, o, H, jib, ang = 0, colr = C.gold) {
  lattice(bag, o, H, 0.32, 0.32, Math.round(H / 0.9), colr, 0.9, 1, { g: 1 });
  const top = [o[0], o[1] + H, o[2]], d = [Math.cos(ang), 0, Math.sin(ang)];
  truss(bag, top, V.add(top, V.mul(d, jib)), 0.18, colr, 0.9, Math.round(jib * 1.5)); truss(bag, top, V.sub(top, V.mul(d, jib * 0.3)), 0.18, colr, 0.8, 5);
  const apex = [top[0], top[1] + 1.4, top[2]]; bag.seg(apex, V.add(top, V.mul(d, jib * 0.7)), C.ice, 0.6); bag.seg(apex, V.sub(top, V.mul(d, jib * 0.3)), C.ice, 0.6); bag.seg(top, apex, colr, 0.9);
  const hk = V.add(top, V.mul(d, jib * 0.6)); bag.seg(hk, [hk[0], hk[1] - H * 0.45, hk[2]], C.ice, 0.5); bag.dot([hk[0], hk[1] - H * 0.45, hk[2]], C.amber, 3); bag.dot(apex, C.red, 3.5);
  const cw = V.sub(top, V.mul(d, jib * 0.27)); bag.boxEdges([cw[0], cw[1] - 0.35, cw[2]], [0.6, 0.6, 0.6], C.ice, 0.8);
}
// a stack of shipping containers (nx along x, ny high, nz along z)
export function containers(bag, o, nx, ny, nz, opt = {}) {
  const r = bag.r, L = opt.L || 1.2, Hc = 0.52, Wc = 0.5, cols = opt.cols || [C.gold, C.blue, C.ice, C.amber, C.deep];
  for (let i = 0; i < nx; i++) for (let k = 0; k < nz; k++) { const hh = ny - (r() < 0.3 ? Math.floor(r() * ny) : 0);
    for (let j = 0; j < hh; j++) { const c = [o[0] + i * (L + 0.06), o[1] + Hc / 2 + j * Hc, o[2] - k * (Wc + 0.05)], cl = cols[Math.floor(r() * cols.length)];
      bag.boxEdges(c, [L, Hc - 0.03, Wc], cl, 0.7, 1, 0.8); for (let q = 0; q < 4; q++) bag.seg([c[0] - L / 2 + (q + 0.5) * L / 4, c[1] - Hc / 2 + 0.03, c[2] + Wc / 2], [c[0] - L / 2 + (q + 0.5) * L / 4, c[1] + Hc / 2 - 0.03, c[2] + Wc / 2], cl, 0.3); } }
}
// a server rack: frame + blinking LED rows on the front (+z)
export function rack(bag, c, h = 2.1, w = 0.6, d = 1.0, colr = C.blue) {
  const r = bag.r; bag.boxEdges([c[0], c[1] + h / 2, c[2]], [w, h, d], colr, 0.7, 1, 1.0);
  for (let y = 0.15; y < h - 0.1; y += 0.11) { const lit = r(); for (let u = -w / 2 + 0.06; u < w / 2 - 0.04; u += 0.07) if (r() < 0.5) bag.dot([c[0] + u, c[1] + y, c[2] + d / 2 + 0.01], lit < 0.15 ? C.gold : lit < 0.3 ? C.green : lit < 0.75 ? C.cyan : C.ice, 0.8 + r() * 1.6); }
}

/* ---------- vehicles ---------- */
// a generic modern car (original shape), nose toward +x; length L
export function car(bag, c, L = 4.6, opt = {}) {
  const sc = L / 4.6, W = 0.92 * sc, colr = opt.colr || C.ice, k = opt.k || 1;
  // side profile (x, y) from the rear (x -2.3) to the nose (x +2.3)
  const prof = [[-2.3, 0.45], [-2.32, 0.72], [-2.2, 0.98], [-1.7, 1.05], [-0.9, 1.42], [0.2, 1.42], [0.95, 1.05], [2.05, 0.86], [2.32, 0.66], [2.3, 0.4]].map(p => [p[0] * sc, p[1] * sc]);
  const at = (p, z) => [c[0] + p[0], c[1] + p[1], c[2] + z];
  const sides = [-W, W];
  for (const z of sides) { for (let i = 0; i < prof.length - 1; i++) bag.seg(at(prof[i], z), at(prof[i + 1], z), colr, k); bag.seg(at([-2.3 * sc, 0.45 * sc], z), at([2.3 * sc, 0.4 * sc], z), C.blue, 0.6 * k); }
  // ribs across the body (the shape reads as a surface of dots)
  for (let x = -2.25; x <= 2.25; x += 0.18) { const xs = x * sc; let y = 0; for (let i = 0; i < prof.length - 1; i++) { const a = prof[i], b = prof[i + 1]; if ((xs - a[0]) * (xs - b[0]) <= 0 && a[0] !== b[0]) { y = a[1] + (b[1] - a[1]) * (xs - a[0]) / (b[0] - a[0]); break; } }
    if (!y) continue; const pts = []; for (let j = 0; j <= 10; j++) { const u = j / 10 * 2 - 1, zz = u * W, yy = y - 0.12 * sc * u * u; pts.push(at([xs, yy], zz)); } bag.poly(pts, colr, 0.45 * k); }
  // glasshouse, wheels, lights
  for (const z of sides) { bag.poly([at([-1.6 * sc, 1.07 * sc], z * 0.97), at([-0.85 * sc, 1.36 * sc], z * 0.92), at([0.15 * sc, 1.36 * sc], z * 0.92), at([0.85 * sc, 1.08 * sc], z * 0.97), at([-1.6 * sc, 1.07 * sc], z * 0.97)], C.cyan, 0.9 * k);
    for (const wx of [-1.45, 1.45]) { const ctr = at([wx * sc, 0.36 * sc], z * 1.01); bag.poly(vring(ctr, 0.36 * sc, 28), C.white, 1.1 * k); bag.poly(vring(ctr, 0.22 * sc, 20), C.gold, 0.9 * k); for (let q = 0; q < 5; q++) { const a = q / 5 * 6.283; bag.seg(ctr, [ctr[0] + Math.cos(a) * 0.22 * sc, ctr[1] + Math.sin(a) * 0.22 * sc, ctr[2]], C.gold, 0.6 * k); } } }
  bag.seg(at([2.28 * sc, 0.68 * sc], -W * 0.85), at([2.28 * sc, 0.68 * sc], W * 0.85), C.white, 2.2 * k); bag.seg(at([-2.3 * sc, 0.8 * sc], -W * 0.85), at([-2.3 * sc, 0.8 * sc], W * 0.85), C.red, 2.0 * k);
}
// a generic airliner (original shape), nose toward +x, length L
export function plane(bag, c, L = 6) {
  const s = L / 6, P = (x, y, z) => [c[0] + x * s, c[1] + y * s, c[2] + z * s];
  for (let x = -3; x <= 3; x += 0.15) { const R = 0.32 * Math.sqrt(Math.max(0, 1 - Math.pow(Math.max(0, Math.abs(x) - 1.8) / 1.25, 2))); for (let k = 0; k < 10; k++) { const a = k / 10 * 6.283; bag.dot(P(x, Math.sin(a) * R, Math.cos(a) * R), C.ice, 0.7); } }
  for (const sd of [-1, 1]) { bag.poly([P(0.6, -0.1, 0.3 * sd), P(-0.5, -0.05, 3.0 * sd), P(-0.9, -0.05, 3.0 * sd), P(-0.5, -0.1, 0.3 * sd)], C.white, 1.1); bag.poly([P(-2.5, 0.05, 0.1 * sd), P(-2.95, 0.05, 1.1 * sd), P(-3.0, 0.05, 0.1 * sd)], C.white, 0.9); bag.dot(P(-0.7, -0.05, 3.0 * sd), sd > 0 ? C.green : C.red, 4); }
  bag.poly([P(-2.4, 0.3, 0), P(-2.95, 1.2, 0), P(-3.0, 0.3, 0)], C.white, 1.0); bag.dot(P(-2.95, 1.2, 0), C.white, 4);
}

/* ---------- science ---------- */
// ball-and-stick molecule from atoms [[x,y,z,colour]] and bonds [[i,j]]
export function molecule(bag, c, atoms, bonds, sc = 1) {
  const P = a => [c[0] + a[0] * sc, c[1] + a[1] * sc, c[2] + a[2] * sc];
  for (const [i, j] of bonds) bag.seg(P(atoms[i]), P(atoms[j]), C.ice, 0.8);
  for (const a of atoms) sphereDots(bag, P(a), (a[4] || 0.22) * sc, Math.round(90 * (a[4] || 0.22) / 0.22), a[3] || C.gold, 1.1, 0, [0.4, 0.8, 1]);
}
// hexagon ring (benzene-like) atoms in the x-y plane
export function hexRing(R = 1, cx = 0, cy = 0, cz = 0, colr = C.gold) { const a = []; for (let i = 0; i < 6; i++) { const t = i / 6 * 6.283 + Math.PI / 6; a.push([cx + Math.cos(t) * R, cy + Math.sin(t) * R, cz, colr]); } return a; }

/* ---------- live effects (animated in the shader; excluded from the resting dot copy) ---------- */
// expanding rings of dots (signals, radar, ripples): flat (y up) or standing (faces +z)
const WAVE_VS = `attribute vec2 aP; uniform float uTime, uPR, uFade, uRate, uR0, uR1, uK, uStand; uniform vec3 uC; varying vec3 vC; varying float vA;
void main(){ float life = fract(uTime * uRate + aP.y); float R = mix(uR0, uR1, life); float a = aP.x;
  vec3 p = uStand > 0.5 ? vec3(cos(a) * R, sin(a) * R, 0.0) : vec3(cos(a) * R, 0.0, sin(a) * R);
  vec4 mv = modelViewMatrix * vec4(p, 1.0); gl_Position = projectionMatrix * mv; gl_PointSize = 2.0 * uPR;
  vC = uC * uK; vA = uFade * smoothstep(0.0, 0.1, life) * pow(1.0 - life, 1.5); }`;
export function waves(s, parent, pos, opt = {}) {
  const rings = opt.rings || 4, per = opt.per || 220, n = rings * per, P = new Float32Array(n * 2), arc = opt.arc || 6.283, a0 = opt.a0 || 0;
  for (let i = 0; i < rings; i++) for (let j = 0; j < per; j++) { P[(i * per + j) * 2] = a0 + j / per * arc; P[(i * per + j) * 2 + 1] = i / rings; }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(n * 3), 3)); g.setAttribute('aP', new THREE.BufferAttribute(P, 2));
  const m = new THREE.Points(g, new THREE.ShaderMaterial({ uniforms: { uTime: G.time, uPR: G.pr, uFade: s.fade, uRate: { value: opt.rate || 0.25 }, uR0: { value: opt.r0 || 0.2 }, uR1: { value: opt.r1 || 6 }, uK: { value: opt.k || 1.2 }, uStand: { value: opt.stand ? 1 : 0 }, uC: { value: (opt.colr || C.ice).clone() } },
    vertexShader: WAVE_VS, fragmentShader: DOT_FS, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
  m.frustumCulled = false; m.renderOrder = 4; m.position.set(pos[0], pos[1], pos[2]); if (opt.rx) m.rotation.x = opt.rx; if (opt.ry) m.rotation.y = opt.ry; (parent || s.group).add(m);
  return m;
}
// a waving sheet of woven cloth (two thread colours); origin = lower-left corner, spans +x (w) and +y (h)
const CLOTH_VS = `attribute vec3 aC; uniform float uTime, uPR, uFade, uAmp; varying vec3 vC; varying float vA;
void main(){ vec3 p = position; float u = p.x, v = p.y;
  float w = sin(u * 0.9 - uTime * 1.1) * 0.55 + sin(u * 0.37 + v * 0.6 - uTime * 0.7) * 0.6 + sin(v * 1.3 + uTime * 0.9) * 0.18;
  p.z += w * uAmp * smoothstep(0.0, 2.5, u); p.y += sin(u * 0.5 - uTime * 0.8) * 0.15 * uAmp * smoothstep(0.0, 3.0, u);
  vec4 mv = modelViewMatrix * vec4(p, 1.0); gl_Position = projectionMatrix * mv; gl_PointSize = 1.9 * uPR;
  float lit = 0.65 + 0.35 * sin(u * 0.9 - uTime * 1.1 + 1.2); vC = aC * lit * 2.2; vA = uFade; }`;
export function cloth(s, parent, origin, w, h, opt = {}) {
  const step = opt.step || 0.09, P = [], Cc = [], r = rng(opt.seed || 3), c1 = opt.c1 || C.gold, c2 = opt.c2 || C.blue;
  for (let x = 0; x <= w; x += step) for (let y = 0; y <= h; y += step) { const warp = (Math.round(x / step) % 2) === 0, cl = warp ? c1 : c2, k = 0.55 + r() * 0.45; P.push(x, y, 0); Cc.push(cl.r * k, cl.g * k, cl.b * k); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(P), 3)); g.setAttribute('aC', new THREE.BufferAttribute(new Float32Array(Cc), 3));
  const m = new THREE.Points(g, new THREE.ShaderMaterial({ uniforms: { uTime: G.time, uPR: G.pr, uFade: s.fade, uAmp: { value: opt.amp || 0.6 } }, vertexShader: CLOTH_VS, fragmentShader: DOT_FS, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
  m.frustumCulled = false; m.renderOrder = 3; m.position.set(origin[0], origin[1], origin[2]); if (opt.ry) m.rotation.y = opt.ry; (parent || s.group).add(m);
  // swipe dots: a still copy of the sheet
  const sp = [], sc = []; for (let i = 0; i < P.length; i += 9) { sp.push(P[i], P[i + 1], P[i + 2]); sc.push(Cc[i], Cc[i + 1], Cc[i + 2]); }
  s.source(m, new Float32Array(sp), new Float32Array(sc), opt.wt || 1, 'plume');
  return m;
}
export { ring, vring, catenary, bez, lattice, truss, mix, V, cylDots, sphereDots };
