/* VLCC crude oil tanker (night) for the Oil & Gas scene.
   buildTanker(ctx, { laden: 0..1, wake: bool, seed }) -> { group, update(st) }
   Local space: waterline y = 0, bow +x, LOA 5.0 (x -2.5..2.5), beam 0.8, keel-to-deck 0.42.
   Static geometry is built ONCE per ctx (cached on ctx._tk) and shared by every tanker; only the lit-window
   material (seed), the waterline foam (laden / wake) and the motion differ. No THREE lights. No text, no emblems. */

/* ------------------------------------------------------------------ hull lines (pure functions) */
const B2 = 0.4, DH = 0.42, CAM = 0.012;
const T = {
  xfm: [[0, 2.22], [0.06, 2.27], [0.15, 2.33], [0.24, 2.37], [0.32, 2.405], [0.42, 2.47]],
  lb: [[0, 0.95], [0.15, 1.08], [0.3, 1.15], [0.42, 1.05]],
  pb: [[0, 1.7], [0.15, 1.85], [0.3, 2.2], [0.42, 2.7]],
  xa: [[0, -2.17], [0.05, -2.24], [0.12, -2.28], [0.2, -2.33], [0.26, -2.42], [0.32, -2.475], [0.42, -2.5]],
  ls: [[0, 0.85], [0.12, 0.72], [0.2, 0.5], [0.28, 0.33], [0.42, 0.27]],
  ps: [[0, 1.5], [0.2, 1.8], [0.3, 2.0], [0.42, 2.0]],
  qs: [[0, 1], [0.2, 1.35], [0.3, 2], [0.42, 2]]
};
function itp(tab, h) { // monotone-ish Hermite through table points
  const n = tab.length; if (h <= tab[0][0]) return tab[0][1]; if (h >= tab[n - 1][0]) return tab[n - 1][1];
  let i = 0; while (h > tab[i + 1][0]) i++;
  const h0 = tab[i][0], h1 = tab[i + 1][0], v0 = tab[i][1], v1 = tab[i + 1][1], d = h1 - h0, s = (h - h0) / d;
  const sl = (a, b) => (tab[b][1] - tab[a][1]) / (tab[b][0] - tab[a][0]);
  let m0 = i > 0 ? sl(i - 1, i + 1) : sl(i, i + 1), m1 = i + 2 < n ? sl(i, i + 2) : sl(i, i + 1);
  const sg = sl(i, i + 1); if (m0 * sg <= 0) m0 = 0; if (m1 * sg <= 0) m1 = 0;
  const s2 = s * s, s3 = s2 * s;
  return (2 * s3 - 3 * s2 + 1) * v0 + (s3 - 2 * s2 + s) * d * m0 + (-2 * s3 + 3 * s2) * v1 + (s3 - s2) * d * m1;
}
const BX = 2.36, BH = 0.10, BAX = 0.14, BAH = 0.075, BAZ = 0.07;
const bulbF = h => { const q = (h - BH) / BAH; return Math.abs(q) < 1 ? BX + BAX * Math.sqrt(1 - q * q) : -9; };
const xf = h => Math.max(itp(T.xfm, Math.min(h, DH)), bulbF(h));
const xa = h => itp(T.xa, Math.min(h, DH));
function W(x, h) {
  const hh = Math.min(h, DH), f = xf(hh), a = xa(hh); if (x >= f || x <= a) return 0;
  const xm = itp(T.xfm, hh); let wm = 0;
  if (x < xm) { const t = Math.min(1, (xm - x) / itp(T.lb, hh)); wm = 1 - Math.pow(1 - t, itp(T.pb, hh)); }
  const ts = Math.min(1, (x - a) / itp(T.ls, hh)); const fs = Math.pow(Math.max(0, 1 - Math.pow(1 - ts, itp(T.ps, hh))), 1 / itp(T.qs, hh));
  const r = 0.06, bil = hh < r ? (B2 - r + Math.sqrt(r * r - (r - hh) * (r - hh))) / B2 : 1;
  let w = B2 * wm * fs * bil;
  const q = (hh - BH) / BAH; if (Math.abs(q) < 1) { const px = x > BX ? (x - BX) / BAX : 0, v = 1 - q * q - px * px; if (v > 0) w = Math.max(w, BAZ * Math.sqrt(v)); }
  return w;
}
const sheer = x => (x > 1.0 ? 0.03 * Math.pow((x - 1) / 1.5, 2) : 0) + (x < -1.6 ? 0.01 * Math.pow((-1.6 - x) / 0.9, 2) : 0);
const bwH = x => 0.004 + 0.022 * sst(1.8, 1.92, x) + 0.018 * sst(-2.02, -2.12, x);
function sst(a, b, x) { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); }
const WD = x => W(x, DH);
function dY(x, z) { const wd = WD(x) || 1e-4, q = Math.min(1, Math.abs(z) / wd); return sheer(x) + CAM * (1 - q * q); }
/* hull side point (ship space) at length x and height above keel hk, side s = +-1 ; returns [x,y,z] and outward normal */
function hullPt(x, hk, s) { const z = W(x, hk), y = hk * (1 + sheer(x) / DH) - DH, e = 0.004;
  const dx = (W(x + e, hk) - W(x - e, hk)) / (2 * e), dh = (W(x, hk + e) - W(x, hk - e)) / (2 * e);
  const n = [-dx, -dh, 1]; const L = Math.hypot(...n); return { p: [x, y, s * z], n: [n[0] / L, n[1] / L, s * n[2] / L] }; }

/* simple seeded rng (does not disturb ctx.rnd) */
function RNG(s) { let a = (s * 2654435761) >>> 0 || 1; return () => { a ^= a << 13; a >>>= 0; a ^= a >> 17; a ^= a << 5; a >>>= 0; return a / 4294967296; }; }

