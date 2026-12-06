/* Shared toolkit for the Power scene (power3d.js) and its parts (hall, plant, cooling, line, city).
   makeKit(renderer) -> ctx. Every part exports build*(ctx, opts) -> { group, update?(st) } and uses ONLY this ctx + three.js.
   World: ground y = 0, 1 unit ~ 25 m. Blue hour (after sunset): no hard shadows, light comes from the sky + lamps. */
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";

export const NOISE = `
float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }
float vnoise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),f.x), mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x), f.y); }
float fbm(vec2 p){ float v=0.0, a=0.5; for(int i=0;i<4;i++){ v+=a*vnoise(p); p*=2.03; a*=0.5; } return v; }
`;

/* where things are (shared by the core and the parts) */
export const P = {
  HALL: { x0: -2.5, x1: 2.5, z0: -0.8, z1: 0.8, deck: 0.5, roof: 1.42 },   // turbine hall (operating floor = deck)
  AXY: 0.62,                                                               // turbine shaft height
  CT: [[8.2, -2.4, 1.0], [12.6, -0.6, 0.94]],                              // cooling towers: x, z, size
  CHIM: [0.4, -6.6],                                                       // chimney x, z
  SUB: [6.6, 34.6],                                                        // city substation (power arrives here)
  LINE: [[5.2, 3.9], [5.6, 8.4], [6.3, 13.0], [6.9, 17.6], [7.2, 22.4], [7.2, 30.2], [6.9, 33.4]],  // line: switchyard gantry, towers (2 tall river towers), substation gantry
  ROAD: [[9.7, 5.2], [9.9, 7.5], [10.5, 13.5], [10.9, 19.5], [11.0, 24.0], [11.0, 30.0], [10.7, 34.5], [10.4, 42], [10.2, 60]]  // highway from the plant to the city
};

