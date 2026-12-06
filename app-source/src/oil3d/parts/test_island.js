import { harness } from "./harness.js";
import { buildIsland } from "./island.js";
harness(ctx => {
  const I = buildIsland(ctx);
  const { THREE } = ctx;
  const ph = new THREE.Mesh(new THREE.BoxGeometry(5.0, 0.4, 0.8), new THREE.MeshStandardMaterial({ color: 0x15171a, roughness: 0.7 }));
  ph.position.copy(I.berth.pos); ph.position.y = 0.1; ph.rotation.y = I.berth.rotY; ph.castShadow = ph.receiveShadow = true; I.group.add(ph);
  return I;
}, [
  { pos: [0, 3.0, 6.2], look: [0, 0, 0], fov: 34 },
  { pos: [-4.5, 6.5, 10], look: [0, 0, 0], fov: 30 },
  { pos: [-1.5, 1.0, 3.0], look: [0, 0.2, 0], fov: 40 },
  { pos: [3.4, 0.35, 1.2], look: [1.2, 0.05, 1.5], fov: 42 },
  { pos: [1.9, 0.55, 1.95], look: [0.5, 0.15, 2.4], fov: 42 },
  { pos: [-3.6, 1.6, -3.4], look: [0, 0, 0], fov: 38 }
]);
