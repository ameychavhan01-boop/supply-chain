import { harness } from "./harness.js";
import { buildRig } from "./rig.js";
const DY0 = 1.25, WZ = 0.612;
harness(ctx => buildRig(ctx), [
  { pos: [-0.18, DY0 + 0.13, WZ + 0.32], look: [0.1, DY0 + 0.45, WZ - 0.15], fov: 55 },
  { pos: [-0.25, DY0 + 0.1, WZ + 0.4], look: [0, DY0 + 1.2, WZ], fov: 55 },
  { pos: [-0.9, 1.7, 2.0], look: [0, 1.2, 0.3], fov: 42 },
  { pos: [-3.2, 1.6, 3.4], look: [0, 1.0, 0], fov: 34 },
  { pos: [-6.5, 5.0, 7.0], look: [0, 0.6, -0.4], fov: 30 },
  { pos: [-1.75, 2.05, 0.25], look: [-1.1, 1.74, -0.5], fov: 45 },
  { pos: [-1.6, 0.15, 2.2], look: [0, 0.2, 0], fov: 40 },
  { pos: [3.2, 1.9, 2.6], look: [0.3, 1.2, -0.2], fov: 36 },
  { pos: [-0.28, DY0 + 0.24, WZ + 0.36], look: [0.05, DY0 + 0.02, WZ - 0.05], fov: 55 }
], { st: { dp: 0.5, or: 0, k: 1 } });
