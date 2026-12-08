// Futuristic 2 drawing kit (Amey, 8 Dec 2026): every scene is made ONLY of fine glowing dots — the same dots the
// swipe is made of. Scenes describe dots, lines and lit windows; here they all become dots (lines are sampled into
// dotted lines, windows into small dot clusters). Steam / flames and moving pulses stay live dots. Nothing solid.
import * as THREE from 'three';
import LAND from './land.js';

// shared uniforms: time, pixel ratio, dot size, hologram scan position (screen x, 9 = off), depth haze near/far + tint
export const G = { time: { value: 0 }, pr: { value: 1 }, scale: { value: 900 }, dotBase: { value: 2.0 },
  scan: { value: 9 }, fog: { value: new THREE.Vector2(30, 100) }, fogC: { value: new THREE.Color('#3A62B0') } };

export function rng(seed) { let s = seed | 0; return function () { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const col = h => new THREE.Color(h);
export const C = {
  blue: col('#4A8FE8'), gold: col('#F2B04A'), white: col('#F4F1EA'), ice: col('#A9CCFF'), amber: col('#FF8A2A'),
  violet: col('#8C6BFF'), deep: col('#1D4F9E'), red: col('#FF4A3A'), cyan: col('#56D6F0'), warm: col('#FFD9A0'),
  green: col('#5BE39B'), copper: col('#E07A3E')
};
export const mix = (a, b, t) => a.clone().lerp(b, t);
export const V = {
  add: (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]], sub: (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]],
  mul: (a, k) => [a[0] * k, a[1] * k, a[2] * k], lerp: (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t],
  len: a => Math.hypot(a[0], a[1], a[2]), norm: a => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; },
  cross: (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], dot: (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2],
  rotY: (p, a) => [p[0] * Math.cos(a) + p[2] * Math.sin(a), p[1], -p[0] * Math.sin(a) + p[2] * Math.cos(a)]
};

/* ---------------- shaders ---------------- */
export const DOT_FS = `varying vec3 vC; varying float vA;
void main(){ vec2 q = gl_PointCoord * 2.0 - 1.0; float d = dot(q, q); if (d > 1.0) discard; float k = 1.0 - d; k = k * k; gl_FragColor = vec4(vC * (k * vA), 1.0); }`;
// moving pulses (world-sized dots that keep a minimum size)
const PULSE_VS = `attribute float aS; attribute vec3 aC; attribute float aA; uniform float uPR, uScale, uFade, uMax; varying vec3 vC; varying float vA;
void main(){ vec4 mv = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * mv;
  float s = aS * uScale / max(0.05, -mv.z), a = 1.0, mn = 1.25 * uPR; if (s < mn) { a = s / mn; s = mn; } s = min(s, uMax * uPR);
  gl_PointSize = s; vC = aC; vA = a * uFade * aA; }`;
// the resting dots: fine shimmer, a little digital dust drifting up, depth haze, and the hologram scan
const PIX_VS = `attribute vec3 aC; attribute float aOn, aR; uniform float uFade, uPR, uBase, uTime, uLocal, uScan; uniform vec2 uFog; uniform vec3 uFogC; varying vec3 vC; varying float vA;
void main(){
  vec4 mv = modelViewMatrix * vec4(position, 1.0); float dz = max(0.01, -mv.z);
  mv.xy += vec2(sin(uTime * 0.9 + aR * 50.0), cos(uTime * 0.7 + aR * 31.0)) * 0.0011 * dz;
  float dust = 1.0, dd = step(aR, 0.028);
  if (dd > 0.5) { float life = fract(uTime * (0.045 + aR * 2.0) + aR * 97.0); mv.y += life * 0.055 * dz; mv.x += sin(life * 5.0 + aR * 90.0) * 0.007 * dz; dust = smoothstep(0.0, 0.12, life) * (1.0 - life); }
  gl_Position = projectionMatrix * mv;
  float fg = smoothstep(uFog.x, uFog.y, dz);
  gl_PointSize = uBase * uPR * clamp(uFog.x * 0.8 / dz, 0.9, 1.2) * (1.0 - 0.15 * dd);
  float on = aOn < 0.0 ? 1.0 : smoothstep(aOn, aOn + 0.5, uLocal), tw = 1.0 + 0.16 * sin(uTime * (0.7 + aR * 2.3) + aR * 40.0);
  float sx = gl_Position.x / gl_Position.w - uScan, front = exp(-sx * sx / 0.0011), after = sx < 0.0 ? exp(sx * 4.0) : 0.0;
  vec3 c = aC * tw, mx = vec3(max(max(c.r, c.g), c.b));
  c = mix(c, vec3(0.78, 0.9, 1.0) * mx * 1.15, front * 0.6);
  c *= 1.0 + front * 2.4 + after * 0.32;
  c = mix(c, uFogC * dot(c, vec3(0.333)) * 1.4, fg * 0.4);
  vC = c; vA = uFade * on * dust * (1.0 - 0.3 * fg);
}`;