/* the river crosses the land between the line and the city (z of its middle at x) */
export const riverZ = x => 26.9 + 1.1 * Math.sin(x * 0.09 + 0.5) + 0.5 * Math.sin(x * 0.23 + 2.0);
export const RIVW = 2.3;
/* polyline helper: points [[x,z],...] -> { len, at(d) -> {x, z, dx, dz} } */
export function path(pts) {
  const L = [0]; for (let i = 1; i < pts.length; i++) L.push(L[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
  return { pts, len: L[L.length - 1], at(d) { d = Math.max(0, Math.min(L[L.length - 1] - 1e-6, d)); let i = 1; while (L[i] < d) i++; const f = (d - L[i - 1]) / (L[i] - L[i - 1]), a = pts[i - 1], b = pts[i], l = L[i] - L[i - 1];
    return { x: a[0] + (b[0] - a[0]) * f, z: a[1] + (b[1] - a[1]) * f, dx: (b[0] - a[0]) / l, dz: (b[1] - a[1]) / l }; } };
}
export function makeKit(R) {
  let seed = 7;
  const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  const reseed = s => { seed = s; };
  const MAXA = Math.min(8, R.capabilities.getMaxAnisotropy());
  const KEEP = [], U = { t: { value: 0 } }, UK = { value: 500 };
  const keep = m => { KEEP.push(m); return m; };
  function CV(w, h, draw, srgb) {
    const c = document.createElement("canvas"); c.width = w; c.height = h; const g = c.getContext("2d"); draw(g, w, h);
    const t = new THREE.CanvasTexture(c); if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = MAXA; KEEP.push(t); return t;
  }
  const phys = o => keep(new THREE.MeshPhysicalMaterial(o));
  const std = o => keep(new THREE.MeshStandardMaterial(o));
  const basic = (r, g, b, o) => keep(new THREE.MeshBasicMaterial(Object.assign({ color: new THREE.Color(r, g, b) }, o || {})));
  const UPV = new THREE.Vector3(0, 1, 0), tv = new THREE.Vector3(), tq = new THREE.Quaternion(), tm = new THREE.Matrix4(), ts = new THREE.Vector3(), tp = new THREE.Vector3();
  /* steel angle section (L shape), 1 x 1 x 1, along y (members() scales it) */
  const ANGLE = (() => { const a = new THREE.BoxGeometry(1, 1, 0.22); a.translate(0, 0, -0.39); const b = new THREE.BoxGeometry(0.22, 1, 1); b.translate(-0.39, 0, 0); const g = mergeGeometries([a.toNonIndexed(), b.toNonIndexed()]); return g; })();
  /* thin members between points: list = [[a(xyz), b(xyz), radius?], ...] -> ONE InstancedMesh. geo: "angle" | "box" | undefined (round) */
  function members(list, mat, rad, geo, seg) {
    const g = geo === "angle" ? ANGLE : geo === "box" ? new THREE.BoxGeometry(1, 1, 1) : new THREE.CylinderGeometry(1, 1, 1, seg || 7, 1, true);
    const m = new THREE.InstancedMesh(g, mat, list.length);
    list.forEach((s, i) => { const a = s[0], b = s[1], r = s[2] || rad; tv.set(b[0] - a[0], b[1] - a[1], b[2] - a[2]); const L = tv.length(); tq.setFromUnitVectors(UPV, tv.normalize()); ts.set(r * (geo ? 2 : 1), L, r * (geo ? 2 : 1)); tp.set((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2); tm.compose(tp, tq, ts); m.setMatrixAt(i, tm); });
    m.frustumCulled = false; return m;
  }
  function box(w, h, d, mat, x, y, z, par) { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat); m.position.set(x, y, z); if (par) par.add(m); return m; }
  function cyl(r1, r2, h, mat, x, y, z, par, seg) { const m = new THREE.Mesh(new THREE.CylinderGeometry(r1, r2, h, seg || 24), mat); m.position.set(x, y, z); if (par) par.add(m); return m; }
  /* MERGER: many small geometries per material -> .flush(parent) = ONE mesh per material */
  function merger() {
    const by = new Map(), o = new THREE.Object3D();
    return {
      add(g, mat, x, y, z, rx, ry, rz, sx, sy, sz) {
        o.position.set(x || 0, y || 0, z || 0); o.rotation.set(rx || 0, ry || 0, rz || 0); o.scale.set(sx || 1, sy === undefined ? (sx || 1) : sy, sz === undefined ? (sx || 1) : sz); o.updateMatrix();
        const gg = g.index ? g.toNonIndexed() : g.clone(); gg.applyMatrix4(o.matrix); ["color", "uv1", "uv2"].forEach(a => gg.hasAttribute(a) && gg.deleteAttribute(a)); if (!gg.attributes.uv) gg.setAttribute("uv", new THREE.BufferAttribute(new Float32Array(gg.attributes.position.count * 2), 2));
        if (!by.has(mat)) by.set(mat, []); by.get(mat).push(gg); return gg;
      },
      geo(gg, mat) { if (gg.index) gg = gg.toNonIndexed(); ["color", "uv1", "uv2"].forEach(a => gg.hasAttribute(a) && gg.deleteAttribute(a)); if (!gg.attributes.uv) gg.setAttribute("uv", new THREE.BufferAttribute(new Float32Array(gg.attributes.position.count * 2), 2)); if (!by.has(mat)) by.set(mat, []); by.get(mat).push(gg); },
      flush(par) { const out = []; by.forEach((list, mat) => { const g = mergeGeometries(list, false); if (!g) return; const m = new THREE.Mesh(g, mat); par.add(m); out.push(m); list.forEach(x => x.dispose()); }); by.clear(); return out; }
    };
  }
  /* many identical small things at points -> ONE InstancedMesh. pts = [x,y,z, scale?, rx?, ry?, rz?] */
  function dots(geo, mat, pts, par, scale) {
    const m = new THREE.InstancedMesh(geo, mat, Math.max(1, pts.length)); const o = new THREE.Object3D();
    pts.forEach((p, i) => { o.position.set(p[0], p[1], p[2]); o.rotation.set(p[4] || 0, p[5] || 0, p[6] || 0); o.scale.setScalar(p[3] || scale || 1); o.updateMatrix(); m.setMatrixAt(i, o.matrix); });
    m.count = pts.length; m.frustumCulled = false; if (par) par.add(m); return m;
  }
  /* soft glow texture */
  const glowT = CV(128, 128, (g, w) => { const r = g.createRadialGradient(w / 2, w / 2, 0, w / 2, w / 2, w / 2); r.addColorStop(0, "rgba(255,255,255,1)"); r.addColorStop(0.25, "rgba(255,255,255,.35)"); r.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = r; g.fillRect(0, 0, w, w); }, false);
  /* HALOS: glow quads facing the camera, ONE draw call. pts = [[x,y,z,size, r,g,b, delay?, blink?]]
     delay (0..1): the halo turns on when mat.uniforms.uLit.value passes it (city light-up); blink > 0 = blinking speed */
  function halos(pts, par, o) {
    o = o || {}; const n = Math.max(1, pts.length), P = new Float32Array(n * 3), S = new Float32Array(n), C = new Float32Array(n * 3), D = new Float32Array(n), B = new Float32Array(n);
    pts.forEach((p, i) => { P.set([p[0], p[1], p[2]], i * 3); S[i] = p[3]; C.set([p[4] ?? 1, p[5] ?? 0.75, p[6] ?? 0.45], i * 3); D[i] = p[7] ?? -1; B[i] = p[8] ?? 0; });
    const g = new THREE.InstancedBufferGeometry(); g.setAttribute("position", new THREE.BufferAttribute(new Float32Array([-0.5, -0.5, 0, 0.5, -0.5, 0, 0.5, 0.5, 0, -0.5, 0.5, 0]), 3)); g.setIndex([0, 1, 2, 0, 2, 3]);
    const aPA = new THREE.InstancedBufferAttribute(P, 3), aCA = new THREE.InstancedBufferAttribute(C, 3); if (o.dyn) { aPA.setUsage(THREE.DynamicDrawUsage); aCA.setUsage(THREE.DynamicDrawUsage); }
    g.setAttribute("aP", aPA); g.setAttribute("aS", new THREE.InstancedBufferAttribute(S, 1)); g.setAttribute("aC", aCA); g.setAttribute("aD", new THREE.InstancedBufferAttribute(D, 1)); g.setAttribute("aB", new THREE.InstancedBufferAttribute(B, 1)); g.instanceCount = pts.length;
    const mat = keep(new THREE.ShaderMaterial({ uniforms: { uK: { value: 1 }, uLit: { value: 2 }, uT: U.t, uMin: { value: o.min || 0 } }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false,
      vertexShader: `attribute vec3 aP; attribute float aS; attribute vec3 aC; attribute float aD; attribute float aB; uniform float uLit; uniform float uT; uniform float uMin; varying vec2 vUv; varying vec3 vC;
        void main(){ vUv = position.xy + 0.5; float on = 1.0;
          if (aD >= 0.0) { float k = clamp((uLit - aD) / 0.035, 0.0, 1.0); float fl = k < 1.0 ? step(0.45, fract(sin(floor(uT * 24.0) + aD * 913.0) * 43758.5)) : 1.0; on = k * fl; }
          if (aB > 0.0) on *= 0.06 + 0.94 * step(0.62, fract(uT * aB + aD * 7.31 + aP.x * 0.37));
          vC = aC * on; vec4 mv = modelViewMatrix * vec4(aP, 1.0); float sz = max(aS, uMin * -mv.z); mv.xy += position.xy * sz * step(0.001, on); gl_Position = projectionMatrix * mv; }`,
      fragmentShader: `uniform float uK; varying vec2 vUv; varying vec3 vC; void main(){ float r = length(vUv - 0.5) * 2.0; float a = (exp(-r * r * 9.0) * 0.85 + exp(-r * r * 60.0) * 0.6) * smoothstep(1.0, 0.7, r); gl_FragColor = vec4(vC * a * uK, 1.0); }` }));
    const mesh = new THREE.Mesh(g, mat); mesh.frustumCulled = false; mesh.renderOrder = 5; if (par) par.add(mesh); return { mesh, mat, P, C, up() { aPA.needsUpdate = true; aCA.needsUpdate = true; } };
  }
  /* fake light beam (soft cone of light in the hazy air): from a toward b, radius at the far end */
  function beam(a, b, rad, color, op, par) {
    const L = a.distanceTo(b), g = new THREE.CylinderGeometry(rad * 0.1, rad, L, 24, 1, true); g.translate(0, -L / 2, 0);
    const mat = keep(new THREE.ShaderMaterial({ uniforms: { uC: { value: new THREE.Color(color) }, uK: { value: op } }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, fog: false,
      vertexShader: `varying float vY; varying vec3 vN; varying vec3 vV; void main(){ vY = -position.y; vN = normalize(normalMatrix * normal); vec4 mv = modelViewMatrix * vec4(position, 1.0); vV = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }`,
      fragmentShader: `uniform vec3 uC; uniform float uK; varying float vY; varying vec3 vN; varying vec3 vV; void main(){ float f = pow(abs(dot(normalize(vN), normalize(vV))), 1.5); float q = clamp(vY / ${L.toFixed(4)}, 0.0, 1.0); float d = exp(-q * 2.2) * smoothstep(1.0, 0.5, q) * smoothstep(0.0, 0.06, q); gl_FragColor = vec4(uC * f * d * uK, 1.0); }` }));
    const m = new THREE.Mesh(g, mat); m.position.copy(a); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, -1, 0), b.clone().sub(a).normalize()); m.renderOrder = 4; if (par) par.add(m); return m;
  }
  /* PUFFS: soft cloud quads facing the camera (steam, smoke), ONE draw call. n = count; the part fills P (xyz), S (size), A (alpha), and calls up().
     colour = mix(warm under-light, cool sky light) by height (uY0..uY1) */
  const puffT = CV(256, 256, (g, w) => {
    for (let i = 0; i < 70; i++) { const a = rnd() * 6.283, d = Math.pow(rnd(), 0.8) * w * 0.27, x = w / 2 + Math.cos(a) * d, y = w / 2 + Math.sin(a) * d, r = w * (0.06 + rnd() * 0.16);
      const gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, "rgba(255,255,255," + (0.16 + rnd() * 0.16) + ")"); gr.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = gr; g.fillRect(0, 0, w, w); }
  }, false);
  function puffs(n, par, o) {
    o = o || {};
    const P = new Float32Array(n * 3), S = new Float32Array(n), A = new Float32Array(n), Rr = new Float32Array(n); for (let i = 0; i < n; i++) Rr[i] = rnd() * 6.283;
    const g = new THREE.InstancedBufferGeometry(); g.setAttribute("position", new THREE.BufferAttribute(new Float32Array([-0.5, -0.5, 0, 0.5, -0.5, 0, 0.5, 0.5, 0, -0.5, 0.5, 0]), 3)); g.setIndex([0, 1, 2, 0, 2, 3]);
    const aP = new THREE.InstancedBufferAttribute(P, 3), aS = new THREE.InstancedBufferAttribute(S, 1), aA = new THREE.InstancedBufferAttribute(A, 1);
    [aP, aS, aA].forEach(a => a.setUsage(THREE.DynamicDrawUsage));
    g.setAttribute("aP", aP); g.setAttribute("aS", aS); g.setAttribute("aA", aA); g.setAttribute("aR", new THREE.InstancedBufferAttribute(Rr, 1)); g.instanceCount = n;
    const mat = keep(new THREE.ShaderMaterial({
      uniforms: { uMap: { value: puffT }, uW: { value: new THREE.Color(o.warm || 0xffb070) }, uC: { value: new THREE.Color(o.cool || 0x9fb6dc) }, uY0: { value: o.y0 ?? 0 }, uY1: { value: o.y1 ?? 8 }, uK: { value: o.k ?? 1 }, uT: U.t,
        fogColor: { value: new THREE.Color() }, fogNear: { value: 1 }, fogFar: { value: 100 } },
      transparent: true, depthWrite: false, fog: true,
      vertexShader: `attribute vec3 aP; attribute float aS; attribute float aA; attribute float aR; uniform float uT; varying vec2 vUv; varying float vA; varying float vY; varying float vFd;
        void main(){ float a = aR + uT * 0.05 * (fract(aR) - 0.5); mat2 r = mat2(cos(a), -sin(a), sin(a), cos(a)); vUv = r * position.xy + 0.5; vA = aA; vY = aP.y;
          vec4 mv = modelViewMatrix * vec4(aP, 1.0); mv.xy += position.xy * aS; vFd = -mv.z; gl_Position = projectionMatrix * mv; }`,
      fragmentShader: `uniform sampler2D uMap; uniform vec3 uW; uniform vec3 uC; uniform float uY0; uniform float uY1; uniform float uK; uniform vec3 fogColor; uniform float fogNear; uniform float fogFar;
        varying vec2 vUv; varying float vA; varying float vY; varying float vFd;
        void main(){ vec4 t = texture2D(uMap, vUv); float h = clamp((vY - uY0) / (uY1 - uY0), 0.0, 1.0);
          vec3 c = mix(uW, uC, smoothstep(0.0, 0.7, h)) * uK; float a = t.a * vA;
          float f = smoothstep(fogNear, fogFar, vFd); c = mix(c, fogColor, f);
          gl_FragColor = vec4(c, a); }` }));
    const mesh = new THREE.Mesh(g, mat); mesh.frustumCulled = false; mesh.renderOrder = 6; if (par) par.add(mesh);
    return { mesh, mat, P, S, A, n, up() { aP.needsUpdate = true; aS.needsUpdate = true; aA.needsUpdate = true; } };
  }
  /* sagging wire between two points (catenary-like parabola): returns points */
  function sag(a, b, d, n) { const out = []; for (let i = 0; i <= n; i++) { const f = i / n; out.push(new THREE.Vector3(a.x + (b.x - a.x) * f, a.y + (b.y - a.y) * f - 4 * d * f * (1 - f), a.z + (b.z - a.z) * f)); } return out; }
  /* tube along points -> geometry */
  function tubeG(pts, r, rs) { const c = new THREE.CatmullRomCurve3(pts, false, "centripetal", 0.5); return new THREE.TubeGeometry(c, Math.max(8, pts.length * 3), r, rs || 6, false); }
  /* materials (physically based) */
  const M = {
    concrete: std({ color: 0x8d8b86, roughness: 0.92 }),
    concDark: std({ color: 0x55534f, roughness: 0.95 }),
    steel: std({ color: 0x8a939c, metalness: 0.75, roughness: 0.4 }),
    steelD: std({ color: 0x3a4048, metalness: 0.6, roughness: 0.5 }),
    galv: std({ color: 0x9aa3a8, metalness: 0.8, roughness: 0.45 }),
    yellow: std({ color: 0xe0b020, metalness: 0.3, roughness: 0.45 }),
    red: std({ color: 0xa3241a, metalness: 0.2, roughness: 0.5 }),
    white: std({ color: 0xd9dde0, metalness: 0.05, roughness: 0.6 }),
    dark: std({ color: 0x15181c, metalness: 0.3, roughness: 0.7 }),
    black: basic(0.004, 0.005, 0.007),
    pipe: std({ color: 0xb8c0c6, metalness: 0.9, roughness: 0.28 }),
    green: std({ color: 0x2e5e4e, metalness: 0.25, roughness: 0.5 }),
    blue: std({ color: 0x2b4a6e, metalness: 0.35, roughness: 0.45 }),
    lime: std({ color: 0xb9f12f, metalness: 0.1, roughness: 0.45, emissive: 0x2a3a08 }),
    porc: std({ color: 0x6b5a4c, metalness: 0.1, roughness: 0.25 }),   // insulator porcelain (brown glaze)
    glassI: phys({ color: 0x9fb6cf, metalness: 0, roughness: 0.05, transparent: true, opacity: 0.16, depthWrite: false, envMapIntensity: 1.2 }),
    coal: std({ color: 0x111113, roughness: 0.85, metalness: 0.1, flatShading: true }),
    soil: std({ color: 0x23211d, roughness: 1 })
  };
  /* glowing materials (values > 1 make bloom) */
  const LITE = { warm: basic(4, 3.1, 1.9), sodium: basic(5, 2.8, 0.9), red: basic(6, 0.25, 0.15), white: basic(5, 5, 5), cool: basic(3.2, 4.0, 5.0), amber: basic(5, 2.4, 0.5), green: basic(0.5, 4, 1), lime: basic(2.6, 4.2, 0.7) };
  /* window / cladding textures */
  function clad(w, h, base, rib, band) { // ribbed metal cladding
    return CV(w, h, (g) => { g.fillStyle = base; g.fillRect(0, 0, w, h); for (let x = 0; x < w; x += 8) { g.fillStyle = "rgba(0,0,0,.16)"; g.fillRect(x, 0, 2, h); g.fillStyle = "rgba(255,255,255,.06)"; g.fillRect(x + 3, 0, 1, h); }
      for (let y = 0; y < h; y += h / 6) { g.fillStyle = "rgba(0,0,0,.18)"; g.fillRect(0, y, w, 1.5); } if (band) { g.fillStyle = band; g.fillRect(0, h * 0.86, w, h * 0.05); }
      for (let i = 0; i < w * h / 60; i++) { g.fillStyle = rnd() < 0.5 ? "rgba(0,0,0,.05)" : "rgba(255,255,255,.03)"; g.fillRect(rnd() * w, rnd() * h, 2, 2 + rnd() * 6); } }, true);
  }
  /* EQ sign texture (the ONLY text in the whole scene) */
  const eqT = CV(512, 256, (g, w, h) => { g.fillStyle = "#0b0d10"; g.fillRect(0, 0, w, h); g.fillStyle = "#f2f4f6"; g.font = "800 " + (h * 0.6 | 0) + "px Helvetica, Arial, sans-serif"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("EQ", w * 0.5, h * 0.5); g.fillStyle = "#B9F12F"; g.fillRect(w * 0.18, h * 0.88, w * 0.64, h * 0.05); }, true);
  const eqA = CV(512, 256, (g, w, h) => { g.clearRect(0, 0, w, h); g.fillStyle = "#eef1f3"; g.font = "800 " + (h * 0.66 | 0) + "px Helvetica, Arial, sans-serif"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("EQ", w * 0.5, h * 0.46); g.fillStyle = "#B9F12F"; g.fillRect(w * 0.2, h * 0.84, w * 0.6, h * 0.07); }, true);
  const BLINK = [];
  return { THREE, P, path, riverZ, RIVW, NOISE, U, UK, KEEP, keep, rnd, reseed, CV, phys, std, basic, members, box, cyl, merger, dots, glowT, halos, beam, puffs, sag, tubeG, M, LITE, clad, eqT, eqA, BLINK, MAXA, mergeGeometries };
}
