/* TURBINE HALL: steel building (columns, roof trusses, crane runway, clerestory glass), the operating floor,
   the steam turbine set (HP, IP, 2 LP, generator, exciter) along x at the shaft height P.AXY.
   LP1 has a glass hood: the rotor with its blade rows spins inside. Overhead crane, big steam pipes, lamps,
   the open loading door at +x with a landing and stairs. Inside "EQ" sign above the door (the only text). */
import * as THREE from "three";
import { P } from "./kit.js";

export function buildHall(ctx) {
  const { std, phys, basic, members, merger, dots, halos, beam, M, LITE, CV, rnd, reseed, keep, eqT, tubeG } = ctx;
  const group = new THREE.Group(); reseed(202);
  const H = P.HALL, X0 = H.x0, X1 = H.x1, Z0 = H.z0, Z1 = H.z1, D = H.deck, E = H.roof, RID = E + 0.1, AY = P.AXY, LX = X1 - X0;
  const mg = merger();
  const PI = Math.PI;
  const uvScale = (g, su, sv) => { const u = g.attributes.uv; for (let i = 0; i < u.count; i++) u.setXY(i, u.getX(i) * su, u.getY(i) * sv); return g; };

  /* ---------- materials ---------- */
  const extT = CV(1024, 256, (g, w, h) => { // long wall outside: 5 units x 0.95 units (ground to the glass)
    g.fillStyle = "#8c98a4"; g.fillRect(0, 0, w, h);
    for (let x = 0; x < w; x += 6) { g.fillStyle = "rgba(0,0,0,.17)"; g.fillRect(x, 0, 1.5, h); g.fillStyle = "rgba(255,255,255,.07)"; g.fillRect(x + 2.5, 0, 1, h); }
    const yD = (0.95 - 0.5) / 0.95 * h; g.fillStyle = "#4f5a66"; g.fillRect(0, yD - 4, w, 8); g.fillStyle = "#B9F12F"; g.fillRect(0, 6, w, 3);
    for (let x = 0; x < w; x += 205) { g.fillStyle = "rgba(0,0,0,.25)"; g.fillRect(x, 0, 4, h); }
    for (let i = 0; i < 12; i++) { const x = 30 + i * 82; g.fillStyle = "#151a20"; g.fillRect(x, h - 72, 46, 26); g.fillRect(x, yD - 46, 46, 24); }
    for (let i = 0; i < 900; i++) { g.fillStyle = rnd() < 0.5 ? "rgba(0,0,0,.06)" : "rgba(255,255,255,.04)"; g.fillRect(rnd() * w, rnd() * h, 1, 4 + rnd() * 14); }
    g.fillStyle = "rgba(0,0,0,.25)"; g.fillRect(0, h - 10, w, 10);
  }, true);
  const extE = CV(1024, 256, (g, w, h) => { g.fillStyle = "#000"; g.fillRect(0, 0, w, h); const yD = (0.95 - 0.5) / 0.95 * h;
    for (let i = 0; i < 12; i++) { const x = 30 + i * 82; if (rnd() < 0.8) { g.fillStyle = rnd() < 0.75 ? "#ffcf8a" : "#cfe2ff"; g.fillRect(x + 2, h - 70, 42, 22); } if (rnd() < 0.7) { g.fillStyle = "#ffd9a0"; g.fillRect(x + 2, yD - 44, 42, 20); } } }, true);
  const extM = std({ map: extT, emissiveMap: extE, emissive: 0xffffff, emissiveIntensity: 1.4, roughness: 0.55, metalness: 0.35 });
  const cladT = ctx.clad(256, 256, "#8c98a4"); cladT.wrapS = cladT.wrapT = THREE.RepeatWrapping;
  const cladM = std({ map: cladT, roughness: 0.55, metalness: 0.35 });
  const inT = ctx.clad(256, 256, "#b9c0c7"); inT.wrapS = inT.wrapT = THREE.RepeatWrapping;
  const inM = std({ map: inT, roughness: 0.7, metalness: 0.2 });
  const roofT = ctx.clad(256, 256, "#4a525b"); roofT.wrapS = roofT.wrapT = THREE.RepeatWrapping;
  const roofM = std({ map: roofT, roughness: 0.6, metalness: 0.5 });
  const roofI = std({ map: inT, color: 0x8f969d, roughness: 0.8, metalness: 0.2 });
  const colM = std({ color: 0x4f6378, metalness: 0.45, roughness: 0.45 });
  const casM = std({ color: 0xa3b0bc, metalness: 0.3, roughness: 0.52 });
  const casD = std({ color: 0x6d7a86, metalness: 0.4, roughness: 0.45 });
  const genM = std({ color: 0x1d3a5c, metalness: 0.4, roughness: 0.45 });
  const shaftM = std({ color: 0xdfe4e8, metalness: 1.0, roughness: 0.16 });
  const bladeM = std({ color: 0xd7dce1, metalness: 1.0, roughness: 0.22, side: THREE.DoubleSide });
  const yelM = M.yellow, darkM = std({ color: 0x0c0e11, roughness: 0.9 });
  // clerestory = frosted (translucent) panels, like real turbine halls: soft dusk glow, nothing thin seen through it (no shimmer)
  const frostM = std({ color: 0x3a4a66, roughness: 0.55, metalness: 0, transparent: true, opacity: 0.9, side: THREE.DoubleSide, emissive: 0x30466e, emissiveIntensity: 0.55, envMapIntensity: 0.4 });
  const glassH = phys({ color: 0xbcd6ee, metalness: 0, roughness: 0.06, transparent: true, opacity: 0.09, depthWrite: false, side: THREE.DoubleSide, envMapIntensity: 0.8 });
  const floorT = CV(2048, 656, (g, w, h) => { // operating floor: 5 x 1.6 units
    const u = w / LX; g.fillStyle = "#6a7075"; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 6000; i++) { g.fillStyle = rnd() < 0.5 ? "rgba(0,0,0,.05)" : "rgba(255,255,255,.035)"; const s = 4 + rnd() * 30; g.fillRect(rnd() * w, rnd() * h, s, s * 0.6); }
    const Zp = z => (z - Z0) / (Z1 - Z0) * h, Xp = x => (x - X0) * u;
    // green walkways along both walls
    g.fillStyle = "#34483f"; g.fillRect(0, Zp(0.44), w, Zp(0.74) - Zp(0.44)); g.fillRect(0, Zp(-0.74), w, Zp(-0.44) - Zp(-0.74));
    g.fillStyle = "#e0b31c"; [0.44, 0.74, -0.44, -0.74].forEach(z => g.fillRect(0, Zp(z) - 3, w, 6));
    // laydown bay near the door
    g.strokeStyle = "#e0b31c"; g.lineWidth = 6; g.setLineDash([26, 18]); g.strokeRect(Xp(1.95), Zp(-0.36), Xp(2.42) - Xp(1.95), Zp(0.36) - Zp(-0.36)); g.setLineDash([]);
    for (let x = Xp(1.97); x < Xp(2.4); x += 34) { g.fillStyle = "rgba(224,179,28,.5)"; g.beginPath(); g.moveTo(x, Zp(-0.34)); g.lineTo(x + 18, Zp(-0.34)); g.lineTo(x + 18 + 60, Zp(0.34)); g.lineTo(x + 60, Zp(0.34)); g.fill(); }
    // hatch plates
    for (let i = 0; i < 9; i++) { const x = Xp(-2.3 + i * 0.52), z = Zp(i % 2 ? 0.5 : -0.62); g.fillStyle = "#575d62"; g.fillRect(x, z, 70, 46); g.strokeStyle = "rgba(0,0,0,.5)"; g.lineWidth = 2; g.strokeRect(x, z, 70, 46);
      for (let a = 0; a < 70; a += 7) for (let b = 0; b < 46; b += 7) { g.fillStyle = "rgba(255,255,255,.08)"; g.fillRect(x + a + 2, z + b + 2, 3, 1.5); } }
    // tile joints
    g.strokeStyle = "rgba(0,0,0,.18)"; g.lineWidth = 1.5; for (let x = 0; x < w; x += u * 0.25) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); }
  }, true);
  const floorM = std({ map: floorT, roughness: 0.3, metalness: 0.0, envMapIntensity: 0.8 });

  /* ---------- floor (with the dark opening the turbine sits in) ---------- */
  const OX0 = -2.17, OX1 = 1.8, OZ = 0.37;
  const floorRect = (x0, x1, z0, z1) => { const g = new THREE.PlaneGeometry(x1 - x0, z1 - z0); g.rotateX(-PI / 2); g.translate((x0 + x1) / 2, D, (z0 + z1) / 2);
    const p = g.attributes.position, uv = g.attributes.uv; for (let i = 0; i < p.count; i++) uv.setXY(i, (p.getX(i) - X0) / LX, 1 - (p.getZ(i) - Z0) / (Z1 - Z0)); mg.geo(g, floorM); };
  floorRect(X0, X1, OZ, Z1); floorRect(X0, X1, Z0, -OZ); floorRect(X0, OX0, -OZ, OZ); floorRect(OX1, X1, -OZ, OZ);
  mg.add(new THREE.BoxGeometry(LX, 0.04, Z1 - Z0), M.concDark, 0, D - 0.022, 0);
  // the pit under the turbine: dark walls + floor
  { const pd = 0.16; mg.add(new THREE.PlaneGeometry(OX1 - OX0, 2 * OZ), darkM, (OX0 + OX1) / 2, D - pd, 0, -PI / 2);
    [[OZ, PI], [-OZ, 0]].forEach(z => mg.add(new THREE.PlaneGeometry(OX1 - OX0, pd), M.concDark, (OX0 + OX1) / 2, D - pd / 2, z[0], 0, z[1], 0));
    [[OX0, PI / 2], [OX1, -PI / 2]].forEach(x => mg.add(new THREE.PlaneGeometry(2 * OZ, pd), M.concDark, x[0], D - pd / 2, 0, 0, x[1], 0));
    // kerb with yellow edge
    [[OZ], [-OZ]].forEach(z => mg.add(new THREE.BoxGeometry(OX1 - OX0, 0.008, 0.012), yelM, (OX0 + OX1) / 2, D + 0.004, z[0] + Math.sign(z[0]) * 0.006));
  }
  // railings around the opening (yellow): posts + top + mid rails
  { const L = [], ry = [0.046, 0.024];
    [OZ + 0.012, -OZ - 0.012].forEach(z => { for (let x = OX0 + 0.04; x < OX1; x += 0.2) L.push([[x, D, z], [x, D + ry[0], z], 0.0028]); ry.forEach(y => L.push([[OX0 + 0.04, D + y, z], [OX1 - 0.04, D + y, z], 0.0024])); });
    [OX0 - 0.012].forEach(x => { for (let z = -OZ; z <= OZ + 0.01; z += 0.185) L.push([[x, D, z], [x, D + ry[0], z], 0.0028]); ry.forEach(y => L.push([[x, D + y, -OZ], [x, D + y, OZ], 0.0024])); });
    group.add(members(L, yelM, 0.003, null, 6)); }

  /* ---------- walls ---------- */
  const GL0 = 0.95, GL1 = 1.32;
  [[Z1, 0], [Z0, PI]].forEach(([z, ry]) => {
    const s = Math.sign(z);
    // outside (ground to the glass): textured with small lit windows
    const g = new THREE.PlaneGeometry(LX, GL0); mg.add(g, extM, 0, GL0 / 2, z + s * 0.012, 0, ry, 0);
    mg.add(uvScale(new THREE.PlaneGeometry(LX, E - GL1), 10, 0.25), cladM, 0, (GL1 + E) / 2, z + s * 0.012, 0, ry, 0);
    // inside (operating floor to the glass) + above the glass
    mg.add(uvScale(new THREE.PlaneGeometry(LX, GL0 - D), 10, 0.9), inM, 0, (D + GL0) / 2, z - s * 0.012, 0, ry + PI, 0);
    mg.add(uvScale(new THREE.PlaneGeometry(LX, E - GL1 + 0.02), 10, 0.25), inM, 0, (GL1 + E) / 2, z - s * 0.012, 0, ry + PI, 0);
    // dado (lower painted band inside)
    mg.add(new THREE.PlaneGeometry(LX, 0.09), colM, 0, D + 0.045, z - s * 0.0135, 0, ry + PI, 0);
    // the glass strip + mullions + sills
    const gl = new THREE.Mesh(new THREE.PlaneGeometry(LX, GL1 - GL0), frostM); gl.position.set(0, (GL0 + GL1) / 2, z); gl.renderOrder = 3; group.add(gl);
    for (let x = X0; x <= X1 + 1e-6; x += 0.25) mg.add(new THREE.BoxGeometry(0.014, GL1 - GL0, 0.03), colM, x, (GL0 + GL1) / 2, z);
    mg.add(new THREE.BoxGeometry(LX, 0.012, 0.035), colM, 0, (GL0 + GL1) / 2 + 0.03, z);
    mg.add(new THREE.BoxGeometry(LX, 0.018, 0.06), colM, 0, GL0, z); mg.add(new THREE.BoxGeometry(LX, 0.018, 0.05), colM, 0, GL1, z);
    // gutter + roof edge
    mg.add(new THREE.BoxGeometry(LX + 0.06, 0.03, 0.04), M.steelD, 0, E + 0.005, z + s * 0.03);
  });
  // end walls (gable): x0 solid, x1 with the big door
  const DZ = 0.42, DY = 1.12;
  function gable(hole) { const sh = new THREE.Shape(); sh.moveTo(Z0, 0); sh.lineTo(Z1, 0); sh.lineTo(Z1, E); sh.lineTo(0, RID); sh.lineTo(Z0, E); sh.lineTo(Z0, 0);
    if (hole) { const hp = new THREE.Path(); hp.moveTo(-DZ, D); hp.lineTo(-DZ, DY); hp.lineTo(DZ, DY); hp.lineTo(DZ, D); hp.lineTo(-DZ, D); sh.holes.push(hp); } return new THREE.ShapeGeometry(sh); }
  [[X0, false], [X1, true]].forEach(([x, hole]) => { const s = Math.sign(x);
    const go = gable(hole); const u = go.attributes.uv, p = go.attributes.position; for (let i = 0; i < p.count; i++) u.setXY(i, p.getX(i) * 2, p.getY(i) * 2);
    mg.add(go, cladM, x + s * 0.012, 0, 0, 0, s > 0 ? PI / 2 : -PI / 2, 0);
    const gi = gable(hole); const u2 = gi.attributes.uv, p2 = gi.attributes.position; for (let i = 0; i < p2.count; i++) u2.setXY(i, p2.getX(i) * 2, p2.getY(i) * 2);
    mg.add(gi, inM, x - s * 0.012, 0, 0, 0, s > 0 ? -PI / 2 : PI / 2, 0);
  });
  // door frame, rolled-up shutter drum, side guides
  mg.add(new THREE.BoxGeometry(0.05, 0.035, 2 * DZ + 0.08), yelM, X1, DY + 0.017, 0);
  [-1, 1].forEach(s => mg.add(new THREE.BoxGeometry(0.05, DY - D, 0.04), yelM, X1, (D + DY) / 2, s * (DZ + 0.02)));
  { const dr = new THREE.CylinderGeometry(0.035, 0.035, 2 * DZ + 0.06, 20); dr.rotateX(PI / 2); mg.add(dr, M.steelD, X1 - 0.05, DY + 0.06, 0); }
  // EQ sign above the door (inside, lit) + a small one outside
  { const sg = new THREE.Mesh(new THREE.PlaneGeometry(0.42, 0.21), keep(new THREE.MeshBasicMaterial({ map: eqT, color: new THREE.Color(1.9, 1.9, 1.9) }))); sg.position.set(X1 - 0.024, 1.29, 0); sg.rotation.y = -PI / 2; group.add(sg);
    mg.add(new THREE.BoxGeometry(0.01, 0.23, 0.44), M.steelD, X1 - 0.012, 1.29, 0);
    const so = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.25), keep(new THREE.MeshBasicMaterial({ map: eqT, color: new THREE.Color(1.7, 1.7, 1.7) }))); so.position.set(X1 + 0.016, 1.27, 0); so.rotation.y = PI / 2; group.add(so); }

  /* ---------- roof ---------- */
  { const sl = Math.hypot(Z1, RID - E), ang = Math.atan2(RID - E, Z1);
    [[1], [-1]].forEach(([s]) => {
      mg.add(uvScale(new THREE.PlaneGeometry(LX + 0.08, sl + 0.04), 10, 1.6), roofM, 0, (E + RID) / 2 + 0.012, s * Z1 / 2, -PI / 2 + s * ang, 0, 0);
      mg.add(uvScale(new THREE.PlaneGeometry(LX, sl), 10, 1.6), roofI, 0, (E + RID) / 2 - 0.004, s * Z1 / 2, PI / 2 + s * ang, 0, PI);
    });
    // ridge vents
    for (let x = X0 + 0.4; x < X1; x += 0.6) mg.add(new THREE.BoxGeometry(0.3, 0.05, 0.12), M.steelD, x, RID + 0.03, 0);
  }

  /* ---------- steel frame inside: columns, crane runway, trusses, purlins ---------- */
  const CY = 1.16;
  for (let k = 0; k <= 10; k++) { const x = X0 + k * 0.5; [Z1 - 0.035, Z0 + 0.035].forEach(z => {
    const h = E - D, y = (E + D) / 2, xx = Math.min(X1 - 0.03, Math.max(X0 + 0.03, x));
    mg.add(new THREE.BoxGeometry(0.05, h, 0.008), colM, xx, y, z - 0.024); mg.add(new THREE.BoxGeometry(0.05, h, 0.008), colM, xx, y, z + 0.024); mg.add(new THREE.BoxGeometry(0.008, h, 0.05), colM, xx, y, z);
    mg.add(new THREE.BoxGeometry(0.05, 0.04, 0.06), colM, xx, CY - 0.05, z - Math.sign(z) * 0.03); // crane corbel
    mg.add(new THREE.BoxGeometry(0.07, 0.012, 0.07), M.steelD, xx, D + 0.006, z);                     // base plate
  }); }
  [Z1 - 0.065, Z0 + 0.065].forEach(z => { mg.add(new THREE.BoxGeometry(LX, 0.06, 0.035), colM, 0, CY, z); mg.add(new THREE.BoxGeometry(LX, 0.012, 0.012), M.steel, 0, CY + 0.036, z); });
  { const L = [], ty = z => E - 0.012 + (RID - E) * (1 - Math.abs(z) / Z1) - 0.012, BY = 1.37, n = 8;
    for (let k = 1; k <= 9; k++) { const x = X0 + k * 0.5; const zs = []; for (let i = 0; i <= n; i++) zs.push(Z0 + 0.03 + i * (Z1 - Z0 - 0.06) / n);
      L.push([[x, BY, zs[0]], [x, BY, zs[n]], 0.009]);
      for (let i = 0; i < n; i++) { L.push([[x, ty(zs[i]), zs[i]], [x, ty(zs[i + 1]), zs[i + 1]], 0.009]); L.push([[x, BY, zs[i]], [x, ty(zs[i]), zs[i]], 0.005]); L.push(i < n / 2 ? [[x, BY, zs[i]], [x, ty(zs[i + 1]), zs[i + 1]], 0.005] : [[x, ty(zs[i]), zs[i]], [x, BY, zs[i + 1]], 0.005]); }
      L.push([[x, BY, zs[n]], [x, ty(zs[n]), zs[n]], 0.005]); }
    for (let i = 0; i <= 8; i++) { const z = Z0 + 0.03 + i * (Z1 - Z0 - 0.06) / 8; L.push([[X0, ty(z) + 0.006, z], [X1, ty(z) + 0.006, z], 0.006]); }
    [-0.3, 0.3].forEach(z => L.push([[X0, BY, z], [X1, BY, z], 0.004]));
    for (let k = 0; k < 10; k += 3) { const x = X0 + k * 0.5; L.push([[x, BY, -0.3], [x + 0.5, ty(0), 0], 0.004]); L.push([[x, BY, 0.3], [x + 0.5, ty(0), 0], 0.004]); }
    group.add(members(L, colM, 0.006, "angle")); }

  /* ---------- lamps (high-bay) hanging from the trusses ---------- */
  const lampPts = [], reflM = std({ color: 0x2a2f35, metalness: 0.7, roughness: 0.3, side: THREE.DoubleSide });
  for (let k = 0; k < 10; k++) for (const z of [-0.36, 0.36]) { const x = X0 + 0.25 + k * 0.5, y = 1.3;
    mg.add(new THREE.CylinderGeometry(0.0025, 0.0025, 1.37 - y, 4), M.steelD, x, (1.37 + y) / 2 + 0.02, z);
    mg.add(new THREE.CylinderGeometry(0.018, 0.022, 0.03, 16), M.steelD, x, y + 0.012, z);
    mg.add(new THREE.CylinderGeometry(0.022, 0.045, 0.03, 20, 1, true), reflM, x, y - 0.012, z);
    lampPts.push([x, y - 0.022, z]); }
  { const dg = new THREE.CircleGeometry(0.04, 20); dg.rotateX(PI / 2); dots(dg, basic(3.2, 2.9, 2.5), lampPts, group);
    const h = halos(lampPts.map(p => [p[0], p[1] - 0.005, p[2], 0.16, 1, 0.9, 0.76]), group); h.mat.uniforms.uK.value = 0.5;
    lampPts.forEach((p, i) => { if (i % 2) return; beam(new THREE.Vector3(p[0], p[1], p[2]), new THREE.Vector3(p[0], D, p[2] * 0.9), 0.32, 0xffe6c4, 0.026, group); }); }

  /* ---------- the turbine set ---------- */
  const SPIN = new THREE.Group(); SPIN.position.set(0, AY, 0); group.add(SPIN);
  const sp = merger();
  const alongX = g => { g.rotateZ(-PI / 2); return g; };
  const barrel = (x0, x1, r, m) => { mg.add(alongX(new THREE.CylinderGeometry(r, r, x1 - x0, 48)), m, (x0 + x1) / 2, AY, 0); };
  const cone = (x, r0, r1, L, m) => { mg.add(alongX(new THREE.CylinderGeometry(r1, r0, Math.abs(L), 40)), m, x + L / 2, AY, 0); };
  const ring = (x, r, w, m) => { mg.add(alongX(new THREE.CylinderGeometry(r, r, w, 48)), m, x, AY, 0); };
  function flange(x0, x1, half) { // horizontal joint flange with bolts on both sides
    const pts = []; [-1, 1].forEach(s => { mg.add(new THREE.BoxGeometry(x1 - x0, 0.022, 0.03), casD, (x0 + x1) / 2, AY, s * (half + 0.012)); for (let x = x0 + 0.02; x < x1 - 0.01; x += 0.03) pts.push([x, AY + 0.013, s * (half + 0.014)]); });
    return pts; }
  const BOLTS = [];
  const roundCasing = (x0, x1, r, endR) => {
    barrel(x0 + 0.05, x1 - 0.05, r, casM); cone(x0 + 0.05, r, endR, -0.05, casM); cone(x1 - 0.05, r, endR, 0.05, casM);
    ring(x0 + 0.05, r + 0.006, 0.012, casD); ring(x1 - 0.05, r + 0.006, 0.012, casD); ring(x1 - 0.09, r + 0.003, 0.014, M.lime);
    BOLTS.push(...flange(x0 + 0.03, x1 - 0.03, r));
    mg.add(new THREE.BoxGeometry(x1 - x0 - 0.06, AY - D + 0.16, 2 * r * 0.9), casD, (x0 + x1) / 2, (AY + D - 0.16) / 2 - 0.02, 0); // lower half into the pit
  };
  // HP and IP
  roundCasing(-2.05, -1.6, 0.15, 0.07); roundCasing(-1.5, -1.0, 0.19, 0.08);
  // LP casing frame (lower box part + end walls) for both LPs
  const LPR = 0.3, LPS = [[-0.92, -0.24, true], [-0.14, 0.54, false]];
  LPS.forEach(([x0, x1, glass]) => { const xc = (x0 + x1) / 2, L = x1 - x0;
    mg.add(new THREE.BoxGeometry(L, AY - D + 0.16, 2 * LPR + 0.06), casD, xc, (AY + D - 0.16) / 2, 0);
    mg.add(new THREE.BoxGeometry(L + 0.02, 0.026, 2 * LPR + 0.1), casM, xc, AY, 0);                        // joint flange (wide)
    for (let x = x0 + 0.02; x < x1; x += 0.03) [-1, 1].forEach(s => BOLTS.push([x, AY + 0.016, s * (LPR + 0.04)]));
    mg.add(new THREE.BoxGeometry(L - 0.04, 0.012, 0.012), M.lime, xc, AY + 0.02, LPR + 0.05);
    [x0, x1].forEach(x => { // end walls: half discs + stiffeners
      const c = new THREE.CircleGeometry(LPR + 0.004, 40, 0, PI); c.rotateY(x < xc ? -PI / 2 : PI / 2); mg.add(c, glass ? casM : casM, x, AY, 0);
      for (let a = 0.25; a < PI; a += 0.32) mg.add(new THREE.BoxGeometry(0.03, LPR * 0.9, 0.014), casD, x + (x < xc ? -0.012 : 0.012), AY + Math.sin(a) * LPR * 0.48, Math.cos(a) * LPR * 0.48, -(a - PI / 2), 0, 0);
    });
    if (!glass) { // closed hood with manholes and a walkway rail on top
      const hg = new THREE.CylinderGeometry(LPR, LPR, L, 48, 1, true, PI, PI); mg.add(alongX(hg), casM, xc, AY, 0);
      for (let a = 0.5; a < PI; a += 0.55) mg.add(alongX(new THREE.CylinderGeometry(0.035, 0.035, 0.012, 20)), casD, xc + (a - 1.5) * 0.25, AY + Math.sin(a) * (LPR + 0.004), Math.cos(a) * (LPR + 0.004), a - PI / 2, 0, 0);
      for (let x = x0 + 0.06; x < x1; x += 0.11) mg.add(new THREE.TorusGeometry(LPR + 0.005, 0.006, 6, 48, PI), casD, x, AY, 0, 0, PI / 2, 0);
    } else { // glass hood with steel arches; inside: dark lower half, the rotor (spins)
      const hg = new THREE.Mesh(alongX(new THREE.CylinderGeometry(LPR, LPR, L, 64, 1, true, PI, PI)), glassH); hg.position.set(xc, AY, 0); hg.renderOrder = 3; group.add(hg);
      for (let x = x0 + 0.005; x <= x1; x += L / 6) mg.add(new THREE.TorusGeometry(LPR + 0.004, 0.009, 8, 48, PI), casD, x, AY, 0, 0, PI / 2, 0);
      mg.add(alongX(new THREE.CylinderGeometry(LPR - 0.002, LPR - 0.002, L, 48, 1, true, 0, PI)), std({ color: 0x0b0d10, metalness: 0.0, roughness: 0.85, side: THREE.BackSide, envMapIntensity: 0.15 }), xc, AY - 0.001, 0);
      [x0, x1].forEach(x => { const c = new THREE.Mesh(new THREE.CircleGeometry(LPR, 40, 0, PI).rotateY(x < xc ? -PI / 2 : PI / 2), glassH); c.position.set(x, AY, 0); group.add(c); });
      // rotor: shaft + discs + blade rows (double flow: steam enters in the middle and flows out both ways)
      sp.add(alongX(new THREE.CylinderGeometry(0.075, 0.075, L - 0.02, 32)), shaftM, xc, 0, 0);
      const bg = new THREE.BoxGeometry(1, 1, 0.08, 1, 8, 1); bg.translate(0, 0.5, 0);
      { const p = bg.attributes.position; for (let i = 0; i < p.count; i++) { const y = p.getY(i), a = 0.25 + y * 1.05, x = p.getX(i), z = p.getZ(i); p.setXYZ(i, x * Math.cos(a) - z * Math.sin(a), y, x * Math.sin(a) + z * Math.cos(a)); } bg.computeVertexNormals(); }
      const rows = [[0.045, 0.06], [0.09, 0.078], [0.14, 0.1], [0.195, 0.135], [0.255, 0.18]], NB = 44, inst = [];
      rows.forEach(([dx, len]) => [-1, 1].forEach(s => { const x = xc + s * dx; sp.add(alongX(new THREE.CylinderGeometry(0.095, 0.095, 0.022, 32)), shaftM, x, 0, 0);
        for (let b = 0; b < NB; b++) inst.push([x, len, b / NB * PI * 2 + dx * 9, s]); }));
      const BL = new THREE.InstancedMesh(bg, bladeM, inst.length), o = new THREE.Object3D(), q = new THREE.Object3D();
      inst.forEach((b, i) => { o.position.set(b[0], 0, 0); o.rotation.set(b[2], 0, 0); o.updateMatrix(); q.position.set(0, 0.092, 0); q.rotation.set(0, 0, 0); q.scale.set(0.024 + b[1] * 0.12, b[1], 0.06 * b[3]); q.updateMatrix(); o.matrix.multiply(q.matrix); BL.setMatrixAt(i, o.matrix); });
      BL.frustumCulled = false; SPIN.add(BL);
      // stationary guide vanes in the lower half (between the rotating rows)
      const SV = []; rows.forEach(([dx, len], k) => [-1, 1].forEach(s => { const x = xc + s * (dx + 0.024); for (let b = 0; b < NB / 2; b++) SV.push([x, len * 0.9, PI + 0.07 + b / (NB / 2) * (PI - 0.14), -s]); }));
      const SVM = new THREE.InstancedMesh(bg, std({ color: 0x9aa2aa, metalness: 0.9, roughness: 0.35, side: THREE.DoubleSide }), SV.length);
      SV.forEach((b, i) => { o.position.set(b[0], AY, 0); o.rotation.set(b[2], 0, 0); o.updateMatrix(); q.position.set(0, 0.1 + 0.0, 0); q.scale.set(0.02 + b[1] * 0.1, b[1], 0.05 * b[3]); q.updateMatrix(); o.matrix.multiply(q.matrix); SVM.setMatrixAt(i, o.matrix); });
      SVM.frustumCulled = false; group.add(SVM);
      // a cool light inside the glass hood
      const li = new THREE.PointLight(0xcfe3ff, 0.45, 0.6, 2); li.position.set(xc, AY + 0.22, 0.05); group.add(li);
      const rimP = []; for (let x = x0 + 0.04; x < x1; x += 0.04) [-1, 1].forEach(s => rimP.push([x, AY + 0.012, s * (LPR - 0.01)]));
      dots(new THREE.BoxGeometry(0.02, 0.004, 0.006), basic(0.9, 1.3, 1.8), rimP, group);
    }
  });
  // generator + exciter
  { const g0 = 0.68, g1 = 1.36, gr = 0.215;
    barrel(g0 + 0.05, g1 - 0.05, gr, genM); cone(g0 + 0.05, gr, 0.12, -0.05, genM); cone(g1 - 0.05, gr, 0.12, 0.05, genM);
    const ribM = std({ color: 0x173250, metalness: 0.5, roughness: 0.3 }); for (let x = g0 + 0.09; x < g1 - 0.06; x += 0.075) ring(x, gr + 0.007, 0.014, ribM);
    ring(g1 - 0.1, gr + 0.009, 0.016, M.lime);
    mg.add(new THREE.BoxGeometry(g1 - g0, AY - D + 0.16, 0.36), casD, (g0 + g1) / 2, (AY + D - 0.16) / 2 - 0.05, 0);
    [-0.1, 0.1].forEach((dx, i) => { const cx = (g0 + g1) / 2 + dx * 1.6; mg.add(new THREE.BoxGeometry(0.17, 0.07, 0.26), genM, cx, AY + gr + 0.02, 0); // coolers on top
      for (let z = -0.11; z <= 0.111; z += 0.022) mg.add(new THREE.BoxGeometry(0.15, 0.004, 0.006), M.steelD, cx, AY + gr + 0.056, z); });
    // EQ name plate on the generator side (faces the walkway)
    const pl = new THREE.Mesh(new THREE.PlaneGeometry(0.15, 0.075), keep(new THREE.MeshBasicMaterial({ map: eqT, color: new THREE.Color(1.15, 1.15, 1.15) }))); pl.position.set((g0 + g1) / 2 - 0.12, AY + 0.03, gr + 0.016); group.add(pl);
    mg.add(new THREE.BoxGeometry(0.17, 0.09, 0.02), M.steelD, (g0 + g1) / 2 - 0.12, AY + 0.03, gr + 0.004);
    // exciter
    barrel(1.46, 1.68, 0.095, std({ color: 0x5f6b77, metalness: 0.5, roughness: 0.35 })); cone(1.68, 0.095, 0.05, 0.03, M.steelD); ring(1.5, 0.1, 0.01, M.lime);
    mg.add(new THREE.BoxGeometry(0.26, AY - D + 0.1, 0.2), casD, 1.57, (AY + D - 0.1) / 2 - 0.03, 0);
  }
  // shaft between the casings + couplings (they spin, a lime mark shows the turning)
  { const cplM = std({ color: 0x8e979f, metalness: 0.9, roughness: 0.3 }); const gaps = [[-2.15, -2.05], [-1.6, -1.5], [-1.0, -0.92], [-0.24, -0.14], [0.54, 0.68], [1.36, 1.46], [1.71, 1.76]];
    gaps.forEach(([a, b]) => { const c = (a + b) / 2; sp.add(alongX(new THREE.CylinderGeometry(0.038, 0.038, b - a + 0.04, 24)), shaftM, c, 0, 0);
      if (b - a > 0.08) { sp.add(alongX(new THREE.CylinderGeometry(0.068, 0.068, 0.022, 32)), cplM, c, 0, 0);
        sp.add(new THREE.BoxGeometry(0.024, 0.02, 0.012), M.lime, c, 0.062, 0);
        for (let k = 0; k < 10; k++) { const a2 = k / 10 * PI * 2; sp.add(alongX(new THREE.CylinderGeometry(0.006, 0.006, 0.03, 8)), M.steelD, c, Math.cos(a2) * 0.052, Math.sin(a2) * 0.052); }
        // bearing pedestal
        mg.add(new THREE.BoxGeometry(b - a - 0.02, AY - D + 0.1, 0.26), casD, c, (AY + D - 0.1) / 2 - 0.04, 0);
        mg.add(alongX(new THREE.CylinderGeometry(0.062, 0.062, b - a - 0.035, 24, 1, false, 0, PI)), casM, c, AY + 0.001, 0, PI, 0, 0); } });
  }
  // main steam valves + pipes into the HP; crossover pipes from the IP over to both LPs
  { const pipeM = std({ color: 0xc6ccd1, metalness: 0.85, roughness: 0.3 });
    [[-1.97, -1], [-1.7, 1]].forEach(([vx, s]) => { const vz = -0.31;
      mg.add(new THREE.CylinderGeometry(0.065, 0.065, 0.22, 32), casM, vx, D + 0.12, vz); mg.add(new THREE.CylinderGeometry(0.07, 0.07, 0.02, 32), casD, vx, D + 0.23, vz);
      mg.add(new THREE.BoxGeometry(0.06, 0.08, 0.06), casD, vx, D + 0.28, vz); mg.add(new THREE.CylinderGeometry(0.018, 0.018, 0.1, 12), yelM, vx, D + 0.32, vz);
      mg.add(new THREE.CylinderGeometry(0.042, 0.042, 0.2, 20), pipeM, vx, D - 0.08, vz);
      mg.geo(tubeG([new THREE.Vector3(vx, D + 0.08, vz), new THREE.Vector3(vx + 0.02 * s, D + 0.12, vz * 0.8), new THREE.Vector3(-1.84 + s * 0.04, AY + 0.1, -0.15), new THREE.Vector3(-1.83 + s * 0.06, AY + 0.14, -0.04)], 0.032, 12), pipeM);
    });
    const ZO = [0.1, -0.1], tgt = [-0.58, 0.2], CY2 = 1.03;
    ZO.forEach((zo, i) => { const tx = tgt[i], tyy = AY + LPR - 0.01; const pts = [[-1.25, AY + 0.17, zo], [-1.25, 0.93, zo], [-1.22, CY2 - 0.02, zo], [-1.12, CY2, zo], [tx - 0.15, CY2, zo], [tx - 0.03, CY2 - 0.03, zo], [tx, CY2 - 0.12, zo], [tx, tyy, zo]].map(p => new THREE.Vector3(...p));
      mg.geo(tubeG(pts, 0.052, 18), pipeM);
      // bellows rings + hangers
      [[-1.25, 0.86, 0], [-0.98 + i * 0.3, CY2, 1], [tx, CY2 - 0.2, 0]].forEach(([x, y, hz]) => { const tg2 = new THREE.TorusGeometry(0.056, 0.006, 6, 24); if (hz) tg2.rotateY(PI / 2); else tg2.rotateX(PI / 2); for (let k = -1; k <= 1; k++) mg.add(tg2, casD, x + (hz ? k * 0.012 : 0), y + (hz ? 0 : k * 0.012), zo); });
      for (let x = -1.05; x < tx - 0.1; x += 0.28) mg.add(new THREE.CylinderGeometry(0.003, 0.003, 1.37 - CY2, 4), M.steelD, x, (1.37 + CY2) / 2, zo); });
    // lube oil pipes (yellow) along the pit
    [OZ - 0.03, -OZ + 0.03].forEach(z => { mg.add(alongX(new THREE.CylinderGeometry(0.008, 0.008, OX1 - OX0 - 0.1, 8)), yelM, (OX0 + OX1) / 2, D - 0.03, z); mg.add(alongX(new THREE.CylinderGeometry(0.006, 0.006, OX1 - OX0 - 0.1, 8)), M.steel, (OX0 + OX1) / 2, D - 0.055, z); });
  }
  dots(alongX(new THREE.CylinderGeometry(0.006, 0.006, 0.01, 6)).rotateZ(PI / 2), M.steelD, BOLTS, group);

  /* ---------- overhead crane (bridge + trolley + hook) ---------- */
  const CR = new THREE.Group(); group.add(CR); const crx = 0.15;
  { const cm = merger(), span = Z1 - Z0 - 0.1;
    [-0.075, 0.075].forEach(dx => { cm.add(new THREE.BoxGeometry(0.05, 0.085, span), yelM, crx + dx, CY + 0.09, 0); cm.add(new THREE.BoxGeometry(0.06, 0.008, span), yelM, crx + dx, CY + 0.136, 0); cm.add(new THREE.BoxGeometry(0.06, 0.008, span), yelM, crx + dx, CY + 0.046, 0); });
    [Z1 - 0.065, Z0 + 0.065].forEach(z => { cm.add(new THREE.BoxGeometry(0.34, 0.06, 0.05), yelM, crx, CY + 0.07, z); [-0.13, 0.13].forEach(dx => cm.add(new THREE.CylinderGeometry(0.018, 0.018, 0.03, 16).rotateX(PI / 2), M.steelD, crx + dx, CY + 0.05, z)); });
    // walkway + handrail on the bridge
    cm.add(new THREE.BoxGeometry(0.06, 0.006, span), M.steelD, crx + 0.12, CY + 0.06, 0);
    // trolley with two hoist drums
    cm.add(new THREE.BoxGeometry(0.22, 0.05, 0.18), yelM, crx, CY + 0.165, -0.05); [-0.04, 0.04].forEach(dx => cm.add(new THREE.CylinderGeometry(0.025, 0.025, 0.14, 16).rotateX(PI / 2), M.steelD, crx + dx, CY + 0.2, -0.05));
    cm.add(new THREE.BoxGeometry(0.06, 0.04, 0.05), M.steelD, crx + 0.09, CY + 0.2, -0.05);
    // cab hanging at one end (lit window)
    cm.add(new THREE.BoxGeometry(0.09, 0.08, 0.08), yelM, crx + 0.04, CY + 0.0, Z0 + 0.16); cm.add(new THREE.BoxGeometry(0.092, 0.035, 0.07), basic(1.5, 1.15, 0.75), crx + 0.04, CY + 0.005, Z0 + 0.16);
    cm.flush(CR);
    // hook block (sways a little)
    const HK = new THREE.Group(); HK.position.set(crx, CY + 0.14, -0.05); CR.add(HK);
    const hm = merger(); [-0.012, 0.012].forEach(dx => [-0.012, 0.012].forEach(dz => hm.add(new THREE.CylinderGeometry(0.0015, 0.0015, 0.26, 4), M.steel, dx, -0.13, dz)));
    hm.add(new THREE.BoxGeometry(0.05, 0.05, 0.035), yelM, 0, -0.28, 0); hm.add(new THREE.TorusGeometry(0.016, 0.006, 8, 16, PI * 1.5), M.steelD, 0, -0.32, 0); hm.flush(HK);
    CR.userData.hk = HK;
    // amber warning lights on the crane
    const bl = halos([[crx + 0.1, CY + 0.15, Z1 - 0.1, 0.06, 1, 0.55, 0.1, 0.3, 1.1], [crx + 0.1, CY + 0.15, Z0 + 0.1, 0.06, 1, 0.55, 0.1, 0.8, 1.1]], group); bl.mat.uniforms.uK.value = 1.2;
  }

  /* ---------- details along the walls: cable trays, cabinets with indicator lights, hose reels, a stair ---------- */
  { [Z1 - 0.03, Z0 + 0.03].forEach(z => { mg.add(new THREE.BoxGeometry(LX, 0.006, 0.05), M.galv, 0, 0.9, z - Math.sign(z) * 0.03); mg.add(new THREE.BoxGeometry(LX, 0.018, 0.004), M.galv, 0, 0.91, z - Math.sign(z) * 0.054); });
    const ind = [];
    const cabM = std({ color: 0xc5cbd0, metalness: 0.3, roughness: 0.5 }); for (let i = 0; i < 9; i++) { const x = -1.6 + i * 0.13, z = Z0 + 0.06; mg.add(new THREE.BoxGeometry(0.11, 0.2, 0.06), cabM, x, D + 0.1, z); mg.add(new THREE.BoxGeometry(0.005, 0.18, 0.062), M.steelD, x + 0.055, D + 0.1, z);
      for (let k = 0; k < 4; k++) ind.push([x - 0.03 + k * 0.018, D + 0.17, z + 0.031, 1, 0, 0, 0, k]); }
    const ig = new THREE.BoxGeometry(0.008, 0.008, 0.002); [LITE.green, LITE.red, LITE.amber, LITE.green].forEach((m, k) => dots(ig, m, ind.filter(p => p[7] === k), group));
    for (let k = 1; k < 10; k += 2) { const x = X0 + k * 0.5 + 0.06; mg.add(new THREE.BoxGeometry(0.05, 0.07, 0.025), M.red, x, D + 0.16, Z1 - 0.07); mg.add(new THREE.CylinderGeometry(0.022, 0.022, 0.01, 16).rotateX(PI / 2), M.steelD, x, D + 0.16, Z1 - 0.084); }
    // two lube-oil tanks and a stair near the generator end (camera side)
    mg.add(new THREE.BoxGeometry(0.24, 0.12, 0.14), std({ color: 0x3a5f4a, metalness: 0.3, roughness: 0.5 }), 1.95, D + 0.06, Z1 - 0.18);
    for (let i = 0; i < 4; i++) mg.add(new THREE.CylinderGeometry(0.012, 0.012, 0.14, 10), M.steel, 1.85 + i * 0.06, D + 0.19, Z1 - 0.18);
  }

  /* ---------- outside the door: landing, railings, stairs down, lamp ---------- */
  { const LX0 = X1 + 0.012, LX1 = X1 + 0.62, LZ = 0.5;
    mg.add(new THREE.BoxGeometry(LX1 - LX0, 0.03, 2 * LZ), M.galv, (LX0 + LX1) / 2, D - 0.015, 0);
    const L = []; [[LX1, -LZ, LX1, LZ], [LX0, LZ, LX1, LZ], [LX0, -LZ, LX1 - 0.25, -LZ]].forEach(([a, b, c, d]) => { const n = Math.max(1, Math.round(Math.hypot(c - a, d - b) / 0.2)); for (let i = 0; i <= n; i++) L.push([[a + (c - a) * i / n, D, b + (d - b) * i / n], [a + (c - a) * i / n, D + 0.046, b + (d - b) * i / n], 0.0028]); [0.046, 0.024].forEach(y => L.push([[a, D + y, b], [c, D + y, d], 0.0024])); });
    group.add(members(L, yelM, 0.003, null, 6));
    // stair down along -z side
    for (let i = 0; i < 14; i++) { const t = i / 13; mg.add(new THREE.BoxGeometry(0.05, 0.006, 0.16), M.galv, LX1 - 0.3 + 0.0 - t * 0.0 + 0.0 + (1 - t) * 0.0 + (t * 0.55), D - 0.03 - t * (D - 0.03), -LZ - 0.08); }
    mg.add(new THREE.BoxGeometry(0.6, 0.012, 0.012), M.galv, LX1 - 0.3 + 0.275, D / 2, -LZ - 0.0, 0, 0, -Math.atan2(D, 0.55));
    [[LX0 + 0.08, 0.15], [LX1 - 0.08, 0.15]].forEach(([x]) => mg.add(new THREE.BoxGeometry(0.02, D, 0.02), M.steelD, x, D / 2 - 0.015, LZ - 0.02));
    mg.add(new THREE.BoxGeometry(0.02, D, 0.02), M.steelD, LX1 - 0.03, D / 2 - 0.015, -LZ + 0.02);
    const dl = [[X1 + 0.05, DY + 0.1, -0.3, 0.2, 1, 0.82, 0.6], [X1 + 0.05, DY + 0.1, 0.3, 0.2, 1, 0.82, 0.6]];
    dots(new THREE.BoxGeometry(0.05, 0.02, 0.03), LITE.warm, dl, group); const h = halos(dl, group); h.mat.uniforms.uK.value = 1.0;
  }

  mg.flush(group); sp.flush(SPIN);

  /* ---------- lights inside the hall (warm white) ---------- */
  const IL = [[-1.6, 1.2, 0.25], [0.0, 1.2, -0.1], [1.6, 1.2, 0.25]].map(p => { const l = new THREE.PointLight(0xffe1c2, 1.3, 2.6, 2); l.position.set(...p); group.add(l); return l; });
  const dl = new THREE.PointLight(0xffd7a8, 0.8, 1.6, 2); dl.position.set(X1 + 0.3, DY, 0); group.add(dl);

  function update(st) {
    SPIN.rotation.x = st.RM ? 0.4 : st.tt * 2.6;
    const hk = CR.userData.hk; hk.rotation.z = st.RM ? 0 : Math.sin(st.tt * 0.9) * 0.025; hk.rotation.x = st.RM ? 0 : Math.sin(st.tt * 0.7 + 1) * 0.02;
    const k = 0.35 + 0.65 * st.inside; IL.forEach(l => l.intensity = 1.3 * k);
  }
  return { group, update };
}