/* ------------------------------------------------------------------ shared build (once per ctx) */
function shared(ctx) {
  if (ctx._tk) return ctx._tk;
  const { THREE, M, CV } = ctx; const C = {}; ctx._tk = C;
  const R = RNG(11);
  /* ---------- textures ---------- */
  const hullTex = CV(2048, 1024, (g, w, h) => {
    const px = x => (x + 2.5) / 5 * w, py = hy => (1 - hy / 0.5) * h;
    g.fillStyle = "#15171a"; g.fillRect(0, 0, w, h);
    const yR = py(0.316); g.fillStyle = "#7a2119"; g.fillRect(0, yR, w, h - yR);
    // mottling
    for (let i = 0; i < 2600; i++) { const x = R() * w, y = R() * h, r = 4 + R() * 40; const red = y > yR; g.fillStyle = red ? `rgba(${R() < 0.5 ? "40,8,6" : "150,60,40"},${0.05 + R() * 0.07})` : `rgba(${R() < 0.6 ? "70,74,80" : "0,0,0"},${0.04 + R() * 0.06})`; g.fillRect(x, y, r * (1 + R() * 3), r * 0.5); }
    // plate seams
    g.lineWidth = 1.2; for (let x = -2.5; x < 2.5; x += 0.115) { g.strokeStyle = "rgba(0,0,0,.35)"; g.beginPath(); g.moveTo(px(x), 0); g.lineTo(px(x), h); g.stroke(); g.strokeStyle = "rgba(255,255,255,.05)"; g.beginPath(); g.moveTo(px(x) + 1.5, 0); g.lineTo(px(x) + 1.5, h); g.stroke(); }
    [0.07, 0.15, 0.22, 0.27, 0.36, 0.405].forEach(hy => { g.strokeStyle = "rgba(0,0,0,.4)"; g.beginPath(); g.moveTo(0, py(hy)); g.lineTo(w, py(hy)); g.stroke(); g.strokeStyle = "rgba(255,255,255,.04)"; g.beginPath(); g.moveTo(0, py(hy) + 1.5); g.lineTo(w, py(hy) + 1.5); g.stroke(); });
    // boot line (white) + a faint lighter sheer strake near the deck
    g.fillStyle = "#d9d6cc"; g.fillRect(0, py(0.322), w, py(0.316) - py(0.322));
    const gr = g.createLinearGradient(0, py(0.47), 0, py(0.38)); gr.addColorStop(0, "rgba(120,126,132,.22)"); gr.addColorStop(1, "rgba(120,126,132,0)"); g.fillStyle = gr; g.fillRect(0, py(0.47), w, py(0.38) - py(0.47));
    // rust streaks from scuppers along the deck edge
    for (let i = 0; i < 140; i++) { const x = px(-2.4 + R() * 4.8), y0 = py(0.43 + R() * 0.03), L = (0.02 + R() * 0.09) / 0.5 * h, a = 0.06 + R() * 0.14; const s = g.createLinearGradient(0, y0, 0, y0 + L); s.addColorStop(0, `rgba(130,62,30,${a})`); s.addColorStop(1, "rgba(130,62,30,0)"); g.fillStyle = s; g.fillRect(x, y0, 1.5 + R() * 3.5, L); }
    // hawse pipe openings + heavy rust under them
    { const x = px(2.235), y = py(0.372); const s = g.createLinearGradient(0, y, 0, y + 0.16 / 0.5 * h); s.addColorStop(0, "rgba(140,64,28,.55)"); s.addColorStop(1, "rgba(140,64,28,0)"); g.fillStyle = s; g.fillRect(x - 10, y, 20, 0.16 / 0.5 * h);
      const r = g.createRadialGradient(x, y, 0, x, y, 30); r.addColorStop(0, "#000"); r.addColorStop(0.55, "#050505"); r.addColorStop(0.75, "rgba(60,30,16,.8)"); r.addColorStop(1, "rgba(0,0,0,0)"); g.fillStyle = r; g.save(); g.translate(x, y); g.scale(0.55, 1.25); g.beginPath(); g.arc(0, 0, 30, 0, 7); g.fill(); g.restore(); }
    // draft-mark ticks (no numbers) at bow, midship and stern
    g.fillStyle = "rgba(225,225,215,.85)"; [2.36, 0.0, -2.42].forEach(x => { for (let hy = 0.04; hy < 0.4; hy += 0.02) g.fillRect(px(x), py(hy) - 3, hy % 0.1 < 0.019 ? 9 : 5, 6); });
    // fender-rub marks midships
    for (let i = 0; i < 18; i++) { const x = px(-1.2 + R() * 2.4), y = py(0.33 + R() * 0.08); g.fillStyle = `rgba(150,150,150,${0.05 + R() * 0.06})`; g.fillRect(x, y, 6 + R() * 30, 3 + R() * 8); }
  }, true);
  hullTex.wrapS = THREE.ClampToEdgeWrapping;
  C.hull = ctx.std({ map: hullTex, roughness: 0.55, metalness: 0.25, side: THREE.DoubleSide });

  /* deck (u = x, v = z) */
  const DW = 1024, DHt = 512, dpx = x => (x + 2.5) / 5 * DW, dpz = z => (1 - (z + 0.42) / 0.84) * DHt;
  const deckCanvas = document.createElement("canvas"); deckCanvas.width = DW; deckCanvas.height = DHt;
  { const g = deckCanvas.getContext("2d");
    g.fillStyle = "#6a2b1f"; g.fillRect(0, 0, DW, DHt);
    for (let i = 0; i < 3000; i++) { const x = R() * DW, y = R() * DHt; g.fillStyle = `rgba(${R() < 0.5 ? "30,10,6" : "150,70,45"},${0.04 + R() * 0.08})`; g.fillRect(x, y, 2 + R() * 22, 1 + R() * 6); }
    // grey-green forecastle and aft decks
    g.fillStyle = "#3f4a43"; g.fillRect(dpx(1.83), 0, DW, DHt); g.fillRect(0, 0, dpx(-1.6), DHt);
    for (let i = 0; i < 500; i++) { const x = R() < 0.5 ? dpx(1.83) + R() * (DW - dpx(1.83)) : R() * dpx(-1.6), y = R() * DHt; g.fillStyle = `rgba(${R() < 0.5 ? "10,14,12" : "110,120,110"},${0.05 + R() * 0.07})`; g.fillRect(x, y, 2 + R() * 12, 1 + R() * 5); }
    // walkway bands (lighter) + tank boundary weld lines
    g.fillStyle = "rgba(170,90,60,.35)"; [-0.21, 0.21, -0.335, 0.335].forEach(z => g.fillRect(dpx(-1.55), dpz(z) - 6, dpx(1.8) - dpx(-1.55), 12));
    g.fillStyle = "rgba(0,0,0,.25)"; [1.77, 1.13, 0.5, -0.14, -0.78, -1.42].forEach(x => g.fillRect(dpx(x), 0, 2, DHt)); [-0.16, 0.16].forEach(z => g.fillRect(dpx(-1.55), dpz(z), dpx(1.8) - dpx(-1.55), 2));
    // yellow safety lines around the manifold area
    g.fillStyle = "rgba(220,180,40,.8)"; [-1, 1].forEach(s => { const z0 = dpz(s * 0.28), z1 = dpz(s * 0.395); g.fillRect(dpx(-0.22), Math.min(z0, z1), 3, Math.abs(z1 - z0)); g.fillRect(dpx(0.16), Math.min(z0, z1), 3, Math.abs(z1 - z0)); g.fillRect(dpx(-0.22), z0, dpx(0.16) - dpx(-0.22), 3); });
    // white crosswalk stripes at the crossovers
    g.fillStyle = "rgba(230,230,220,.45)"; [1.2, 0.55, -0.85].forEach(x => { for (let z = -0.36; z < 0.36; z += 0.03) g.fillRect(dpx(x) - 3, dpz(z), 6, 4); });
    // rust patches
    for (let i = 0; i < 90; i++) { const x = R() * DW, y = R() * DHt, r = 3 + R() * 14; const rg = g.createRadialGradient(x, y, 0, x, y, r); rg.addColorStop(0, "rgba(120,55,25,.45)"); rg.addColorStop(1, "rgba(120,55,25,0)"); g.fillStyle = rg; g.fillRect(x - r, y - r, 2 * r, 2 * r); }
  }
  const deckTex = new THREE.CanvasTexture(deckCanvas); deckTex.colorSpace = THREE.SRGBColorSpace; deckTex.anisotropy = ctx.MAXA; ctx.KEEP.push(deckTex);

  /* ---------- lamp plan (shared positions) ---------- */
  const LAMP = [], POOL = [];
  const COL = { warm: [5, 3.4, 1.8], sodium: [5, 2.9, 1.0], white: [5, 5, 5], red: [6, 0.3, 0.2], green: [0.35, 5, 1.3], cool: [3.4, 4.2, 5] };
  const HCOL = { warm: [1, 0.7, 0.4], sodium: [1, 0.6, 0.25], white: [0.9, 0.93, 1], red: [1, 0.12, 0.08], green: [0.15, 1, 0.4], cool: [0.6, 0.75, 1] };
  const lamp = (x, y, z, c, s, hs, pool) => { LAMP.push({ p: [x, y, z], c, s: s || 0.006, hs: hs === undefined ? 0.08 : hs }); if (pool) POOL.push({ x, z, r: pool[0], i: pool[1] }); };
  C.LAMP = LAMP; C.COL = COL; C.HCOL = HCOL;

  /* ---------- geometry assembly ---------- */
  const ROOT = new THREE.Group();
  const BOX = new THREE.BoxGeometry(1, 1, 1), CY = {}, SPH = new THREE.SphereGeometry(1, 10, 8);
  const cylG = seg => CY[seg] || (CY[seg] = new THREE.CylinderGeometry(1, 1, 1, Math.max(6, Math.round(seg * 0.8))));
  const put = (geo, mat, x, y, z, rx, ry, rz, sx, sy, sz, par) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.rotation.set(rx || 0, ry || 0, rz || 0); m.scale.set(sx || 1, sy || 1, sz || 1); (par || ROOT).add(m); return m; };
  const box = (w, h, d, mat, x, y, z, rx, ry, rz, par) => put(BOX, mat, x, y, z, rx, ry, rz, w, h, d, par);
  const cyl = (r, h, mat, x, y, z, rx, ry, rz, par, seg) => put(cylG(seg || 12), mat, x, y, z, rx, ry, rz, r, h, r, par);
  const sph = (r, mat, x, y, z, par, sy) => put(SPH, mat, x, y, z, 0, 0, 0, r, sy || r, r, par);
  const grp = (x, y, z, rx, ry, rz, par) => { const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.set(rx || 0, ry || 0, rz || 0); (par || ROOT).add(g); return g; };

  /* materials */
  const WHITE = M.white, DARK = M.dark, GREY = M.grey, ORANGE = M.orange, YEL = M.yellow, GRATE = M.deck, RED = M.hullR;
  const MACH = ctx.phys({ color: 0xb8361d, metalness: 0.25, roughness: 0.5, clearcoat: 0.3 });
  const PIPE = ctx.phys({ color: 0xb4b9bd, metalness: 0.45, roughness: 0.42 });
  const DGRN = ctx.phys({ color: 0x4d5a52, metalness: 0.3, roughness: 0.65 });
  const BAND = ctx.phys({ color: 0x1d4f7a, metalness: 0.2, roughness: 0.45, clearcoat: 0.4 });
  const BRZ = ctx.phys({ color: 0xa0763a, metalness: 0.9, roughness: 0.35 });
  C.winBase = ctx.std({ color: 0xffffff }); // placeholder, replaced per seed
  const WIN = C.winBase;
  /* member lists */
  const LY = [], LW = [], LP = [], LD = [];   // yellow rails, white rails, pipes, dark wires
  const rail = (L, pts, h, sp, r) => { // posts + 2 rails along a polyline of [x,y,z] (y = foot)
    let acc = sp; for (let i = 0; i < pts.length; i++) { const p = pts[i]; if (i > 0) { const q = pts[i - 1]; acc += Math.hypot(p[0] - q[0], p[2] - q[2]); [h * 0.5, h].forEach(o => L.push([[q[0], q[1] + o, q[2]], [p[0], p[1] + o, p[2]], r || 0.0011])); } if (acc >= sp || i === pts.length - 1) { L.push([[p[0], p[1], p[2]], [p[0], p[1] + h, p[2]], (r || 0.0011) * 1.1]); acc = 0; } } };
  const line = (x0, x1, n, fz, fy) => { const o = []; for (let i = 0; i <= n; i++) { const x = x0 + (x1 - x0) * i / n; o.push([x, fy(x), fz(x)]); } return o; };

  /* ===== deck-edge railings (yellow) ===== */
  [-1, 1].forEach(s => rail(LY, line(-2.03, 1.86, 110, x => s * (WD(x) - 0.006), x => sheer(x)), 0.018, 0.034));

  /* ===== catwalk (centre line, bow -> accommodation) ===== */
  const CWY = 0.05, cwY = x => dY(x, 0) + CWY;
  { const x0 = -1.585, x1 = 1.83, n = 24; for (let i = 0; i < n; i++) { const a = x0 + (x1 - x0) * i / n, b = x0 + (x1 - x0) * (i + 1) / n, xm = (a + b) / 2, L = b - a; const m = box(L + 0.002, 0.003, 0.03, GRATE, xm, cwY(xm), 0); m.rotation.z = Math.atan2(cwY(b) - cwY(a), L); m.userData.uvs = [L / 0.06, 0.5]; }
    for (let x = x0 + 0.04; x < x1; x += 0.1) [-1, 1].forEach(s => { LP.push([[x, dY(x, 0) - 0.002, s * 0.012], [x, cwY(x), s * 0.012], 0.0016]); }), LP.push([[x, cwY(x) - 0.02, -0.012], [x, cwY(x) - 0.02, 0.012], 0.0012]);
    [-1, 1].forEach(s => rail(LY, line(x0, x1, 90, () => s * 0.0155, x => cwY(x) + 0.0015), 0.017, 0.04, 0.001)); }

  /* ===== cargo + service pipelines ===== */
  const PL = [[-0.078, 0.014, 0.0075], [-0.052, 0.014, 0.0075], [0.052, 0.014, 0.0075], [0.078, 0.014, 0.0075], [-0.03, 0.009, 0.004], [0.108, 0.024, 0.011], [-0.118, 0.02, 0.0085], [0.03, 0.006, 0.0018], [0.035, 0.006, 0.0018], [0.04, 0.006, 0.0018]];
  PL.forEach(([z, oy, r]) => { const pts = line(-1.56, 1.78, 12, () => z, x => dY(x, z) + oy); for (let i = 1; i < pts.length; i++) LP.push([pts[i - 1], pts[i], r]); });
  [-1, 1].forEach(s => { const pts = line(-1.56, 1.8, 12, () => s * 0.3, x => dY(x, s * 0.3) + 0.006); for (let i = 1; i < pts.length; i++) LP.push([pts[i - 1], pts[i], 0.0035]); });
  for (let x = -1.5; x < 1.75; x += 0.13) { box(0.008, 0.012, 0.19, GREY, x, dY(x, 0) + 0.003, 0); box(0.008, 0.022, 0.03, GREY, x, dY(x, 0.108) + 0.008, 0.108); box(0.008, 0.018, 0.022, GREY, x, dY(x, -0.118) + 0.006, -0.118); }
  /* tanks: hatches, PV valves, tank-cleaning plates, drop lines with valves, foam monitors */
  const TANKS = [1.45, 0.82, 0.19, -0.46, -1.1];
  TANKS.forEach((xt, ti) => {
    [-0.25, 0, 0.25].forEach((zt, k) => {
      const x = xt + (k - 1) * 0.06, z = zt === 0 ? 0.16 * (ti % 2 ? 1 : -1) : zt, y = dY(x, z);
      cyl(0.016, 0.02, DGRN, x, y + 0.006, z); cyl(0.0185, 0.004, DARK, x, y + 0.017, z);
      for (let j = 0; j < 4; j++) cyl(0.0035, 0.0025, DARK, x + 0.02 + j * 0.01, dY(x, z) + 0.001, z + (j % 2 ? 0.02 : -0.02), 0, 0, 0, null, 8);
      const xv = x - 0.035; cyl(0.0035, 0.04, PIPE, xv, y + 0.018, z + 0.025, 0, 0, 0, null, 8); cyl(0.008, 0.008, DARK, xv, y + 0.04, z + 0.025, 0, 0, 0, null, 10); cyl(0.004, 0.006, GREY, xv, y + 0.047, z + 0.025, 0, 0, 0, null, 8);
    });
    [-0.078, -0.052, 0.052, 0.078].forEach((z, j) => { const x = xt + 0.02 + j * 0.022; cyl(0.0095, 0.012, DARK, x, dY(x, z) + 0.014, z, Math.PI / 2, 0, 0, null, 10); cyl(0.0035, 0.008, GREY, x, dY(x, z) + 0.025, z, 0, 0, 0, null, 8); });
    // foam monitor on a platform beside the catwalk
    const xm = xt - 0.1, ym = cwY(xm); box(0.04, 0.003, 0.03, GRATE, xm, ym, 0.031); cyl(0.0045, 0.022, MACH, xm, ym + 0.011, 0.034, 0, 0, 0, null, 10); cyl(0.003, 0.028, MACH, xm + 0.008, ym + 0.026, 0.034, 0, 0, -1.0, null, 8);
    rail(LY, [[xm - 0.02, ym, 0.046], [xm + 0.02, ym, 0.046]], 0.017, 0.02, 0.001);
    LP.push([[xm, dY(xm, 0.034), 0.034], [xm, ym, 0.034], 0.0018]);
  });
  // PV vent riser (mast riser) forward
  cyl(0.009, 0.16, PIPE, 1.7, dY(1.7, -0.09) + 0.08, -0.09, 0, 0, 0, null, 12); cyl(0.014, 0.02, DARK, 1.7, dY(1.7, -0.09) + 0.165, -0.09, 0, 0, 0, null, 12);

  /* ===== crossovers (raised transverse walkways with yellow railings) ===== */
  [1.2, 0.55, -0.85].forEach(x => { const y = cwY(x); box(0.026, 0.003, 0.66, GRATE, x, y, 0).userData.uvs = [0.4, 10];
    [-1, 1].forEach(s => { rail(LY, [[x - 0.013, y, s * 0.02], [x - 0.013, y, s * 0.33]], 0.017, 0.035, 0.001); rail(LY, [[x + 0.013, y, s * 0.02], [x + 0.013, y, s * 0.33]], 0.017, 0.035, 0.001);
      for (let z = 0.06; z < 0.34; z += 0.09) LP.push([[x, dY(x, s * z), s * z], [x, y, s * z], 0.0016]);
      // stair down to the deck at the outer end
      const z0 = s * 0.33, z1 = s * 0.37; LY.push([[x - 0.011, y, z0], [x - 0.011, dY(x, z1), z1], 0.0014]); LY.push([[x + 0.011, y, z0], [x + 0.011, dY(x, z1), z1], 0.0014]);
      for (let t = 0.15; t < 1; t += 0.25) box(0.022, 0.0015, 0.006, GRATE, x, y + (dY(x, z1) - y) * t, z0 + (z1 - z0) * t);
    }); });

  /* ===== manifold (midships, both sides) ===== */
  const MX = [-0.16, -0.095, -0.03, 0.035];
  [-1, 1].forEach(s => {
    MX.forEach((x, i) => { const zMain = [0.078, 0.052, -0.052, -0.078][i] * s, yM = dY(x, zMain) + 0.014, yE = dY(x, 0.35) + 0.036;
      LP.push([[x, yM, zMain], [x, yM + 0.02, zMain], 0.0075]); LP.push([[x, yM + 0.02, zMain], [x, yE, s * 0.25], 0.0075]); LP.push([[x, yE, s * 0.25], [x, yE, s * 0.355], 0.0075]);
      cyl(0.012, 0.016, DARK, x, yE, s * 0.29, Math.PI / 2, 0, 0, null, 12); cyl(0.004, 0.012, GREY, x, yE + 0.016, s * 0.29, 0, 0, 0, null, 8); cyl(0.0085, 0.002, MACH, x, yE + 0.024, s * 0.29, 0, 0, 0, null, 12);
      cyl(0.0125, 0.004, MACH, x, yE, s * 0.357, Math.PI / 2, 0, 0, null, 14); // presentation flange
      LP.push([[x, dY(x, s * 0.33), s * 0.33], [x, yE, s * 0.33], 0.0022]); });
    const x = 0.095, yE = dY(x, 0.35) + 0.04; LP.push([[x, dY(x, 0.108) + 0.024, s * 0.108], [x, yE, s * 0.2], 0.009]); LP.push([[x, yE, s * 0.2], [x, yE, s * 0.355], 0.009]); cyl(0.014, 0.004, MACH, x, yE, s * 0.358, Math.PI / 2, 0, 0, null, 14);
    // drip tray + manifold platform
    box(0.32, 0.012, 0.06, DGRN, -0.06, dY(-0.06, s * 0.36) + 0.006, s * 0.365);
    const yp = dY(0, 0.3) + 0.012; box(0.34, 0.003, 0.03, GRATE, -0.06, yp, s * 0.315);
    rail(LY, [[-0.23, yp, s * 0.3], [0.11, yp, s * 0.3]], 0.017, 0.035, 0.001);
  });

  /* ===== hose-handling cranes (2) + provision cranes ===== */
  function crane(x, z, yaw, ped, boom, elev, sc) {
    const y0 = dY(x, z), G = grp(x, y0, z, 0, yaw); sc = sc || 1;
    cyl(0.016 * sc, ped, WHITE, 0, ped / 2, 0, 0, 0, 0, G, 16); cyl(0.022 * sc, 0.004, WHITE, 0, ped, 0, 0, 0, 0, G, 16);
    const H = grp(0, ped + 0.002, 0, 0, 0, 0, G);
    box(0.04 * sc, 0.028 * sc, 0.032 * sc, WHITE, -0.004, 0.016 * sc, 0, 0, 0, 0, H); box(0.014 * sc, 0.016 * sc, 0.014 * sc, DARK, 0.016 * sc, 0.022 * sc, 0.012 * sc, 0, 0, 0, H);
    box(0.016 * sc, 0.016 * sc, 0.03 * sc, WHITE, -0.026 * sc, 0.012 * sc, 0, 0, 0, 0, H);
    const J = grp(0.012 * sc, 0.02 * sc, 0, 0, 0, elev, H);
    box(boom, 0.012 * sc, 0.012 * sc, WHITE, boom / 2, 0, 0, 0, 0, 0, J); box(0.02, 0.016 * sc, 0.016 * sc, WHITE, boom - 0.005, 0, 0, 0, 0, 0, J);
    const tip = new THREE.Vector3(boom, 0, 0); J.updateMatrixWorld(true); ROOT.updateMatrixWorld(true); J.localToWorld(tip);
    LD.push([[tip.x, tip.y, tip.z], [tip.x, tip.y - 0.07, tip.z], 0.0007]); box(0.008, 0.012, 0.008, MACH, tip.x, tip.y - 0.075, tip.z);
    const hd = new THREE.Vector3(0.0, 0.034 * sc, 0); H.localToWorld(hd); return { head: [hd.x, hd.y, hd.z] };
  }
  const c1 = crane(0.24, 0.17, -0.9, 0.11, 0.3, 0.42), c2 = crane(-0.34, -0.17, 2.3, 0.11, 0.3, 0.42);
  const c3 = crane(-1.53, 0.33, -2.1, 0.05, 0.15, 0.6, 0.7), c4 = crane(-1.53, -0.33, 2.1, 0.05, 0.15, 0.6, 0.7);
  [c1, c2].forEach(c => lamp(c.head[0], c.head[1] + 0.004, c.head[2], "warm", 0.005, 0.07, [0.22, 0.8]));

  /* ===== forecastle: breakwater, windlasses, winches, bollards, fairleads, foremast ===== */
  { // breakwater (V)
    [-1, 1].forEach(s => { const ax = 1.86, az = 0, bx = 1.79, bz = s * 0.33, L = Math.hypot(bx - ax, bz - az), mx = (ax + bx) / 2, mz = (az + bz) / 2, yy = dY(mx, mz); box(L, 0.034, 0.004, DGRN, mx, yy + 0.017, mz, 0, -Math.atan2(bz - az, bx - ax), 0);
      for (let t = 0.1; t < 1; t += 0.2) { const x = ax + (bx - ax) * t, z = az + (bz - az) * t; box(0.02, 0.026, 0.003, DGRN, x - 0.01, dY(x, z) + 0.013, z, 0, -Math.atan2(bz - az, bx - ax), 0); } }); }
  function winch(x, z, s, sc) {
    sc = sc || 1; const y = dY(x, z);
    box(0.05 * sc, 0.008, 0.07 * sc, DARK, x, y + 0.004, z);
    cyl(0.012 * sc, 0.036 * sc, DARK, x, y + 0.021 * sc, z, Math.PI / 2, 0, 0, null, 14);
    [-1, 1].forEach(k => cyl(0.019 * sc, 0.003, MACH, x, y + 0.021 * sc, z + k * 0.019 * sc, Math.PI / 2, 0, 0, null, 16));
    cyl(0.016 * sc, 0.01, MACH, x, y + 0.021 * sc, z - s * 0.028 * sc, Math.PI / 2, 0, 0, null, 14); // brake drum
    box(0.03 * sc, 0.03 * sc, 0.02 * sc, MACH, x, y + 0.017 * sc, z + s * 0.035 * sc); // gearbox / motor
    cyl(0.008 * sc, 0.014 * sc, GREY, x, y + 0.021 * sc, z + s * 0.052 * sc, Math.PI / 2, 0, 0, null, 12); // warping head
  }
  function bollard(x, z, rot) { const y = dY(x, z); box(0.036, 0.003, 0.016, DARK, x, y + 0.0015, z, 0, rot || 0, 0); [-1, 1].forEach(k => { const dx = Math.cos(rot || 0) * k * 0.011, dz = -Math.sin(rot || 0) * k * 0.011; cyl(0.0055, 0.016, DARK, x + dx, y + 0.008, z + dz, 0, 0, 0, null, 12); cyl(0.0068, 0.002, DARK, x + dx, y + 0.016, z + dz, 0, 0, 0, null, 12); }); }
  const TOR = new THREE.TorusGeometry(1, 0.32, 8, 18);
  function chock(x, z, yaw) { const y = sheer(x) + bwH(x) * 0.6; put(TOR, DARK, x, y, z, 0, yaw, 0, 0.012, 0.009, 0.012); }
  [-1, 1].forEach(s => {
    // windlass with gypsy + chain to the hawse
    const x = 2.18, z = s * 0.11, y = dY(x, z);
    box(0.06, 0.01, 0.08, DARK, x, y + 0.005, z); cyl(0.017, 0.012, DARK, x, y + 0.024, z, Math.PI / 2, 0, 0, null, 10);
    [-1, 1].forEach(k => cyl(0.02, 0.003, MACH, x, y + 0.024, z + k * 0.008, Math.PI / 2, 0, 0, null, 16));
    cyl(0.013, 0.03, MACH, x, y + 0.024, z - s * 0.03, Math.PI / 2, 0, 0, null, 14); box(0.03, 0.03, 0.026, MACH, x - 0.005, y + 0.02, z + s * 0.035);
    const hx = 2.265, hz = s * (WD(2.265) - 0.045), hy = dY(hx, hz);
    LD.push([[x + 0.012, y + 0.036, z], [hx - 0.03, hy + 0.008, (z + hz) / 2], 0.0032]); LD.push([[hx - 0.03, hy + 0.008, (z + hz) / 2], [hx, hy + 0.004, hz], 0.0032]);
    box(0.03, 0.012, 0.018, MACH, hx - 0.025, hy + 0.006, (z + hz) / 2 + s * 0.006); cyl(0.013, 0.008, DARK, hx, hy + 0.002, hz, 0, 0, 0, null, 14); // stopper + spurling
    cyl(0.01, 0.01, DARK, x - 0.03, y + 0.004, z, 0, 0, 0, null, 10); // chain pipe to locker
    winch(1.98, s * 0.2, s, 0.95); winch(2.32, s * 0.06, s, 0.8);
    [2.38, 2.12, 1.93].forEach(xb => bollard(xb, s * (WD(xb) - 0.03), 0.1 * s));
    [2.3, 2.02].forEach(xc => chock(xc, s * (WD(xc) - 0.002), Math.PI / 2));
    // aft mooring deck
    winch(-2.26, s * 0.22, s, 0.95); winch(-2.4, s * 0.12, s, 0.85);
    [-2.18, -2.34].forEach(xb => bollard(xb, s * (WD(xb) - 0.032), 0));
    [-2.27, -2.43].forEach(xc => chock(xc, s * (WD(xc) - 0.002), Math.PI / 2));
  });
  chock(2.462, 0, 0); chock(-2.497, 0, 0);
  // small forecastle stores + foremast
  box(0.06, 0.03, 0.07, DGRN, 1.94, dY(1.94, 0) + 0.015, 0); box(0.064, 0.004, 0.074, DARK, 1.94, dY(1.94, 0) + 0.032, 0);
  { const x = 2.08, y0 = dY(x, 0); LW.push([[x, y0, 0], [x, y0 + 0.21, 0], 0.0042]); LW.push([[x, y0 + 0.14, -0.035], [x, y0 + 0.14, 0.035], 0.002]);
    box(0.03, 0.003, 0.03, GRATE, x, y0 + 0.12, 0); rail(LY, [[x - 0.015, y0 + 0.12, -0.015], [x + 0.015, y0 + 0.12, -0.015], [x + 0.015, y0 + 0.12, 0.015], [x - 0.015, y0 + 0.12, 0.015], [x - 0.015, y0 + 0.12, -0.015]], 0.012, 0.03, 0.0008);
    for (let yy = y0 + 0.01; yy < y0 + 0.12; yy += 0.012) LY.push([[x - 0.006, yy, 0.0045], [x - 0.006, yy, -0.0045], 0.0006]);
    [-1, 1].forEach(s => { box(0.008, 0.006, 0.008, DARK, x + 0.01, y0 + 0.118, s * 0.012); lamp(x + 0.014, y0 + 0.114, s * 0.012, "sodium", 0.0045, 0.08, [0.3, 1]); });
    lamp(x, y0 + 0.215, 0, "white", 0.005, 0.13); C.foreLamp = [x + 0.014, y0 + 0.114, 0]; }

  /* ===== anchors in the hawse pipes ===== */
  [-1, 1].forEach(s => { const hp = hullPt(2.235, 0.372, s), n = new THREE.Vector3(...hp.n), up = new THREE.Vector3(0, 1, 0);
    const xA = new THREE.Vector3().crossVectors(up, n).normalize(), yA = new THREE.Vector3().crossVectors(n, xA).normalize();
    const G = new THREE.Group(); G.matrixAutoUpdate = false; G.matrix.makeBasis(xA, yA, n).setPosition(hp.p[0], hp.p[1], hp.p[2]); ROOT.add(G);
    put(TOR, DARK, 0, 0, 0.003, 0, 0, 0, 0.018, 0.024, 0.02, G); // hawse lip
    box(0.0075, 0.045, 0.006, DARK, 0, -0.016, 0.008, 0, 0, 0, G); box(0.034, 0.008, 0.012, DARK, 0, -0.04, 0.009, 0, 0, 0, G);
    [-1, 1].forEach(k => box(0.011, 0.032, 0.005, DARK, k * 0.013, -0.028, 0.012, 0.2, 0, k * 0.32, G)); box(0.01, 0.006, 0.01, DARK, 0, 0.005, 0.007, 0, 0, 0, G); });

  [-1, 1].forEach(s => { const x = -1.32, hp = hullPt(x, DH - 0.03, s); box(0.22, 0.012, 0.009, GREY, x, hp.p[1], hp.p[2] + s * 0.006); LY.push([[x - 0.11, hp.p[1] + 0.007, hp.p[2] + s * 0.011], [x + 0.11, hp.p[1] + 0.007, hp.p[2] + s * 0.011], 0.0012]);
    box(0.02, 0.02, 0.012, GREY, x - 0.11, hp.p[1] + 0.012, hp.p[2] + s * 0.004); lamp(x + 0.13, sheer(x) + 0.025, s * (WD(x) - 0.004), "warm", 0.0035, 0.06); });
  /* ===== propeller + rudder ===== */
  { const P = grp(-2.315, 0.11 - DH, 0, 0, 0, 0); cyl(0.022, 0.05, BRZ, 0, 0, 0, 0, 0, Math.PI / 2, P, 14); sph(0.022, BRZ, -0.025, 0, 0, P);
    for (let i = 0; i < 4; i++) { const B = grp(0, 0, 0, i * Math.PI / 2, 0, 0, P); box(0.012, 0.085, 0.035, BRZ, 0, 0.05, 0, 0, 0.5, 0, B); }
    const rg = new THREE.CylinderGeometry(1, 1, 1, 4); box(0.075, 0.22, 0.012, RED, -2.425, 0.145 - DH, 0); put(rg, RED, -2.425, 0.255 - DH, 0, 0, Math.PI / 4, 0, 0.012, 0.04, 0.012); }

  /* ===== accommodation block ===== */
  const TH = 0.044, B0 = 0.012, XF = -1.6, XB = -1.93, ZS = 0.285, WH = 0.052, YW = B0 + 6 * TH, YR = YW + WH;
  box(0.545, TH + 0.012, 0.6, WHITE, -1.8575, B0 + TH / 2 - 0.006, 0);           // tier 0 (A deck)
  box(XF - XB, 5 * TH, 2 * ZS, WHITE, (XF + XB) / 2, B0 + TH + 2.5 * TH, 0);       // tiers 1-5
  box(0.19, WH, 2 * ZS, WHITE, -1.695, YW + WH / 2, 0);                            // wheelhouse
  box(0.17, 5 * TH - 0.02, 0.3, WHITE, -2.015, B0 + TH + 2.5 * TH - 0.01, 0);     // engine casing
  box(0.557, 0.004, 0.61, WHITE, -1.857, B0 + TH, 0);
  for (let i = 2; i <= 6; i++) box(XF - XB + 0.01, 0.004, 2 * ZS + 0.024, WHITE, (XF + XB) / 2 + 0.005, B0 + i * TH, 0);
  box(0.205, 0.005, 2 * ZS + 0.01, WHITE, -1.6975, YR + 0.0025, 0);                   // compass deck
  box(0.012, 0.006, 2 * ZS, WHITE, XF + 0.004, YR - 0.002, 0);                        // visor over the bridge windows
  // bridge wings
  [-1, 1].forEach(s => { box(0.11, 0.005, 0.135, WHITE, -1.655, YW, s * (ZS + 0.0665)); box(0.11, 0.016, 0.003, WHITE, -1.655, YW + 0.008, s * 0.419); box(0.003, 0.016, 0.135, WHITE, -1.601, YW + 0.008, s * (ZS + 0.0665));
    box(0.016, 0.02, 0.012, WHITE, -1.63, YW + 0.026, s * 0.414); box(0.02, 0.014, 0.004, DARK, -1.634, YW + 0.02, s * 0.405);
    LW.push([[-1.7, YW - 0.003, s * 0.41], [-1.76, YW - 0.06, s * 0.29], 0.0022]); LW.push([[-1.62, YW - 0.003, s * 0.41], [-1.62, YW - 0.06, s * 0.29], 0.0022]);
    // side walkways railings on tiers 2-6
    for (let i = 2; i <= 6; i++) { if (i < 6) rail(LW, [[XB, B0 + i * TH + 0.002, s * (ZS + 0.011)], [XF + 0.004, B0 + i * TH + 0.002, s * (ZS + 0.011)]], 0.014, 0.03, 0.0008); }
    // external stairs at the back corners
    for (let i = 1; i < 6; i++) { const y0 = B0 + i * TH, z = s * (ZS + 0.006); LW.push([[XB - 0.004, y0, z - s * 0.0], [XB + 0.05, y0 + TH, z], 0.0012]); }
    // A-deck rail aft
    rail(LW, [[-2.13, B0 + TH + 0.002, s * 0.3], [XB, B0 + TH + 0.002, s * 0.3]], 0.014, 0.03, 0.0008);
  });
  rail(LW, [[-2.13, B0 + TH + 0.002, -0.3], [-2.13, B0 + TH + 0.002, 0.3]], 0.014, 0.03, 0.0008);
  rail(LW, [[XF + 0.004, YR + 0.005, -ZS], [-1.795, YR + 0.005, -ZS], [-1.795, YR + 0.005, ZS], [XF + 0.004, YR + 0.005, ZS], [XF + 0.004, YR + 0.005, -ZS]], 0.013, 0.03, 0.0008);
  // funnel (raked)
  { const sh = new THREE.Shape(), a = 0.075, b = 0.05, r = 0.03; sh.moveTo(-a + r, -b); sh.lineTo(a - r, -b); sh.quadraticCurveTo(a, -b, a, -b + r); sh.lineTo(a, b - r); sh.quadraticCurveTo(a, b, a - r, b); sh.lineTo(-a + r, b); sh.quadraticCurveTo(-a, b, -a, b - r); sh.lineTo(-a, -b + r); sh.quadraticCurveTo(-a, -b, -a + r, -b);
    const ex = d => { const g = new THREE.ExtrudeGeometry(sh, { depth: d, bevelEnabled: false, curveSegments: 6 }); g.rotateX(-Math.PI / 2); return g; };
    const F = grp(-2.03, B0 + 5 * TH, 0, 0, 0, 0.07);
    put(ex(0.135), WHITE, 0, 0, 0, 0, 0, 0, 1, 1, 1, F); put(ex(0.045), BAND, 0, 0.075, 0, 0, 0, 0, 1.012, 1, 1.016, F); put(ex(0.05), DARK, 0, 0.135, 0, 0, 0, 0, 1.004, 1, 1.006, F);
    [[-0.03, 0.012], [0.0, 0.01], [0.03, 0.008]].forEach(([dx, rr]) => cyl(rr, 0.03, DARK, dx, 0.195, 0, 0, 0, 0, F, 12));
    box(0.13, 0.004, 0.08, GREY, 0, 0.186, 0, 0, 0, 0, F);
    C.funTop = [-2.03 - 0.19 * Math.sin(0.07), B0 + 5 * TH + 0.2, 0]; }
  // radar mast + radars + domes + whips
  { const x = -1.69, y0 = YR + 0.005; LW.push([[x, y0, 0], [x, y0 + 0.155, 0], 0.0045]); LW.push([[x, y0 + 0.12, -0.06], [x, y0 + 0.12, 0.06], 0.0022]);
    [-1, 1].forEach(s => { LW.push([[x, y0 + 0.1, 0], [x, y0 + 0.12, s * 0.06], 0.0014]); LW.push([[x - 0.05, y0, s * 0.03], [x, y0 + 0.09, 0], 0.0018]); LD.push([[x, y0 + 0.12, s * 0.05], [x, y0 + 0.105, s * 0.05], 0.0007]); });
    box(0.05, 0.003, 0.05, GRATE, x + 0.02, y0 + 0.055, 0); box(0.014, 0.012, 0.014, DARK, x + 0.032, y0 + 0.064, 0);
    box(0.014, 0.022, 0.014, WHITE, -1.775, y0 + 0.011, -0.1); // S-band pedestal
    [[-1.77, 0.2], [-1.77, -0.2], [-1.63, 0.24]].forEach(([dx, dz], i) => { LW.push([[dx, y0, dz], [dx, y0 + 0.02, dz], 0.002]); sph(i === 2 ? 0.008 : 0.013, WHITE, dx, y0 + 0.03, dz); });
    [[-1.79, 0.28], [-1.79, -0.28], [-1.6, -0.27], [-1.75, 0.1]].forEach(([dx, dz]) => LD.push([[dx, y0, dz], [dx, y0 + 0.08, dz], 0.0007]));
    C.radar = [[x + 0.032, y0 + 0.072, 0, 0.075], [-1.775, y0 + 0.024, -0.1, 0.06]];
    lamp(x, y0 + 0.16, 0, "white", 0.005, 0.13); }
  // window panels (atlas)
  const panels = [];
  const panel = (w, h, x, y, z, ry, row, tilt) => panels.push({ w, h, x, y, z, ry, row, tilt: tilt || 0 });
  for (let i = 0; i < 6; i++) { const y = B0 + i * TH + TH / 2 + 0.001, h = TH - 0.006;
    if (i === 0) { panel(0.6, h, -1.5845, y, 0, Math.PI / 2, "acc"); [-1, 1].forEach(s => panel(0.54, h, -1.8575, y, s * 0.3005, s > 0 ? 0 : Math.PI, "acc")); continue; }
    panel(2 * ZS, h, XF + 0.0005, y, 0, Math.PI / 2, "acc");
    [-1, 1].forEach(s => { panel(XF - XB, h, (XF + XB) / 2, y, s * (ZS + 0.0005), s > 0 ? 0 : Math.PI, "acc"); panel(0.13, h, XB - 0.0005, y, s * 0.215, -Math.PI / 2, "back"); });
  }
  panel(2 * ZS, WH - 0.008, XF + 0.002, YW + WH / 2, 0, Math.PI / 2, "bridge", -0.18);
  [-1, 1].forEach(s => panel(0.19, WH - 0.008, -1.695, YW + WH / 2, s * (ZS + 0.0005), s > 0 ? 0 : Math.PI, "bridgeS"));
  C.panels = panels;
  // external lamps on the accommodation
  [-0.22, -0.08, 0.08, 0.22].forEach(z => { box(0.008, 0.008, 0.014, DARK, XF + 0.006, YW - 0.012, z); lamp(XF + 0.011, YW - 0.014, z, "warm", 0.0045, 0.07, Math.abs(z) > 0.1 ? [0.5, 0.75] : null); });
  for (let i = 1; i < 6; i++) [-1, 1].forEach(s => lamp(XF + 0.004, B0 + i * TH - 0.007, s * (ZS - 0.008), "warm", 0.0024, i % 2 ? 0 : 0.03));
  [-1, 1].forEach(s => { lamp(-1.63, YW + 0.026, s * 0.421, s > 0 ? "green" : "red", 0.0055, 0.14); lamp(-1.69, YW - 0.008, s * 0.41, "sodium", 0.004, 0.07); });
  lamp(-2.498, sheer(-2.498) + 0.03, 0, "white", 0.005, 0.12);
  [-1, 1].forEach(s => lamp(-2.3, dY(-2.3, s * 0.2) + 0.08, s * 0.2, "sodium", 0.004, 0.07, [0.22, 0.9]));
  [-1, 1].forEach(s => { LW.push([[-2.3, dY(-2.3, s * 0.2), s * 0.2], [-2.3, dY(-2.3, s * 0.2) + 0.078, s * 0.2], 0.0022]); });

  /* free-fall lifeboat on its ramp at the stern + rescue boat with davit */
  { const L = grp(-2.29, 0.135, 0, 0, 0, 0.48);
    const cap = new THREE.CapsuleGeometry(0.021, 0.085, 6, 14); cap.rotateZ(Math.PI / 2);
    put(cap, ORANGE, 0, 0, 0, 0, 0, 0, 1, 0.95, 1.12, L); put(cap, ORANGE, 0.012, 0.017, 0, 0, 0, 0, 0.62, 0.6, 0.85, L);
    box(0.06, 0.004, 0.038, DARK, 0.01, 0.006, 0, 0, 0, 0, L); box(0.012, 0.012, 0.006, ORANGE, 0.05, 0.03, 0, 0, 0, 0, L);
    [-1, 1].forEach(k => LP.push([[-2.38, 0.085, k * 0.03], [-2.18, 0.205, k * 0.03], 0.0025]));
    [-1, 1].forEach(k => { LP.push([[-2.36, dY(-2.36, 0.03), k * 0.03], [-2.36, 0.098, k * 0.03], 0.0028]); LP.push([[-2.2, dY(-2.2, 0.03), k * 0.03], [-2.2, 0.193, k * 0.03], 0.0028]); LP.push([[-2.36, 0.098, k * 0.03], [-2.2, dY(-2.2, 0.03) + 0.01, k * 0.03], 0.0018]); });
    LP.push([[-2.2, 0.193, -0.03], [-2.2, 0.193, 0.03], 0.0025]);
    const yR = B0 + TH + 0.002, Rb = grp(-2.05, yR + 0.016, 0.236, 0, 0, 0);
    const hb = new THREE.SphereGeometry(1, 14, 8, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2); put(hb, ORANGE, 0, 0.006, 0, 0, 0, 0, 0.05, 0.016, 0.019, Rb); box(0.08, 0.003, 0.03, DARK, 0, 0.006, 0, 0, 0, 0, Rb);
    LW.push([[-2.0, yR, 0.2], [-2.0, yR + 0.07, 0.2], 0.003]); LW.push([[-2.0, yR + 0.07, 0.2], [-2.05, yR + 0.075, 0.236], 0.0024]); LD.push([[-2.05, yR + 0.075, 0.236], [-2.05, yR + 0.025, 0.236], 0.0006]);
    crane(-2.05, -0.236, Math.PI * 0.3, 0.045, 0.1, 0.5, 0.6); }

  /* ===== deck lamp posts along the catwalk (sodium-warm) + manifold floods ===== */
  [1.62, 1.08, 0.55, 0.02, -0.5, -1.02, -1.42].forEach((x, i) => { const s = i % 2 ? 1 : -1, z = s * 0.017, y = cwY(x); LW.push([[x, y, z], [x, y + 0.075, z], 0.0018]); LW.push([[x, y + 0.075, z], [x, y + 0.075, z + s * 0.012], 0.0012]); box(0.01, 0.006, 0.01, DARK, x, y + 0.078, z + s * 0.014); lamp(x, y + 0.073, z + s * 0.014, "sodium", 0.0045, 0.085, [0.3, 1]); });
  [-1, 1].forEach(s => { [-0.18, 0.1].forEach(x => { const y = dY(x, s * 0.385); LW.push([[x, y, s * 0.385], [x, y + 0.06, s * 0.385], 0.0016]); box(0.01, 0.006, 0.01, DARK, x, y + 0.062, s * 0.38); lamp(x, y + 0.058, s * 0.378, "warm", 0.0045, 0.08, [0.22, 0.85]); }); });

  /* ---------- H decal (helicopter winching circle) as a deck-conforming grid in the atlas material ---------- */
  { const cx = 0.5, cz = 0.232, S = 0.15, g = new THREE.PlaneGeometry(S, S, 8, 8); g.rotateX(-Math.PI / 2); const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) { const x = p.getX(i) + cx, z = p.getZ(i) + cz; p.setXYZ(i, x, dY(x, z) + 0.0012, z); } g.computeVertexNormals();
    const uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * 0.125, uv.getY(i) * 0.125); // atlas bottom-left 128x128
    put(g, WIN, 0, 0, 0); }

  /* ---------- window panels into geometry (atlas uv) ---------- */
  C.ATL = { pitch: 0.04, cells: 32 };
  const prng = RNG(5);
  panels.forEach(pn => { const g = new THREE.PlaneGeometry(pn.w, pn.h); const uv = g.attributes.uv;
    let row, n = pn.w / C.ATL.pitch, cells = C.ATL.cells;
    if (pn.row === "acc") row = Math.floor(prng() * 11); else if (pn.row === "back") row = 11; else if (pn.row === "bridge") row = 12; else row = 13;
    if (pn.row.startsWith("bridge")) n = pn.w / 0.03;
    const off = Math.floor(prng() * Math.max(1, cells - n)), u0 = off / cells, du = n / cells, v1 = 1 - row * 64 / 1024, v0 = v1 - 64 / 1024;
    for (let i = 0; i < uv.count; i++) uv.setXY(i, u0 + uv.getX(i) * du, v0 + uv.getY(i) * (v1 - v0));
    const m = put(g, WIN, pn.x, pn.y, pn.z, 0, pn.ry, 0); if (pn.tilt) { m.rotateX(pn.tilt); } });

  /* ---------- fix uvs of grating boxes, then merge everything per material ---------- */
  ROOT.updateMatrixWorld(true);
  const mg = ctx.merger();
  ROOT.traverse(o => { if (!o.isMesh) return; if (o.userData.uvs) { const g = o.geometry.clone(), uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * o.userData.uvs[0], uv.getY(i) * o.userData.uvs[1]); o.geometry = g; } mg.addMesh(o); });
  const tmp = new THREE.Group(); C.static = mg.flush(tmp).map(m => ({ geo: m.geometry, mat: m.material }));
  C.members = [[LY, YEL, 0.0011, 4], [LW, WHITE, 0.0011, 5], [LP, PIPE, 0.005, 9], [LD, DARK, 0.001, 4]];

  /* ---------- deck light pools -> deck emissive map ---------- */
  const poolTex = CV(1024, 512, (g, w, h) => { g.fillStyle = "#000"; g.fillRect(0, 0, w, h); g.globalCompositeOperation = "lighter";
    POOL.concat([{ x: -1.25, z: 0.22, r: 0.45, i: 0.8 }, { x: -1.25, z: -0.22, r: 0.45, i: 0.8 }, { x: 2.2, z: 0, r: 0.32, i: 1.0 }, { x: 1.95, z: 0.15, r: 0.2, i: 0.5 }, { x: 1.95, z: -0.15, r: 0.2, i: 0.5 }]).forEach(p => { const X = (p.x + 2.5) / 5 * w, Z = (1 - (p.z + 0.42) / 0.84) * h, sx = w / 5, sz = h / 0.84;
      g.save(); g.translate(X, Z); g.scale(sx, sz); const r = g.createRadialGradient(0, 0, 0, 0, 0, p.r); r.addColorStop(0, `rgba(255,200,140,${0.75 * p.i})`); r.addColorStop(0.3, `rgba(255,180,110,${0.32 * p.i})`); r.addColorStop(0.65, `rgba(255,170,100,${0.1 * p.i})`); r.addColorStop(1, "rgba(255,150,80,0)"); g.fillStyle = r; g.beginPath(); g.arc(0, 0, p.r, 0, 7); g.fill(); g.restore(); });
    g.globalCompositeOperation = "multiply"; g.drawImage(deckCanvas, 0, 0, w, h); g.globalCompositeOperation = "source-over"; }, true);
  C.deck = ctx.std({ map: deckTex, emissiveMap: poolTex, emissive: 0xffffff, emissiveIntensity: 1.4, roughness: 0.78, metalness: 0.12 });

  /* ---------- hull + deck geometry ---------- */
  C.hullGeo = hullGeometry(THREE); C.deckGeo = deckGeometry(THREE);

  /* ---------- lamps (1 instanced call) + halos (1 call) + beams ---------- */
  C.lampMat = ctx.basic(1, 1, 1);
  C.lampGeo = new THREE.SphereGeometry(1, 7, 5);
  C.halo = ctx.halos(LAMP.filter(l => l.hs > 0).map(l => [l.p[0], l.p[1], l.p[2], l.hs, ...HCOL[l.c]]));
  C.beams = [ctx.beam(new THREE.Vector3(-1.588, YW - 0.014, 0.22), new THREE.Vector3(-0.95, 0.0, 0.25), 0.2, 0xffc890, 0.16),
             ctx.beam(new THREE.Vector3(-1.588, YW - 0.014, -0.22), new THREE.Vector3(-0.95, 0.0, -0.25), 0.2, 0xffc890, 0.16),
             ctx.beam(new THREE.Vector3(2.094, 0.15, 0), new THREE.Vector3(2.25, 0.02, 0), 0.16, 0xffb870, 0.14)];
  C.radarGeo = (() => { const g1 = new THREE.BoxGeometry(1, 0.08, 0.06); g1.translate(0, 0.03, 0); const g2 = new THREE.BoxGeometry(0.12, 0.1, 0.12); g2.translate(0, -0.03, 0); return ctx.merger && mergeTwo(THREE, g1, g2); })();
  C.radarMat = DARK;
  C.windowMats = {};
  return C;
}
function mergeTwo(THREE, a, b) { const A = a.toNonIndexed(), B = b.toNonIndexed(); const g = new THREE.BufferGeometry();
  ["position", "normal", "uv"].forEach(k => { const x = A.attributes[k], y = B.attributes[k]; const arr = new Float32Array(x.array.length + y.array.length); arr.set(x.array); arr.set(y.array, x.array.length); g.setAttribute(k, new THREE.BufferAttribute(arr, x.itemSize)); }); return g; }

