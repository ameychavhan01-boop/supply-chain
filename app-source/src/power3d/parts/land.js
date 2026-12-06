/* LAND: the ground (fields with hedges), the plant yard, roads with moving cars, the river with a bridge,
   trees, small villages with a few lights, far hills. */
import * as THREE from "three";
import { NOISE, P, riverZ, RIVW, path } from "./kit.js";

export function buildLand(ctx) {
  const { std, keep, rnd, reseed, CV, halos, dots, M, merger } = ctx;
  const group = new THREE.Group(); reseed(101);
  const H = P.HALL;

  /* ---------- ground: field patchwork, darker hedges, wet river banks, plant yard ---------- */
  const GF = `
    float rivZ(float x){ return 26.9 + 1.1 * sin(x * 0.09 + 0.5) + 0.5 * sin(x * 0.23 + 2.0); }
    vec3 groundCol(vec2 p){
      vec2 q = vec2(p.x * 0.96 + p.y * 0.28, p.y * 0.96 - p.x * 0.28);
      vec2 cs = vec2(2.9, 1.9); float row = floor(q.y / cs.y); q.x += hash(vec2(row, 3.7)) * cs.x; cs.x *= 0.7 + 0.6 * hash(vec2(row, 9.1));
      vec2 c = floor(q / cs); vec2 f = fract(q / cs);
      float h = hash(c), h2 = hash(c + 17.3);
      vec3 a = h < 0.3 ? vec3(0.050, 0.058, 0.034) : h < 0.55 ? vec3(0.060, 0.052, 0.040) : h < 0.85 ? vec3(0.040, 0.054, 0.032) : vec3(0.070, 0.064, 0.050);
      a *= 0.85 + 0.3 * h2;
      float fr = sin((h2 < 0.5 ? f.x * cs.x : f.y * cs.y) * 80.0) * 0.5 + 0.5; a *= 0.93 + 0.08 * fr;
      float edge = min(min(f.x, 1.0 - f.x) * cs.x, min(f.y, 1.0 - f.y) * cs.y); a *= mix(0.6, 1.0, smoothstep(0.01, 0.07, edge));
      float big = fbm(p * 0.045 + 3.0); a *= 0.55 + 0.9 * big; a = mix(a, vec3(0.045, 0.05, 0.038) * (0.6 + 0.8 * big), 0.35);
      a *= 0.9 + 0.2 * (vnoise(p * 2.3) - 0.5);
      // river banks: wet dark earth then pale sand at the water
      float d = abs(p.y - rivZ(p.x)) - ${(RIVW / 2).toFixed(3)};
      a = mix(a, vec3(0.13, 0.115, 0.09), smoothstep(0.35, 0.05, d) * 0.85);
      a = mix(a, vec3(0.03, 0.03, 0.028), smoothstep(0.08, 0.0, d));
      return a;
    }
`;
  const gm = std({ color: 0xffffff, roughness: 0.97 });
  gm.onBeforeCompile = sh => {
    sh.vertexShader = "varying vec3 vWq;\n" + sh.vertexShader.replace("#include <begin_vertex>", "#include <begin_vertex>\n vWq = (modelMatrix * vec4(transformed, 1.0)).xyz;");
    sh.fragmentShader = "varying vec3 vWq;\n" + NOISE + GF + sh.fragmentShader.replace("#include <color_fragment>", "#include <color_fragment>\n diffuseColor.rgb *= groundCol(vWq.xz) * 2.1;");
  };
  const gg = new THREE.PlaneGeometry(520, 520, 2, 2); gg.rotateX(-Math.PI / 2);
  const ground = new THREE.Mesh(gg, gm); ground.position.set(10, 0, 20); group.add(ground);

  // plant yard: concrete slabs with joints + oil stains
  const yardT = CV(1024, 1024, (g, w) => { g.fillStyle = "#6f6d68"; g.fillRect(0, 0, w, w);
    for (let i = 0; i < 2600; i++) { const v = rnd(); g.fillStyle = v < 0.5 ? "rgba(0,0,0,.06)" : "rgba(255,255,255,.04)"; g.fillRect(rnd() * w, rnd() * w, 3 + rnd() * 20, 3 + rnd() * 20); }
    for (let i = 0; i < 40; i++) { const x = rnd() * w, y = rnd() * w, r = 10 + rnd() * 50, gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, "rgba(10,10,10,.28)"); gr.addColorStop(1, "rgba(10,10,10,0)"); g.fillStyle = gr; g.fillRect(x - r, y - r, 2 * r, 2 * r); }
    g.strokeStyle = "rgba(20,20,20,.45)"; g.lineWidth = 2; for (let i = 0; i <= w; i += 64) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i, w); g.stroke(); g.beginPath(); g.moveTo(0, i); g.lineTo(w, i); g.stroke(); } }, true);
  yardT.wrapS = yardT.wrapT = THREE.RepeatWrapping; yardT.repeat.set(11, 7);
  const yardM = std({ map: yardT, roughness: 0.9, color: 0xc9c9c9 });
  const yard = new THREE.Mesh(new THREE.PlaneGeometry(31, 17), yardM); yard.rotation.x = -Math.PI / 2; yard.position.set(0.5, 0.003, -1.6); group.add(yard);

  /* ---------- roads ---------- */
  const roadT = CV(64, 512, (g, w, h) => { g.fillStyle = "#1c1d20"; g.fillRect(0, 0, w, h); for (let i = 0; i < 900; i++) { g.fillStyle = rnd() < 0.5 ? "rgba(0,0,0,.25)" : "rgba(255,255,255,.05)"; g.fillRect(rnd() * w, rnd() * h, 1.5, 1.5); }
    g.fillStyle = "rgba(220,220,210,.75)"; g.fillRect(2, 0, 2, h); g.fillRect(w - 4, 0, 2, h); for (let y = 0; y < h; y += 64) g.fillRect(w / 2 - 1, y, 2, 34); }, true);
  roadT.wrapS = roadT.wrapT = THREE.RepeatWrapping;
  const roadM = std({ map: roadT, roughness: 0.75, color: 0xbfbfbf, polygonOffset: true, polygonOffsetFactor: -2 });
  function ribbon(pts, w, y, rep) { // pts [[x,z]...] -> flat strip with uv along it
    const pp = path(pts), n = Math.max(2, Math.ceil(pp.len / 0.25)), pos = [], uv = [], idx = [];
    for (let i = 0; i <= n; i++) { const d = pp.len * i / n, a = pp.at(d), nx = -a.dz, nz = a.dx; pos.push(a.x + nx * w / 2, y, a.z + nz * w / 2, a.x - nx * w / 2, y, a.z - nz * w / 2); uv.push(0, d / rep, 1, d / rep); if (i) { const k = i * 2; idx.push(k - 2, k - 1, k, k - 1, k + 1, k); } }
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals(); return g;
  }
  const HW = path(P.ROAD);
  group.add(new THREE.Mesh(ribbon(P.ROAD, 0.34, 0.006, 1.2), roadM));
  const PR = [[9.7, 5.2], [3.0, 5.2], [-9.5, 5.2]], PR2 = [[5.9, 5.2], [5.9, -1.4], [5.9, -7.5]];
  group.add(new THREE.Mesh(ribbon(PR, 0.2, 0.007, 0.8), roadM)); group.add(new THREE.Mesh(ribbon(PR2, 0.2, 0.0075, 0.8), roadM));
  // street lamps along the plant roads and the highway near the plant / bridge (sodium orange)
  const lampPts = [], lampPole = [];
  const addLamps = (pp, from, to, step, side) => { for (let d = from; d < to; d += step) { const a = pp.at(d), x = a.x - a.dz * side, z = a.z + a.dx * side; lampPts.push([x - a.dz * -0.05 * Math.sign(side), 0.32, z + a.dx * -0.05 * Math.sign(side), 0.22, 1.0, 0.6, 0.22]); lampPole.push([x, z]); } };
  addLamps(path(PR), 0.2, 13, 0.75, 0.16); addLamps(path(PR2), 0.4, 12.6, 0.75, -0.16);
  addLamps(HW, 0.3, 5, 0.9, 0.22); addLamps(HW, 17.5, 23.5, 0.6, -0.22); addLamps(HW, 26, 99, 0.9, -0.22);
  { const pm = merger(), pg = new THREE.CylinderGeometry(0.006, 0.008, 0.32, 5), arm = new THREE.BoxGeometry(0.06, 0.006, 0.006), hd = new THREE.BoxGeometry(0.04, 0.012, 0.02);
    lampPole.forEach((p, i) => { const L = lampPts[i]; pm.add(pg, M.galv, p[0], 0.16, p[1]); const ax = (L[0] + p[0]) / 2, az = (L[2] + p[1]) / 2, ang = Math.atan2(L[2] - p[1], L[0] - p[0]); pm.add(arm, M.galv, ax, 0.325, az, 0, -ang, 0); pm.add(hd, M.steelD, L[0], 0.322, L[2], 0, -ang, 0); });
    pm.flush(group);
    const lamps = halos(lampPts, group); lamps.mat.uniforms.uK.value = 0.95;
    dots(new THREE.SphereGeometry(0.012, 8, 6), ctx.LITE.sodium, lampPts.map(p => [p[0], p[1] - 0.008, p[2]]), group); }

  /* ---------- cars on the highway (white headlights coming, red tail lights going) ---------- */
  const NC = 46, CARS = []; for (let i = 0; i < NC; i++) CARS.push({ d: rnd() * HW.len, v: (0.55 + rnd() * 0.35) * (i % 2 ? 1 : -1), lane: (i % 2 ? -1 : 1) * (0.05 + (rnd() < 0.5 ? 0 : 0.07)), truck: rnd() < 0.3 });
  const carL = halos(Array.from({ length: NC * 2 }, () => [0, -9, 0, 0.1, 1, 1, 1]), group, { dyn: true }); carL.mat.uniforms.uK.value = 1.1;
  const carB = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), std({ color: 0x2a2e35, metalness: 0.6, roughness: 0.35 }), NC); carB.frustumCulled = false; group.add(carB);
  const tO = new THREE.Object3D();

  /* ---------- river: dark water that mirrors the blue sky, with soft ripples ---------- */
  { const n = 360, pos = [], idx = [], x0 = -90, x1 = 110;
    for (let i = 0; i <= n; i++) { const x = x0 + (x1 - x0) * i / n, z = riverZ(x); pos.push(x, 0.012, z - RIVW / 2 - 0.05, x, 0.012, z + RIVW / 2 + 0.05); if (i) { const k = i * 2; idx.push(k - 2, k, k - 1, k - 1, k, k + 1); } }
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
    const wm = std({ color: 0x0b1626, roughness: 0.05, metalness: 0.0, envMapIntensity: 1.3 });
    wm.onBeforeCompile = sh => { sh.uniforms.uT = ctx.U.t;
      sh.vertexShader = "varying vec3 vWr;\n" + sh.vertexShader.replace("#include <begin_vertex>", "#include <begin_vertex>\n vWr = (modelMatrix * vec4(transformed, 1.0)).xyz;");
      sh.fragmentShader = "uniform float uT; varying vec3 vWr;\n" + NOISE + sh.fragmentShader.replace("#include <normal_fragment_begin>", `#include <normal_fragment_begin>
        { vec2 p = vWr.xz; float e = 0.04; float a = vnoise(p * 3.0 + vec2(uT * 0.25, 0.0)) + 0.5 * vnoise(p * 9.0 - vec2(uT * 0.4, uT * 0.1));
          float bx = vnoise((p + vec2(e, 0.0)) * 3.0 + vec2(uT * 0.25, 0.0)) + 0.5 * vnoise((p + vec2(e, 0.0)) * 9.0 - vec2(uT * 0.4, uT * 0.1));
          float bz = vnoise((p + vec2(0.0, e)) * 3.0 + vec2(uT * 0.25, 0.0)) + 0.5 * vnoise((p + vec2(0.0, e)) * 9.0 - vec2(uT * 0.4, uT * 0.1));
          float fw = length(fwidth(p)); float k = 0.05 * (1.0 - smoothstep(0.01, 0.08, fw));
          vec3 nW = normalize(vec3(-(bx - a) / e * k, 1.0, -(bz - a) / e * k)); normal = normalize((viewMatrix * vec4(nW, 0.0)).xyz); }`); };
    const river = new THREE.Mesh(g, wm); group.add(river);
    // highway bridge over the river: deck, piers, rails, lamps
    const bz0 = riverZ(11) - RIVW / 2 - 0.5, bz1 = riverZ(11) + RIVW / 2 + 0.5, bm = merger();
    bm.add(new THREE.BoxGeometry(0.46, 0.05, bz1 - bz0), M.concrete, 11.0, 0.1, (bz0 + bz1) / 2);
    for (let z = bz0 + 0.5; z < bz1 - 0.3; z += 0.75) { bm.add(new THREE.BoxGeometry(0.34, 0.1, 0.08), M.concDark, 11, 0.04, z); }
    [-0.22, 0.22].forEach(o => bm.add(new THREE.BoxGeometry(0.02, 0.03, bz1 - bz0), M.concrete, 11 + o, 0.14, (bz0 + bz1) / 2));
    bm.add(new THREE.BoxGeometry(0.34, 0.006, bz1 - bz0), keep(new THREE.MeshStandardMaterial({ map: roadT, roughness: 0.75 })), 11, 0.126, (bz0 + bz1) / 2);
    bm.flush(group);
  }

  /* ---------- trees: clumps along hedges, rows along the roads, small woods ---------- */
  { const pts = [], H2 = P.HALL;
    const LN = P.LINE, segD = (x, z) => { let m = 1e9; for (let i = 0; i < LN.length - 1; i++) { const [ax, az] = LN[i], [bx, bz] = LN[i + 1], dx = bx - ax, dz = bz - az, t = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz))); m = Math.min(m, Math.hypot(x - ax - dx * t, z - az - dz * t)); } return m; };
    const free = (x, z) => { if (x > -15 && x < 16.5 && z > -10.5 && z < 6.7) return false; if (segD(x, z) < 2.6) return false; if (Math.abs(z - riverZ(x)) < RIVW / 2 + 0.25) return false; if (z > 33 && x > -14 && x < 30) return false;
      const a = HW; for (let i = 0; i < P.ROAD.length - 1; i++) { const p = P.ROAD[i], q = P.ROAD[i + 1]; if (z >= Math.min(p[1], q[1]) - 0.3 && z <= Math.max(p[1], q[1]) + 0.3 && Math.abs(x - (p[0] + (q[0] - p[0]) * ((z - p[1]) / ((q[1] - p[1]) || 1)))) < 0.32) return false; }
      for (let i = 0; i < P.LINE.length; i++) if (Math.hypot(x - P.LINE[i][0], z - P.LINE[i][1]) < 0.55) return false; return true; };
    // woods
    for (let k = 0; k < 34; k++) { const cx = -40 + rnd() * 90, cz = -30 + rnd() * 90, r = 0.8 + rnd() * 2.4; for (let i = 0; i < 26 * r; i++) { const a = rnd() * 6.28, d = Math.sqrt(rnd()) * r, x = cx + Math.cos(a) * d, z = cz + Math.sin(a) * d * 0.7; if (free(x, z)) pts.push([x, z, 0.09 + rnd() * 0.09]); } }
    // hedge-row trees on field edges
    for (let i = 0; i < 1500; i++) { const x = -30 + rnd() * 70, z = -18 + rnd() * 70, q = [x * 0.96 + z * 0.28, z * 0.96 - x * 0.28]; const fx = q[0] / 2.9 - Math.floor(q[0] / 2.9), fz = q[1] / 1.9 - Math.floor(q[1] / 1.9); if ((fx < 0.03 || fz < 0.04) && free(x, z)) pts.push([x, z, 0.06 + rnd() * 0.07]); }
    // along the river
    for (let x = -40; x < 60; x += 0.22) { if (rnd() < 0.55) continue; const s = rnd() < 0.5 ? -1 : 1, z = riverZ(x) + s * (RIVW / 2 + 0.3 + rnd() * 0.4); if (free(x, z)) pts.push([x, z, 0.07 + rnd() * 0.08]); }
    // crown = 4 lumpy lobes (a tree outline, not a ball)
    const lobe = (r, x, y, z, sd) => { const g = new THREE.IcosahedronGeometry(r, 1); const p = g.attributes.position;
      for (let i = 0; i < p.count; i++) { const a = p.getX(i), b = p.getY(i), c = p.getZ(i), k = 1 + 0.16 * Math.sin(a * 7.1 + b * 5.3 + sd) + 0.12 * Math.cos(c * 6.7 - b * 4.1 + sd); p.setXYZ(i, a * k + x, b * k * 0.88 + y, c * k + z); }
      g.computeVertexNormals(); return g; };
    const crown = ctx.mergeGeometries([lobe(0.72, 0, 1.05, 0, 0), lobe(0.55, 0.42, 0.85, 0.18, 1.3), lobe(0.5, -0.36, 0.9, -0.24, 2.1), lobe(0.48, 0.05, 1.55, 0.1, 3.7)]);
    const trunk = new THREE.CylinderGeometry(0.08, 0.12, 0.6, 5); trunk.translate(0, 0.3, 0);
    const tg = ctx.mergeGeometries([crown, trunk.toNonIndexed()]);
    const tm = std({ color: 0x2c3d26, roughness: 0.95 });
    const TR = new THREE.InstancedMesh(tg, tm, pts.length); const col = new THREE.Color();
    pts.forEach((p, i) => { tO.position.set(p[0], 0, p[1]); tO.rotation.set(0, rnd() * 6.28, 0); tO.scale.set(p[2] * (0.85 + rnd() * 0.3), p[2] * (0.9 + rnd() * 0.5), p[2] * (0.85 + rnd() * 0.3)); tO.updateMatrix(); TR.setMatrixAt(i, tO.matrix); col.setHSL(0.24 + rnd() * 0.08, 0.35, 0.35 + rnd() * 0.3); TR.setColorAt(i, col); });
    TR.frustumCulled = false; group.add(TR);
  }

  /* ---------- villages: small house clusters with a few warm windows and a street light ---------- */
  { const houses = [], lights = []; const VIL = [[-6, 12], [-14, 20], [16, 9], [20, 18], [-3, 24], [24, 4], [-18, 3], [18, 28], [-10, 32]];
    VIL.forEach(v => { const n = 10 + (rnd() * 14 | 0); for (let i = 0; i < n; i++) { const a = rnd() * 6.28, d = Math.sqrt(rnd()) * 0.9, x = v[0] + Math.cos(a) * d, z = v[1] + Math.sin(a) * d;
        if (Math.abs(z - riverZ(x)) < RIVW / 2 + 0.3) continue; const w = 0.08 + rnd() * 0.08, h = 0.05 + rnd() * 0.06; houses.push([x, z, w, h, rnd() * 3]); if (rnd() < 0.55) lights.push([x + (rnd() - 0.5) * w, h * 0.5, z + (rnd() - 0.5) * w, 0.07 + rnd() * 0.05, 1, 0.66, 0.34]); }
      lights.push([v[0], 0.22, v[1], 0.2, 1, 0.58, 0.2]); });
    const hg = new THREE.BoxGeometry(1, 1, 1); hg.translate(0, 0.5, 0);
    const HM = new THREE.InstancedMesh(hg, std({ color: 0x5e5850, roughness: 0.9 }), houses.length);
    houses.forEach((h, i) => { tO.position.set(h[0], 0, h[1]); tO.rotation.set(0, h[4], 0); tO.scale.set(h[2], h[3], h[2] * 0.8); tO.updateMatrix(); HM.setMatrixAt(i, tO.matrix); }); HM.frustumCulled = false; group.add(HM);
    const vl = halos(lights, group); vl.mat.uniforms.uK.value = 0.85;
  }

  /* ---------- far hills (a ring of soft dark ridges) ---------- */
  { const n = 256, pos = [], idx = [];
    for (let i = 0; i <= n; i++) { const a = i / n * Math.PI * 2, r0 = 190, rr = r0 + 30 * Math.sin(a * 3.0 + 1), h = 1.5 + 4.5 * Math.pow(0.5 + 0.5 * Math.sin(a * 5 + 0.7), 3) + 1.2 * Math.sin(a * 13 + 2) + 0.6 * Math.sin(a * 31) + 0.3 * Math.sin(a * 67);
      pos.push(Math.cos(a) * (rr + 30) + 10, -1, Math.sin(a) * (rr + 30) + 20, Math.cos(a) * rr + 10, Math.max(1, h), Math.sin(a) * rr + 20); if (i) { const k = i * 2; idx.push(k - 2, k - 1, k, k - 1, k + 1, k); } }
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
    const hm = std({ color: 0x0c1018, roughness: 1, side: THREE.DoubleSide }); group.add(new THREE.Mesh(g, hm)); }

  function update(st) {
    const tt = st.RM ? 0 : st.tt;
    for (let i = 0; i < NC; i++) { const c = CARS[i]; let d = (c.d + tt * c.v) % HW.len; if (d < 0) d += HW.len; const a = HW.at(d), nx = -a.dz, nz = a.dx, x = a.x + nx * c.lane, z = a.z + nz * c.lane, fw = c.v > 0 ? 1 : -1;
      const toward = c.v < 0; // coming back from the city (headlights face the plant)
      const y = (z > riverZ(11) - RIVW / 2 - 0.5 && z < riverZ(11) + RIVW / 2 + 0.5) ? 0.15 : 0.03;
      for (let k = 0; k < 2; k++) { const o = (k ? 1 : -1) * 0.018, j = (i * 2 + k) * 3, fx = a.dx * fw * 0.03, fz = a.dz * fw * 0.03;
        carL.P[j] = x + nx * o + (toward ? fx : -fx); carL.P[j + 1] = y; carL.P[j + 2] = z + nz * o + (toward ? fz : -fz);
        if (toward) carL.C.set([1.0, 0.95, 0.82], j); else carL.C.set([1.0, 0.08, 0.04], j); }
      tO.position.set(x, y - 0.012, z); tO.rotation.set(0, Math.atan2(a.dx, a.dz), 0); tO.scale.set(0.04, 0.025, c.truck ? 0.14 : 0.07); tO.updateMatrix(); carB.setMatrixAt(i, tO.matrix); }
    carB.instanceMatrix.needsUpdate = true; carL.up();
  }
  return { group, update };
}
