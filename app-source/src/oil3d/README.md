# 3D Oil & Gas scene (Oil & Gas scene of the Futuristic "All chains" film)

- `oil3d.src.js` = the core (night sky + moon, sea, camera flight, under-sea cut-away, flare, particles).
  `parts/` = the big pieces, each in its own file: `rig.js` (huge lit platform), `island.js` (oil tank island + jetty + surf),
  `tanker.js` (detailed tanker, used twice: parked at the jetty and sailing with a wake), `kit.js` (shared helpers + materials),
  `index.js` (which parts the core uses).
- `oil3d.min.js` = the bundled file the app uses. build.py copies it to the site root as `oil3d.js`; the app loads it only when the Futuristic film opens.
- To rebuild after editing (in any empty folder):
  1. `npm i three@0.160.0 esbuild@0.20.2`
  2. copy `oil3d.src.js` and the `parts/` folder there, then `npx esbuild oil3d.src.js --bundle --minify --format=iife --outfile=oil3d.min.js`
  3. put the licence line back at the top, copy `oil3d.min.js` back here, run `python3 app-source/build.py`, bump the cache name.
- Testing one part alone: `node parts/shot.js rig` (needs Playwright; renders `parts/test_rig.js` views to `parts/out/`).
- API: `OIL3D.create(canvas)` -> `{ size(w, h, wide), frame(s, now), dispose() }`. `s` = flight position:
  < 0 coming in, 0 = on the drill floor inside the rig, 1 = sea open and the oil risen, > 1 leaving.
  The app has 4 scroll stops for this scene (Amey, 6 Dec 2026): s = 0 (inside the rig), 0.4 (out over the sea), 0.7 (high view: rig, tank island, both tankers), 1 (cut-away: drill reaches the oil).
- Original design: the only text is the small "EQ" sign on the rig. No real brand names, logos or flags.
