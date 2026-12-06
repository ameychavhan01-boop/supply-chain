/* EQ Oil & Gas scene — real 3D (three.js). Original design: no real brand marks.
   OIL3D.create(canvas) -> { size(w, h, wide), frame(s, now), dispose() }
   s = scroll position through the scene: < 0 coming in, 0 = standing on the drill floor INSIDE the rig,
   then the camera flies back out past the cranes, out over the sea and up high (full view: rig, tank island,
   two tankers), and at the end the sea opens (cut-away) and the drill reaches the oil (s = 1). > 1 leaving.
   It moves only with the finger. Parts: parts/rig.js, parts/island.js, parts/tanker.js (shared kit: parts/kit.js). */
import * as THREE from "three";
import { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer.js";
import { RenderPass } from "three/examples/jsm/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/examples/jsm/postprocessing/UnrealBloomPass.js";
import { OutputPass } from "three/examples/jsm/postprocessing/OutputPass.js";
import { makeKit, K, WAVE, NOISE, wH } from "./parts/kit.js";
import { buildRig, buildIsland, buildTanker } from "./parts/index.js";

const RM = typeof matchMedia !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches;
const sm = v => { v = Math.max(0, Math.min(1, v)); return v * v * (3 - 2 * v); };
const C01 = v => Math.max(0, Math.min(1, v));
const lerp = (a, b, k) => a + (b - a) * k;

/* ---------- the ground under the rig (one shape used for every cut face) ----------
   Layers bend up into a dome (an "anticline"): oil and gas float up and get trapped under the hard cap rock. */
const XB = K.XB, ZC = K.ZC, ZB = 16, XL = -16, BED = K.BED, BOT = K.BOT, WZ = K.WZ;
const DOME = r => Math.exp(-(r / 1.35) * (r / 1.35));
const BND = [[-1.0, 0.04], [-1.26, 0.16], [-1.8, 0.4], [-2.18, 0.55], [-2.5, 0.6], [-3.0, 0.6], [-3.22, 0.52]];
const by = (k, r) => BND[k][0] + BND[k][1] * DOME(r);
const GOC = -2.0, OWC = -2.3, BITY = -2.12;
const LAYC = [["#4a3e31", "#5c4d3b"], ["#30343a", "#3c4148"], ["#a3845a", "#b8976a"], ["#2a2629", "#3a3438"], ["#b38c5a", "#c49d68"], ["#5a656d", "#6b7780"], ["#232327", "#2e2e33"]];
/* the moon: low in the sky, behind the rig as seen from the flight path (silver path on the sea) */
const WAVEC = `
vec2 waveDC(vec2 p, float t){ vec2 d = vec2(0.0);
  d += 0.018*3.1*cos(dot(p, vec2(0.8,0.6))*3.1 + t*1.1)*vec2(0.8,0.6);
  d += 0.012*4.7*cos(dot(p, vec2(-0.41,0.91))*4.7 + t*1.6)*vec2(-0.41,0.91);
  d += 0.007*7.3*cos(dot(p, vec2(0.95,-0.31))*7.3 + t*2.1)*vec2(0.95,-0.31);
  d += 0.004*11.0*cos(dot(p, vec2(-0.71,-0.71))*11.0 + t*2.9)*vec2(-0.71,-0.71); return d; }`;
const MOOND = new THREE.Vector3(0.62, 0.2, -0.76).normalize();

function create(canvas) {
  const R = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance" });
  const PRMAX = Math.min(2, (typeof window !== "undefined" && window.devicePixelRatio) || 1); let PR = PRMAX;
  R.setPixelRatio(PR);
  R.outputColorSpace = THREE.SRGBColorSpace;
  R.toneMapping = THREE.ACESFilmicToneMapping; R.toneMappingExposure = 1.0;
  R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFSoftShadowMap;
  const ctx = makeKit(R);
  const { U, UK, keep, rnd, reseed, CV, phys, basic, members, setMember, box, cyl, parts, M, LITE, BLINK, glowT, MAXA } = ctx;
  const scene = new THREE.Scene(); scene.background = new THREE.Color(0x020306);
  const cam = new THREE.PerspectiveCamera(50, 1, 0.02, 160);
  const fog = new THREE.Fog(0x000000, 14, 70); fog.color.setRGB(0.028, 0.03, 0.042, THREE.LinearSRGBColorSpace); scene.fog = fog;
  const tm = new THREE.Matrix4();
  const root = new THREE.Group(); scene.add(root);

  /* ---------- night sky with a soft moon glow (also used for reflections) ---------- */
  const SKYV = `varying vec3 vD; void main(){ vD = position; vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.0); gl_Position = p.xyww; }`;
  const SKYF = `varying vec3 vD; uniform float uK; uniform float uG; uniform vec3 uM;
    void main(){ vec3 d = normalize(vD); float h = d.y;
      vec3 top = vec3(0.003,0.006,0.016), hor = vec3(0.03,0.034,0.048);
      vec3 c = mix(hor, top, smoothstep(0.0, 0.5, h));
      float m = max(0.0, dot(d, uM)); c += vec3(0.07, 0.085, 0.12) * uG * (pow(m, 8.0) * 0.6 + pow(m, 60.0) * 1.2) * smoothstep(-0.05, 0.1, h);
      if (h < 0.0) c = mix(hor, vec3(0.002, 0.003, 0.006), smoothstep(0.0, -0.25, h));
      gl_FragColor = vec4(c * uK, 1.0); }`;
  const skyMat = (k, g, side) => keep(new THREE.ShaderMaterial({ uniforms: { uK: { value: k }, uG: { value: g }, uM: { value: MOOND } }, vertexShader: SKYV, fragmentShader: SKYF, side: side, depthWrite: false, fog: false }));
  const sky = new THREE.Mesh(new THREE.SphereGeometry(120, 48, 24), skyMat(1, 1, THREE.BackSide)); sky.renderOrder = -10; scene.add(sky);
  {
    const es = new THREE.Scene(); es.add(new THREE.Mesh(new THREE.SphereGeometry(10, 32, 16), keep(new THREE.ShaderMaterial({ uniforms: { uK: { value: 2.0 }, uG: { value: 1 }, uM: { value: MOOND } }, vertexShader: `varying vec3 vD; void main(){ vD = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`, fragmentShader: SKYF, side: THREE.BackSide }))));
    const mb = new THREE.Mesh(new THREE.SphereGeometry(0.55, 16, 8), new THREE.MeshBasicMaterial({ color: new THREE.Color(2.2, 2.4, 2.8) })); mb.position.copy(MOOND).multiplyScalar(9); es.add(mb);
    const warm = new THREE.Mesh(new THREE.PlaneGeometry(5, 2), new THREE.MeshBasicMaterial({ color: new THREE.Color(0.5, 0.33, 0.16), side: THREE.DoubleSide })); warm.position.set(0, 2.5, 0); warm.rotation.x = Math.PI / 2; es.add(warm); // rig lights seen from below (warm bounce)
    const top = new THREE.Mesh(new THREE.PlaneGeometry(8, 8), new THREE.MeshBasicMaterial({ color: new THREE.Color(0.16, 0.18, 0.24), side: THREE.DoubleSide })); top.position.set(0, 9, 0); top.rotation.x = Math.PI / 2; es.add(top);
    const pm = new THREE.PMREMGenerator(R); const env = pm.fromScene(es, 0.04).texture; scene.environment = env; ctx.KEEP.push(env); pm.dispose();
  }
  const stars = parts(520, true);
  for (let i = 0; i < stars.n; i++) { const a = rnd() * Math.PI * 2, h = 0.03 + Math.pow(rnd(), 0.7) * 1.3, r = 100; stars.P[i * 3] = Math.cos(a) * Math.cos(h) * r; stars.P[i * 3 + 1] = Math.sin(h) * r; stars.P[i * 3 + 2] = Math.sin(a) * Math.cos(h) * r; stars.S[i] = (0.25 + rnd() * rnd() * 0.9) * 0.16; const b = 0.2 + rnd() * 0.5; stars.C.set([b, b, b * 1.15, 1], i * 4); }
  stars.p.material.fog = false; stars.up(); scene.add(stars.p);
  // the moon (craters drawn on a canvas) + its halo
  const moonT = CV(256, 256, (g, w) => { const r = g.createRadialGradient(w * 0.45, w * 0.42, 0, w / 2, w / 2, w / 2); r.addColorStop(0, "#f4f1e8"); r.addColorStop(0.85, "#d9d6cc"); r.addColorStop(1, "#b9b6ad"); g.fillStyle = r; g.beginPath(); g.arc(w / 2, w / 2, w / 2 - 2, 0, 7); g.fill();
    for (let i = 0; i < 26; i++) { const a = rnd() * 7, d = Math.sqrt(rnd()) * w * 0.4, x = w / 2 + Math.cos(a) * d, y = w / 2 + Math.sin(a) * d, s = 4 + rnd() * rnd() * 30; g.fillStyle = "rgba(120,118,110," + (0.12 + rnd() * 0.22) + ")"; g.beginPath(); g.arc(x, y, s, 0, 7); g.fill(); } }, true);
  const moonS = new THREE.Sprite(keep(new THREE.SpriteMaterial({ map: moonT, color: new THREE.Color(1.6, 1.6, 1.6), fog: false, depthWrite: false }))); moonS.position.copy(MOOND).multiplyScalar(95); moonS.scale.setScalar(3.2); moonS.renderOrder = -9; scene.add(moonS);
  const moonG = new THREE.Sprite(keep(new THREE.SpriteMaterial({ map: glowT, color: new THREE.Color(0.35, 0.42, 0.6), fog: false, depthWrite: false, blending: THREE.AdditiveBlending }))); moonG.position.copy(MOOND).multiplyScalar(94); moonG.scale.setScalar(30); moonG.renderOrder = -9; scene.add(moonG);

  const LITE2 = LITE;
  /* ---------- sea (gentle real waves; a hole where the cut-away block sits) ---------- */
  function seaMat(hole) {
    const m = new THREE.MeshPhysicalMaterial({ color: 0x02060a, metalness: 0, roughness: 0.14, envMapIntensity: 0.5, specularIntensity: 1, ior: 1.33 });
    m.onBeforeCompile = sh => {
      sh.uniforms.uT = U.t; sh.uniforms.uHole = { value: hole ? 1 : 0 }; sh.uniforms.uRect = { value: new THREE.Vector4(XL, XB, ZC, ZB) };
      sh.vertexShader = "uniform float uT; varying vec3 vWp;\n" + WAVE + "\n" + sh.vertexShader.replace("#include <begin_vertex>", "vec3 transformed = vec3(position); vec4 wp0 = modelMatrix * vec4(position, 1.0); transformed.y += waveH(wp0.xz, uT); vWp = (modelMatrix * vec4(transformed, 1.0)).xyz;");
      sh.fragmentShader = "uniform float uT; uniform float uHole; uniform vec4 uRect; varying vec3 vWp;\n" + WAVE + WAVEC + "\n" + sh.fragmentShader
        .replace("void main() {", "void main() {\n if (uHole > 0.5 && vWp.x > uRect.x && vWp.x < uRect.y && vWp.z > uRect.z && vWp.z < uRect.w) discard;")
        .replace("#include <dithering_fragment>", "gl_FragColor.rgb = min(gl_FragColor.rgb, vec3(0.95));\n#include <dithering_fragment>")
        .replace("#include <normal_fragment_begin>", "#include <normal_fragment_begin>\n { vec2 dd = waveD(vWp.xz, uT); float fw = length(fwidth(vWp.xz)); vec2 dc = waveDC(vWp.xz, uT); dd = dc + (dd - dc) * (1.0 - smoothstep(0.0015, 0.007, fw)); dd *= 1.0 - 0.5 * smoothstep(0.008, 0.05, fw); vec3 nW = normalize(vec3(-dd.x, 1.0, -dd.y)); normal = normalize((viewMatrix * vec4(nW, 0.0)).xyz); }");
    };
    return keep(m);
  }
  const seaG = new THREE.PlaneGeometry(90, 90, 260, 260); seaG.rotateX(-Math.PI / 2);
  const sea = new THREE.Mesh(seaG, seaMat(true)); sea.receiveShadow = true; root.add(sea);

  /* ---------- cut faces ---------- */
  function rockTex(Wu, Hu, rOf, kind) { // kind: "c" colour, "b" bump, "m" oil/gas mask
    const PX = 1100; const w = Math.min(2048, Math.round(PX * Wu / 2.6)), h = PX;
    return CV(w, h, (g) => {
      reseed(4242); const Y = y => (BED - y) / (BED - BOT) * h;
      g.fillStyle = kind === "m" ? "#000" : kind === "b" ? "#808080" : "#222"; g.fillRect(0, 0, w, h);
      for (let x = 0; x < w; x++) {
        const r = rOf((x + 0.5) / w);
        for (let k = 0; k < 7; k++) {
          const y0 = Y(by(k, r)), y1 = k < 6 ? Y(by(k + 1, r)) : h;
          if (kind === "c") { const gr = g.createLinearGradient(0, y0, 0, y1); gr.addColorStop(0, LAYC[k][1]); gr.addColorStop(1, LAYC[k][0]); g.fillStyle = gr; }
          else if (kind === "b") g.fillStyle = bmpV([150, 110, 160, 90, 150, 140, 100][k]);
          else g.fillStyle = "#000";
          g.fillRect(x, y0, 1.2, y1 - y0 + 1);
          if (kind !== "b" && k === 4) { // reservoir: gas cap on top, oil below, water under the oil-water contact
            const top = by(4, r), bot = by(5, r), oT = Math.min(top, GOC), oB = Math.max(bot, OWC);
            if (top > GOC) { g.fillStyle = kind === "m" ? "rgb(0,0,255)" : "#8fa6b8"; g.fillRect(x, Y(top), 1.2, Y(GOC) - Y(top) + 0.5); }
            if (oT > oB) { if (kind === "m") { const gr = g.createLinearGradient(0, Y(oT), 0, Y(oB)); gr.addColorStop(0, "rgb(255,0,0)"); gr.addColorStop(1, "rgb(150,0,0)"); g.fillStyle = gr; } else g.fillStyle = "#3a1d06"; g.fillRect(x, Y(oT), 1.2, Y(oB) - Y(oT) + 0.5); }
          }
        }
      }
      if (kind === "m") return;
      // laminations that follow each layer, grains, pebbles
      for (let k = 0; k < 7; k++) {
        const nl = [6, 16, 7, 10, 5, 6, 9][k];
        for (let j = 1; j < nl; j++) {
          const f = j / nl + (rnd() - 0.5) * 0.04; g.beginPath();
          for (let x = 0; x <= w; x += 6) { const r = rOf(x / w), a = by(k, r), b = k < 6 ? by(k + 1, r) : BOT, y = Y(a + (b - a) * f) + Math.sin(x * 0.02 + j) * 1.5; x ? g.lineTo(x, y) : g.moveTo(x, y); }
          g.strokeStyle = kind === "b" ? (rnd() < 0.5 ? "rgba(255,255,255,.35)" : "rgba(0,0,0,.35)") : (rnd() < 0.5 ? "rgba(255,255,255,.07)" : "rgba(0,0,0,.18)"); g.lineWidth = 1 + rnd() * 1.6; g.stroke();
        }
      }
      for (let i = 0; i < w * h / 90; i++) { const x = rnd() * w, y = rnd() * h, v = rnd(); g.fillStyle = kind === "b" ? (v < 0.5 ? "rgba(0,0,0,.25)" : "rgba(255,255,255,.25)") : (v < 0.5 ? "rgba(0,0,0,.18)" : "rgba(255,240,220,.08)"); g.fillRect(x, y, 1.5, 1.5); }
      for (let i = 0; i < w * h / 2600; i++) { // pebbles in the sandstones
        const x = rnd() * w, r = rOf(x / w), k = rnd() < 0.5 ? 2 : 5, a = by(k, r), b = by(k + 1, r), yy = Y(a + (b - a) * (0.15 + rnd() * 0.7)), s = 1.5 + rnd() * 4;
        g.fillStyle = kind === "b" ? "rgba(255,255,255,.5)" : "rgba(" + (150 + rnd() * 60 | 0) + "," + (120 + rnd() * 50 | 0) + "," + (90 + rnd() * 40 | 0) + ",.55)"; g.beginPath(); g.ellipse(x, yy, s * 1.3, s, rnd() * 3, 0, 7); g.fill();
      }
      // boundary lines (thin, a little lighter)
      for (let k = 1; k < 7; k++) { g.beginPath(); for (let x = 0; x <= w; x += 4) { const y = Y(by(k, rOf(x / w))); x ? g.lineTo(x, y) : g.moveTo(x, y); } g.strokeStyle = kind === "b" ? "rgba(0,0,0,.6)" : "rgba(255,235,200,.16)"; g.lineWidth = 2; g.stroke(); }
    }, kind === "c");
  }
  const bmpV = v => "rgb(" + v + "," + v + "," + v + ")";
  const CUT = new THREE.Group(); root.add(CUT);
  const rFace = u => Math.abs(-XB + u * 2 * XB), rSide = u => Math.hypot(XB, u * (ZB - ZC));
  function rockMat(Wu, rOf, oil) {
    const c = rockTex(Wu, 2.6, rOf, "c"), b = rockTex(Wu, 2.6, rOf, "b"), o = { map: c, bumpMap: b, bumpScale: 2.2, roughness: 0.88, metalness: 0 };
    let mask = null; if (oil) { mask = rockTex(Wu, 2.6, rOf, "m"); o.emissiveMap = mask; o.emissive = new THREE.Color(1, 0.5, 0.12); o.emissiveIntensity = 0.5; }
    const m = keep(new THREE.MeshStandardMaterial(o)); m.userData.mask = mask; return m;
  }
  const faceRockM = rockMat(2 * XB, rFace, true), sideRockM = rockMat(6, u => Math.hypot(XB, u * (ZB - ZC)), false), leftRockM = rockMat(6, u => -XL - u * (-XL - XB), false);
  const faceRock = new THREE.Mesh(new THREE.PlaneGeometry(2 * XB, BED - BOT), faceRockM); faceRock.position.set(0, (BED + BOT) / 2, ZC); faceRock.receiveShadow = true; CUT.add(faceRock);
  const leftRock = new THREE.Mesh(new THREE.PlaneGeometry(-XB - XL, BED - BOT), leftRockM); leftRock.position.set((XL - XB) / 2, (BED + BOT) / 2, ZC); CUT.add(leftRock);
  const sideRock = new THREE.Mesh(new THREE.PlaneGeometry(ZB - ZC, BED - BOT), sideRockM); sideRock.rotation.y = -Math.PI / 2; sideRock.position.set(XB, (BED + BOT) / 2, (ZC + ZB) / 2); CUT.add(sideRock);

  { const em = keep(new THREE.MeshBasicMaterial({ color: new THREE.Color(0.9, 0.75, 0.55), transparent: true, opacity: 0.35 })); const e1 = new THREE.Mesh(new THREE.BoxGeometry(0.008, BED - BOT, 0.008), em); e1.position.set(XB, (BED + BOT) / 2, ZC); CUT.add(e1); }
  // the oil pocket moves softly (light shimmer over the oil and gas)
  const oilGlow = new THREE.Mesh(new THREE.PlaneGeometry(2 * XB, BED - BOT), keep(new THREE.ShaderMaterial({
    uniforms: { uM: { value: faceRockM.userData.mask }, uT: U.t, uK: { value: 0.6 } }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
    fragmentShader: `uniform sampler2D uM; uniform float uT; uniform float uK; varying vec2 vUv;` + NOISE + `
      void main(){ vec3 m = texture2D(uM, vUv).rgb; float n = fbm(vec2(vUv.x * 26.0 + uT * 0.12, vUv.y * 9.0 - uT * 0.05));
        float s = smoothstep(0.35, 0.9, n); vec3 c = vec3(1.0, 0.5, 0.1) * m.r * (0.25 + 1.1 * s) + vec3(0.55, 0.75, 1.0) * m.b * (0.15 + 0.5 * s);
        gl_FragColor = vec4(c * uK, 1.0); }`
  })));
  oilGlow.position.set(0, (BED + BOT) / 2, ZC + 0.004); CUT.add(oilGlow);
  // water seen from the side (see-through, gets lighter near the top)
  const WMAT = (axis) => keep(new THREE.ShaderMaterial({
    uniforms: { uT: U.t }, transparent: true, depthWrite: false, side: THREE.DoubleSide,
    vertexShader: `varying vec3 vWp; void main(){ vec4 w = modelMatrix * vec4(position, 1.0); vWp = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,
    fragmentShader: `uniform float uT; varying vec3 vWp;` + WAVE + NOISE + `
      void main(){ float h = waveH(vWp.xz, uT); if (vWp.y > h) discard;
        float f = clamp(-vWp.y / 1.0, 0.0, 1.0); float s = ${axis === "x" ? "vWp.x" : "vWp.z"};
        vec3 c = mix(vec3(0.05, 0.22, 0.28), vec3(0.008, 0.03, 0.05), pow(f, 0.7));
        float ca = pow(abs(sin(s * 9.0 + uT * 1.3) + sin(s * 13.7 - uT * 1.7 + vWp.y * 6.0)) * 0.5, 3.0) * (1.0 - f) * 0.12;
        float rays = smoothstep(0.55, 1.0, vnoise(vec2(s * 2.2 + vWp.y * 0.9 + uT * 0.05, 0.5))) * (1.0 - f) * 0.08;
        c += vec3(0.4, 0.8, 0.9) * (ca + rays);
        float a = 0.38 + 0.4 * f;
        float edge = smoothstep(0.018, 0.0, h - vWp.y); c = mix(c, vec3(0.55, 0.85, 0.95), edge * 0.8); a = mix(a, 0.9, edge);
        gl_FragColor = vec4(c, a); }`
  }));
  const faceWater = new THREE.Mesh(new THREE.PlaneGeometry(XB - XL, 1.08), WMAT("x")); faceWater.position.set((XB + XL) / 2, BED / 2 + 0.04, ZC + 0.001); faceWater.renderOrder = 2; CUT.add(faceWater);
  const sideWater = new THREE.Mesh(new THREE.PlaneGeometry(ZB - ZC, 1.08), WMAT("z")); sideWater.rotation.y = -Math.PI / 2; sideWater.position.set(XB - 0.001, BED / 2 + 0.04, (ZC + ZB) / 2); sideWater.renderOrder = 2; CUT.add(sideWater);
  // sea floor behind the cut (seen through the water)
  const sandT = CV(512, 512, (g, w) => { g.fillStyle = "#4b3f30"; g.fillRect(0, 0, w, w); for (let i = 0; i < 9000; i++) { g.fillStyle = rnd() < 0.5 ? "rgba(0,0,0,.2)" : "rgba(255,230,190,.1)"; g.fillRect(rnd() * w, rnd() * w, 2, 2); } for (let i = 0; i < 40; i++) { g.strokeStyle = "rgba(255,230,190,.08)"; g.lineWidth = 3; g.beginPath(); const y = rnd() * w; g.moveTo(0, y); for (let x = 0; x <= w; x += 16) g.lineTo(x, y + Math.sin(x * 0.05) * 6); g.stroke(); } }, true);
  sandT.wrapS = sandT.wrapT = THREE.RepeatWrapping; sandT.repeat.set(10, 10);
  const sandM = keep(new THREE.MeshStandardMaterial({ map: sandT, roughness: 1 }));
  [[0, (ZC - 16) / 2, 32, ZC + 16], [(XB + 16) / 2, (ZC + 16) / 2, 16 - XB, 16 - ZC]].forEach(p => { const m = new THREE.Mesh(new THREE.PlaneGeometry(p[2], p[3]), sandM); m.rotation.x = -Math.PI / 2; m.position.set(p[0], BED + 0.002, p[1]); m.receiveShadow = true; CUT.add(m); });
  { const rk = []; for (let i = 0; i < 26; i++) { const x = (rnd() - 0.5) * 4.4, z = -0.2 - rnd() * 2.5; rk.push([x, z, 0.02 + rnd() * 0.05]); }
    const rm = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 0), keep(new THREE.MeshStandardMaterial({ color: 0x3a3833, roughness: 1, flatShading: true })), rk.length);
    rk.forEach((v, i) => { tm.compose(new THREE.Vector3(v[0], BED + v[2] * 0.4, v[1]), new THREE.Quaternion().setFromEuler(new THREE.Euler(rnd() * 3, rnd() * 3, 0)), new THREE.Vector3(v[2] * 1.4, v[2] * 0.7, v[2])); rm.setMatrixAt(i, tm); }); CUT.add(rm); }

  /* ---------- the slice that slides away (sea patch + water + rock) ---------- */
  const PIECE = new THREE.Group(); root.add(PIECE);
  { const pg = new THREE.PlaneGeometry(XB - XL, ZB - ZC, 184, 150); pg.rotateX(-Math.PI / 2); const ps = new THREE.Mesh(pg, seaMat(false)); ps.position.set((XB + XL) / 2, 0, (ZC + ZB) / 2); ps.receiveShadow = true; PIECE.add(ps);
    const wb = new THREE.Mesh(new THREE.BoxGeometry(XB - XL, 0.96, ZB - ZC), keep(new THREE.MeshStandardMaterial({ color: 0x031018, roughness: 0.3 }))); wb.position.set((XB + XL) / 2, -0.53, (ZC + ZB) / 2); PIECE.add(wb);
    const rb = new THREE.Mesh(new THREE.BoxGeometry(XB - XL, BED - BOT, ZB - ZC), keep(new THREE.MeshStandardMaterial({ color: 0x2a231d, roughness: 1 }))); rb.position.set((XB + XL) / 2, (BED + BOT) / 2, (ZC + ZB) / 2); PIECE.add(rb); }


  /* ---------- the parts: rig, tank island, two tankers ---------- */
  const RIGP = buildRig(ctx, {}); root.add(RIGP.group);
  const DY0 = RIGP.DY0, DY1 = RIGP.DY1;
  // riser from the drill floor down to the sea floor (on the cut line) + blowout preventer on the sea floor
  cyl(0.03, 0.03, DY0 - BED, M.pipe, 0, (DY0 + BED) / 2, WZ, root, 20);
  { const B = new THREE.Group(); B.position.set(0, BED, WZ); root.add(B); box(0.18, 0.02, 0.16, M.dark, 0, 0.01, 0, B); cyl(0.05, 0.05, 0.1, M.yellow, 0, 0.07, 0, B); box(0.12, 0.03, 0.12, M.yellow, 0, 0.05, 0, B); cyl(0.035, 0.04, 0.05, M.dark, 0, 0.14, 0, B);
    box(0.03, 0.06, 0.03, M.yellow, 0.07, 0.11, 0.05, B); box(0.03, 0.06, 0.03, M.yellow, -0.07, 0.11, -0.05, B); }
  const ISL = buildIsland(ctx, {}); root.add(ISL.group);
  const TK1 = buildTanker(ctx, { laden: 0.25, wake: false, seed: 3 }); root.add(TK1.group);   // parked at the island jetty
  const TK2 = buildTanker(ctx, { laden: 1, wake: true, seed: 9 }); root.add(TK2.group);       // sailing on the open sea
  function placeParts() {
    ISL.group.position.set(-2.8, 0, -8.6); ISL.group.rotation.y = -0.35; ISL.group.updateMatrixWorld(true);
    const b = ISL.berth; TK1.group.position.copy(b.pos).applyMatrix4(ISL.group.matrixWorld); TK1.group.position.y = 0; TK1.group.rotation.y = ISL.group.rotation.y + b.rotY;
    TK2.group.position.set(1.6, 0, -5.6); TK2.group.rotation.y = 2.95;
  }
  placeParts();
  // far away on the horizon: a few other platforms and ships (tiny lights only)
  { const pts = []; [[0.35, 58, 1.0], [-0.55, 66, 0.8], [0.95, 72, 0.7], [-1.35, 50, 0.6], [1.6, 62, 0.5]].forEach((c, ci) => {
      const ax = Math.sin(c[0] - 0.6), az = -Math.cos(c[0] - 0.6), n = ci < 3 ? 14 : 5;
      for (let i = 0; i < n; i++) { const sx = (rnd() - 0.5) * 1.6 * c[2], sy = rnd() * 0.9 * c[2]; pts.push([ax * c[1] - az * sx, 0.15 + sy, az * c[1] + ax * sx, 0.16 + rnd() * 0.22, 1.0, 0.72, 0.4]); }
      if (ci < 2) pts.push([ax * c[1], 1.6 * c[2], az * c[1], 1.5, 1.0, 0.45, 0.12]); });
    const hz = ctx.halos(pts, root); hz.mat.uniforms.uK.value = 0.9; hz.mat.fog = false; }

  /* ---------- drilling under the sea floor ---------- */
  const strT = CV(64, 256, (g, w, h) => { g.fillStyle = "#9aa2aa"; g.fillRect(0, 0, w, h); g.strokeStyle = "rgba(30,35,40,.7)"; g.lineWidth = 6; for (let y = -h; y < 2 * h; y += 32) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y + 28); g.stroke(); } }, true);
  strT.wrapS = strT.wrapT = THREE.RepeatWrapping;
  const strG = new THREE.CylinderGeometry(0.022, 0.022, 1, 16, 1, true); strG.translate(0, -0.5, 0);
  const DRILL = new THREE.Mesh(strG, phys({ map: strT, metalness: 0.85, roughness: 0.32 })); DRILL.position.set(0, BED, WZ); CUT.add(DRILL);
  const BIT = new THREE.Group(); CUT.add(BIT);
  { const c = new THREE.Mesh(new THREE.CylinderGeometry(0.034, 0.024, 0.05, 16), M.pipe); c.position.y = -0.025; BIT.add(c); for (let i = 0; i < 3; i++) { const a = i * Math.PI * 2 / 3, k = new THREE.Mesh(new THREE.ConeGeometry(0.018, 0.034, 10), phys({ color: 0x8d6b3c, metalness: 0.8, roughness: 0.35 })); k.position.set(Math.cos(a) * 0.014, -0.06, Math.sin(a) * 0.014); k.rotation.set(Math.PI + Math.sin(a) * 0.5, 0, -Math.cos(a) * 0.5); BIT.add(k); } }
  // oil rising up the pipe (amber light that climbs to the rig)
  const OILP = keep(new THREE.ShaderMaterial({ uniforms: { uT: U.t, uF: { value: -9 }, uK: { value: 0 } }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    vertexShader: `varying float vY; void main(){ vY = (modelMatrix * vec4(position, 1.0)).y; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
    fragmentShader: `uniform float uT; uniform float uF; uniform float uK; varying float vY;
      void main(){ if (vY > uF) discard; float s = fract(vY * 5.0 - uT * 1.6); float head = smoothstep(uF - 0.25, uF, vY);
        vec3 c = vec3(1.0, 0.5, 0.1) * (0.55 + 0.6 * smoothstep(0.0, 0.5, s) * smoothstep(1.0, 0.6, s) + 1.4 * head); gl_FragColor = vec4(c * uK, 1.0); }` }));
  const oilPipe = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.036, DY0 - BITY, 16, 1, true), OILP); oilPipe.position.set(0, (DY0 + BITY) / 2, WZ); root.add(oilPipe);
  // the hole: steel casings get narrower as the hole gets deeper (each one cemented in grey)
  const CAS = [[BED, -1.45, 0.075], [-1.45, -1.9, 0.06], [-1.9, BITY - 0.05, 0.046]].map(c => {
    const gc = new THREE.PlaneGeometry(1, 1); gc.translate(0, -0.5, 0);
    const cem = new THREE.Mesh(gc, keep(new THREE.MeshStandardMaterial({ color: 0x8b8a86, roughness: 0.9 }))); cem.position.set(0, c[0], ZC + 0.0015); cem.scale.set(c[2] * 2 + 0.03, 0.0001, 1); CUT.add(cem);
    const st = new THREE.Mesh(gc, keep(new THREE.MeshStandardMaterial({ color: 0x6c737a, metalness: 0.8, roughness: 0.35 }))); st.position.set(0, c[0], ZC + 0.0018); st.scale.set(c[2] * 2 + 0.008, 0.0001, 1); CUT.add(st);
    const ho = new THREE.Mesh(gc, keep(new THREE.MeshBasicMaterial({ color: 0x050403 }))); ho.position.set(0, c[0], ZC + 0.0021); ho.scale.set(c[2] * 2, 0.0001, 1); CUT.add(ho);
    return { y0: c[0], y1: c[1], cem, st, ho };
  });

  /* ---------- flames (shader, always facing us) ---------- */
  const FLV = `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`;
  const FLF = `uniform float uT; uniform float uK; uniform float uS; varying vec2 vUv;` + NOISE + `
    void main(){ vec2 p = vUv; float n = fbm(vec2(p.x * 3.0 + uS, p.y * 2.2 - uT * 2.4)); float n2 = fbm(vec2(p.x * 7.0 - uS, p.y * 5.0 - uT * 4.0));
      float w = mix(0.36, 0.04, pow(p.y, 0.9)) + 0.06; float x = p.x - 0.5 + (n - 0.5) * 0.32 * p.y;
      float d = abs(x) / w; float body = smoothstep(1.0, 0.15, d) * smoothstep(1.02, 0.45, p.y + (n2 - 0.5) * 0.35) * smoothstep(0.0, 0.05, p.y);
      vec3 c = mix(vec3(0.9, 0.16, 0.01), vec3(1.0, 0.62, 0.16), smoothstep(0.15, 0.75, body));
      c = mix(c, vec3(1.0, 0.95, 0.78), smoothstep(0.7, 1.0, body) * smoothstep(0.7, 0.1, p.y));
      gl_FragColor = vec4(c * body * uK, 1.0); }`;
  function flame(par, pos, s, sd) {
    const g = new THREE.Group(); g.position.copy(pos); par.add(g);
    const pg = new THREE.PlaneGeometry(0.32, 0.62); pg.translate(0, 0.29, 0);
    const m = new THREE.Mesh(pg, keep(new THREE.ShaderMaterial({ uniforms: { uT: U.t, uK: { value: 2.6 }, uS: { value: sd } }, vertexShader: FLV, fragmentShader: FLF, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, fog: false })));
    g.add(m);
    const gl = new THREE.Sprite(keep(new THREE.SpriteMaterial({ map: glowT, color: new THREE.Color(1.4, 0.55, 0.15), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }))); gl.scale.setScalar(1.1); gl.position.y = 0.2; g.add(gl);
    const L = new THREE.PointLight(0xff7a2a, 12, 12, 1.6); L.position.y = 0.22; g.add(L);
    g.scale.setScalar(s); return { g, m, gl, L, s };
  }
  const F1 = flame(root, RIGP.flareTip.clone(), 1.45, 0.0);

  /* ---------- particles: bubbles, smoke, sparks, steam, drill dust, oil droplets, fish ---------- */
  const BUB = parts(180, true), BB = [];
  for (let i = 0; i < BUB.n; i++) { const nearW = i < 50; BB.push([nearW ? (rnd() - 0.5) * 0.25 : (rnd() - 0.5) * 2 * XB, nearW ? WZ - 0.05 - rnd() * 0.15 : -0.2 - rnd() * 1.6, rnd(), 0.06 + rnd() * 0.12, rnd() * 6]); }
  CUT.add(BUB.p);
  const SMK = parts(80, false), SM = []; for (let i = 0; i < SMK.n; i++) SM.push([rnd(), rnd() * 6, (rnd() - 0.5)]); root.add(SMK.p);
  const SPK = parts(60, true), SK = []; for (let i = 0; i < SPK.n; i++) SK.push([rnd(), (rnd() - 0.5) * 0.6, (rnd() - 0.5) * 0.6, 0.6 + rnd() * 0.9]); root.add(SPK.p);
  const SV = RIGP.vents || [], STM = parts(Math.max(1, SV.length) * 12, false); root.add(STM.p);
  const DST = parts(40, false); CUT.add(DST.p);
  // oil droplets inside the oil layer: drift softly, then flow to the drill bit when it arrives
  const DRP = parts(150, true), DR = []; for (let i = 0; i < DRP.n; i++) { const x = (rnd() - 0.5) * 2.3, r = Math.abs(x), top = Math.min(by(4, r), GOC), bot = Math.max(by(5, r), OWC); DR.push([x, bot + rnd() * Math.max(0.02, top - bot), rnd() * 6, 0.004 + rnd() * 0.006, top > bot]); } CUT.add(DRP.p);
  // a school of small silver fish circling in the clear water near the jacket
  const FISH = new THREE.InstancedMesh((() => { const g = new THREE.ConeGeometry(0.012, 0.06, 5); g.rotateZ(-Math.PI / 2); return g; })(), phys({ color: 0x9fb0bd, metalness: 0.9, roughness: 0.25 }), 40);
  FISH.frustumCulled = false; CUT.add(FISH); const FS = []; for (let i = 0; i < FISH.count; i++) FS.push([rnd() * 6.28, (rnd() - 0.5) * 0.25, (rnd() - 0.5) * 0.3, 0.8 + rnd() * 0.4]);

  /* ---------- lights ---------- */
  scene.add(new THREE.HemisphereLight(0x26324c, 0x000000, 0.3));
  const moon = new THREE.DirectionalLight(0xa8bcff, 1.0); moon.position.copy(MOOND).multiplyScalar(10); moon.castShadow = true; moon.shadow.mapSize.set(2048, 2048);
  Object.assign(moon.shadow.camera, { left: -3.4, right: 3.4, top: 3.4, bottom: -3.4, near: 1, far: 30 }); moon.shadow.bias = -0.0004; moon.shadow.normalBias = 0.012; root.add(moon); root.add(moon.target);
  const fill = new THREE.DirectionalLight(0xdfe6ff, 0.0); fill.position.set(-3, 1.2, 6); root.add(fill);
  const work1 = new THREE.PointLight(0xffd29a, 1.0, 2.6, 2); work1.position.set(0.05, DY0 + 0.4, WZ - 0.05); root.add(work1);
  const work2 = new THREE.PointLight(0xffc982, 2.0, 3.6, 2); work2.position.set(-0.3, 0.75, 0.3); root.add(work2);
  const oilL = new THREE.PointLight(0xff8a20, 0, 3.2, 2); oilL.position.set(0, -2.05, ZC + 0.7); root.add(oilL);

  /* ---------- post ---------- */
  const comp = new EffectComposer(R); comp.addPass(new RenderPass(scene, cam));
  const bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), 0.6, 0.5, 1.05); comp.addPass(bloom); comp.addPass(new OutputPass());

  /* ---------- the camera flight (one smooth path; s = 0..1) ----------
     keys: s, camera position, look-at point, lens (vertical field of view on a wide screen) */
  const KEYS = [
    [0.00, [-0.18, DY0 + 0.13, WZ + 0.32], [0.1, DY0 + 0.45, WZ - 0.15], 55],   // on the drill floor, inside the rig
    [0.10, [-0.42, DY0 + 0.28, WZ + 0.78], [0.08, DY0 + 0.5, WZ - 0.1], 52],     // backing out of the drill floor
    [0.22, [-1.0, DY0 + 0.5, 2.0], [0.0, 1.35, 0.3], 45],                      // past the front-left crane
    [0.36, [-2.1, 1.25, 3.05], [0.0, 1.05, 0.0], 38],                          // out over the sea, low
    [0.52, [-3.7, 2.3, 4.4], [0.2, 0.85, -0.6], 34],                           // rising: rig + the sailing tanker
    [0.68, [-5.7, 4.7, 6.4], [-0.4, 0.15, -1.9], 33],                           // high, from the side: everything
    [0.80, [-5.4, 3.9, 6.8], [-0.6, -0.3, -0.9], 32],                          // settle
    [1.00, [-5.5, 2.1, 7.0], [0.1, -1.2, 0.6], 32]                             // the sea is open: rock, drill, oil
  ];
  const CP = new THREE.CatmullRomCurve3(KEYS.map(k => new THREE.Vector3(...k[1])), false, "centripetal");
  const CL = new THREE.CatmullRomCurve3(KEYS.map(k => new THREE.Vector3(...k[2])), false, "centripetal");
  const pP = new THREE.Vector3(), pL = new THREE.Vector3();
  function seg(s) { s = C01(s); let i = 0; while (i < KEYS.length - 2 && s > KEYS[i + 1][0]) i++; const f = (s - KEYS[i][0]) / (KEYS[i + 1][0] - KEYS[i][0]); return { i, f: C01(f) }; }
  let BLOOM = 0.6, W = 1, H = 1, WIDE = true, S = 0, last = 0, ASP = 1.33;
  function pose(s, t, raw) {
    const q = seg(s), u = (q.i + q.f) / (KEYS.length - 1);
    CP.getPoint(u, pP); CL.getPoint(u, pL);
    let fov = lerp(KEYS[q.i][3], KEYS[q.i + 1][3], sm(q.f));
    // narrow screens: keep about the same width in view (wider lens + a little further back)
    if (ASP < 1.2) { const hf = 2 * Math.atan(Math.tan(fov * Math.PI / 360) * 1.33) * 0.68; fov = Math.min(64, Math.max(fov, 2 * Math.atan(Math.tan(hf / 2) / ASP) * 180 / Math.PI)); const back = 1 + 0.04 * sm((s - 0.15) / 0.3); pP.sub(pL).multiplyScalar(back).add(pL); }
    // slow drift so it never feels frozen (none for reduced motion)
    if (!RM) { pP.x += Math.sin(t * 0.21) * 0.02 * (0.3 + s); pP.y += Math.sin(t * 0.17 + 1) * 0.012 * (0.3 + s); }
    const enter = raw < 0 ? -raw : 0, leave = raw > 1 ? raw - 1 : 0;
    pP.y += leave * 2.4; pL.y += leave * 2.2; pP.y += enter * 0.4;
    cam.position.copy(pP); cam.lookAt(pL); if (Math.abs(cam.fov - fov) > 0.01) { cam.fov = fov; setOffset(s); }
    cam.updateMatrixWorld();
  }
  let OFFS = -1;
  function setOffset(s) {
    // wide screens: at the end the picture slides right so the text (bottom-left) has room; phones: slides up
    const k = sm((s - 0.55) / 0.2), OX = WIDE ? -W * 0.14 * k : 0, OY = WIDE ? -H * 0.02 * k : H * 0.12 * k;
    cam.setViewOffset(W, H, OX, OY, W, H); cam.updateProjectionMatrix(); OFFS = s;
    UK.value = H * PR / (2 * Math.tan(THREE.MathUtils.degToRad(cam.fov / 2)));
  }
  function size(w, h, wide) {
    W = w; H = h; WIDE = wide; ASP = w / h; R.setSize(w, h, false); comp.setSize(w, h); bloom.resolution.set(w / 2, h / 2); BLOOM = wide ? 0.6 : 0.42;
    cam.aspect = ASP; setOffset(S);
  }
  // smoothness: if frames get slow, draw fewer pixels (never below 1x)
  let acc = 0, nfr = 0;
  function adapt(dt) { acc += dt; nfr++; if (nfr < 45) return; const avg = acc / nfr; acc = 0; nfr = 0;
    if (avg > 1 / 42 && PR > 1) { PR = Math.max(1, PR - 0.25); R.setPixelRatio(PR); comp.setPixelRatio(PR); comp.setSize(W, H); setOffset(S); } }

  /* ---------- every frame ---------- */
  const tA = new THREE.Vector3(), tB = new THREE.Vector3(), tO = new THREE.Object3D();
  function frame(raw, now) {
    const t = RM ? 0 : now / 1000, tt = now / 1000, dt = Math.min(0.06, last ? (now - last) / 1000 : 0.016); last = now; U.t.value = RM ? 0 : tt;
    adapt(dt);
    const tgt = C01(raw); S = RM ? tgt : S + (tgt - S) * Math.min(1, dt * 5);
    const enter = raw < 0 ? -raw : 0, leave = raw > 1 ? raw - 1 : 0;
    root.position.y = 0;
    if (Math.abs(S - OFFS) > 0.002) setOffset(S);
    pose(S, t, raw);
    // the cut-away happens in the last part of the flight
    const Ec = C01((S - 0.8) / 0.2);
    const op = sm((Ec - 0.02) / 0.4); PIECE.position.set(-op * 0.5, -op * op * 16, op * 0.5); PIECE.visible = op < 0.995;
    CUT.visible = op > 0.001; fill.intensity = 1.3 * op;
    const dp = sm((Ec - 0.22) / 0.58), depth = (BED - BITY) * dp + 0.0001, or = sm((Ec - 0.8) / 0.19);
    DRILL.scale.y = depth; DRILL.material.map.repeat.set(1, Math.max(1, depth * 9)); DRILL.rotation.y = RM ? 0 : tt * 7;
    const bitY = BED - depth; CAS.forEach(c => { const L = dp > 0.01 ? C01((c.y0 - bitY + 0.03) / (c.y0 - c.y1)) * (c.y0 - c.y1) : 0, v = L > 0.002; c.ho.scale.y = c.st.scale.y = c.cem.scale.y = Math.max(0.0001, L); c.ho.visible = c.st.visible = c.cem.visible = v; });
    BIT.position.set(0, bitY, WZ); BIT.rotation.y = RM ? 0 : tt * 7; BIT.visible = DRILL.visible = dp > 0.01;
    OILP.uniforms.uF.value = lerp(BITY, DY0 + 0.05, or); OILP.uniforms.uK.value = 1.6; oilPipe.visible = or > 0.001;
    const og = 0.22 + 0.1 * Math.sin(t * 1.3) + or * 1.2; faceRockM.emissiveIntensity = og * op; oilGlow.material.uniforms.uK.value = (0.3 + or * 1.1) * op; oilL.intensity = (0.6 + or * 6) * op;
    // parts live: lights brighten when the oil arrives
    const k = 1 + or * 0.9, pst = { tt, RM, dp: 0.35 + dp * 0.65, or, k, cam };
    RIGP.update && RIGP.update(pst); ISL.update && ISL.update({ tt, RM, k: 1, cam }); TK1.update && TK1.update({ tt, RM, k: 1, cam }); TK2.update && TK2.update({ tt, RM, k: 1, cam });
    work1.intensity = 1.0 * k; work2.intensity = 1.6 * k;
    BLINK.forEach(b => { const on = RM ? 1 : (Math.sin(tt * Math.PI * b.sp + b.ph * 6) > 0.35 ? 1 : 0.08); b.m.visible = on > 0.5; });
    { const f = F1, fl = RM ? 1 : 0.85 + 0.15 * Math.sin(tt * 13) * Math.sin(tt * 7.7), kk = 1 + or * 0.65; f.g.scale.setScalar(f.s * kk); f.m.quaternion.copy(f.g.parent.quaternion).invert().multiply(cam.quaternion); f.L.intensity = 12 * fl * kk; f.gl.material.opacity = 0.75 * fl; }
    // bubbles (seen through the water face)
    for (let i = 0; i < BUB.n; i++) { const b = BB[i], kk = ((RM ? 0.5 : tt * b[3] + b[2]) % 1), y = BED + 0.05 + kk * (Math.abs(BED) - 0.08); BUB.P[i * 3] = b[0] + (RM ? 0 : Math.sin(tt * 2 + b[4]) * 0.01); BUB.P[i * 3 + 1] = y; BUB.P[i * 3 + 2] = b[1]; BUB.S[i] = 0.012 + (i % 7) * 0.003; const a = Math.sin(kk * Math.PI) * 0.7 * op; BUB.C.set([0.6 * a, 0.9 * a, 1 * a, a], i * 4); }
    BUB.up();
    // smoke + sparks from the flare, steam from the vents
    const ft = F1.g.position;
    for (let i = 0; i < SMK.n; i++) { const s = SM[i], kk = ((RM ? s[0] : tt * 0.06 + s[0]) % 1); SMK.P[i * 3] = ft.x + kk * 2.2 + s[2] * kk * 0.7; SMK.P[i * 3 + 1] = ft.y + 0.6 + kk * 1.8; SMK.P[i * 3 + 2] = ft.z - kk * 1.2 + s[2] * 0.4; SMK.S[i] = 0.16 + kk * 0.8; const a = Math.sin(kk * Math.PI) * 0.15; SMK.C.set([0.1, 0.09, 0.09, a], i * 4); }
    SMK.up();
    for (let i = 0; i < SPK.n; i++) { const s = SK[i], kk = ((RM ? s[0] : tt * 0.55 / s[3] + s[0]) % 1); SPK.P[i * 3] = ft.x + s[1] * kk + kk * 0.25; SPK.P[i * 3 + 1] = ft.y + 0.4 + kk * 1.1 - kk * kk * 0.6; SPK.P[i * 3 + 2] = ft.z + s[2] * kk; SPK.S[i] = 0.014; const a = (1 - kk) * 1.5; SPK.C.set([2 * a, 0.9 * a, 0.25 * a, 1], i * 4); }
    SPK.up();
    for (let i = 0; i < STM.n; i++) { const v = SV[i % Math.max(1, SV.length)]; if (!v) break; const kk = ((RM ? 0.5 : tt * 0.12 + i / STM.n) % 1); STM.P[i * 3] = v.x + kk * 0.3; STM.P[i * 3 + 1] = v.y + kk * 0.6; STM.P[i * 3 + 2] = v.z - kk * 0.12; STM.S[i] = 0.06 + kk * 0.22; const a = Math.sin(kk * Math.PI) * 0.06; STM.C.set([0.8, 0.8, 0.82, a], i * 4); }
    STM.up();
    const drilling = dp > 0.02 && dp < 0.995;
    for (let i = 0; i < DST.n; i++) { const kk = ((tt * 0.9 + i / DST.n) % 1), a = i * 2.39; DST.P[i * 3] = Math.cos(a) * (0.03 + kk * 0.12); DST.P[i * 3 + 1] = bitY - 0.04 + kk * 0.08; DST.P[i * 3 + 2] = WZ + 0.02 + Math.abs(Math.sin(a)) * kk * 0.08; DST.S[i] = 0.012; const al = drilling && !RM ? (1 - kk) * 0.7 : 0; DST.C.set([0.75, 0.6, 0.42, al], i * 4); }
    DST.up();
    for (let i = 0; i < DRP.n; i++) { const d = DR[i]; let x = d[0] + (RM ? 0 : Math.sin(tt * 0.3 + d[2]) * 0.03), y = d[1] + (RM ? 0 : Math.sin(tt * 0.5 + d[2] * 2) * 0.006);
      const pull = or * C01(1.2 - Math.abs(d[0]) * 0.6), ph = RM ? 0.5 : (tt * 0.25 + d[2]) % 1; x = lerp(x, x * (1 - ph), pull); y = lerp(y, lerp(y, BITY + 0.02, ph), pull);
      DRP.P[i * 3] = x; DRP.P[i * 3 + 1] = y; DRP.P[i * 3 + 2] = ZC + 0.006; DRP.S[i] = d[3]; const a = d[4] ? (0.35 + 0.4 * Math.sin(tt * 2 + d[2] * 3) ** 2) * op * (0.6 + or) : 0; DRP.C.set([1.4 * a, 0.62 * a, 0.14 * a, a], i * 4); }
    DRP.up();
    for (let i = 0; i < FISH.count; i++) { const f = FS[i], a = (RM ? 0 : tt * 0.22 * f[3]) + f[0], cx = Math.cos(a) * (1.3 + f[1]), cz = -0.5 + Math.sin(a) * (0.55 + f[2]);
      tO.position.set(cx - 0.4, -0.5 + f[1] * 0.6 + Math.sin(a * 3 + f[0]) * 0.02, cz); tO.rotation.set(0, -a - Math.PI / 2 * (f[3] > 0 ? 1 : 1), Math.sin(tt * 9 + i) * 0.15); tO.scale.setScalar(op > 0.01 ? 1 : 0.0001); tO.updateMatrix(); FISH.setMatrixAt(i, tO.matrix); }
    FISH.instanceMatrix.needsUpdate = true;
    bloom.strength = BLOOM * (1 - leave * 0.9) * lerp(0.4, 1, sm(S / 0.35)); R.toneMappingExposure = lerp(0.72, 1, sm(S / 0.3));
    comp.render();
  }
  function dispose() { ctx.KEEP.forEach(k => k.dispose && k.dispose()); scene.traverse(o => { if (o.geometry) o.geometry.dispose(); }); comp.dispose && comp.dispose(); R.dispose(); }
  return { size, frame, dispose, get S() { return S; } };
}
window.OIL3D = { create };
