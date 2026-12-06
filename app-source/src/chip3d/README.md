# 3D chip (Chips scene of the Futuristic "All chains" film)

- `chip3d.src.js` = the source (three.js). `chip3d.min.js` = the bundled file the app uses. build.py copies it to the site root as `chip3d.js`; the app loads it only when the Futuristic film opens.
- To rebuild after editing the source (in any empty folder):
  1. `npm i three@0.160.0 esbuild@0.20.2`
  2. copy `chip3d.src.js` there, then `npx esbuild chip3d.src.js --bundle --minify --format=iife --outfile=chip3d.min.js`
  3. copy `chip3d.min.js` back here (keep the licence line at the top), run `python3 app-source/build.py`, bump the cache name.
- API: `CHIP3D.create(canvas)` -> `{ size(w, h, wide), frame(u, now), dispose() }`. `u` = page position of the Chips scene: -1 coming in, 0 closed, 1 half open, 2 fully open, 3 gone.
- Original design: "EQ" lid, no real brand logos.