/* ---------------- a scene ---------------- */
export class Scn {
  constructor(id) {
    this.id = id; this.group = new THREE.Group(); this.fade = { value: 1 }; this.local = { value: 0 };
    this.src = []; this.ups = []; this.samples = null;
  }
  add(o, parent) { (parent || this.group).add(o); return o; }
  // every glowing part registers its points here (local to obj); the swipe dots and the resting dots are taken from them
  source(obj, p, c, w = 1, kind = 'dot', on = null) { this.src.push({ obj, p, c, w, kind, on }); }
  update(t, dt, lt) { this.local.value = lt; for (const f of this.ups) f(t, dt, lt); }
  // pick N swipe dots from everything that glows (weights keep the mix close to what you see)
  makeSamples(N, seed) {
    const r = rng(seed), list = []; let tot = 0;
    for (const s of this.src) { const n = s.p.length / 3; tot += n * s.w; list.push([s, n]); }
    const idx = new Uint16Array(N), P = new Float32Array(N * 3), Cc = new Float32Array(N * 3), cum = []; let acc = 0;
    for (const [s, n] of list) { acc += n * s.w; cum.push(acc); }
    for (let i = 0; i < N; i++) {
      const x = r() * tot; let lo = 0, hi = cum.length - 1; while (lo < hi) { const m = (lo + hi) >> 1; if (cum[m] < x) lo = m + 1; else hi = m; }
      const [s, n] = list[lo], j = Math.min(n - 1, Math.floor(r() * n));
      idx[i] = lo; P[i * 3] = s.p[j * 3]; P[i * 3 + 1] = s.p[j * 3 + 1]; P[i * 3 + 2] = s.p[j * 3 + 2];
      Cc[i * 3] = s.c[j * 3]; Cc[i * 3 + 1] = s.c[j * 3 + 1]; Cc[i * 3 + 2] = s.c[j * 3 + 2];
    }
    this.samples = { idx, P, C: Cc, objs: list.map(q => q[0].obj) };
  }
  worldSamples(out) { // world positions of the swipe dots right now
    const S = this.samples, v = new THREE.Vector3(), N = S.idx.length;
    this.group.updateMatrixWorld(true);
    for (let i = 0; i < N; i++) { v.set(S.P[i * 3], S.P[i * 3 + 1], S.P[i * 3 + 2]).applyMatrix4(S.objs[S.idx[i]].matrixWorld); out[i * 3] = v.x; out[i * 3 + 1] = v.y; out[i * 3 + 2] = v.z; }
    return out;
  }
  // the resting picture: every part rebuilt as fine dots at F x the swipe-dot density, attached where the part lives (so it still moves)
  dotify(N, F = 1) {
    let tot = 0; for (const s of this.src) tot += s.p.length / 3 * s.w;
    const r = rng(900 + this.id.length);
    for (const s of this.src) {
      if (s.kind === 'plume') continue; // steam / flame are already live dots
      const n = s.p.length / 3, keep = Math.min(1, F * N * s.w / tot), P = [], Cc = [], On = [], Rr = [];
      for (let j = 0; j < n; j++) if (r() < keep) { P.push(s.p[j * 3], s.p[j * 3 + 1], s.p[j * 3 + 2]); Cc.push(s.c[j * 3], s.c[j * 3 + 1], s.c[j * 3 + 2]); On.push(s.on ? s.on[j] : -1); Rr.push(r()); }
      if (!P.length) continue;
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(P), 3)); g.setAttribute('aC', new THREE.BufferAttribute(new Float32Array(Cc), 3));
      g.setAttribute('aOn', new THREE.BufferAttribute(new Float32Array(On), 1)); g.setAttribute('aR', new THREE.BufferAttribute(new Float32Array(Rr), 1));
      const m = new THREE.Points(g, new THREE.ShaderMaterial({ uniforms: { uFade: this.fade, uLocal: this.local, uTime: G.time, uPR: G.pr, uBase: G.dotBase, uScan: G.scan, uFog: G.fog, uFogC: G.fogC },
        vertexShader: PIX_VS, fragmentShader: DOT_FS, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
      const o = s.obj; m.position.copy(o.position); m.quaternion.copy(o.quaternion); m.scale.copy(o.scale); m.renderOrder = 3; o.parent.add(m);
    }
    this.src = null; // only the swipe samples are needed from now on
  }
  dispose() {
    this.group.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material) o.material.dispose(); });
    if (this.group.parent) this.group.parent.remove(this.group);
    this.ups = []; this.samples = null;
  }
}

