/* CITY beyond the river: street grid, ~1,500 buildings (tall glass towers in the centre, mid-rise around, low houses
   outside), parks, street lights. Before the power arrives it is dark; then it lights up BLOCK BY BLOCK outward from
   the substation (st.lit 0..1): windows, shop fronts, street lights and the pools of light on the streets, with a
   short flicker as each block switches on. Building windows are drawn by a shader (one draw call for all buildings). */
import * as THREE from "three";
import { P, riverZ, RIVW } from "./kit.js";

export function buildCity(ctx) {
  const { std, halos, rnd, reseed, dots, M } = ctx;
  const group = new THREE.Group(); reseed(606);
  const PI = Math.PI;
  const BX0 = -14.8, BZ0 = 30.6, PX = 2.1, PZ = 1.7, SW = 0.26, NX = 21, NZ = 17;
  const [SUBX, SUBZ] = P.SUB, CBD = [8.6, 45.0];
  const hb = (i, j) => { const v = Math.sin(i * 12.9898 + j * 78.233) * 43758.5453; return v - Math.floor(v); };
  const blk = (i, j) => ({ x0: BX0 + i * PX + SW / 2, x1: BX0 + (i + 1) * PX - SW / 2, z0: BZ0 + j * PZ + SW / 2, z1: BZ0 + (j + 1) * PZ - SW / 2 });

  /* which blocks exist + their light-up delay (distance from the substation + a little randomness) */
  const DEL = new Float32Array(NX * NZ).fill(-1), KIND = new Uint8Array(NX * NZ); // kind 0 none, 1 buildings, 2 park
  let DMAX = 0;
  for (let i = 0; i < NX; i++) for (let j = 0; j < NZ; j++) { const b = blk(i, j), cx = (b.x0 + b.x1) / 2, cz = (b.z0 + b.z1) / 2;
    const rz = Math.max(riverZ(b.x0), riverZ(b.x1), riverZ(cx)) + RIVW / 2 + 0.6; if (b.z0 < rz) continue;
    if (b.x1 > SUBX - 1.4 && b.x0 < SUBX + 1.4 && b.z0 < SUBZ + 1.6) continue;                 // substation + the line corridor
    const rr = Math.hypot((cx - CBD[0]) / 1.25, cz - CBD[1]); if (rr > 17 + 3 * Math.sin(i * 1.3 + j)) continue; // ragged city edge
    KIND[i + j * NX] = hb(i, j) < 0.07 && rr > 4 ? 2 : 1; DMAX = Math.max(DMAX, Math.hypot(cx - SUBX, cz - SUBZ)); }
  for (let i = 0; i < NX; i++) for (let j = 0; j < NZ; j++) { if (!KIND[i + j * NX]) continue; const b = blk(i, j), cx = (b.x0 + b.x1) / 2, cz = (b.z0 + b.z1) / 2;
    DEL[i + j * NX] = Math.min(0.96, Math.hypot(cx - SUBX, cz - SUBZ) / DMAX * 0.86 + hb(j + 7, i + 3) * 0.08); }
  const delAt = (x, z) => { const i = Math.floor((x - BX0) / PX), j = Math.floor((z - BZ0) / PZ); if (i < 0 || j < 0 || i >= NX || j >= NZ) return -2; return DEL[i + j * NX]; };
  // delay map as a texture (for the street shader)
  const dtex = new THREE.DataTexture(new Float32Array(NX * NZ * 4).map((_, k) => k % 4 === 0 ? DEL[k / 4] : 0), NX, NZ, THREE.RGBAFormat, THREE.FloatType);
  dtex.magFilter = dtex.minFilter = THREE.NearestFilter; dtex.needsUpdate = true; ctx.KEEP.push(dtex);
  const UL = { uLit: { value: 0 }, uT: ctx.U.t };

  /* ---------- buildings ---------- */
  const B = []; // [x, z, w, d, h, type(0 concrete, 1 glass, 2 house), delay]
  for (let i = 0; i < NX; i++) for (let j = 0; j < NZ; j++) { if (KIND[i + j * NX] !== 1) continue; const b = blk(i, j), del = DEL[i + j * NX];
    const cx = (b.x0 + b.x1) / 2, cz = (b.z0 + b.z1) / 2, r = Math.hypot((cx - CBD[0]) / 1.25, cz - CBD[1]);
    const zone = r < 4.5 ? 0 : r < 10 ? 1 : 2;
    const nx = zone === 0 ? 1 + (rnd() < 0.5) : 2 + (rnd() * 2 | 0), nz = zone === 0 ? 1 + (rnd() < 0.4) : 1 + (rnd() * 2 | 0);
    const sb = 0.06;
    for (let a = 0; a < nx; a++) for (let c = 0; c < nz; c++) {
      const lx0 = b.x0 + (b.x1 - b.x0) * a / nx, lx1 = b.x0 + (b.x1 - b.x0) * (a + 1) / nx, lz0 = b.z0 + (b.z1 - b.z0) * c / nz, lz1 = b.z0 + (b.z1 - b.z0) * (c + 1) / nz;
      const w = (lx1 - lx0) - sb * 2 - rnd() * 0.12, d = (lz1 - lz0) - sb * 2 - rnd() * 0.12; if (w < 0.18 || d < 0.18) continue;
      const x = (lx0 + lx1) / 2 + (rnd() - 0.5) * 0.04, z = (lz0 + lz1) / 2 + (rnd() - 0.5) * 0.04;
      let h, ty;
      if (zone === 0) { h = 1.0 + Math.pow(rnd(), 1.6) * 3.6 * (1 - r / 6); ty = rnd() < 0.7 ? 1 : 0; }
      else if (zone === 1) { h = 0.3 + Math.pow(rnd(), 2) * 1.3 * (1.2 - r / 12); ty = rnd() < 0.2 ? 1 : 0; }
      else { h = 0.1 + rnd() * 0.28; ty = rnd() < 0.6 ? 2 : 0; }
      if (ty === 1 && h > 1.4 && rnd() < 0.7) { B.push([x, z, w, d, 0.24 + rnd() * 0.1, 0, del]); B.push([x, z, w * (0.55 + rnd() * 0.2), d * (0.55 + rnd() * 0.2), h, 1, del]); if (rnd() < 0.5) B.push([x, z, w * 0.3, d * 0.3, h + 0.12 + rnd() * 0.2, 1, del]); }
      else B.push([x, z, w, d, Math.max(0.1, h), ty, del]);
    } }
  const bg = new THREE.BoxGeometry(1, 1, 1); bg.translate(0, 0.5, 0); bg.deleteAttribute("uv");
  const nB = B.length, aD = new Float32Array(nB), aR = new Float32Array(nB), aT = new Float32Array(nB);
  const bM = std({ color: 0xffffff, roughness: 0.82, metalness: 0.05, envMapIntensity: 0.35 });
  bM.onBeforeCompile = sh => { Object.assign(sh.uniforms, UL);
    sh.vertexShader = "attribute float aD; attribute float aR; attribute float aT; varying float vD; varying float vR; varying float vT; varying vec3 vLoc; varying vec3 vNo;\n" +
      sh.vertexShader.replace("#include <begin_vertex>", `#include <begin_vertex>
        vec3 sc = vec3(length(instanceMatrix[0].xyz), length(instanceMatrix[1].xyz), length(instanceMatrix[2].xyz));
        vLoc = vec3((position.x + 0.5) * sc.x, position.y * sc.y, (position.z + 0.5) * sc.z); vNo = normal; vD = aD; vR = aR; vT = aT;`);
    sh.fragmentShader = "uniform float uLit; uniform float uT; varying float vD; varying float vR; varying float vT; varying vec3 vLoc; varying vec3 vNo;\nfloat h21(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }\n" + sh.fragmentShader
      .replace("#include <color_fragment>", `#include <color_fragment>
        float wall = 1.0 - step(0.5, abs(vNo.y));
        float along = abs(vNo.x) > 0.5 ? vLoc.z : vLoc.x; float side = abs(vNo.x) > 0.5 ? (vNo.x > 0.0 ? 1.0 : 2.0) : (vNo.z > 0.0 ? 3.0 : 4.0);
        float glass = step(0.5, vT) * (1.0 - step(1.5, vT)), house = step(1.5, vT);
        float FH = mix(0.12, 0.11, glass), CW = mix(0.12, 0.065, glass); CW = mix(CW, 0.16, house);
        float fl = floor(vLoc.y / FH), fy = fract(vLoc.y / FH), col = floor(along / CW), fx = fract(along / CW);
        float wx = mix(0.2, 0.06, glass), wy0 = mix(0.26, 0.12, glass), wy1 = mix(0.78, 0.9, glass);
        float win = step(wx, fx) * step(fx, 1.0 - wx) * step(wy0, fy) * step(fy, wy1) * wall * step(0.5, fl);
        float rr = h21(vec2(fl * 1.7 + side * 31.0 + vR * 97.0, col * 1.3 + vR * 53.0 + side));
        float onW = step(rr, mix(mix(0.42, 0.62, glass), 0.5, house));
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.018, 0.022, 0.03), win * mix(0.9, 0.75, glass));
        diffuseColor.rgb *= mix(1.0, 0.45, (1.0 - wall));`)
      .replace("#include <roughnessmap_fragment>", `#include <roughnessmap_fragment>
        roughnessFactor = mix(roughnessFactor, 0.16, glass * wall); roughnessFactor = mix(roughnessFactor, 0.25, win * (1.0 - glass));`)
      .replace("#include <metalnessmap_fragment>", `#include <metalnessmap_fragment>
        metalnessFactor = mix(metalnessFactor, 0.55, glass * wall);`)
      .replace("#include <emissivemap_fragment>", `#include <emissivemap_fragment>
        { float k = clamp((uLit - vD) / 0.03, 0.0, 1.0); float flick = k < 1.0 ? step(0.45, fract(sin(floor(uT * 22.0) + vD * 731.0) * 43758.5)) : 1.0; float on = k * flick;
          vec3 wc = mix(vec3(1.0, 0.7, 0.4), vec3(0.78, 0.88, 1.0), step(mix(0.75, 0.35, glass), h21(vec2(rr * 7.0, vR))));
          totalEmissiveRadiance += wc * win * onW * on * (0.55 + 0.75 * rr);
          float shop = wall * (1.0 - step(0.5, fl)) * step(0.25, fy) * step(fy, 0.85) * (1.0 - house) * step(0.3, h21(vec2(col, vR * 9.0 + side)));
          totalEmissiveRadiance += vec3(1.0, 0.78, 0.5) * shop * on * 0.9;
         }`);
  };
  const BI = new THREE.InstancedMesh(bg, bM, nB); const o = new THREE.Object3D(), col = new THREE.Color();
  B.forEach((b, i) => { o.position.set(b[0], 0, b[1]); o.rotation.set(0, 0, 0); o.scale.set(b[2], b[4], b[3]); o.updateMatrix(); BI.setMatrixAt(i, o.matrix);
    aD[i] = b[6] + rnd() * 0.012; aR[i] = rnd(); aT[i] = b[5];
    if (b[5] === 1) col.setHSL(0.58 + rnd() * 0.05, 0.14 + rnd() * 0.1, 0.13 + rnd() * 0.07); else if (b[5] === 2) col.setHSL(0.06 + rnd() * 0.06, 0.16 + rnd() * 0.16, 0.2 + rnd() * 0.08); else col.setHSL(0.08 + rnd() * 0.06, 0.04 + rnd() * 0.1, 0.17 + rnd() * 0.1);
    BI.setColorAt(i, col); });
  bg.setAttribute("aD", new THREE.InstancedBufferAttribute(aD, 1)); bg.setAttribute("aR", new THREE.InstancedBufferAttribute(aR, 1)); bg.setAttribute("aT", new THREE.InstancedBufferAttribute(aT, 1));
  BI.frustumCulled = false; group.add(BI);
  /* roof details: black water tanks on homes and blocks (very common on Indian roofs), stair huts, AC boxes; lift rooms on towers */
  { const TK = [], HUT = [], AC = [];
    B.forEach(b => { const [x, z, w, d, h, ty] = b; if (ty === 1) { if (h > 1) HUT.push([x + (rnd() - 0.5) * w * 0.3, h, z + (rnd() - 0.5) * d * 0.3, 1, w * 0.3, 0.08, d * 0.3]); return; }
      const nt = ty === 2 ? (rnd() < 0.8 ? 1 : 2) : 1 + (rnd() * 3 | 0); for (let k = 0; k < nt; k++) TK.push([x + (rnd() - 0.5) * (w - 0.08), h, z + (rnd() - 0.5) * (d - 0.08), 0.022 + rnd() * 0.01]);
      if (ty === 0 && rnd() < 0.7) HUT.push([x + (rnd() - 0.5) * w * 0.5, h, z + (rnd() - 0.5) * d * 0.5, 1, 0.09 + rnd() * 0.05, 0.05, 0.07 + rnd() * 0.04]);
      if (ty === 0) for (let k = 0; k < 2; k++) AC.push([x + (rnd() - 0.5) * (w - 0.06), h, z + (rnd() - 0.5) * (d - 0.06), 1, 0.03, 0.018, 0.025]); });
    const tg = new THREE.CylinderGeometry(1, 1, 1.25, 10); tg.translate(0, 0.625, 0); dots(tg, std({ color: 0x15171a, roughness: 0.55 }), TK, group);
    const box = (L, m) => { const g = new THREE.BoxGeometry(1, 1, 1); g.translate(0, 0.5, 0); const mm = new THREE.InstancedMesh(g, m, Math.max(1, L.length)); const o2 = new THREE.Object3D();
      L.forEach((p, i) => { o2.position.set(p[0], p[1], p[2]); o2.rotation.set(0, 0, 0); o2.scale.set(p[4], p[5], p[6]); o2.updateMatrix(); mm.setMatrixAt(i, o2.matrix); }); mm.count = L.length; mm.frustumCulled = false; group.add(mm); };
    box(HUT, std({ color: 0x2a2826, roughness: 0.9 })); box(AC, std({ color: 0x55575a, roughness: 0.6, metalness: 0.3 })); }

  /* ---------- the city ground: blocks (pavement), streets (asphalt + markings), pools of street light that switch on ---------- */
  const gx0 = BX0 - 0.4, gx1 = BX0 + NX * PX + 0.4, gz0 = BZ0 - 0.2, gz1 = BZ0 + NZ * PZ + 0.4;
  const gm = std({ color: 0xffffff, roughness: 0.9 });
  gm.onBeforeCompile = sh => { Object.assign(sh.uniforms, UL, { uDel: { value: dtex } });
    sh.vertexShader = "varying vec3 vWc;\n" + sh.vertexShader.replace("#include <begin_vertex>", "#include <begin_vertex>\n vWc = (modelMatrix * vec4(transformed, 1.0)).xyz;");
    sh.fragmentShader = `uniform float uLit; uniform float uT; uniform sampler2D uDel; varying vec3 vWc;
      float delOf(vec2 p){ vec2 ij = floor((p - vec2(${BX0.toFixed(3)}, ${BZ0.toFixed(3)})) / vec2(${PX.toFixed(3)}, ${PZ.toFixed(3)}));
        if (ij.x < 0.0 || ij.y < 0.0 || ij.x > ${(NX - 1).toFixed(1)} || ij.y > ${(NZ - 1).toFixed(1)}) return -1.0; return texture2D(uDel, (ij + 0.5) / vec2(${NX.toFixed(1)}, ${NZ.toFixed(1)})).r; }
      ` + sh.fragmentShader
      .replace("#include <color_fragment>", `#include <color_fragment>
        vec2 q = (vWc.xz - vec2(${BX0.toFixed(3)}, ${BZ0.toFixed(3)})) / vec2(${PX.toFixed(3)}, ${PZ.toFixed(3)}); vec2 f = fract(q) * vec2(${PX.toFixed(3)}, ${PZ.toFixed(3)});
        float sx = min(f.x, ${PX.toFixed(3)} - f.x), sz = min(f.y, ${PZ.toFixed(3)} - f.y); float st = 1.0 - step(${(SW / 2).toFixed(3)}, min(sx, sz));
        float dl = delOf(vWc.xz); float inCity = step(-0.5, dl) + st * step(-0.5, max(max(delOf(vWc.xz + vec2(0.2, 0.0)), delOf(vWc.xz - vec2(0.2, 0.0))), max(delOf(vWc.xz + vec2(0.0, 0.2)), delOf(vWc.xz - vec2(0.0, 0.2)))));
        if (inCity < 0.5) discard;
        vec3 pave = vec3(0.32, 0.31, 0.3), asph = vec3(0.07, 0.075, 0.08);
        float curb = smoothstep(0.03, 0.0, abs(min(sx, sz) - ${(SW / 2).toFixed(3)}));
        vec3 c = mix(pave, asph, st); c = mix(c, vec3(0.45), curb * 0.6);
        float dash = st * step(0.5, fract((sx < sz ? vWc.z : vWc.x) * 3.0)) * smoothstep(0.008, 0.0, abs(min(sx, sz)));
        c = mix(c, vec3(0.6, 0.58, 0.5), dash * 0.6);
        diffuseColor.rgb = c;`)
      .replace("#include <emissivemap_fragment>", `#include <emissivemap_fragment>
        { float dn = max(max(delOf(vWc.xz + vec2(0.15, 0.0)), delOf(vWc.xz - vec2(0.15, 0.0))), max(delOf(vWc.xz + vec2(0.0, 0.15)), delOf(vWc.xz - vec2(0.0, 0.15))));
          float d = dl >= 0.0 ? dl : dn; float on = clamp((uLit - d) / 0.03, 0.0, 1.0) * step(-0.5, d);
          float along = sx < sz ? vWc.z : vWc.x; float pool = pow(0.5 + 0.5 * cos(along / 0.55 * 6.2832), 3.0) * smoothstep(0.22, 0.0, min(sx, sz));
          totalEmissiveRadiance += vec3(1.0, 0.62, 0.3) * pool * on * 0.22 + vec3(1.0, 0.7, 0.45) * on * st * 0.015; }`);
  };
  const cg = new THREE.Mesh(new THREE.PlaneGeometry(gx1 - gx0, gz1 - gz0).rotateX(-PI / 2), gm); cg.position.set((gx0 + gx1) / 2, 0.009, (gz0 + gz1) / 2); group.add(cg);

  /* ---------- street lights (halos switch on with their block), park trees, tower-top red lights, city glow ---------- */
  const SL = [];
  for (let i = 0; i <= NX; i++) { const x = BX0 + i * PX; for (let z = BZ0; z < BZ0 + NZ * PZ; z += 0.55) [-1, 1].forEach(s => { const d = Math.max(delAt(x + 0.3, z), delAt(x - 0.3, z)); if (d >= 0) SL.push([x + s * (SW / 2 - 0.02), 0.14, z + (s > 0 ? 0.27 : 0), 0.13, 1, 0.66, 0.34, d + 0.01]); }); }
  for (let j = 0; j <= NZ; j++) { const z = BZ0 + j * PZ; for (let x = BX0; x < BX0 + NX * PX; x += 0.55) [-1, 1].forEach(s => { const d = Math.max(delAt(x, z + 0.3), delAt(x, z - 0.3)); if (d >= 0) SL.push([x + (s > 0 ? 0.27 : 0), 0.14, z + s * (SW / 2 - 0.02), 0.13, rnd() < 0.3 ? 0.9 : 1, rnd() < 0.3 ? 0.9 : 0.66, rnd() < 0.3 ? 0.85 : 0.34, d + 0.01]); }); }
  B.forEach(b => { if (b[4] > 2.2 && b[5] === 1) SL.push([b[0], b[4] + 0.04, b[1], 0.3, 1, 0.1, 0.05, b[6] + 0.02, 0.5]); });
  const SLH = halos(SL, group); SLH.mat.uniforms.uK.value = 0.55; SLH.mat.uniforms.uLit = UL.uLit;
  // parks: trees
  { const TP = []; for (let i = 0; i < NX; i++) for (let j = 0; j < NZ; j++) { if (KIND[i + j * NX] !== 2) continue; const b = blk(i, j); for (let k = 0; k < 40; k++) TP.push([b.x0 + 0.1 + rnd() * (b.x1 - b.x0 - 0.2), 0.08, b.z0 + 0.1 + rnd() * (b.z1 - b.z0 - 0.2), 0.06 + rnd() * 0.05]); }
    const tg = new THREE.IcosahedronGeometry(1, 1); dots(tg, std({ color: 0x1f2d1c, roughness: 0.95 }), TP, group);
    const pg = new THREE.PlaneGeometry(1, 1).rotateX(-PI / 2); const parks = []; for (let i = 0; i < NX; i++) for (let j = 0; j < NZ; j++) if (KIND[i + j * NX] === 2) { const b = blk(i, j); parks.push([(b.x0 + b.x1) / 2, 0.012, (b.z0 + b.z1) / 2, 1]); }
    const pm = dots(pg, std({ color: 0x18241a, roughness: 1 }), parks, group); parks.forEach((p, k) => { const b = blk(0, 0), m = new THREE.Matrix4().compose(new THREE.Vector3(p[0], p[1], p[2]), new THREE.Quaternion(), new THREE.Vector3(b.x1 - b.x0, 1, b.z1 - b.z0)); pm.setMatrixAt(k, m); }); }
  // soft glow over the lit city (light in the haze)
  const GL = halos([[CBD[0], 2.5, CBD[1], 46, 1, 0.55, 0.25, 0.35], [SUBX + 1, 1.5, SUBZ + 6, 24, 1, 0.6, 0.3, 0.12]], group); GL.mat.uniforms.uK.value = 0.09; GL.mat.uniforms.uLit = UL.uLit; GL.mesh.renderOrder = 1;

  function update(st) { UL.uLit.value = st.lit > 0 ? st.lit * 1.02 : -1; }
  return { group, update, count: nB };
}
