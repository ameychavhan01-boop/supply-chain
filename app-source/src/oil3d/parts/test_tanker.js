import { harness } from "./harness.js";
import { buildTanker } from "./tanker.js";
harness(ctx => buildTanker(ctx, { wake: true, laden: 1, seed: 1 }), [
  { pos: [5.5, 1.0, 0], look: [0, 0.25, 0], fov: 34 },
  { pos: [2.5, 1.6, 4.5], look: [0, 0.2, 0], fov: 34 },
  { pos: [-6, 6, 9], look: [0, 0, 0], fov: 30 },
  { pos: [-0.75, 0.62, 1.05], look: [-1.8, 0.2, 0], fov: 36 },
  { pos: [-9.5, 2.8, 3.4], look: [-2.2, 0, 0], fov: 36 },
  { pos: [1.2, 0.5, 1.3], look: [2.2, 0.05, 0.1], fov: 36 }
]);