/* ---------------- Bag: collect dots / lines / windows, then hand them to the scene as point sources ---------------- */
export class Bag {
  constructor(seed) { this.r = rng(seed); this.D = { p: [], c: [] }; this.L = { p: [], c: [] }; this.Q = { p: [], c: [], on: [] }; }
  dot(p, c, k = 1) { const D = this.D; D.p.push(p[0], p[1], p[2]); D.c.push(c.r * k, c.g * k, c.b * k); }
  seg(a, b, c, k = 1, w, c2, k2) { const L = this.L, d = c2 || c; if (k2 == null) k2 = k; L.p.push(a[0], a[1], a[2], b[0], b[1], b[2]); L.c.push(c.r * k, c.g * k, c.b * k, d.r * k2, d.g * k2, d.b * k2); }
  poly(pts, c, k = 1, w, closed = false) { for (let i = 0; i < pts.length - 1; i++) this.seg(pts[i], pts[i + 1], c, k); if (closed && pts.length > 2) this.seg(pts[pts.length - 1], pts[0], c, k); }
  // a lit window: centre c0, half-axes u, v; on = local time it switches on (-1 = always on)
  quad(c0, u, v, c, k = 1, on = -1) { const Q = this.Q; Q.p.push(c0[0], c0[1], c0[2], u[0], u[1], u[2], v[0], v[1], v[2]); Q.c.push(c.r * k, c.g * k, c.b * k); Q.on.push(on); }
  body() { } // solid shapes are not drawn in the dotted look
  boxEdges(c, s, colr, k = 1, w, topK) {
    const x0 = c[0] - s[0] / 2, x1 = c[0] + s[0] / 2, y0 = c[1] - s[1] / 2, y1 = c[1] + s[1] / 2, z0 = c[2] - s[2] / 2, z1 = c[2] + s[2] / 2, tk = topK == null ? k : topK;
    [[x0, z0, x1, z0], [x1, z0, x1, z1], [x1, z1, x0, z1], [x0, z1, x0, z0]].forEach(e => { this.seg([e[0], y1, e[1]], [e[2], y1, e[3]], colr, tk); this.seg([e[0], y0, e[1]], [e[2], y0, e[3]], colr, k * 0.6); });
    [[x0, z0], [x1, z0], [x1, z1], [x0, z1]].forEach(e => this.seg([e[0], y0, e[1]], [e[0], y1, e[1]], colr, k * 0.75));
  }
  build(scn, parent, opt = {}) {
    parent = parent || scn.group;
    const a = new THREE.Object3D(); parent.add(a); // anchor: where these dots live (moves with its parent)
    if (opt.sample === false) return { anchor: a };
    const D = this.D, L = this.L, Q = this.Q, r = this.r;
    if (D.p.length) scn.source(a, new Float32Array(D.p), new Float32Array(D.c), opt.dotW == null ? 1 : opt.dotW, 'dot');
    if (L.p.length) { // lines become dotted lines
      const sp = opt.spacing || 0.05, ps = [], cs = [];
      for (let i = 0; i < L.p.length; i += 6) {
        const ax = L.p[i], ay = L.p[i + 1], az = L.p[i + 2], bx = L.p[i + 3], by = L.p[i + 4], bz = L.p[i + 5], n = Math.max(1, Math.round(Math.hypot(bx - ax, by - ay, bz - az) / sp));
        for (let j = 0; j < n; j++) { const t = (j + r()) / n; ps.push(ax + (bx - ax) * t, ay + (by - ay) * t, az + (bz - az) * t); cs.push(L.c[i] + (L.c[i + 3] - L.c[i]) * t, L.c[i + 1] + (L.c[i + 4] - L.c[i + 1]) * t, L.c[i + 2] + (L.c[i + 5] - L.c[i + 2]) * t); }
      }
      scn.source(a, new Float32Array(ps), new Float32Array(cs), opt.lineW == null ? 1 : opt.lineW, 'line');
    }
    if (Q.on.length) { // windows become small dot clusters (they can switch on one by one)
      const ps = [], cs = [], on = [];
      for (let i = 0; i < Q.on.length; i++) for (let q = 0; q < 4; q++) {
        const u = r() * 2 - 1, v = r() * 2 - 1, b = i * 9;
        ps.push(Q.p[b] + Q.p[b + 3] * u + Q.p[b + 6] * v, Q.p[b + 1] + Q.p[b + 4] * u + Q.p[b + 7] * v, Q.p[b + 2] + Q.p[b + 5] * u + Q.p[b + 8] * v);
        cs.push(Q.c[i * 3], Q.c[i * 3 + 1], Q.c[i * 3 + 2]); on.push(Q.on[i]);
      }
      scn.source(a, new Float32Array(ps), new Float32Array(cs), opt.quadW == null ? 1 : opt.quadW, 'quad', on);
    }
    return { anchor: a };
  }
}

