/* EQ exploding chip — real 3D (three.js). Original design: no real brand marks.
   CHIP3D.create(canvas) -> { size(w, h, wide), frame(q, now), dispose() }
   q = scroll position of the Chips scene: -1 (coming in from below) .. 0 (on screen) .. +1 (leaving upwards). */
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer.js";
import { RenderPass } from "three/examples/jsm/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/examples/jsm/postprocessing/UnrealBloomPass.js";
import { OutputPass } from "three/examples/jsm/postprocessing/OutputPass.js";

const RM = typeof matchMedia !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches;
let seed = 7;
const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
const sm = v => { v = Math.max(0, Math.min(1, v)); return v * v * (3 - 2 * v); };
const C01 = v => Math.max(0, Math.min(1, v));

function create(canvas) {
  const R = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance" });
  R.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
  R.outputColorSpace = THREE.SRGBColorSpace;
  R.toneMapping = THREE.ACESFilmicToneMapping; R.toneMappingExposure = 0.82;
  R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFSoftShadowMap;
  const MAXA = Math.min(8, R.capabilities.getMaxAnisotropy());
  const scene = new THREE.Scene(); scene.background = new THREE.Color(0x000000);
  const pm = new THREE.PMREMGenerator(R); const ENV = pm.fromScene(new RoomEnvironment(), 0.035).texture; scene.environment = ENV; pm.dispose();
  const cam = new THREE.PerspectiveCamera(30, 1, 0.1, 80);
  const fog = new THREE.Fog(0x000000, 10, 22); scene.fog = fog;
  const KEEP = []; // things to dispose
  const noFog2 = m => { KEEP.push(m); return m; };

  /* ---------- texture helpers ---------- */
  function CT(n, draw, srgb) {
    const c = document.createElement("canvas"); c.width = c.height = n; const g = c.getContext("2d"); draw(g, n);
    const t = new THREE.CanvasTexture(c); if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = MAXA; KEEP.push(t); return t;
  }
  function fit(t, w, d) { t.repeat.set(1 / w, 1 / d); t.offset.set(0.5, 0.5); return t; }
  function rr(g, X, Y, w, h, r) { g.beginPath(); g.moveTo(X + r, Y); g.arcTo(X + w, Y, X + w, Y + h, r); g.arcTo(X + w, Y + h, X, Y + h, r); g.arcTo(X, Y + h, X, Y, r); g.arcTo(X, Y, X + w, Y, r); g.closePath(); }
  // one drawing routine -> 3 maps: colour (c), orm (G = roughness, B = metalness) (o), bump (b)
  function maps(n, w, d, draw) {
    const out = {}; ["c", "o", "b"].forEach(m => { seed = 991; out[m] = fit(CT(n, (g, N) => draw(g, N, m), m === "c"), w, d); }); return out;
  }
  const orm = (r, m) => "rgb(0," + Math.round(r * 255) + "," + Math.round(m * 255) + ")";
  const bmp = v => "rgb(" + v + "," + v + "," + v + ")";

  /* ---------- geometry helpers ---------- */
  function rrPath(p, w, d, r) { const x = -w / 2, y = -d / 2; r = Math.min(r, w / 2, d / 2); p.moveTo(x + r, y); p.lineTo(x + w - r, y); p.quadraticCurveTo(x + w, y, x + w, y + r); p.lineTo(x + w, y + d - r); p.quadraticCurveTo(x + w, y + d, x + w - r, y + d); p.lineTo(x + r, y + d); p.quadraticCurveTo(x, y + d, x, y + d - r); p.lineTo(x, y + r); p.quadraticCurveTo(x, y, x + r, y); }
  function slab(w, d, h, r, bv, mats, hole, extraHoles) {
    const s = new THREE.Shape(); rrPath(s, w - 2 * bv, d - 2 * bv, Math.max(0.002, r - bv));
    if (hole) { const hp = new THREE.Path(); rrPath(hp, hole[0] + 2 * bv, hole[1] + 2 * bv, hole[2] + bv); s.holes.push(hp); }
    (extraHoles || []).forEach(c => { const hp = new THREE.Path(); hp.absarc(c[0], c[1], c[2] + bv, 0, Math.PI * 2, true); s.holes.push(hp); });
    const g = new THREE.ExtrudeGeometry(s, { depth: Math.max(0.0005, h - 2 * bv), bevelEnabled: bv > 0, bevelThickness: bv, bevelSize: bv, bevelSegments: 3, curveSegments: 10 });
    g.rotateX(-Math.PI / 2); g.translate(0, bv, 0);
    const m = new THREE.Mesh(g, mats); m.castShadow = true; m.receiveShadow = true; return m;
  }
  function inst(geo, mat, list, colors) { // list of [x,y,z, sx,sy,sz, ry]
    const m = new THREE.InstancedMesh(geo, mat, list.length), o = new THREE.Object3D();
    list.forEach((v, i) => { o.position.set(v[0], v[1], v[2]); o.scale.set(v[3] || 1, v[4] || 1, v[5] || 1); o.rotation.set(0, v[6] || 0, 0); o.updateMatrix(); m.setMatrixAt(i, o.matrix); if (colors) m.setColorAt(i, colors[i]); });
    m.castShadow = true; m.receiveShadow = true; return m;
  }

  /* ---------- materials ---------- */
  const M = {
    steel: new THREE.MeshPhysicalMaterial({ color: 0xc4c9cf, metalness: 1, roughness: 0.3, envMapIntensity: 0.8 }),
    gunmetal: new THREE.MeshPhysicalMaterial({ color: 0x5a6068, metalness: 1, roughness: 0.38 }),
    gold: new THREE.MeshPhysicalMaterial({ color: 0xf0c060, metalness: 1, roughness: 0.22 }),
    copper: new THREE.MeshPhysicalMaterial({ color: 0xd98a52, metalness: 1, roughness: 0.27 }),
    chrome: new THREE.MeshPhysicalMaterial({ color: 0xe8ecf0, metalness: 1, roughness: 0.14 }),
    blackPlastic: new THREE.MeshPhysicalMaterial({ color: 0x0e0f11, metalness: 0, roughness: 0.55, clearcoat: 0.2 }),
    fr4: new THREE.MeshPhysicalMaterial({ color: 0x1a1c1f, metalness: 0, roughness: 0.6 }),
    pcbEdge: new THREE.MeshPhysicalMaterial({ color: 0x0b4a2f, metalness: 0, roughness: 0.5 }),
    ceramic: new THREE.MeshPhysicalMaterial({ color: 0xb8915e, metalness: 0, roughness: 0.55 }),
    alu: new THREE.MeshPhysicalMaterial({ color: 0x2b2f35, metalness: 1, roughness: 0.42 }),
    choke: new THREE.MeshPhysicalMaterial({ color: 0x3c4046, metalness: 0.6, roughness: 0.5 }),
    glue: new THREE.MeshPhysicalMaterial({ color: 0x8b8f94, metalness: 0, roughness: 0.35, clearcoat: 0.6 })
  };
  Object.values(M).forEach(m => KEEP.push(m));

  const root = new THREE.Group(); scene.add(root);
  const stack = new THREE.Group(); root.add(stack);

  /* ================= LAYERS (bottom -> top) ================= */
  const L = [];
  function layer(obj, ya, ye) { stack.add(obj); L.push({ o: obj, ya, ye, tx: (rnd() - 0.5) * 0.06, tz: (rnd() - 0.5) * 0.06 }); return obj; }

  // 0. retention frame (gunmetal, brushed), 4 screw holes
  {
    const tx = maps(1024, 2.5, 2.5, (g, n, m) => {
      g.fillStyle = m === "c" ? "#8a9098" : m === "o" ? orm(0.36, 1) : bmp(128); g.fillRect(0, 0, n, n);
      for (let i = 0; i < 2200; i++) { const y = rnd() * n, a = rnd() * 0.1; g.fillStyle = m === "c" ? "rgba(255,255,255," + a * 0.6 + ")" : m === "o" ? "rgba(0," + (rnd() < 0.5 ? 255 : 0) + ",0," + a + ")" : "rgba(" + (rnd() < 0.5 ? "255,255,255" : "0,0,0") + "," + a * 0.5 + ")"; g.fillRect(0, y, n, 1); }
      if (m === "b") { g.strokeStyle = bmp(90); g.lineWidth = 3; rr(g, 26, 26, n - 52, n - 52, 40); g.stroke(); }
    });
    const mat = new THREE.MeshPhysicalMaterial({ map: tx.c, roughnessMap: tx.o, metalnessMap: tx.o, bumpMap: tx.b, bumpScale: 1, metalness: 1, roughness: 1 });
    const hs = 1.16; const f = slab(2.5, 2.5, 0.06, 0.14, 0.012, [mat, M.gunmetal], [2.1, 2.1, 0.06], [[-hs, -hs, 0.055], [hs, -hs, 0.055], [hs, hs, 0.055], [-hs, hs, 0.055]]);
    layer(f, 0.035, 0);
  }

  // 1. BGA plate with real gold solder balls
  {
    const g1 = new THREE.Group();
    const plate = slab(1.94, 1.94, 0.02, 0.04, 0.004, [M.fr4, M.fr4]); g1.add(plate);
    const list = [], K = 26, st = 1.8 / K;
    for (let i = 0; i < K; i++) for (let j = 0; j < K; j++) { if (i > 9 && i < 16 && j > 9 && j < 16) continue; list.push([-0.9 + st * (i + 0.5), 0.02, -0.9 + st * (j + 0.5), 1, 0.8, 1]); }
    const balls = inst(new THREE.SphereGeometry(st * 0.33, 14, 10), M.gold, list); g1.add(balls);
    const caps = []; for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) caps.push([-0.2 + i * 0.13, 0.032, -0.2 + j * 0.13, 1, 1, 1]);
    g1.add(inst(new THREE.BoxGeometry(0.07, 0.024, 0.036), M.ceramic, caps));
    layer(g1, 0, 0.42);
  }

  // 2. green substrate (solder mask, gold traces, SMD capacitors, gold edge pads)
  {
    const tx = maps(2048, 2.0, 2.0, (g, n, m) => {
      const C = (c, o, b) => (m === "c" ? c : m === "o" ? o : b);
      const lg = g.createLinearGradient(0, 0, n, n); lg.addColorStop(0, "#127a4e"); lg.addColorStop(1, "#0a5536");
      g.fillStyle = C(lg, orm(0.42, 0), bmp(128)); g.fillRect(0, 0, n, n);
      for (let i = 0; i < 9000; i++) { g.fillStyle = C("rgba(0,30,15," + rnd() * 0.18 + ")", "rgba(0," + Math.round(90 + rnd() * 60) + ",0,.25)", "rgba(0,0,0,.04)"); g.fillRect(rnd() * n, rnd() * n, 3, 3); }
      g.lineCap = "round"; g.lineJoin = "round";
      for (let i = 0; i < 160; i++) {
        const a = (i / 160) * Math.PI * 2 + rnd() * 0.02, r0 = n * 0.24, r1 = n * (0.36 + rnd() * 0.08), cx = n / 2, cy = n / 2;
        const x0 = cx + Math.cos(a) * r0, y0 = cy + Math.sin(a) * r0, x1 = cx + Math.cos(a) * r1, y1 = cy + Math.sin(a) * r1;
        g.beginPath(); g.moveTo(x0, y0); if (Math.abs(Math.cos(a)) > Math.abs(Math.sin(a))) g.lineTo(x1, y0 + (y1 - y0) * 0.3); else g.lineTo(x0 + (x1 - x0) * 0.3, y1); g.lineTo(x1, y1);
        g.strokeStyle = C("#c9a15a", orm(0.3, 1), bmp(150)); g.lineWidth = 3; g.stroke();
        g.fillStyle = C("#e2bd6e", orm(0.25, 1), bmp(160)); g.beginPath(); g.arc(x1, y1, 5, 0, 7); g.fill();
      }
      g.fillStyle = C("#e8c372", orm(0.22, 1), bmp(160)); for (let i = 24; i < n - 24; i += 16) { g.fillRect(i, 8, 8, 26); g.fillRect(i, n - 34, 8, 26); g.fillRect(8, i, 26, 8); g.fillRect(n - 34, i, 26, 8); }
      g.strokeStyle = C("rgba(235,240,230,.85)", orm(0.5, 0), bmp(140)); g.lineWidth = 3;
      rr(g, n * 0.22, n * 0.22, n * 0.56, n * 0.56, 10); g.stroke();
      g.beginPath(); g.moveTo(60, 60); g.lineTo(120, 60); g.lineTo(60, 120); g.closePath(); g.fillStyle = C("rgba(235,240,230,.85)", orm(0.5, 0), bmp(140)); g.fill();
      [[90, n - 90], [n - 90, 90]].forEach(p => { g.fillStyle = C("#e8c372", orm(0.2, 1), bmp(170)); g.beginPath(); g.arc(p[0], p[1], 14, 0, 7); g.fill(); g.strokeStyle = C("#0c5d3b", orm(0.4, 0), bmp(128)); g.lineWidth = 6; g.beginPath(); g.arc(p[0], p[1], 24, 0, 7); g.stroke(); });
    });
    const mat = new THREE.MeshPhysicalMaterial({ map: tx.c, roughnessMap: tx.o, metalnessMap: tx.o, bumpMap: tx.b, bumpScale: 2, metalness: 1, roughness: 1, clearcoat: 0.35, clearcoatRoughness: 0.35 });
    const g2 = new THREE.Group(); g2.add(slab(2.0, 2.0, 0.055, 0.05, 0.006, [mat, M.pcbEdge]));
    const caps = [], ends = [];
    for (let s = 0; s < 4; s++) for (let i = 0; i < 22; i++) {
      const t = -0.66 + i * 0.063, o = 0.72 + (i % 2) * 0.07, p = [[t, o], [t, -o], [o, t], [-o, t]][s], rot = s < 2 ? 0 : Math.PI / 2;
      caps.push([p[0], 0.055 + 0.012, p[1], 1, 1, 1, rot]);
      const dx = s < 2 ? 0.024 : 0, dz = s < 2 ? 0 : 0.024; ends.push([p[0] - dx, 0.055 + 0.012, p[1] - dz, 1, 1, 1, rot], [p[0] + dx, 0.055 + 0.012, p[1] + dz, 1, 1, 1, rot]);
    }
    g2.add(inst(new THREE.BoxGeometry(0.04, 0.024, 0.028), M.ceramic, caps));
    g2.add(inst(new THREE.BoxGeometry(0.009, 0.026, 0.03), M.chrome, ends));
    g2.add((() => { const b = slab(1.76, 1.76, 0.012, 0.1, 0.004, [M.glue, M.glue], [1.62, 1.62, 0.08]); b.position.y = 0.055; return b; })());
    const tiny = []; for (let s2 = 0; s2 < 4; s2++) for (let i = 0; i < 30; i++) { const t2 = -0.84 + i * 0.058, p2 = [[t2, 0.9], [t2, -0.9], [0.9, t2], [-0.9, t2]][s2]; tiny.push([p2[0], 0.055 + 0.007, p2[1], 1, 1, 1, s2 < 2 ? 0 : Math.PI / 2]); }
    g2.add(inst(new THREE.BoxGeometry(0.022, 0.014, 0.012), M.blackPlastic, tiny));
    layer(g2, 0.03, 0.82);
  }

  // 3. package carrier: main die (die-shot texture, iridescent) + 4 memory stacks
  let twinkle, dieTop;
  {
    const g3 = new THREE.Group();
    const ctx = maps(1024, 1.5, 1.5, (g, n, m) => {
      g.fillStyle = m === "c" ? "#16181c" : m === "o" ? orm(0.5, 0) : bmp(128); g.fillRect(0, 0, n, n);
      g.fillStyle = m === "c" ? "#d2aa58" : m === "o" ? orm(0.25, 1) : bmp(150);
      for (let i = 30; i < n - 30; i += 13) { g.fillRect(i, 12, 7, 7); g.fillRect(i, n - 19, 7, 7); g.fillRect(12, i, 7, 7); g.fillRect(n - 19, i, 7, 7); }
    });
    const cmat = new THREE.MeshPhysicalMaterial({ map: ctx.c, roughnessMap: ctx.o, metalnessMap: ctx.o, bumpMap: ctx.b, metalness: 1, roughness: 1 });
    g3.add(slab(1.5, 1.5, 0.03, 0.04, 0.005, [cmat, M.fr4]));
    // die shot: cores, caches, IO ring; colour drifts gold -> magenta -> blue (thin-film look)
    const dieTex = CT(2048, (g, n) => {
      g.fillStyle = "#07080b"; g.fillRect(0, 0, n, n);
      const K = 6, pad = 70, cell = (n - pad * 2) / K;
      const hue = (i, j) => { const u = (i + j) / (2 * K - 2); return u < 0.5 ? [48 - u * 2 * 120, 95, 58] : [-72 - (u - 0.5) * 2 * 140, 85, 58]; };
      for (let i = 0; i < K; i++) for (let j = 0; j < K; j++) {
        const x0 = pad + i * cell, y0 = pad + j * cell, [h, s, l] = hue(i, j);
        g.fillStyle = "hsl(" + h + "," + s + "%," + (l - 30) + "%)"; g.fillRect(x0 + 6, y0 + 6, cell - 12, cell - 12);
        // logic block (noise)
        for (let k = 0; k < 900; k++) { g.fillStyle = "hsla(" + (h + (rnd() - 0.5) * 30) + "," + s + "%," + (l - 10 + rnd() * 30) + "%," + (0.25 + rnd() * 0.5) + ")"; g.fillRect(x0 + 10 + rnd() * (cell * 0.55), y0 + 10 + rnd() * (cell - 20), 2 + rnd() * 6, 2 + rnd() * 3); }
        // cache arrays (fine stripes)
        const cx = x0 + cell * 0.62, cw = cell * 0.32;
        for (let k = 0; k < 2; k++) { const cy = y0 + 12 + k * (cell / 2 - 6), ch = cell / 2 - 18; g.fillStyle = "hsl(" + (h + 20) + "," + s + "%," + (l - 18) + "%)"; g.fillRect(cx, cy, cw, ch);
          g.fillStyle = "hsla(" + (h + 30) + ",100%," + (l + 15) + "%,.55)"; for (let y = cy + 2; y < cy + ch; y += 4) g.fillRect(cx + 2, y, cw - 4, 1.5); }
        g.strokeStyle = "rgba(0,0,0,.7)"; g.lineWidth = 4; g.strokeRect(x0 + 6, y0 + 6, cell - 12, cell - 12);
      }
      // IO ring
      g.fillStyle = "#c6a052"; for (let i = pad; i < n - pad; i += 18) { g.fillRect(i, 26, 10, 26); g.fillRect(i, n - 52, 10, 26); g.fillRect(26, i, 26, 10); g.fillRect(n - 52, i, 26, 10); }
      const gl = g.createLinearGradient(0, 0, n, n); gl.addColorStop(0, "rgba(255,255,255,.12)"); gl.addColorStop(0.5, "rgba(255,255,255,0)"); gl.addColorStop(1, "rgba(255,255,255,.08)"); g.fillStyle = gl; g.fillRect(0, 0, n, n);
    }, true);
    const dieMat = new THREE.MeshPhysicalMaterial({ map: dieTex, emissiveMap: dieTex, emissive: 0xffffff, emissiveIntensity: 0.35, metalness: 0.55, roughness: 0.2, iridescence: 1, iridescenceIOR: 1.7, iridescenceThicknessRange: [250, 800], clearcoat: 1, clearcoatRoughness: 0.08 });
    KEEP.push(dieMat);
    const dieSide = new THREE.MeshPhysicalMaterial({ color: 0x22252b, metalness: 0.7, roughness: 0.3 }); KEEP.push(dieSide);
    dieTop = new THREE.Group(); g3.add(dieTop);
    const fill = noFog2(new THREE.MeshPhysicalMaterial({ color: 0x0c0d10, roughness: 0.15, clearcoat: 1 })), bumps = [];
    [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach((q, n) => {
      const cx = q[0] * 0.205, cz = q[1] * 0.205, tx = dieTex.clone(); tx.repeat.set(0.5, 0.5); tx.offset.set(q[0] < 0 ? 0 : 0.5, q[1] < 0 ? 0.5 : 0); tx.needsUpdate = true; KEEP.push(tx);
      const dm = dieMat.clone(); dm.map = tx; dm.emissiveMap = tx; KEEP.push(dm);
      const d = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.022, 0.38), [dieSide, dieSide, dm, dieSide, dieSide, dieSide]); d.position.set(cx, 0.03 + 0.012 + 0.011, cz); d.castShadow = d.receiveShadow = true; dieTop.add(d);
      const fl = slab(0.41, 0.41, 0.014, 0.02, 0.004, [fill, fill], [0.375, 0.375, 0.004]); fl.position.set(cx, 0.03, cz); dieTop.add(fl);
      for (let k = 0; k < 9; k++) { const tq = -0.17 + k * 0.0425; bumps.push([cx + tq, 0.036, cz - 0.188], [cx + tq, 0.036, cz + 0.188], [cx - 0.188, 0.036, cz + tq], [cx + 0.188, 0.036, cz + tq]); }
    });
    dieTop.add(inst(new THREE.SphereGeometry(0.0075, 10, 8), M.gold, bumps));
    const hbmTex = CT(512, (g, n) => { const gr = g.createLinearGradient(0, 0, n, 0); gr.addColorStop(0, "#7c8ea6"); gr.addColorStop(0.5, "#d9e3ef"); gr.addColorStop(1, "#6f8098"); g.fillStyle = gr; g.fillRect(0, 0, n, n); g.fillStyle = "rgba(20,30,50,.35)"; for (let y = 20; y < n; y += 26) g.fillRect(16, y, n - 32, 5); }, true);
    const hbm = new THREE.MeshPhysicalMaterial({ map: hbmTex, metalness: 0.9, roughness: 0.22 }); KEEP.push(hbm);
    [[-0.6, -0.22], [-0.6, 0.22], [0.6, -0.22], [0.6, 0.22]].forEach(p => { const b = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.036, 0.34), [dieSide, dieSide, hbm, dieSide, dieSide, dieSide]); b.position.set(p[0], 0.03 + 0.018, p[1]); b.castShadow = b.receiveShadow = true; g3.add(b); });
    // twinkling cells on the die
    twinkle = new THREE.InstancedMesh(new THREE.PlaneGeometry(0.1, 0.1).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }), 10);
    twinkle.position.y = 0.03 + 0.0245; g3.add(twinkle);
    layer(g3, 0.085, 1.22);
  }

  // 4. fine shield mesh
  {
    const a = CT(1024, (g, n) => { g.fillStyle = "#000"; g.fillRect(0, 0, n, n); g.strokeStyle = "#fff"; g.lineWidth = 2.2; for (let i = 4; i < n; i += 13) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i, n); g.moveTo(0, i); g.lineTo(n, i); g.stroke(); } });
    const mm = new THREE.MeshPhysicalMaterial({ color: 0xa8b0b8, metalness: 1, roughness: 0.35, alphaMap: a, alphaTest: 0.5, side: THREE.DoubleSide }); KEEP.push(mm);
    const g4 = new THREE.Group();
    const pl = new THREE.Mesh(new THREE.PlaneGeometry(1.38, 1.38).rotateX(-Math.PI / 2), mm); pl.position.y = 0.006; pl.castShadow = true; g4.add(pl);
    g4.add(slab(1.52, 1.52, 0.014, 0.05, 0.003, [M.steel, M.steel], [1.38, 1.38, 0.02]));
    layer(g4, 0.12, 1.56);
  }

  // 5. copper heat spreader with real fins
  {
    const tx = maps(1024, 1.56, 1.56, (g, n, m) => {
      const lg = g.createLinearGradient(0, 0, n, n); lg.addColorStop(0, "#c77a45"); lg.addColorStop(0.5, "#f0ab7a"); lg.addColorStop(1, "#b8693a");
      g.fillStyle = m === "c" ? lg : m === "o" ? orm(0.26, 1) : bmp(128); g.fillRect(0, 0, n, n);
      for (let i = 0; i < 260; i++) { const r = rnd() * n * 0.7; g.strokeStyle = m === "c" ? "rgba(90,35,10," + rnd() * 0.08 + ")" : m === "o" ? "rgba(0," + (rnd() < 0.5 ? 200 : 40) + ",255,.12)" : "rgba(0,0,0,.05)"; g.lineWidth = 1; g.beginPath(); g.arc(n * 0.5, n * 0.5, r, 0, 7); g.stroke(); }
      [[50, 50], [n - 50, 50], [50, n - 50], [n - 50, n - 50]].forEach(p => { g.fillStyle = m === "c" ? "#3a1608" : m === "o" ? orm(0.7, 0.3) : bmp(40); g.beginPath(); g.arc(p[0], p[1], 20, 0, 7); g.fill(); });
    });
    const cm = new THREE.MeshPhysicalMaterial({ map: tx.c, roughnessMap: tx.o, metalnessMap: tx.o, bumpMap: tx.b, metalness: 1, roughness: 1 }); KEEP.push(cm);
    const g5 = new THREE.Group(); g5.add(slab(1.56, 1.56, 0.045, 0.08, 0.008, [cm, M.copper]));
    const fins = []; for (let i = 0; i < 19; i++) fins.push([0, 0.045 + 0.018, -0.6 + i * (1.2 / 18), 1, 1, 1]);
    g5.add(inst(new THREE.BoxGeometry(1.24, 0.036, 0.022), M.copper, fins));
    layer(g5, 0.13, 1.88);
  }

  // 6. thermal pad (soft blue)
  {
    const pt = CT(512, (g, n) => { g.fillStyle = "#a7c6d8"; g.fillRect(0, 0, n, n); for (let i = 0; i < 500; i++) { g.fillStyle = "rgba(255,255,255," + rnd() * 0.1 + ")"; g.beginPath(); g.arc(rnd() * n, rnd() * n, 2 + rnd() * 10, 0, 7); g.fill(); } }, true);
    fit(pt, 1.32, 1.32);
    const pmat = new THREE.MeshPhysicalMaterial({ map: pt, roughness: 0.62, metalness: 0, sheen: 1, sheenColor: new THREE.Color(0xdff2ff), sheenRoughness: 0.5, transparent: true, opacity: 0.93 }); KEEP.push(pmat);
    layer(slab(1.32, 1.32, 0.024, 0.07, 0.008, [pmat, pmat]), 0.19, 2.2);
  }

  // 7. lid (brushed nickel, laser-engraved EQ, lime light line, pin-1 mark, data matrix, lot code)
  let lime;
  {
    const tx = maps(2048, 1.6, 1.6, (g, n, m) => {
      const lg = g.createLinearGradient(0, 0, n, n); lg.addColorStop(0, "#aeb3b9"); lg.addColorStop(0.5, "#d3d7db"); lg.addColorStop(1, "#a4a9af");
      g.fillStyle = m === "c" ? lg : m === "o" ? orm(0.26, 1) : bmp(140); g.fillRect(0, 0, n, n);
      for (let i = 0; i < 5000; i++) { const y = rnd() * n, a = rnd(); g.fillStyle = m === "c" ? "rgba(" + (a < 0.5 ? "255,255,255" : "40,44,50") + "," + rnd() * 0.07 + ")" : m === "o" ? "rgba(0," + (a < 0.5 ? 255 : 0) + ",255," + rnd() * 0.12 + ")" : "rgba(" + (a < 0.5 ? "255,255,255" : "0,0,0") + "," + rnd() * 0.06 + ")"; g.fillRect(rnd() * n * 0.4, y, n * (0.3 + rnd() * 0.8), 1.2); }
      const ink = m === "c" ? "#5d636a" : m === "o" ? orm(0.62, 1) : bmp(70);
      g.strokeStyle = ink; g.lineWidth = 5; rr(g, 70, 70, n - 140, n - 140, 34); g.stroke();
      g.font = "800 560px -apple-system,'Helvetica Neue',Arial,sans-serif"; g.textAlign = "center"; g.textBaseline = "middle";
      g.fillStyle = ink; g.fillText("EQ", n / 2, n * 0.46);
      g.font = "600 70px ui-monospace,Menlo,monospace"; g.fillText("EQ CORE · 26", n / 2, n * 0.7);
      g.font = "500 54px ui-monospace,Menlo,monospace"; g.fillText("X426B · 0117 · RESEARCH", n / 2, n * 0.77);
      g.beginPath(); g.moveTo(130, 130); g.lineTo(230, 130); g.lineTo(130, 230); g.closePath(); g.fill();
      for (let i = 0; i < 12; i++) for (let j = 0; j < 12; j++) if (i === 0 || j === 11 || rnd() < 0.45) g.fillRect(n - 330 + i * 16, n - 330 + j * 16, 14, 14);
    });
    const lm = new THREE.MeshPhysicalMaterial({ map: tx.c, roughnessMap: tx.o, metalnessMap: tx.o, bumpMap: tx.b, bumpScale: 3, metalness: 1, roughness: 1, anisotropy: 0.7, envMapIntensity: 1.0 }); KEEP.push(lm);
    const g7 = new THREE.Group();
    g7.add(slab(1.72, 1.72, 0.03, 0.09, 0.008, [M.steel, M.steel]));
    const top = slab(1.6, 1.6, 0.064, 0.12, 0.026, [lm, M.steel]); top.position.y = 0.03; g7.add(top);
    lime = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.004, 0.016), new THREE.MeshBasicMaterial({ color: new THREE.Color(0xb9f12f).multiplyScalar(3) }));
    lime.position.set(0, 0.091, 0.215); g7.add(lime);
    layer(g7, 0.2, 2.5);
  }

  /* ---------- screws (real threads) ---------- */
  const screws = [];
  {
    const prof = [new THREE.Vector2(0, -0.34)]; for (let y = -0.32; y < -0.01; y += 0.016) { prof.push(new THREE.Vector2(0.026, y)); prof.push(new THREE.Vector2(0.034, y + 0.008)); }
    prof.push(new THREE.Vector2(0.03, 0)); prof.push(new THREE.Vector2(0.07, 0)); prof.push(new THREE.Vector2(0.078, 0.012)); prof.push(new THREE.Vector2(0.072, 0.04)); prof.push(new THREE.Vector2(0.0, 0.046));
    const sg = new THREE.LatheGeometry(prof, 28); KEEP.push(sg);
    const slot = new THREE.MeshPhysicalMaterial({ color: 0x0b0c0e, roughness: 0.7 }); KEEP.push(slot);
    [[-1.16, -1.16], [1.16, -1.16], [1.16, 1.16], [-1.16, 1.16]].forEach(c => {
      const g = new THREE.Group(), s = new THREE.Mesh(sg, M.chrome); s.castShadow = true; g.add(s);
      const a = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.012, 0.016), slot); a.position.y = 0.042; g.add(a); const b = a.clone(); b.rotation.y = Math.PI / 2; g.add(b);
      stack.add(g); screws.push({ g, c });
    });
  }

  /* ---------- tiny parts floating round the chip ---------- */
  const parts = [];
  for (let i = 0; i < 18; i++) {
    const g = new THREE.Group(), k = i % 3, body = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.05, 0.06), k === 0 ? M.ceramic : k === 1 ? M.blackPlastic : M.choke);
    body.castShadow = true; g.add(body);
    [-1, 1].forEach(sx => { const e = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.054, 0.064), M.chrome); e.position.x = sx * 0.05; g.add(e); });
    const sc = 0.7 + rnd() * 0.7; g.scale.setScalar(sc);
    root.add(g); parts.push({ g, a: rnd() * Math.PI * 2, r: 1.9 + rnd() * 0.9, y: 0.4 + rnd() * 2.4, sp: (rnd() < 0.5 ? -1 : 1) * (0.05 + rnd() * 0.08), rx: rnd() * 6, ry: rnd() * 6 });
  }

  /* ================= MOTHERBOARD ================= */
  const BS = 6.5; // board half size
  const TRACES = [];
  for (let side = 0; side < 4; side++) for (let b = 0; b < 7; b++) {
    const k = 3 + Math.floor(rnd() * 4), off = -1.1 + b * 0.36 + rnd() * 0.08, L1 = 1.6 + rnd() * 0.5, turn = rnd() < 0.5 ? -1 : 1, L2 = 0.3 + rnd() * 0.9, L3 = 0.8 + rnd() * 2.4;
    for (let j = 0; j < k; j++) {
      const o = off + j * 0.05, pts = [[1.45, o], [L1 + j * 0.05 * turn, o], [L1 + L2 + j * 0.05 * turn, o + L2 * turn], [L1 + L2 + L3, o + L2 * turn]];
      TRACES.push(pts.map(p => side === 0 ? p : side === 1 ? [-p[1], p[0]] : side === 2 ? [-p[0], -p[1]] : [p[1], -p[0]]));
    }
  }
  {
    const U = 2048 / (2 * BS), toB = (x, z) => [(x + BS) * U, (z + BS) * U]; // board texture: v flipped (shape y = -z)
    const tx = maps(2048, 2 * BS, 2 * BS, (g, n, m) => {
      const C = (c, o, b) => (m === "c" ? c : m === "o" ? o : b);
      g.fillStyle = C("#06100b", orm(0.55, 0), bmp(128)); g.fillRect(0, 0, n, n);
      for (let i = 0; i < 12000; i++) { g.fillStyle = C("rgba(60,110,80," + rnd() * 0.06 + ")", "rgba(0," + Math.round(100 + rnd() * 80) + ",0,.2)", "rgba(0,0,0,.03)"); g.fillRect(rnd() * n, rnd() * n, 2, 2); }
      g.lineCap = "round"; g.lineJoin = "round";
      TRACES.forEach(tr => { g.beginPath(); tr.forEach((p, i) => { const q = toB(p[0], p[1]); i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1]); }); g.strokeStyle = C("#a8834a", orm(0.32, 1), bmp(150)); g.lineWidth = 2.6; g.stroke();
        const e = toB(tr[3][0], tr[3][1]); g.fillStyle = C("#d7b064", orm(0.25, 1), bmp(160)); g.beginPath(); g.arc(e[0], e[1], 5, 0, 7); g.fill(); g.fillStyle = C("#050a07", orm(0.6, 0), bmp(90)); g.beginPath(); g.arc(e[0], e[1], 2, 0, 7); g.fill(); });
      // silkscreen outlines + small designators
      g.strokeStyle = C("rgba(220,226,220,.55)", orm(0.5, 0), bmp(135)); g.lineWidth = 1.6; g.fillStyle = C("rgba(220,226,220,.55)", orm(0.5, 0), bmp(135)); g.font = "600 11px ui-monospace,Menlo,monospace";
      for (let i = 0; i < 70; i++) { const x = (rnd() - 0.5) * 2 * BS * 0.8, z = (rnd() - 0.5) * 2 * BS * 0.8; if (Math.abs(x) < 1.8 && Math.abs(z) < 1.8) continue; const p = toB(x, z); g.strokeRect(p[0], p[1], 14 + rnd() * 20, 8 + rnd() * 10); g.fillText((rnd() < 0.5 ? "C" : "R") + Math.floor(rnd() * 400), p[0], p[1] - 4); }
      const s0 = toB(-1.42, 1.42), sw = 2.84 * U; g.strokeRect(s0[0], s0[1], sw, sw);
    });
    const bm = new THREE.MeshPhysicalMaterial({ map: tx.c, roughnessMap: tx.o, metalnessMap: tx.o, bumpMap: tx.b, bumpScale: 1.5, metalness: 1, roughness: 1, envMapIntensity: 0.18 }); KEEP.push(bm);
    const board = new THREE.Mesh(new THREE.PlaneGeometry(2 * BS, 2 * BS).rotateX(-Math.PI / 2), bm);
    // PlaneGeometry uv: (0,0) = (-BS, +BS)? set so texture matches toB(): plane uv u = (x+BS)/2BS, v = (BS - z')... after rotateX(-PI/2) plane y -> -z, uv v=1 at y=+BS -> z=-BS
    board.material.map.repeat.set(1, 1); board.material.map.offset.set(0, 0);
    [tx.o, tx.b].forEach(t => { t.repeat.set(1, 1); t.offset.set(0, 0); });
    board.position.y = -0.06; board.receiveShadow = true; root.add(board);
    const va = CT(512, (g, n) => { const gr = g.createRadialGradient(n / 2, n / 2, n * 0.16, n / 2, n / 2, n * 0.5); gr.addColorStop(0, "#000"); gr.addColorStop(1, "#fff"); g.fillStyle = gr; g.fillRect(0, 0, n, n); });
    const vig = new THREE.Mesh(new THREE.PlaneGeometry(2 * BS + 0.02, 2 * BS + 0.02).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0x000000, alphaMap: va, transparent: true, depthWrite: false, fog: false }));
    vig.position.y = -0.0585; vig.renderOrder = 1; root.add(vig);
  }
  // socket base with gold LGA pin field
  {
    const tx = maps(1024, 2.72, 2.72, (g, n, m) => {
      g.fillStyle = m === "c" ? "#121316" : m === "o" ? orm(0.5, 0) : bmp(128); g.fillRect(0, 0, n, n);
      const f0 = n * 0.15, fw = n * 0.7, K = 64, st = fw / K;
      for (let i = 0; i < K; i++) for (let j = 0; j < K; j++) { if (i > 24 && i < 40 && j > 24 && j < 40) continue; g.fillStyle = m === "c" ? "#d9b263" : m === "o" ? orm(0.2, 1) : bmp(175); g.fillRect(f0 + i * st + st * 0.3, f0 + j * st + st * 0.25, st * 0.4, st * 0.5); }
    });
    const sm2 = new THREE.MeshPhysicalMaterial({ map: tx.c, roughnessMap: tx.o, metalnessMap: tx.o, bumpMap: tx.b, bumpScale: 2, metalness: 1, roughness: 1 }); KEEP.push(sm2);
    const s = slab(2.72, 2.72, 0.05, 0.06, 0.008, [sm2, M.blackPlastic]); s.position.y = -0.06; root.add(s);
    // LGA spring pins (tilted gold contacts that catch the light)
    { const pins = [], K = 60, f0 = -0.92, st = 1.84 / K; for (let i = 0; i < K; i++) for (let j = 0; j < K; j++) { if (i > 22 && i < 38 && j > 22 && j < 38) continue; pins.push([f0 + (i + 0.5) * st, -0.006, f0 + (j + 0.5) * st]); }
      const pm2 = new THREE.InstancedMesh(new THREE.BoxGeometry(0.009, 0.003, 0.024), M.gold, pins.length), o2 = new THREE.Object3D();
      pins.forEach((v, i) => { o2.position.set(v[0], v[1], v[2]); o2.rotation.set(0.55, 0, 0); o2.updateMatrix(); pm2.setMatrixAt(i, o2.matrix); }); root.add(pm2); }
  }
  // power stage: chokes + finned heatsink, capacitors, memory slots, small chips, SMD scatter
  {
    const ch = []; for (let i = 0; i < 8; i++) { ch.push([2.15, 0.06, -1.35 + i * 0.38, 1, 1, 1]); ch.push([-1.35 + i * 0.38, 0.06, -2.15, 1, 1, 1]); }
    root.add(inst(new THREE.BoxGeometry(0.28, 0.24, 0.28), M.choke, ch));
    const hb = new THREE.Mesh(new THREE.BoxGeometry(2.9, 0.12, 0.62), M.alu); hb.position.set(0.15, 0.08, -2.75); hb.castShadow = hb.receiveShadow = true; root.add(hb);
    const fins = []; for (let i = 0; i < 34; i++) fins.push([-1.25 + i * 0.085, 0.3, -2.75, 1, 1, 1]); root.add(inst(new THREE.BoxGeometry(0.03, 0.34, 0.6), M.alu, fins));
    const hb2 = hb.clone(); hb2.rotation.y = Math.PI / 2; hb2.position.set(2.75, 0.08, 0.15); root.add(hb2);
    const fins2 = []; for (let i = 0; i < 34; i++) fins2.push([2.75, 0.3, -1.25 + i * 0.085, 1, 1, 1, Math.PI / 2]); root.add(inst(new THREE.BoxGeometry(0.03, 0.34, 0.6), M.alu, fins2));
    const capTop = CT(256, (g, n) => { const gr = g.createRadialGradient(n * 0.4, n * 0.4, 4, n / 2, n / 2, n / 2); gr.addColorStop(0, "#f2f4f6"); gr.addColorStop(1, "#7d838a"); g.fillStyle = gr; g.fillRect(0, 0, n, n); g.strokeStyle = "rgba(0,0,0,.5)"; g.lineWidth = 10; g.beginPath(); g.moveTo(n * 0.2, n / 2); g.lineTo(n * 0.8, n / 2); g.moveTo(n / 2, n * 0.2); g.lineTo(n / 2, n * 0.8); g.stroke(); }, true);
    const ctm = new THREE.MeshPhysicalMaterial({ map: capTop, metalness: 1, roughness: 0.3 }), csl = new THREE.MeshPhysicalMaterial({ color: 0x15171b, roughness: 0.35, clearcoat: 0.8 }); KEEP.push(ctm, csl);
    [[-2.0, -2.0], [-2.3, -2.0], [-2.6, -2.0], [-2.0, -2.35], [2.2, 2.3], [2.5, 2.3], [2.2, 2.6]].forEach(p => { const c = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.3, 28), [csl, ctm, csl]); c.position.set(p[0], 0.09, p[1]); c.castShadow = true; root.add(c); });
    for (let i = 0; i < 4; i++) { const d = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.13, 5.2), M.blackPlastic); d.position.set(3.4 + i * 0.32, 0.005, 0); d.castShadow = d.receiveShadow = true; root.add(d);
      [-2.68, 2.68].forEach(z => { const l = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.18, 0.14), new THREE.MeshPhysicalMaterial({ color: 0x2a2d33, roughness: 0.4 })); l.position.set(3.4 + i * 0.32, 0.03, z); root.add(l); }); }
    [[-2.9, 2.9, 0.5], [3.4, -3.2, 0.4], [-3.6, -0.2, 0.36]].forEach(c => { const q = new THREE.Mesh(new THREE.BoxGeometry(c[2], 0.06, c[2]), M.blackPlastic); q.position.set(c[0], -0.03, c[1]); q.castShadow = true; root.add(q);
      const legs = []; for (let k = 0; k < 10; k++) { const t = -c[2] / 2 + 0.04 + k * (c[2] - 0.08) / 9; legs.push([c[0] + t, -0.05, c[1] - c[2] / 2 - 0.03], [c[0] + t, -0.05, c[1] + c[2] / 2 + 0.03], [c[0] - c[2] / 2 - 0.03, -0.05, c[1] + t, 1, 1, 1, Math.PI / 2], [c[0] + c[2] / 2 + 0.03, -0.05, c[1] + t, 1, 1, 1, Math.PI / 2]); }
      root.add(inst(new THREE.BoxGeometry(0.02, 0.016, 0.06), M.chrome, legs)); });
    const smd = [], col = []; for (let i = 0; i < 320; i++) { const a = rnd() * Math.PI * 2, r = 1.55 + Math.pow(rnd(), 0.7) * 4.2, x = Math.cos(a) * r, z = Math.sin(a) * r; if ((x > 1.9 && x < 3.1) || (z < -1.9 && z > -3.1) || x > 3.2) continue; smd.push([x, -0.045, z, 1, 1, 1, rnd() < 0.5 ? 0 : Math.PI / 2]); col.push(new THREE.Color(rnd() < 0.6 ? 0xb9915e : 0x16171a)); }
    root.add(inst(new THREE.BoxGeometry(0.06, 0.028, 0.032), new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.5 }), smd, col));
  }
  // glowing bits: LEDs, RGB socket strip, data pulses
  const LED = [], ledCol = [];
  for (let i = 0; i < 14; i++) { LED.push({ x: (rnd() - 0.5) * 8, z: (rnd() - 0.5) * 8, ph: rnd() * 6, sp: 0.6 + rnd() * 2.2 }); }
  LED.forEach(l => { if (Math.abs(l.x) < 1.8 && Math.abs(l.z) < 1.8) l.x += 3; });
  const ledM = new THREE.InstancedMesh(new THREE.BoxGeometry(0.05, 0.03, 0.03), new THREE.MeshBasicMaterial({ color: 0xffffff }), LED.length);
  { const o = new THREE.Object3D(); LED.forEach((l, i) => { o.position.set(l.x, -0.04, l.z); o.updateMatrix(); ledM.setMatrixAt(i, o.matrix); ledM.setColorAt(i, new THREE.Color(0, 0, 0)); }); root.add(ledM); }
  const LEDC = [new THREE.Color(0xb9f12f), new THREE.Color(0x66e0ff), new THREE.Color(0xff4fb0), new THREE.Color(0xffffff)];
  const strip = []; { const s = 1.5, w = 0.012; [[0, -s, 2 * s, w], [0, s, 2 * s, w], [-s, 0, w, 2 * s], [s, 0, w, 2 * s]].forEach(v => { const m = new THREE.Mesh(new THREE.BoxGeometry(v[2], 0.008, v[3]), new THREE.MeshBasicMaterial({ color: 0xffffff })); m.position.set(v[0], -0.03, v[1]); root.add(m); strip.push(m); }); }
  const PN = 30, PT = 7, pulse = new THREE.InstancedMesh(new THREE.SphereGeometry(0.016, 8, 6), new THREE.MeshBasicMaterial({ color: 0xffffff }), PN * PT);
  const PUL = Array.from({ length: PN }, (_, i) => ({ tr: TRACES[Math.floor(rnd() * TRACES.length)], ph: rnd(), sp: 0.12 + rnd() * 0.16, c: i % 4 === 0 ? new THREE.Color(1, 0.8, 0.4) : i % 3 === 0 ? new THREE.Color(0.4, 0.9, 1) : new THREE.Color(0.73, 0.95, 0.18) }));
  root.add(pulse);
  function along(tr, d) { for (let i = 0; i < 3; i++) { const l = Math.hypot(tr[i + 1][0] - tr[i][0], tr[i + 1][1] - tr[i][1]); if (d <= l || i === 2) { const f = Math.min(1, d / l); return [tr[i][0] + (tr[i + 1][0] - tr[i][0]) * f, tr[i][1] + (tr[i + 1][1] - tr[i][1]) * f]; } d -= l; } }
  const trLen = tr => { let s = 0; for (let i = 0; i < 3; i++) s += Math.hypot(tr[i + 1][0] - tr[i][0], tr[i + 1][1] - tr[i][1]); return s; };
  PUL.forEach(p => p.L = trLen(p.tr));

  // sparks + shock ring + dust
  const SPN = 140, spG = new THREE.BufferGeometry(), spP = new Float32Array(SPN * 3), spC = new Float32Array(SPN * 3), SP = [];
  spG.setAttribute("position", new THREE.BufferAttribute(spP, 3)); spG.setAttribute("color", new THREE.BufferAttribute(spC, 3));
  const sparks = new THREE.Points(spG, new THREE.PointsMaterial({ size: 0.045, vertexColors: true, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false })); sparks.frustumCulled = false; root.add(sparks);
  const ring = new THREE.Mesh(new THREE.RingGeometry(0.97, 1, 128).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: new THREE.Color(0.73, 0.95, 0.18).multiplyScalar(2), transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false }));
  ring.position.y = -0.02; root.add(ring);
  const DN = 260, dG = new THREE.BufferGeometry(), dP = new Float32Array(DN * 3), DUST = [];
  for (let i = 0; i < DN; i++) DUST.push([(rnd() - 0.5) * 7, rnd() * 4, (rnd() - 0.5) * 7, 0.02 + rnd() * 0.05]);
  dG.setAttribute("position", new THREE.BufferAttribute(dP, 3));
  const dust = new THREE.Points(dG, new THREE.PointsMaterial({ size: 0.018, color: 0xd8f5a0, transparent: true, opacity: 0.45, blending: THREE.AdditiveBlending, depthWrite: false })); dust.frustumCulled = false; root.add(dust);

  /* ---------- lights ---------- */
  scene.add(new THREE.HemisphereLight(0x8da0b8, 0x050505, 0.12));
  const key = new THREE.DirectionalLight(0xfff4e8, 2.6); key.position.set(-3.5, 7, 4.5); key.target.position.set(0, 1, 0); key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048); Object.assign(key.shadow.camera, { left: -7, right: 7, top: 7, bottom: -7, near: 1, far: 26 }); key.shadow.bias = -0.0004; key.shadow.normalBias = 0.015;
  scene.add(key, key.target);
  const rim = new THREE.DirectionalLight(0x9db8ff, 1.0); rim.position.set(4, 3, -6); scene.add(rim);
  const under = new THREE.PointLight(0xb9f12f, 6, 7, 2); under.position.set(0, 0.25, 0); root.add(under);
  const rgb1 = new THREE.PointLight(0x66e0ff, 5, 6, 2), rgb2 = new THREE.PointLight(0xff4fb0, 4, 6, 2); root.add(rgb1, rgb2);

  /* ---------- post ---------- */
  const comp = new EffectComposer(R); comp.addPass(new RenderPass(scene, cam));
  const bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), 0.38, 0.45, 1.6); comp.addPass(bloom); comp.addPass(new OutputPass());

  /* ---------- state ---------- */
  let BLOOM = 0.38, W = 1, H = 1, WIDE = true, E = 0, lastE = 0, ringT = -1, last = 0, dist = 10;
  function size(w, h, wide) {
    W = w; H = h; WIDE = wide; R.setSize(w, h, false); comp.setSize(w, h); bloom.resolution.set(w / 2, h / 2); BLOOM = wide ? 0.38 : 0.16; bloom.threshold = wide ? 1.6 : 2.4;
    cam.aspect = w / h; const t = Math.tan(THREE.MathUtils.degToRad(cam.fov / 2));
    const needH = wide ? 4.2 : 3.6, needW = wide ? 4.4 : 4.3; dist = 1.3 * Math.max(needH / 2 / t / (wide ? 0.86 : 0.5), needW / 2 / t / cam.aspect / 0.92);
    OX = wide ? -w * 0.19 : 0; OY = wide ? -h * 0.02 : h * 0.17; cam.setViewOffset(w, h, OX, OY, w, h);
    fog.near = dist - 0.5; fog.far = dist + 5.5; cam.updateProjectionMatrix(); layoutCorner();
  }
  const tmpO = new THREE.Object3D(), tc = new THREE.Color();
  /* ================= SUPPLY-CHAIN CORNER: quartz -> ingot -> wafers -> chip printing ================= */
  const noFog = m => { m.fog = false; KEEP.push(m); return m; };
  // --- wafer ---
  const WR = 1.5, DW = 2 * WR / 26, DH = 2 * WR / 22; // die size (world)
  const DIES = [];
  for (let i = -13; i < 13; i++) for (let j = -11; j < 11; j++) { const x0 = i * DW, z0 = j * DH, cs = [[x0, z0], [x0 + DW, z0], [x0, z0 + DH], [x0 + DW, z0 + DH]], inn = cs.every(c => Math.hypot(c[0], c[1]) < WR * 0.94); if (inn) DIES.push([x0 + DW / 2, z0 + DH / 2, i, j]); }
  const wmaps = {};
  ["c", "o", "b"].forEach(m => {
    seed = 4242;
    wmaps[m] = CT(2048, (g, n) => {
      const S = n / (2 * WR), P = (x, z) => [n / 2 + x * S, n / 2 + z * S], C = (c, o, b) => (m === "c" ? c : m === "o" ? o : b);
      const gr = g.createRadialGradient(n * 0.42, n * 0.38, n * 0.02, n / 2, n / 2, n * 0.5); gr.addColorStop(0, "#b4b9c8"); gr.addColorStop(1, "#6a6f80");
      g.fillStyle = C(gr, orm(0.06, 1), bmp(140)); g.fillRect(0, 0, n, n);
      for (let i = -13; i < 13; i++) for (let j = -11; j < 11; j++) {
        const x0 = i * DW, z0 = j * DH, cs = [[x0, z0], [x0 + DW, z0], [x0, z0 + DH], [x0 + DW, z0 + DH]], inn = cs.every(c => Math.hypot(c[0], c[1]) < WR * 0.94), any = cs.some(c => Math.hypot(c[0], c[1]) < WR * 0.97);
        if (!any) continue; const p = P(x0, z0), w = DW * S, h = DH * S, hue = 228 + (i + j) * 2.2 + rnd() * 8, L0 = inn ? 52 : 36;
        g.fillStyle = C("hsl(" + hue + ",22%," + L0 + "%)", orm(inn ? 0.16 : 0.1, 1), bmp(128)); g.fillRect(p[0] + 3, p[1] + 3, w - 6, h - 6);
        if (!inn) continue;
        // inside one die: core blocks, cache stripes, pad ring
        g.fillStyle = C("hsl(" + (hue + 25) + ",34%,64%)", orm(0.2, 1), bmp(150)); g.fillRect(p[0] + w * 0.12, p[1] + h * 0.14, w * 0.4, h * 0.34); g.fillRect(p[0] + w * 0.12, p[1] + h * 0.54, w * 0.4, h * 0.3);
        g.fillStyle = C("hsl(" + (hue - 20) + ",40%,72%)", orm(0.12, 1), bmp(160)); for (let k = 0; k < 7; k++) g.fillRect(p[0] + w * 0.6, p[1] + h * (0.16 + k * 0.1), w * 0.28, h * 0.05);
        g.fillStyle = C("rgba(230,200,140,.7)", orm(0.15, 1), bmp(170)); for (let k = 0; k < 8; k++) { g.fillRect(p[0] + w * (0.1 + k * 0.1), p[1] + 6, w * 0.04, 3); g.fillRect(p[0] + w * (0.1 + k * 0.1), p[1] + h - 9, w * 0.04, 3); }
      }
      // diffraction rainbow sweep (thin-film + grating look)
      if (m === "c" && g.createConicGradient) { const cg = g.createConicGradient(0.6, n / 2, n / 2); ["#ff3d7f", "#ffb03d", "#f5ff4a", "#3dffa2", "#3db8ff", "#8a5cff", "#ff3d7f"].forEach((c, k) => cg.addColorStop(k / 6, c)); g.globalAlpha = 0.16; g.globalCompositeOperation = "overlay"; g.fillStyle = cg; g.beginPath(); g.arc(n / 2, n / 2, n * 0.47, 0, 7); g.fill(); g.globalAlpha = 1; g.globalCompositeOperation = "source-over"; }
      // flat edge ring + notch
      g.strokeStyle = C("#b9bdc8", orm(0.04, 1), bmp(140)); g.lineWidth = n * 0.02; g.beginPath(); g.arc(n / 2, n / 2, n * 0.49, 0, 7); g.stroke();
      g.fillStyle = "#000"; g.beginPath(); g.arc(n / 2, n - 4, 14, 0, 7); g.fill();
    }, m === "c");
  });
  const wTop = noFog(new THREE.MeshPhysicalMaterial({ map: wmaps.c, roughnessMap: wmaps.o, metalnessMap: wmaps.o, bumpMap: wmaps.b, bumpScale: 1.2, metalness: 0.55, roughness: 1, iridescence: 1, iridescenceIOR: 1.85, iridescenceThicknessRange: [180, 950], clearcoat: 0.6, clearcoatRoughness: 0.08, envMapIntensity: 1.8 }));
  const wSide = noFog(new THREE.MeshPhysicalMaterial({ color: 0xd8dce4, metalness: 1, roughness: 0.12 }));
  /* ---------- FAB CORNER: real objects standing on the board, back-left (they move with the 3D world) ---------- */
  const CORNER = new THREE.Group(); root.add(CORNER);
  const CW = WR * 0.6; // wafer radius used in the corner
  const waferMesh = r => { const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, 0.02, 160, 1), [wSide, wTop, wTop]); m.castShadow = true; m.receiveShadow = true; return m; };
  const beamMat = c => noFog(new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, uniforms: { c: { value: c }, k: { value: 1 } },
    vertexShader: "varying vec3 vN; varying vec3 vV; varying float vY; void main(){ vec4 mv = modelViewMatrix*vec4(position,1.0); vN = normalize(normalMatrix*normal); vV = normalize(-mv.xyz); vY = uv.y; gl_Position = projectionMatrix*mv; }",
    fragmentShader: "uniform vec3 c; uniform float k; varying vec3 vN; varying vec3 vV; varying float vY; void main(){ float f = pow(abs(dot(vN, vV)), 2.2); float a = f * smoothstep(0.0, 0.08, vY) * (1.0 - smoothstep(0.7, 1.0, vY)) * k; gl_FragColor = vec4(c * a, a); }" }));
  const glow = CT(256, (g, n) => { const gr = g.createRadialGradient(n / 2, n / 2, 0, n / 2, n / 2, n / 2); gr.addColorStop(0, "rgba(255,255,255,1)"); gr.addColorStop(0.25, "rgba(190,150,255,.65)"); gr.addColorStop(1, "rgba(120,60,255,0)"); g.fillStyle = gr; g.fillRect(0, 0, n, n); });
  const anod = noFog(new THREE.MeshPhysicalMaterial({ color: 0x1c1f24, metalness: 0.9, roughness: 0.38, clearcoat: 0.3 }));
  const brushed = noFog(new THREE.MeshPhysicalMaterial({ color: 0xb4bac2, metalness: 1, roughness: 0.3, anisotropy: 0.6 }));
  const glass = noFog(new THREE.MeshPhysicalMaterial({ color: 0xeef3ff, metalness: 0, roughness: 0.03, transparent: true, opacity: 0.35, clearcoat: 1, envMapIntensity: 2 }));
  // 1) chip-printing station: polished granite base, moving wafer table, gantry + lens tower, violet beam
  const ST = new THREE.Group(); CORNER.add(ST);
  {
    const gt = maps(1024, 2.0, 1.7, (g, n, m) => { g.fillStyle = m === "c" ? "#24262a" : m === "o" ? orm(0.22, 0) : bmp(128); g.fillRect(0, 0, n, n); for (let i = 0; i < 26000; i++) { const v = rnd(); g.fillStyle = m === "c" ? (v < 0.5 ? "rgba(255,255,255," + rnd() * 0.12 + ")" : "rgba(0,0,0," + rnd() * 0.3 + ")") : m === "o" ? "rgba(0," + Math.round(40 + rnd() * 60) + ",0,.3)" : "rgba(0,0,0,0)"; g.fillRect(rnd() * n, rnd() * n, 1 + rnd() * 3, 1 + rnd() * 3); } });
    const gm = noFog(new THREE.MeshPhysicalMaterial({ map: gt.c, roughnessMap: gt.o, roughness: 1, metalness: 0, clearcoat: 0.8, clearcoatRoughness: 0.12 }));
    ST.add(slab(2.0, 1.7, 0.32, 0.05, 0.02, [gm, gm]));
    // XY table on two chrome rails
    [-0.45, 0.45].forEach(z => { const r = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 1.8, 16), M.chrome); r.rotation.z = Math.PI / 2; r.position.set(0, 0.35, z); r.castShadow = true; ST.add(r); });
    ST.userData.table = new THREE.Group(); ST.userData.table.position.y = 0.36; ST.add(ST.userData.table);
    const tb = slab(1.3, 1.3, 0.05, 0.04, 0.01, [brushed, brushed]); ST.userData.table.add(tb);
    const ck = CT(512, (g, n) => { const gr = g.createRadialGradient(n / 2, n / 2, 0, n / 2, n / 2, n / 2); gr.addColorStop(0, "#e9ecef"); gr.addColorStop(1, "#b9bec4"); g.fillStyle = gr; g.fillRect(0, 0, n, n); g.strokeStyle = "rgba(0,0,0,.35)"; for (let r = 30; r < n / 2; r += 22) { g.lineWidth = 3; g.beginPath(); g.arc(n / 2, n / 2, r, 0, 7); g.stroke(); } }, true);
    const chuck = new THREE.Mesh(new THREE.CylinderGeometry(CW * 1.05, CW * 1.05, 0.04, 96), [brushed, noFog(new THREE.MeshPhysicalMaterial({ map: ck, metalness: 0.3, roughness: 0.3 })), brushed]); chuck.position.y = 0.07; chuck.castShadow = chuck.receiveShadow = true; ST.userData.table.add(chuck);
    const w = waferMesh(CW); w.position.y = 0.1; ST.userData.table.add(w);
    ST.userData.exp = new THREE.InstancedMesh(new THREE.PlaneGeometry(DW * 0.6 * 0.9, DH * 0.6 * 0.9).rotateX(-Math.PI / 2), noFog(new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false })), 16);
    ST.userData.exp.position.y = 0.112; ST.userData.table.add(ST.userData.exp);
    // gantry: two posts, crossbar, arm, lens barrel with rings, mask holder
    [-1.0, 1.0].forEach(x => { const p = slab(0.16, 0.16, 2.3, 0.02, 0.008, [anod, anod]); p.position.set(x, 0.32, -0.7); ST.add(p); });
    const bar = new THREE.Mesh(new THREE.BoxGeometry(2.3, 0.16, 0.2), anod); bar.position.set(0, 2.62, -0.7); bar.castShadow = true; ST.add(bar);
    const arm = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.12, 0.72), anod); arm.position.set(0, 2.62, -0.3); arm.castShadow = true; ST.add(arm);
    const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.24, 0.9, 48), anod); barrel.position.set(0, 1.55, 0); barrel.castShadow = true; ST.add(barrel);
    for (let i = 0; i < 5; i++) { const rg = new THREE.Mesh(new THREE.TorusGeometry(0.235 - i * 0.008, 0.012, 10, 64).rotateX(Math.PI / 2), brushed); rg.position.set(0, 1.18 + i * 0.17, 0); ST.add(rg); }
    const lensG = new THREE.Mesh(new THREE.SphereGeometry(0.2, 40, 20), glass); lensG.scale.set(1, 0.25, 1); lensG.position.set(0, 1.1, 0); ST.add(lensG);
    const post2 = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.62, 16), brushed); post2.position.set(0, 2.25, 0); ST.add(post2);
    const maskA = CT(512, (g, n) => { g.fillStyle = "#000"; g.fillRect(0, 0, n, n); g.fillStyle = "#fff"; for (let i = 0; i < 260; i++) g.fillRect(40 + rnd() * (n - 80), 40 + rnd() * (n - 80), 6 + rnd() * 40, 3 + rnd() * 8); g.strokeStyle = "#fff"; g.lineWidth = 10; g.strokeRect(14, 14, n - 28, n - 28); });
    const mf = slab(0.7, 0.7, 0.03, 0.03, 0.006, [anod, anod], [0.52, 0.52, 0.02]); mf.position.set(0, 2.05, 0); ST.add(mf);
    const mg = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.012, 0.54), glass); mg.position.set(0, 2.07, 0); ST.add(mg);
    const mc = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.5).rotateX(-Math.PI / 2), noFog(new THREE.MeshPhysicalMaterial({ color: 0xe8ecf2, metalness: 1, roughness: 0.12, alphaMap: maskA, alphaTest: 0.5, side: THREE.DoubleSide }))); mc.position.set(0, 2.078, 0); ST.add(mc);
    // light: wide above the mask, focused below the lens onto the wafer
    const b1 = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 1.4, 40, 1, true), beamMat(new THREE.Vector3(0.6, 0.42, 2.0))); b1.position.set(0, 2.1 + 0.7, 0); ST.add(b1);
    const b2 = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.14, 0.62, 32, 1, true), beamMat(new THREE.Vector3(1.1, 0.8, 3.2))); b2.position.set(0, 0.47 + 0.31, 0); ST.add(b2);
    const b3 = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.05, 0.62, 16, 1, true), beamMat(new THREE.Vector3(2.4, 2.0, 4.6))); b3.position.copy(b2.position); ST.add(b3);
    const spot = new THREE.Mesh(new THREE.PlaneGeometry(0.28, 0.28).rotateX(-Math.PI / 2), noFog(new THREE.MeshBasicMaterial({ map: glow, color: new THREE.Color(2.2, 1.8, 3.4), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }))); spot.position.y = 0.475; ST.add(spot);
    const bl = new THREE.PointLight(0x9a6bff, 2.5, 2.2, 2); bl.position.y = 0.6; ST.add(bl);
    ST.userData.fx = [b1, b2, b3, spot];
  }
  const PATH = DIES.filter(d => Math.hypot(d[0], d[1]) < WR * 0.8).sort((a, b) => a[3] - b[3] || (a[3] % 2 ? b[2] - a[2] : a[2] - b[2])).map(d => [d[0] * 0.6, d[1] * 0.6]);
  // 2) wafer cassette: smoky clear walls with comb slots, 7 wafers standing
  const CS = new THREE.Group(); CORNER.add(CS);
  {
    const R2 = CW * 0.92, smoky = noFog(new THREE.MeshPhysicalMaterial({ color: 0x9aa6b4, metalness: 0, roughness: 0.08, transparent: true, opacity: 0.22, clearcoat: 1, side: THREE.DoubleSide, depthWrite: false }));
    CS.add(slab(1.5, 1.25, 0.08, 0.04, 0.01, [anod, anod]));
    [-0.6, 0.6].forEach(z => { const wl = new THREE.Mesh(new THREE.BoxGeometry(1.42, 0.9, 0.03), smoky); wl.position.set(0, 0.53, z); wl.renderOrder = 2; CS.add(wl);
      const rail = new THREE.Mesh(new THREE.BoxGeometry(1.46, 0.04, 0.06), anod); rail.position.set(0, 0.98, z); CS.add(rail); const rail2 = rail.clone(); rail2.position.y = 0.1; CS.add(rail2); });
    const teeth = []; for (let i = 0; i < 9; i++) for (const z of [-0.56, 0.56]) teeth.push([-0.64 + i * 0.16 + 0.08, 0.3, z, 1, 1, 1]);
    CS.add(inst(new THREE.BoxGeometry(0.03, 0.4, 0.06), anod, teeth));
    for (let i = 0; i < 8; i++) { const w = waferMesh(R2); w.rotation.z = Math.PI / 2; w.position.set(-0.64 + i * 0.16 + 0.16, 0.08 + R2 * 0.92, 0); CS.add(w); }
    const handle = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.03, 12, 40, Math.PI), brushed); handle.position.set(0, 1.0, 0); CS.add(handle);
  }
  // 3) quartz cluster with milky phantoms inside
  const QZ = new THREE.Group(); CORNER.add(QZ);
  {
    const qMat = noFog(new THREE.MeshPhysicalMaterial({ color: 0xd8d0ff, metalness: 0, roughness: 0.05, transparent: true, opacity: 0.3, ior: 1.54, specularIntensity: 0.9, clearcoat: 0.7, clearcoatRoughness: 0.04, iridescence: 0.3, envMapIntensity: 1.1, flatShading: true, side: THREE.DoubleSide, depthWrite: false }));
    const milk = noFog(new THREE.MeshStandardMaterial({ color: 0xf4f0ff, roughness: 0.9, transparent: true, opacity: 0.16, flatShading: true, depthWrite: false }));
    const rock = new THREE.Mesh(new THREE.IcosahedronGeometry(0.42, 2), noFog(new THREE.MeshPhysicalMaterial({ color: 0x2f2a26, roughness: 0.85, flatShading: true }))); rock.scale.set(1.3, 0.45, 1); rock.castShadow = rock.receiveShadow = true; QZ.add(rock);
    for (let i = 0; i < 15; i++) {
      const r = 0.05 + rnd() * 0.07, h = 0.35 + rnd() * 0.75 * (i < 4 ? 1.3 : 1), prof = [new THREE.Vector2(0, -0.06), new THREE.Vector2(r, -0.06), new THREE.Vector2(r * 0.97, h), new THREE.Vector2(0, h + r * 2.1)], geo = new THREE.LatheGeometry(prof, 6);
      const c = new THREE.Group(), a = rnd() * Math.PI * 2, rr2 = i < 4 ? rnd() * 0.12 : 0.12 + rnd() * 0.28, lean = i < 4 ? rnd() * 0.25 : 0.35 + rnd() * 0.55;
      const o = new THREE.Mesh(geo, qMat); o.renderOrder = 3; c.add(o); const ph = new THREE.Mesh(geo, milk); ph.scale.set(0.55, 0.7, 0.55); c.add(ph);
      c.position.set(Math.cos(a) * rr2, 0.12, Math.sin(a) * rr2); c.rotation.set(Math.sin(a) * lean, rnd() * 3, -Math.cos(a) * lean); QZ.add(c);
    }
  }
  // 4) silicon ingot resting on two V-blocks
  const IG = new THREE.Group(); CORNER.add(IG);
  {
    const ing = [new THREE.Vector2(0, 1.42), new THREE.Vector2(0.035, 1.41), new THREE.Vector2(0.045, 1.3), new THREE.Vector2(0.09, 1.2), new THREE.Vector2(0.24, 1.08), new THREE.Vector2(0.31, 0.98), new THREE.Vector2(0.325, 0.9)];
    for (let y = 0.86; y > -0.9; y -= 0.06) ing.push(new THREE.Vector2(0.325 + 0.004 * Math.sin(y * 9), y));
    ing.push(new THREE.Vector2(0.31, -0.98), new THREE.Vector2(0.24, -1.1), new THREE.Vector2(0.12, -1.22), new THREE.Vector2(0, -1.26));
    const ringB = CT(512, (g, n) => { g.fillStyle = bmp(128); g.fillRect(0, 0, n, n); for (let y = 0; y < n; y += 3) { g.fillStyle = "rgba(" + (rnd() < 0.5 ? "255,255,255" : "0,0,0") + "," + rnd() * 0.25 + ")"; g.fillRect(0, y, n, 1.5); } g.fillStyle = "rgba(255,255,255,.35)"; [0.125, 0.375, 0.625, 0.875].forEach(f => g.fillRect(f * n - 2, 0, 4, n)); });
    const ingot = new THREE.Mesh(new THREE.LatheGeometry(ing, 96), noFog(new THREE.MeshPhysicalMaterial({ color: 0x5a606b, metalness: 1, roughness: 0.26, bumpMap: ringB, bumpScale: 1.5, clearcoat: 0.3, clearcoatRoughness: 0.1, envMapIntensity: 0.55 })));
    ingot.rotation.z = Math.PI / 2; ingot.position.y = 0.46; ingot.castShadow = true; IG.add(ingot);
    [-0.6, 0.6].forEach(x => { const vb = new THREE.Group(); [-1, 1].forEach(s => { const b = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.34, 0.3), anod); b.position.set(0, 0.17, s * 0.2); b.rotation.x = s * 0.5; b.castShadow = true; vb.add(b); }); const bs = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.08, 0.7), anod); bs.position.y = 0.04; vb.add(bs); vb.position.x = x; IG.add(vb); });
  }
  // glints around the corner
  const GN = 50, gG = new THREE.BufferGeometry(), gP = new Float32Array(GN * 3), gC = new Float32Array(GN * 3), GL = [];
  for (let i = 0; i < GN; i++) GL.push([(rnd() - 0.5) * 3.6, 0.2 + rnd() * 2.6, (rnd() - 0.5) * 3.6, rnd() * 6, 0.5 + rnd() * 2]);
  gG.setAttribute("position", new THREE.BufferAttribute(gP, 3)); gG.setAttribute("color", new THREE.BufferAttribute(gC, 3));
  const glints = new THREE.Points(gG, noFog(new THREE.PointsMaterial({ size: 0.05, vertexColors: true, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, map: glow }))); glints.frustumCulled = false; CORNER.add(glints);
  const cKey = new THREE.PointLight(0xf2f4ff, 5.5, 9, 2); CORNER.add(cKey);
  const cRim = new THREE.PointLight(0x8c6bff, 6, 7, 2); CORNER.add(cRim);
  let OX = 0, OY = 0;
  /* camera pose for scroll position u (shared by frame and by the corner layout) */
  function pose(u, t, EL) { const leave = u > 2 ? u - 2 : 0, ym = 0.12 + 1.15 * EL, az = -0.72 + (RM ? 0 : Math.sin(t * 0.25) * 0.06) + (u < 0 ? u * 0.35 : Math.min(u, 2) * 0.12 + leave * 0.25), el = 0.5 - 0.06 * EL - leave * 0.12;
    cam.position.set(Math.sin(az) * Math.cos(el) * dist, ym + Math.sin(el) * dist + leave * 1.5, Math.cos(az) * Math.cos(el) * dist); cam.lookAt(0, ym + leave * 1.5, 0); cam.updateMatrixWorld(); return az; }
  /* put each corner object on the board where the screen spot (fx, fy) lands at the half-open stop */
  const ray = new THREE.Raycaster(), floor = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0.06), hit = new THREE.Vector3();
  function onBoard(o, fx, fy, s) { ray.setFromCamera(new THREE.Vector2(fx * 2 - 1, 1 - fy * 2), cam); if (!ray.ray.intersectPlane(floor, hit)) hit.set(-3, -0.06, -3); const r = Math.hypot(hit.x, hit.z); if (r > 6) hit.multiplyScalar(6 / r); o.position.set(hit.x, -0.06, hit.z); o.scale.setScalar(s); }
  function layoutCorner() {
    root.position.y = 0; const az = pose(1, 0, 0.35);
    const A = WIDE ? { st: [0.2, 0.47, 0.78], cs: [0.06, 0.36, 0.78], qz: [0.4, 0.41, 0.92], ig: [0.3, 0.29, 0.7] } : { st: [0.24, 0.15, 0.56], cs: [0.07, 0.12, 0.48], qz: [0.86, 0.15, 0.66], ig: [0.56, 0.12, 0.44] };
    onBoard(ST, ...A.st); onBoard(CS, ...A.cs); onBoard(QZ, ...A.qz); onBoard(IG, ...A.ig);
    [ST, CS, QZ, IG].forEach(o => { o.rotation.y = az; }); CS.rotation.y = az + 0.5; IG.rotation.y = az - 0.6;
    const c = new THREE.Vector3().addVectors(ST.position, CS.position).multiplyScalar(0.5); cKey.position.set(c.x + 1.5, 3.2, c.z + 1.8); cRim.position.set(c.x - 1.2, 1.4, c.z - 1.5);
    GL.forEach(g => { g[0] += 0; }); CORNER.userData.c = c;
  }
  function corner(u, t) {
    const sp = RM ? 0 : t / 0.55, k = Math.floor(sp), f = sp - k, A = PATH[k % PATH.length], B = PATH[(k + 1) % PATH.length], m = sm((f - 0.7) / 0.3);
    ST.userData.table.position.x = -(A[0] + (B[0] - A[0]) * m); ST.userData.table.position.z = -(A[1] + (B[1] - A[1]) * m); // the wafer moves under the fixed beam
    const pulse = RM ? 1 : 0.75 + 0.25 * Math.sin(t * 22); ST.userData.fx.forEach((o, i) => { if (o.material.uniforms) o.material.uniforms.k.value = pulse; else o.scale.setScalar(0.8 + 0.25 * pulse); });
    const ex = ST.userData.exp; for (let j = 0; j < 16; j++) { const d = PATH[((k - j) % PATH.length + PATH.length) % PATH.length], a = j === 0 ? 0 : Math.pow(1 - j / 16, 2) * 1.6; tmpO.position.set(d[0], 0, d[1]); tmpO.scale.setScalar(1); tmpO.rotation.set(0, 0, 0); tmpO.updateMatrix(); ex.setMatrixAt(j, tmpO.matrix); ex.setColorAt(j, tc.setRGB(0.55 * a, 0.35 * a, 1.2 * a)); }
    ex.instanceMatrix.needsUpdate = true; ex.instanceColor.needsUpdate = true;
    QZ.children.forEach((c, i) => { if (i) c.children[1].material.opacity = 0.16; });
    const c = CORNER.userData.c || new THREE.Vector3();
    for (let i = 0; i < GN; i++) { const g = GL[i], tw = RM ? 0.4 : Math.pow(0.5 + 0.5 * Math.sin(t * g[4] + g[3]), 8); gP[i * 3] = c.x + g[0]; gP[i * 3 + 1] = g[1] + (RM ? 0 : Math.sin(t * 0.3 + i) * 0.08); gP[i * 3 + 2] = c.z + g[2]; gC[i * 3] = 1.4 * tw; gC[i * 3 + 1] = 1.3 * tw; gC[i * 3 + 2] = 2 * tw; }
    gG.attributes.position.needsUpdate = true; gG.attributes.color.needsUpdate = true;
  }
  function frame(u, now) {
    const t = RM ? 0 : now / 1000, dt = Math.min(0.06, last ? (now - last) / 1000 : 0.016); last = now;
    // u: -1..0 coming in (closed), 0..2 opening with the scroll (it never plays by itself), 2..3 leaving
    const tgt = C01(u / 2); E = RM ? tgt : E + (tgt - E) * Math.min(1, dt * 7);
    const EL = C01((E - 0.3) / 0.7), lastEL = C01((lastE - 0.3) / 0.7);
    if (lastEL < 0.04 && EL >= 0.04) { ringT = now; if (!RM) for (let i = 0; i < SPN; i++) { const a = rnd() * Math.PI * 2, v = 1 + rnd() * 2.6; SP[i] = { x: 0, y: 0.8, z: 0, vx: Math.cos(a) * v, vz: Math.sin(a) * v, vy: (rnd() - 0.15) * 2.2, t0: now, life: 0.8 + rnd() * 1.1, c: rnd() < 0.5 ? [0.73, 0.95, 0.18] : rnd() < 0.5 ? [1, 0.85, 0.5] : [1, 1, 1] }; } }
    lastE = E;
    const enter = u < 0 ? -u : 0, leave = u > 2 ? u - 2 : 0;
    root.position.y = -enter * 3.2;
    // camera: slow orbit, looks at the middle of the stack
    const az = pose(u, t, EL);
    corner(u, t);
    // layers
    L.forEach((l, i) => {
      const e = sm((EL - (L.length - 1 - i) * 0.035) / 0.755), o = l.o; o.position.y = l.ya + (l.ye - l.ya) * e + (RM ? 0 : Math.sin(t * 1.2 + i * 0.8) * 0.025 * EL) + leave * leave * (2.6 + i * 0.7);
      o.rotation.x = l.tx * e + (RM ? 0 : Math.sin(t * 0.6 + i) * 0.01 * EL); o.rotation.z = l.tz * e; o.rotation.y = (RM ? 0 : Math.sin(t * 0.3 + i * 1.3) * 0.03 * EL);
      o.visible = leave < 0.98;
    });
    // screws: spin straight up out of the hole first, then move out sideways (exact reverse when scrolling back)
    const sr = sm(E / 0.17), so = sm((E - 0.15) / 0.17), fy = L[0].o.position.y + 0.06;
    screws.forEach((s, k) => { s.g.position.set(s.c[0] * (1 + 0.42 * so), fy + sr * 0.46 + so * (0.25 + (k % 2) * 0.35) + leave * leave * 3 + (RM ? 0 : Math.sin(t * 1.3 + k) * 0.02 * so), s.c[1] * (1 + 0.42 * so)); s.g.rotation.y = -sr * Math.PI * 9 - (RM ? 0 : t * 0.4) * so; });
    // socket lever swings up before the chip opens
    parts.forEach(p => { const a = p.a + (RM ? 0 : t * p.sp); p.g.position.set(Math.cos(a) * p.r, p.y + (RM ? 0 : Math.sin(t + p.a) * 0.06) + leave * 2.5, Math.sin(a) * p.r); p.g.rotation.set(p.rx + t * 0.3, p.ry + t * 0.2, 0); p.g.visible = EL > 0.05; p.g.scale.setScalar((0.7 + (p.a % 0.7)) * C01(EL * 1.4)); });
    // die twinkle
    if (twinkle) { const k = Math.floor((RM ? 0 : t) * 7); for (let j = 0; j < 10; j++) { const h = (k * 31 + j * 97) % 36, cx = -0.33 + (h % 6) * 0.132, cz = -0.33 + Math.floor(h / 6) * 0.132; tmpO.position.set(cx, 0, cz); tmpO.updateMatrix(); twinkle.setMatrixAt(j, tmpO.matrix); twinkle.setColorAt(j, tc.setRGB(1, 1, 1).multiplyScalar(RM ? 0 : (0.6 + 0.6 * Math.sin(t * 9 + j)) * EL)); } twinkle.instanceMatrix.needsUpdate = true; twinkle.instanceColor.needsUpdate = true; }
    // LEDs + RGB
    LED.forEach((l, i) => ledM.setColorAt(i, tc.copy(LEDC[i % 4]).multiplyScalar(RM ? 1.5 : 3 * Math.pow(0.5 + 0.5 * Math.sin(t * l.sp + l.ph), 6)))); ledM.instanceColor.needsUpdate = true;
    strip.forEach((m, k) => m.material.color.setHSL(((t * 0.05 + k * 0.12) % 1 + 0.22) % 1, 0.9, 0.55).multiplyScalar(2.2));
    rgb1.position.set(Math.cos(t * 0.4) * 2.2, 0.5, Math.sin(t * 0.4) * 2.2); rgb2.position.set(Math.cos(t * 0.4 + 3.14) * 2.2, 0.5, Math.sin(t * 0.4 + 3.14) * 2.2);
    under.intensity = 4 + 6 * EL;
    // pulses
    let n = 0; PUL.forEach(p => { const u = (p.ph + (RM ? 0 : t * p.sp)) % 1, d = u * p.L, fa = Math.sin(u * Math.PI); for (let k = 0; k < PT; k++) { const w = along(p.tr, Math.max(0, d - k * 0.035)); tmpO.position.set(w[0], -0.05, w[1]); tmpO.scale.setScalar(1 - k / PT); tmpO.updateMatrix(); pulse.setMatrixAt(n, tmpO.matrix); pulse.setColorAt(n, tc.copy(p.c).multiplyScalar(4 * fa * (1 - k / PT))); n++; } });
    pulse.instanceMatrix.needsUpdate = true; pulse.instanceColor.needsUpdate = true;
    // sparks
    for (let i = 0; i < SPN; i++) { const s = SP[i]; let a = 0; if (s) { const u = (now - s.t0) / 1000; a = u < s.life ? 1 - u / s.life : 0; spP[i * 3] = s.x + s.vx * u; spP[i * 3 + 1] = s.y + s.vy * u - 0.6 * u * u; spP[i * 3 + 2] = s.z + s.vz * u; } spC[i * 3] = (s ? s.c[0] : 0) * a * 2; spC[i * 3 + 1] = (s ? s.c[1] : 0) * a * 2; spC[i * 3 + 2] = (s ? s.c[2] : 0) * a * 2; }
    spG.attributes.position.needsUpdate = true; spG.attributes.color.needsUpdate = true;
    if (ringT >= 0) { const u = (now - ringT) / 1400; if (u < 1) { ring.scale.setScalar(1.5 + u * 3.5); ring.material.opacity = (1 - u) * 0.8; } else ring.material.opacity = 0; }
    DUST.forEach((d, i) => { dP[i * 3] = d[0] + (RM ? 0 : Math.sin(t * 0.2 + i) * 0.1); dP[i * 3 + 1] = (d[1] + (RM ? 0 : t * d[3])) % 4; dP[i * 3 + 2] = d[2]; }); dG.attributes.position.needsUpdate = true;
    bloom.strength = BLOOM * (1 - leave * 0.9); under.intensity *= 1 - leave;
    comp.render();
  }
  function dispose() { KEEP.forEach(k => k.dispose && k.dispose()); scene.traverse(o => { if (o.geometry) o.geometry.dispose(); }); ENV.dispose(); comp.dispose && comp.dispose(); R.dispose(); }
  return { size, frame, dispose, get E() { return E; } };
}
window.CHIP3D = { create };
