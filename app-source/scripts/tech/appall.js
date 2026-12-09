// usage: node appall.js clean.json app_out.json
// Run the APP's own code (tech.js) for every stock: divergences, ◆ key-level counts, zones
const fs = require("fs"), vm = require("vm"), path = require("path");
const code = fs.readFileSync(path.join(__dirname, "..", "..", "src", "tech", "tech.js"), "utf8");
const ctx = { ST: {}, window: {}, Math, Date, JSON, Int32Array, Float64Array, isNaN, isFinite, String, Number, Object, Array, Promise, console, Infinity, NaN };
vm.createContext(ctx); const TC = vm.runInContext(code + ";TC", ctx);
const clean = JSON.parse(fs.readFileSync(process.argv[2], "utf8"));
function rec(s) {
  const r = clean[s], n = r.length, R = { s, n: s, k: "s", t: new Int32Array(n), o: new Int32Array(n), h: new Int32Array(n), l: new Int32Array(n), c: new Int32Array(n), v: new Int32Array(n) };
  r.forEach((x, i) => { R.t[i] = x[0] / 60; R.o[i] = Math.round(x[1] * 100); R.h[i] = Math.round(x[2] * 100); R.l[i] = Math.round(x[3] * 100); R.c[i] = Math.round(x[4] * 100); R.v[i] = x[5]; });
  return R;
}
const out = {}; let t0 = Date.now(), slow = 0;
for (const s of Object.keys(clean)) {
  if (s.startsWith("NIFTY")) continue;
  const R = rec(s), a = Date.now();
  const M = TC._srm(R);
  const o = { zones: M.zones.map(z => [z.lab, z.lo, z.hi, z.n, z.sc]) };
  for (const tf of [5, 15, 60]) {
    const S = TC._series(R, tf), r = TC._rsi(S.c, 14), dv = TC._lvl(TC._divs(S, r), S, M);
    o[tf] = dv.map(d => [d.k, d.a, d.b, d.lv]);
  }
  slow = Math.max(slow, Date.now() - a);
  out[s] = o;
}
fs.writeFileSync(process.argv[3], JSON.stringify(out));
console.log("app done:", Object.keys(out).length, "stocks in", Date.now() - t0, "ms; slowest stock (zones + 3 timeframes)", slow, "ms");
