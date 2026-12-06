/* Test stage for ONE part: night sky, waving sea, moon, bloom — close to the real scene.
   harness(build, views)  build(ctx) -> { group, update?(st) } ; views = [{ pos:[x,y,z], look:[x,y,z], fov? }, ...]
   In the page: window.__view(i) jumps to view i; window.__info() -> { calls, tris, ms }. */
import * as THREE from "three";
import { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer.js";
import { RenderPass } from "three/examples/jsm/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/examples/jsm/postprocessing/UnrealBloomPass.js";
import { OutputPass } from "three/examples/jsm/postprocessing/OutputPass.js";
import { makeKit, WAVE } from "./kit.js";

export function harness(build, views, opts) {
  opts = opts || {};
  const cv = document.createElement("canvas"); cv.style.cssText = "position:fixed;inset:0;width:100%;height:100%;display:block;background:#000"; document.body.style.margin = "0"; document.body.appendChild(cv);
  const R = new THREE.WebGLRenderer({ canvas: cv, antialias: true }); R.setPixelRatio(1); R.outputColorSpace = THREE.SRGBColorSpace;
  R.toneMapping = THREE.ACESFilmicToneMapping; R.shadowMap.enabled = true; R.info.autoReset = false; R.shadowMap.type = THREE.PCFSoftShadowMap;
  const ctx = makeKit(R), scene = new THREE.Scene(); scene.background = new THREE.Color(0x020306);
  const fog = new THREE.Fog(0x000000, 14, 60); fog.color.setRGB(0.03, 0.028, 0.04, THREE.LinearSRGBColorSpace); scene.fog = fog;
  const cam = new THREE.PerspectiveCamera(views[0].fov || 32, 1, 0.02, 200);
  // sky
  const sky = new THREE.Mesh(new THREE.SphereGeometry(150, 32, 16), new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, fog: false,
    vertexShader: `varying vec3 vD; void main(){ vD = position; vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.0); gl_Position = p.xyww; }`,
    fragmentShader: `varying vec3 vD; void main(){ vec3 d = normalize(vD); float h = d.y; vec3 top = vec3(0.004,0.007,0.018), hor = vec3(0.035,0.035,0.05); vec3 c = mix(hor, top, smoothstep(0.0, 0.45, h)); if (h < 0.0) c = hor * 0.3; gl_FragColor = vec4(c, 1.0); }` }));
  sky.renderOrder = -10; scene.add(sky);
  // env for reflections
  { const es = new THREE.Scene(); es.add(new THREE.Mesh(new THREE.SphereGeometry(10, 16, 8), new THREE.MeshBasicMaterial({ color: new THREE.Color(0.05, 0.055, 0.08), side: THREE.BackSide })));
    const m = new THREE.Mesh(new THREE.SphereGeometry(0.9, 16, 8), new THREE.MeshBasicMaterial({ color: new THREE.Color(0.5, 0.55, 0.65) })); m.position.set(3, 6, -8); es.add(m);
    const top = new THREE.Mesh(new THREE.PlaneGeometry(8, 8), new THREE.MeshBasicMaterial({ color: new THREE.Color(0.2, 0.22, 0.28), side: THREE.DoubleSide })); top.position.set(0, 9, 0); top.rotation.x = Math.PI / 2; es.add(top);
    const pm = new THREE.PMREMGenerator(R); scene.environment = pm.fromScene(es, 0.04).texture; pm.dispose(); }
  // sea
  const seaM = new THREE.MeshPhysicalMaterial({ color: 0x02060a, roughness: 0.1, envMapIntensity: 0.5, ior: 1.33 });
  seaM.onBeforeCompile = sh => { sh.uniforms.uT = ctx.U.t;
    sh.vertexShader = "uniform float uT; varying vec3 vWp;\n" + WAVE + "\n" + sh.vertexShader.replace("#include <begin_vertex>", "vec3 transformed = vec3(position); vec4 wp0 = modelMatrix * vec4(position, 1.0); transformed.y += waveH(wp0.xz, uT); vWp = (modelMatrix * vec4(transformed, 1.0)).xyz;");
    sh.fragmentShader = "uniform float uT; varying vec3 vWp;\n" + WAVE + "\n" + sh.fragmentShader.replace("#include <dithering_fragment>", "gl_FragColor.rgb = min(gl_FragColor.rgb, vec3(0.95));\n#include <dithering_fragment>")
      .replace("#include <normal_fragment_begin>", "#include <normal_fragment_begin>\n { vec2 dd = waveD(vWp.xz, uT); vec3 nW = normalize(vec3(-dd.x, 1.0, -dd.y)); normal = normalize((viewMatrix * vec4(nW, 0.0)).xyz); }"); };
  const sg = new THREE.PlaneGeometry(120, 120, 300, 300); sg.rotateX(-Math.PI / 2); const sea = new THREE.Mesh(sg, seaM); sea.receiveShadow = true; scene.add(sea);
  // lights (moon + soft sky)
  scene.add(new THREE.HemisphereLight(0x2a3550, 0x000000, 0.35));
  const moon = new THREE.DirectionalLight(0xa8bcff, 1.1); moon.position.set(2.6, 5, -7); moon.castShadow = true; moon.shadow.mapSize.set(2048, 2048);
  Object.assign(moon.shadow.camera, { left: -4, right: 4, top: 4, bottom: -4, near: 0.5, far: 25 }); moon.shadow.bias = -0.0004; moon.shadow.normalBias = 0.01; scene.add(moon);
  // the part
  const part = build(ctx); if (part.group) scene.add(part.group);
  // post
  const comp = new EffectComposer(R); comp.addPass(new RenderPass(scene, cam)); const bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), 0.6, 0.5, 1.05); comp.addPass(bloom); comp.addPass(new OutputPass());
  let vi = 0, ms = 0;
  function setView(i) { vi = i; const v = views[i]; cam.fov = v.fov || 32; cam.position.set(...v.pos); cam.lookAt(...v.look); cam.updateProjectionMatrix(); }
  function size() { const w = innerWidth, h = innerHeight; R.setSize(w, h, false); comp.setSize(w, h); cam.aspect = w / h; cam.updateProjectionMatrix(); ctx.UK.value = h / (2 * Math.tan(cam.fov * Math.PI / 360)); }
  addEventListener("resize", size); size(); setView(0);
  window.__view = i => setView(i); window.__info = () => ({ calls: R.info.render.calls, tris: R.info.render.triangles, ms, views: views.length });
  window.__st = Object.assign({ dp: 0.5, or: 0, k: 1 }, opts.st || {});
  function loop(now) {
    const t0 = performance.now(); const tt = now / 1000; ctx.U.t.value = tt;
    ctx.BLINK.forEach(b => { const on = Math.sin(tt * Math.PI * b.sp + b.ph * 6) > 0.35; b.m.visible = on; });
    if (part.update) part.update(Object.assign({ tt, RM: false, cam }, window.__st));
    R.info.reset(); comp.render(); ms = performance.now() - t0; requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop); window.__ready = true;
}
