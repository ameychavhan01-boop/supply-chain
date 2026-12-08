// Futuristic 2 — "All chains" dot film (Amey, 8 Dec 2026). One swipe = the next chain: the picture bursts into dots
// that rush back as the next chain; the dots melt into the resting dot picture; the name breaks into the same dots.
// Scenes are built only when needed (the one you see + its neighbours) and far ones are freed, so it stays smooth.
import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { G, rng, DOT_FS } from './kit.js';

const DUR = 1.85, INTRO = 2.4, BACK = 1.3; // seconds: one change, first opening, coming back from a chain
const KEEP = 5; // scenes kept ready at once
const clamp01 = x => x < 0 ? 0 : x > 1 ? 1 : x;
const sstep = (a, b, x) => { const t = clamp01((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const dLeave = (sx, r) => 0.10 * clamp01(sx) + 0.07 * r, dArrive = dLeave;
const uLeave = (f, d) => clamp01((f - d) / 0.40), uArrive = (f, d) => clamp01((f - 0.36 - d) / 0.34), uMelt = (f, d) => clamp01((f - 0.5 - d) / 0.38);
const z2 = n => (n < 10 ? '0' : '') + n;
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
// "Power & Electrical Equipment" -> ["Power &", "Electrical", "Equipment"]
function lines(name, max = 14) { const out = []; let cur = ''; name.split(' ').forEach(w => { const t = cur ? cur + ' ' + w : w; if (cur && t.length > max) { out.push(cur); cur = w; } else cur = t; }); if (cur) out.push(cur); return out; }

export function mount(root, opt) {
  const SCENES = opt.scenes; // [{ build, items }] index 0 = the Earth, then one per chain
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const box = document.createElement('div'); box.className = 'f2'; root.appendChild(box);
  box.innerHTML = '<canvas class="f2Gl" aria-hidden="true"></canvas><div class="f2Tx"></div><nav class="f2Rail" aria-label="Chains"></nav>' +
    '<button class="f2Idx" type="button">' + (opt.indexLabel || 'All') + '</button><div class="f2Msg" hidden></div>';
  const cv = box.querySelector('.f2Gl'), msg = box.querySelector('.f2Msg');
  let dead = false, renderer;
  function fail(t) { msg.hidden = false; msg.innerHTML = esc(t) + (opt.onReload ? '<button type="button">Reload</button>' : ''); const b = msg.querySelector('button'); if (b) b.onclick = () => { api.destroy(); opt.onReload(); }; }
  try { renderer = new THREE.WebGLRenderer({ canvas: cv, antialias: false, alpha: false, powerPreference: 'high-performance' }); if (!renderer.capabilities.isWebGL2) throw 0; }
  catch (e) { fail(opt.noGL || 'This look needs WebGL 2.'); return { destroy() { dead = true; box.remove(); }, go() { }, cur: () => 0, ok: false }; }
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.0; renderer.setClearColor(0x000000, 1);
  cv.addEventListener('webglcontextlost', e => { e.preventDefault(); fail(opt.lost || 'The film stopped.'); }, false);

  let W = Math.max(1, box.clientWidth), H = Math.max(1, box.clientHeight);
  const BIG = W * H > 600000, NP = BIG ? 46000 : 26000, NT = BIG ? 9000 : 5000;
  let PRMAX = Math.min(window.devicePixelRatio || 1, BIG ? 1.6 : 2), PR = PRMAX;
  G.dotBase.value = BIG ? 2.1 : 1.9;

  /* ---------- sky: stars, Milky Way, horizon glow (its own look per chain) + the hologram scan line ---------- */
  const SKY_FS = `precision highp float; uniform vec2 uRes; uniform float uTime, uMix, uPR, uOff, uScan;
uniform vec4 a0, a1, a2, a3, a4, b0, b1, b2, b3, b4;
float h21(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float nz(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h21(i), h21(i + vec2(1, 0)), f.x), mix(h21(i + vec2(0, 1)), h21(i + vec2(1, 1)), f.x), f.y); }
float fbm(vec2 p){ float s = 0.0, a = 0.5; for (int i = 0; i < 5; i++) { s += a * nz(p); p = p * 2.03 + 1.7; a *= 0.5; } return s; }
vec3 stars(vec2 px, float cell, float dens, float br){ vec2 g = floor(px / cell), f = fract(px / cell); float h = h21(g); if (h > dens) return vec3(0.0);
  vec2 o = vec2(h21(g + 3.1), h21(g + 7.7)) * 0.8 + 0.1; float d = length(f - o) * cell / uPR; float b = pow(h21(g + 1.7), 5.0) * 2.2 + 0.12;
  float tw = 0.65 + 0.35 * sin(uTime * (0.6 + h * 4.0) + h * 40.0); float t = h21(g + 9.3);
  vec3 c = t < 0.15 ? vec3(1.0, 0.75, 0.4) : t < 0.45 ? vec3(0.6, 0.78, 1.0) : vec3(0.95, 0.95, 1.0);
  return c * b * tw * br * exp(-d * d * 1.6); }
vec3 sky(vec4 p0, vec4 p1, vec4 p2, vec4 p3, vec4 p4, vec2 uv, vec2 px){
  vec2 q = (px - 0.5 * uRes) / uRes.y + vec2(uOff, 0.0);
  vec3 c = p4.rgb * smoothstep(0.1, 1.0, uv.y);
  c += p3.rgb * p3.a * exp(-abs(uv.y - p2.a) * 6.0);
  float an = p0.z; vec2 dir = vec2(cos(an), sin(an)), nr = vec2(-dir.y, dir.x);
  float dist = dot(q - vec2(p0.w, p4.a), nr), along = dot(q, dir), bw = p1.a;
  float band = exp(-dist * dist / (bw * bw));
  float n = fbm(vec2(along * 2.6, dist * 5.0) + 3.7), dust = smoothstep(0.42, 0.78, fbm(vec2(along * 4.5, dist * 11.0) + 9.1));
  vec3 bc = mix(p1.rgb, p2.rgb, smoothstep(0.35, 0.8, n));
  c += bc * band * (0.2 + 1.0 * n * n) * (1.0 - 0.8 * dust) * p0.y;
  vec3 s = stars(px, 9.0 * uPR, 0.10, 1.0) + stars(px + 37.0, 23.0 * uPR, 0.22, 1.6) + stars(px + 11.0, 5.0 * uPR, 0.06 + 0.5 * band * p0.y, 0.5);
  return c + s * p0.x;
}
void main(){ vec2 uv = gl_FragCoord.xy / uRes, px = gl_FragCoord.xy;
  vec3 c = mix(sky(a0, a1, a2, a3, a4, uv, px), sky(b0, b1, b2, b3, b4, uv, px), uMix);
  vec2 v = uv - 0.5; c *= 1.0 - 0.55 * dot(v, v);
  float on = smoothstep(-1.25, -1.0, uScan) * (1.0 - smoothstep(1.0, 1.25, uScan)), dx = (px.x - (uScan * 0.5 + 0.5) * uRes.x) / uPR, vy = exp(-pow((uv.y - 0.5) / 0.27, 2.0));
  c += vec3(0.62, 0.8, 1.0) * (exp(-dx * dx / 0.8) * 0.2 + exp(-abs(dx) / 40.0) * 0.04 + (dx < 0.0 ? exp(dx / 220.0) * 0.018 : 0.0)) * vy * on;
  gl_FragColor = vec4(c, 1.0); }`;
  const skyU = { uRes: { value: new THREE.Vector2() }, uTime: G.time, uMix: { value: 0 }, uPR: { value: 1 }, uOff: { value: 0 }, uScan: G.scan };
  ['a', 'b'].forEach(s => { for (let i = 0; i < 5; i++) skyU[s + i] = { value: new THREE.Vector4() }; });
  const skyScene = new THREE.Scene(), skyCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const skyGeo = new THREE.BufferGeometry(); skyGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), 3));
  const skyMesh = new THREE.Mesh(skyGeo, new THREE.ShaderMaterial({ uniforms: skyU, vertexShader: 'void main(){ gl_Position = vec4(position.xy, 0.0, 1.0); }', fragmentShader: SKY_FS, depthWrite: false, depthTest: false }));
  skyMesh.frustumCulled = false; skyScene.add(skyMesh);
  function setSky(side, s) {
    const k = s.sky, c = h => new THREE.Color(h);
    const b1 = c(k.band1), b2 = c(k.band2), hz = c(k.hz), top = c(k.top);
    skyU[side + 0].value.set(k.star, k.band, k.ang, k.bx); skyU[side + 1].value.set(b1.r, b1.g, b1.b, k.bw);
    skyU[side + 2].value.set(b2.r, b2.g, b2.b, k.hzY); skyU[side + 3].value.set(hz.r, hz.g, hz.b, k.hzK); skyU[side + 4].value.set(top.r, top.g, top.b, k.by || 0.15);
  }

  /* ---------- the scenes: built only when needed ---------- */
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(32, W / H, 0.1, 400);
  const SC = new Array(SCENES.length).fill(null); let used = 0; const lastUse = new Array(SCENES.length).fill(0);
  const warmRT = new THREE.WebGLRenderTarget(4, 4), warmScene = new THREE.Scene();
  function ensure(i) {
    if (SC[i]) { lastUse[i] = ++used; return SC[i]; }
    const s = SCENES[i].build(); s.i = i;
    s.makeSamples(NP, 100 + i); s.dotify(NP, 1.5);
    // send it to the graphics chip now (an invisible render), so it never stutters when it first appears
    s.fade.value = 0; warmScene.add(s.group); s.update(G.time.value, 0, 0); pose(s, 0, camera);
    const prev = renderer.getRenderTarget(); renderer.setRenderTarget(warmRT); renderer.render(warmScene, camera); renderer.setRenderTarget(prev);
    scene.add(s.group); s.group.visible = false;
    SC[i] = s; lastUse[i] = ++used; trim();
    return s;
  }
  function trim() { // free the scenes we have not used for longest (never the ones on screen)
    const built = SC.map((s, i) => s ? i : -1).filter(i => i >= 0);
    if (built.length <= KEEP) return;
    const busy = new Set([cur, tr ? tr.a : -1, tr ? tr.b : -1, cur + 1, cur - 1]);
    built.filter(i => !busy.has(i)).sort((a, b) => lastUse[a] - lastUse[b]).slice(0, built.length - KEEP).forEach(i => { SC[i].dispose(); SC[i] = null; });
  }

  /* ---------- the swipe dots ---------- */
  const PART_VS = `attribute vec3 aA, aB, aCA, aCB; attribute vec4 aR; varying vec3 vC; varying float vA;
uniform mat4 uVA, uVB; uniform float uF, uPR, uTime, uAlpha, uBase, uSkipA, uRM; uniform vec2 uFog; uniform vec3 uFogC;
void main(){
  vec4 a = uVA * vec4(aA, 1.0), b = uVB * vec4(aB, 1.0);
  vec4 pa = projectionMatrix * a, pb = projectionMatrix * b;
  float sxa = clamp(pa.x / pa.w * 0.5 + 0.5, 0.0, 1.0), sxb = clamp(pb.x / pb.w * 0.5 + 0.5, 0.0, 1.0);
  float u1 = max(uSkipA, clamp((uF - (0.10 * sxa + 0.07 * aR.x)) / 0.40, 0.0, 1.0));
  float u2 = clamp((uF - 0.36 - (0.10 * sxb + 0.07 * aR.y)) / 0.34, 0.0, 1.0);
  float e1 = 1.0 - pow(1.0 - u1, 3.0), e2 = 1.0 - pow(1.0 - u2, 4.0);
  vec3 base = mix(a.xyz, b.xyz, e2);
  float sp = e1 * (1.0 - e2) * (1.0 - uRM);
  float k = mix(0.2, 0.93, aR.z);
  float ang = sp * (aR.w - 0.5) * 1.4;
  vec3 p = base;
  p.xy = mat2(cos(ang), sin(ang), -sin(ang), cos(ang)) * p.xy * (1.0 + sp * 0.35);
  p.z = mix(base.z, -0.8 - aR.w * 1.6, sp * k);
  p.xy += sp * vec2(sin(aR.w * 53.0 + uTime * 1.3), cos(aR.z * 41.0 + uTime * 1.1)) * 0.05 * -base.z;
  gl_Position = projectionMatrix * vec4(p, 1.0);
  float dz = max(0.01, -base.z), fg = smoothstep(uFog.x, uFog.y, dz);
  float s0 = uBase * uPR * clamp(uFog.x * 0.8 / dz, 0.9, 1.2), s = s0 * clamp(base.z / min(-0.05, p.z), 1.0, 40.0);
  gl_PointSize = min(s, 54.0 * uPR);
  vC = mix(aCA, aCB, e2) * (1.0 + sp * 0.5); vC = mix(vC, uFogC * dot(vC, vec3(0.333)) * 1.4, fg * 0.4 * (1.0 - sp));
  vA = uAlpha * pow(s0 / max(s0, gl_PointSize), 1.25) * (1.0 - 0.3 * fg * (1.0 - sp));
}`;
  const pg = new THREE.BufferGeometry(), PA = new Float32Array(NP * 3), PB = new Float32Array(NP * 3), CA = new Float32Array(NP * 3), CB = new Float32Array(NP * 3), PRr = new Float32Array(NP * 4);
  { const r = rng(77); for (let i = 0; i < NP * 4; i++) PRr[i] = r(); }
  pg.setAttribute('position', new THREE.BufferAttribute(new Float32Array(NP * 3), 3));
  [['aA', PA, 3], ['aB', PB, 3], ['aCA', CA, 3], ['aCB', CB, 3], ['aR', PRr, 4]].forEach(q => pg.setAttribute(q[0], new THREE.BufferAttribute(q[1], q[2])));
  const pU = { uVA: { value: new THREE.Matrix4() }, uVB: { value: new THREE.Matrix4() }, uF: { value: 0 }, uPR: G.pr, uTime: G.time, uAlpha: { value: 0 }, uBase: G.dotBase, uSkipA: { value: 0 }, uRM: { value: RM ? 1 : 0 }, uFog: G.fog, uFogC: G.fogC };
  const parts = new THREE.Points(pg, new THREE.ShaderMaterial({ uniforms: pU, vertexShader: PART_VS, fragmentShader: DOT_FS, transparent: true, depthTest: false, depthWrite: false, blending: THREE.AdditiveBlending }));
  parts.frustumCulled = false; parts.visible = false; parts.renderOrder = 9;
  const ov = new THREE.Scene(); ov.add(parts);

  /* ---------- the name, as dots (screen space) ---------- */
  const TXT_VS = `attribute vec2 aA, aB, aD; attribute vec3 aCA, aCB; attribute vec4 aR;
uniform vec2 uRes, uCen; uniform float uF, uPR, uTime, uBase, uRM; varying vec3 vC; varying float vA;
void main(){
  float u1 = clamp((uF - aD.x) / 0.40, 0.0, 1.0), u2 = clamp((uF - 0.36 - aD.y) / 0.34, 0.0, 1.0), w = clamp((uF - 0.5 - aD.y) / 0.38, 0.0, 1.0);
  float m1 = clamp((u1 - 0.12) / 0.88, 0.0, 1.0), m2 = clamp(u2 / 0.85, 0.0, 1.0);
  float e1 = 1.0 - pow(1.0 - m1, 3.0), e2 = 1.0 - pow(1.0 - m2, 4.0);
  vec2 base = mix(aA, aB, e2);
  float sp = e1 * (1.0 - e2) * (1.0 - uRM), k = mix(0.25, 1.0, aR.z);
  float ang = sp * (aR.w - 0.5) * 1.2; vec2 d = base - uCen;
  vec2 p = uCen + mat2(cos(ang), sin(ang), -sin(ang), cos(ang)) * d * (1.0 + sp * k * 2.4) + sp * vec2(sin(aR.w * 53.0 + uTime * 1.3), cos(aR.z * 41.0 + uTime)) * 60.0;
  gl_Position = vec4(p.x / uRes.x * 2.0 - 1.0, 1.0 - p.y / uRes.y * 2.0, 0.0, 1.0);
  float g = 1.0 + sp * k * 7.0; gl_PointSize = min(uBase * uPR * g, 50.0 * uPR);
  vC = mix(aCA, aCB, e2) * (1.0 + sp * 0.4);
  vA = smoothstep(0.0, 0.12, u1) * (1.0 - smoothstep(0.35, 1.0, w)) * pow(1.0 / g, 1.2);
}`;
  const tg = new THREE.BufferGeometry(), TA = new Float32Array(NT * 2), TB = new Float32Array(NT * 2), TCA = new Float32Array(NT * 3), TCB = new Float32Array(NT * 3), TD = new Float32Array(NT * 2), TR = new Float32Array(NT * 4);
  { const r = rng(78); for (let i = 0; i < NT * 4; i++) TR[i] = r(); }
  tg.setAttribute('position', new THREE.BufferAttribute(new Float32Array(NT * 3), 3));
  [['aA', TA, 2], ['aB', TB, 2], ['aCA', TCA, 3], ['aCB', TCB, 3], ['aD', TD, 2], ['aR', TR, 4]].forEach(q => tg.setAttribute(q[0], new THREE.BufferAttribute(q[1], q[2])));
  const tU = { uRes: { value: new THREE.Vector2() }, uCen: { value: new THREE.Vector2() }, uF: { value: 0 }, uPR: G.pr, uTime: G.time, uBase: { value: 1.9 }, uRM: { value: RM ? 1 : 0 } };
  const tpts = new THREE.Points(tg, new THREE.ShaderMaterial({ uniforms: tU, vertexShader: TXT_VS, fragmentShader: DOT_FS, transparent: true, depthTest: false, depthWrite: false, blending: THREE.AdditiveBlending }));
  tpts.frustumCulled = false; tpts.visible = false; tpts.renderOrder = 10; ov.add(tpts);

  // the words for every scene (from the app's real chain data)
  const TEXT = [{ k: opt.intro.k, t: [[[opt.intro.t[0], 0], [opt.intro.t[1], 1]]], nums: opt.intro.nums, hint: opt.hint }];
  opt.chains.forEach((c, i) => TEXT.push({ k: z2(i + 1) + ' / ' + z2(opt.chains.length) + ' · ' + c.group, t: lines(c.name).map(l => [[l, 0]]), items: SCENES[i + 1].items,
    nums: [[c.n, 'companies'], [c.lv, 'levels', 'b'], [c.wk, 'weak points', 'w']], id: c.id }));
  const TX = box.querySelector('.f2Tx'), EL = [], LET = [], BLK = []; let GLY = [];
  TEXT.forEach(s => {
    const el = document.createElement('section'); el.className = 'f2S';
    el.setAttribute('aria-label', s.t.map(l => l.map(g => g[0]).join('')).join(' '));
    el.innerHTML = '<div class="f2K">' + esc(s.k) + '</div><h2 class="f2Big">' + s.t.map((line, li) => '<span class="f2Ln"><i class="f2Bl"></i>' + line.map(g => g[0].split('').map(ch => ch === ' ' ? ' ' : '<span class="f2Ch' + (g[1] ? ' g' : '') + '" data-l="' + li + '">' + esc(ch) + '</span>').join('')).join('') + '</span>').join('<br>') + '</h2>' +
      (s.items ? '<div class="f2Items">' + esc(s.items) + '</div>' : '') +
      '<div class="f2Nums">' + s.nums.map(v => '<span class="' + (v[2] || '') + '"><em>' + esc(v[0]) + '</em>' + esc(v[1]) + '</span>').join('') + '</div>' +
      (s.id ? '<button class="f2Go" type="button" data-go="' + esc(s.id) + '">' + esc(opt.goLabel || 'Open this chain') + ' →</button>' : '') + (s.hint ? '<div class="f2Hint"><i></i>' + esc(s.hint) + '</div>' : '');
    TX.appendChild(el); EL.push(el);
  });
  TX.addEventListener('click', e => { const b = e.target.closest('[data-go]'); if (b && !tr && opt.onOpen) opt.onOpen(b.dataset.go); });
  let OX = 0, OY = 0;
  function layoutText() {
    const rb = box.getBoundingClientRect(); OX = rb.left; OY = rb.top;
    EL.forEach((el, i) => {
      const vis = el.style.visibility; el.style.visibility = 'hidden';
      const big = el.querySelector('.f2Big'), colW = el.getBoundingClientRect().width; let mw = 0; big.style.fontSize = '';
      big.querySelectorAll('.f2Ln').forEach(l => { mw = Math.max(mw, l.getBoundingClientRect().width); });
      if (mw > colW && colW > 0) big.style.fontSize = (parseFloat(getComputedStyle(big).fontSize) * colW / mw * 0.98).toFixed(1) + 'px';
      const r = rng(500 + i), base = Array.from(el.querySelectorAll('.f2Bl')).map(b => b.getBoundingClientRect().top - OY);
      LET[i] = Array.from(el.querySelectorAll('.f2Ch')).map(c => { c.style.opacity = ''; const b = c.getBoundingClientRect(), rr = r(), sx = (b.left - OX + b.width / 2) / W;
        return { el: c, x: b.left - OX, w: b.width, y: b.top - OY, h: b.height, sx, dl: dLeave(sx, rr), da: dArrive(sx, rr), base: base[+c.dataset.l], ch: c.textContent.toUpperCase(), g: c.classList.contains('g'), o: -1 }; });
      BLK[i] = Array.from(el.querySelectorAll('.f2K,.f2Items,.f2Nums,.f2Go,.f2Hint')).map(b => { b.style.opacity = ''; b.style.transform = ''; const q = b.getBoundingClientRect(), rr = r(), sx = (q.left - OX + q.width / 2) / W; return { el: b, dl: dLeave(sx, rr), da: dArrive(sx, rr), o: -1 }; });
      el.style.visibility = vis; el._on = undefined;
    });
    GLY = []; tpair = '';
  }
  // draw the name into a hidden canvas exactly where the real letters are, and turn its pixels into dots (made only when needed)
  function glyphs(i) {
    if (GLY[i] !== undefined) return GLY[i];
    const L = LET[i]; if (!L || !L.length) return (GLY[i] = null);
    const cs = getComputedStyle(EL[i].querySelector('.f2Big')), font = cs.fontStyle + ' ' + cs.fontWeight + ' ' + cs.fontSize + ' ' + cs.fontFamily;
    let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; L.forEach(l => { x0 = Math.min(x0, l.x); y0 = Math.min(y0, l.y); x1 = Math.max(x1, l.x + l.w); y1 = Math.max(y1, l.y + l.h); });
    x0 = Math.floor(x0 - 6); y0 = Math.floor(y0 - 6); const cw = Math.ceil(x1 - x0 + 12), ch = Math.ceil(y1 - y0 + 12); if (cw < 2 || ch < 2) return (GLY[i] = null);
    const c = document.createElement('canvas'); c.width = cw; c.height = ch; const x = c.getContext('2d'); x.font = font; x.textBaseline = 'alphabetic';
    L.forEach(l => { x.fillStyle = l.g ? '#F2B04A' : '#F4F1EA'; x.fillText(l.ch, l.x - x0, l.base - y0); });
    const d = x.getImageData(0, 0, cw, ch).data, pts = [];
    for (let yy = 0; yy < ch; yy++) for (let xx = 0; xx < cw; xx++) if (d[(yy * cw + xx) * 4 + 3] > 140) pts.push(xx, yy);
    if (!pts.length) return (GLY[i] = null);
    const out = { p: new Float32Array(NT * 2), c: new Float32Array(NT * 3), li: new Uint16Array(NT) }, rr = rng(900 + i);
    const lin = v => { v /= 255; return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); };
    for (let j = 0; j < NT; j++) {
      const q = Math.floor(rr() * pts.length / 2) * 2, k = (pts[q + 1] * cw + pts[q]) * 4, px = pts[q] + rr() + x0, py = pts[q + 1] + rr() + y0;
      out.p[j * 2] = px; out.p[j * 2 + 1] = py; out.c[j * 3] = lin(d[k]) * 1.3; out.c[j * 3 + 1] = lin(d[k + 1]) * 1.3; out.c[j * 3 + 2] = lin(d[k + 2]) * 1.3;
      let best = 0, bd = 1e9; for (let m = 0; m < L.length; m++) { const l = L[m], dd = Math.abs(px - l.x - l.w / 2) / Math.max(1, l.w) + Math.abs(py - l.y - l.h / 2) / Math.max(1, l.h); if (dd < bd) { bd = dd; best = m; } }
      out.li[j] = best;
    }
    return (GLY[i] = out);
  }
  let tpair = '';
  function setTextPair(a, b) {
    const key = a + ',' + b; if (key === tpair) return; tpair = key;
    const gb = glyphs(b), ga = a >= 0 ? glyphs(a) : null, LB = LET[b], LA = a >= 0 ? LET[a] : null, r = rng(31);
    if (!gb) { tpts.visible = false; return; }
    for (let j = 0; j < NT; j++) {
      const lb = LB[gb.li[j]];
      TB[j * 2] = gb.p[j * 2]; TB[j * 2 + 1] = gb.p[j * 2 + 1]; TCB[j * 3] = gb.c[j * 3]; TCB[j * 3 + 1] = gb.c[j * 3 + 1]; TCB[j * 3 + 2] = gb.c[j * 3 + 2]; TD[j * 2 + 1] = lb.da;
      if (ga) { const la = LA[ga.li[j]]; TA[j * 2] = ga.p[j * 2]; TA[j * 2 + 1] = ga.p[j * 2 + 1]; TCA[j * 3] = ga.c[j * 3]; TCA[j * 3 + 1] = ga.c[j * 3 + 1]; TCA[j * 3 + 2] = ga.c[j * 3 + 2]; TD[j * 2] = la.dl; }
      else { const an = r() * 6.283, q = (0.5 + r()) * Math.max(W, H) * 0.7; TA[j * 2] = W * 0.5 + Math.cos(an) * q; TA[j * 2 + 1] = H * 0.5 + Math.sin(an) * q; TCA[j * 3] = TCB[j * 3] * 0.6; TCA[j * 3 + 1] = TCB[j * 3 + 1] * 0.6; TCA[j * 3 + 2] = TCB[j * 3 + 2] * 0.6; TD[j * 2] = -1; }
    }
    ['aA', 'aB', 'aCA', 'aCB', 'aD'].forEach(n => { tg.attributes[n].needsUpdate = true; });
    tpts.visible = true;
  }
  function setO(o, v) { v = Math.round(v * 1000) / 1000; if (o.o === v) return; o.o = v; o.el.style.opacity = v; }
  function texts(a, b, f) {
    EL.forEach((el, i) => {
      const side = b >= 0 && i === b ? 'B' : (i === a ? (b >= 0 ? 'A' : 'H') : '');
      const on = side !== ''; if (el._on !== on) { el._on = on; el.style.visibility = on ? 'visible' : 'hidden'; }
      if (!on) return;
      (LET[i] || []).forEach(l => setO(l, side === 'A' ? 1 - sstep(0, 0.12, uLeave(f, l.dl)) : side === 'B' ? sstep(0.1, 0.9, uMelt(f, l.da)) : 1));
      (BLK[i] || []).forEach(q => { let u, o, y;
        if (side === 'A') { u = uLeave(f, q.dl); o = 1 - sstep(0, 0.6, u); y = -16 * u; } else if (side === 'B') { u = uArrive(f, q.da); o = sstep(0.3, 1, u); y = 16 * (1 - u); } else { o = 1; y = 0; }
        if (q.o !== o) { q.o = o; q.el.style.opacity = o.toFixed(3); q.el.style.transform = y ? 'translate3d(0,' + y.toFixed(1) + 'px,0)' : ''; q.el.style.pointerEvents = o > 0.6 ? '' : 'none'; } });
    });
  }

  /* ---------- camera: each chain has its own view; the picture sits right of the text (phone: above it) ---------- */
  function wide() { return W >= 760 && W > H * 0.9; }
  function focus() { return wide() ? [0.635, 0.5] : [0.5, 0.33]; }
  function fov() { const a = W / H; return a >= 1.2 ? 32 : a <= 0.6 ? 46 : 46 - (a - 0.6) / 0.6 * 14; }
  function pose(s, lt, cam) {
    const c = s.cam, wd = wide(), sw = RM ? 0 : 1, a = W / H;
    const dist = c.dist * (wd ? 1 : (c.distP || 1.45) * Math.max(1, 0.75 / a * 0.9)) * (1 - 0.02 * sw * Math.sin(lt * 0.11));
    const yaw = c.yaw + sw * (c.sway == null ? 0.05 : c.sway) * Math.sin(lt * 0.13), pitch = c.pitch + sw * 0.012 * Math.sin(lt * 0.09);
    const t = wd ? c.t : (c.tP || c.t);
    cam.position.set(t[0] + dist * Math.sin(yaw) * Math.cos(pitch), t[1] + dist * Math.sin(pitch), t[2] + dist * Math.cos(yaw) * Math.cos(pitch));
    cam.lookAt(t[0], t[1], t[2]); cam.updateMatrixWorld(true); G.fog.value.set(dist * 1.3, dist * 5.5);
    skyU.uOff.value = sw * 0.02 * Math.sin(lt * 0.13);
  }

  /* ---------- render pipeline: sky → scene → swipe dots → glow → screen → cinematic finish ---------- */
  const rt = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: BIG ? 4 : 2 });
  const composer = new EffectComposer(renderer, rt);
  const skyPass = new RenderPass(skyScene, skyCam); composer.addPass(skyPass);
  const mainPass = new RenderPass(scene, camera); mainPass.clear = false; composer.addPass(mainPass);
  const ovPass = new RenderPass(ov, camera); ovPass.clear = false; composer.addPass(ovPass);
  const bloom = new UnrealBloomPass(new THREE.Vector2(W, H), 0.42, 0.35, 0.2); composer.addPass(bloom);
  composer.addPass(new OutputPass());
  const finish = new ShaderPass({ uniforms: { tDiffuse: { value: null }, uRes: { value: new THREE.Vector2(1, 1) }, uTime: G.time, uGr: { value: RM ? 0.0 : 1.0 } },
    vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: `uniform sampler2D tDiffuse; uniform vec2 uRes; uniform float uTime, uGr; varying vec2 vUv;
float h(vec2 p){ p = fract(p * vec2(443.897, 441.423)); p += dot(p, p.yx + 19.19); return fract((p.x + p.y) * p.x); }
void main(){ vec2 c = vUv - 0.5; float e = dot(c, c), ca = 0.006 * e;
  vec3 col = vec3(texture2D(tDiffuse, vUv + c * ca).r, texture2D(tDiffuse, vUv).g, texture2D(tDiffuse, vUv - c * ca).b);
  float r = length(c * vec2(uRes.x / uRes.y, 1.0)); col *= mix(1.0, 0.7, smoothstep(0.35, 0.95, r));
  col += (h(vUv * uRes + fract(uTime * 7.13) * vec2(311.0, 173.0)) - 0.5) * 0.02 * uGr;
  gl_FragColor = vec4(col, 1.0); }` });
  composer.addPass(finish);

  function size() {
    W = Math.max(1, box.clientWidth); H = Math.max(1, box.clientHeight);
    renderer.setPixelRatio(PR); renderer.setSize(W, H, false); composer.setPixelRatio(PR); composer.setSize(W, H);
    cv.style.width = W + 'px'; cv.style.height = H + 'px';
    camera.fov = fov(); camera.aspect = W / H; const f = focus(); camera.setViewOffset(W, H, (0.5 - f[0]) * W, (0.5 - f[1]) * H, W, H); camera.updateProjectionMatrix();
    G.pr.value = PR; G.scale.value = H * PR / (2 * Math.tan(camera.fov * Math.PI / 360));
    finish.uniforms.uRes.value.set(W * PR, H * PR); skyU.uRes.value.set(W * PR, H * PR); skyU.uPR.value = PR; tU.uRes.value.set(W, H); tU.uCen.value.set(f[0] * W, f[1] * H);
    railSize(); layoutText();
  }

  // hologram scan: first sweep 1 s after a chain arrives, then every 9 s; 3.4 s to cross the screen, glow fades after it
  const scanAt = lt => { const p = lt - 1.0; if (p < 0) return 9; const x = -1.3 + (p % 9) * 0.76; return x > 3.5 ? 9 : x; };
  /* ---------- state: rest on a chain, or play one change ---------- */
  let cur = Math.max(0, Math.min(SCENES.length - 1, opt.start | 0)), tr = null, arrive = 0, frozen = null, idleT = 0;
  const now = () => performance.now() / 1000;
  const VA = new THREE.Matrix4(), VB = new THREE.Matrix4();
  function start(a, b, intro, dur) {
    const t = now(), sb = ensure(b);
    if (intro) { // dots come from everywhere and become the picture
      const r = rng(5); for (let i = 0; i < NP; i++) { const an = r() * 6.283, q = 2 + r() * 14; PA[i * 3] = Math.cos(an) * q; PA[i * 3 + 1] = Math.sin(an) * q * 0.7; PA[i * 3 + 2] = -3 - r() * 30; }
      VA.identity();
    } else { const sa = ensure(a); pose(sa, Math.max(0, t - arrive), camera); VA.copy(camera.matrixWorldInverse); sa.worldSamples(PA); CA.set(sa.samples.C); }
    sb.update(G.time.value, 0, 0); pose(sb, 0, camera); VB.copy(camera.matrixWorldInverse); sb.worldSamples(PB); CB.set(sb.samples.C);
    if (intro) for (let i = 0; i < NP * 3; i++) CA[i] = CB[i] * 0.7;
    pU.uVA.value.copy(VA); pU.uVB.value.copy(VB); pU.uSkipA.value = intro ? 1 : 0;
    ['aA', 'aB', 'aCA', 'aCB'].forEach(n => { pg.attributes[n].needsUpdate = true; });
    setTextPair(intro ? -1 : a, b);
    if (!intro) setSky('a', SC[a]); setSky('b', sb);
    tr = { a: intro ? -1 : a, b, t0: now(), dur: RM ? 0.45 : dur || (intro ? INTRO : DUR), lt0: Math.max(0, t - arrive) };
    parts.visible = true; clearTimeout(idleT);
    if (!intro && opt.onTurn) opt.onTurn(b);
  }
  function go(b) { if (dead || tr || b === cur || b < 0 || b >= SCENES.length) return; start(cur, b, false); }
  // while resting, quietly prepare the next and previous chain
  function idle() { clearTimeout(idleT); idleT = setTimeout(function step() { if (dead) return; if (tr || !visible()) { idleT = setTimeout(step, 400); return; }
    const want = [cur + 1, cur - 1].find(i => i >= 0 && i < SCENES.length && !SC[i]); if (want == null) return; ensure(want); idleT = setTimeout(step, 450); }, 600); }

  /* ---------- input: one swipe / one wheel flick / one key = one chain ---------- */
  const canInput = () => !dead && visible() && (!opt.canInput || opt.canInput());
  let wAcc = 0, wLast = 0, wLock = false;
  function onWheel(e) { if (!canInput()) return; e.preventDefault(); const t = performance.now(), gap = t - wLast; wLast = t;
    if (tr) { wLock = true; return; } if (wLock) { if (gap > 220) wLock = false; else return; }
    if (gap > 300) wAcc = 0; wAcc += e.deltaY + e.deltaX * 0.5;
    if (Math.abs(wAcc) > 40) { go(cur + (wAcc > 0 ? 1 : -1)); wAcc = 0; wLock = true; } }
  let tx0 = 0, ty0 = 0, usedT = false, edge = false;
  function onTS(e) { if (e.touches.length !== 1) return; tx0 = e.touches[0].clientX; ty0 = e.touches[0].clientY; usedT = false; edge = tx0 < 30; }
  function onTM(e) { if (!canInput()) return; if (!edge) e.preventDefault(); if (edge || usedT || tr || e.touches.length !== 1) return; const dx = tx0 - e.touches[0].clientX, dy = ty0 - e.touches[0].clientY;
    if (Math.abs(dy) > 34 && Math.abs(dy) >= Math.abs(dx)) { usedT = true; go(cur + (dy > 0 ? 1 : -1)); } else if (Math.abs(dx) > 48) { usedT = true; go(cur + (dx > 0 ? 1 : -1)); } }
  function onKey(e) { if (!canInput() || e.metaKey || e.ctrlKey || e.altKey) return; const tg2 = e.target; if (tg2 && (tg2.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(tg2.tagName))) return;
    const k = e.key; if (k === 'ArrowDown' || k === 'PageDown' || k === ' ' || k === 'ArrowRight') { e.preventDefault(); go(cur + 1); } else if (k === 'ArrowUp' || k === 'PageUp' || k === 'ArrowLeft') { e.preventDefault(); go(cur - 1); } }
  box.addEventListener('wheel', onWheel, { passive: false });
  box.addEventListener('touchstart', onTS, { passive: true });
  box.addEventListener('touchmove', onTM, { passive: false });
  document.addEventListener('keydown', onKey);
  const rail = box.querySelector('.f2Rail');
  TEXT.forEach((s, i) => { const b = document.createElement('button'); b.type = 'button'; b.setAttribute('aria-label', EL[i].getAttribute('aria-label')); b.onclick = () => go(i); rail.appendChild(b); });
  const RB = rail.querySelectorAll('button'); let railOn = -1;
  function railSize() { const h = Math.max(10, Math.min(22, Math.floor((H * 0.72) / RB.length))); rail.style.setProperty('--h', h + 'px'); }
  box.querySelector('.f2Idx').onclick = () => { if (opt.onIndex) opt.onIndex(); };

  /* ---------- draw ---------- */
  let last = now(), fr = 0, fT = performance.now(), slow = 0, raf = 0;
  const T0 = now();
  function visible() { return !document.hidden && box.isConnected && box.offsetParent !== null && (!opt.visible || opt.visible()); }
  function frame() {
    raf = 0; if (dead) return; raf = requestAnimationFrame(frame);
    if (!visible()) { last = now(); return; }
    if (box.clientWidth !== W || box.clientHeight !== H) size();
    const t = frozen ? frozen.t : now(), dt = Math.min(0.1, t - last); last = t; G.time.value = RM ? 0 : t - T0;
    let a = cur, b = -1, f = 0;
    if (tr) { f = frozen && frozen.f != null ? frozen.f : clamp01((t - tr.t0) / tr.dur); a = tr.a; b = tr.b;
      if (f >= 1 && !frozen) { cur = tr.b; arrive = t; tr = null; a = cur; b = -1; f = 0; parts.visible = false; tpts.visible = false; if (opt.onChange) opt.onChange(cur); idle(); trim(); } }
    SC.forEach((s, i) => {
      if (!s) return; let fade = 0;
      if (b < 0) fade = i === a ? 1 : 0; else if (i === a) fade = 1 - sstep(0, 0.14, f); else if (i === b) fade = sstep(0.6, 1, f); // the resting dots take over from the swipe dots (exact cross-fade)
      s.fade.value = fade; s.group.visible = fade > 0.001;
      if (s.group.visible) { const lt = b >= 0 ? (i === b ? 0 : tr.lt0) : (frozen && frozen.lt != null ? frozen.lt : Math.max(0, t - arrive)); s.update(G.time.value, dt, lt); }
    });
    if (b >= 0) {
      pU.uF.value = f; tU.uF.value = f; pU.uAlpha.value = (tr.a < 0 ? sstep(0, 0.25, f) : sstep(0, 0.14, f)) * (1 - sstep(0.6, 1, f));
      skyU.uMix.value = tr.a < 0 ? 1 : sstep(0.35, 0.75, f);
      if (f < 0.5 && tr.a >= 0) pose(SC[a], tr.lt0, camera); else pose(SC[b], 0, camera);
      G.scan.value = 9;
    } else { const lt = frozen && frozen.lt != null ? frozen.lt : Math.max(0, t - arrive); skyU.uMix.value = 0; setSkyOnce(a); pose(SC[a], lt, camera); G.scan.value = RM ? 9 : scanAt(lt); }
    texts(a, b, f);
    composer.render(dt);
    const j = b >= 0 ? (f > 0.5 ? b : a) : a; if (j !== railOn) { railOn = j; RB.forEach((q, k) => q.classList.toggle('on', k === j)); }
    // keep it smooth: if frames get slow, use fewer screen pixels
    fr++; const pn = performance.now(); if (pn - fT > 1500) { const fps = fr * 1000 / (pn - fT);
      if (!frozen && fps < 42 && PR > 1) { if (++slow >= 2) { slow = 0; PR = Math.max(1, PR - 0.2); size(); } } else slow = 0;
      fr = 0; fT = pn; api.fps = Math.round(fps); api.pr = PR; }
  }
  let skyFor = -2; function setSkyOnce(i) { if (skyFor !== i) { skyFor = i; setSky('a', SC[i]); } }
  const ro = window.ResizeObserver ? new ResizeObserver(() => { if (!dead && box.clientWidth && (box.clientWidth !== W || box.clientHeight !== H)) size(); }) : null; if (ro) ro.observe(box);

  const api = {
    ok: true, fps: 0, pr: PR,
    go(i) { go(i); }, cur: () => cur, busy: () => !!tr,
    resume() { if (dead) return; if (!raf) raf = requestAnimationFrame(frame); },
    // come back to the film (e.g. from a chain): the dots gather into the chain you left
    replay(i) { if (dead) return; tr = null; frozen = null; cur = Math.max(0, Math.min(SCENES.length - 1, i == null ? cur : i)); SC.forEach(s => { if (s) s.group.visible = false; }); start(-1, cur, true, BACK); skyFor = -2; api.resume(); },
    relayout() { if (!dead) { size(); } },
    destroy() { if (dead) return; dead = true; clearTimeout(idleT); if (raf) cancelAnimationFrame(raf); if (ro) ro.disconnect(); document.removeEventListener('keydown', onKey);
      SC.forEach(s => { if (s) s.dispose(); }); pg.dispose(); tg.dispose(); parts.material.dispose(); tpts.material.dispose(); skyGeo.dispose(); skyMesh.material.dispose(); rt.dispose(); warmRT.dispose(); composer.dispose && composer.dispose(); renderer.dispose(); box.remove(); },
    // test hooks: hold a chain at rest, or freeze a change at f
    _rest(i, lt = 0) { tr = null; cur = i; ensure(i); frozen = { t: now(), lt }; arrive = now() - lt; parts.visible = false; tpts.visible = false; skyFor = -2; },
    _at(a, b, f) { frozen = null; tr = null; cur = a; arrive = now(); if (a >= 0) ensure(a); start(a, b, a < 0); frozen = { t: now(), f }; },
    _live() { frozen = null; }, _built: () => SC.map((s, i) => s ? i : -1).filter(i => i >= 0)
  };
  size();
  if (document.fonts && document.fonts.load) document.fonts.load('600 80px Oswald').then(() => { if (!dead) layoutText(); }, () => { });
  ensure(cur); setSky('a', SC[cur]); setSky('b', SC[cur]);
  if (RM) { arrive = now(); idle(); } else start(-1, cur, true, opt.start ? BACK : INTRO);
  api.resume();
  return api;
}
