/* Shared toolkit for the Oil & Gas scene parts (rig, island, tanker) and the core (oil3d.js).
   makeKit(THREE, renderer) -> ctx. Every part file exports build*(ctx, opts) and uses ONLY this ctx + three.js. */
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";

/* world constants (do not change): sea level y = 0, sea floor y = BED, the well is at x = 0, z = WZ */
export const K = { XB: 2.4, ZC: 0.6, WZ: 0.612, BED: -1.0, BOT: -3.6 };

export const WAVE = `
float waveH(vec2 p, float t){
  return 0.018*sin(dot(p, vec2(0.8,0.6))*3.1 + t*1.1) + 0.012*sin(dot(p, vec2(-0.41,0.91))*4.7 + t*1.6)
       + 0.007*sin(dot(p, vec2(0.95,-0.31))*7.3 + t*2.1) + 0.004*sin(dot(p, vec2(-0.71,-0.71))*11.0 + t*2.9);
}
vec2 waveD(vec2 p, float t){
  vec2 d = vec2(0.0);
  d += 0.018*3.1*cos(dot(p, vec2(0.8,0.6))*3.1 + t*1.1)*vec2(0.8,0.6);
  d += 0.012*4.7*cos(dot(p, vec2(-0.41,0.91))*4.7 + t*1.6)*vec2(-0.41,0.91);
  d += 0.007*7.3*cos(dot(p, vec2(0.95,-0.31))*7.3 + t*2.1)*vec2(0.95,-0.31);
  d += 0.004*11.0*cos(dot(p, vec2(-0.71,-0.71))*11.0 + t*2.9)*vec2(-0.71,-0.71);
  d += 0.0012*47.0*cos(dot(p, vec2(-0.9,0.44))*47.0 + t*5.3)*vec2(-0.9,0.44);
  d += 0.0008*71.0*cos(dot(p, vec2(0.2,0.98))*71.0 + t*6.7)*vec2(0.2,0.98);
  return d;
}`;
/* JS copy of waveH (world x, z, seconds) */
export const wH = (x, z, t) => 0.018 * Math.sin((x * 0.8 + z * 0.6) * 3.1 + t * 1.1) + 0.012 * Math.sin((-x * 0.41 + z * 0.91) * 4.7 + t * 1.6) + 0.007 * Math.sin((x * 0.95 - z * 0.31) * 7.3 + t * 2.1) + 0.004 * Math.sin((-x - z) * 0.71 * 11 + t * 2.9);
export const NOISE = `
float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }
float vnoise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),f.x), mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x), f.y); }
float fbm(vec2 p){ float v=0.0, a=0.5; for(int i=0;i<4;i++){ v+=a*vnoise(p); p*=2.03; a*=0.5; } return v; }`;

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
  const basic = (r, g, b) => keep(new THREE.MeshBasicMaterial({ color: new THREE.Color(r, g, b) }));
  const UPV = new THREE.Vector3(0, 1, 0), tv = new THREE.Vector3(), tq = new THREE.Quaternion(), tm = new THREE.Matrix4(), ts = new THREE.Vector3();
  /* thin steel members between points: list = [[a(xyz array), b(xyz array), radius?], ...] -> ONE InstancedMesh (one draw call) */
  function members(list, mat, rad, seg) {
    const g = new THREE.CylinderGeometry(1, 1, 1, seg || 7, 1, true); const m = new THREE.InstancedMesh(g, mat, list.length);
    list.forEach((s, i) => { const a = s[0], b = s[1], r = s[2] || rad; tv.set(b[0] - a[0], b[1] - a[1], b[2] - a[2]); const L = tv.length(); tq.setFromUnitVectors(UPV, tv.normalize()); ts.set(r, L, r); tm.compose(new THREE.Vector3((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2), tq, ts); m.setMatrixAt(i, tm); });
    m.castShadow = true; m.receiveShadow = true; return m;
  }
  function setMember(mesh, a, b, r) { tv.set(b.x - a.x, b.y - a.y, b.z - a.z); const L = tv.length(); mesh.quaternion.setFromUnitVectors(UPV, tv.normalize()); mesh.scale.set(r, L, r); mesh.position.set((a.x + b.x) / 2, (a.y + b.y) / 2, (a.z + b.z) / 2); }
  function box(w, h, d, mat, x, y, z, par) { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat); m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; if (par) par.add(m); return m; }
  function cyl(r1, r2, h, mat, x, y, z, par, seg) { const m = new THREE.Mesh(new THREE.CylinderGeometry(r1, r2, h, seg || 20), mat); m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; if (par) par.add(m); return m; }
  /* MERGER: collect many small geometries per material, then .flush(parent) makes ONE mesh per material (few draw calls).
     add(geometry, material, x, y, z, rx?, ry?, rz?, sx?, sy?, sz?) — the geometry is transformed and kept. */
  function merger() {
    const by = new Map(), o = new THREE.Object3D();
    return {
      add(g, mat, x, y, z, rx, ry, rz, sx, sy, sz) {
        o.position.set(x || 0, y || 0, z || 0); o.rotation.set(rx || 0, ry || 0, rz || 0); o.scale.set(sx || 1, sy === undefined ? (sx || 1) : sy, sz === undefined ? (sx || 1) : sz); o.updateMatrix();
        let gg = g.index ? g.toNonIndexed() : g.clone(); gg.applyMatrix4(o.matrix); ["color", "uv1", "uv2"].forEach(a => gg.deleteAttribute(a)); if (!gg.attributes.uv) gg.setAttribute("uv", new THREE.BufferAttribute(new Float32Array(gg.attributes.position.count * 2), 2));
        if (!by.has(mat)) by.set(mat, []); by.get(mat).push(gg); return gg;
      },
      addMesh(mesh) { mesh.updateMatrixWorld(true); const gg = (mesh.geometry.index ? mesh.geometry.toNonIndexed() : mesh.geometry.clone()); gg.applyMatrix4(mesh.matrixWorld); if (!by.has(mesh.material)) by.set(mesh.material, []); by.get(mesh.material).push(gg); },
      flush(par, shadows) { const out = []; by.forEach((list, mat) => { const g = mergeGeometries(list, false); if (!g) return; const m = new THREE.Mesh(g, mat); m.castShadow = m.receiveShadow = shadows !== false; par.add(m); out.push(m); list.forEach(x => x.dispose()); }); by.clear(); return out; }
    };
  }
  /* many identical small things (lamps, bolts, windows) at points -> ONE InstancedMesh */
  function dots(geo, mat, pts, par, scale) {
    const m = new THREE.InstancedMesh(geo, mat, pts.length); const o = new THREE.Object3D();
    pts.forEach((p, i) => { o.position.set(p[0], p[1], p[2]); o.rotation.set(p[4] || 0, p[5] || 0, p[6] || 0); o.scale.setScalar(p[3] || scale || 1); o.updateMatrix(); m.setMatrixAt(i, o.matrix); });
    if (par) par.add(m); return m;
  }
  /* soft round particles, each with its own size (aS, world units) and colour (aC rgba) */
  const PV = `attribute float aS; attribute vec4 aC; varying vec4 vC; uniform float uK;
    void main(){ vC = aC; vec4 mv = modelViewMatrix * vec4(position, 1.0); gl_PointSize = aS * uK / -mv.z; gl_Position = projectionMatrix * mv; }`;
  const PF = `varying vec4 vC; void main(){ vec2 d = gl_PointCoord - 0.5; float r = length(d); if (r > 0.5) discard; gl_FragColor = vec4(vC.rgb, vC.a * smoothstep(0.5, 0.0, r)); }`;
  function parts(n, add) {
    const g = new THREE.BufferGeometry(), P = new Float32Array(n * 3), S = new Float32Array(n), C = new Float32Array(n * 4);
    g.setAttribute("position", new THREE.BufferAttribute(P, 3)); g.setAttribute("aS", new THREE.BufferAttribute(S, 1)); g.setAttribute("aC", new THREE.BufferAttribute(C, 4));
    const m = keep(new THREE.ShaderMaterial({ uniforms: { uK: UK }, vertexShader: PV, fragmentShader: PF, transparent: true, depthWrite: false, blending: add ? THREE.AdditiveBlending : THREE.NormalBlending }));
    const p = new THREE.Points(g, m); p.frustumCulled = false;
    return { p, P, S, C, n, up() { g.attributes.position.needsUpdate = true; g.attributes.aS.needsUpdate = true; g.attributes.aC.needsUpdate = true; } };
  }
  /* soft glow texture (white radial) for halo sprites around lamps */
  const glowT = CV(128, 128, (g, w) => { const r = g.createRadialGradient(w / 2, w / 2, 0, w / 2, w / 2, w / 2); r.addColorStop(0, "rgba(255,255,255,1)"); r.addColorStop(0.25, "rgba(255,255,255,.35)"); r.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = r; g.fillRect(0, 0, w, w); }, false);
  /* halos: many glow sprites in ONE draw call (camera-facing quads). pts = [[x,y,z,size, r,g,b]] ; returns {mesh, mat} ; mat.uniforms.uK = brightness */
  function halos(pts, par) {
    const n = pts.length, P = new Float32Array(n * 3), S = new Float32Array(n), C = new Float32Array(n * 3);
    pts.forEach((p, i) => { P.set([p[0], p[1], p[2]], i * 3); S[i] = p[3]; C.set([p[4] ?? 1, p[5] ?? 0.75, p[6] ?? 0.45], i * 3); });
    const g = new THREE.InstancedBufferGeometry(); g.setAttribute("position", new THREE.BufferAttribute(new Float32Array([-0.5, -0.5, 0, 0.5, -0.5, 0, 0.5, 0.5, 0, -0.5, 0.5, 0]), 3)); g.setIndex([0, 1, 2, 0, 2, 3]);
    g.setAttribute("aP", new THREE.InstancedBufferAttribute(P, 3)); g.setAttribute("aS", new THREE.InstancedBufferAttribute(S, 1)); g.setAttribute("aC", new THREE.InstancedBufferAttribute(C, 3)); g.instanceCount = n;
    const mat = keep(new THREE.ShaderMaterial({ uniforms: { uK: { value: 1 }, uMap: { value: glowT } }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
      vertexShader: `attribute vec3 aP; attribute float aS; attribute vec3 aC; varying vec2 vUv; varying vec3 vC;
        void main(){ vUv = position.xy + 0.5; vC = aC; vec4 mv = modelViewMatrix * vec4(aP, 1.0); mv.xy += position.xy * aS; gl_Position = projectionMatrix * mv; }`,
      fragmentShader: `uniform float uK; uniform sampler2D uMap; varying vec2 vUv; varying vec3 vC; void main(){ float r = length(vUv - 0.5) * 2.0; float a = (exp(-r * r * 9.0) * 0.85 + exp(-r * r * 60.0) * 0.6) * smoothstep(1.0, 0.7, r); gl_FragColor = vec4(vC * a * uK, 1.0); }` }));
    const mesh = new THREE.Mesh(g, mat); mesh.frustumCulled = false; if (par) par.add(mesh); return { mesh, mat };
  }
  /* fake light beam (soft cone of light in the night mist): from point a toward point b, radius at the far end */
  function beam(a, b, rad, color, op, par) {
    const L = a.distanceTo(b), g = new THREE.CylinderGeometry(rad * 0.08, rad, L, 24, 1, true); g.translate(0, -L / 2, 0);
    const mat = keep(new THREE.ShaderMaterial({ uniforms: { uC: { value: new THREE.Color(color) }, uK: { value: op } }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
      vertexShader: `varying float vY; varying vec3 vN; varying vec3 vV; void main(){ vY = -position.y; vN = normalize(normalMatrix * normal); vec4 mv = modelViewMatrix * vec4(position, 1.0); vV = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }`,
      fragmentShader: `uniform vec3 uC; uniform float uK; varying float vY; varying vec3 vN; varying vec3 vV; void main(){ float f = pow(abs(dot(normalize(vN), normalize(vV))), 1.5); float q = clamp(vY / ${L.toFixed(4)}, 0.0, 1.0); float d = exp(-q * 2.5) * smoothstep(1.0, 0.55, q) * smoothstep(0.0, 0.08, q); gl_FragColor = vec4(uC * f * d * uK, 1.0); }` }));
    const m = new THREE.Mesh(g, mat); m.position.copy(a); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, -1, 0), b.clone().sub(a).normalize()); if (par) par.add(m); return m;
  }
  /* materials (physically based; night scene) */
  const M = {
    jacket: phys({ color: 0xc89a2c, metalness: 0.55, roughness: 0.5 }),
    white: phys({ color: 0xdfe3e6, metalness: 0.1, roughness: 0.55 }),
    steelW: phys({ color: 0xd2d7dc, metalness: 0.7, roughness: 0.38 }),
    grey: phys({ color: 0x6e757d, metalness: 0.35, roughness: 0.6 }),
    blue: phys({ color: 0x3f5a78, metalness: 0.3, roughness: 0.55 }),
    dark: phys({ color: 0x1b1e22, metalness: 0.5, roughness: 0.6 }),
    pipe: phys({ color: 0xa9b0b7, metalness: 0.9, roughness: 0.3 }),
    orange: phys({ color: 0xff6a14, metalness: 0, roughness: 0.45, clearcoat: 0.5 }),
    yellow: phys({ color: 0xe2b21c, metalness: 0.4, roughness: 0.45 }),
    red: phys({ color: 0x9a1f17, metalness: 0.3, roughness: 0.5 }),
    green: phys({ color: 0x2f6b3a, metalness: 0.2, roughness: 0.6 }),
    tank: phys({ color: 0xd5d9dc, metalness: 0.45, roughness: 0.4 }),
    concrete: phys({ color: 0x77736c, metalness: 0, roughness: 0.95 }),
    rock: phys({ color: 0x4a4038, metalness: 0, roughness: 1 }),
    hullR: phys({ color: 0x7a1d18, metalness: 0.2, roughness: 0.6 }),
    hull: phys({ color: 0x14171b, metalness: 0.4, roughness: 0.5 }),
    deckR: phys({ color: 0x3b2622, metalness: 0.2, roughness: 0.7 }),
    rubber: phys({ color: 0x0c0d0f, metalness: 0, roughness: 0.8 }),
    glass: phys({ color: 0x0b1620, metalness: 0.2, roughness: 0.05, clearcoat: 1 })
  };
  const grate = CV(256, 256, (g, w) => { g.fillStyle = "#4a5056"; g.fillRect(0, 0, w, w); g.strokeStyle = "rgba(0,0,0,.45)"; g.lineWidth = 2; for (let i = 0; i <= w; i += 16) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i, w); g.stroke(); g.beginPath(); g.moveTo(0, i); g.lineTo(w, i); g.stroke(); } g.fillStyle = "rgba(230,190,40,.75)"; g.fillRect(0, 0, w, 10); g.fillRect(0, w - 10, w, 10); }, true);
  grate.wrapS = grate.wrapT = THREE.RepeatWrapping; grate.repeat.set(4, 4);
  M.deck = phys({ map: grate, metalness: 0.5, roughness: 0.65 });
  /* window texture: cols x rows windows, ~62% lit warm; eq = big white "EQ" panel on top (the ONLY text allowed in the whole scene) */
  function winTex(cols, rows, eq, base) {
    return CV(512, 512 * rows / cols * 0.9 | 0, (g, w, h) => {
      g.fillStyle = base || "#dfe3e6"; g.fillRect(0, 0, w, h); const cw = w / cols, rh = h / rows;
      for (let r = 0; r < rows; r++) { g.fillStyle = "#b9bfc5"; g.fillRect(0, r * rh + rh - 3, w, 3); for (let c = 0; c < cols; c++) { const lit = rnd() < 0.62; g.fillStyle = lit ? (rnd() < 0.8 ? "#ffd391" : "#cfe6ff") : "#1b2229"; g.fillRect(c * cw + cw * 0.18, r * rh + rh * 0.28, cw * 0.64, rh * 0.38); } }
      if (eq) { g.fillStyle = "#f4f6f8"; g.fillRect(w * 0.1, h * 0.06, w * 0.8, h * 0.3); g.fillStyle = "#111417"; g.font = "800 " + (h * 0.24 | 0) + "px Helvetica, Arial, sans-serif"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("EQ", w / 2, h * 0.215); g.fillStyle = "#B9F12F"; g.fillRect(w * 0.1, h * 0.34, w * 0.8, h * 0.025); }
    }, true);
  }
  /* emissive map from a window texture: only the lit squares (and the EQ panel, softly) glow */
  function emiss(tex) {
    const img = tex.image, c = document.createElement("canvas"); c.width = img.width; c.height = img.height; const g = c.getContext("2d"); g.drawImage(img, 0, 0);
    const d = g.getImageData(0, 0, c.width, c.height); for (let i = 0; i < d.data.length; i += 4) { const r = d.data[i], gg = d.data[i + 1], b = d.data[i + 2], on = (r > 200 && gg > 150 && b < 170) || (b > 230 && r < 215), sign = r > 238 && gg > 240 && b > 242; if (sign) { d.data[i] = d.data[i + 1] = d.data[i + 2] = 150; } else if (!on) { d.data[i] = d.data[i + 1] = d.data[i + 2] = 0; } } g.putImageData(d, 0, 0);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; KEEP.push(t); return t;
  }
  /* glowing materials (values > 1 make the bloom glow) */
  const LITE = { warm: basic(4, 3.1, 1.9), sodium: basic(5, 2.9, 1.0), red: basic(5, 0.25, 0.15), green: basic(0.4, 4, 0.8), white: basic(5, 5, 5), amber: basic(5, 2.4, 0.5), cool: basic(3.4, 4.2, 5) };
  /* blinking lights: push {m: mesh, ph: 0..1, sp: speed}; the core blinks them */
  const BLINK = [];
  return { THREE, K, WAVE, NOISE, wH, U, UK, KEEP, keep, rnd, reseed, CV, phys, std, basic, members, setMember, box, cyl, merger, dots, parts, glowT, halos, beam, M, winTex, emiss, LITE, BLINK, MAXA };
}
