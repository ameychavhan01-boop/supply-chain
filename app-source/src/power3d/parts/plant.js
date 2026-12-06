/* PLANT around the turbine hall: bunker bay, boiler house (open steel frame with lit platforms), flue ducts,
   dust filters (ESP), chimney (red/white top, aviation lights, thin smoke), coal yard (stockpiles + stacker-reclaimer),
   conveyor galleries + crusher house, switchyard (generator transformer, gantries, breakers, wires), small buildings, high masts. */
import * as THREE from "three";
import { P } from "./kit.js";

export function buildPlant(ctx) {
  const { std, basic, members, merger, dots, halos, puffs, sag, tubeG, CV, rnd, reseed, keep, M, LITE } = ctx;
  const group = new THREE.Group(); reseed(404);
  const PI = Math.PI, mg = merger(), H = P.HALL;
  const LAMPS = [];   // [x,y,z,size,r,g,b,delay,blink]
  const lampW = (x, y, z, s) => LAMPS.push([x, y, z, s || 0.09, 1, 0.84, 0.6]);
  const lampS = (x, y, z, s) => LAMPS.push([x, y, z, s || 0.1, 1, 0.58, 0.22]);
  const lampR = (x, y, z, s, ph) => LAMPS.push([x, y, z, s || 0.18, 1, 0.1, 0.05, ph || 0, 0.55]);

  /* building skin with rows of windows (some lit) */
  function skin(cols, rows, base, lit, warm) {
    const W = 512, Hh = Math.max(64, Math.round(512 * rows / cols * 0.6)); const on = [];
    const map = CV(W, Hh, (g) => { g.fillStyle = base; g.fillRect(0, 0, W, Hh); for (let x = 0; x < W; x += 5) { g.fillStyle = "rgba(0,0,0,.14)"; g.fillRect(x, 0, 1.2, Hh); }
      const cw = W / cols, rh = Hh / rows; for (let r = 0; r < rows; r++) { g.fillStyle = "rgba(0,0,0,.25)"; g.fillRect(0, r * rh + rh * 0.9, W, 1.5);
        for (let c = 0; c < cols; c++) { const L = rnd() < lit; on.push(L); g.fillStyle = "#161b21"; g.fillRect(c * cw + cw * 0.15, r * rh + rh * 0.3, cw * 0.7, rh * 0.36); } } }, true);
    let k = 0; const em = CV(W, Hh, (g) => { g.fillStyle = "#000"; g.fillRect(0, 0, W, Hh); const cw = W / cols, rh = Hh / rows; for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) { if (on[k++]) { g.fillStyle = rnd() < (warm ?? 0.8) ? "#ffcf8f" : "#d4e6ff"; g.fillRect(c * cw + cw * 0.17, r * rh + rh * 0.32, cw * 0.66, rh * 0.32); } } }, true);
    map.wrapS = em.wrapS = THREE.RepeatWrapping; return std({ map, emissiveMap: em, emissive: 0xffffff, emissiveIntensity: 1.5, roughness: 0.6, metalness: 0.3 });
  }
  const boxB = (x0, x1, y0, y1, z0, z1, mat) => mg.add(new THREE.BoxGeometry(x1 - x0, y1 - y0, z1 - z0), mat, (x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2);

  /* ---------- bunker / deaerator bay (taller strip behind the hall) ---------- */
  // set back 0.035 from the hall wall: two faces in the same place flicker (z-fighting)
  boxB(H.x0, H.x1, 0, 1.95, -1.55, H.z0 - 0.035, skin(22, 7, "#87929e", 0.22));
  boxB(H.x0 - 0.02, H.x1 + 0.02, 1.95, 1.99, -1.57, H.z0 - 0.015, M.steelD);

  /* ---------- boiler house: dark boiler inside an open steel frame with lit platforms ---------- */
  const BX0 = -2.2, BX1 = 2.2, BZ0 = -3.95, BZ1 = -1.55, BH = 3.75;
  boxB(-1.55, 1.55, 0, 3.35, -3.6, -1.9, std({ color: 0x2a2e33, metalness: 0.5, roughness: 0.6 }));
  boxB(BX0, BX1, 2.7, BH, BZ0, BZ1, skin(26, 3, "#7e8996", 0.16));                 // clad top
  boxB(BX0 - 0.03, BX1 + 0.03, BH, BH + 0.04, BZ0 - 0.03, BZ1 + 0.03, M.steelD);
  boxB(-0.6, 0.6, BH + 0.04, BH + 0.3, -3.2, -2.3, skin(6, 2, "#7e8996", 0.5));     // drum house on the roof
  { const L = [], xs = [], zs = [], lv = [];
    for (let x = BX0; x <= BX1 + 1e-6; x += 0.55) xs.push(x); for (let z = BZ0; z <= BZ1 + 1e-6; z += 0.6) zs.push(z); for (let y = 0.38; y < 2.7; y += 0.38) lv.push(y);
    const per = []; xs.forEach(x => { per.push([x, BZ0]); per.push([x, BZ1]); }); zs.forEach(z => { per.push([BX0, z]); per.push([BX1, z]); });
    per.forEach(([x, z]) => L.push([[x, 0, z], [x, 2.7, z], 0.022]));
    lv.forEach(y => { L.push([[BX0, y, BZ0], [BX1, y, BZ0], 0.012]); L.push([[BX0, y, BZ1], [BX1, y, BZ1], 0.012]); L.push([[BX0, y, BZ0], [BX0, y, BZ1], 0.012]); L.push([[BX1, y, BZ0], [BX1, y, BZ1], 0.012]); });
    // X bracing on some outer bays
    for (let i = 0; i < xs.length - 1; i += 2) [BZ0, BZ1].forEach(z => { for (let k = 0; k < lv.length - 1; k += 2) { L.push([[xs[i], lv[k], z], [xs[i + 1], lv[k + 1], z], 0.007]); L.push([[xs[i + 1], lv[k], z], [xs[i], lv[k + 1], z], 0.007]); } });
    for (let i = 0; i < zs.length - 1; i++) [BX0, BX1].forEach(x => { for (let k = 1; k < lv.length - 1; k += 2) { L.push([[x, lv[k], zs[i]], [x, lv[k + 1], zs[i + 1]], 0.007]); L.push([[x, lv[k + 1], zs[i]], [x, lv[k], zs[i + 1]], 0.007]); } });
    group.add(members(L, std({ color: 0x5d6b78, metalness: 0.5, roughness: 0.5 }), 0.01, "box"));
    // gratings (platforms) between frame and boiler + handrails + lamps along the edges
    const grT = CV(128, 128, (g, w) => { g.fillStyle = "#4b5258"; g.fillRect(0, 0, w, w); g.strokeStyle = "rgba(0,0,0,.5)"; for (let i = 0; i < w; i += 8) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i, w); g.stroke(); } }, true); grT.wrapS = grT.wrapT = THREE.RepeatWrapping; grT.repeat.set(6, 3);
    const grM = std({ map: grT, metalness: 0.5, roughness: 0.6 });
    const R2 = [];
    lv.forEach((y, k) => { if (k % 2) return; [[BX0, BX1, BZ0, -3.6], [BX0, BX1, -1.9, BZ1], [BX0, -1.55, -3.6, -1.9], [1.55, BX1, -3.6, -1.9]].forEach(([a, b, c, d]) => boxB(a, b, y - 0.01, y, c, d, grM));
      [[BX0, BZ0, BX1, BZ0], [BX0, BZ1, BX1, BZ1], [BX0, BZ0, BX0, BZ1], [BX1, BZ0, BX1, BZ1]].forEach(([a, b, c, d]) => R2.push([[a, y + 0.045, b], [c, y + 0.045, d], 0.0025]));
      for (let x = BX0 + 0.27; x < BX1; x += 0.55) { if (rnd() < 0.75) (rnd() < 0.55 ? lampW : lampS)(x, y + 0.05, BZ1 + 0.01); if (rnd() < 0.6) (rnd() < 0.5 ? lampW : lampS)(x, y + 0.05, BZ0 - 0.01); }
      for (let z = BZ0 + 0.3; z < BZ1; z += 0.6) { if (rnd() < 0.7) lampW(BX0 - 0.01, y + 0.05, z); if (rnd() < 0.7) lampS(BX1 + 0.01, y + 0.05, z); } });
    group.add(members(R2, M.yellow, 0.003, null, 5));
    // stair tower (lit zig-zag) at the +x end
    boxB(BX1, BX1 + 0.38, 0, 3.0, -2.7, -2.1, skin(2, 12, "#8a95a1", 0.55, 0.3));
    boxB(BX1 - 0.01, BX1 + 0.39, 3.0, 3.04, -2.71, -2.09, M.steelD);
    // pipes running up the boiler front (to the hall)
    [-0.9, -0.5, 0.5, 0.9].forEach((x, i) => mg.add(new THREE.CylinderGeometry(0.035, 0.035, 2.8, 14), i % 2 ? M.pipe : std({ color: 0x8e8a80, metalness: 0.6, roughness: 0.4 }), x, 1.4, BZ1 + 0.08));
    lampR(0, BH + 0.32, -2.75, 0.2, 0.2);
  }

  /* ---------- flue ducts boiler -> dust filters (ESP) ---------- */
  const duM = std({ color: 0x6f7780, metalness: 0.45, roughness: 0.55 });
  [-1.05, 1.05].forEach(x => { mg.add(new THREE.BoxGeometry(0.55, 0.42, 0.7), duM, x, 3.0, BZ0 - 0.3); mg.add(new THREE.BoxGeometry(0.55, 1.4, 0.42), duM, x, 2.2, BZ0 - 0.55, 0.0); });
  /* ---------- dust filters (ESP): two big boxes on hoppers ---------- */
  const EZ0 = -5.8, EZ1 = -4.1; const espT = CV(256, 128, (g, w, h) => { g.fillStyle = "#7d858c"; g.fillRect(0, 0, w, h); for (let x = 0; x < w; x += 16) { g.fillStyle = "rgba(0,0,0,.22)"; g.fillRect(x, 0, 3, h); g.fillStyle = "rgba(255,255,255,.06)"; g.fillRect(x + 4, 0, 2, h); } for (let i = 0; i < 500; i++) { g.fillStyle = "rgba(0,0,0,.06)"; g.fillRect(rnd() * w, rnd() * h, 2, 8); } }, true); espT.wrapS = espT.wrapT = THREE.RepeatWrapping; espT.repeat.set(4, 1);
  const espM = std({ map: espT, metalness: 0.45, roughness: 0.6 });
  [[-2.1, -0.1], [0.1, 2.1]].forEach(([x0, x1]) => { boxB(x0, x1, 0.62, 1.95, EZ0, EZ1, espM); boxB(x0 - 0.03, x1 + 0.03, 1.95, 2.0, EZ0 - 0.03, EZ1 + 0.03, M.steelD);
    for (let i = 0; i < 4; i++) for (let j = 0; j < 2; j++) { const hx = x0 + (i + 0.5) * (x1 - x0) / 4, hz = EZ0 + (j + 0.5) * (EZ1 - EZ0) / 2; mg.add(new THREE.ConeGeometry(0.34, 0.36, 4, 1).rotateY(PI / 4), espM, hx, 0.44, hz, PI, 0, 0); mg.add(new THREE.CylinderGeometry(0.03, 0.03, 0.2, 8), M.steelD, hx, 0.17, hz); }
    for (let i = 0; i <= 4; i++) [EZ0, EZ1].forEach(z => mg.add(new THREE.BoxGeometry(0.04, 0.62, 0.04), M.steelD, x0 + i * (x1 - x0) / 4, 0.31, z));
    for (let i = 0; i < 6; i++) for (let j = 0; j < 3; j++) mg.add(new THREE.BoxGeometry(0.12, 0.1, 0.14), M.white, x0 + 0.2 + i * (x1 - x0 - 0.4) / 5, 2.06, EZ0 + 0.35 + j * 0.5);
    for (let x = x0 + 0.2; x < x1; x += 0.45) { lampS(x, 1.3, EZ1 + 0.02); lampW(x + 0.1, 0.7, EZ0 - 0.02); } });
  // ESP -> chimney ducts + ID fans
  const [CX, CZ] = P.CHIM;
  [-1.1, 1.1].forEach(x => { mg.geo(tubeG([new THREE.Vector3(x, 1.2, EZ0 - 0.05), new THREE.Vector3(x * 0.8, 1.1, EZ0 - 0.4), new THREE.Vector3(CX + x * 0.25, 0.95, CZ + 0.25)], 0.2, 16), duM);
    mg.add(new THREE.CylinderGeometry(0.26, 0.26, 0.24, 24).rotateZ(PI / 2), M.blue, x * 0.9, 0.36, EZ0 - 0.4); mg.add(new THREE.BoxGeometry(0.3, 0.12, 0.2), M.steelD, x * 0.9 + 0.3 * Math.sign(x), 0.18, EZ0 - 0.4); });

  /* ---------- chimney: concrete, red/white top bands, platforms, aviation lights, thin smoke ---------- */
  const CH = 9.2, CR0 = 0.46, CR1 = 0.27;
  { const chT = CV(512, 2048, (g, w, h) => { g.fillStyle = "#a19d96"; g.fillRect(0, 0, w, h); for (let i = 0; i < 4000; i++) { g.fillStyle = rnd() < 0.5 ? "rgba(0,0,0,.05)" : "rgba(255,255,255,.04)"; g.fillRect(rnd() * w, rnd() * h, 3, 3 + rnd() * 10); }
      for (let y = 0; y < h; y += h / 90) { g.fillStyle = "rgba(0,0,0,.08)"; g.fillRect(0, y, w, 1.5); }
      const band = h * 1.4 / CH; for (let k = 0; k < 7; k++) { g.fillStyle = k % 2 ? "#e9e7e2" : "#b4271c"; g.fillRect(0, k * band / 7, w, band / 7 + 1); }
      const sg = g.createLinearGradient(0, 0, 0, h * 0.08); sg.addColorStop(0, "rgba(20,18,16,.6)"); sg.addColorStop(1, "rgba(20,18,16,0)"); g.fillStyle = sg; g.fillRect(0, 0, w, h * 0.08); }, true);
    const cg = new THREE.CylinderGeometry(CR1, CR0, CH, 64, 1, true); const ch = new THREE.Mesh(cg, std({ map: chT, roughness: 0.9 })); ch.position.set(CX, CH / 2, CZ); group.add(ch);
    mg.add(new THREE.CylinderGeometry(CR1 - 0.03, CR1 - 0.03, 0.05, 32), M.black, CX, CH - 0.02, CZ);
    [0.42, 0.66, 0.985].forEach((f, i) => { const y = CH * f, r = CR0 + (CR1 - CR0) * f; mg.add(new THREE.CylinderGeometry(r + 0.09, r + 0.09, 0.02, 48), M.galv, CX, y, CZ); mg.add(new THREE.TorusGeometry(r + 0.09, 0.004, 4, 48), M.yellow, CX, y + 0.05, CZ, PI / 2, 0, 0);
      for (let k = 0; k < 4; k++) { const a = k / 4 * PI * 2 + i * 0.4; lampR(CX + Math.sin(a) * (r + 0.1), y + 0.07, CZ + Math.cos(a) * (r + 0.1), 0.3, 0.15 * i + k * 0.02); } });
    mg.add(new THREE.CylinderGeometry(CR0 + 0.2, CR0 + 0.25, 0.25, 48), M.concrete, CX, 0.125, CZ);
    // ladders up the side
    mg.add(new THREE.BoxGeometry(0.03, CH, 0.012), M.galv, CX, CH / 2, CZ + (CR0 + CR1) / 2 + 0.01, (CR0 - CR1) / CH, 0, 0);
  }
  const SMK = puffs(42, group, { warm: 0x8a8278, cool: 0x6f7a90, y0: CH, y1: CH + 6, k: 0.9 }); const SMS = []; for (let i = 0; i < SMK.n; i++) SMS.push([rnd(), rnd() * 6.28, rnd()]);

  /* ---------- coal yard: two long stockpiles, stacker-reclaimer, conveyors, crusher house ---------- */
  const coalT = CV(512, 512, (g, w) => { g.fillStyle = "#121214"; g.fillRect(0, 0, w, w); for (let i = 0; i < 16000; i++) { const v = rnd(); g.fillStyle = v < 0.5 ? "rgba(0,0,0,.4)" : v < 0.9 ? "rgba(70,70,76,.25)" : "rgba(160,160,170,.18)"; g.fillRect(rnd() * w, rnd() * w, 1 + rnd() * 3, 1 + rnd() * 3); } }, true);
  coalT.wrapS = coalT.wrapT = THREE.RepeatWrapping; coalT.repeat.set(6, 12);
  const coalM = std({ map: coalT, roughness: 0.75, metalness: 0.15, color: 0xd0d0d0 });
  function pile(cx, z0, z1, hw, h, seed) { reseed(seed); const nx = 40, nz = 120, g = new THREE.PlaneGeometry(hw * 2.4, z1 - z0, nx, nz); g.rotateX(-PI / 2); const p = g.attributes.position;
    const bumps = Array.from({ length: 14 }, () => [rnd() * (z1 - z0) - (z1 - z0) / 2, 0.85 + rnd() * 0.3]);
    for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i), ez = Math.min(1, ((z1 - z0) / 2 - Math.abs(z)) / (hw * 1.1));
      let hh = 1; bumps.forEach(b => { hh *= 1 + (b[1] - 1) * Math.exp(-Math.pow((z - b[0]) / 0.5, 2)); });
      const y = Math.max(0, h * hh * Math.min(1, ez) * (1 - Math.pow(Math.abs(x) / hw, 1.25))) + (Math.sin(x * 37 + z * 11) * 0.006 + Math.sin(z * 23) * 0.006) * (Math.abs(x) < hw ? 1 : 0); p.setY(i, Math.max(0.004, y)); }
    g.computeVertexNormals(); const m = new THREE.Mesh(g, coalM); m.position.set(cx, 0, (z0 + z1) / 2); group.add(m); }
  pile(-6.3, -6.2, 2.4, 0.72, 0.55, 11); pile(-9.1, -6.2, 2.4, 0.72, 0.5, 12);
  // rails + stacker-reclaimer between the piles
  const SRX = -7.7, SRZ = -1.4;
  [SRX - 0.12, SRX + 0.12].forEach(x => mg.add(new THREE.BoxGeometry(0.012, 0.012, 9), M.steel, x, 0.01, -1.9));
  mg.add(new THREE.BoxGeometry(0.1, 0.06, 9), std({ color: 0x353a40, roughness: 0.7 }), SRX, 0.05, -1.9);    // yard conveyor
  { const S = new THREE.Group(); S.position.set(SRX, 0, SRZ); group.add(S); const sm = merger(), yM = M.yellow;
    sm.add(new THREE.BoxGeometry(0.34, 0.12, 0.4), yM, 0, 0.1, 0); [-0.14, 0.14].forEach(x => [-0.15, 0.15].forEach(z => sm.add(new THREE.CylinderGeometry(0.03, 0.03, 0.05, 12).rotateZ(PI / 2), M.steelD, x, 0.035, z)));
    sm.add(new THREE.CylinderGeometry(0.15, 0.17, 0.08, 24), yM, 0, 0.2, 0); sm.add(new THREE.BoxGeometry(0.26, 0.22, 0.22), yM, 0, 0.35, 0);
    sm.add(new THREE.BoxGeometry(0.1, 0.07, 0.1), LITE.warm, 0.12, 0.42, 0.06);                                 // lit cab
    // boom (lattice) out to the east pile, counter-boom west
    const bL = 1.45, a = -0.12; const tip = [Math.cos(a) * bL, 0.45 + Math.sin(a) * bL, 0];
    const BL = []; [[0.06, 0.06], [0.06, -0.06], [-0.04, 0.06], [-0.04, -0.06]].forEach(([dy, dz]) => BL.push([[0.1, 0.42 + dy, dz], [tip[0], tip[1] + dy * 0.6, dz * 0.6], 0.008]));
    for (let k = 0; k < 10; k++) { const f = k / 10, f2 = (k + 1) / 10, x = 0.1 + (tip[0] - 0.1) * f, y = 0.42 + (tip[1] - 0.42) * f, x2 = 0.1 + (tip[0] - 0.1) * f2, y2 = 0.42 + (tip[1] - 0.42) * f2, s = 1 - f * 0.4;
      BL.push([[x, y + 0.06 * s, 0.06 * s], [x2, y2 - 0.04 * s, -0.06 * s], 0.004]); BL.push([[x, y - 0.04 * s, 0.06 * s], [x2, y2 + 0.06 * s, 0.06 * s], 0.004]); BL.push([[x, y + 0.06 * s, -0.06 * s], [x2, y2 - 0.04 * s, -0.06 * s], 0.004]); }
    BL.push([[-0.1, 0.45, 0], [-0.75, 0.5, 0], 0.016]); BL.push([[0, 0.62, 0], [tip[0] * 0.6, tip[1] + 0.02, 0], 0.004]); BL.push([[0, 0.62, 0], [-0.7, 0.52, 0], 0.004]); sm.add(new THREE.BoxGeometry(0.03, 0.2, 0.03), yM, 0, 0.55, 0);
    S.add(members(BL, yM, 0.006, "box"));
    sm.add(new THREE.BoxGeometry(0.2, 0.16, 0.2), M.concDark, -0.78, 0.45, 0);                                // counterweight
    const W = new THREE.Group(); W.position.set(tip[0] + 0.04, tip[1] - 0.02, 0.1); S.add(W); const wm = merger();     // bucket wheel
    wm.add(new THREE.TorusGeometry(0.13, 0.012, 8, 32), yM, 0, 0, 0); for (let k = 0; k < 10; k++) { const b = k / 10 * PI * 2; wm.add(new THREE.BoxGeometry(0.05, 0.04, 0.05), M.steelD, Math.cos(b) * 0.15, Math.sin(b) * 0.15, 0, 0, 0, b); wm.add(new THREE.BoxGeometry(0.008, 0.26, 0.008), yM, 0, 0, 0, 0, 0, b); }
    wm.flush(W); S.userData.wheel = W; sm.flush(S);
    lampS(SRX + tip[0] * 0.5, 0.55, SRZ, 0.12); lampS(SRX + tip[0], tip[1] + 0.1, SRZ, 0.12); lampR(SRX, 0.68, SRZ, 0.12, 0.4);
    LAMPS.push([SRX, 0.72, SRZ, 0.14, 1, 0.55, 0.08, 0.2, 1.3]); // amber beacon
    group.userData.sr = S; }
  // transfer tower + galleries to the crusher house and on to the bunker bay
  const galT = CV(256, 64, (g, w, h) => { g.fillStyle = "#8d969f"; g.fillRect(0, 0, w, h); for (let x = 0; x < w; x += 6) { g.fillStyle = "rgba(0,0,0,.18)"; g.fillRect(x, 0, 1.5, h); } g.fillStyle = "#151a20"; for (let x = 4; x < w; x += 22) g.fillRect(x, h * 0.35, 12, h * 0.22); }, true);
  const galE = CV(256, 64, (g, w, h) => { g.fillStyle = "#000"; g.fillRect(0, 0, w, h); for (let x = 4; x < w; x += 22) { if (rnd() < 0.8) { g.fillStyle = "#ffcf8f"; g.fillRect(x + 1, h * 0.37, 10, h * 0.18); } } }, true);
  galT.wrapS = galE.wrapS = THREE.RepeatWrapping; galT.repeat.x = galE.repeat.x = 8;
  const galM = std({ map: galT, emissiveMap: galE, emissive: 0xffffff, emissiveIntensity: 1.4, roughness: 0.6, metalness: 0.35 });
  function gallery(a, b, w, h) { const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), d = B.clone().sub(A), L = d.length(), g = new THREE.BoxGeometry(L, h, w); const m = new THREE.Mesh(g, galM); m.position.copy(A).add(B).multiplyScalar(0.5);
    m.quaternion.setFromUnitVectors(new THREE.Vector3(1, 0, 0), d.clone().normalize()); group.add(m);
    const T = []; const n = Math.floor(L / 0.7); for (let i = 1; i < n; i++) { const p = A.clone().lerp(B, i / n); if (p.y < 0.15) continue; [-1, 1].forEach(s => { const side = new THREE.Vector3(-d.z, 0, d.x).normalize().multiplyScalar(s * w * 0.7); T.push([[p.x + side.x, 0, p.z + side.z], [p.x, p.y - h / 2, p.z], 0.012]); }); }
    if (T.length) group.add(members(T, M.steelD, 0.012, "box")); }
  boxB(SRX - 0.25, SRX + 0.25, 0, 0.75, 2.7, 3.2, skin(3, 3, "#8d969f", 0.6));
  boxB(-5.2, -4.4, 0, 1.45, 2.6, 3.4, skin(5, 6, "#8d969f", 0.3));               // crusher house
  gallery([SRX + 0.25, 0.62, 2.95], [-5.2, 1.2, 3.0], 0.18, 0.16);
  gallery([-4.4, 1.32, 2.9], [H.x0 - 0.02, 1.86, -1.2], 0.18, 0.16);
  lampS(SRX, 0.8, 2.95); lampS(-4.8, 1.52, 3.0); lampW(-4.8, 0.6, 3.42);

  /* ---------- switchyard: generator transformer, gantries, breakers, isolators, wires ---------- */
  const SX0 = 1.7, SX1 = 5.6, SZ0 = 1.3, SZ1 = 4.3;
  { const gT = CV(256, 256, (g, w) => { g.fillStyle = "#57554f"; g.fillRect(0, 0, w, w); for (let i = 0; i < 9000; i++) { g.fillStyle = rnd() < 0.5 ? "rgba(0,0,0,.25)" : "rgba(255,255,255,.12)"; g.fillRect(rnd() * w, rnd() * w, 2, 2); } }, true);
    gT.wrapS = gT.wrapT = THREE.RepeatWrapping; gT.repeat.set(8, 6);
    const gr = new THREE.Mesh(new THREE.PlaneGeometry(SX1 - SX0 + 0.4, SZ1 - SZ0 + 0.3), std({ map: gT, roughness: 1 })); gr.rotation.x = -PI / 2; gr.position.set((SX0 + SX1) / 2, 0.006, (SZ0 + SZ1) / 2); group.add(gr);
    // fence posts + top wire
    const F = []; [[SX0 - 0.2, SZ0 - 0.15, SX1 + 0.2, SZ0 - 0.15], [SX1 + 0.2, SZ0 - 0.15, SX1 + 0.2, SZ1 + 0.15], [SX1 + 0.2, SZ1 + 0.15, SX0 - 0.2, SZ1 + 0.15], [SX0 - 0.2, SZ1 + 0.15, SX0 - 0.2, SZ0 - 0.15]].forEach(([a, b, c, d]) => { const n = Math.round(Math.hypot(c - a, d - b) / 0.25); for (let i = 0; i <= n; i++) F.push([[a + (c - a) * i / n, 0, b + (d - b) * i / n], [a + (c - a) * i / n, 0.09, b + (d - b) * i / n], 0.003]); [0.03, 0.06, 0.09].forEach(y => F.push([[a, y, b], [c, y, d], 0.0012])); });
    group.add(members(F, M.galv, 0.003, null, 4));
  }
  // generator transformer next to the hall (tank, radiators, conservator, bushings, fire walls)
  const porcG = (() => { const pts = []; const h = 0.16, n = 9; pts.push(new THREE.Vector2(0.001, 0)); for (let i = 0; i <= n; i++) { const y = h * i / n; pts.push(new THREE.Vector2(0.012, y)); if (i < n) pts.push(new THREE.Vector2(0.021, y + h / n * 0.45)); } pts.push(new THREE.Vector2(0.001, h)); return new THREE.LatheGeometry(pts, 14); })();
  const INS = [];   // insulator columns: [x, y, z, scaleY]
  { const gx = 1.25, gz = 1.38; boxB(gx - 0.2, gx + 0.2, 0.02, 0.32, gz - 0.14, gz + 0.14, std({ color: 0x5a6b5e, metalness: 0.35, roughness: 0.5 }));
    for (let i = 0; i < 9; i++) [-1, 1].forEach(s => mg.add(new THREE.BoxGeometry(0.006, 0.24, 0.08), std({ color: 0x55665a, metalness: 0.35, roughness: 0.55 }), gx - 0.16 + i * 0.04, 0.17, gz + s * 0.19));
    mg.add(new THREE.CylinderGeometry(0.045, 0.045, 0.3, 20).rotateZ(PI / 2), std({ color: 0x5a6b5e, metalness: 0.35, roughness: 0.5 }), gx, 0.44, gz - 0.08); [-0.1, 0.1].forEach(x => mg.add(new THREE.BoxGeometry(0.015, 0.1, 0.015), M.steelD, gx + x, 0.37, gz - 0.08));
    [-0.12, 0, 0.12].forEach(x => INS.push([gx + x, 0.32, gz + 0.06, 1.3]));
    [gx - 0.32, gx + 0.32].forEach(x => boxB(x - 0.02, x + 0.02, 0, 0.42, gz - 0.25, gz + 0.25, M.concrete));
    // isolated-phase bus from the hall to the transformer
    [-0.12, 0, 0.12].forEach(x => { mg.add(new THREE.CylinderGeometry(0.028, 0.028, 0.6, 14).rotateX(PI / 2), M.galv, gx + x, 0.5, 1.05); mg.add(new THREE.BoxGeometry(0.02, 0.5, 0.02), M.steelD, gx + x, 0.25, 0.95); });
    lampW(gx, 0.55, gz + 0.3, 0.12);
  }
  // gantries (lattice portals) and bays of equipment
  const GH = 0.78, G1 = 1.75, G2 = 3.95, BAYS = [2.1, 3.25, 4.4, 5.2];
  const latt = (a, b, w, L) => { // square lattice column/beam from a to b (points), w = width
    const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), d = B.clone().sub(A), len = d.length(); const n = Math.max(2, Math.round(len / (w * 1.3)));
    const u = Math.abs(d.y) > Math.abs(d.x) + Math.abs(d.z) ? new THREE.Vector3(1, 0, 0) : new THREE.Vector3(0, 1, 0), v = d.clone().normalize().cross(u).normalize(), uu = v.clone().cross(d.clone().normalize()).normalize();
    const cs = [[1, 1], [1, -1], [-1, -1], [-1, 1]].map(([p, q]) => uu.clone().multiplyScalar(p * w / 2).add(v.clone().multiplyScalar(q * w / 2)));
    cs.forEach(c => L.push([A.clone().add(c).toArray(), B.clone().add(c).toArray(), 0.006]));
    for (let i = 0; i < n; i++) { const p0 = A.clone().lerp(B, i / n), p1 = A.clone().lerp(B, (i + 1) / n); for (let k = 0; k < 4; k++) { const c0 = cs[k], c1 = cs[(k + 1) % 4]; L.push([p0.clone().add(c0).toArray(), p1.clone().add(c1).toArray(), 0.0035]); L.push([p1.clone().add(c0).toArray(), p1.clone().add(c1).toArray(), 0.003]); } } };
  { const L = [];
    [G1, G2].forEach(z => { BAYS.forEach(x => latt([x, 0, z], [x, GH, z], 0.06, L)); latt([BAYS[0] - 0.03, GH, z], [BAYS[3] + 0.03, GH, z], 0.05, L); });
    group.add(members(L, M.galv, 0.004, "angle"));
    // equipment rows between the gantries: per bay x 3 phases: breaker, two isolators, CT
    for (let b = 0; b < 3; b++) { const xm = (BAYS[b] + BAYS[b + 1]) / 2; [-0.14, 0, 0.14].forEach(o => { const x = xm + o;
      [[2.25, 0.9], [2.75, 1.2], [3.25, 0.9], [3.6, 1.0]].forEach(([z, sc], k) => { const ph = 0.2 + (k === 1 ? 0.05 : 0); mg.add(new THREE.BoxGeometry(0.035, ph, 0.035), M.galv, x, ph / 2, z); INS.push([x, ph, z, sc]);
        if (k === 1) mg.add(new THREE.CylinderGeometry(0.03, 0.03, 0.07, 12), M.galv, x, ph + 0.16 * sc + 0.03, z); }); }); }
  }
  { const im = dots(porcG, M.porc, INS.map(p => [p[0], p[1], p[2], 1]), group), o = new THREE.Object3D(); INS.forEach((p, i) => { o.position.set(p[0], p[1], p[2]); o.scale.set(1, p[3], 1); o.updateMatrix(); im.setMatrixAt(i, o.matrix); }); im.instanceMatrix.needsUpdate = true; }
  // wires: busbars along the gantry beams + droppers + the line leaving from the last bay
  { const W = []; const ph = [-0.14, 0, 0.14];
    for (let b = 0; b < 3; b++) { const xm = (BAYS[b] + BAYS[b + 1]) / 2; ph.forEach(o => { const x = xm + o; W.push(sag(new THREE.Vector3(x, GH - 0.04, G1), new THREE.Vector3(x, GH - 0.04, G2), 0.08, 16)); W.push([new THREE.Vector3(x, GH - 0.04, G1 + 0.3), new THREE.Vector3(x, 0.45, 2.75)]); W.push([new THREE.Vector3(x, GH - 0.04, G2 - 0.25), new THREE.Vector3(x, 0.38, 3.6)]); }); }
    ph.forEach((o, i) => W.push(sag(new THREE.Vector3(1.25 + (i - 1) * 0.12, 0.5, 1.44), new THREE.Vector3((BAYS[0] + BAYS[1]) / 2 + o, GH - 0.04, G1), 0.03, 10)));
    const wm = merger(); W.forEach(pts => wm.geo(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), pts.length * 2, 0.0025, 4, false), M.galv)); wm.flush(group); }
  // floodlight masts
  [[SX0 - 0.1, SZ1 + 0.05], [3.7, SZ1 + 0.05], [-6.0, 4.0], [-10.3, -3.2], [-5.2, -6.9], [3.4, -6.6]].forEach(([x, z], i) => { const h = i < 2 ? 1.1 : 1.6;
    mg.add(new THREE.CylinderGeometry(0.012, 0.022, h, 8), M.galv, x, h / 2, z); mg.add(new THREE.TorusGeometry(0.07, 0.008, 6, 16), M.galv, x, h, z, PI / 2, 0, 0);
    for (let k = 0; k < 6; k++) { const a = k / 6 * PI * 2; (i < 2 ? lampW : lampS)(x + Math.cos(a) * 0.07, h + 0.01, z + Math.sin(a) * 0.07, 0.2); } });

  /* ---------- small buildings: workshop, admin with car park ---------- */
  boxB(-4.4, -2.9, 0, 0.42, 3.9, 4.7, skin(10, 2, "#9aa3ab", 0.55)); boxB(-4.42, -2.88, 0.42, 0.45, 3.88, 4.72, M.steelD);
  boxB(7.2, 9.0, 0, 0.36, 3.3, 4.6, skin(12, 3, "#b7b2a8", 0.7)); boxB(7.18, 9.02, 0.36, 0.39, 3.28, 4.62, M.steelD);
  { const cars = []; for (let i = 0; i < 14; i++) if (rnd() < 0.75) cars.push([7.25 + i * 0.12, 0.018, 2.95, 1, 0, rnd() < 0.5 ? 0 : PI, 0]); const cg = new THREE.BoxGeometry(0.045, 0.028, 0.085); const cm = dots(cg, std({ color: 0x5a6068, metalness: 0.6, roughness: 0.35 }), cars, group); const c = new THREE.Color(); cars.forEach((_, i) => { c.setHSL(rnd(), 0.15 + rnd() * 0.3, 0.2 + rnd() * 0.35); cm.setColorAt(i, c); }); }
  [[7.4, 3.0], [8.8, 3.0], [-3.6, 4.85]].forEach(([x, z]) => { mg.add(new THREE.CylinderGeometry(0.005, 0.007, 0.3, 5), M.galv, x, 0.15, z); lampW(x, 0.31, z, 0.18); });

  mg.flush(group);
  const LH = halos(LAMPS, group); LH.mat.uniforms.uK.value = 1.0;
  dots(new THREE.SphereGeometry(0.008, 6, 4), LITE.warm, LAMPS.filter(l => !l[8]).map(l => [l[0], l[1], l[2]]), group);

  function update(st) {
    const t = st.RM ? 20 : st.tt, sr = group.userData.sr; if (sr) sr.userData.wheel.rotation.z = st.RM ? 0 : -t * 0.8;
    for (let i = 0; i < SMK.n; i++) { const s = SMS[i], a = ((t / 30) + s[0]) % 1; SMK.P[i * 3] = CX + a * 3.2 + Math.cos(s[1]) * 0.08; SMK.P[i * 3 + 1] = CH + 0.1 + a * 2.6; SMK.P[i * 3 + 2] = CZ + a * 1.1 + Math.sin(s[1]) * 0.08;
      SMK.S[i] = 0.32 + a * 1.8; SMK.A[i] = Math.min(1, a / 0.05) * Math.pow(1 - a, 1.6) * 0.22; }
    SMK.up();
  }
  return { group, update };
}
