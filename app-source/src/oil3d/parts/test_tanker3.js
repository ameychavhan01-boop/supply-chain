import { harness } from "./harness.js";
import { buildTanker } from "./tanker.js";
harness(ctx => { const THREE = ctx.THREE, g = new THREE.Group();
  const a = buildTanker(ctx, { wake: true, laden: 1, seed: 1 }), b = buildTanker(ctx, { wake: false, laden: 0, seed: 4 });
  b.group.position.set(-1, 0, -3.2); g.add(a.group, b.group); return { group: g, update(st) { a.update(st); b.update(st); } }; },
  [ { pos: [3.5, 2.2, 6.5], look: [-0.5, 0, -1.5], fov: 40 } ]);
