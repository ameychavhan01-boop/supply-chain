/* HIGH-VOLTAGE LINE: from the plant switchyard gantry to the city substation (P.LINE).
   Double-circuit steel lattice towers (angle members), glass disc insulator strings, twin-bundle conductors with
   spacers and real sag, two earth wires, red/white warning balls over the river, red lights on the tall river towers.
   Power story: st.front (0..1) = how far the power has travelled; behind it the wires glow faintly with moving
   bands and bright pulses run toward the city. Small city substation at the end. */
import * as THREE from "three";
import { P } from "./kit.js";

export function buildLine(ctx) {
  const { std, basic, members, merger, dots, halos, sag, CV, rnd, reseed, M, LITE } = ctx;
  const group = new THREE.Group(); reseed(505);
  const PI = Math.PI, mg = merger(), V = (x, y, z) => new THREE.Vector3(x, y, z);
  const L = [];            // tower members
  const DISC = [];         // insulator discs [x,y,z]
  const LAMPS = [];
  const PTS = P.LINE, NT = PTS.length;
  const dirAt = i => { const a = PTS[Math.max(0, i - 1)], b = PTS[Math.min(NT - 1, i + 1)]; return Math.atan2(b[0] - a[0], b[1] - a[1]); };

  /* one double-circuit lattice tower. returns the 6 conductor points (3 left, 3 right, top to bottom) + 2 earth-wire points */
  function tower(cx, cz, ang, Ht) {
    const s = Ht / 2.1, b0 = 0.23 * s, bw = 0.075 * s, bt = 0.058 * s, yw = 0.55 * Ht, ca = Math.cos(ang), sa = Math.sin(ang);
    const W = (x, y, z) => [cx + x * ca + z * sa, y, cz - x * sa + z * ca];     // local (x across, z along the line) -> world
    const hw = y => y <= yw ? b0 + (bw - b0) * (y / yw) : bw + (bt - bw) * ((y - yw) / (Ht - yw));
    const lv = []; for (let i = 0; i <= 7; i++) lv.push(yw * Math.pow(i / 7, 0.85)); const ARM = [0.6, 0.75, 0.9].map(f => f * Ht);
    const up = [yw + (ARM[0] - yw) * 0.5, ARM[0], (ARM[0] + ARM[1]) / 2, ARM[1], (ARM[1] + ARM[2]) / 2, ARM[2], Ht]; up.forEach(y => lv.push(y));
    const C = [[1, 1], [1, -1], [-1, -1], [-1, 1]];
    for (let k = 0; k < lv.length - 1; k++) { const y0 = lv[k], y1 = lv[k + 1], w0 = hw(y0), w1 = hw(y1);
      C.forEach(([a, b]) => L.push([W(a * w0, y0, b * w0), W(a * w1, y1, b * w1), (y0 < yw ? 0.011 : 0.008) * s]));
      for (let f = 0; f < 4; f++) { const [a0, b0_] = C[f], [a1, b1] = C[(f + 1) % 4];
        L.push([W(a0 * w1, y1, b0_ * w1), W(a1 * w1, y1, b1 * w1), 0.0045 * s]);
        L.push([W(a0 * w0, y0, b0_ * w0), W(a1 * w1, y1, b1 * w1), 0.0035 * s]); L.push([W(a1 * w0, y0, b1 * w0), W(a0 * w1, y1, b0_ * w1), 0.0035 * s]);
        if (y1 - y0 > 0.2 * s) { const ym = (y0 + y1) / 2, wm = hw(ym); L.push([W(a0 * wm, ym, b0_ * wm), W(a1 * wm, ym, b1 * wm), 0.0025 * s]); } }
      if (k % 2 === 0) { L.push([W(w1, y1, w1), W(-w1, y1, -w1), 0.0028 * s]); } }
    // cross arms (horizontal triangular trusses) + insulator strings
    const out = [], LEN = [0.44, 0.52, 0.44].map(v => v * s);
    ARM.forEach((ya, i) => [-1, 1].forEach(sx => { const w = hw(ya), tip = sx * (w + LEN[i]), th = 0.085 * s;
      L.push([W(sx * w, ya, w), W(tip, ya, 0), 0.0065 * s]); L.push([W(sx * w, ya, -w), W(tip, ya, 0), 0.0065 * s]); L.push([W(sx * w, ya + th, 0), W(tip, ya + 0.004, 0), 0.006 * s]);
      L.push([W(sx * w, ya + th, w * 0.9), W(sx * w, ya + th, -w * 0.9), 0.004 * s]);
      for (let k = 1; k < 5; k++) { const f = k / 5, x = sx * w + (tip - sx * w) * f, zz = w * (1 - f), yt2 = ya + th * (1 - f);
        L.push([W(x, ya, zz), W(x, ya, -zz), 0.0025 * s]); L.push([W(x, ya, zz), W(x, yt2, 0), 0.0025 * s]); L.push([W(x, ya, -zz), W(x, yt2, 0), 0.0025 * s]);
        const f2 = (k - 1) / 5, x2 = sx * w + (tip - sx * w) * f2, zz2 = w * (1 - f2); L.push([W(x2, ya, zz2), W(x, ya, -zz), 0.0022 * s]); }
      // I-string of glass discs hanging from the tip
      const n = 13, Ls = 0.15 * s; for (let d = 0; d < n; d++) DISC.push(W(tip, ya - 0.02 * s - d * Ls / n, 0));
      out.push({ side: sx, lvl: i, p: V(...W(tip, ya - 0.025 * s - Ls, 0)) }); }));
    // earth-wire peak
    const pk = []; [-1, 1].forEach(sx => { const tip = sx * 0.2 * s; L.push([W(sx * bt, Ht, bt), W(tip, Ht + 0.06 * s, 0), 0.004 * s]); L.push([W(sx * bt, Ht, -bt), W(tip, Ht + 0.06 * s, 0), 0.004 * s]); pk.push(V(...W(tip, Ht + 0.055 * s, 0))); });
    // concrete footings
    C.forEach(([a, b]) => { const p = W(a * b0, 0, b * b0); mg.add(new THREE.BoxGeometry(0.06 * s, 0.05, 0.06 * s), M.concrete, p[0], 0.02, p[2], 0, ang, 0); });
    out.sort((p, q) => p.side - q.side || p.lvl - q.lvl);
    return { ph: out.map(o => o.p), pk, top: V(...W(0, Ht + 0.06 * s, 0)), Ht };
  }

  /* ---------- towers along the line (river towers are taller) ---------- */
  const T = [];
  for (let i = 1; i < NT - 1; i++) { const tall = i === NT - 3 || i === NT - 2; T.push(tower(PTS[i][0], PTS[i][1], dirAt(i), tall ? 3.1 : 2.1)); }
  // ends: plant gantry (two bays, 6 phases) and city substation gantry
  const GH = 0.74, gA = [3.685, 3.825, 3.965, 4.66, 4.8, 4.94].map((x, k) => V(x, GH, 3.95));
  const gB = [];
  { const [ex, ez] = PTS[NT - 1]; const sub = new THREE.Group(); group.add(sub);
    const xs = [ex - 0.8, ex - 0.25, ex + 0.25, ex + 0.8];
    const G = []; xs.forEach(x => { G.push([[x, 0, ez], [x, GH + 0.04, ez], 0.022]); }); G.push([[xs[0], GH + 0.04, ez], [xs[3], GH + 0.04, ez], 0.02]);
    group.add(members(G, M.galv, 0.02, "box"));
    [-0.66, -0.52, -0.38, 0.38, 0.52, 0.66].forEach(o => gB.push(V(ex + o, GH, ez)));
    // two transformers, a control room, fence, lights
    [-0.45, 0.45].forEach(o => { mg.add(new THREE.BoxGeometry(0.3, 0.26, 0.22), std({ color: 0x5a6b5e, metalness: 0.35, roughness: 0.5 }), ex + o, 0.13, ez + 0.75);
      for (let k = 0; k < 7; k++) [-1, 1].forEach(sd => mg.add(new THREE.BoxGeometry(0.006, 0.2, 0.06), std({ color: 0x55665a, metalness: 0.35, roughness: 0.55 }), ex + o - 0.12 + k * 0.04, 0.13, ez + 0.75 + sd * 0.15)); });
    mg.add(new THREE.BoxGeometry(0.8, 0.22, 0.4), std({ color: 0xa8a298, roughness: 0.8 }), ex, 0.11, ez + 1.4);
    mg.add(new THREE.BoxGeometry(0.6, 0.06, 0.005), basic(2.2, 1.7, 1.0), ex, 0.13, ez + 1.6);
    const F = []; const fx0 = ex - 1.0, fx1 = ex + 1.0, fz0 = ez - 0.25, fz1 = ez + 1.75; [[fx0, fz0, fx1, fz0], [fx1, fz0, fx1, fz1], [fx1, fz1, fx0, fz1], [fx0, fz1, fx0, fz0]].forEach(([a, b, c, d]) => { const n = Math.round(Math.hypot(c - a, d - b) / 0.25); for (let i = 0; i <= n; i++) F.push([[a + (c - a) * i / n, 0, b + (d - b) * i / n], [a + (c - a) * i / n, 0.09, b + (d - b) * i / n], 0.003]); [0.045, 0.09].forEach(y => F.push([[a, y, b], [c, y, d], 0.0012])); });
    group.add(members(F, M.galv, 0.003, null, 4));
    const gt = CV(64, 64, (g, w) => { g.fillStyle = "#56544e"; g.fillRect(0, 0, w, w); for (let i = 0; i < 600; i++) { g.fillStyle = rnd() < 0.5 ? "rgba(0,0,0,.25)" : "rgba(255,255,255,.1)"; g.fillRect(rnd() * w, rnd() * w, 1, 1); } }, true); gt.wrapS = gt.wrapT = THREE.RepeatWrapping; gt.repeat.set(6, 6);
    const gp = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), std({ map: gt, roughness: 1 })); gp.rotation.x = -PI / 2; gp.position.set(ex, 0.007, ez + 0.75); group.add(gp);
    [[fx0, fz0], [fx1, fz1]].forEach(([x, z]) => { mg.add(new THREE.CylinderGeometry(0.008, 0.012, 0.6, 6), M.galv, x, 0.3, z); for (let k = 0; k < 3; k++) LAMPS.push([x + (k - 1) * 0.04, 0.61, z, 0.18, 1, 0.86, 0.62]); });
  }

  /* ---------- conductors: per phase a path through every tower (twin bundle), earth wires, spacers ---------- */
  const PH = []; for (let k = 0; k < 6; k++) { const pts = [gA[k]]; T.forEach(t => pts.push(t.ph[k])); pts.push(gB[k]); PH.push(pts); }
  const EW = [0, 1].map(k => T.map(t => t.pk[k]));
  const wireM = std({ color: 0x3a4148, metalness: 0.85, roughness: 0.38 });
  const WU = { uF: { value: -99 }, uT: ctx.U.t, uK: { value: 0 } };
  wireM.onBeforeCompile = sh => { Object.assign(sh.uniforms, WU);
    sh.vertexShader = "varying vec3 vWz;\n" + sh.vertexShader.replace("#include <begin_vertex>", "#include <begin_vertex>\n vWz = (modelMatrix * vec4(transformed, 1.0)).xyz;");
    sh.fragmentShader = "uniform float uF; uniform float uT; uniform float uK; varying vec3 vWz;\n" + sh.fragmentShader.replace("#include <emissivemap_fragment>", `#include <emissivemap_fragment>
      { float on = smoothstep(uF + 0.05, uF - 0.6, vWz.z); float band = pow(0.5 + 0.5 * sin((vWz.z - uT * 3.2) * 1.9), 24.0);
        totalEmissiveRadiance += vec3(0.55, 0.82, 1.0) * on * (0.06 + 1.5 * band) * uK; }`); };
  const PATHS = [];
  PH.forEach((pts, k) => { const full = [];
    for (let i = 0; i < pts.length - 1; i++) { const a = pts[i], b = pts[i + 1], span = Math.hypot(b.x - a.x, b.z - a.z), d = span * (i === 0 || i === pts.length - 2 ? 0.02 : 0.042), n = Math.max(10, Math.round(span * 6));
      const dir = V(b.x - a.x, 0, b.z - a.z).normalize(), perp = V(-dir.z, 0, dir.x).multiplyScalar(0.0085);
      const c = sag(a, b, d, n); [-1, 1].forEach(sd => { const q = c.map(p => p.clone().addScaledVector(perp, sd)); mg.geo(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(q), n * 2, 0.0021, 4, false), wireM); });
      if (i > 0 && i < pts.length - 2) for (let j = 1; j < 6; j++) { const p = c[Math.round(n * j / 6)]; mg.add(new THREE.BoxGeometry(0.004, 0.004, 0.022), M.galv, p.x, p.y, p.z, 0, Math.atan2(dir.x, dir.z) + PI / 2, 0); }
      c.forEach((p, j) => { if (i === 0 || j > 0) full.push(p); }); }
    PATHS.push(full); });
  EW.forEach(pts => { for (let i = 0; i < pts.length - 1; i++) { const a = pts[i], b = pts[i + 1], span = a.distanceTo(b), n = Math.round(span * 5); const c = sag(a, b, span * 0.03, n);
      mg.geo(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(c), n * 2, 0.0016, 4, false), wireM);
      if (i === pts.length - 2) for (let j = 1; j < 8; j++) { const p = c[Math.round(n * j / 8)]; mg.add(new THREE.SphereGeometry(0.035, 14, 10), j % 2 ? M.white : std({ color: 0xd2491a, roughness: 0.5 }), p.x, p.y - 0.03, p.z); } } });
  // insulator discs (toughened glass)
  dots(new THREE.CylinderGeometry(0.014, 0.014, 0.0045, 12), std({ color: 0x4f7a74, metalness: 0.2, roughness: 0.12, envMapIntensity: 1.2 }), DISC, group);
  group.add(members(L, M.galv, 0.006, "angle"));
  // red lights on the river towers
  T.forEach(t => { if (t.Ht > 2.5) { LAMPS.push([t.top.x, t.top.y + 0.03, t.top.z, 0.34, 1, 0.1, 0.05, t.top.z * 0.01, 0.5]); } });

  /* ---------- pulses (cool white-blue) running along each phase ---------- */
  const lens = PATHS.map(p => { const l = [0]; for (let i = 1; i < p.length; i++) l.push(l[i - 1] + p[i].distanceTo(p[i - 1])); return l; });
  const NPU = 9, PU = halos(Array.from({ length: 6 * NPU + 6 }, () => [0, -9, 0, 0.1, 0.6, 0.85, 1]), group, { dyn: true }); PU.mat.uniforms.uK.value = 1.3;
  { const sz = PU.mesh.geometry.attributes.aS; for (let k = 0; k < 6; k++) { for (let j = 0; j < NPU; j++) sz.array[k * NPU + j] = 0.1; sz.array[6 * NPU + k] = 0.19; } sz.needsUpdate = true; }
  const posAt = (k, d) => { const l = lens[k], p = PATHS[k]; d = Math.max(0, Math.min(l[l.length - 1], d)); let i = 1; while (i < l.length - 1 && l[i] < d) i++; const f = (d - l[i - 1]) / Math.max(1e-6, l[i] - l[i - 1]); return p[i - 1].clone().lerp(p[i], f); };
  const z0 = PATHS[0][0].z, z1 = PATHS[0][PATHS[0].length - 1].z;

  mg.flush(group);
  const LH = halos(LAMPS, group); LH.mat.uniforms.uK.value = 1.1;

  function update(st) {
    const f = st.front, t = st.RM ? 0 : st.tt;
    WU.uF.value = f <= 0 ? -99 : f >= 1 ? 999 : z0 + (z1 - z0) * f; WU.uK.value = Math.min(1, f * 4);
    for (let k = 0; k < 6; k++) { const Lk = lens[k][lens[k].length - 1], fr = Lk * f;
      for (let j = 0; j < NPU; j++) { const i3 = (k * NPU + j) * 3, d = ((t * 3.2 + j * Lk / NPU + k * 0.7) % Lk); const on = f > 0.01 && d < fr - 0.2;
        if (on) { const p = posAt(k, d); PU.P[i3] = p.x; PU.P[i3 + 1] = p.y; PU.P[i3 + 2] = p.z; const fade = Math.min(1, (fr - d) / 1.5); PU.C.set([0.6 * fade, 0.85 * fade, 1.0 * fade], i3); } else { PU.P[i3 + 1] = -50; } }
      const h3 = (6 * NPU + k) * 3; if (f > 0.005 && f < 0.995) { const p = posAt(k, fr); PU.P[h3] = p.x; PU.P[h3 + 1] = p.y; PU.P[h3 + 2] = p.z; PU.C.set([0.9, 1.0, 1.0], h3); } else PU.P[h3 + 1] = -50; }
    PU.up();
  }
  return { group, update, PATHS };
}
