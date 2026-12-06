# 3D Power scene (Power scene of the Futuristic "All chains" film)

- `power3d.src.js` = the core (blue hour sky + stars, fog, lights, camera flight, bloom, auto resolution).
  `parts/` = the big pieces, each in its own file — change one piece without touching the others:
  - `land.js` ground, fields, river + bridge, highway with moving cars, street lamps, trees, villages, far hills
  - `hall.js` turbine hall: building, operating floor, the turbine (glass cover + spinning blades), generator, crane, lamps, EQ signs
  - `cooling.js` the 2 cooling towers (EQ on the first), steam, red lights, floodlights
  - `plant.js` bunker bay, boiler house, ducts, chimney + smoke, coal yard + stacker-reclaimer, switchyard, workshop/admin
  - `line.js` the high-voltage line (lattice towers, glass insulators, wires), power pulses, city substation
  - `city.js` the city: buildings (one shader draws all windows), streets, street lights, parks, roof water tanks; lights up block by block
  - `kit.js` shared helpers, materials and layout numbers (`P`); `index.js` = which parts the core uses
- `power3d.min.js` = the bundled file the app uses. build.py copies it to the site root as `power3d.js`; the app loads it only when the Futuristic film opens.
- To rebuild after editing (in any empty folder):
  1. `npm i three@0.160.0 esbuild@0.20.2`
  2. copy `power3d.src.js` and the `parts/` folder there, then `npx esbuild power3d.src.js --bundle --minify --format=iife --outfile=power3d.min.js`
  3. put the licence line back at the top, copy `power3d.min.js` back here, run `python3 app-source/build.py`, bump the cache name.
- Pictures for checking: `node shot.js <tag> 1376 1032 '0,0.35,0.7,1'` (needs Playwright; writes `out/<tag>_<s>.png`, prints draw calls + errors).
  A free camera: `'[[x,y,z],[lookX,lookY,lookZ],fov]'`. `dbg.js` hides parts one by one to find a glare or flicker.
- API: `POWER3D.create(canvas)` -> `{ size(w, h, wide), frame(s, now), dispose() }`. `s` = flight position:
  < 0 coming in, 0 = inside the turbine hall, 1 = high view of the fully lit city, > 1 leaving.
  The app has 4 scroll stops for this scene (Amey, 6 Dec 2026): s = 0 (turbine hall), 0.35 (below the cooling towers),
  0.7 (beside a line tower, power pulses running to the dark city), 1 (city lit, block by block from the substation; lights start at s ≈ 0.74).
- Original design: the only text is "EQ". No real brand names, logos or flags.
- Flicker rule: never put two surfaces in the same place (z-fighting). The bunker bay stands 0.035 behind the hall wall for this reason.
