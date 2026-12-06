/* COOLING TOWERS: hyperbolic concrete shells on a ring of angled legs (X columns), water basin, falling water
   inside, floodlit bases, red aviation lights on the rim, big steam plumes rising and drifting in the wind.
   The first tower has a large painted "EQ" facing the hall door (the only text). */
import * as THREE from "three";
import { P } from "./kit.js";

export function buildCooling(ctx) {
  const { std, basic, members, merger, halos, puffs, CV, rnd, reseed, keep, eqA, M } = ctx;
  const group = new THREE.Group(); reseed(303);
  const PI = Math.PI;

  // weathered concrete: pour lines, rain streaks (more near the top), darker top band
  const conT = CV(2048, 1024, (g, w, h) => {
    g.fillStyle = "#a29d95"; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 9000; i++) { g.fillStyle = rnd() < 0.5 ? "rgba(0,0,0,.05)" : "rgba(255,255,255,.04)"; g.fillRect(rnd() * w, rnd() * h, 2 + rnd() * 10, 2 + rnd() * 6); }
    for (let y = 0; y < h; y += h / 64) { g.fillStyle = "rgba(0,0,0," + (0.06 + rnd() * 0.06) + ")"; g.fillRect(0, y, w, 1.6); }
    for (let i = 0; i < 1400; i++) { const x = rnd() * w, y0 = Math.pow(rnd(), 1.6) * h * 0.85, L = 20 + rnd() * rnd() * h * 0.5, gr = g.createLinearGradient(0, y0, 0, y0 + L);
      gr.addColorStop(0, "rgba(40,38,36," + (0.08 + rnd() * 0.16) + ")"); gr.addColorStop(1, "rgba(40,38,36,0)"); g.fillStyle = gr; g.fillRect(x, y0, 1 + rnd() * 4, L); }
    const tb = g.createLinearGradient(0, 0, 0, h * 0.18); tb.addColorStop(0, "rgba(30,28,26,.55)"); tb.addColorStop(1, "rgba(30,28,26,0)"); g.fillStyle = tb; g.fillRect(0, 0, w, h * 0.18);
  }, true);
  conT.wrapS = THREE.RepeatWrapping;

  const TOWERS = [], ALLP = [], LIGHTS = [];
  P.CT.forEach(([cx, cz, sz], ti) => {
    const Rb = 1.9 * sz, Ht = 5.8 * sz, hL = 0.34 * sz, rt = 0.6 * Rb, yt = 0.8 * Ht, b = yt / Math.sqrt((Rb / rt) ** 2 - 1);
    const rAt = y => rt * Math.sqrt(1 + ((y - yt) / b) ** 2);
    const T = new THREE.Group(); T.position.set(cx, 0, cz); group.add(T);
    const mg = merger();
    // outer shell (lathe) with floodlight wash at the base and (tower 0) the painted EQ
    const n = 60, outer = [], inner = [];
    for (let i = 0; i <= n; i++) { const y = hL + (Ht - hL) * i / n; outer.push(new THREE.Vector2(rAt(y), y)); inner.push(new THREE.Vector2(rAt(y) - 0.03 * sz, y)); }
    const shM = std({ map: conT, roughness: 0.92, metalness: 0, color: 0xd8d4cc });
    const eqU = { uEQ: { value: eqA }, uOn: { value: ti === 0 ? 1 : 0 }, uA: { value: new THREE.Vector2(0, 0) }, uY: { value: new THREE.Vector2(0, 0) }, uK: { value: 1 } };
    if (ti === 0) { // face the hall door / the flight path
      const dx = 3.4 - cx, dz = 1.6 - cz, phi = Math.atan2(dx, dz), half = 0.62 / rAt(Ht * 0.6);
      eqU.uA.value.set(phi - half, phi + half); eqU.uY.value.set(Ht * 0.6 - 0.3 * sz, Ht * 0.6 + 0.32 * sz); }
    shM.onBeforeCompile = sh => { Object.assign(sh.uniforms, eqU);
      sh.vertexShader = "varying vec3 vLp;\n" + sh.vertexShader.replace("#include <begin_vertex>", "#include <begin_vertex>\n vLp = position;");
      sh.fragmentShader = "uniform sampler2D uEQ; uniform float uOn; uniform vec2 uA; uniform vec2 uY; uniform float uK; varying vec3 vLp;\n" + sh.fragmentShader
        .replace("#include <map_fragment>", `#include <map_fragment>
          float phi = atan(vLp.x, vLp.z); vec4 L = vec4(0.0);
          if (uOn > 0.5) { float u = (phi - uA.x) / (uA.y - uA.x), v = (vLp.y - uY.x) / (uY.y - uY.x); if (u > 0.0 && u < 1.0 && v > 0.0 && v < 1.0) L = texture2D(uEQ, vec2(u, v)); }
          diffuseColor.rgb = mix(diffuseColor.rgb, L.rgb * 1.1, L.a * 0.92);`)
        .replace("#include <emissivemap_fragment>", `#include <emissivemap_fragment>
          { float base = exp(-(vLp.y - ${hL.toFixed(3)}) / ${(0.9 * sz).toFixed(3)}); float spots = 0.55 + 0.45 * pow(0.5 + 0.5 * cos(phi * 7.0), 3.0);
            totalEmissiveRadiance += vec3(1.0, 0.62, 0.32) * base * spots * 0.075 * uK * diffuseColor.rgb * 3.0;
            totalEmissiveRadiance += L.rgb * L.a * 0.05; }`); };
    const shell = new THREE.Mesh(new THREE.LatheGeometry(outer, 128), shM); T.add(shell);
    const inM = std({ color: 0x14161a, roughness: 1, side: THREE.BackSide });
    T.add(new THREE.Mesh(new THREE.LatheGeometry(inner, 64), inM));
    // rim (thicker ring on top) + ring beam at the legs
    mg.add(new THREE.TorusGeometry(rAt(Ht) - 0.012 * sz, 0.03 * sz, 8, 96), M.concrete, 0, Ht, 0, PI / 2, 0, 0);
    mg.add(new THREE.TorusGeometry(rAt(hL), 0.035 * sz, 8, 96), M.concrete, 0, hL + 0.01, 0, PI / 2, 0, 0);
    // X legs
    const L = [], NL = 40, rr = rAt(hL);
    for (let k = 0; k < NL; k++) { const a = k / NL * PI * 2, d = PI / NL, bx = Math.sin(a) * Rb * 1.02, bz = Math.cos(a) * Rb * 1.02;
      [a - d, a + d].forEach(t => L.push([[bx, 0, bz], [Math.sin(t) * rr, hL, Math.cos(t) * rr], 0.024 * sz])); }
    T.add(members(L, M.concrete, 0.024, null, 8));
    // basin wall + water + fill with falling water (animated streaks)
    mg.add(new THREE.CylinderGeometry(Rb + 0.16, Rb + 0.16, 0.08, 96, 1, true), M.concrete, 0, 0.04, 0);
    mg.add(new THREE.TorusGeometry(Rb + 0.16, 0.012, 6, 96), M.concrete, 0, 0.08, 0, PI / 2, 0, 0);
    const wat = new THREE.Mesh(new THREE.CircleGeometry(Rb + 0.15, 96).rotateX(-PI / 2), std({ color: 0x060b12, roughness: 0.55, envMapIntensity: 0.12 })); wat.position.y = 0.035; T.add(wat);
    const rain = new THREE.Mesh(new THREE.CylinderGeometry(rr * 0.97, rr * 0.99, hL - 0.04, 96, 1, true), keep(new THREE.ShaderMaterial({ uniforms: { uT: ctx.U.t }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
      vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
      fragmentShader: `uniform float uT; varying vec2 vUv; float h(float x){ return fract(sin(x * 91.7) * 43758.5); }
        void main(){ float c = floor(vUv.x * 900.0); float sp = 0.6 + h(c) * 0.8; float y = fract(vUv.y * 2.0 + uT * sp + h(c + 3.0));
          float s = smoothstep(0.0, 0.25, y) * smoothstep(1.0, 0.6, y) * step(0.45, h(c + 7.0)); float glow = 0.35 + 0.65 * smoothstep(0.0, 0.8, 1.0 - vUv.y);
          gl_FragColor = vec4(vec3(0.55, 0.62, 0.7) * s * 0.16 * glow + vec3(0.9, 0.6, 0.35) * 0.012, 1.0); }` })));
    rain.position.y = hL / 2 + 0.02; T.add(rain);
    // pump house + hot water pipes going in (two big pipes from the plant side)
    const toPlant = Math.atan2(-cx, 1.0 - cz); // angle toward the turbine hall
    [-0.15, 0.15].forEach(o => { const a = toPlant + o, x = Math.sin(a), z = Math.cos(a);
      mg.add(new THREE.CylinderGeometry(0.07 * sz, 0.07 * sz, 1.0, 20).rotateZ(PI / 2).rotateY(-a + PI / 2), M.steelD, x * (Rb + 0.6), 0.12, z * (Rb + 0.6)); });
    mg.flush(T);
    // lights: red aviation lights (top + middle), floodlights at the base
    for (let k = 0; k < 4; k++) { const a = k / 4 * PI * 2 + 0.4; LIGHTS.push([cx + Math.sin(a) * rAt(Ht), Ht + 0.04, cz + Math.cos(a) * rAt(Ht), 0.32 * sz, 1, 0.12, 0.06, 0.1 + k * 0.05 + ti * 0.3, 0.55]);
      LIGHTS.push([cx + Math.sin(a + 0.4) * rAt(Ht * 0.55), Ht * 0.55, cz + Math.cos(a + 0.4) * rAt(Ht * 0.55), 0.22 * sz, 1, 0.12, 0.06, 0.6 + k * 0.05 + ti * 0.3, 0.55]); }
    for (let k = 0; k < 9; k++) { const a = k / 9 * PI * 2 + 0.2, r = Rb + 0.45; LIGHTS.push([cx + Math.sin(a) * r, 0.22, cz + Math.cos(a) * r, 0.24, 1, 0.66, 0.32]); }
    TOWERS.push({ cx, cz, sz, Ht, rTop: rAt(Ht), shM, eqU });
  });
  const LH = halos(LIGHTS, group); LH.mat.uniforms.uK.value = 1.1;
  { const pm = merger(), pg = new THREE.CylinderGeometry(0.006, 0.008, 0.22, 5); LIGHTS.forEach(l => { if (l[1] < 0.3) pm.add(pg, M.galv, l[0], 0.11, l[2]); }); pm.flush(group); }

  /* steam: soft puffs rising from each tower top, growing and drifting with the wind; warm from the plant lights below, cool sky light above */
  const NP = 90, WIND = [0.11, 0.045];
  const ST = puffs(NP * TOWERS.length, group, { warm: 0xb9a48f, cool: 0x8c9cbc, y0: 4.5, y1: 13, k: 1.0 });
  const SEED = []; for (let i = 0; i < ST.n; i++) SEED.push([rnd(), rnd() * 6.28, Math.sqrt(rnd()), rnd(), rnd()]);
  function update(st) {
    const t = st.RM ? 30 : st.tt;
    TOWERS.forEach((T, ti) => { const LIFE = 24;
      for (let j = 0; j < NP; j++) { const i = ti * NP + j, s = SEED[i], a = ((t / LIFE) + s[0]) % 1, rise = a * T.Ht * 1.15, r0 = T.rTop * 0.75 * s[2];
        const sw = Math.sin(t * 0.3 + s[1]) * 0.15 * a;
        ST.P[i * 3] = T.cx + Math.cos(s[1]) * r0 * (1 + a * 0.6) + WIND[0] * a * LIFE + sw;
        ST.P[i * 3 + 1] = T.Ht + 0.15 + rise + Math.sin(s[1] * 3) * 0.1;
        ST.P[i * 3 + 2] = T.cz + Math.sin(s[1]) * r0 * (1 + a * 0.6) + WIND[1] * a * LIFE;
        ST.S[i] = T.rTop * (1.25 + a * 2.6) * (0.8 + s[3] * 0.4);
        ST.A[i] = Math.min(1, a / 0.06) * Math.pow(1 - a, 1.4) * (0.42 + 0.2 * s[4]);
      } });
    ST.up();
  }
  return { group, update, TOWERS };
}