/* hull: lofted waterlines, both sides, open at the deck (bulwark lip above it) */
function hullGeometry(THREE) {
  const NU = 150, NB = 4, NJ = 32, rows = [];
  for (let k = 0; k < NB; k++) rows.push({ h: 0, f: k / NB });
  for (let j = 0; j <= NJ; j++) rows.push({ h: DH * j / NJ, f: 1 });
  rows.push({ h: DH, f: 1, bw: true });
  const pos = [], uv = [], idx = [], nC = NU + 1;
  [1, -1].forEach(side => { const base = pos.length / 3;
    rows.forEach(r => { const a = xa(r.h), f = xf(r.h);
      for (let i = 0; i <= NU; i++) { const u = i / NU, g = 0.55 * u + 0.45 * (0.5 - 0.5 * Math.cos(Math.PI * u)), x = a + (f - a) * g, w = W(x, r.h) * r.f, sh = sheer(x);
        const y = r.bw ? sh + bwH(x) : r.h * (1 + sh / DH) - DH; pos.push(x, y, side * w); uv.push((x + 2.5) / 5, (y + DH) / 0.5); } });
    for (let r = 0; r < rows.length - 1; r++) for (let i = 0; i < NU; i++) { const A = base + r * nC + i, B = A + 1, C = A + nC, D = C + 1; if (side > 0) idx.push(A, B, D, A, D, C); else idx.push(A, D, B, A, C, D); } });
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals(); return g;
}
function deckGeometry(THREE) {
  const NU = 150, NZ = 10, a = xa(DH), f = xf(DH), pos = [], uv = [], idx = [];
  for (let i = 0; i <= NU; i++) { const u = i / NU, g = 0.55 * u + 0.45 * (0.5 - 0.5 * Math.cos(Math.PI * u)), x = a + (f - a) * g, wd = WD(x);
    for (let m = 0; m <= NZ; m++) { const q = -1 + 2 * m / NZ, z = q * wd, y = sheer(x) + CAM * (1 - q * q); pos.push(x, y, z); uv.push((x + 2.5) / 5, (z + 0.42) / 0.84); } }
  for (let i = 0; i < NU; i++) for (let m = 0; m < NZ; m++) { const A = i * (NZ + 1) + m, B = A + NZ + 1, C = A + 1, D = B + 1; idx.push(A, C, D, A, D, B); }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals(); return g;
}

