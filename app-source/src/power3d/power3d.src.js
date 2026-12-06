/* EQ Power scene — real 3D (three.js). Original design: no real brand marks (the only text is "EQ").
   POWER3D.create(canvas) -> { size(w, h, wide), frame(s, now), dispose() }
   Blue hour (just after sunset). s = position of the flight:
     < 0 coming in, 0 = standing inside the turbine hall next to the giant spinning turbine,
     the camera flies out through the hall door and past the cooling towers (steam rising),
     along the high-voltage line over the land, and up high: power pulses run along the wires and
     the dark city lights up block by block (s = 1). > 1 leaving. It moves only with the finger.
   Parts (parts/*.js, shared kit parts/kit.js): hall (turbine hall + turbine), plant (boiler, chimney, coal yard,
   switchyard), cooling (cooling towers + steam), line (transmission towers + wires + pulses), city, land. */
import * as THREE from "three";
import { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer.js";
import { RenderPass } from "three/examples/jsm/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/examples/jsm/postprocessing/UnrealBloomPass.js";
import { OutputPass } from "three/examples/jsm/postprocessing/OutputPass.js";
import { makeKit, NOISE, P } from "./parts/kit.js";
import { buildLand, buildHall, buildPlant, buildCooling, buildLine, buildCity } from "./parts/index.js";

const RM = typeof matchMedia !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches;
const sm = v => { v = Math.max(0, Math.min(1, v)); return v * v * (3 - 2 * v); };
const C01 = v => Math.max(0, Math.min(1, v));
const lerp = (a, b, k) => a + (b - a) * k;
/* where the last light of the sun is (low, behind the cooling towers as seen when leaving the hall) */
const GLOW = new THREE.Vector3(0.8, 0.0, -0.6).normalize();
const FOGC = new THREE.Color().setRGB(0.052, 0.078, 0.15, THREE.LinearSRGBColorSpace);

function create(canvas) {
  const R = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance" });
  const PRMAX = Math.min(2, (typeof window !== "undefined" && window.devicePixelRatio) || 1); let PR = PRMAX;
  R.setPixelRatio(PR); R.outputColorSpace = THREE.SRGBColorSpace; R.toneMapping = THREE.ACESFilmicToneMapping; R.toneMappingExposure = 1.0; R.info.autoReset = false;
  const ctx = makeKit(R);
  const { U, UK, keep, rnd, parts, halos } = ctx;
  const scene = new THREE.Scene(); scene.background = FOGC.clone();
  const cam = new THREE.PerspectiveCamera(50, 1, 0.015, 400);
  scene.fog = new THREE.Fog(FOGC, 18, 230);
  const root = new THREE.Group(); scene.add(root);

  /* ---------- blue hour sky: deep blue above, pale blue at the horizon, the last warm glow low in one direction,
     a pink-violet band opposite, thin clouds catching the glow, the first stars ---------- */
  const SKYV = `varying vec3 vD; void main(){ vD = position; vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.0); gl_Position = p.xyww; }`;
  const SKYF = `varying vec3 vD; uniform vec3 uG; uniform float uK; uniform float uCl;` + NOISE + `
    void main(){ vec3 d = normalize(vD); float h = d.y; vec2 dh = normalize(d.xz + 1e-5); float g = max(0.0, dot(dh, uG.xz));
      vec3 zen = vec3(0.008, 0.02, 0.075), mid = vec3(0.025, 0.065, 0.19), hor = vec3(0.15, 0.21, 0.36);
      vec3 c = mix(hor, mid, smoothstep(0.0, 0.22, h)); c = mix(c, zen, smoothstep(0.2, 0.85, h));
      float hb = exp(-max(h, 0.0) * 9.0);
      c += vec3(0.62, 0.3, 0.12) * pow(g, 3.0) * hb * 0.9 + vec3(0.9, 0.42, 0.14) * pow(g, 14.0) * exp(-max(h, 0.0) * 22.0) * 0.8;
      c += vec3(0.1, 0.05, 0.12) * pow(max(0.0, -dot(dh, uG.xz)), 2.0) * exp(-max(h, 0.0) * 6.0);
      if (h > 0.015 && uCl > 0.0) { vec2 p = d.xz / (h + 0.06) * 1.6; float n = fbm(p * 0.9 + vec2(3.1, 7.7)) * 0.65 + fbm(p * 2.7) * 0.35;
        float cl = smoothstep(0.5, 0.78, n) * smoothstep(0.015, 0.08, h) * smoothstep(0.65, 0.25, h) * uCl;
        vec3 cc = mix(vec3(0.05, 0.07, 0.14), vec3(0.75, 0.38, 0.2), pow(g, 2.0) * exp(-h * 5.0)) + vec3(0.1, 0.06, 0.12) * (1.0 - g) * 0.4;
        c = mix(c, cc, cl * 0.8); }
      if (h < 0.0) c = mix(hor * 0.7, vec3(0.03, 0.045, 0.08), smoothstep(0.0, -0.2, h));
      gl_FragColor = vec4(c * uK, 1.0); }`;
  const skyU = { uG: { value: GLOW }, uK: { value: 1 }, uCl: { value: 1 } };
  const sky = new THREE.Mesh(new THREE.SphereGeometry(300, 64, 32), keep(new THREE.ShaderMaterial({ uniforms: skyU, vertexShader: SKYV, fragmentShader: SKYF, side: THREE.BackSide, depthWrite: false, fog: false })));
  sky.renderOrder = -10; scene.add(sky);
  { // reflections: the same sky, softly blurred
    const es = new THREE.Scene(); es.add(new THREE.Mesh(new THREE.SphereGeometry(10, 48, 24), keep(new THREE.ShaderMaterial({ uniforms: { uG: { value: GLOW }, uK: { value: 1.4 }, uCl: { value: 0.5 } }, vertexShader: `varying vec3 vD; void main(){ vD = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`, fragmentShader: SKYF, side: THREE.BackSide }))));
    const fl = new THREE.Mesh(new THREE.CircleGeometry(9, 32), new THREE.MeshBasicMaterial({ color: new THREE.Color(0.02, 0.025, 0.035) })); fl.rotation.x = -Math.PI / 2; fl.position.y = -0.4; es.add(fl);
    const pm = new THREE.PMREMGenerator(R); const env = pm.fromScene(es, 0.03).texture; scene.environment = env; ctx.KEEP.push(env); pm.dispose();
  }
  const STARS = (() => { const n = 420, pts = []; for (let i = 0; i < n; i++) { const a = rnd() * Math.PI * 2, h = 0.35 + Math.pow(rnd(), 0.6) * 1.2, r = 280; const b = 0.25 + rnd() * 0.6;
      pts.push([Math.cos(a) * Math.cos(h) * r, Math.sin(h) * r, Math.sin(a) * Math.cos(h) * r, 0.5 + rnd() * rnd() * 1.6, b * 0.9, b, b * 1.15]); }
    const s = halos(pts, scene); s.mat.uniforms.uK.value = 0.55; s.mesh.renderOrder = -9; return s; })();

  /* ---------- lights: blue sky from above, a little warm glow from the sunset side ---------- */
  const hemi = new THREE.HemisphereLight(0x5d7bb8, 0x0d0f14, 1.0); scene.add(hemi);
  const dusk = new THREE.DirectionalLight(0xffa36a, 0.35); dusk.position.copy(GLOW).multiplyScalar(30).setY(4); scene.add(dusk);
  const skyD = new THREE.DirectionalLight(0x8aa6e8, 0.35); skyD.position.set(-10, 30, 12); scene.add(skyD);

  /* ---------- the parts ---------- */
  const LAND = buildLand(ctx, {}); root.add(LAND.group);
  const HALL = buildHall(ctx, {}); root.add(HALL.group);
  const PLANT = buildPlant(ctx, {}); root.add(PLANT.group);
  const COOL = buildCooling(ctx, {}); root.add(COOL.group);
  const LINE = buildLine(ctx, {}); root.add(LINE.group);
  const CITY = buildCity(ctx, {}); root.add(CITY.group);
  const PARTS = [LAND, HALL, PLANT, COOL, LINE, CITY];
  // puffs (steam) need the scene fog numbers
  scene.traverse(o => { if (o.material && o.material.uniforms && o.material.uniforms.fogColor) { o.material.uniforms.fogColor.value.copy(FOGC); o.material.uniforms.fogNear.value = scene.fog.near; o.material.uniforms.fogFar.value = scene.fog.far; } });

  /* ---------- post: bloom ---------- */
  // MSAA render target (smooth edges: thin lattice, wires, railings do not shimmer when the camera moves)
  const comp = new EffectComposer(R, new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: R.capabilities.isWebGL2 ? 4 : 0 })); comp.addPass(new RenderPass(scene, cam));
  const bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), 0.6, 0.55, 1.0); comp.addPass(bloom); comp.addPass(new OutputPass());

  /* ---------- camera flight: [s, position, look-at, lens (vertical fov on a wide screen)] ---------- */
  const D = P.HALL.deck;
  const KEYS = [
    [0.00, [-2.32, D + 0.085, 0.5], [0.9, D + 0.2, -0.12], 56],     // inside the hall, beside the turbine
    [0.08, [-1.55, D + 0.2, 0.5], [1.6, D + 0.3, -0.02], 54],
    [0.17, [0.4, D + 0.33, 0.34], [3.6, D + 0.42, 0.05], 52],      // along the generator toward the open door
    [0.25, [2.95, D + 0.42, 0.1], [7.2, 1.4, -1.0], 52],           // out through the door
    [0.35, [5.0, 0.62, 1.55], [9.4, 3.0, -2.0], 54],               // below the cooling towers, steam rising
    [0.40, [5.7, 1.0, 2.9], [8.8, 1.25, 8.6], 52],               // turning toward the line
    [0.45, [6.6, 1.5, 4.8], [6.2, 1.5, 12.0], 48],                 // turning to the high-voltage line
    [0.56, [4.4, 1.9, 8.9], [6.6, 1.4, 17.5], 44],
    [0.70, [4.5, 2.05, 12.9], [7.2, 1.35, 23.0], 42],              // beside a tower, the line runs to the city
    [0.84, [-1.5, 6.2, 17.0], [7.6, 0.7, 30.0], 42],               // rising
    [1.00, [-4.0, 10.5, 21.0], [10.2, 0.0, 38.0], 40]               // high from the side: the city lights up
  ];
  const CP = new THREE.CatmullRomCurve3(KEYS.map(k => new THREE.Vector3(...k[1])), false, "centripetal");
  const CL = new THREE.CatmullRomCurve3(KEYS.map(k => new THREE.Vector3(...k[2])), false, "centripetal");
  const pP = new THREE.Vector3(), pL = new THREE.Vector3();
  function seg(s) { s = C01(s); let i = 0; while (i < KEYS.length - 2 && s > KEYS[i + 1][0]) i++; const f = (s - KEYS[i][0]) / (KEYS[i + 1][0] - KEYS[i][0]); return { i, f: C01(f) }; }
  const GLIDE = 1.9;   // spring speed: 1.9 = about 3 s per stop (bigger = faster)
  let SV = 0, BLOOM = 0.62, W = 1, H = 1, WIDE = true, S = 0, last = 0, ASP = 1.33, FREE = null;
  function pose(s, t, raw) {
    if (FREE) { cam.position.set(...FREE[0]); cam.lookAt(...FREE[1]); if (cam.fov !== FREE[2]) { cam.fov = FREE[2]; setOffset(s); } cam.updateMatrixWorld(); return; }
    const q = seg(s), u = (q.i + q.f) / (KEYS.length - 1);
    CP.getPoint(u, pP); CL.getPoint(u, pL);
    let fov = lerp(KEYS[q.i][3], KEYS[q.i + 1][3], sm(q.f));
    if (ASP < 1.2) { const hf = 2 * Math.atan(Math.tan(fov * Math.PI / 360) * 1.33) * 0.7; fov = Math.min(66, Math.max(fov, 2 * Math.atan(Math.tan(hf / 2) / ASP) * 180 / Math.PI)); const e = sm((s - 0.84) / 0.16), back = 1 + 0.06 * sm((s - 0.3) / 0.3) - 0.16 * e; pP.sub(pL).multiplyScalar(back).add(pL); pL.x += 2.8 * e; pL.z += 0.8 * e; pP.x += 1.2 * e; }
    if (!RM) { const a = 0.3 + s * 1.2; pP.x += Math.sin(t * 0.21) * 0.012 * a; pP.y += Math.sin(t * 0.17 + 1) * 0.008 * a; }
    const enter = raw < 0 ? -raw : 0, leave = raw > 1 ? raw - 1 : 0;
    pP.y += leave * 5; pL.y += leave * 4.5; pP.y += enter * 0.12; pL.y += enter * 0.12;
    cam.position.copy(pP); cam.lookAt(pL); if (Math.abs(cam.fov - fov) > 0.01) { cam.fov = fov; setOffset(s); }
    cam.updateMatrixWorld();
  }
  let OFFS = -1;
  function setOffset(s) {
    // wide screens: at the end the picture slides right so the chain name (bottom-left) has room; phones: slides up
    const k = sm((s - 0.8) / 0.18), OX = WIDE ? -W * 0.1 * k : 0, OY = WIDE ? 0 : H * 0.05 * k;
    cam.setViewOffset(W, H, OX, OY, W, H); cam.updateProjectionMatrix(); OFFS = s;
    UK.value = H * PR / (2 * Math.tan(THREE.MathUtils.degToRad(cam.fov / 2)));
  }
  function size(w, h, wide) {
    W = w; H = h; WIDE = wide; ASP = w / h; R.setSize(w, h, false); comp.setSize(w, h); bloom.resolution.set(w / 2, h / 2); BLOOM = wide ? 0.62 : 0.5;
    cam.aspect = ASP; setOffset(S);
  }
  let acc = 0, nfr = 0;
  function adapt(dt) { acc += dt; nfr++; if (nfr < 45) return; const avg = acc / nfr; acc = 0; nfr = 0;
    if (avg > 1 / 42 && PR > 1) { PR = Math.max(1, PR - 0.25); R.setPixelRatio(PR); comp.setPixelRatio(PR); comp.setSize(W, H); setOffset(S); } }

  /* ---------- every frame ---------- */
  function frame(raw, now) {
    const gap = last ? (now - last) / 1000 : 1, t = RM ? 0 : now / 1000, tt = now / 1000, dt = Math.min(0.06, last ? gap : 0.016); last = now; U.t.value = RM ? 0 : tt;
    adapt(dt); R.info.reset();
    // SLOW GLIDE (Amey, 6 Dec 2026: "make it slow so I can feel everything"): the page snaps fast, but the camera follows it with a
    // soft spring (no bounce) and takes about 3 seconds from one stop to the next. Coming back after a while = start where the page is.
    const tgt = C01(raw);
    if (RM || FREE || gap > 0.3) { S = tgt; SV = 0; }
    else { const w = GLIDE; SV += (w * w * (tgt - S) - 2 * w * SV) * dt; S += SV * dt; if (Math.abs(tgt - S) < 1e-4 && Math.abs(SV) < 1e-4) { S = tgt; SV = 0; } }
    const leave = raw > 1 ? raw - 1 : 0;
    if (Math.abs(S - OFFS) > 0.002) setOffset(S);
    pose(S, t, raw);
    // the story: the power front runs along the line (s 0.6 -> 0.78), then the city lights up block by block (0.74 -> 0.98)
    const front = sm((S - 0.58) / 0.2), lit = C01((S - 0.74) / 0.24);
    const st = { tt, t, RM, S, front, lit, cam, inside: C01(1 - (S - 0.2) / 0.06) };
    PARTS.forEach(p => p.update && p.update(st));
    hemi.intensity = lerp(1.0, 0.5, st.inside); skyD.intensity = lerp(0.35, 0.12, st.inside);
    bloom.strength = BLOOM * (1 - leave * 0.9) * lerp(0.75, 1, sm((S - 0.2) / 0.2));
    R.toneMappingExposure = lerp(0.95, 1.05, sm((S - 0.25) / 0.2));
    comp.render();
  }
  function dispose() { ctx.KEEP.forEach(k => k.dispose && k.dispose()); scene.traverse(o => { if (o.geometry) o.geometry.dispose(); }); comp.dispose && comp.dispose(); R.dispose(); }
  const api = { size, frame, dispose, get S() { return S; } };
  // test hooks (not used by the app): a free camera and draw counts
  api.__free = f => { FREE = f; OFFS = -1; }; api.__parts = PARTS; api.__scene = scene; api.__info = () => ({ calls: R.info.render.calls, tris: R.info.render.triangles });
  return api;
}
window.POWER3D = { create };