/* ---------------- geometry helpers ---------------- */
export function ring(c, R, n = 48, y = 0) { const o = []; for (let i = 0; i <= n; i++) { const a = i / n * Math.PI * 2; o.push([c[0] + Math.cos(a) * R, c[1] + y, c[2] + Math.sin(a) * R]); } return o; }
// a ring standing up, facing +z (axis 'z') or +x (axis 'x')
export function vring(c, R, n = 48, axis = 'z') { const o = []; for (let i = 0; i <= n; i++) { const a = i / n * Math.PI * 2, s = Math.cos(a) * R, y = Math.sin(a) * R; o.push(axis === 'z' ? [c[0] + s, c[1] + y, c[2]] : [c[0], c[1] + y, c[2] + s]); } return o; }
export function catenary(a, b, sag, n = 24) { const o = []; for (let i = 0; i <= n; i++) { const u = i / n; o.push([a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u - sag * 4 * u * (1 - u), a[2] + (b[2] - a[2]) * u]); } return o; }
export function bez(a, b, c, n = 32) { const o = []; for (let i = 0; i <= n; i++) { const u = i / n, v = 1 - u; o.push([v * v * a[0] + 2 * v * u * b[0] + u * u * c[0], v * v * a[1] + 2 * v * u * b[1] + u * u * c[1], v * v * a[2] + 2 * v * u * b[2] + u * u * c[2]]); } return o; }
// kept so older scene code reads the same; solid bodies are not drawn
export const boxGeo = () => null, cylGeo = () => null, latheGeo = () => null;

// square lattice tower (pylons, derricks, crane masts): legs + X bracing, tapering from wb to wt
export function lattice(bag, o, H, wb, wt, lv, colr, k = 1, w = 1.2, opt = {}) {
  const pw = opt.curve || 1, hw = y => wb + (wt - wb) * Math.pow(y / H, pw);
  const C4 = [[1, 1], [1, -1], [-1, -1], [-1, 1]], ys = [];
  for (let i = 0; i <= lv; i++) ys.push(H * (1 - Math.pow(1 - i / lv, opt.g || 1.25)));
  const P = (c, y) => [o[0] + c[0] * hw(y), o[1] + y, o[2] + c[1] * hw(y)];
  for (let i = 0; i < lv; i++) {
    const y0 = ys[i], y1 = ys[i + 1];
    for (let j = 0; j < 4; j++) {
      const a = C4[j], b = C4[(j + 1) % 4];
      bag.seg(P(a, y0), P(a, y1), colr, k); bag.seg(P(a, y0), P(b, y1), colr, k * 0.7); bag.seg(P(b, y0), P(a, y1), colr, k * 0.7); bag.seg(P(a, y1), P(b, y1), colr, k * 0.8);
    }
  }
  return { top: [o[0], o[1] + H, o[2]], hw };
}
// a thin boom: two rails + a top rail + zigzag
export function truss(bag, a, b, w, colr, k, n) {
  const d = V.sub(b, a), side = V.mul(V.norm(V.cross(d, [0, 1, 0.001])), w), up = V.mul(V.norm(V.cross(side, d)), w * 0.8);
  const A1 = V.add(a, side), A2 = V.sub(a, side), B1 = V.add(b, side), B2 = V.sub(b, side), A3 = V.add(a, up), B3 = V.add(b, up);
  bag.seg(A1, B1, colr, k); bag.seg(A2, B2, colr, k); bag.seg(A3, B3, colr, k);
  for (let i = 0; i < n; i++) { const t0 = i / n, t1 = (i + 1) / n; bag.seg(V.lerp(A1, B1, t0), V.lerp(A2, B2, t1), colr, k * 0.55); bag.seg(V.lerp(A2, B2, t0), V.lerp(A3, B3, t1), colr, k * 0.55); bag.seg(V.lerp(A3, B3, t0), V.lerp(A1, B1, t1), colr, k * 0.55); }
}