/* window atlas for a seed: 1024 x 1024, 64-px strips of 32 cells; rows 0-10 cabins, 11 back, 12 bridge front, 13 bridge side; bottom-left 128 px = H decal */
function windowMat(ctx, C, seed) {
  if (C.windowMats[seed]) return C.windowMats[seed];
  const { THREE } = ctx, R = RNG(seed * 7 + 3), S = 1024;
  const base = document.createElement("canvas"); base.width = base.height = S; const g = base.getContext("2d");
  const em = document.createElement("canvas"); em.width = em.height = S; const e = em.getContext("2d"); e.fillStyle = "#000"; e.fillRect(0, 0, S, S);
  g.clearRect(0, 0, S, S);
  const warm = ["#ffd08a", "#ffc677", "#ffdca6", "#ffe2b8", "#f9b866"];
  for (let row = 0; row < 14; row++) { const y0 = row * 64;
    g.fillStyle = "#dde1e3"; g.fillRect(0, y0, S, 64); g.fillStyle = "rgba(0,0,0,.08)"; g.fillRect(0, y0 + 58, S, 6); g.fillStyle = "rgba(255,255,255,.25)"; g.fillRect(0, y0, S, 2);
    for (let c = 0; c < 32; c++) { const x0 = c * 32;
      if (row < 12) { const lit = R() < (row === 11 ? 0.22 : 0.46), cool = R() < 0.14; const wx = x0 + 9, wy = y0 + 20, ww = 14, wh = 22;
        g.fillStyle = "#8d9499"; g.fillRect(wx - 1, wy - 1, ww + 2, wh + 2);
        if (lit) { const col = cool ? "#d6e6ff" : warm[Math.floor(R() * warm.length)], cur = R() < 0.35 ? 0.35 + R() * 0.4 : 1;
          g.fillStyle = col; g.fillRect(wx, wy, ww, wh); e.fillStyle = col; e.globalAlpha = cur; e.fillRect(wx, wy, ww, wh); e.globalAlpha = 1;
          if (cur < 1) { g.fillStyle = "rgba(160,120,80,.6)"; g.fillRect(wx, wy, ww * 0.45, wh); e.fillStyle = "rgba(0,0,0,.55)"; e.fillRect(wx, wy, ww * 0.45, wh); } }
        else { const gr = g.createLinearGradient(wx, wy, wx + ww, wy + wh); gr.addColorStop(0, "#26313a"); gr.addColorStop(1, "#11171c"); g.fillStyle = gr; g.fillRect(wx, wy, ww, wh); }
        if (R() < 0.08) { g.fillStyle = "#c3c8cb"; g.fillRect(x0 + 6, y0 + 8, 20, 50); } // door
      } else { // bridge: tall panes, dark with faint instrument glow
        g.fillStyle = "#c9ced1"; g.fillRect(x0, y0, 32, 64); const wx = x0 + 2, wy = y0 + 8, ww = 28, wh = 44;
        const gr = g.createLinearGradient(0, wy, 0, wy + wh); gr.addColorStop(0, "#1b2733"); gr.addColorStop(1, "#0b1116"); g.fillStyle = gr; g.fillRect(wx, wy, ww, wh);
        if (R() < 0.35) { e.fillStyle = `rgba(${R() < 0.5 ? "40,120,110" : "60,90,150"},${0.35 + R() * 0.3})`; e.fillRect(wx + 4, wy + wh * 0.55, ww - 8, wh * 0.35); }
        if (R() < 0.12) { e.fillStyle = "rgba(255,200,130,.5)"; e.fillRect(wx, wy, ww, wh); g.fillStyle = "#8a7a62"; g.fillRect(wx, wy, ww, wh); }
      } } }
  // H decal (bottom-left 128 px): white ring, green-grey disc, white H (drawn with rectangles)
  { const cx = 64, cy = S - 64; g.clearRect(0, S - 128, 128, 128); g.fillStyle = "#d8d4c4"; g.beginPath(); g.arc(cx, cy, 62, 0, 7); g.fill(); g.fillStyle = "#3f5a46"; g.beginPath(); g.arc(cx, cy, 53, 0, 7); g.fill();
    g.strokeStyle = "#d8b632"; g.lineWidth = 3; g.beginPath(); g.arc(cx, cy, 46, 0, 7); g.stroke();
    g.fillStyle = "#e9e6dc"; g.fillRect(cx - 24, cy - 30, 11, 60); g.fillRect(cx + 13, cy - 30, 11, 60); g.fillRect(cx - 13, cy - 5, 26, 10); }
  const map = new THREE.CanvasTexture(base); map.colorSpace = THREE.SRGBColorSpace; map.anisotropy = ctx.MAXA; const emi = new THREE.CanvasTexture(em); emi.colorSpace = THREE.SRGBColorSpace; ctx.KEEP.push(map, emi);
  const m = ctx.std({ map, emissiveMap: emi, emissive: 0xffffff, emissiveIntensity: 1.4, roughness: 0.55, metalness: 0.05, alphaTest: 0.5 });
  C.windowMats[seed] = m; return m;
}

