# Futuristic 2 — the "All chains" dot film

Settings › General › Chains look › **Futuristic 2** (`ST.set.chLook = "future2"`). The app loads `film2.js` only when
this look opens All chains (module `CF2` in app.js). Inside a chain it behaves like Futuristic 1 (Levels view).

- One swipe / wheel flick / arrow key = the next chain. The picture bursts into dots that rush back as the next chain,
  then the swipe dots cross-fade into the resting dot picture. The chain name breaks into the same dots.
- Every scene is drawn by code and made only of dots (no images, no solid shapes). Only "EQ" lettering, no brands.
- Hologram scan line every 9 s, living dots (shimmer + rising dust), depth haze, cinematic vignette + grain.
- Scenes are built only when needed (the one on screen + its neighbours, at most 5 kept) and far ones are freed.

## Files
- `engine.js` — the film (`mount(root, options)` → `{ go, replay, destroy, ... }`), sky, swipe dots, name dots, camera.
- `kit.js` — the dot drawing kit (`Scn`, `Bag`, flows, plumes, helpers). Lines become dotted lines, windows dot clusters.
- `scenes/props.js` — shared parts (buildings, city, pylons, wind turbines, tanks, gears, cranes, containers, car, plane, waves, cloth…).
- `scenes/<chain id>.js` — one scene per chain; `scenes/all.js` maps chain id → scene + the short items line under the name.
- `scenes/generic.js` — fallback tower for a chain that has no scene yet (so a new chain never breaks the film).
- `film2.css` — appended to style.css by build.py. Fonts: `app-source/assets/fonts/oswald-*.woff2` (SIL OFL, licence beside them).

## Rebuild after editing
1. In any empty folder: `npm i three@0.160.0 esbuild@0.20.2`
2. Link it here: `ln -s <that folder>/node_modules app-source/src/film2/node_modules` (ignored by git)
3. `app-source/src/film2/build.sh` → writes `film2.min.js`
4. `python3 app-source/build.py` (copies it to the site root as `film2.js`), bump the cache name in build.py.

## Adding a scene for a new chain
Copy a similar scene, give it the chain id, add it to `scenes/all.js` with an items line. Keep the hero right of
centre (the name sits on the left; on phones the picture is on top), and use `dotW/lineW` weights to make the hero
brighter than the background. Camera: `s.cam = { t, yaw, pitch, dist, distP, tP }` (P = phone).