/* ---------------- animated pieces ---------------- */
// Pulses that run along paths (power on wires, data on traces, oil in pipes); each has a short comet tail. The route shows as dots.
export function flows(scn, paths, opt = {}) {
  const n = opt.count || 60, tr = opt.trail || 6, r = rng(opt.seed || 5), colr = opt.color || C.gold, k = opt.k || 3;
  const P = paths.map(pts => { const cum = [0]; for (let i = 1; i < pts.length; i++) cum.push(cum[i - 1] + V.len(V.sub(pts[i], pts[i - 1]))); return { pts, cum, len: cum[cum.length - 1] }; }).filter(p => p.len > 1e-4);
  const tot = P.reduce((s, p) => s + p.len, 0);
  const pul = []; for (let i = 0; i < n; i++) { let x = r() * tot, j = 0; while (j < P.length - 1 && x > P[j].len) { x -= P[j].len; j++; } pul.push({ j, o: r(), sp: (opt.speed || 1) * (0.75 + r() * 0.5) }); }
  const N = n * tr, pos = new Float32Array(N * 3), a = new Float32Array(N), cc = new Float32Array(N * 3), ss = new Float32Array(N);
  for (let i = 0; i < n; i++) for (let q = 0; q < tr; q++) { const m = i * tr + q, f = 1 - q / tr, c2 = q === 0 ? (opt.head || C.white) : colr, kk = k * (q === 0 ? 1.3 : f);
    cc[m * 3] = c2.r * kk; cc[m * 3 + 1] = c2.g * kk; cc[m * 3 + 2] = c2.b * kk; ss[m] = (opt.size || 0.05) * (0.5 + 0.5 * f); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('aC', new THREE.BufferAttribute(cc, 3));
  g.setAttribute('aS', new THREE.BufferAttribute(ss, 1)); g.setAttribute('aA', new THREE.BufferAttribute(a, 1));
  const m = new THREE.Points(g, new THREE.ShaderMaterial({ uniforms: { uFade: scn.fade, uPR: G.pr, uScale: G.scale, uMax: { value: opt.max || 12 } }, vertexShader: PULSE_VS, fragmentShader: DOT_FS, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
  m.frustumCulled = false; m.renderOrder = 4; (opt.parent || scn.group).add(m);
  const gap = opt.gap || 0.0, spc = opt.spacing || 0.06, dir = opt.dir || 1;
  function at(p, d, o) { let lo = 0, hi = p.cum.length - 1; while (lo < hi - 1) { const mi = (lo + hi) >> 1; if (p.cum[mi] <= d) lo = mi; else hi = mi; }
    const t = (d - p.cum[lo]) / Math.max(1e-6, p.cum[hi] - p.cum[lo]), A = p.pts[lo], B = p.pts[hi]; o[0] = A[0] + (B[0] - A[0]) * t; o[1] = A[1] + (B[1] - A[1]) * t; o[2] = A[2] + (B[2] - A[2]) * t; }
  const tmp = [0, 0, 0];
  if (P.length) scn.ups.push(function (t) {
    for (let i = 0; i < n; i++) {
      const u = pul[i], p = P[u.j], L = p.len + gap; let d = ((u.o * L + t * u.sp) % L); if (dir < 0) d = L - d;
      for (let q = 0; q < tr; q++) { const mm = i * tr + q, dq = d - q * spc * dir; if (dq < 0 || dq > p.len) { a[mm] = 0; continue; } at(p, dq, tmp); pos[mm * 3] = tmp[0]; pos[mm * 3 + 1] = tmp[1]; pos[mm * 3 + 2] = tmp[2]; a[mm] = 1; }
    }
    g.attributes.position.needsUpdate = true; g.attributes.aA.needsUpdate = true;
  });
  const ps = [], cs = []; for (const p of P) for (let d = 0; d < p.len; d += 0.12) { at(p, d, tmp); ps.push(tmp[0], tmp[1], tmp[2]); cs.push(colr.r * k * 0.5, colr.g * k * 0.5, colr.b * k * 0.5); }
  if (ps.length && opt.sample !== false) scn.source(m, new Float32Array(ps), new Float32Array(cs), opt.w || 0.6, 'flow');
  return m;
}

// Steam / smoke / flame / sparks: dots that rise, spread and fade (all in the shader)
const PLUME_VS = `attribute vec4 aR; uniform float uTime, uPR, uScale, uFade, uH, uRad, uRate, uSz, uGrow, uK; uniform vec2 uWind; uniform vec3 uC1, uC2;
varying vec3 vC; varying float vA;
void main(){
  float life = fract(uTime * uRate * (0.7 + 0.6 * aR.x) + aR.y);
  float ang = aR.z * 6.2832 + life * 1.7;
  float rad = uRad * sqrt(aR.w) * (1.0 + life * uGrow);
  vec3 p = position + vec3(cos(ang) * rad, life * uH, sin(ang) * rad);
  p.xz += uWind * life * life * uH;
  p.x += sin(life * 5.0 + aR.x * 20.0 + uTime * 0.4) * 0.07 * uH * life;
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mv;
  float s = uSz * (0.6 + life * 1.4) * uScale / max(0.05, -mv.z), a = 1.0, mn = 1.2 * uPR;
  if (s < mn) { a = s / mn; s = mn; } s = min(s, 14.0 * uPR);
  gl_PointSize = s;
  float fade = smoothstep(0.0, 0.12, life) * pow(1.0 - life, 1.3);
  vC = mix(uC1, uC2, smoothstep(0.0, 0.55, life)) * uK * (0.6 + 0.8 * fract(aR.x * 17.0));
  vA = a * fade * uFade;
}`;
export function plume(scn, origin, opt = {}) {
  const n = opt.count || 1500, r = rng(opt.seed || 3), pos = new Float32Array(n * 3), R = new Float32Array(n * 4);
  for (let i = 0; i < n; i++) { pos[i * 3] = origin[0]; pos[i * 3 + 1] = origin[1]; pos[i * 3 + 2] = origin[2]; R[i * 4] = r(); R[i * 4 + 1] = r(); R[i * 4 + 2] = r(); R[i * 4 + 3] = r(); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('aR', new THREE.BufferAttribute(R, 4));
  const m = new THREE.Points(g, new THREE.ShaderMaterial({
    uniforms: { uTime: G.time, uPR: G.pr, uScale: G.scale, uFade: scn.fade, uH: { value: opt.h || 3 }, uRad: { value: opt.rad || 0.4 }, uRate: { value: opt.rate || 0.08 }, uSz: { value: opt.size || 0.05 }, uGrow: { value: opt.grow == null ? 1.6 : opt.grow }, uK: { value: opt.k || 1 },
      uWind: { value: new THREE.Vector2(...(opt.wind || [0.25, 0])) }, uC1: { value: (opt.c1 || C.gold).clone() }, uC2: { value: (opt.c2 || C.ice).clone() } },
    vertexShader: PLUME_VS, fragmentShader: DOT_FS, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
  m.frustumCulled = false; m.renderOrder = 4; (opt.parent || scn.group).add(m);
  const ps = [], cs = [], h = opt.h || 3; for (let i = 0; i < 300; i++) { const l = r(), a = r() * 6.28, q = (opt.rad || 0.4) * Math.sqrt(r()) * (1 + l * 1.4); ps.push(origin[0] + Math.cos(a) * q + (opt.wind ? opt.wind[0] : 0.25) * l * l * h, origin[1] + l * h, origin[2] + Math.sin(a) * q); const c = mix(opt.c1 || C.gold, opt.c2 || C.ice, l); cs.push(c.r * 0.8, c.g * 0.8, c.b * 0.8); }
  if (opt.sample !== false) scn.source(m, new Float32Array(ps), new Float32Array(cs), opt.w || 1, 'plume');
  return m;
}

// an invisible surface that only hides what is below the water / ground
export function water(scn, w, d, opt = {}) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), new THREE.MeshBasicMaterial({ colorWrite: false }));
  m.rotation.x = -Math.PI / 2; m.position.set(opt.x || 0, (opt.y || 0) - 0.01, opt.z || 0); m.renderOrder = 0; (opt.parent || scn.group).add(m); return m;
}
// kept for older scene code: soft glows are not drawn in the dotted look
export function glowDisc(scn) { return { material: { uniforms: { uK: { value: 0 } } }, position: new THREE.Vector3() }; }
export function atmosphere() { return new THREE.Object3D(); }

/* ---------------- the Earth ---------------- */
const RAD = Math.PI / 180;
export function ll(lo, la, R) { const c = Math.cos(la * RAD); return [c * Math.sin(lo * RAD) * R, Math.sin(la * RAD) * R, c * Math.cos(lo * RAD) * R]; }
// big cities (rough positions, only for the night-light look)
export const CITIES = [[72.9, 19.1], [77.2, 28.6], [77.6, 13], [88.4, 22.6], [80.3, 13.1], [78.5, 17.4], [73.9, 18.5], [72.6, 23], [75.8, 26.9], [80.9, 26.8],
  [121.5, 31.2], [116.4, 39.9], [113.3, 23.1], [114.1, 22.5], [104.1, 30.7], [106.5, 29.6], [120.2, 30.3], [118.8, 32.1], [114.3, 30.6], [117.2, 39.1], [108.9, 34.3], [126.6, 45.8],
  [139.7, 35.7], [135.5, 34.7], [136.9, 35.2], [127, 37.6], [129, 35.2], [121.5, 25], [120.3, 22.6], [103.8, 1.35], [100.5, 13.75], [106.8, -6.2], [101.7, 3.1], [106.7, 10.8], [105.8, 21], [120.98, 14.6], [90.4, 23.8], [67, 24.9], [74.3, 31.5], [73, 33.7],
  [55.3, 25.3], [54.4, 24.5], [46.7, 24.7], [51.5, 25.3], [51.4, 35.7], [44.4, 33.3], [35.2, 31.8], [31.2, 30], [29, 41], [32.9, 39.9], [3.4, 6.5], [36.8, -1.3], [28, -26.2], [18.4, -33.9], [-7.6, 33.6],
  [37.6, 55.75], [30.3, 59.9], [2.35, 48.85], [-0.1, 51.5], [13.4, 52.5], [8.7, 50.1], [11.6, 48.1], [4.9, 52.4], [12.5, 41.9], [9.2, 45.5], [-3.7, 40.4], [2.2, 41.4], [16.4, 48.2], [21, 52.2], [18.1, 59.3], [10.75, 59.9], [24.9, 60.2], [-6.3, 53.3],
  [-74, 40.7], [-118.2, 34], [-87.6, 41.9], [-95.4, 29.8], [-122.4, 37.8], [-122.3, 47.6], [-80.2, 25.8], [-84.4, 33.7], [-77, 38.9], [-71.1, 42.4], [-97, 32.8], [-112, 33.4], [-104.9, 39.7], [-79.4, 43.7], [-73.6, 45.5], [-123.1, 49.3], [-99.1, 19.4], [-103.3, 20.7], [-100.3, 25.7],
  [-46.6, -23.5], [-43.2, -22.9], [-58.4, -34.6], [-70.6, -33.4], [-77, -12], [-74.1, 4.7], [-66.9, 10.5], [-47.9, -15.8],
  [151.2, -33.9], [144.96, -37.8], [153, -27.5], [115.9, -32], [174.8, -36.8]];
export function landDots(R, sub) { // regular dotted continents from the 1.4° land grid
  const out = [];
  for (let i = 0; i < LAND.length; i += 2) {
    const lo = LAND[i], la = LAND[i + 1], st = 1.4 / Math.max(0.2, Math.cos(la * RAD));
    for (let a = 0; a < sub; a++) for (let b = 0; b < sub; b++) { const dlo = (a + 0.5) / sub - 0.5, dla = (b + 0.5) / sub - 0.5; out.push([lo + dlo * st, la + dla * 1.4]); }
  }
  return out;
}
export function cityHeat(lo, la) { let h = 0; for (const c of CITIES) { let d = Math.abs(lo - c[0]); if (d > 180) d = 360 - d; d = Math.hypot(d * Math.cos(la * RAD), la - c[1]); if (d < 4) h += (1 - d / 4) * (1 - d / 4); } return Math.min(1, h); }

/* ---------------- small helpers ---------------- */
// "EQ" (the only lettering allowed on objects) as dot positions in a unit box
export function textDots(txt, n, seed = 1) {
  const c = document.createElement('canvas'), W0 = 256, H0 = 128; c.width = W0; c.height = H0; const x = c.getContext('2d');
  x.font = '800 104px -apple-system, "Helvetica Neue", Arial, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = '#fff'; x.fillText(txt, W0 / 2, H0 / 2 + 4);
  const d = x.getImageData(0, 0, W0, H0).data, pts = []; for (let y = 0; y < H0; y++) for (let xx = 0; xx < W0; xx++) if (d[(y * W0 + xx) * 4 + 3] > 128) pts.push([(xx - W0 / 2) / W0, -(y - H0 / 2) / W0]);
  const r = rng(seed), o = []; for (let i = 0; i < n && pts.length; i++) o.push(pts[Math.floor(r() * pts.length)]); return o;
}
export function dust(bag, box, n, colr, k = 0.6) { const r = bag.r; for (let i = 0; i < n; i++) bag.dot([box[0] + r() * (box[3] - box[0]), box[1] + r() * (box[4] - box[1]), box[2] + r() * (box[5] - box[2])], r() < 0.3 ? C.gold : colr, k * (0.3 + r())); }
// dotted sea / lake surface
export function seaDots(scn, box, step, opt = {}) {
  const r = rng(opt.seed || 8), b = new Bag(opt.seed || 8);
  for (let x = box[0]; x <= box[1]; x += step) for (let z = box[2]; z <= box[3]; z += step) { const c = mix(opt.c1 || C.deep, opt.c2 || C.ice, r() * 0.5); b.dot([x + (r() - 0.5) * step * 0.3, opt.y || 0.03, z + (r() - 0.5) * step * 0.3], c, 0.6); }
  b.build(scn, opt.parent, { dotW: opt.w == null ? 0.25 : opt.w });
}
// dotted sphere surface (tanks, moons); lightDir gives it a lit side
export function sphereDots(bag, c, R, n, colr, k = 1, s, lightDir) {
  const r = bag.r, L = lightDir ? V.norm(lightDir) : null;
  for (let i = 0; i < n; i++) { const u = r() * 2 - 1, a = r() * 6.283, q = Math.sqrt(1 - u * u), nn = [q * Math.cos(a), u, q * Math.sin(a)]; const lit = L ? 0.25 + 0.75 * Math.max(0, V.dot(nn, L)) : 1; bag.dot([c[0] + nn[0] * R, c[1] + nn[1] * R, c[2] + nn[2] * R], colr, k * lit); }
}
// dotted cylinder surface (tanks, silos, drums); ax = 'y' (standing) or 'x' / 'z' (lying)
export function cylDots(bag, c, R, h, n, colr, k = 1, ax = 'y', lightDir) {
  const r = bag.r, L = lightDir ? V.norm(lightDir) : null;
  for (let i = 0; i < n; i++) { const a = r() * 6.283, t = r() * h, cs = Math.cos(a), sn = Math.sin(a); let p, nn;
    if (ax === 'y') { p = [c[0] + cs * R, c[1] + t, c[2] + sn * R]; nn = [cs, 0, sn]; } else if (ax === 'x') { p = [c[0] + t, c[1] + cs * R, c[2] + sn * R]; nn = [0, cs, sn]; } else { p = [c[0] + cs * R, c[1] + sn * R, c[2] + t]; nn = [cs, sn, 0]; }
    const lit = L ? 0.3 + 0.7 * Math.max(0, V.dot(nn, L)) : 1; bag.dot(p, colr, k * lit); }
}
