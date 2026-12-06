/* parts/rig.js — a HUGE offshore oil & gas production + drilling platform at night (original design, no brands).
   buildRig(ctx, opts) -> { group, DY0, DY1, flareTip, vents, lightMats, update(st) }
   Lighting is faked (no THREE lights): lamp dots + halos + a shared "fake lamp" shader patch (28 warm/white lamp points
   that light the steel around them) + lit windows + a few soft beams. Everything static is merged per material. */
export function buildRig(ctx, opts) {
  opts = opts || {};
  const { THREE, K, LITE, BLINK, CV, std, basic, members, merger, dots, halos, beam } = ctx;
  const WZ = K.WZ, BED = K.BED, PI = Math.PI, lerp = (a, b, f) => a + (b - a) * f;
  let sd = 424242; const rr = () => (sd = sd * 16807 % 2147483647) / 2147483647;
  const G = new THREE.Group(); G.name = "rig";
  const DY0 = 1.25, DY1 = 2.75, Y1 = 0.62, Y2 = 0.95, Y3 = 1.27, JT = 0.5;
  const V3 = (x, y, z) => new THREE.Vector3(x, y, z);

  /* ---------- fake lamp lighting (shader patch shared by every rig material) ---------- */
  const NF = 34, FLU = { P: { value: [] }, C: { value: [] }, K: { value: 1 } };
  const fl = (x, y, z, rg, r, g, b) => { if (FLU.P.value.length < NF) { FLU.P.value.push(new THREE.Vector4(x, y, z, rg)); FLU.C.value.push(new THREE.Vector3(r, g, b)); } };
  const lit = m => {
    m.onBeforeCompile = sh => {
      sh.uniforms.uFP = FLU.P; sh.uniforms.uFC = FLU.C; sh.uniforms.uFK = FLU.K;
      sh.fragmentShader = `uniform vec4 uFP[${NF}]; uniform vec3 uFC[${NF}]; uniform float uFK;\n` + sh.fragmentShader.replace("#include <lights_fragment_end>", `#include <lights_fragment_end>
      { vec3 fp = -vViewPosition; vec3 vv = normalize(vViewPosition);
        for (int i = 0; i < ${NF}; i++) {
          vec3 L = (viewMatrix * vec4(uFP[i].xyz, 1.0)).xyz - fp; float d = length(L); float q = d / uFP[i].w;
          if (q < 1.0) { vec3 l = L / d; float f = 1.0 - q * q; f = f * f / (1.0 + d * d * 28.0); float nd = dot(normal, l);
            reflectedLight.directDiffuse += material.diffuseColor * uFC[i] * (max(nd, 0.0) * 0.8 + 0.2) * f * uFK * 1.35;
            vec3 h = normalize(l + vv); reflectedLight.directSpecular += material.specularColor * uFC[i] * pow(max(dot(normal, h), 0.0), 24.0) * max(nd, 0.0) * f * uFK * 1.5; } } }`);
    };
    m.customProgramCacheKey = () => "rigFL" + NF; return m;
  };
  const S = o => lit(std(o));

  /* ---------- textures (canvas) ---------- */
  const rep = t => { t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; };
  const tRust = rep(CV(256, 256, (g, w, h) => { g.fillStyle = "#c4c4c4"; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 700; i++) { g.fillStyle = rr() < 0.5 ? `rgba(70,45,30,${0.03 + rr() * 0.07})` : `rgba(255,255,255,${0.03 + rr() * 0.05})`; g.beginPath(); g.arc(rr() * w, rr() * h, 2 + rr() * 9, 0, 7); g.fill(); }
    for (let i = 0; i < 70; i++) { g.fillStyle = `rgba(60,35,20,${0.05 + rr() * 0.1})`; g.fillRect(rr() * w, rr() * h, 1 + rr() * 2, 20 + rr() * 90); } }, true));
  const tCorr = rep(CV(256, 256, (g, w, h) => { g.fillStyle = "#d8d8d8"; g.fillRect(0, 0, w, h);
    for (let x = 0; x < w; x += 8) { g.fillStyle = "rgba(0,0,0,.14)"; g.fillRect(x, 0, 3, h); g.fillStyle = "rgba(255,255,255,.2)"; g.fillRect(x + 4, 0, 1, h); }
    g.fillStyle = "rgba(0,0,0,.4)"; g.fillRect(0, 0, w, 2); g.fillRect(0, 0, 2, h); g.fillStyle = "rgba(0,0,0,.18)"; g.fillRect(0, h / 2, w, 1);
    for (let i = 0; i < 50; i++) { g.fillStyle = `rgba(60,50,40,${0.03 + rr() * 0.08})`; g.fillRect(rr() * w, rr() * h, 1 + rr() * 3, 10 + rr() * 70); } }, true));
  const tGrate = rep(CV(256, 256, (g, w, h) => { g.fillStyle = "#6a7076"; g.fillRect(0, 0, w, h); g.fillStyle = "rgba(0,0,0,.45)";
    for (let i = 0; i < w; i += 5) g.fillRect(i, 0, 2, h); for (let j = 0; j < h; j += 22) g.fillRect(0, j, w, 2);
    for (let i = 0; i < 400; i++) { g.fillStyle = rr() < 0.5 ? "rgba(0,0,0,.06)" : "rgba(255,240,220,.05)"; g.fillRect(rr() * w, rr() * h, 6 + rr() * 30, 6 + rr() * 30); }
    g.fillStyle = "rgba(235,190,30,.8)"; g.fillRect(0, 0, w, 3); }, true));
  const tHeli = CV(512, 512, (g, w) => { g.fillStyle = "#26332b"; g.fillRect(0, 0, w, w); const c = w / 2;
    for (let i = 0; i < 5000; i++) { g.fillStyle = `rgba(0,0,0,${rr() * 0.15})`; g.fillRect(rr() * w, rr() * w, 2, 2); }
    g.strokeStyle = "#f0f0f0"; g.lineWidth = 9; g.beginPath(); for (let k = 0; k <= 8; k++) { const a = k * PI / 4; g.lineTo(c + Math.cos(a) * w * 0.455, c - Math.sin(a) * w * 0.455); } g.stroke();
    g.strokeStyle = "#e8c21a"; g.lineWidth = 20; g.beginPath(); g.arc(c, c, w * 0.25, 0, 7); g.stroke();
    g.fillStyle = "#f2f2f2"; const s = w * 0.06; g.fillRect(c - s * 1.6, c - s * 2.1, s * 0.75, s * 4.2); g.fillRect(c + s * 0.85, c - s * 2.1, s * 0.75, s * 4.2); g.fillRect(c - s * 1.6, c - s * 0.38, s * 3.2, s * 0.76);
    g.fillStyle = "#e8c21a"; for (let k = 0; k < 8; k++) { const a = k * PI / 4 + PI / 8; g.save(); g.translate(c + Math.cos(a) * w * 0.43, c - Math.sin(a) * w * 0.43); g.rotate(-a); g.fillRect(-4, -14, 8, 28); g.restore(); } }, true);
  const tScr = CV(256, 128, (g, w, h) => { g.fillStyle = "#04101c"; g.fillRect(0, 0, w, h);
    for (let p = 0; p < 4; p++) { const x0 = p * 64 + 4; g.fillStyle = "#0b2a44"; g.fillRect(x0, 6, 56, 116); g.strokeStyle = p % 2 ? "#5ff0c8" : "#7cc4ff"; g.lineWidth = 2; g.beginPath(); for (let i = 0; i < 12; i++) g.lineTo(x0 + 4 + i * 4.4, 60 - Math.sin(i * 0.9 + p) * 18 - rr() * 8); g.stroke();
      for (let i = 0; i < 6; i++) { g.fillStyle = i % 3 ? "#3d8bd8" : "#f2b33a"; g.fillRect(x0 + 6, 76 + i * 7, 10 + rr() * 38, 4); } } }, true);
  /* façades: window rows that glow (emissive map = only lit windows); eq = the ONE small "EQ" sign on the top band */
  function facade(cols, rows, aspect, eq, base) {
    const W = 512, H = Math.min(1024, Math.round(W * aspect)), st = []; for (let i = 0; i < cols * rows; i++) { const u = rr(); st.push(u < 0.56 ? 1 : u < 0.7 ? 2 : 0); }
    const t0 = H * (eq ? 0.2 : 0.1), rh = (H - t0) / rows, cw = W / cols;
    const draw = em => g => {
      g.fillStyle = em ? "#000" : (base || "#e3e6e9"); g.fillRect(0, 0, W, H);
      if (!em) { g.fillStyle = "rgba(0,0,0,.12)"; for (let c = 0; c <= cols; c++) g.fillRect(c * cw - 1, 0, 2, H); g.fillStyle = "rgba(0,0,0,.25)"; for (let r = 0; r <= rows; r++) g.fillRect(0, t0 + r * rh - 2, W, 3); g.fillStyle = "rgba(90,70,50,.08)"; for (let i = 0; i < 40; i++) g.fillRect(rr() * W, rr() * H, 2, 20 + rr() * 60); }
      for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) { const s = st[r * cols + c], x = c * cw + cw * 0.17, y = t0 + r * rh + rh * 0.26, ww = cw * 0.66, hh = rh * 0.44;
        if (!em) { g.fillStyle = "#3a4046"; g.fillRect(x - 2, y - 2, ww + 4, hh + 4); }
        g.fillStyle = s === 1 ? "#ffcb7e" : s === 2 ? "#d6eaff" : (em ? "#000" : "#1a222a"); g.fillRect(x, y, ww, hh);
        if (s && !em) { g.fillStyle = "rgba(0,0,0,.25)"; g.fillRect(x + ww * 0.48, y, 2, hh); } }
      if (eq) { const sw = W * 0.3, sh = t0 * 0.66, sx = W * 0.62, sy = t0 * 0.16;
        g.fillStyle = em ? "#a8a8a8" : "#f4f6f8"; g.fillRect(sx, sy, sw, sh); g.fillStyle = "#101316"; g.font = "800 " + (sh * 0.78 | 0) + "px Helvetica, Arial, sans-serif"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("EQ", sx + sw / 2, sy + sh * 0.5);
        g.fillStyle = em ? "#6a8f14" : "#B9F12F"; g.fillRect(sx, sy + sh - sh * 0.1, sw, sh * 0.1); }
    };
    return { map: CV(W, H, draw(false), true), em: CV(W, H, draw(true), true) };
  }
  const fLQf = facade(10, 4, 0.67 / 0.68, true), fLQs = facade(14, 4, 0.67 / 0.95, false), fMod = facade(6, 2, 0.6, false, "#c9ced3");
  rep(fMod.map); rep(fMod.em);

  /* ---------- materials (21 new) ---------- */
  const mJ = S({ color: 0xc99a30, metalness: 0.3, roughness: 0.58 });            // jacket ochre
  const mR = S({ color: 0x8c1c15, map: tRust, metalness: 0.25, roughness: 0.6 });           // deep red hull / girders
  const mS = S({ color: 0xdadde0, metalness: 0.3, roughness: 0.5 });                        // white steel
  const mCw = S({ color: 0xe6e8ea, map: tCorr, metalness: 0.1, roughness: 0.6 });           // white cladding
  const mCg = S({ color: 0x98a0a8, map: tCorr, metalness: 0.15, roughness: 0.6 });          // grey cladding
  const mCb = S({ color: 0x4d6f96, map: tCorr, metalness: 0.15, roughness: 0.55 });         // blue cladding
  const mD = S({ color: 0xffffff, map: tGrate, metalness: 0.3, roughness: 0.75 });          // deck grating
  const mP = S({ color: 0xb4bbc2, metalness: 0.55, roughness: 0.35 });                      // pipework
  const mY = S({ color: 0xf2b41a, metalness: 0.15, roughness: 0.5 });                       // safety yellow
  const mK = S({ color: 0x2b3035, metalness: 0.35, roughness: 0.55 });                      // dark machinery
  const mO = S({ color: 0xff6010, metalness: 0.05, roughness: 0.45 });                      // lifeboat orange
  const mG = S({ color: 0x37503a, map: tRust, metalness: 0.05, roughness: 0.8 });           // green (containers, marine growth)
  const mHd = S({ map: tHeli, metalness: 0.1, roughness: 0.8 });                            // helideck top
  const mHb = S({ color: 0xf3f5f7, metalness: 0.3, roughness: 0.28 });                      // helicopter body
  const winMat = f => S({ map: f.map, emissiveMap: f.em, emissive: 0xffffff, emissiveIntensity: 1.25, metalness: 0.1, roughness: 0.55 });
  const mLQf = winMat(fLQf), mLQs = winMat(fLQs), mMw = winMat(fMod);
  const mGl = std({ color: 0x0d1c28, metalness: 0.3, roughness: 0.06, transparent: true, opacity: 0.42, depthWrite: false });
  const LS = basic(5, 2.85, 1.0), LW = basic(5, 5, 4.6), LR = basic(5, 0.22, 0.12), LG = basic(0.35, 4.2, 0.8);
  const LC = keepBasicMap(tScr);
  function keepBasicMap(t) { const m = new THREE.MeshBasicMaterial({ map: t, color: new THREE.Color(2.2, 2.2, 2.2) }); ctx.keep(m); return m; }
  const LAMPM = [LS, LW, LR, LG, LC], LBASE = LAMPM.map(m => m.color.clone()), WINM = [mLQf, mLQs, mMw];

  /* ---------- builders ---------- */
  const MG = merger();
  const MB = {}; const mk = (k, mat, seg) => { MB[k] = { mat, seg, list: [] }; };
  mk("leg", mJ, 16); mk("jb", mJ, 9); mk("red", mR, 7); mk("st", mS, 8); mk("rail", mY, 4); mk("pipe", mP, 8); mk("dark", mK, 6); mk("grow", mG, 10); mk("stand", mP, 6);
  const mem = (k, a, b, r) => MB[k].list.push([a, b, r]);
  function bxG(w, h, d, s) { const g = new THREE.BoxGeometry(w, h, d), uv = g.attributes.uv, dm = [[d, h], [d, h], [w, d], [w, d], [w, h], [w, h]]; for (let f = 0; f < 6; f++) for (let i = 0; i < 4; i++) { const k = f * 4 + i; uv.setXY(k, uv.getX(k) * dm[f][0] * s, uv.getY(k) * dm[f][1] * s); } return g; }
  const BX = (mat, x0, x1, y0, y1, z0, z1, s) => MG.add(bxG(x1 - x0, y1 - y0, z1 - z0, s ?? 4), mat, (x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2);
  const BC = (mat, w, h, d, x, y, z, ry, s) => MG.add(bxG(w, h, d, s ?? 4), mat, x, y, z, 0, ry || 0, 0);
  const CY = (mat, r, h, x, y, z, seg, rx, ry, rz, rt) => MG.add(new THREE.CylinderGeometry(rt ?? r, r, h, seg || 12), mat, x, y, z, rx || 0, ry || 0, rz || 0);
  const PL = (mat, w, h, x, y, z, ry, ru) => { const g = new THREE.PlaneGeometry(w, h); if (ru) { const uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setX(i, uv.getX(i) * w / ru); } MG.add(g, mat, x, y, z, 0, ry || 0, 0); };
  const KP = new THREE.BoxGeometry(1, 0.007, 0.0025), TREAD = new THREE.BoxGeometry(1, 0.0025, 1);
  function rail(path, y, closed, h) {
    h = h || 0.034; const n = path.length, ns = closed ? n : n - 1;
    for (let i = 0; i < ns; i++) { const a = path[i], b = path[(i + 1) % n], dx = b[0] - a[0], dz = b[1] - a[1], L = Math.hypot(dx, dz); if (L < 1e-4) continue; const k = Math.max(1, Math.round(L / 0.065));
      for (let j = 0; j <= k; j++) { if (j === k && (closed || i < ns - 1)) continue; const x = a[0] + dx * j / k, z = a[1] + dz * j / k; mem("rail", [x, y, z], [x, y + h, z], 0.0017); }
      mem("rail", [a[0], y + h, a[1]], [b[0], y + h, b[1]], 0.002); mem("rail", [a[0], y + h * 0.52, a[1]], [b[0], y + h * 0.52, b[1]], 0.0014);
      MG.add(KP, mY, (a[0] + b[0]) / 2, y + 0.0035, (a[1] + b[1]) / 2, 0, -Math.atan2(dz, dx), 0, L, 1, 1); }
  }
  const rect = (x0, x1, z0, z1) => [[x0, z0], [x1, z0], [x1, z1], [x0, z1]];
  function stair(x0, y0, z0, x1, y1, z1, w, n) {
    const dx = x1 - x0, dz = z1 - z0, dy = y1 - y0, L = Math.hypot(dx, dz), ang = -Math.atan2(dz, dx), nx = -dz / L * w / 2, nz = dx / L * w / 2; n = n || Math.max(4, Math.round(dy / 0.011));
    for (const s of [-1, 1]) { mem("dark", [x0 + nx * s, y0, z0 + nz * s], [x1 + nx * s, y1, z1 + nz * s], 0.0028); mem("rail", [x0 + nx * s, y0 + 0.035, z0 + nz * s], [x1 + nx * s, y1 + 0.035, z1 + nz * s], 0.0017);
      for (let j = 0; j <= 2; j++) { const f = j / 2; mem("rail", [x0 + dx * f + nx * s, y0 + dy * f, z0 + dz * f + nz * s], [x0 + dx * f + nx * s, y0 + dy * f + 0.035, z0 + dz * f + nz * s], 0.0015); } }
    for (let i = 0; i < n; i++) { const f = (i + 0.5) / n; MG.add(TREAD, mK, x0 + dx * f, y0 + dy * f, z0 + dz * f, 0, ang, 0, L / n * 1.1, 1, w); }
  }
  const SPH = new THREE.SphereGeometry(1, 14, 8), HEMI = new THREE.SphereGeometry(1, 14, 6, 0, PI * 2, 0, PI / 2);
  function hves(mat, x, y, z, len, r, alongX) {
    CY(mat, r, len, x, y, z, 16, 0, alongX ? 0 : PI / 2, PI / 2);
    for (const e of [-1, 1]) MG.add(SPH, mat, x + (alongX ? e * len / 2 : 0), y, z + (alongX ? 0 : e * len / 2), 0, 0, 0, alongX ? r * 0.5 : r, r, alongX ? r : r * 0.5);
    for (const e of [-0.3, 0.3]) BX(mK, x + (alongX ? e * len : 0) - (alongX ? 0.008 : r * 0.8), x + (alongX ? e * len : 0) + (alongX ? 0.008 : r * 0.8), y - r - 0.02, y - r * 0.5, z + (alongX ? 0 : e * len) - (alongX ? r * 0.8 : 0.008), z + (alongX ? 0 : e * len) + (alongX ? r * 0.8 : 0.008), 8);
  }
  function vves(mat, x, y0, z, h, r) { CY(mat, r, h, x, y0 + h / 2, z, 16); MG.add(HEMI, mat, x, y0 + h, z, 0, 0, 0, r, r * 0.55, r); CY(mK, r * 1.02, 0.012, x, y0 + h * 0.35, z, 16); CY(mK, r * 1.02, 0.012, x, y0 + h * 0.75, z, 16); }

  /* ---------- lamps (instanced dots) + halos ---------- */
  const LP = { s: [], w: [], r: [], g: [] }, HAL = [];
  const HC = { s: [1, 0.58, 0.2, 0.05], w: [0.8, 0.88, 1, 0.12], r: [1, 0.08, 0.04, 0.065], g: [0.15, 1, 0.3, 0.04] };
  function lamp(x, y, z, t, hs) { t = t || "s"; LP[t].push([x, y, z]); const c = HC[t], v = 0.8 + rr() * 0.45; if (hs !== 0) HAL.push([x, y, z, c[3] * (hs || 1) * v, c[0] * v, c[1] * v, c[2] * v]); }
  const MIST = []; const mist = (x, y, z, s, a) => MIST.push([x, y, z, s, 0.24 * a, 0.14 * a, 0.06 * a]);
  function edgeLamps(x0, x1, z0, z1, y, step, t, skip) {
    const P = rect(x0, x1, z0, z1); for (let i = 0; i < 4; i++) { const a = P[i], b = P[(i + 1) % 4], L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.round(L / step));
      for (let j = 0; j < n; j++) { const x = lerp(a[0], b[0], j / n), z = lerp(a[1], b[1], j / n); if (skip && skip(x, z)) continue; lamp(x, y, z, t); } }
  }
  const blink = (x, y, z, ph, sp, par) => { const m = new THREE.Mesh(new THREE.SphereGeometry(0.011, 8, 6), LITE.red); m.position.set(x, y, z); (par || G).add(m); BLINK.push({ m, ph, sp }); return m; };

  /* ======================= JACKET (below the decks) ======================= */
  const LXp = [[-0.9, -1.1], [-0.3, -0.37], [0.3, 0.37], [0.9, 1.1]], LZp = [[0.38, 0.5], [-0.72, -0.9]];
  const legAt = (i, j, y) => { const f = (JT - y) / (JT - BED); return [lerp(LXp[i][0], LXp[i][1], f), y, lerp(LZp[j][0], LZp[j][1], f)]; };
  const LV = [BED + 0.04, -0.62, -0.3, -0.05, 0.22, JT - 0.02];
  for (let i = 0; i < 4; i++) for (let j = 0; j < 2; j++) { mem("leg", legAt(i, j, BED - 0.02), legAt(i, j, JT), 0.045); mem("grow", legAt(i, j, -0.66), legAt(i, j, -0.1), 0.05); mem("dark", legAt(i, j, -0.1), legAt(i, j, 0.12), 0.05); }
  LV.forEach((y, li) => { const r = li === LV.length - 1 ? 0.03 : 0.022;
    for (let j = 0; j < 2; j++) for (let i = 0; i < 3; i++) mem("jb", legAt(i, j, y), legAt(i + 1, j, y), r);
    for (let i = 0; i < 4; i++) mem("jb", legAt(i, 0, y), legAt(i, 1, y), r);
    for (let i = 0; i < 3; i++) mem("jb", legAt(i, i % 2 ? 0 : 1, y), legAt(i + 1, i % 2 ? 1 : 0, y), 0.014); });
  for (let b = 0; b < LV.length - 1; b++) { const y0 = LV[b], y1 = LV[b + 1];
    for (let j = 0; j < 2; j++) for (let i = 0; i < 3; i++) { mem("jb", legAt(i, j, y0), legAt(i + 1, j, y1), 0.016); mem("jb", legAt(i + 1, j, y0), legAt(i, j, y1), 0.016); }
    for (let i = 0; i < 4; i++) { mem("jb", legAt(i, 0, y0), legAt(i, 1, y1), 0.016); mem("jb", legAt(i, 1, y0), legAt(i, 0, y1), 0.016); } }
  // conductors (other wells) inside the front of the jacket + guide frames + wellhead trees on the cellar deck
  for (let c = -3; c <= 3; c++) { const x = c * 0.06; mem("pipe", [x, BED, 0.3], [x, Y1 + 0.02, 0.3], 0.013);
    [-0.62, -0.3, -0.05, 0.22].forEach(y => CY(mK, 0.019, 0.025, x, y, 0.3, 10));
    CY(mR, 0.02, 0.05, x, Y1 + 0.045, 0.3, 10); BC(mY, 0.03, 0.015, 0.03, x, Y1 + 0.08, 0.3); CY(mR, 0.012, 0.04, x, Y1 + 0.105, 0.3, 8); mem("pipe", [x, Y1 + 0.08, 0.3], [x, Y1 + 0.08, 0.36], 0.005); CY(mY, 0.01, 0.006, x, Y1 + 0.13, 0.3, 8); }
  [-0.62, -0.3, -0.05, 0.22].forEach(y => { const a = legAt(1, 0, y), b = legAt(2, 0, y); mem("jb", [a[0], y, 0.3], [b[0], y, 0.3], 0.01); mem("jb", [-0.2, y, 0.3], [-0.2, y, a[2]], 0.008); mem("jb", [0.2, y, 0.3], [0.2, y, a[2]], 0.008); });
  // risers + J-tubes on the back legs, caissons on the right
  [[-0.5, 0], [-0.12, 0], [0.55, 0]].forEach(p => { const x = p[0]; mem("pipe", [x, BED + 0.05, -0.79], [x, Y1, -0.75], 0.011); });
  [0.82, 0.98].forEach(x => mem("dark", [x, -0.5, -0.1], [x, Y1, -0.1], 0.02));
  // anodes on the underwater braces, mud mats, pile sleeves
  [-0.62, -0.3].forEach(y => { for (let j = 0; j < 2; j++) for (let i = 0; i < 3; i++) { const a = legAt(i, j, y), b = legAt(i + 1, j, y); for (const f of [0.3, 0.7]) BC(mP, 0.035, 0.012, 0.012, lerp(a[0], b[0], f), y - 0.03, lerp(a[2], b[2], f)); } });
  for (let i = 0; i < 4; i++) { const f = legAt(i, 0, BED), bk = legAt(i, 1, BED); BX(mK, f[0] - 0.1, f[0] + 0.1, BED, BED + 0.012, f[2] - 0.17, f[2] + 0.06); BX(mK, bk[0] - 0.1, bk[0] + 0.1, BED, BED + 0.012, bk[2] - 0.06, bk[2] + 0.17); }
  [[0, -1], [3, 1]].forEach(p => [0, 1].forEach(j => { const b = legAt(p[0], j, BED); for (const dz of [-0.07, 0.07]) { if (j === 0 && dz > 0) continue; CY(mJ, 0.024, 0.28, b[0] + p[1] * 0.08, BED + 0.14, b[2] + dz, 10); mem("jb", [b[0], BED + 0.24, b[2]], [b[0] + p[1] * 0.08, BED + 0.24, b[2] + dz], 0.01); } }));
  // boat landing at the front-left leg + ladder up
  { const a = legAt(0, 0, 0.0); const bx = a[0] + 0.02, bz = a[2] + 0.07; for (const dx of [-0.08, 0.08]) { mem("dark", [bx + dx, -0.12, bz], [bx + dx, 0.16, bz], 0.008); mem("dark", [bx + dx, 0.1, bz], [bx + dx, 0.1, a[2]], 0.006); mem("dark", [bx + dx, -0.06, bz], [bx + dx, -0.06, a[2]], 0.006); }
    [-0.1, -0.02, 0.06, 0.14].forEach(y => mem("rail", [bx - 0.08, y, bz], [bx + 0.08, y, bz], 0.004)); BX(mY, bx - 0.09, bx + 0.09, 0.15, 0.16, bz - 0.06, bz + 0.01);
    mem("rail", [bx - 0.015, 0.16, bz - 0.02], [bx - 0.015, Y1, bz - 0.02], 0.002); mem("rail", [bx + 0.015, 0.16, bz - 0.02], [bx + 0.015, Y1, bz - 0.02], 0.002);
    for (let y = 0.18; y < Y1; y += 0.025) mem("rail", [bx - 0.015, y, bz - 0.02], [bx + 0.015, y, bz - 0.02], 0.0012); lamp(bx, 0.2, bz + 0.01, "s"); }

  /* ======================= DECK FRAME (cellar deck + main deck) ======================= */
  const HO = 0.06; // half-size of the well opening in every deck
  function deckPlate(mat, x0, x1, z0, z1, yTop, th, s) {
    const hx0 = -HO, hx1 = HO, hz0 = WZ - HO, hz1 = WZ + HO;
    if (z1 <= hz0 || z0 >= hz1) { BX(mat, x0, x1, yTop - th, yTop, z0, z1, s); return; }
    BX(mat, x0, x1, yTop - th, yTop, z0, hz0, s); BX(mat, x0, x1, yTop - th, yTop, hz1, z1, s);
    BX(mat, x0, hx0, yTop - th, yTop, hz0, hz1, s); BX(mat, hx1, x1, yTop - th, yTop, hz0, hz1, s);
  }
  const CX0 = -1.25, CX1 = 1.25, CZ0 = -0.95, CZ1 = 0.95, MX0 = -1.3, MX1 = 1.3, MZ0 = -1.0, MZ1 = 1.05;
  deckPlate(mD, CX0, CX1, CZ0, CZ1, Y1, 0.025, 8);
  deckPlate(mD, MX0, MX1, MZ0, MZ1, Y2, 0.025, 8);
  // red hull band around the cellar deck + main girders + deck columns on the jacket legs
  BX(mR, CX0 - 0.02, CX1 + 0.02, JT - 0.02, Y1, CZ1, CZ1 + 0.02, 6); BX(mR, CX0 - 0.02, CX1 + 0.02, JT - 0.02, Y1, CZ0 - 0.02, CZ0, 6);
  BX(mR, CX0 - 0.02, CX0, JT - 0.02, Y1, CZ0, CZ1, 6); BX(mR, CX1, CX1 + 0.02, JT - 0.02, Y1, CZ0, CZ1, 6);
  [0.38, -0.72].forEach(z => BX(mR, CX0, CX1, JT - 0.02, Y1 - 0.025, z - 0.035, z + 0.035, 6));
  [-0.9, -0.3, 0.3, 0.9].forEach(x => BX(mR, x - 0.035, x + 0.035, JT - 0.02, Y1 - 0.025, CZ0, CZ1, 6));
  for (let i = 0; i < 4; i++) for (let j = 0; j < 2; j++) { const p = legAt(i, j, JT); BX(mR, p[0] - 0.045, p[0] + 0.045, Y1, Y2 - 0.07, p[2] - 0.045, p[2] + 0.045, 6); CY(mJ, 0.05, 0.03, p[0], JT - 0.01, p[2], 16); }
  // main deck edge girder (red) + under-deck beam grid
  BX(mR, MX0, MX1, Y2 - 0.075, Y2 - 0.025, MZ1 - 0.02, MZ1, 6); BX(mR, MX0, MX1, Y2 - 0.075, Y2 - 0.025, MZ0, MZ0 + 0.02, 6);
  BX(mR, MX0, MX0 + 0.02, Y2 - 0.075, Y2 - 0.025, MZ0, MZ1, 6); BX(mR, MX1 - 0.02, MX1, Y2 - 0.075, Y2 - 0.025, MZ0, MZ1, 6);
  [-0.72, -0.4, -0.1, 0.38, 0.8].forEach(z => BX(mR, MX0, MX1, Y2 - 0.07, Y2 - 0.025, z - 0.018, z + 0.018, 6));
  [-0.9, -0.55, -0.3, 0.3, 0.6, 0.9].forEach(x => BX(mR, x - 0.018, x + 0.018, Y2 - 0.07, Y2 - 0.025, MZ0, MZ1, 6));
  // perimeter trusses between cellar and main deck (module support frame)
  { const tr = (a, b, n) => { for (let k = 0; k <= n; k++) { const f = k / n, x = lerp(a[0], b[0], f), z = lerp(a[1], b[1], f); mem("red", [x, Y1, z], [x, Y2 - 0.075, z], 0.011); if (k < n) { const x2 = lerp(a[0], b[0], (k + 1) / n), z2 = lerp(a[1], b[1], (k + 1) / n); mem("red", k % 2 ? [x, Y1, z] : [x, Y2 - 0.075, z], k % 2 ? [x2, Y2 - 0.075, z2] : [x2, Y1, z2], 0.008); } } };
    tr([CX0, CZ1], [CX1, CZ1], 10); tr([CX0, CZ0], [CX1, CZ0], 10); tr([CX0, CZ0], [CX0, CZ1], 8); tr([CX1, CZ0], [CX1, CZ1], 8); }
  rail(rect(CX0 + 0.01, CX1 - 0.01, CZ0 + 0.01, CZ1 - 0.01), Y1, true);
  rail([[MX0, -0.05], [MX0, MZ1], [MX1, MZ1], [MX1, MZ0], [-0.62, MZ0]], Y2, false);
  // cellar deck equipment: tanks, pumps, pig launchers, pipe racks, sumps
  hves(mCw, 0.62, Y1 + 0.085, -0.55, 0.5, 0.065, true); hves(mCw, 0.62, Y1 + 0.085, -0.25, 0.5, 0.065, true); hves(mG, -0.62, Y1 + 0.08, -0.6, 0.42, 0.06, true);
  hves(mCg, 0.7, Y1 + 0.07, 0.62, 0.36, 0.05, false); vves(mCw, -0.95, Y1, 0.55, 0.2, 0.06); vves(mCw, -0.8, Y1, 0.7, 0.16, 0.045);
  for (let i = 0; i < 6; i++) { const x = -0.6 + i * 0.12; BX(mCb, x - 0.035, x + 0.035, Y1, Y1 + 0.05, -0.15, -0.07); CY(mK, 0.02, 0.06, x, Y1 + 0.035, -0.03, 10, PI / 2); }
  for (let i = 0; i < 4; i++) { const y = Y1 + 0.17 + i * 0.022; mem("pipe", [-1.15, y, 0.05], [1.15, y, 0.05], 0.008); mem("pipe", [0.15, y, -0.9], [0.15, y, 0.85], 0.007); }
  for (let x = -1.1; x <= 1.1; x += 0.25) mem("dark", [x, Y1, 0.05], [x, Y1 + 0.24, 0.05], 0.004);
  [-0.85, -0.65].forEach(z => { hves(mY, 1.0, Y1 + 0.05, z, 0.3, 0.025, true); CY(mY, 0.04, 0.03, 0.84, Y1 + 0.05, z, 14, 0, 0, PI / 2); });
  BX(mCg, -1.15, -0.85, Y1, Y1 + 0.18, -0.9, -0.72); BX(mCb, -0.25, 0.05, Y1, Y1 + 0.14, -0.9, -0.7); BX(mCg, 0.4, 0.62, Y1, Y1 + 0.12, 0.55, 0.85);
  // lamps under the main deck edge (cellar deck) + interior
  edgeLamps(CX0 + 0.03, CX1 - 0.03, CZ0 + 0.03, CZ1 - 0.03, Y2 - 0.09, 0.17, "s");
  for (let x = -0.9; x <= 0.95; x += 0.45) for (let z = -0.6; z <= 0.7; z += 0.45) lamp(x, Y2 - 0.09, z, "s", 0.8);
  for (let i = 0; i < 4; i++) for (let j = 0; j < 2; j++) { const p = legAt(i, j, JT); lamp(p[0], JT - 0.035, p[2] + (j ? -0.05 : 0.05), "s", 1.1); }

  /* ======================= LIVING QUARTERS + HELIDECK (left-back) ======================= */
  const LX0 = -1.3, LX1 = -0.62, LZ0 = -1.0, LZ1 = -0.05, LY1 = 1.62;
  BX(mCw, LX0, LX1, Y2, LY1, LZ0, LZ1, 3);
  PL(mLQf, LX1 - LX0, LY1 - Y2, (LX0 + LX1) / 2, (Y2 + LY1) / 2, LZ1 + 0.0015, 0);
  PL(mLQs, LZ1 - LZ0, LY1 - Y2, LX0 - 0.0015, (Y2 + LY1) / 2, (LZ0 + LZ1) / 2, -PI / 2);
  PL(mLQs, LZ1 - LZ0, LY1 - Y2, LX1 + 0.0015, (Y2 + LY1) / 2, (LZ0 + LZ1) / 2, PI / 2);
  PL(mLQs, LX1 - LX0, LY1 - Y2, (LX0 + LX1) / 2, (Y2 + LY1) / 2, LZ0 - 0.0015, PI);
  for (let f = 1; f < 4; f++) { const y = Y2 + f * (LY1 - Y2) / 4 * 0.9 + 0.067; BX(mS, LX0 - 0.01, LX1, y - 0.004, y + 0.002, LZ1, LZ1 + 0.012); BX(mS, LX0 - 0.012, LX0, y - 0.004, y + 0.002, LZ0, LZ1); }
  BX(mS, LX0 - 0.01, LX1 + 0.01, LY1, LY1 + 0.02, LZ0 - 0.01, LZ1 + 0.01);
  // balcony walkway + lifeboats in orange davits on the left side
  BX(mD, LX0 - 0.07, LX0, Y2 + 0.06, Y2 + 0.07, LZ0, LZ1, 8); rail([[LX0 - 0.07, LZ0], [LX0 - 0.07, LZ1]], Y2 + 0.07, false);
  [-0.86, -0.6, -0.34].forEach(z => {
    const x = LX0 - 0.13, y = Y2 + 0.12;
    MG.add(SPH, mO, x, y, z, 0, 0, 0, 0.042, 0.03, 0.105); MG.add(SPH, mCw, x, y + 0.022, z, 0, 0, 0, 0.034, 0.022, 0.085); BC(mO, 0.03, 0.02, 0.05, x, y + 0.04, z - 0.04, 0, 8);
    for (const dz of [-0.075, 0.075]) { mem("st", [LX0 - 0.005, Y2 + 0.07, z + dz], [LX0 - 0.005, Y2 + 0.25, z + dz], 0.006); mem("st", [LX0 - 0.005, Y2 + 0.25, z + dz], [x, Y2 + 0.22, z + dz], 0.005); mem("dark", [x, Y2 + 0.22, z + dz], [x, y + 0.03, z + dz * 0.8], 0.0012); }
    lamp(LX0 - 0.02, Y2 + 0.26, z, "s"); });
  for (const z of [-0.95, -0.12]) { CY(mCw, 0.014, 0.04, LX0 - 0.03, Y2 + 0.1, z, 10, PI / 2); }
  // stair tower at the LQ front corner
  stair(-0.66, Y2, 0.0, -0.95, Y2 + 0.18, 0.0, 0.035); stair(-0.95, Y2 + 0.2, 0.04, -0.66, Y2 + 0.38, 0.04, 0.035); BX(mD, -1.0, -0.94, Y2 + 0.18, Y2 + 0.2, -0.02, 0.06, 8);
  // lamps on the LQ
  for (let x = LX0 + 0.08; x < LX1; x += 0.15) lamp(x, LY1 - 0.01, LZ1 + 0.015, "s");
  for (let z = LZ0 + 0.1; z < LZ1; z += 0.17) lamp(LX0 - 0.015, LY1 - 0.01, z, "s");
  lamp(LX1 - 0.04, Y2 + 0.12, LZ1 + 0.01, "w", 0.7);
  // helideck on top (overhanging to the left)
  const HDX = -1.13, HDY = 1.74, HDZ = -0.52, HDR = 0.37;
  { const top = new THREE.CircleGeometry(HDR, 8); MG.add(top, mHd, HDX, HDY, HDZ, -PI / 2, 0, 0);
    const rim = new THREE.CylinderGeometry(HDR * 1.005, HDR * 1.005, 0.025, 8, 1, true); MG.add(rim, mK, HDX, HDY - 0.0125, HDZ, 0, PI / 2 * 0, 0);
    const under = new THREE.CircleGeometry(HDR, 8); MG.add(under, mK, HDX, HDY - 0.025, HDZ, PI / 2, 0, 0);
    for (let k = 0; k < 8; k++) { const a = k * PI / 4, c = Math.cos(a), s = Math.sin(a), px = HDX + c * HDR * 0.85, pz = HDZ - s * HDR * 0.85;
      const bx = Math.max(LX0 + 0.03, Math.min(LX1 - 0.03, HDX + c * 0.22)), bz = Math.max(LZ0 + 0.03, Math.min(LZ1 - 0.03, HDZ - s * 0.28));
      mem("st", [px, HDY - 0.025, pz], [bx, LY1 + 0.02, bz], 0.007); mem("st", [HDX + c * HDR * 0.4, HDY - 0.025, HDZ - s * HDR * 0.4], [px, HDY - 0.025, pz], 0.006); }
    // safety net frame
    for (let k = 0; k < 24; k++) { const a = k * PI / 12, c = Math.cos(a), s = Math.sin(a); mem("dark", [HDX + c * HDR, HDY - 0.01, HDZ - s * HDR], [HDX + c * (HDR + 0.055), HDY + 0.006, HDZ - s * (HDR + 0.055)], 0.0015); }
    { const ring = []; for (let k = 0; k <= 32; k++) { const a = k * PI / 16; ring.push([HDX + Math.cos(a) * (HDR + 0.055), HDZ - Math.sin(a) * (HDR + 0.055)]); } for (let k = 0; k < 32; k++) mem("dark", [ring[k][0], HDY + 0.006, ring[k][1]], [ring[k + 1][0], HDY + 0.006, ring[k + 1][1]], 0.0015); }
    for (let k = 0; k < 24; k++) { const a = k * PI / 12 + 0.13; lamp(HDX + Math.cos(a) * (HDR - 0.008), HDY + 0.004, HDZ - Math.sin(a) * (HDR - 0.008), "g"); }
    [0.4, 2.0, 3.6, 5.2].forEach(a => lamp(HDX + Math.cos(a) * (HDR + 0.03), HDY + 0.02, HDZ - Math.sin(a) * (HDR + 0.03), "w", 0.8));
    stair(LX1 - 0.04, LY1 + 0.02, -0.15, LX1 - 0.04 - 0.0001, HDY - 0.005, -0.3, 0.03);
    // windsock mast + radio mast on the LQ back corner
    mem("st", [LX1 - 0.02, LY1, LZ0 + 0.02], [LX1 - 0.02, 2.25, LZ0 + 0.02], 0.008);
    for (let y = 1.7; y < 2.24; y += 0.09) { mem("st", [LX1 - 0.05, y, LZ0 + 0.02], [LX1 + 0.01, y, LZ0 + 0.02], 0.003); }
    CY(mCw, 0.022, 0.012, LX1 - 0.02, 2.05, LZ0 + 0.045, 12, PI / 2); CY(mCw, 0.03, 0.012, LX1 - 0.045, 1.92, LZ0 + 0.02, 12, 0, 0, PI / 2);
    blink(LX1 - 0.02, 2.26, LZ0 + 0.02, 0.4, 1.1); lamp(LX1 - 0.02, 2.1, LZ0 + 0.02, "r", 0.7);
    // roof units under the helideck
    BX(mK, -1.2, -1.0, LY1 + 0.02, LY1 + 0.08, -0.85, -0.7); BX(mCg, -0.9, -0.7, LY1 + 0.02, LY1 + 0.07, -0.3, -0.12);
  }
  // helicopter (own group: rotor + tail rotor spin)
  const HELI = new THREE.Group(); HELI.position.set(HDX + 0.01, HDY, HDZ + 0.01); HELI.rotation.y = -PI / 4; G.add(HELI);
  let ROTOR, TROT;
  { const hm = merger(), stripe = S({ color: 0x1f5596, metalness: 0.3, roughness: 0.3 });
    hm.add(SPH, mHb, 0, 0.07, 0, 0, 0, 0, 0.13, 0.05, 0.048); hm.add(SPH, mHb, -0.06, 0.08, 0, 0, 0, 0, 0.09, 0.045, 0.044);
    hm.add(SPH, mGl, 0.085, 0.082, 0, 0, 0, -0.35, 0.05, 0.03, 0.04);
    hm.add(bxG(0.13, 0.012, 0.098, 4), stripe, -0.01, 0.055, 0);
    hm.add(new THREE.CylinderGeometry(0.012, 0.026, 0.22, 10), mHb, -0.24, 0.085, 0, 0, 0, PI / 2);
    hm.add(bxG(0.05, 0.06, 0.007, 4), stripe, -0.35, 0.115, 0, 0, 0, 0.35); hm.add(bxG(0.012, 0.004, 0.09, 4), mHb, -0.32, 0.085, 0);
    hm.add(bxG(0.08, 0.03, 0.05, 4), mHb, -0.03, 0.12, 0); hm.add(new THREE.CylinderGeometry(0.006, 0.008, 0.03, 8), mK, 0, 0.145, 0);
    for (const z of [-1, 1]) { hm.add(SPH, mHb, -0.02, 0.035, z * 0.05, 0, 0, 0, 0.04, 0.018, 0.014); hm.add(new THREE.CylinderGeometry(0.012, 0.012, 0.008, 10), mK, -0.02, 0.012, z * 0.055, PI / 2); }
    hm.add(new THREE.CylinderGeometry(0.009, 0.009, 0.007, 10), mK, 0.08, 0.01, 0, PI / 2);
    for (const z of [-1, 1]) hm.add(bxG(0.06, 0.022, 0.003, 4), mGl, 0.0, 0.08, z * 0.047);
    hm.flush(HELI);
    ROTOR = new THREE.Group(); ROTOR.position.set(0, 0.162, 0); HELI.add(ROTOR);
    const bl = new THREE.BoxGeometry(0.21, 0.0025, 0.014); bl.translate(0.105, 0, 0); const rm = merger(); for (let i = 0; i < 5; i++) rm.add(bl, mK, 0, 0, 0, 0, i * PI * 2 / 5, 0); rm.add(new THREE.CylinderGeometry(0.012, 0.012, 0.01, 10), mK, 0, 0, 0); rm.flush(ROTOR);
    TROT = new THREE.Group(); TROT.position.set(-0.355, 0.12, 0.009); HELI.add(TROT); const tm2 = merger(); const tb = new THREE.BoxGeometry(0.003, 0.07, 0.008); tm2.add(tb, mK, 0, 0, 0); tm2.add(tb, mK, 0, 0, 0, PI / 2, 0, 0, 1, 1, 1); tm2.flush(TROT);
    // rotation axis of the tail rotor is local z
    const bk = blink(-0.08, 0.135, 0, 0.3, 1.3, HELI); bk.scale.setScalar(0.6);
  }

  /* ======================= PIPE DECK + CATWALK (front-left, kept low & open) ======================= */
  for (const zc of [0.22, 0.38, 0.86]) { for (const x of [-1.0, -0.78, -0.58]) BX(mK, x - 0.01, x + 0.01, Y2, Y2 + 0.012, zc - 0.07, zc + 0.07);
    for (let r = 0; r < 3; r++) for (let c = 0; c < 6 - r; c++) { const z = zc - 0.055 + c * 0.0135 + r * 0.007, y = Y2 + 0.019 + r * 0.0118; mem("pipe", [-1.04, y, z], [-0.54, y, z], 0.0058); }
    for (const x of [-1.03, -0.55]) for (const dz of [-0.07, 0.07]) mem("dark", [x, Y2, zc + dz], [x, Y2 + 0.06, zc + dz], 0.004); }
  // catwalk machine on the main deck, pipe ramp up to the V-door
  BX(mY, -1.02, -0.62, Y2, Y2 + 0.04, WZ - 0.04, WZ + 0.04, 6); BX(mK, -1.0, -0.64, Y2 + 0.04, Y2 + 0.046, WZ - 0.015, WZ + 0.015);
  { const a = [-0.64, Y2 + 0.04], b = [-0.34, DY0]; for (const dz of [-0.035, 0.035]) mem("dark", [a[0], a[1], WZ + dz], [b[0], b[1], WZ + dz], 0.006);
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]), ang = Math.atan2(b[1] - a[1], b[0] - a[0]); MG.add(bxG(L, 0.006, 0.06, 6), mD, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2, WZ, 0, 0, ang);
    for (let k = 1; k < 4; k++) { const f = k / 4, x = lerp(a[0], b[0], f); mem("dark", [x, Y2, WZ], [x, lerp(a[1], b[1], f) - 0.003, WZ], 0.005); }
    mem("pipe", [-0.9, Y2 + 0.053, WZ], [-0.4, DY0 - 0.035, WZ], 0.006); }
  lamp(-0.62, Y2 + 0.06, WZ + 0.06, "s"); lamp(-1.02, Y2 + 0.06, WZ - 0.06, "s");

  /* ======================= MUD MODULE + UTILITY / POWER MODULE (centre-back) ======================= */
  BX(mCg, -0.5, 0.42, Y2, 1.2, -0.26, 0.28, 3);
  PL(mMw, 0.92, 0.25, -0.04, Y2 + 0.125, 0.2815, 0, 0.3);
  BX(mD, -0.52, 0.44, 1.2, 1.212, -0.28, 0.3, 8); rail(rect(-0.52, 0.44, -0.28, 0.28), 1.212, true);
  for (let i = 0; i < 4; i++) vves(mCw, -0.4 + i * 0.12, 1.212, -0.12, 0.08, 0.04);
  for (let k = 0; k < 4; k++) mem("pipe", [-0.48, 1.235 + k * 0.016, 0.1], [0.4, 1.235 + k * 0.016, 0.1], 0.006);
  BX(mCg, -0.6, 0.42, Y2, Y3, -1.0, -0.3, 3); PL(mMw, 1.02, Y3 - Y2, -0.09, (Y2 + Y3) / 2, -0.2985, 0, 0.3); PL(mMw, 1.02, Y3 - Y2, -0.09, (Y2 + Y3) / 2, -1.0015, PI, 0.3);
  BX(mCw, -0.55, 0.36, Y3, 1.55, -0.98, -0.42, 3); PL(mMw, 0.91, 1.55 - Y3, -0.095, (Y3 + 1.55) / 2, -0.4185, 0, 0.3); PL(mMw, 0.91, 1.55 - Y3, -0.095, (Y3 + 1.55) / 2, -0.9815, PI, 0.3);
  BX(mD, -0.6, 0.42, Y3, Y3 + 0.012, -0.42, -0.3, 8); rail([[-0.6, -0.3], [0.42, -0.3]], Y3 + 0.012, false);
  BX(mS, -0.57, 0.38, 1.55, 1.565, -1.0, -0.4); rail(rect(-0.57, 0.38, -1.0, -0.4), 1.565, true);
  BX(mK, -0.45, -0.25, 1.565, 1.63, -0.9, -0.7); BX(mK, -0.15, 0.05, 1.565, 1.62, -0.9, -0.72); BX(mCg, 0.1, 0.3, 1.565, 1.64, -0.62, -0.47);
  for (let i = 0; i < 3; i++) CY(mK, 0.03, 0.01, -0.4 + i * 0.07, 1.635, -0.8, 14);
  stair(0.36, Y3 + 0.012, -0.36, 0.06, 1.565, -0.36, 0.035);
  // cable trays along the module walls
  for (const y of [Y3 - 0.04, Y3 - 0.06]) BX(mK, -0.6, 0.42, y, y + 0.006, -0.29, -0.275);
  // lattice telecom tower on the utility roof
  { const tx = 0.25, tz = -0.88, y0 = 1.565, y1 = 2.3, w = t => lerp(0.04, 0.012, (t - y0) / (y1 - y0)); const c4 = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
    for (let i = 0; i < 4; i++) mem("st", [tx + c4[i][0] * w(y0), y0, tz + c4[i][1] * w(y0)], [tx + c4[i][0] * w(y1), y1, tz + c4[i][1] * w(y1)], 0.004);
    for (let k = 0; k < 8; k++) { const ya = lerp(y0, y1, k / 8), yb = lerp(y0, y1, (k + 1) / 8); for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; mem("st", [tx + c4[i][0] * w(ya), ya, tz + c4[i][1] * w(ya)], [tx + c4[j][0] * w(yb), yb, tz + c4[j][1] * w(yb)], 0.0018); mem("st", [tx + c4[i][0] * w(yb), yb, tz + c4[i][1] * w(yb)], [tx + c4[j][0] * w(yb), yb, tz + c4[j][1] * w(yb)], 0.0018); } }
    CY(mCw, 0.03, 0.012, tx + 0.04, 2.0, tz, 14, 0, 0, PI / 2); CY(mCw, 0.025, 0.01, tx, 2.12, tz + 0.035, 14, PI / 2); mem("st", [tx, y1, tz], [tx, y1 + 0.08, tz], 0.003);
    blink(tx, y1 + 0.09, tz, 0.7, 1.0); lamp(tx, 1.95, tz, "r", 0.7); }
  // lamps on module walls / roofs
  for (let x = -0.55; x < 0.42; x += 0.14) { lamp(x, Y3 - 0.025, -0.29, "s"); lamp(x, 1.545, -0.41, "s"); lamp(x, 1.2, 0.29, "s"); lamp(x + 0.05, 1.55, -0.99, "s", 0.9); }
  lamp(-0.5, 1.23, -0.27, "w", 0.7);

  /* ======================= PROCESS AREA (right side, 3 levels) ======================= */
  const PX0 = 0.44, PX1 = 1.3, PZ0 = -1.0, PZ1 = 0.55;
  [0.45, 0.87, 1.28].forEach(x => [-0.98, -0.5, 0.05, 0.53].forEach(z => BX(mS, x - 0.016, x + 0.016, Y2, Y3, z - 0.016, z + 0.016)));
  BX(mD, PX0, PX1, Y3 - 0.012, Y3, PZ0, PZ1, 8); BX(mS, PX0, PX1, Y3 - 0.045, Y3 - 0.012, PZ1 - 0.015, PZ1, 6); BX(mS, PX1 - 0.015, PX1, Y3 - 0.045, Y3 - 0.012, PZ0, PZ1, 6); BX(mS, PX0, PX1, Y3 - 0.045, Y3 - 0.012, PZ0, PZ0 + 0.015, 6);
  rail([[PX0, PZ1], [PX1, PZ1], [PX1, PZ0], [PX0 + 0.0, PZ0]], Y3, false);
  // level 1 (main deck): separators, compressors, pumps, manifolds
  hves(mCw, 0.86, Y2 + 0.11, -0.22, 0.66, 0.085, true); hves(mCw, 0.86, Y2 + 0.1, 0.25, 0.5, 0.07, true);
  BX(mCb, 0.5, 0.84, Y2, Y2 + 0.2, -0.96, -0.68, 3); BX(mCb, 0.92, 1.24, Y2, Y2 + 0.18, -0.96, -0.68, 3); PL(mMw, 0.34, 0.2, 0.67, Y2 + 0.1, -0.6785, 0, 0.3);
  for (let i = 0; i < 5; i++) { const x = 0.55 + i * 0.15; BX(mK, x - 0.03, x + 0.03, Y2, Y2 + 0.05, -0.55, -0.44); CY(mY, 0.018, 0.07, x, Y2 + 0.07, -0.5, 10, PI / 2); }
  for (let k = 0; k < 6; k++) { const y = Y2 + 0.24 - k * 0.018; mem("pipe", [PX0 + 0.02, y, 0.02 - k * 0.003], [PX1 - 0.02, y, 0.02 - k * 0.003], 0.007 + (k % 3) * 0.002); }
  for (let k = 0; k < 4; k++) { const x = 0.5 + k * 0.022; mem("pipe", [x, Y2 + 0.02, 0.5], [x, Y2 + 0.02, -0.4], 0.007); mem("pipe", [x, Y2 + 0.02, 0.5], [x, Y3 - 0.05, 0.5], 0.007); }
  [0.55, 0.7, 1.0, 1.15].forEach(x => { mem("pipe", [x, Y2 + 0.11 + 0.08, -0.22], [x, Y3 - 0.02, -0.22], 0.008); mem("pipe", [x, Y2 + 0.17, 0.25], [x, Y3 - 0.02, 0.25], 0.007); });
  // level 2 (upper deck): turbines + exhaust stacks, coolers, columns, control room
  BX(mCw, 0.52, 0.94, Y3, Y3 + 0.17, -0.97, -0.76, 3); BX(mCw, 0.52, 0.94, Y3, Y3 + 0.17, -0.71, -0.5, 3);
  PL(mMw, 0.42, 0.17, 0.73, Y3 + 0.085, -0.4985, 0, 0.3);
  const STK = [[1.03, -0.9, 2.08], [1.15, -0.9, 2.02], [1.03, -0.6, 2.05], [1.15, -0.6, 1.98]];
  STK.forEach((s, i) => { BX(mCg, 0.94, s[0] + 0.03, Y3 + 0.07, Y3 + 0.15, s[1] - 0.03, s[1] + 0.03); CY(mCg, 0.04, 0.1, s[0], Y3 + 0.1, s[1], 12);
    CY(mCg, 0.03, s[2] - Y3 - 0.15, s[0], (Y3 + 0.15 + s[2]) / 2, s[1], 14); CY(mK, 0.033, 0.08, s[0], s[2] - 0.04, s[1], 14); CY(mR, 0.032, 0.03, s[0], s[2] - 0.12, s[1], 14);
    for (let y = Y3 + 0.3; y < s[2] - 0.1; y += 0.18) CY(mK, 0.034, 0.008, s[0], y, s[1], 14); lamp(s[0] + 0.035, s[2] - 0.02, s[1], "r", 0.8); });
  mem("st", [0.97, Y3, -0.75], [0.97, 1.9, -0.75], 0.009); mem("st", [1.21, Y3, -0.75], [1.21, 1.9, -0.75], 0.009); mem("st", [0.97, 1.9, -0.75], [1.21, 1.9, -0.75], 0.006);
  for (const s of STK) mem("st", [s[0], 1.9, s[1]], [s[0], 1.9, -0.75], 0.004);
  // fin-fan coolers
  BX(mS, 0.5, 1.25, Y3 + 0.14, Y3 + 0.17, -0.42, -0.08); for (let i = 0; i < 4; i++) for (let j = 0; j < 2; j++) { const x = 0.6 + i * 0.18, z = -0.33 + j * 0.16; CY(mK, 0.065, 0.012, x, Y3 + 0.176, z, 18); CY(mS, 0.01, 0.02, x, Y3 + 0.19, z, 8); }
  [[0.5, -0.42], [1.25, -0.42], [0.5, -0.08], [1.25, -0.08], [0.875, -0.42], [0.875, -0.08]].forEach(p => BX(mS, p[0] - 0.01, p[0] + 0.01, Y3, Y3 + 0.14, p[1] - 0.01, p[1] + 0.01));
  rail(rect(0.5, 1.25, -0.42, -0.08), Y3 + 0.17, true);
  // columns / scrubbers
  vves(mCw, 0.58, Y3, 0.2, 0.42, 0.05); vves(mCw, 0.72, Y3, 0.22, 0.3, 0.042); vves(mY, 0.58, Y3, 0.4, 0.22, 0.035); vves(mCw, 0.86, Y3, 0.35, 0.55, 0.035);
  for (const v of [[0.58, 0.2, 0.42], [0.86, 0.35, 0.55]]) { for (let y = Y3 + 0.1; y < Y3 + v[2]; y += 0.12) { const r = v[0] === 0.58 ? 0.05 : 0.035; rail([[v[0] - r - 0.02, v[1] - r - 0.02], [v[0] + r + 0.02, v[1] - r - 0.02], [v[0] + r + 0.02, v[1] + r + 0.02], [v[0] - r - 0.02, v[1] + r + 0.02]], y, true, 0.025); BX(mD, v[0] - r - 0.02, v[0] + r + 0.02, y - 0.005, y, v[1] - r - 0.02, v[1] - r, 8); }
    mem("rail", [v[0] - 0.06, Y3, v[1] - 0.075], [v[0] - 0.06, Y3 + v[2], v[1] - 0.075], 0.002); }
  mem("pipe", [0.58, Y3 + 0.42, 0.2], [0.58, Y3 + 0.5, 0.2], 0.007); mem("pipe", [0.58, Y3 + 0.5, 0.2], [0.86, Y3 + 0.5, 0.2], 0.007);
  // control room (front-right top)
  BX(mCw, 0.98, 1.27, Y3, Y3 + 0.16, 0.26, 0.52, 3); PL(mMw, 0.29, 0.16, 1.125, Y3 + 0.08, 0.5215, 0, 0.3); PL(mMw, 0.26, 0.16, 0.9785, Y3 + 0.08, 0.39, -PI / 2, 0.3);
  BX(mS, 0.97, 1.28, Y3 + 0.16, Y3 + 0.172, 0.25, 0.53);
  // stair tower (cellar -> main -> upper) on the front-right
  stair(1.24, Y1, 0.42, 1.24, Y1 + 0.165, 0.12, 0.035); stair(1.2, Y1 + 0.165, 0.12, 1.2, Y2, 0.42, 0.035); stair(1.24, Y2, 0.5, 1.24, Y2 + 0.16, 0.2, 0.035); stair(1.2, Y2 + 0.16, 0.2, 1.2, Y3, 0.5, 0.035);
  // lamps on the process area
  edgeLamps(PX0 + 0.01, PX1 - 0.01, PZ0 + 0.01, PZ1 - 0.01, Y3 - 0.06, 0.14, "s");
  edgeLamps(PX0, PX1, PZ0, PZ1, Y3 + 0.045, 0.2, "s", (x, z) => x < 0.5);
  for (let x = 0.55; x < 1.25; x += 0.17) { lamp(x, Y3 + 0.185, -0.42, "s"); lamp(x, Y3 + 0.185, -0.08, "s"); }
  [[0.58, 0.2, 0.42], [0.86, 0.35, 0.55], [0.72, 0.22, 0.3]].forEach(v => { for (let y = Y3 + 0.12; y < Y3 + v[2]; y += 0.12) lamp(v[0] - 0.06, y + 0.03, v[1] - 0.06, "s"); });
  lamp(0.95, Y3 + 0.18, -0.6, "w", 0.8); lamp(1.29, Y3 + 0.2, 0.0, "w", 0.8);

  /* ======================= FRONT-RIGHT DECK: containers, tanks ======================= */
  const CONT = [[mCb, 0.52, 0.7], [mO, 0.52, 0.8], [mG, 0.75, 0.7], [mCw, 0.75, 0.8], [mR, 0.52, 0.95]];
  CONT.forEach(c => BX(c[0], c[1], c[1] + 0.2, Y2, Y2 + 0.08, c[2] - 0.04, c[2] + 0.04, 4)); BX(mCb, 0.55, 0.75, Y2 + 0.08, Y2 + 0.16, 0.66, 0.74, 4); BX(mY, 0.98, 1.06, Y2, Y2 + 0.06, 0.95, 1.02, 6);
  vves(mCw, 0.98, Y2, 0.62, 0.14, 0.04); vves(mCw, 1.06, Y2, 0.62, 0.14, 0.04);
  for (let x = 0.5; x < 1.25; x += 0.25) lamp(x, Y2 + 0.07, 1.04, "s");

  /* ======================= DRILLING: substructure, drill floor, derrick ======================= */
  const FX0 = -0.34, FX1 = 0.42, FZ0 = 0.3, FZ1 = 0.98;
  // substructure (red box frame)
  { const xs = [FX0 + 0.02, -0.1, 0.12, FX1 - 0.02], zs = [FZ0 + 0.02, 0.5, 0.76, FZ1 - 0.02];
    for (const x of [xs[0], xs[3]]) for (const z of zs) BX(mR, x - 0.022, x + 0.022, Y2, DY0 - 0.03, z - 0.022, z + 0.022, 6);
    for (const x of [xs[1], xs[2]]) for (const z of [zs[0], zs[3]]) BX(mR, x - 0.022, x + 0.022, Y2, DY0 - 0.03, z - 0.022, z + 0.022, 6);
    const yb = [Y2 + 0.02, (Y2 + DY0) / 2, DY0 - 0.05];
    for (const z of [zs[0], zs[3]]) for (let i = 0; i < 3; i++) { mem("red", [xs[i], yb[0], z], [xs[i + 1], yb[1], z], 0.008); mem("red", [xs[i + 1], yb[0], z], [xs[i], yb[1], z], 0.008); mem("red", [xs[i], yb[1], z], [xs[i + 1], yb[2], z], 0.008); mem("red", [xs[i + 1], yb[1], z], [xs[i], yb[2], z], 0.008); mem("red", [xs[i], yb[1], z], [xs[i + 1], yb[1], z], 0.008); }
    for (const x of [xs[0], xs[3]]) for (let i = 0; i < 3; i++) { mem("red", [x, yb[0], zs[i]], [x, yb[1], zs[i + 1]], 0.008); mem("red", [x, yb[1], zs[i]], [x, yb[2], zs[i + 1]], 0.008); mem("red", [x, yb[1], zs[i]], [x, yb[1], zs[i + 1]], 0.008); }
    // drill floor girders
    BX(mR, FX0, FX1, DY0 - 0.055, DY0 - 0.02, FZ0, FZ0 + 0.03, 6); BX(mR, FX0, FX1, DY0 - 0.055, DY0 - 0.02, FZ1 - 0.03, FZ1, 6); BX(mR, FX0, FX0 + 0.03, DY0 - 0.055, DY0 - 0.02, FZ0, FZ1, 6); BX(mR, FX1 - 0.03, FX1, DY0 - 0.055, DY0 - 0.02, FZ0, FZ1, 6);
    [-0.13, 0.13].forEach(x => BX(mR, x - 0.015, x + 0.015, DY0 - 0.055, DY0 - 0.02, FZ0, FZ1, 6)); [0.45, 0.78].forEach(z => BX(mR, FX0, FX1, DY0 - 0.055, DY0 - 0.02, z - 0.015, z + 0.015, 6));
    // diverter housing area kept clear; lamps under the drill floor
    lamp(-0.2, DY0 - 0.07, 0.95, "s"); lamp(0.3, DY0 - 0.07, 0.95, "s"); lamp(-0.3, DY0 - 0.07, 0.4, "s"); }
  // drill floor plate (with the well hole) + kick plates + railings
  { const hx = 0.05; BX(mD, FX0, FX1, DY0 - 0.02, DY0, FZ0, WZ - hx, 10); BX(mD, FX0, FX1, DY0 - 0.02, DY0, WZ + hx, FZ1, 10); BX(mD, FX0, -hx, DY0 - 0.02, DY0, WZ - hx, WZ + hx, 10); BX(mD, hx, FX1, DY0 - 0.02, DY0, WZ - hx, WZ + hx, 10);
    rail([[FX0, 0.7], [FX0, FZ1], [FX1, FZ1], [FX1, FZ0], [FX0, FZ0], [FX0, 0.53]], DY0, false); }
  // rotary table (hole at the well) + master bushing + slips
  { const rt = new THREE.RingGeometry(0.034, 0.078, 28, 1); MG.add(rt, mK, 0, DY0 + 0.005, WZ, -PI / 2, 0, 0);
    MG.add(new THREE.CylinderGeometry(0.078, 0.08, 0.017, 28, 1, true), mK, 0, DY0 - 0.0035, WZ); MG.add(new THREE.CylinderGeometry(0.034, 0.034, 0.016, 20, 1, true), mK, 0, DY0 - 0.003, WZ);
    MG.add(new THREE.RingGeometry(0.078, 0.092, 28, 1), mY, 0, DY0 + 0.0025, WZ, -PI / 2, 0, 0);
    for (let k = 0; k < 4; k++) { const a = k * PI / 2 + PI / 4; BC(mY, 0.022, 0.008, 0.012, Math.cos(a) * 0.052, DY0 + 0.009, WZ + Math.sin(a) * 0.052, -a); }
    for (let k = 0; k < 3; k++) { const a = k * PI * 2 / 3; BC(mK, 0.012, 0.018, 0.01, Math.cos(a) * 0.016, DY0 + 0.012, WZ + Math.sin(a) * 0.016, -a); } }
  // mousehole with a joint standing in it
  CY(mK, 0.014, 0.012, -0.1, DY0 + 0.006, 0.76, 14); CY(mY, 0.016, 0.004, -0.1, DY0 + 0.013, 0.76, 14); mem("stand", [-0.1, DY0, 0.76], [-0.1, DY0 + 0.16, 0.76], 0.0035); CY(mP, 0.0048, 0.018, -0.1, DY0 + 0.15, 0.76, 10);
  // iron roughneck (parked right of the well)
  { const x = 0.15, z = 0.74; BX(mK, x - 0.02, x + 0.07, DY0, DY0 + 0.012, z - 0.02, z + 0.02); BX(mY, x - 0.015, x + 0.015, DY0, DY0 + 0.13, z - 0.02, z + 0.02); BX(mY, x - 0.065, x - 0.005, DY0 + 0.07, DY0 + 0.09, z - 0.012, z + 0.012);
    BX(mK, x - 0.09, x - 0.05, DY0 + 0.025, DY0 + 0.1, z - 0.03, z + 0.03); BX(mY, x - 0.095, x - 0.045, DY0 + 0.04, DY0 + 0.055, z - 0.035, z + 0.035); CY(mK, 0.012, 0.02, x - 0.07, DY0 + 0.11, z, 12); mem("dark", [x, DY0 + 0.13, z], [x + 0.1, DY0 + 0.01, z + 0.05], 0.004); }
  // column racker (pipe handling arm) at the back-left
  { const x = -0.18, z = 0.47; BX(mY, x - 0.02, x + 0.02, DY0, DY0 + 0.62, z - 0.02, z + 0.02); BX(mK, x - 0.03, x + 0.03, DY0 + 0.3, DY0 + 0.36, z - 0.03, z + 0.03);
    mem("dark", [x, DY0 + 0.33, z], [-0.08, DY0 + 0.33, 0.53], 0.008); mem("dark", [x, DY0 + 0.35, z], [-0.08, DY0 + 0.35, 0.53], 0.006); BX(mY, -0.095, -0.065, DY0 + 0.31, DY0 + 0.37, 0.515, 0.545);
    mem("dark", [x, DY0 + 0.1, z], [-0.1, DY0 + 0.1, 0.5], 0.006); BX(mY, -0.11, -0.08, DY0 + 0.09, DY0 + 0.115, 0.49, 0.515); mem("st", [x, DY0 + 0.62, z], [x, DY0 + 0.62, 0.4], 0.005); }
  // setback: pipe stands leaning to the fingerboard
  const yRB = DY0 + 0.86;
  { const zf = [0.425, 0.45, 0.475], zt = [0.5, 0.52, 0.54];
    for (const sx of [-1, 1]) for (let j = 0; j < 6; j++) for (let r = 0; r < 3; r++) { if (sx < 0 && j > 4) continue; if (rr() < 0.12) continue; const x = sx * (0.045 + j * 0.02); mem("stand", [x, DY0 + 0.004, zf[r]], [x * 1.03, yRB + 0.045, zt[r]], 0.0032); for (const ty of [0.29, 0.58]) CY(mP, 0.0042, 0.012, lerp(x, x * 1.03, ty), lerp(DY0, yRB + 0.045, ty), lerp(zf[r], zt[r], ty), 8); CY(mK, 0.0048, 0.01, x, DY0 + 0.005, zf[r], 8); }
    BX(mK, -0.15, 0.16, DY0, DY0 + 0.004, 0.41, 0.49, 6); }
  // driller's cabin with lit consoles (right-back)
  { const x0 = 0.24, x1 = 0.41, z0 = 0.31, z1 = 0.5, y1 = DY0 + 0.12;
    BX(mCw, x1 - 0.01, x1, DY0, y1, z0, z1); BX(mCw, x0, x1, DY0, y1, z0, z0 + 0.01); BX(mCw, x0, x1, y1, y1 + 0.012, z0, z1); BX(mCw, x0, x0 + 0.01, DY0, DY0 + 0.035, z0, z1); BX(mCw, x0, x1, DY0, DY0 + 0.035, z1 - 0.01, z1);
    for (const z of [z0 + 0.06, z0 + 0.12]) BX(mK, x0, x0 + 0.008, DY0 + 0.035, y1, z - 0.004, z + 0.004); BX(mK, x0 + 0.06, x0 + 0.068, DY0 + 0.035, y1, z1 - 0.008, z1);
    PL(mGl, z1 - z0 - 0.01, y1 - DY0 - 0.035, x0 + 0.004, DY0 + 0.0775, (z0 + z1) / 2 + 0.005, -PI / 2); PL(mGl, x1 - x0 - 0.01, y1 - DY0 - 0.035, (x0 + x1) / 2, DY0 + 0.0775, z1 - 0.004, 0);
    BX(mK, x0 + 0.03, x0 + 0.07, DY0, DY0 + 0.05, z0 + 0.03, z1 - 0.03); MG.add(bxG(0.03, 0.035, 0.12, 1), LC, x0 + 0.05, DY0 + 0.07, (z0 + z1) / 2, 0, 0, 0.35);
    BX(mK, x0 + 0.09, x0 + 0.12, DY0, DY0 + 0.04, 0.38, 0.42); BX(mK, x0 + 0.115, x0 + 0.125, DY0 + 0.04, DY0 + 0.075, 0.38, 0.42);
    lamp(x0 + 0.1, y1 - 0.008, 0.4, "s", 0.5); lamp(x0 + 0.01, y1 + 0.02, z1 + 0.005, "w", 0.6); }
  // drawworks (front-right) + fast line to the crown
  { const x0 = 0.25, x1 = 0.4, z0 = 0.62, z1 = 0.93; BX(mK, x0, x1, DY0, DY0 + 0.018, z0, z1); CY(mK, 0.04, 0.16, 0.32, DY0 + 0.065, 0.775, 22, PI / 2); CY(mY, 0.05, 0.012, 0.32, DY0 + 0.065, 0.69, 22, PI / 2); CY(mY, 0.05, 0.012, 0.32, DY0 + 0.065, 0.86, 22, PI / 2);
    BX(mCb, x0 + 0.01, x1 - 0.01, DY0 + 0.018, DY0 + 0.1, z0, z0 + 0.06); BX(mCb, x0 + 0.01, x1 - 0.01, DY0 + 0.018, DY0 + 0.1, z1 - 0.06, z1); CY(mY, 0.022, 0.07, 0.32, DY0 + 0.06, z1 + 0.01, 14, PI / 2);
    BX(mY, x0, x1, DY0 + 0.1, DY0 + 0.11, z0, z0 + 0.06); BX(mY, x0, x1, DY0 + 0.1, DY0 + 0.11, z1 - 0.06, z1);
    mem("dark", [0.3, DY0 + 0.105, 0.77], [0.03, DY1 - 0.01, WZ + 0.02], 0.0022); }
  // stairs from the main deck up to the drill floor (front) + standpipe manifold
  stair(0.25, Y2, 1.015, -0.2, DY0, 1.015, 0.04); BX(mD, -0.3, -0.18, DY0 - 0.012, DY0, FZ1, 1.04, 8); rail([[-0.3, 1.04], [-0.18, 1.04]], DY0, false);
  for (let k = 0; k < 3; k++) mem("pipe", [0.2 + k * 0.02, DY0, 0.96], [0.2 + k * 0.02, DY0 + 0.08, 0.96], 0.006); mem("pipe", [0.2, DY0 + 0.08, 0.96], [0.24, DY0 + 0.08, 0.96], 0.006);
  BX(mY, -0.3, -0.24, DY0, DY0 + 0.04, 0.88, 0.95); BX(mCb, -0.3, -0.22, DY0, DY0 + 0.05, 0.33, 0.4); CY(mY, 0.018, 0.04, -0.27, DY0 + 0.07, 0.37, 12, PI / 2);

  // ---- derrick ----
  const hw = y => lerp(0.22, 0.065, (y - DY0) / (DY1 - DY0));
  const DC = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
  const DP = (i, y) => [DC[i][0] * hw(y), y, WZ + DC[i][1] * hw(y)];
  const NB = 12;
  for (let i = 0; i < 4; i++) { const c = DC[i], o = 0.02, off = [[0, 0], [-c[0] * o, 0], [0, -c[1] * o], [-c[0] * o, -c[1] * o]];
    const ch = (q, y) => { const p = DP(i, y); return [p[0] + q[0], y, p[2] + q[1]]; };
    off.forEach(q => mem("st", ch(q, DY0), ch(q, DY1), 0.0045));
    const nl = 44; for (let k = 0; k < nl; k++) { const y0 = lerp(DY0, DY1, k / nl), y1 = lerp(DY0, DY1, (k + 1) / nl); mem("st", ch(off[k % 2 ? 0 : 1], y0), ch(off[k % 2 ? 1 : 0], y1), 0.0016); mem("st", ch(off[k % 2 ? 0 : 2], y0), ch(off[k % 2 ? 2 : 0], y1), 0.0016); }
    BX(mR, DP(i, DY0)[0] - 0.035 - c[0] * -0.0, DP(i, DY0)[0] + 0.035, DY0, DY0 + 0.025, DP(i, DY0)[2] - 0.035, DP(i, DY0)[2] + 0.035); }
  for (let k = 0; k <= NB; k++) { const y = lerp(DY0, DY1, k / NB); for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; if (k === 0) continue; if ((i === 3 && k < 3) || (i === 2 && k < 2)) continue; mem("st", DP(i, y), DP(j, y), k === 3 && i === 3 ? 0.006 : 0.0038); } }
  for (let k = 0; k < NB; k++) { const y0 = lerp(DY0, DY1, k / NB), y1 = lerp(DY0, DY1, (k + 1) / NB); for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; if ((i === 3 && k < 3) || (i === 2 && k < 2)) continue; mem("st", DP(i, y0), DP(j, y1), 0.0028); mem("st", DP(j, y0), DP(i, y1), 0.0028); }
  }
  // V-door hood
  { const y = lerp(DY0, DY1, 3 / NB); BX(mS, -hw(y) - 0.02, -hw(y) + 0.01, y - 0.01, y + 0.01, WZ - hw(y), WZ + hw(y)); }
  // top-drive guide rails (on the +x side of the well)
  for (const dz of [-0.022, 0.022]) mem("dark", [0.058, DY0 + 0.12, WZ + dz], [0.058, DY1 - 0.06, WZ + dz], 0.004);
  for (let y = DY0 + 0.3; y < DY1 - 0.05; y += 0.2) for (const dz of [-0.022, 0.022]) mem("st", [0.058, y, WZ + dz], [hw(y), y, WZ + dz * 3], 0.0025);
  // fingerboard + monkey board
  { const zb = WZ - hw(yRB); BX(mD, -0.14, 0.15, yRB - 0.006, yRB, zb - 0.03, zb + 0.004, 10); rail([[-0.14, zb - 0.03], [0.15, zb - 0.03]], yRB, false, 0.03);
    for (let j = 0; j <= 6; j++) for (const sx of [-1, 1]) { const x = sx * (0.035 + j * 0.02); mem("dark", [x, yRB + 0.03, zb], [x, yRB + 0.03, 0.556], 0.0022); }
    mem("dark", [-0.16, yRB + 0.03, 0.556], [0.16, yRB + 0.03, 0.556], 0.003); mem("dark", [-0.16, yRB + 0.03, zb], [0.16, yRB + 0.03, zb], 0.003);
    lamp(0.0, yRB + 0.06, zb - 0.01, "w", 0.7); }
  // crown, gin pole, aviation lights
  BX(mS, -0.11, 0.11, DY1, DY1 + 0.014, WZ - 0.11, WZ + 0.11); rail(rect(-0.11, 0.11, WZ - 0.11, WZ + 0.11), DY1 + 0.014, true, 0.03);
  BX(mY, -0.06, 0.06, DY1 + 0.014, DY1 + 0.065, WZ - 0.045, WZ + 0.045); for (let k = 0; k < 5; k++) CY(mK, 0.025, 0.006, -0.04 + k * 0.02, DY1 + 0.045, WZ, 18, PI / 2);
  mem("st", [-0.09, DY1 + 0.014, WZ], [0, DY1 + 0.2, WZ], 0.004); mem("st", [0.09, DY1 + 0.014, WZ], [0, DY1 + 0.2, WZ], 0.004); mem("st", [0, DY1 + 0.2, WZ], [0, DY1 + 0.2, WZ + 0.08], 0.003);
  blink(0, DY1 + 0.21, WZ, 0.0, 1.0); [[-0.1, -0.1], [0.1, -0.1], [0.1, 0.1], [-0.1, 0.1]].forEach(c => lamp(c[0], DY1 + 0.05, WZ + c[1], "r", 0.7));
  lamp(0, lerp(DY0, DY1, 0.5), WZ - hw(lerp(DY0, DY1, 0.5)), "r", 0.5);
  // derrick lamps: sodium on every leg + floodlights over the floor
  for (let i = 0; i < 4; i++) { for (let y = DY0 + 0.2; y < DY1; y += 0.22) { const p = DP(i, y); lamp(p[0] + DC[i][0] * 0.008, y, p[2] + DC[i][1] * 0.008, "s"); }
    const p = DP(i, DY0 + 0.34); lamp(p[0] - DC[i][0] * 0.02, p[1], p[2] - DC[i][1] * 0.02, "w", 1); }
  { const p = DP(3, DY0 + 0.62); lamp(p[0] + 0.02, p[1], p[2] - 0.02, "w", 0.8); }

  /* ======================= CRANES ======================= */
  const CRANES = [];
  function crane(px, pz, yaw0, len, el) {
    const PH = 0.4; BX(mK, px - 0.09, px + 0.09, Y2, Y2 + 0.02, pz - 0.09, pz + 0.09); CY(mS, 0.058, PH - 0.06, px, Y2 + (PH - 0.06) / 2, pz, 22, 0, 0, 0, 0.05); CY(mY, 0.05, 0.06, px, Y2 + PH - 0.03, pz, 22); CY(mK, 0.062, 0.02, px, Y2 + 0.01, pz, 22); CY(mK, 0.09, 0.012, px, Y2 + PH - 0.01, pz, 22);
    rail(Array.from({ length: 12 }, (_, k) => [px + Math.cos(k * PI / 6) * 0.088, pz + Math.sin(k * PI / 6) * 0.088]), Y2 + PH - 0.004, true, 0.028);
    for (let y = Y2 + 0.04; y < Y2 + PH - 0.02; y += 0.022) mem("rail", [px + 0.062, y, pz - 0.012], [px + 0.062, y, pz + 0.012], 0.0012);
    lamp(px + 0.07, Y2 + PH - 0.03, pz + 0.05, "w", 0.8); lamp(px - 0.07, Y2 + 0.2, pz - 0.03, "s");
    const SG = new THREE.Group(); SG.position.set(px, Y2 + PH, pz); SG.rotation.y = yaw0; G.add(SG);
    const cm = merger(), cl = [], cd = [], ch = [];
    cm.add(bxG(0.17, 0.1, 0.13, 4), mCw, -0.04, 0.06, 0); cm.add(bxG(0.06, 0.08, 0.12, 4), mK, -0.15, 0.05, 0); cm.add(bxG(0.04, 0.004, 0.13, 4), mY, -0.04, 0.112, 0);
    cm.add(bxG(0.06, 0.06, 0.045, 4), mY, 0.065, 0.06, 0.085); cm.add(new THREE.PlaneGeometry(0.04, 0.035), mGl, 0.0955, 0.065, 0.085, 0, PI / 2, 0); cm.add(bxG(0.03, 0.02, 0.003, 1), LC, 0.07, 0.055, 0.0625);
    const B0 = [0.05, 0.08, 0], d = [Math.cos(el), Math.sin(el), 0], n1 = [-Math.sin(el), Math.cos(el), 0];
    const at = (f, a, b) => { const wa = lerp(0.045, 0.016, f) * a, wb = lerp(0.055, 0.018, f) * b; return [B0[0] + d[0] * f * len + n1[0] * wa, B0[1] + d[1] * f * len + n1[1] * wa, wb]; };
    const C4 = [[1, 1], [1, -1], [-1, -1], [-1, 1]];
    C4.forEach(c => cl.push([at(0, c[0], c[1]), at(1, c[0], c[1]), 0.0045]));
    const nb = Math.round(len / 0.06);
    for (let k = 0; k < nb; k++) { const f0 = k / nb, f1 = (k + 1) / nb; for (let i = 0; i < 4; i++) { const a = C4[i], b = C4[(i + 1) % 4]; cl.push([at(f0, a[0], a[1]), at(f1, b[0], b[1]), 0.0017]); cl.push([at(f1, a[0], a[1]), at(f1, b[0], b[1]), 0.0017]); } }
    const tip = at(1, 0, 0); cm.add(bxG(0.05, 0.035, 0.04, 4), mY, tip[0] + 0.01, tip[1], 0); cm.add(new THREE.CylinderGeometry(0.02, 0.02, 0.012, 16), mK, tip[0] + 0.03, tip[1] - 0.005, 0, PI / 2);
    // A-frame + luffing wires
    const AX = [-0.06, 0.32, 0]; for (const z of [-0.055, 0.055]) { cl.push([[0.02, 0.11, z], AX, 0.005]); cl.push([[-0.12, 0.11, z], AX, 0.005]); }
    for (const z of [-0.006, 0.006]) cd.push([AX, [tip[0] - 0.02, tip[1] + 0.02, z], 0.0013]);
    cd.push([[tip[0] + 0.035, tip[1] - 0.02, 0], [tip[0] + 0.035, tip[1] - 0.62, 0], 0.0013]); cm.add(bxG(0.03, 0.04, 0.025, 4), mY, tip[0] + 0.035, tip[1] - 0.64, 0); cm.add(new THREE.TorusGeometry(0.008, 0.002, 6, 12, PI * 1.4), mK, tip[0] + 0.035, tip[1] - 0.668, 0);
    // lamps along the boom (both sides) + tip floodlights
    for (let k = 1; k <= 9; k++) { const f = k / 10, p1 = at(f, 1.15, 1.2), p2 = at(f, 1.15, -1.2); ch.push([...p1, 0.07, ...HC.s.slice(0, 3)]); ch.push([...p2, 0.07, ...HC.s.slice(0, 3)]); cd.push(null); LPc.push(p1, p2); }
    const tf = [tip[0] + 0.01, tip[1] - 0.025, 0]; ch.push([...tf, 0.2, ...HC.w.slice(0, 3)]); LPc.push(tf); ch.push([0.0, 0.13, 0, 0.12, ...HC.w.slice(0, 3)]); LPc.push([0.0, 0.125, 0]);
    cm.flush(SG); SG.add(members(cl, mY, 0.003, 5)); SG.add(members(cd.filter(Boolean), mK, 0.0013, 4));
    const lm = dots(new THREE.BoxGeometry(0.011, 0.008, 0.011), LS, LPc.splice(0), SG); const hh = halos(ch, SG); HALM.push(hh.mat);
    blink(tip[0] + 0.02, tip[1] + 0.03, 0, rr(), 0.9, SG);
    CRANES.push({ SG, yaw0, ph: rr() * 6 });
    return { tip: V3(...tip) };
  }
  const LPc = [], HALM = [];
  crane(-1.13, 0.83, Math.atan2(0.96, 0.28), 1.35, 0.95);
  crane(1.14, 0.83, Math.atan2(0.25, 1.0), 1.3, 1.02);

  /* ======================= FLARE BOOM (right-back, out over the sea) ======================= */
  const FB0 = V3(1.27, Y3 + 0.03, -0.82), FD = V3(0.85, 0.52, -0.15).normalize(), FLEN = 1.5, FT = FB0.clone().addScaledVector(FD, FLEN);
  { const side = new THREE.Vector3().crossVectors(FD, V3(0, 1, 0)).normalize(), up = new THREE.Vector3().crossVectors(side, FD).normalize();
    const P = (f, a, b) => { const w = lerp(0.075, 0.03, f); return FB0.clone().addScaledVector(FD, f * FLEN).addScaledVector(side, a * w).addScaledVector(up, b * w).toArray(); };
    const C4 = [[1, 1], [1, -1], [-1, -1], [-1, 1]]; C4.forEach(c => mem("st", P(0, c[0], c[1]), P(1, c[0], c[1]), 0.006));
    const nb = 22; for (let k = 0; k < nb; k++) { const f0 = k / nb, f1 = (k + 1) / nb; for (let i = 0; i < 4; i++) { const a = C4[i], b = C4[(i + 1) % 4]; mem("st", P(f0, a[0], a[1]), P(f1, b[0], b[1]), 0.0025); mem("st", P(f1, a[0], a[1]), P(f1, b[0], b[1]), 0.0025); } }
    for (let k = 1; k < nb; k += 2) { const f = k / nb, a = P(f, 1.4, -1), b = P(f, 1.4, 0.2); mem("rail", a, b, 0.0015); const a2 = P(f, -1.4, -1), b2 = P(f, -1.4, 0.2); mem("rail", a2, b2, 0.0015); }
    mem("rail", P(0, 1.4, 0.2), P(0.97, 1.4, 0.2), 0.0016); mem("rail", P(0, -1.4, 0.2), P(0.97, -1.4, 0.2), 0.0016);
    mem("pipe", P(0, 0, 0), P(1, 0, 0), 0.012);
    // support struts from the upper deck
    mem("st", [1.02, Y3, -0.98], P(0.28, 0, -1), 0.007); mem("st", [1.02, Y3, -0.55], P(0.28, 0, -1), 0.007);
    for (let k = 1; k < 8; k++) { const f = k / 8, p = P(f, 1.3, 0); lamp(p[0], p[1], p[2], "s"); }
    for (let k = 1; k < 8; k += 2) { const p = P(k / 8 + 0.06, -1.3, 0); lamp(p[0], p[1], p[2], "s", 0.8); }
    // burner tip + pilot
    CY(mK, 0.032, 0.09, FT.x, FT.y + 0.03, FT.z, 16, 0, 0, 0, 0.038); CY(mR, 0.04, 0.02, FT.x, FT.y + 0.07, FT.z, 16); mem("pipe", [FT.x + 0.035, FT.y - 0.02, FT.z], [FT.x + 0.04, FT.y + 0.08, FT.z], 0.004);
    BX(mD, FT.x - 0.07, FT.x + 0.04, FT.y - 0.04, FT.y - 0.03, FT.z - 0.05, FT.z + 0.05, 8);
    lamp(FT.x - 0.05, FT.y - 0.02, FT.z + 0.04, "r", 0.6); }
  const flareTip = V3(FT.x, FT.y + 0.085, FT.z);
  blink(FT.x - 0.05, FT.y - 0.02, FT.z - 0.04, 0.2, 0.8);


  /* ======================= extra density: frames, pipes, small modules ======================= */
  // white structural frame around the process level (columns + bracing visible from outside)
  for (const z of [PZ1, PZ0]) for (let i = 0; i < 2; i++) { const xa = [0.45, 0.87, 1.28][i], xb = [0.45, 0.87, 1.28][i + 1]; mem("st", [xa, Y2 + 0.01, z], [xb, Y3 - 0.05, z], 0.006); mem("st", [xb, Y2 + 0.01, z], [xa, Y3 - 0.05, z], 0.006); }
  for (let i = 0; i < 3; i++) { const za = [-0.98, -0.5, 0.05, 0.53][i], zb = [-0.98, -0.5, 0.05, 0.53][i + 1]; mem("st", [PX1 - 0.02, Y2 + 0.01, za], [PX1 - 0.02, Y3 - 0.05, zb], 0.006); }
  // vertical + horizontal pipes on the outside of modules (busy look)
  for (let i = 0; i < 14; i++) { const x = 0.48 + rr() * 0.78, z = PZ1 + 0.005 + (i % 3) * 0.012, r = 0.004 + rr() * 0.005; mem("pipe", [x, Y2, z], [x, Y3 + 0.1 + rr() * 0.12, z], r); }
  for (let i = 0; i < 10; i++) { const z = -0.95 + rr() * 1.4, x = PX1 + 0.006 + (i % 2) * 0.012, r = 0.004 + rr() * 0.004; mem("pipe", [x, Y1, z], [x, Y3 - 0.02, z], r); }
  for (let k = 0; k < 5; k++) { const y = Y3 + 0.2 + k * 0.016; mem("pipe", [0.5, y, 0.05], [1.25, y, 0.05], 0.005 + (k % 2) * 0.002); } for (const x of [0.5, 0.75, 1.0, 1.25]) mem("st", [x, Y3, 0.05], [x, Y3 + 0.27, 0.05], 0.004);
  for (let i = 0; i < 16; i++) { const x = -1.1 + rr() * 2.2, z = -0.9 + rr() * 1.75; if (Math.abs(x) < 0.12 && Math.abs(z - WZ) < 0.12) continue; mem("pipe", [x, Y1, z], [x, Y2 - 0.075, z], 0.004 + rr() * 0.006); }
  for (let i = 0; i < 6; i++) { const x = -1.0 + i * 0.36; BX(i % 2 ? mCb : mO, x - 0.03, x + 0.03, Y1, Y1 + 0.06, 0.72, 0.8); CY(mK, 0.018, 0.05, x, Y1 + 0.03, 0.84, 10, PI / 2); }
  // shaker house + vent on the mud module roof, extra module on the utility roof
  BX(mCb, -0.47, -0.12, 1.212, 1.37, -0.24, 0.02, 3); PL(mMw, 0.35, 0.158, -0.295, 1.291, 0.0215, 0, 0.3); BX(mS, -0.48, -0.11, 1.37, 1.378, -0.25, 0.03);
  mem("pipe", [-0.2, 1.37, -0.1], [-0.2, 1.78, -0.1], 0.012); CY(mK, 0.016, 0.03, -0.2, 1.79, -0.1, 12); lamp(-0.2, 1.8, -0.08, "r", 0.6);
  BX(mCw, -0.5, -0.02, 1.565, 1.74, -0.97, -0.62, 3); PL(mMw, 0.48, 0.175, -0.26, 1.6525, -0.6185, 0, 0.3); BX(mS, -0.51, -0.01, 1.74, 1.75, -0.98, -0.61);
  for (let i = 0; i < 3; i++) { BX(mK, -0.46 + i * 0.15, -0.36 + i * 0.15, 1.75, 1.8, -0.92, -0.8); CY(mK, 0.035, 0.008, -0.41 + i * 0.15, 1.805, -0.86, 14); }
  rail(rect(-0.51, -0.01, -0.98, -0.61), 1.75, true); stair(-0.05, 1.565, -0.5, -0.05, 1.75, -0.6 - 0.0001 + 0.0, 0.03);
  for (let x = -0.45; x < 0; x += 0.12) lamp(x, 1.73, -0.61, "s");
  // LQ front-right stair tower (zig-zag to the roof)
  for (let f = 0; f < 4; f++) { const y0 = Y2 + f * 0.1675, y1 = y0 + 0.1675, za = f % 2 ? -0.1 : -0.3, zb = f % 2 ? -0.3 : -0.1; stair(LX1 + 0.035, y0, za, LX1 + 0.035 + 0.0001, y1, zb, 0.04); BX(mD, LX1 + 0.012, LX1 + 0.06, y1 - 0.008, y1, f % 2 ? -0.34 : -0.1, f % 2 ? -0.3 : -0.06, 8); lamp(LX1 + 0.06, y1 + 0.03, f % 2 ? -0.33 : -0.07, "s"); }
  // pipe rack along the LQ front on the main deck
  for (let k = 0; k < 4; k++) mem("pipe", [-1.25, Y2 + 0.05 + k * 0.014, 0.03], [-0.55, Y2 + 0.05 + k * 0.014, 0.03], 0.0055); for (let x = -1.2; x < -0.55; x += 0.12) mem("dark", [x, Y2, 0.03], [x, Y2 + 0.1, 0.03], 0.003);
  // mist glow over the lit decks (soft light in the night air)
  [[-0.95, 1.35, 0.1, 1.2, 1], [0.0, 1.15, 0.7, 1.3, 1.1], [0.85, 1.45, -0.2, 1.3, 1], [0.0, 0.85, 0.0, 1.6, 0.5], [0.0, 1.9, WZ, 1.2, 0.8], [-1.13, 1.85, -0.52, 0.8, 0.7], [0.9, 1.3, 0.7, 0.9, 0.8], [-0.4, 1.5, -0.6, 1.1, 0.8], [0.0, 2.5, WZ, 0.8, 0.5]].forEach(m => mist(m[0], m[1], m[2], m[3], m[4]));

  // more small lamps: under the process upper deck, on the utility walls, along the cellar trusses
  for (let x = 0.5; x < 1.28; x += 0.13) for (const z of [-0.62, -0.05, 0.42]) lamp(x, Y3 - 0.05, z, "s", 0.7);
  for (let x = -0.55; x < 0.42; x += 0.11) lamp(x, Y2 + 0.16, -0.288, "s", 0.7);
  for (let x = -1.2; x < 1.25; x += 0.3) { lamp(x, Y1 + 0.2, CZ1 + 0.025, "s", 0.8); lamp(x + 0.15, Y1 + 0.2, CZ0 - 0.025, "s", 0.8); }
  for (let z = -0.85; z < 0.9; z += 0.3) { lamp(CX0 - 0.025, Y1 + 0.2, z, "s", 0.8); lamp(CX1 + 0.025, Y1 + 0.2, z + 0.15, "s", 0.8); }
  /* ======================= main-deck lamps (perimeter) ======================= */
  edgeLamps(MX0 + 0.005, MX1 - 0.005, MZ0 + 0.005, MZ1 - 0.005, Y2 + 0.045, 0.16, "s", (x, z) => x < LX1 && z < LZ1);
  rail([[FX0, 0.7], [FX0, 0.7]], DY0, false);

  /* ---------- fake lamp points (they light the steel around them) ---------- */
  fl(0.0, DY0 + 0.32, WZ + 0.12, 0.8, 1.8, 1.55, 1.15);     // drill floor (white-warm)
  fl(0.24, DY0 + 0.18, 0.86, 0.5, 1.5, 0.9, 0.35);
  fl(0.0, DY0 + 0.85, WZ, 0.65, 1.3, 0.85, 0.4);           // derrick mid
  fl(0.0, DY0 + 1.35, WZ, 0.55, 1.1, 0.7, 0.3);            // derrick top
  fl(-1.0, Y2 + 0.18, 0.55, 0.7, 1.6, 0.95, 0.4); fl(-0.5, Y2 + 0.16, 0.95, 0.65, 1.6, 0.95, 0.4); fl(0.7, Y2 + 0.2, 0.9, 0.65, 1.6, 0.95, 0.4);
  fl(1.0, Y2 + 0.15, 0.05, 0.7, 1.5, 0.9, 0.38); fl(0.95, Y2 + 0.15, -0.6, 0.7, 1.5, 0.9, 0.38); fl(-0.25, Y2 + 0.2, -0.1, 0.6, 1.4, 0.85, 0.35);
  fl(-0.8, Y1 + 0.16, 0.6, 0.75, 1.7, 1.0, 0.4); fl(0.6, Y1 + 0.16, 0.6, 0.75, 1.7, 1.0, 0.4); fl(0.7, Y1 + 0.16, -0.5, 0.75, 1.6, 0.95, 0.4); fl(-0.7, Y1 + 0.16, -0.5, 0.75, 1.6, 0.95, 0.4);
  fl(-0.55, JT - 0.05, 0.42, 0.75, 1.7, 1.0, 0.4); fl(0.55, JT - 0.05, 0.42, 0.75, 1.7, 1.0, 0.4);
  fl(0.85, Y3 + 0.3, -0.7, 0.75, 1.5, 0.9, 0.38); fl(0.8, Y3 + 0.25, 0.15, 0.7, 1.5, 0.9, 0.38); fl(-0.1, 1.7, -0.6, 0.65, 1.4, 0.85, 0.35);
  fl(-0.95, 1.3, 0.22, 0.65, 1.5, 1.2, 0.85);              // LQ front
  fl(HDX, HDY + 0.25, HDZ, 0.6, 1.4, 1.45, 1.5);          // helideck
  fl(-1.0, 1.45, 0.72, 0.5, 1.4, 0.85, 0.35); fl(1.02, 1.45, 0.72, 0.5, 1.4, 0.85, 0.35);
  fl(flareTip.x, flareTip.y + 0.25, flareTip.z, 1.9, 2.6, 1.1, 0.3); // flare flame glow
  fl(-1.5, 1.2, -0.5, 0.55, 1.4, 0.85, 0.35); fl(0.0, Y2 + 0.12, 1.2, 0.6, 1.5, 0.9, 0.38); fl(0.1, 1.3, -1.2, 0.6, 1.4, 0.85, 0.35); fl(-1.25, 0.35, -0.1, 0.7, 1.4, 0.85, 0.35);
  while (FLU.P.value.length < NF) { FLU.P.value.push(new THREE.Vector4(0, -50, 0, 0.001)); FLU.C.value.push(new THREE.Vector3()); }

  /* ======================= finish: members, merged meshes, lamps, halos, beams ======================= */
  Object.values(MB).forEach(b => { if (b.list.length) G.add(members(b.list, b.mat, 0.004, b.seg)); });
  MG.flush(G).forEach(m => { if (m.material === mGl || m.material === LC) { m.castShadow = false; } });
  const LG_ = { s: new THREE.BoxGeometry(0.0075, 0.0055, 0.0075), w: new THREE.BoxGeometry(0.014, 0.009, 0.014), r: new THREE.SphereGeometry(0.0065, 8, 6), g: new THREE.SphereGeometry(0.0055, 6, 4) };
  const LMAT = { s: LS, w: LW, r: LR, g: LG };
  Object.keys(LP).forEach(t => { if (LP[t].length) dots(LG_[t], LMAT[t], LP[t], G); });
  const HL = halos(HAL, G); HALM.push(HL.mat);
  const MH = halos(MIST, G); MH.mat.depthTest = false; MH.mesh.renderOrder = 3;
  const BEAMS = [];
  const bm = (a, b, r, c, o) => { const m = beam(a, b, r, c, o, G); BEAMS.push({ m, o }); };
  bm(V3(-0.2, DY0 + 0.6, WZ + 0.2), V3(0.0, DY0, WZ), 0.22, 0xfff2d8, 0.16);
  bm(V3(1.3, Y2 - 0.09, 0.9), V3(1.6, 0.0, 1.0), 0.3, 0xffb060, 0.08);
  bm(V3(-1.25, Y2 - 0.09, -0.6), V3(-1.62, 0.0, -0.7), 0.3, 0xffb060, 0.08);
  bm(V3(HDX - 0.3, HDY + 0.02, HDZ - 0.25), V3(HDX - 0.55, HDY - 0.6, HDZ - 0.5), 0.25, 0xdde8ff, 0.08);

  /* ---------- moving drilling parts: travelling block + top drive, drill lines, hose, hanging stand ---------- */
  const TD = new THREE.Group(); G.add(TD);
  { const tm = merger();
    tm.add(bxG(0.075, 0.07, 0.05, 6), mY, 0, -0.035, 0); for (let k = 0; k < 4; k++) tm.add(new THREE.CylinderGeometry(0.028, 0.028, 0.006, 18), mK, -0.027 + k * 0.018, -0.03, 0, PI / 2, 0, PI / 2);
    tm.add(new THREE.CylinderGeometry(0.01, 0.014, 0.04, 10), mK, 0, -0.09, 0); tm.add(new THREE.TorusGeometry(0.014, 0.004, 6, 14, PI * 1.3), mY, 0, -0.115, 0, 0, 0, PI * 1.15);
    tm.add(bxG(0.06, 0.1, 0.06, 6), mK, 0, -0.18, 0); tm.add(bxG(0.064, 0.012, 0.064, 6), mY, 0, -0.135, 0); tm.add(new THREE.CylinderGeometry(0.022, 0.022, 0.05, 14), mCb, 0, -0.11, -0.0, 0, 0, 0);
    tm.add(bxG(0.04, 0.09, 0.05, 6), mK, 0.04, -0.18, 0); tm.add(bxG(0.012, 0.11, 0.05, 6), mY, 0.058, -0.18, 0);
    tm.add(new THREE.TorusGeometry(0.02, 0.0045, 6, 12, PI), mP, -0.02, -0.13, 0.02, PI / 2, 0, 0);
    for (const z of [-0.016, 0.016]) tm.add(new THREE.CylinderGeometry(0.0025, 0.0025, 0.07, 6), mP, 0, -0.265, z);
    tm.add(bxG(0.035, 0.012, 0.035, 6), mY, 0, -0.302, 0); tm.add(new THREE.CylinderGeometry(0.008, 0.008, 0.04, 10), mP, 0, -0.25, 0);
    tm.flush(TD); lampOn(TD, [0.03, -0.14, 0.035]); }
  function lampOn(par, p) { const m = new THREE.Mesh(new THREE.BoxGeometry(0.01, 0.006, 0.01), LS); m.position.set(...p); par.add(m); }
  const TDH = 0.308; // from block top to the elevator bottom
  const LINES = members(Array.from({ length: 6 }, () => [[0, 0, 0], [0, 1, 0], 0.0016]), mK, 0.0016, 4); LINES.castShadow = false; G.add(LINES);
  const HOSE = members(Array.from({ length: 12 }, () => [[0, 0, 0], [0, 1, 0], 0.0065]), mK, 0.0065, 6); G.add(HOSE);
  const STAND = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 1, 10, 1, true), mP); STAND.castShadow = true; G.add(STAND);
  const STJ = members(Array.from({ length: 3 }, () => [[0, 0, 0], [0, 1, 0], 0.0072]), mP, 0.0072, 10); G.add(STJ);
  // standpipe up the front-right derrick leg
  const SPT = [0.17, DY0 + 0.72, 0.78]; mem2("pipe", [0.2, DY0, 0.96], [0.17, DY0 + 0.02, 0.78], [0.17, DY0 + 0.72, 0.78]);
  function mem2(k, a, b, c) { G.add(members([[a, b, 0.006], [b, c, 0.006]], mP, 0.006, 8)); }
  const tq = new THREE.Quaternion(), tmx = new THREE.Matrix4(), tv = new THREE.Vector3(), ts = new THREE.Vector3(), UPV = V3(0, 1, 0), tp = new THREE.Vector3();
  const setI = (im, i, a, b, r) => { tv.set(b[0] - a[0], b[1] - a[1], b[2] - a[2]); const L = Math.max(tv.length(), 1e-4); tq.setFromUnitVectors(UPV, tv.normalize()); ts.set(r, L, r); tp.set((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2); tmx.compose(tp, tq, ts); im.setMatrixAt(i, tmx); };
  function placeTD(dp) {
    const y = lerp(DY0 + 1.1, DY0 + 0.3, Math.min(1, Math.max(0, dp))); TD.position.set(0, y, WZ);
    for (let i = 0; i < 6; i++) { const x = -0.025 + i * 0.01; setI(LINES, i, [x, DY1 + 0.03, WZ], [x * 0.8, y - 0.01, WZ], 0.0016); } LINES.instanceMatrix.needsUpdate = true;
    const yb = y - TDH; ctx.setMember(STAND, V3(0, DY0 - 0.01, WZ), V3(0, yb, WZ), 0.0055);
    const L = yb - DY0; for (let i = 0; i < 3; i++) { const yy = DY0 + L * (i + 1) / 3.0 - 0.006; setI(STJ, i, [0, yy - 0.01, WZ], [0, yy + 0.008, WZ], 0.0072); } STJ.instanceMatrix.needsUpdate = true;
    const A = SPT, B = [-0.03, y - 0.13, WZ + 0.035], sag = 0.12 + Math.max(0, (A[1] - B[1])) * 0.1, N = 12; let prev = A;
    for (let i = 1; i <= N; i++) { const f = i / N, p = [lerp(A[0], B[0], f), lerp(A[1], B[1], f) - sag * Math.sin(PI * f) * 1.0, lerp(A[2], B[2], f)]; setI(HOSE, i - 1, prev, p, 0.0055); prev = p; } HOSE.instanceMatrix.needsUpdate = true;
  }
  placeTD(opts.dp ?? 0.5);

  /* ---------- outputs ---------- */
  const vents = [V3(STK[0][0], STK[0][2] + 0.02, STK[0][1]), V3(STK[2][0], STK[2][2] + 0.02, STK[2][1]), V3(-0.3, 1.66, -0.8)];
  mem; // (members already built)
  const lightMats = [...LAMPM, ...WINM];
  const WINB = WINM.map(m => m.emissiveIntensity);
  let lastK = -1; const MC = V3(0, 1.2, 0);
  function update(st) {
    const tt = st.tt || 0, k = st.k || 1;
    if (!st.RM) { ROTOR.rotation.y = tt * 11; TROT.rotation.z = tt * 47; }
    CRANES.forEach(c => { c.SG.rotation.y = c.yaw0 + (st.RM ? 0 : 0.14 * Math.sin(tt * 0.09 + c.ph)); });
    placeTD(st.dp ?? 0.5);
    { const cd = st.cam ? st.cam.position.distanceTo(MC) : 9; MH.mat.uniforms.uK.value = k * Math.min(1, Math.max(0, (cd - 1.6) / 1.6)); }
    if (k !== lastK) { lastK = k; LAMPM.forEach((m, i) => m.color.copy(LBASE[i]).multiplyScalar(k)); WINM.forEach((m, i) => { m.emissiveIntensity = WINB[i] * k; }); HALM.forEach(m => { m.uniforms.uK.value = k; }); FLU.K.value = k; BEAMS.forEach(b => { b.m.material.uniforms.uK.value = b.o * k; }); }
  }
  return { group: G, DY0, DY1, flareTip, vents, lightMats, update };
}