/* waterline half-breadth (for the foam shader), for a given loading */
function wlTex(THREE, deckY) {
  const N = 512, d = new Uint8Array(N * 4); let xF = -9, xA = 9;
  for (let i = 0; i < N; i++) { const x = -2.6 + 5.2 * i / (N - 1), h = (DH - deckY) / (1 + sheer(x) / DH), w = W(x, h); d[i * 4] = Math.min(255, Math.round(w / 0.5 * 255)); d[i * 4 + 3] = 255; if (w > 0.002) { xF = Math.max(xF, x); xA = Math.min(xA, x); } }
  const t = new THREE.DataTexture(d, N, 1, THREE.RGBAFormat); t.magFilter = t.minFilter = THREE.LinearFilter; t.needsUpdate = true; return { t, xF, xA };
}

/* foam / wake: one shader plane following the waves */
function foamMesh(ctx, wake, deckY) {
  const { THREE } = ctx, C = ctx._tk, key = (wake ? "w" : "p") + deckY.toFixed(3);
  C.foam = C.foam || {};
  if (!C.foam[key]) {
    const wl = wlTex(THREE, deckY);
    const xs = [], zs = [];
    if (wake) { for (let x = 3.3; x > -3.2; x -= 0.06) xs.push(x); for (let x = -3.2, s = 0.08; x > -12.5; x -= s, s *= 1.05) xs.push(x); for (let z = 0; z < 1.3; z += 0.045) zs.push(z); for (let z = 1.3; z <= 3.6; z += 0.22) zs.push(z); }
    else { for (let x = 2.9; x > -2.9; x -= 0.06) xs.push(x); for (let z = 0; z < 0.9; z += 0.04) zs.push(z); }
    const Z = zs.slice(1).reverse().map(z => -z).concat(zs), pos = [], idx = [];
    xs.forEach(x => Z.forEach(z => pos.push(x, 0, z)));
    const nz = Z.length; for (let i = 0; i < xs.length - 1; i++) for (let j = 0; j < nz - 1; j++) { const A = i * nz + j, B = A + nz, Cc = A + 1, D = B + 1; idx.push(A, D, Cc, A, B, D); }
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx);
    const uni = THREE.UniformsUtils.merge([THREE.UniformsLib.fog, { uW: { value: wl.t }, uXf: { value: wl.xF }, uXa: { value: wl.xA }, uSp: { value: wake ? 0.2 : 0.0 }, uWk: { value: wake ? 1 : 0 }, uK: { value: 1 }, uLift: { value: 0.014 } }]);
    uni.uT = ctx.U.t; uni.uW.value = wl.t;
    const m = ctx.keep(new THREE.ShaderMaterial({ uniforms: uni, transparent: true, depthWrite: false, fog: true, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -4,
      vertexShader: `uniform float uT, uXf, uXa, uWk, uLift; uniform sampler2D uW; varying vec2 vP; varying float vH;
        ${ctx.WAVE}
        #include <fog_pars_vertex>
        float sq(float v){ return v * v; }
        float hw(float x){ return texture2D(uW, vec2((x + 2.6) / 5.2, 0.5)).r * 0.5; }
        void main(){ vP = position.xz; vec4 wp = modelMatrix * vec4(position, 1.0);
          float z = abs(position.z), w = hw(position.x), sx = uXf - position.x;
          float zc = w + 0.035 + 0.3 * pow(max(sx, 0.0), 1.15);
          float bump = uWk * (0.016 * exp(-max(sx, 0.0) * 1.6) * exp(-sq((z - zc) / (0.05 + 0.05 * max(sx, 0.0)))) * step(0.0, sx)
                     + 0.018 * exp(-length(vec2(sx * (sx < 0.0 ? 3.0 : 1.2), z)) / 0.06));
          vH = bump;
          vec3 tr = position; tr.y = waveH(wp.xz, uT) + uLift + bump;
          vec4 mvPosition = viewMatrix * modelMatrix * vec4(tr, 1.0); gl_Position = projectionMatrix * mvPosition;
          #include <fog_vertex>
        }`,
      fragmentShader: `uniform float uT, uXf, uXa, uSp, uWk, uK; uniform sampler2D uW; varying vec2 vP; varying float vH;
        ${ctx.NOISE}
        #include <fog_pars_fragment>
        float sq(float v){ return v * v; }
        float hw(float x){ return texture2D(uW, vec2((x + 2.6) / 5.2, 0.5)).r * 0.5; }
        void main(){
          float x = vP.x, zz = vP.y, z = abs(zz), w = hw(x), d = z - w;
          bool inHull = x < uXf && x > uXa && d < 0.0; if (inHull) discard;
          float t = uT * uSp; vec2 q = vec2(x + t, zz + 7.37);
          float n1 = fbm(vec2(q.x * 5.0, q.y * 15.0)), n2 = fbm(vec2(q.x * 16.0 + 3.1, q.y * 46.0 - t * 0.5)), n3 = vnoise(vec2(q.x * 40.0, q.y * 110.0));
          float sx = uXf - x;                     // distance behind the stem
          float foam = 0.0, churn = 0.0;
          // water lapping on the hull (always)
          float bowF = smoothstep(uXf - 1.5, uXf - 0.05, x);
          float band = exp(-max(d, 0.0) / (0.012 + 0.022 * uWk * (1.0 - bowF) + 0.02 * uWk * bowF));
          band *= smoothstep(uXf + 0.06, uXf - 0.03, x) * step(uXa - 0.04, x);
          foam += band * smoothstep(0.45, 0.78, n1 * 0.55 + n2 * 0.55) * (uWk > 0.5 ? (0.3 + 0.8 * bowF) : 0.55);
          if (uWk > 0.5) {
            // cushion at the stem
            float rs = length(vec2(sx * (sx < 0.0 ? 1.3 : 0.8), z));
            foam += exp(-rs / 0.035) * (0.6 + 0.5 * n2);
            // bow wave: curling crest that peels off both shoulders
            float s2 = max(sx, 0.0), zc = w + 0.035 + 0.3 * pow(s2, 1.15), bw = 0.025 + 0.05 * s2;
            float crest = exp(-sq((z - zc) / bw)) * exp(-s2 * 1.25) * step(0.0, sx);
            float inner = smoothstep(zc + bw, zc - bw * 0.5, z) * smoothstep(w - 0.01, w + 0.08, z) * exp(-s2 * 1.8) * step(0.0, sx);
            foam += crest * smoothstep(0.32, 0.72, n1 * 0.6 + n2 * 0.55) * 1.05 + inner * smoothstep(0.5, 0.85, n2 * 0.7 + n3 * 0.4) * 0.8;
            // Kelvin arms (faint, broken)
            float zk = (sx - 0.15) * 0.36, arm = exp(-sq((z - zk) / (0.035 + 0.012 * s2))) * exp(-s2 / 4.0) * step(0.6, sx);
            foam += arm * smoothstep(0.55, 0.85, n1 * 0.5 + n2 * 0.6) * 0.55;
            // stern quarter wave
            float sqd = x - uXa, qz = w + 0.04 + max(0.6 - sqd, 0.0) * 0.18;
            foam += exp(-sq((z - qz) / 0.05)) * exp(-sq((sqd - 0.25) / 0.5)) * smoothstep(0.45, 0.8, n1 * 0.5 + n2 * 0.6) * 0.6;
            // propeller wash + long turbulent wake behind the stern
            float s = uXa + 0.12 - x;
            if (s > -0.3) { float sp = max(s, 0.0), ww = 0.2 + 0.085 * sp + 0.012 * sp * sp;
              float core = exp(-sq(z / ww) * 1.6), fade = exp(-sp / 5.0) * smoothstep(-0.3, 0.12, s);
              float boil = fbm(vec2(q.x * 9.0 - t * 1.3, q.y * 9.0 + sin(uT * 0.7) * 0.3)) * 0.6 + n2 * 0.5;
              foam += core * fade * (smoothstep(0.35, 0.8, boil) * 0.75 + 0.6 * exp(-sp / 0.7) * smoothstep(0.2, 0.7, boil));
              float edge = exp(-sq((z - ww * 0.95) / (0.03 + 0.01 * sp))) * fade;
              foam += edge * smoothstep(0.5, 0.85, n1 * 0.5 + n2 * 0.6) * 0.5;
              churn += core * exp(-sp / 7.0) * smoothstep(-0.3, 0.1, s); }
            churn += band * 0.35 + exp(-sq((z - w - 0.03) / 0.12)) * exp(-max(sx, 0.0) / 2.0) * step(0.0, sx) * 0.3;
          }
          foam = clamp(foam, 0.0, 1.0) * (0.6 + 0.4 * n3);
          float lit = 0.62 + vH * 10.0;
          vec3 fc = vec3(0.6, 0.66, 0.71) * lit, cc = vec3(0.03, 0.085, 0.095);
          float a = max(foam, churn * 0.55);
          vec3 col = mix(cc, fc, foam / max(a, 0.001));
          // warm reflection from the ship's lights near the stern
          col += vec3(0.25, 0.14, 0.06) * foam * exp(-abs(x - uXa) / 0.6);
          float edgeF = smoothstep(-12.4, -9.0, x) * smoothstep(3.3, 2.7, x) * smoothstep(3.6, 2.6, z);
          if (uWk < 0.5) edgeF = smoothstep(0.9, 0.5, z) * smoothstep(2.9, 2.5, abs(x));
          gl_FragColor = vec4(col * uK, a * edgeF);
          #include <fog_fragment>
        }` }));
    C.foam[key] = { g, m };
  }
  const f = C.foam[key]; const mesh = new THREE.Mesh(f.g, f.m); mesh.frustumCulled = false; mesh.renderOrder = 2; return mesh;
}

