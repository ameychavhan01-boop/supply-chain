import { harness } from "./harness.js";
import { buildTanker } from "./tanker.js";
harness(ctx => buildTanker(ctx, { wake: false, laden: 0, seed: 4 }), [
  { pos: [5.5, 1.0, 0], look: [0, 0.25, 0], fov: 34 },
  { pos: [1.5, 0.9, 4.2], look: [-0.3, 0.25, 0], fov: 34 },
  { pos: [-3.6, 0.35, 1.5], look: [-2.2, 0.05, 0], fov: 36 }
]);
