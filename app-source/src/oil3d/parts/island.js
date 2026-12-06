/* OIL STORAGE TANK ISLAND (night) — rocky island packed with tanks, jetty + T-head berth, animated surf.
   buildIsland(ctx, opts) -> { group, berth: { pos, rotY }, update(st) }
   Local space: sea level y = 0, island ~ x[-2.6,2.6] z[-1.8,1.8]; jetty goes out to +z; the tanker lies along x at the T-head. */
export function buildIsland(ctx, opts) {
  opts = opts || {};
  const { THREE, U, NOISE, WAVE, rnd, reseed, CV, phys, members, merger, dots, halos, beam, M, winTex, emiss, BLINK, basic } = ctx;
  reseed(9173);
  const group = new THREE.Group(); group.name = "island";
  const V3 = (x, y, z) => new THREE.Vector3(x, y, z);

  /* ---------------- small JS noise ---------------- */
  const hash = (i, j) => { const s = Math.sin(i * 127.1 + j * 311.7) * 43758.5453; return s - Math.floor(s); };
  function vn(x, z) { const i = Math.floor(x), j = Math.floor(z); let fx = x - i, fz = z - j; fx = fx * fx * (3 - 2 * fx); fz = fz * fz * (3 - 2 * fz); const a = hash(i, j), b = hash(i + 1, j), c = hash(i, j + 1), d = hash(i + 1, j + 1); return a + (b - a) * fx + (c - a) * fz + (a - b - c + d) * fx * fz; }
  function fbm(x, z) { let v = 0, a = 0.5; for (let k = 0; k < 4; k++) { v += a * vn(x, z); x = x * 2.03 + 17.1; z = z * 2.03 + 5.3; a *= 0.5; } return v / 0.9375; }
  const sst = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

  /* ---------------- outline (closed, irregular) ---------------- */
  const CP = [[-2.58, -0.05], [-2.35, -0.5], [-1.75, -0.86], [-1.15, -1.4], [-0.35, -1.66], [0.55, -1.72], [1.35, -1.52], [2.0, -1.15], [2.42, -0.6], [2.56, 0.05], [2.4, 0.72], [1.9, 1.22],
    [1.2, 1.55], [0.62, 1.7], [0.0, 1.62], [-0.55, 1.5], [-1.1, 1.3], [-1.55, 1.02], [-2.05, 0.82], [-2.45, 0.42]];
  const curve = new THREE.CatmullRomCurve3(CP.map(p => V3(p[0], 0, p[1])), true, "centripetal");
  const NO = 420, raw = curve.getSpacedPoints(NO).slice(0, NO);
  let area = 0; for (let i = 0; i < NO; i++) { const a = raw[i], b = raw[(i + 1) % NO]; area += a.x * b.z - b.x * a.z; }
  const sg = area > 0 ? 1 : -1;
  const OL = raw.map((p, i) => { const a = raw[(i + NO - 1) % NO], b = raw[(i + 1) % NO]; let tx = b.x - a.x, tz = b.z - a.z; const l = Math.hypot(tx, tz); tx /= l; tz /= l;
    const nx = tz * sg, nz = -tx * sg; // outward normal
    const u = i / NO * Math.PI * 2, off = 0.05 * Math.sin(u * 7 + 1.3) + 0.03 * Math.sin(u * 17 + 0.4) + 0.018 * Math.sin(u * 41 + 2.2) + 0.03 * (fbm(p.x * 3, p.z * 3) - 0.5);
    return [p.x + nx * off, p.z + nz * off]; });
  // normals + arc length of the noisy outline
  const ON = [], OLen = [0];
  for (let i = 0; i < NO; i++) { const a = OL[(i + NO - 1) % NO], b = OL[(i + 1) % NO]; let tx = b[0] - a[0], tz = b[1] - a[1]; const l = Math.hypot(tx, tz); ON.push([tz / l * sg, -tx / l * sg]); if (i) OLen.push(OLen[i - 1] + Math.hypot(OL[i][0] - OL[i - 1][0], OL[i][1] - OL[i - 1][1])); }
  function sd(x, z) { // signed distance to outline, + inside
    let md = 1e9, ins = false;
    for (let i = 0, j = NO - 1; i < NO; j = i++) { const a = OL[j], b = OL[i];
      if (((a[1] > z) !== (b[1] > z)) && (x < (b[0] - a[0]) * (z - a[1]) / (b[1] - a[1]) + a[0])) ins = !ins;
      const dx = b[0] - a[0], dz = b[1] - a[1], t = Math.max(0, Math.min(1, ((x - a[0]) * dx + (z - a[1]) * dz) / (dx * dx + dz * dz))); const ex = a[0] + dx * t - x, ez = a[1] + dz * t - z, d = ex * ex + ez * ez; if (d < md) md = d; }
    return (ins ? 1 : -1) * Math.sqrt(md);
  }

  /* ---------------- layout: tanks, bunds, roads, buildings, lamps ---------------- */
  const GL = 0.15; // yard level
  // tanks [x, z, r, h, white?]
  const TK = [
    [-0.78, -0.98, 0.23, 0.31], [-0.18, -1.0, 0.23, 0.31], [-0.8, -0.38, 0.23, 0.31], [-0.2, -0.4, 0.23, 0.31],
    [0.52, -1.08, 0.245, 0.33], [1.14, -1.02, 0.245, 0.33], [0.52, -0.44, 0.245, 0.33], [1.14, -0.42, 0.245, 0.33],
    [1.8, -0.58, 0.22, 0.3], [1.82, 0.04, 0.22, 0.3],
    [-0.5, 0.36, 0.26, 0.35], [0.2, 0.36, 0.26, 0.35],
    [0.98, 0.34, 0.25, 0.34], [1.62, 0.66, 0.21, 0.3],
    [1.05, 1.0, 0.2, 0.29],
    [-0.2, 1.03, 0.13, 0.27, 1], [-1.42, -0.5, 0.12, 0.22, 1], [-1.6, -0.12, 0.1, 0.2, 1]
  ];
  // bund rectangles [x0, z0, x1, z1]
  const BUND = [[-1.07, -1.27, 0.09, -0.1], [0.23, -1.38, 1.44, -0.14], [1.54, -0.84, 2.07, 0.3], [-0.82, 0.06, 0.52, 0.66], [0.7, 0.05, 1.9, 0.92]];
  // roads (polylines)
  const ROADS = [
    [[0.16, -1.42], [0.16, -0.02], [0.6, -0.02], [1.48, -0.02], [1.48, -0.9], [1.6, -1.12]],
    [[-1.18, -1.2], [-1.18, -0.02], [-0.9, 0.0], [0.6, -0.02]],
    [[0.6, -0.02], [0.6, 0.66], [0.6, 1.3], [0.55, 1.58]],
    [[-1.18, -0.02], [-1.4, 0.3], [-1.85, 0.42], [-2.3, 0.2]],
    [[-0.9, 0.0], [-0.95, 0.75], [-0.4, 0.78], [0.6, 0.76]],
    [[0.6, 0.98], [0.78, 1.28], [1.5, 1.18], [1.98, 0.76]],
    [[-0.95, 0.75], [-1.35, 0.98]],
    [[1.48, -0.02], [2.1, 0.42]]
  ];
  // buildings [x, z, w, h, d, roofType 0 blue / 1 white, ry]
  const BLD = [[-1.08, 1.02, 0.3, 0.075, 0.13, 0, 0.12], [-0.68, 1.18, 0.18, 0.06, 0.11, 0, 0.12], [-1.5, 0.7, 0.24, 0.08, 0.14, 0, 0.3], [-1.95, 0.5, 0.16, 0.055, 0.1, 1, 0.3],
    [0.3, 1.38, 0.13, 0.06, 0.09, 0, 0.0], [-2.12, -0.05, 0.14, 0.05, 0.1, 1, 0.5], [-0.42, 1.28, 0.12, 0.05, 0.08, 1, 0.12]];
  const MAST = [-1.92, -0.4]; // lattice mast (tallest thing)

  // jetty
  const JX = 0.56, JZ0 = 1.45, JZ1 = 2.29, TH = { x0: 0.02, x1: 1.1, z0: 2.29, z1: 2.5 }, DY = 0.11; // deck top
  const SHIP_SIDE = 2.555, berth = { pos: V3(JX, 0, SHIP_SIDE + 0.4), rotY: 0 };

  // lamp posts (sodium on land, white on jetty)
  const LAMPS = []; // [x, z, h, white]
  ROADS.forEach(r => { let acc = 0.2; for (let i = 0; i + 1 < r.length; i++) { const a = r[i], b = r[i + 1], L = Math.hypot(b[0] - a[0], b[1] - a[1]); while (acc < L) { const t = acc / L, x = a[0] + (b[0] - a[0]) * t, z = a[1] + (b[1] - a[1]) * t, nx = -(b[1] - a[1]) / L, nz = (b[0] - a[0]) / L; const px = x + nx * 0.05, pz = z + nz * 0.05;
    if (!LAMPS.some(l => Math.hypot(l[0] - px, l[1] - pz) < 0.3) && !TK.some(t => Math.hypot(t[0] - px, t[1] - pz) < t[2] + 0.03)) LAMPS.push([px, pz, 0.15, 0]); acc += 0.5; } acc -= L; } });
  for (let z = JZ0 + 0.18; z < JZ1; z += 0.22) LAMPS.push([JX + 0.052, z, 0.13, 1]);
  [[TH.x0 + 0.04, TH.z0 + 0.03], [TH.x1 - 0.04, TH.z0 + 0.03]].forEach(p => LAMPS.push([p[0], p[1], 0.14, 1]));

  /* ---------------- terrain ---------------- */
  function ground(x, z) { // yard level with gentle terraces
    let g = GL;
    g -= 0.035 * sst(-1.2, -2.4, x);                                     // lower tail
    g += 0.05 * Math.exp(-((x + 1.75) ** 2 / 0.09 + (z - 0.05) ** 2 / 0.25)) * (1 - sst(0.15, 0.0, sd(x, z)));  // small hill
    return g;
  }
  const X0 = -2.85, X1 = 2.85, Z0 = -2.0, Z1 = 2.0, NX = 232, NZ = 163;
  const SD = new Float32Array((NX + 1) * (NZ + 1)), HH = new Float32Array((NX + 1) * (NZ + 1));
  const tpos = [], tuv = [];
  for (let j = 0; j <= NZ; j++) for (let i = 0; i <= NX; i++) {
    const x = X0 + (X1 - X0) * i / NX, z = Z0 + (Z1 - Z0) * j / NZ, k = j * (NX + 1) + i;
    const s0 = sd(x, z); SD[k] = s0;
    const n1 = fbm(x * 5.5, z * 5.5), n2 = fbm(x * 19 + 3, z * 19 + 7);
    const s = s0 + 0.035 * (n1 - 0.5);
    let h; const cw = 0.08 + 0.12 * n1;
    if (s >= cw) {
      h = ground(x, z) + 0.03 * sst(0.28, cw, s) * (n2 - 0.25);       // rough rim on the cliff top
    } else if (s >= 0) {
      const t = s / cw, bm = Math.sin(Math.PI * t); h = ground(x, z) * Math.pow(sst(0, 1, t), 0.6) + 0.05 * bm * (n2 - 0.45) + 0.035 * bm * (fbm(x * 40, z * 40) - 0.5) + 0.02 * bm * Math.sign(Math.sin(n2 * 18.0));
    } else {
      h = -0.42 * sst(0, -0.3, s) + 0.03 * (n2 - 0.5) * sst(0, -0.1, s) - 0.005;
    }
    // flatten pads under tanks / buildings
    TK.forEach(t => { const d = Math.hypot(x - t[0], z - t[1]); if (d < t[2] + 0.1) h = h + (ground(t[0], t[1]) - h) * sst(t[2] + 0.1, t[2] + 0.04, d); });
    HH[k] = h; tpos.push(x, h, z); tuv.push((x - X0) / (X1 - X0), 1 - (z - Z0) / (Z1 - Z0));
  }
  const tidx = [];
  for (let j = 0; j < NZ; j++) for (let i = 0; i < NX; i++) { const a = j * (NX + 1) + i, b = a + 1, c = a + NX + 1, d = c + 1;
    if (Math.max(SD[a], SD[b], SD[c], SD[d]) < -0.33) continue; tidx.push(a, c, b, b, c, d); }
  const tg = new THREE.BufferGeometry(); tg.setAttribute("position", new THREE.Float32BufferAttribute(tpos, 3)); tg.setAttribute("uv", new THREE.Float32BufferAttribute(tuv, 2)); tg.setIndex(tidx); tg.computeVertexNormals();
  const hAt = (x, z) => { const fi = (x - X0) / (X1 - X0) * NX, fj = (z - Z0) / (Z1 - Z0) * NZ, i = Math.max(0, Math.min(NX - 1, Math.floor(fi))), j = Math.max(0, Math.min(NZ - 1, Math.floor(fj))), u = fi - i, v = fj - j, k = j * (NX + 1) + i;
    return (HH[k] * (1 - u) + HH[k + 1] * u) * (1 - v) + (HH[k + NX + 1] * (1 - u) + HH[k + NX + 2] * u) * v; };

  /* ground texture (albedo) + light-pool emissive map */
  const TW = 2048, THh = Math.round(2048 * (Z1 - Z0) / (X1 - X0));
  const px = x => (x - X0) / (X1 - X0) * TW, pz = z => (z - Z0) / (Z1 - Z0) * THh, PU = TW / (X1 - X0);
  const groundT = CV(TW, THh, (g, w, h) => {
    g.fillStyle = "#8d785c"; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 9000; i++) { const x = X0 + rnd() * (X1 - X0), z = Z0 + rnd() * (Z1 - Z0), s = sd(x, z); if (s < -0.05) continue;
      const big = rnd() < 0.15, r = (big ? 0.06 + rnd() * 0.14 : 0.006 + rnd() * 0.025) * PU, rim = s < 0.42 && s > 0.08 && fbm(x * 4, z * 4) > 0.5;
      const c = rim ? [70 + rnd() * 25, 66 + rnd() * 22, 44 + rnd() * 14] : rnd() < 0.5 ? [150 + rnd() * 30, 128 + rnd() * 25, 96 + rnd() * 20] : [105 + rnd() * 25, 90 + rnd() * 20, 70 + rnd() * 15];
      g.fillStyle = `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${big ? 0.12 : 0.35})`; g.beginPath(); g.arc(px(x), pz(z), r, 0, 7); g.fill(); }
    // bund floors (gravel)
    BUND.forEach(b => { g.fillStyle = "#7e776b"; g.fillRect(px(b[0]), pz(b[1]), (b[2] - b[0]) * PU, (b[3] - b[1]) * PU);
      for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(${rnd() < 0.5 ? "60,56,50" : "150,142,128"},.25)`; g.fillRect(px(b[0] + rnd() * (b[2] - b[0])), pz(b[1] + rnd() * (b[3] - b[1])), 2 + rnd() * 3, 2 + rnd() * 3); } });
    // paved yards round buildings and the jetty root
    g.fillStyle = "#77736b"; BLD.forEach(b => { g.save(); g.translate(px(b[0]), pz(b[1])); g.rotate(-b[6]); g.fillRect(-(b[2] / 2 + 0.05) * PU, -(b[4] / 2 + 0.05) * PU, (b[2] + 0.1) * PU, (b[4] + 0.1) * PU); g.restore(); });
    g.fillRect(px(JX - 0.14), pz(1.3), 0.28 * PU, 0.3 * PU);
    // roads
    g.lineJoin = g.lineCap = "round";
    const road = (wd, col) => { g.strokeStyle = col; g.lineWidth = wd * PU; ROADS.forEach(r => { g.beginPath(); r.forEach((p, i) => i ? g.lineTo(px(p[0]), pz(p[1])) : g.moveTo(px(p[0]), pz(p[1]))); g.stroke(); }); };
    road(0.085, "#9a9284"); road(0.068, "#3b3a38"); road(0.004, "rgba(200,196,180,.35)");
    // tank pads (concrete ring + dark stain)
    TK.forEach(t => { g.fillStyle = "#8f8a80"; g.beginPath(); g.arc(px(t[0]), pz(t[1]), (t[2] + 0.04) * PU, 0, 7); g.fill(); g.fillStyle = "#3a3632"; g.beginPath(); g.arc(px(t[0]), pz(t[1]), (t[2] + 0.008) * PU, 0, 7); g.fill(); });
    // fine grain
    const id = g.getImageData(0, 0, w, h), d = id.data; for (let i = 0; i < d.length; i += 4) { const n = (Math.random() - 0.5) * 18; d[i] += n; d[i + 1] += n; d[i + 2] += n; } g.putImageData(id, 0, 0);
  }, true);
  const glowMap = CV(1024, Math.round(1024 * THh / TW), (g, w, h) => {
    g.fillStyle = "#000"; g.fillRect(0, 0, w, h); g.globalCompositeOperation = "lighter"; const s = w / (X1 - X0);
    LAMPS.forEach(l => { const x = (l[0] - X0) * s, y = (l[1] - Z0) * s, r = (l[3] ? 0.16 : 0.24) * s, gr = g.createRadialGradient(x, y, 0, x, y, r);
      const c = l[3] ? "200,215,255" : "255,150,60"; gr.addColorStop(0, `rgba(${c},.85)`); gr.addColorStop(0.35, `rgba(${c},.35)`); gr.addColorStop(1, `rgba(${c},0)`); g.fillStyle = gr; g.fillRect(x - r, y - r, 2 * r, 2 * r); });
    BLD.forEach(b => { const x = (b[0] - X0) * s, y = (b[1] - Z0) * s, r = 0.16 * s, gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, "rgba(255,190,110,.35)"); gr.addColorStop(1, "rgba(255,190,110,0)"); g.fillStyle = gr; g.fillRect(x - r, y - r, 2 * r, 2 * r); });
  }, true);
  const groundM = ctx.std({ map: groundT, emissiveMap: glowMap, emissive: 0xffffff, emissiveIntensity: 0.55, roughness: 0.96, metalness: 0 });
  groundM.onBeforeCompile = sh => {
    sh.vertexShader = "varying vec3 vOP; varying vec3 vON;\n" + sh.vertexShader.replace("#include <begin_vertex>", "#include <begin_vertex>\n vOP = position; vON = normal;");
    sh.fragmentShader = "varying vec3 vOP; varying vec3 vON;\n" + NOISE + "\n" + sh.fragmentShader.replace("#include <map_fragment>", `#include <map_fragment>
      { float ny = normalize(vON).y; float rk = max(smoothstep(0.93, 0.72, ny), smoothstep(0.115, 0.075, vOP.y));
        float n = fbm(vOP.xz * 34.0 + vOP.y * 22.0), n2 = fbm(vOP.xz * 120.0 + vOP.y * 90.0);
        vec3 rc = mix(vec3(0.075, 0.062, 0.05), vec3(0.24, 0.2, 0.16), n) * (0.75 + 0.5 * n2);
        rc *= 0.85 + 0.25 * sin(vOP.y * 260.0 + n * 6.0);                  // strata
        rc *= mix(0.45, 1.0, smoothstep(0.0, 0.035, vOP.y));                 // wet near the water
        diffuseColor.rgb = mix(diffuseColor.rgb, rc, clamp(rk, 0.0, 1.0)); }`)
      .replace("#include <emissivemap_fragment>", "#include <emissivemap_fragment>\n totalEmissiveRadiance *= smoothstep(0.08, 0.12, vOP.y) * smoothstep(0.6, 0.9, normalize(vON).y);");
  };
  const terrain = new THREE.Mesh(tg, groundM); terrain.receiveShadow = true; terrain.castShadow = false; group.add(terrain);

  /* ---------------- materials ---------------- */
  const wallT = CV(1024, 256, (g, w, h) => {
    g.fillStyle = "#2b2e32"; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 400; i++) { g.fillStyle = `rgba(${rnd() < 0.5 ? "20,22,25" : "70,72,76"},${0.05 + rnd() * 0.08})`; g.fillRect(rnd() * w, rnd() * h, 4 + rnd() * 60, 2 + rnd() * 30); }
    for (let r = 1; r < 7; r++) { g.fillStyle = "rgba(120,124,128,.35)"; g.fillRect(0, h * r / 7, w, 1.5); }
    for (let r = 0; r < 7; r++) for (let c = 0; c < 16; c++) { g.fillStyle = "rgba(10,10,12,.35)"; g.fillRect((c + (r % 2) * 0.5) * w / 16, h * r / 7, 1.5, h / 7); }
    for (let i = 0; i < 70; i++) { const x = rnd() * w, l = 20 + rnd() * 90, gr = g.createLinearGradient(0, h - l, 0, h); gr.addColorStop(0, "rgba(60,40,25,0)"); gr.addColorStop(1, `rgba(${rnd() < 0.5 ? "70,45,28" : "15,14,13"},.45)`); g.fillStyle = gr; g.fillRect(x, h - l, 2 + rnd() * 5, l); }
    const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "rgba(255,255,255,.05)"); gr.addColorStop(0.85, "rgba(0,0,0,0)"); gr.addColorStop(1, "rgba(0,0,0,.4)"); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  }, true); wallT.wrapS = THREE.RepeatWrapping; wallT.repeat.set(2, 1);
  const wallGlow = CV(512, 64, (g, w, h) => { g.fillStyle = "#000"; g.fillRect(0, 0, w, h); for (let i = 0; i < 3; i++) { const x = (i + 0.3 + rnd() * 0.4) * w / 3, gr = g.createRadialGradient(x, h, 0, x, h, w * 0.18); gr.addColorStop(0, "rgba(255,150,60,.5)"); gr.addColorStop(0.5, "rgba(255,150,60,.12)"); gr.addColorStop(1, "rgba(255,150,60,0)"); g.fillStyle = gr; g.fillRect(0, 0, w, h); } }, true);
  wallGlow.wrapS = THREE.RepeatWrapping;
  const wallM = phys({ map: wallT, emissiveMap: wallGlow, emissive: 0xffffff, emissiveIntensity: 0.22, metalness: 0.35, roughness: 0.55, clearcoat: 0.2, clearcoatRoughness: 0.6 });
  const roofT = CV(1024, 128, (g, w, h) => { g.fillStyle = "#e6e8e9"; g.fillRect(0, 0, w, h); for (let i = 0; i < 48; i++) { g.fillStyle = "rgba(120,126,132,.45)"; g.fillRect(i * w / 48, 0, 1.6, h); }
    for (let i = 0; i < 260; i++) { g.fillStyle = `rgba(${rnd() < 0.5 ? "150,150,150" : "255,255,255"},${0.05 + rnd() * 0.1})`; g.fillRect(rnd() * w, rnd() * h, 6 + rnd() * 40, 3 + rnd() * 20); }
    const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "rgba(255,255,255,0)"); gr.addColorStop(0.8, "rgba(0,0,0,0)"); gr.addColorStop(1, "rgba(60,60,60,.35)"); g.fillStyle = gr; g.fillRect(0, 0, w, h); }, true);
  const roofM = phys({ map: roofT, metalness: 0.15, roughness: 0.5, clearcoat: 0.3, clearcoatRoughness: 0.5 });
  const rockM = phys({ color: 0x5a4f45, metalness: 0, roughness: 0.95 });
  rockM.onBeforeCompile = sh => { sh.vertexShader = "varying vec3 vOP;\n" + sh.vertexShader.replace("#include <begin_vertex>", "#include <begin_vertex>\n vOP = position;");
    sh.fragmentShader = "varying vec3 vOP;\n" + NOISE + "\n" + sh.fragmentShader.replace("#include <map_fragment>", "#include <map_fragment>\n { float n = fbm(vOP.xz * 60.0 + vOP.y * 50.0); diffuseColor.rgb *= (0.55 + 0.7 * n) * mix(0.45, 1.0, smoothstep(-0.01, 0.04, vOP.y)); }"); };
  const earthM = phys({ color: 0x7a6650, metalness: 0, roughness: 1 });
  const concM = phys({ color: 0x8a8781, metalness: 0, roughness: 0.9 });
  const bt = winTex(6, 2, false, "#d9dde0"); const bldM = phys({ map: bt, emissiveMap: emiss(bt), emissive: 0xffffff, emissiveIntensity: 1.6, metalness: 0.1, roughness: 0.6 });
  const lampM = basic(5, 5, 5);

  const MG = merger();
  const steel = [], pipes = [], dark = []; // members lists
  const HAL = [];                           // halos

  /* ---------------- tanks ---------------- */
  const SEG = 56;
  TK.forEach((t, ti) => {
    const [x, z, r, h, wt] = t, y0 = ground(x, z), yT = y0 + h;
    // foundation ring
    MG.add(new THREE.CylinderGeometry(r + 0.03, r + 0.04, 0.022, SEG, 1, true), concM, x, y0 + 0.004, z);
    MG.add(new THREE.RingGeometry(r, r + 0.03, SEG, 1).rotateX(-Math.PI / 2), concM, x, y0 + 0.015, z);
    // wall
    MG.add(new THREE.CylinderGeometry(r, r, h, SEG, 1, true), wt ? roofM : wallM, x, y0 + h / 2, z, 0, rnd() * 6, 0);
    // top curb + wind girder
    MG.add(new THREE.CylinderGeometry(r + 0.004, r + 0.004, 0.008, SEG, 1, true), M.grey, x, yT - 0.004, z);
    if (!wt) { const gy = yT - h * 0.12; MG.add(new THREE.RingGeometry(r, r + 0.016, SEG, 1).rotateX(-Math.PI / 2), M.grey, x, gy, z); MG.add(new THREE.CylinderGeometry(r + 0.016, r + 0.016, 0.006, SEG, 1, true), M.grey, x, gy - 0.003, z); }
    // dome roof
    const th = 0.5, Rs = r / Math.sin(th);
    MG.add(new THREE.SphereGeometry(Rs, SEG, 7, 0, Math.PI * 2, 0, th), roofM, x, yT - Rs * Math.cos(th), z);
    // roof rim railing
    const np = Math.max(14, Math.round(r * 2 * Math.PI / 0.05)), rr = r - 0.004;
    for (let i = 0; i < np; i++) { const a = i / np * Math.PI * 2, b = (i + 1) / np * Math.PI * 2, p = [x + Math.cos(a) * rr, yT, z + Math.sin(a) * rr], q = [x + Math.cos(b) * rr, yT + 0.02, z + Math.sin(b) * rr];
      steel.push([p, [p[0], yT + 0.02, p[2]], 0.0012], [[p[0], yT + 0.02, p[2]], q, 0.0012]); }
    // spiral stair (ramp ribbon + outer handrail)
    const a0 = (ti * 2.3) % (Math.PI * 2), sw = (h / 0.3) * 1.15, N = 18, pos = [], uv = [], idx = [];
    for (let i = 0; i <= N; i++) { const a = a0 + sw * i / N, y = y0 + 0.005 + (h - 0.005) * i / N; pos.push(x + Math.cos(a) * (r + 0.002), y, z + Math.sin(a) * (r + 0.002), x + Math.cos(a) * (r + 0.024), y, z + Math.sin(a) * (r + 0.024)); uv.push(0, i / N, 1, i / N); if (i < N) { const k = i * 2; idx.push(k, k + 1, k + 2, k + 1, k + 3, k + 2); }
      if (i % 2 === 0 && i < N) { const a2 = a0 + sw * (i + 2) / N, y2 = y0 + 0.005 + (h - 0.005) * (i + 2) / N; const P = [x + Math.cos(a) * (r + 0.024), y, z + Math.sin(a) * (r + 0.024)], Q = [x + Math.cos(a2) * (r + 0.024), y2, z + Math.sin(a2) * (r + 0.024)];
        steel.push([P, [P[0], P[1] + 0.022, P[2]], 0.0012], [[P[0], P[1] + 0.022, P[2]], [Q[0], Q[1] + 0.022, Q[2]], 0.0013]); } }
    const sgm = new THREE.BufferGeometry(); sgm.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); sgm.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); sgm.setIndex(idx); sgm.computeVertexNormals();
    MG.add(sgm, M.grey, 0, 0, 0); const sgb = sgm.clone(); sgb.index.array.reverse(); sgb.computeVertexNormals(); MG.add(sgb, M.grey, 0, 0, 0);
    // lights: stair top + stair foot + one on the opposite rim
    const at = a0 + sw;
    HAL.push([x + Math.cos(at) * (r + 0.02), yT + 0.03, z + Math.sin(at) * (r + 0.02), 0.07, 1.0, 0.72, 0.42, 1]);
    HAL.push([x + Math.cos(a0) * (r + 0.03), y0 + 0.03, z + Math.sin(a0) * (r + 0.03), 0.06, 1.0, 0.6, 0.25, 1]);
    if (!wt && ti % 2 === 0) HAL.push([x + Math.cos(at + Math.PI) * (r + 0.005), yT + 0.022, z + Math.sin(at + Math.PI) * (r + 0.005), 0.05, 0.85, 0.9, 1.0, 1]);
    // base pipes toward the nearest road + valve
    const pa = Math.atan2(-z, 0.6 - x) + (rnd() - 0.5) * 0.8;
    for (let k = -1; k <= 1; k += 2) { const aa = pa + k * 0.12, P = [x + Math.cos(aa) * r, y0 + 0.025, z + Math.sin(aa) * r], Q = [x + Math.cos(aa) * (r + 0.09), y0 + 0.025, z + Math.sin(aa) * (r + 0.09)]; pipes.push([P, Q, 0.0055]); MG.add(new THREE.CylinderGeometry(0.011, 0.011, 0.006, 10), M.red, P[0] * 0.6 + Q[0] * 0.4, P[1], P[2] * 0.6 + Q[2] * 0.4, 0, -aa, Math.PI / 2); }
  });

  /* ---------------- bund walls (earth, trapezoid section) ---------------- */
  const bundG = new THREE.BoxGeometry(1, 1, 1); { const p = bundG.attributes.position; for (let i = 0; i < p.count; i++) if (p.getY(i) > 0) p.setZ(i, p.getZ(i) * 0.35); bundG.computeVertexNormals(); }
  BUND.forEach(b => { const c = [[b[0], b[1]], [b[2], b[1]], [b[2], b[3]], [b[0], b[3]]];
    for (let i = 0; i < 4; i++) { const a = c[i], e = c[(i + 1) % 4], L = Math.hypot(e[0] - a[0], e[1] - a[1]), mx = (a[0] + e[0]) / 2, mz = (a[1] + e[1]) / 2, y = ground(mx, mz);
      MG.add(bundG, earthM, mx, y + 0.008, mz, 0, -Math.atan2(e[1] - a[1], e[0] - a[0]), 0, L + 0.03, 0.03, 0.045); } });

  /* ---------------- buildings ---------------- */
  BLD.forEach(b => { const [x, z, w, h, d, rt, ry] = b, y = ground(x, z);
    MG.add(new THREE.BoxGeometry(w, h, d), bldM, x, y + h / 2, z, 0, ry, 0);
    MG.add(new THREE.BoxGeometry(w + 0.012, 0.01, d + 0.012), rt ? roofM : M.blue, x, y + h + 0.005, z, 0, ry, 0);
    if (rt === 0) for (let k = 0; k < 3; k++) MG.add(new THREE.BoxGeometry(0.018, 0.012, 0.014), M.grey, x + (k - 1) * w * 0.28 * Math.cos(ry), y + h + 0.016, z - (k - 1) * w * 0.28 * Math.sin(ry), 0, ry, 0);
    HAL.push([x + Math.sin(ry) * (d / 2 + 0.01), y + h * 0.85, z + Math.cos(ry) * (d / 2 + 0.01), 0.06, 1.0, 0.78, 0.5, 1]); });
  // a few parked trucks / vans
  [[-0.98, 0.84, 0.12], [-0.9, 0.86, 0.12], [-1.62, 0.5, 0.3], [0.4, 1.32, 0], [-1.35, -0.85, 1.57]].forEach((p, i) => { const y = ground(p[0], p[1]);
    MG.add(new THREE.BoxGeometry(0.045, 0.02, 0.018), i % 2 ? roofM : M.blue, p[0], y + 0.012, p[1], 0, p[2], 0); MG.add(new THREE.BoxGeometry(0.014, 0.022, 0.018), roofM, p[0] + Math.cos(p[2]) * 0.03, y + 0.013, p[1] - Math.sin(p[2]) * 0.03, 0, p[2], 0); });
  // pump / manifold shed by the jetty root + small pipe rack along the jetty road
  { const y = ground(JX, 1.15); MG.add(new THREE.BoxGeometry(0.16, 0.035, 0.1), concM, JX + 0.14, y + 0.017, 1.12); }
  for (let z = 0.0; z < 1.45; z += 0.09) { const y = ground(JX + 0.06, z); MG.add(new THREE.BoxGeometry(0.035, 0.012, 0.012), concM, JX + 0.065, y + 0.006, z); }
  for (let k = 0; k < 3; k++) { const ox = JX + 0.055 + k * 0.011; pipes.push([[ox, ground(ox, 0) + 0.017, 0.0], [ox, ground(ox, 1.4) + 0.017, 1.42], 0.0045]); }
  // pipes along the main E-W road to the tank groups
  for (let k = 0; k < 3; k++) { const oz = 0.045 + k * 0.011; pipes.push([[-1.15, ground(-1.15, oz) + 0.017, oz], [1.45, ground(1.45, oz) + 0.017, oz], 0.0045]); }

  /* ---------------- lattice mast (tallest, red aviation light) ---------------- */
  const MH = 0.95; { const [mx, mz] = MAST, y = ground(mx, mz), b = 0.045, tp = 0.012; const L = [];
    const corner = (k, f) => { const s = b + (tp - b) * f, a = k * Math.PI / 2 + Math.PI / 4; return [mx + Math.cos(a) * s, y + MH * f, mz + Math.sin(a) * s]; };
    for (let k = 0; k < 4; k++) { L.push([corner(k, 0), corner(k, 1), 0.0025]); for (let f = 0; f < 1; f += 0.1) { L.push([corner(k, f), corner((k + 1) % 4, f + 0.1), 0.001]); L.push([corner(k, f), corner((k + 1) % 4, f), 0.001]); } }
    dark.push(...L); MG.add(new THREE.BoxGeometry(0.1, 0.02, 0.1), concM, mx, y + 0.01, mz); }
  const redL = dots(new THREE.SphereGeometry(1, 10, 8), ctx.LITE.red, [[MAST[0], ground(...MAST) + MH + 0.012, MAST[1], 0.011], [MAST[0], ground(...MAST) + MH * 0.55, MAST[1] + 0.03, 0.008]], group);
  BLINK.push({ m: redL, ph: 0.3, sp: 0.75 });
  const redH = halos([[MAST[0], ground(...MAST) + MH + 0.012, MAST[1], 0.2, 1.0, 0.08, 0.04], [MAST[0], ground(...MAST) + MH * 0.55, MAST[1] + 0.03, 0.12, 1.0, 0.08, 0.04]], group);

  /* ---------------- jetty ---------------- */
  const PILE = new THREE.CylinderGeometry(0.0075, 0.0075, 1, 8, 1, true);
  const pile = (x, z, top) => { const y0 = -0.4, L = top - y0; MG.add(PILE, concM, x, y0 + L / 2, z, 0, 0, 0, 1, L, 1); };
  { // trestle
    const L = JZ1 - JZ0, cz = (JZ0 + JZ1) / 2, yr = hAt(JX, JZ0);
    MG.add(new THREE.BoxGeometry(0.11, 0.014, L), concM, JX, DY - 0.007, cz);
    MG.add(new THREE.BoxGeometry(0.11, 0.06, 0.09), concM, JX, Math.max(yr, DY) - 0.03, JZ0 + 0.02);  // abutment
    for (let z = JZ0 + 0.14; z < JZ1; z += 0.1) { const s = sd(JX, z); if (s > 0.05) continue; pile(JX - 0.045, z, DY - 0.014); pile(JX + 0.045, z, DY - 0.014); MG.add(new THREE.BoxGeometry(0.12, 0.012, 0.016), concM, JX, DY - 0.02, z); }
    for (let k = 0; k < 4; k++) { const ox = JX + 0.012 + k * 0.011; pipes.push([[ox, DY + 0.009, JZ0 - 0.04], [ox, DY + 0.009, JZ1 + 0.06], 0.0046]); }
    for (let z = JZ0; z < JZ1; z += 0.06) MG.add(new THREE.BoxGeometry(0.05, 0.004, 0.006), M.grey, JX + 0.028, DY + 0.002, z);
    [-1, 1].forEach(sx => { const x = JX + sx * 0.054; dark.push([[x, DY + 0.022, JZ0], [x, DY + 0.022, JZ1], 0.0012]); for (let z = JZ0; z <= JZ1; z += 0.05) dark.push([[x, DY, z], [x, DY + 0.022, z], 0.001]); });
  }
  { // T-head loading platform
    const w = TH.x1 - TH.x0, d = TH.z1 - TH.z0, cx = (TH.x0 + TH.x1) / 2, cz = (TH.z0 + TH.z1) / 2;
    MG.add(new THREE.BoxGeometry(w, 0.02, d), concM, cx, DY - 0.01, cz);
    MG.add(new THREE.BoxGeometry(w, 0.012, d - 0.01), M.deck, cx, DY + 0.0005, cz);
    for (let x = TH.x0 + 0.04; x < TH.x1; x += 0.1) for (let z = TH.z0 + 0.03; z < TH.z1; z += 0.075) pile(x, z, DY - 0.02);
    // control hut + drip trays + manifold pipes
    MG.add(new THREE.BoxGeometry(0.1, 0.055, 0.06), bldM, TH.x0 + 0.08, DY + 0.0275, TH.z0 + 0.04); MG.add(new THREE.BoxGeometry(0.11, 0.008, 0.07), M.blue, TH.x0 + 0.08, DY + 0.059, TH.z0 + 0.04);
    pipes.push([[JX + 0.012, DY + 0.009, TH.z0 + 0.06], [TH.x0 + 0.2, DY + 0.009, TH.z0 + 0.06], 0.0046], [[JX + 0.045, DY + 0.009, TH.z0 + 0.06], [TH.x1 - 0.06, DY + 0.009, TH.z0 + 0.06], 0.0046]);
    // loading arms (white, parked half-reached toward the ship)
    const ARMX = [0.3, 0.46, 0.62, 0.78];
    ARMX.forEach((ax, i) => { const az = TH.z1 - 0.05, top = DY + 0.15, ap = [ax, DY + 0.25 + (i % 2) * 0.015, az + 0.04], hang = [ax, DY + 0.15, SHIP_SIDE + 0.02];
      MG.add(new THREE.BoxGeometry(0.04, 0.006, 0.04), M.grey, ax, DY + 0.004, az);
      pipes.push([[ax, DY, az - 0.035], [ax, DY + 0.009, az], 0.004]);
      steel.push([[ax, DY, az], [ax, top, az], 0.0075]);                  // riser
      steel.push([[ax, top, az], ap, 0.0055]);                             // inboard arm
      steel.push([ap, hang, 0.0048]);                                      // outboard arm
      MG.add(new THREE.BoxGeometry(0.02, 0.026, 0.026), M.dark, ax, top + 0.004, az - 0.022);  // counterweight
      MG.add(new THREE.SphereGeometry(0.009, 10, 8), M.yellow, ax, top, az); MG.add(new THREE.SphereGeometry(0.007, 10, 8), M.yellow, ...ap);
      MG.add(new THREE.CylinderGeometry(0.008, 0.006, 0.02, 10), M.dark, hang[0], hang[1] - 0.01, hang[2]); });
    // gangway tower
    dark.push([[TH.x1 - 0.12, DY, TH.z1 - 0.04], [TH.x1 - 0.12, DY + 0.3, TH.z1 - 0.04], 0.004], [[TH.x1 - 0.12, DY + 0.3, TH.z1 - 0.04], [TH.x1 - 0.12, DY + 0.22, SHIP_SIDE + 0.06], 0.0035]);
    // fenders on the T-head face
    [TH.x0 + 0.12, TH.x1 - 0.12].forEach(fx => { MG.add(new THREE.BoxGeometry(0.09, 0.09, 0.02), M.rubber, fx, DY - 0.05, SHIP_SIDE - 0.012); MG.add(new THREE.BoxGeometry(0.05, 0.05, 0.03), M.yellow, fx, DY - 0.05, SHIP_SIDE - 0.035); });
    // fire monitor towers
    [[TH.x0 + 0.03, TH.z1 - 0.03], [TH.x1 - 0.03, TH.z1 - 0.03]].forEach(p => { dark.push([[p[0], DY, p[1]], [p[0], DY + 0.22, p[1]], 0.004]); MG.add(new THREE.BoxGeometry(0.02, 0.012, 0.02), M.red, p[0], DY + 0.226, p[1]); });
  }
  // breasting + mooring dolphins with catwalks
  const DOL = [[-0.48, 2.43, 1], [1.6, 2.43, 1], [-1.45, 2.3, 0], [-2.25, 2.25, 0], [2.55, 2.3, 0], [3.25, 2.25, 0]];
  DOL.forEach(p => { const [x, z, br] = p, s = br ? 0.13 : 0.1;
    MG.add(new THREE.BoxGeometry(s, 0.045, s), concM, x, DY - 0.02, z); [-1, 1].forEach(a => [-1, 1].forEach(b => pile(x + a * s * 0.32, z + b * s * 0.32, DY - 0.04)));
    if (br) { MG.add(new THREE.BoxGeometry(0.11, 0.1, 0.022), M.rubber, x, DY - 0.055, SHIP_SIDE - 0.012); MG.add(new THREE.BoxGeometry(0.06, 0.06, 0.06), M.yellow, x, DY - 0.05, SHIP_SIDE - 0.05); }
    for (let k = -1; k <= 1; k += 2) MG.add(new THREE.CylinderGeometry(0.006, 0.008, 0.016, 10), M.dark, x + k * 0.025, DY + 0.01, z + 0.02);
    LAMPS.push([x - 0.035, z - 0.035, 0.12, 1]); });
  const CW = [[TH.x0, 2.39, -0.48 + 0.065, 2.43], [-0.48 - 0.065, 2.43, -1.45 + 0.05, 2.3], [-1.45 - 0.05, 2.3, -2.25 + 0.05, 2.25], [TH.x1, 2.39, 1.6 - 0.065, 2.43], [1.6 + 0.065, 2.43, 2.55 - 0.05, 2.3], [2.55 + 0.05, 2.3, 3.25 - 0.05, 2.25]];
  CW.forEach(c => { const [x0, z0, x1, z1] = c, L = Math.hypot(x1 - x0, z1 - z0), ry = -Math.atan2(z1 - z0, x1 - x0), y = DY + 0.012;
    MG.add(new THREE.BoxGeometry(L, 0.006, 0.026), M.deck, (x0 + x1) / 2, y, (z0 + z1) / 2, 0, ry, 0);
    [-1, 1].forEach(sx => { const ox = -Math.sin(-ry) * 0.013 * sx, oz = Math.cos(-ry) * 0.013 * sx; dark.push([[x0 + ox, y + 0.02, z0 + oz], [x1 + ox, y + 0.02, z1 + oz], 0.001]); });
    const n = Math.max(1, Math.round(L / 0.3)); for (let k = 1; k < n; k++) { const t = k / n, x = x0 + (x1 - x0) * t, z = z0 + (z1 - z0) * t; pile(x, z, y - 0.003); } });

  // flood masts on the T-head (white floods + beams)
  const FM = [[TH.x0 + 0.02, TH.z0 + 0.015], [TH.x1 - 0.02, TH.z0 + 0.015]], FH = 0.42;
  FM.forEach(p => { dark.push([[p[0], DY, p[1]], [p[0], DY + FH, p[1]], 0.0045]); dark.push([[p[0] - 0.025, DY + FH, p[1]], [p[0] + 0.025, DY + FH, p[1]], 0.003]); });
  const FLOODS = []; FM.forEach(p => [-1, 1].forEach(k => FLOODS.push([p[0] + k * 0.02, DY + FH + 0.008, p[1] + 0.01])));
  [[FM[0], V3(0.36, DY, 2.55)], [FM[1], V3(0.78, DY, 2.55)]].forEach(q => beam(V3(q[0][0], DY + FH, q[0][1] + 0.01), q[1], 0.3, 0xdfe8ff, 0.16, group));

  /* ---------------- lamp posts ---------------- */
  const heads = [];
  LAMPS.forEach(l => { const [x, z, h, wt] = l, y = wt ? DY : ground(x, z);
    dark.push([[x, y, z], [x, y + h, z], 0.0028]);
    heads.push([x, y + h + 0.003, z, wt ? [0.9, 0.95, 1] : [1, 0.58, 0.2]]);
    HAL.push([x, y + h, z, wt ? 0.13 : 0.16, ...(wt ? [0.75, 0.82, 1.0] : [1.0, 0.55, 0.18])]); });
  FLOODS.forEach(f => { heads.push([f[0], f[1], f[2], [1, 1, 1]]); HAL.push([f[0], f[1], f[2], 0.085, 0.75, 0.8, 0.9]); });
  { const m = new THREE.InstancedMesh(new THREE.BoxGeometry(0.016, 0.006, 0.012), lampM, heads.length), o = new THREE.Object3D(), c = new THREE.Color();
    heads.forEach((h, i) => { o.position.set(h[0], h[1], h[2]); o.updateMatrix(); m.setMatrixAt(i, o.matrix); m.setColorAt(i, c.setRGB(...h[3])); }); group.add(m); }
  // small point lights (tank rims, building doors) share the same halo pass; their bright cores:
  const tiny = HAL.filter(h => h[7]).map(h => [h[0], h[1], h[2], 0.0045]);
  dots(new THREE.SphereGeometry(1, 6, 4), ctx.LITE.warm, tiny, group);
  halos(HAL.map(h => h.slice(0, 7)), group);

  /* ---------------- boulders + distant islets ---------------- */
  const IC = new THREE.IcosahedronGeometry(1, 0);
  function rockGeo(seed, det) { const g = det ? new THREE.IcosahedronGeometry(1, det) : IC.clone(); const p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), k = 0.75 + 0.5 * vn(x * 2.1 + seed, z * 2.1 + y * 1.7 + seed * 0.37); p.setXYZ(i, x * k, y * k, z * k); } g.computeVertexNormals(); return g; }
  for (let i = 0; i < NO; i++) { if (rnd() < 0.35) continue;
    const [ox, oz] = OL[i], [nx, nz] = ON[i];
    // skip under the jetty
    if (Math.abs(ox - JX) < 0.1 && oz > 1.3) continue;
    const n = 1 + (rnd() < 0.4 ? 1 : 0);
    for (let k = 0; k < n; k++) { const o = -0.03 + rnd() * 0.09, x = ox - nx * o + (rnd() - 0.5) * 0.03, z = oz - nz * o + (rnd() - 0.5) * 0.03, s = 0.018 + rnd() * rnd() * 0.06;
      const y = Math.max(-0.03, hAt(x, z)) - s * 0.35;
      MG.add(rockGeo(i * 3.1 + k, s > 0.04 ? 1 : 0), rockM, x, y, z, rnd() * 3, rnd() * 3, rnd() * 3, s, s * (0.6 + rnd() * 0.4), s * (0.8 + rnd() * 0.4)); } }
  for (let i = 0; i < 260; i++) { const k = Math.floor(rnd() * NO), [ox, oz] = OL[k], [nx, nz] = ON[k], o = 0.02 + rnd() * 0.12, x = ox - nx * o, z = oz - nz * o; if (Math.abs(x - JX) < 0.1 && z > 1.3) continue;
    const y = hAt(x, z); if (y > GL - 0.02 || y < -0.02) continue; const s = 0.012 + rnd() * rnd() * 0.035; MG.add(rockGeo(i * 5.3 + 900, 0), rockM, x, y - s * 0.3, z, rnd() * 3, rnd() * 3, rnd() * 3, s, s * 0.7, s); }
  // rip-rap under the jetty root
  for (let i = 0; i < 26; i++) { const x = JX + (rnd() - 0.5) * 0.3, z = 1.48 + rnd() * 0.2; if (sd(x, z) > 0.08) continue; const s = 0.02 + rnd() * 0.025; MG.add(rockGeo(i * 7.7 + 200, 0), rockM, x, Math.max(-0.02, hAt(x, z)) - s * 0.3, z, rnd() * 3, rnd() * 3, 0, s); }
  // distant low islets
  if (opts.islets !== false) [[-7.2, -5.6, 1.5, 0.2, 0.55, 0.4], [6.4, -6.8, 0.9, 0.13, 0.4, 1.1], [9.0, -2.2, 0.55, 0.09, 0.3, 2.0]].forEach((q, i) => {
    MG.add(rockGeo(50 + i * 13, 3), rockM, q[0], -0.04, q[1], 0, q[5], 0, q[2], q[3], q[4]); MG.add(rockGeo(80 + i * 13, 2), rockM, q[0] + q[2] * 0.7, -0.03, q[1] + 0.1, 0, q[5], 0, q[2] * 0.35, q[3] * 0.6, q[4] * 0.5); });

  /* ---------------- flush static geometry ---------------- */
  MG.flush(group, true).forEach(m => { if (m.material === rockM) m.castShadow = false; });
  const mS = members(steel, M.steelW, 0.002, 5); group.add(mS); mS.castShadow = false;
  const mP = members(pipes, M.pipe, 0.004, 8); group.add(mP);
  const mD = members(dark, M.dark, 0.002, 5); group.add(mD); mD.castShadow = false;

  /* ---------------- surf / foam (animated shader ribbon) ---------------- */
  const fpos = [], fatt = [], fidx = [];
  const OFF = [0.09, 0.03, -0.02, -0.07, -0.13, -0.2, -0.27, -0.34];
  const SN = ON.map((_, i) => { let x = 0, z = 0; for (let k = -8; k <= 8; k++) { const q = ON[(i + k + NO) % NO], w = 1 - Math.abs(k) / 9; x += q[0] * w; z += q[1] * w; } const l = Math.hypot(x, z); return [x / l, z / l]; });
  const SW = [Math.cos(0.5), Math.sin(0.5)]; // swell comes from +x+z
  for (let i = 0; i <= NO; i++) { const ii = i % NO, [ox, oz] = OL[ii], [nx, nz] = SN[ii], len = i === NO ? OLen[NO - 1] + Math.hypot(OL[0][0] - OL[NO - 1][0], OL[0][1] - OL[NO - 1][1]) : OLen[ii];
    let ex = 0.35 + 0.65 * sst(-0.4, 0.8, nx * SW[0] + nz * SW[1]); ex *= 0.75 + 0.5 * fbm(ox * 2 + 5, oz * 2);
    if (oz > 1.2 && Math.abs(ox - JX) < 1.4) ex *= 0.7;                    // a bit calmer behind the ship
    OFF.forEach(o => { fpos.push(ox - nx * o, 0, oz - nz * o); fatt.push(-o, len, Math.min(1.2, ex)); }); }
  const R = OFF.length;
  for (let i = 0; i < NO; i++) for (let k = 0; k < R - 1; k++) { const a = i * R + k, b = a + 1, c = a + R, d = c + 1; fidx.push(a, b, c, b, d, c); }
  // berth wake: soft band along the ship side + round the dolphins
  const base = fpos.length / 3, WX0 = -2.5, WX1 = 3.4, WN = 60, WOFF = [-0.24, -0.12, -0.05, 0.0, 0.04];
  for (let i = 0; i <= WN; i++) { const x = WX0 + (WX1 - WX0) * i / WN, edge = sst(WX0, WX0 + 0.6, x) * sst(WX1, WX1 - 0.6, x);
    WOFF.forEach(o => { fpos.push(x, 0, SHIP_SIDE + o); fatt.push(-o - 0.01, x * 1.3 + 40, 0.17 * edge); }); }
  for (let i = 0; i < WN; i++) for (let k = 0; k < WOFF.length - 1; k++) { const a = base + i * WOFF.length + k, b = a + 1, c = a + WOFF.length, d = c + 1; fidx.push(a, c, b, b, c, d); }
  const fg = new THREE.BufferGeometry(); fg.setAttribute("position", new THREE.Float32BufferAttribute(fpos, 3)); fg.setAttribute("aF", new THREE.Float32BufferAttribute(fatt, 3)); fg.setIndex(fidx);
  const foamM = ctx.keep(new THREE.ShaderMaterial({ uniforms: { uT: U.t, uC: { value: new THREE.Color(0.68, 0.73, 0.82) }, uK: { value: 1 } }, transparent: true, depthWrite: false, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -4,
    vertexShader: `uniform float uT; attribute vec3 aF; varying vec3 vF; varying vec2 vW; ${WAVE}
      void main(){ vF = aF; vec4 wp = modelMatrix * vec4(position, 1.0); wp.y = waveH(wp.xz, uT) + 0.012; vW = wp.xz; gl_Position = projectionMatrix * viewMatrix * wp; }`,
    fragmentShader: `uniform float uT; uniform vec3 uC; uniform float uK; varying vec3 vF; varying vec2 vW; ${NOISE}
      void main(){
        float d = vF.x, L = vF.y, ex = vF.z;
        float n1 = fbm(vW * 6.0 + vec2(uT * 0.05, -uT * 0.04));
        float n3 = fbm(vW * 55.0 + vec2(uT * 0.25, uT * 0.17));
        float st = fbm(vec2(L * 16.0 + n1 * 3.0, d * 70.0 - uT * 0.35));          // streaks stretched along the shore
        float seg = smoothstep(0.3, 0.75, fbm(vec2(L * 1.6 + 3.0, uT * 0.03)));   // some stretches calm, some rough
        float e = ex * (0.6 + 0.9 * seg);
        float surge = 0.5 + 0.5 * sin(uT * 0.8 + L * 2.1 + n1 * 5.0);
        float run = d + 0.025 * surge - 0.012;                                   // swash in and out
        float edge = smoothstep(-0.03, 0.0, run) * exp(-max(run, 0.0) * 45.0);
        float ph = d * 42.0 + uT * 1.3 + n1 * 5.0 - L * 0.8;
        float crest = pow(0.5 + 0.5 * sin(ph), 12.0) * exp(-max(d, 0.0) * 11.0) * smoothstep(0.01, 0.05, d) * smoothstep(0.35, 0.65, st);
        float trail = smoothstep(0.5, 0.78, st) * exp(-max(d, 0.0) * 14.0) * (0.4 + 0.6 * surge);
        float f = edge * (0.75 + 0.5 * surge) * (0.45 + 0.55 * smoothstep(0.25, 0.55, st + 0.25 * n3)) + crest * 0.9 + trail * 0.6;
        f *= 0.7 + 0.6 * n3;
        float a = clamp(f * e * 1.3, 0.0, 0.92) * smoothstep(0.33, 0.18, d) * uK;
        gl_FragColor = vec4(uC * (0.75 + 0.4 * n3), a);
      }` }));
  const foam = new THREE.Mesh(fg, foamM); foam.frustumCulled = false; foam.renderOrder = 2; group.add(foam);

  function update(st) {
    redH.mat.uniforms.uK.value = redL.visible ? 1 : 0.0;
  }
  return { group, berth, update, foam: foamM, shore: OL };
}