/* ------------------------------------------------------------------ public */
export function buildTanker(ctx, opts) {
  opts = opts || {}; const { THREE } = ctx;
  const laden = Math.max(0, Math.min(1, opts.laden === undefined ? 1 : opts.laden)), wake = !!opts.wake, seed = opts.seed === undefined ? 1 : opts.seed;
  const C = shared(ctx), deckY = 0.28 + (0.12 - 0.28) * laden;
  const group = new THREE.Group(); group.name = "tanker";
  const S = new THREE.Group(); S.position.y = deckY; group.add(S);
  const hull = new THREE.Mesh(C.hullGeo, C.hull); hull.castShadow = hull.receiveShadow = true; S.add(hull);
  const deck = new THREE.Mesh(C.deckGeo, C.deck); deck.receiveShadow = true; S.add(deck);
  const winM = windowMat(ctx, C, seed);
  C.static.forEach(s => { const m = new THREE.Mesh(s.geo, s.mat === C.winBase ? winM : s.mat); m.castShadow = m.receiveShadow = true; S.add(m); });
  C.members.forEach(([L, mat, r, seg]) => { const m = ctx.members(L, mat, r, seg); m.castShadow = seg > 6; S.add(m); });
  // lamps
  const lampM = new THREE.InstancedMesh(C.lampGeo, C.lampMat, C.LAMP.length), o = new THREE.Object3D(), col = new THREE.Color();
  C.LAMP.forEach((l, i) => { o.position.set(...l.p); o.scale.setScalar(l.s); o.updateMatrix(); lampM.setMatrixAt(i, o.matrix); const c = C.COL[l.c]; col.setRGB(c[0], c[1], c[2]); lampM.setColorAt(i, col); });
  S.add(lampM);
  const hal = new THREE.Mesh(C.halo.mesh.geometry, C.halo.mat); hal.frustumCulled = false; S.add(hal);
  C.beams.forEach(b => { const m = new THREE.Mesh(b.geometry, b.material); m.position.copy(b.position); m.quaternion.copy(b.quaternion); S.add(m); });
  // radars (1 instanced call, turning)
  const rad = new THREE.InstancedMesh(C.radarGeo, C.radarMat, C.radar.length); S.add(rad);
  // foam
  const foam = foamMesh(ctx, wake, deckY); group.add(foam);
  // bow spray (wake only)
  let spray = null, SP = [];
  if (wake) { spray = ctx.parts(70, false); group.add(spray.p); const R = RNG(seed + 91); for (let i = 0; i < spray.n; i++) SP.push([R(), R() * 2 - 1, R(), R()]); }
  const xF = C.foam[(wake ? "w" : "p") + deckY.toFixed(3)].m.uniforms.uXf.value;
  const ph = seed * 1.7, amp = wake ? 1 : 0.35;
  function update(st) {
    const t = st.tt || 0, k = st.k || 1, RM = !!st.RM;
    // motion
    if (!RM) { S.position.y = deckY + amp * (0.0035 * Math.sin(t * 0.61 + ph) + 0.002 * Math.sin(t * 1.13 + ph * 2)); S.rotation.z = amp * 0.0035 * Math.sin(t * 0.47 + ph); S.rotation.x = amp * 0.005 * Math.sin(t * 0.37 + 1 + ph); }
    else { S.position.y = deckY; S.rotation.set(0, 0, 0); }
    // radars
    C.radar.forEach((r, i) => { o.position.set(r[0], r[1], r[2]); o.rotation.set(0, RM ? 0.6 * i : t * (i ? 2.1 : 2.6) + i, 0); o.scale.setScalar(r[3]); o.updateMatrix(); rad.setMatrixAt(i, o.matrix); });
    rad.instanceMatrix.needsUpdate = true;
    // brightness
    C.lampMat.color.setScalar(k); C.halo.mat.uniforms.uK.value = 0.9 * k; C.beams.forEach(b => b.material.uniforms.uK.value = 0.16 * k);
    winM.emissiveIntensity = 1.4 * k; C.deck.emissiveIntensity = 1.4 * k; foam.material.uniforms.uK.value = 0.85 + 0.15 * k;
    // spray at the stem
    if (spray) { for (let i = 0; i < spray.n; i++) { const s = SP[i]; const life = (t * (0.6 + s[2] * 0.5) + s[0]) % 1; const side = s[1] < 0 ? -1 : 1;
        const x = xF - 0.02 - life * (0.12 + s[3] * 0.15), z = side * (0.02 + life * (0.06 + s[3] * 0.08)), y = 0.01 + Math.sin(life * Math.PI) * (0.03 + s[2] * 0.03);
        spray.P.set([x, y, z], i * 3); spray.S[i] = 0.006 + s[3] * 0.01; const a = RM ? 0 : Math.sin(life * Math.PI) * 0.35; spray.C.set([0.75, 0.8, 0.85, a], i * 4); } spray.up(); }
  }
  update({ tt: 0, k: 1, RM: false });
  return { group, update };
}
