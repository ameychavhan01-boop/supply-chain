/* Loads the app's REAL Screener data (app-source/src/learnx/bsdata.js) and gives the same formulas as Balance sheet school (bs.js).
   Every number in the video comes from here — nothing typed by hand. */
const path = require("path");
global.window = global.window || {};
require(path.join(__dirname, "../../app-source/src/learnx/bsdata.js"));
const B = window.SC_BS, CO = {};
B.co.forEach(c => CO[c.id] = c);
const FIN = { bank: 1, nbfc: 1, insurance: 1 };
const last = c => c.y.length - 2; // last March column (final column is Sep 2026)
const yi = (c, y) => { const i = c.y.indexOf(y); if (i < 0) throw new Error("no year " + y + " for " + c.id); return i; };
function v(c, r, i) { const b = c.bs; if (r === "nw") return b.eq[i] + b.res[i]; if (r === "dep") return b.dep ? b.dep[i] : 0; if (b[r]) return b[r][i]; return c.pl[r] ? c.pl[r][i] : null; }
const M = {
  de: (c, i) => FIN[c.ty] ? null : v(c, "bor", i) / v(c, "nw", i),
  lev: (c, i) => v(c, "tot", i) / v(c, "nw", i),
  roe: (c, i) => { const np = v(c, "np", i); return np == null || i < 1 ? null : np / ((v(c, "nw", i) + v(c, "nw", i - 1)) / 2) * 100; },
  roa: (c, i) => { const np = v(c, "np", i); return np == null || i < 1 ? null : np / ((v(c, "tot", i) + v(c, "tot", i - 1)) / 2) * 100; },
  at: (c, i) => FIN[c.ty] ? null : v(c, "sales", i) / v(c, "tot", i),
  cfonp: (c, i) => { if (FIN[c.ty]) return null; const a = v(c, "cfo", i), b = v(c, "np", i); return a == null || b == null ? null : a / b; },
  cw: (c, i) => v(c, "cwip", i) / (v(c, "fa", i) + v(c, "cwip", i)) * 100,
  sh: (c, i) => v(c, "eq", i) / c.fv,
  bv: (c, i) => v(c, "nw", i) / (v(c, "eq", i) / c.fv),
  ret: (c, i) => { const np = v(c, "np", i); if (np == null || v(c, "eq", i) !== v(c, "eq", i - 1)) return null; return (v(c, "res", i) - v(c, "res", i - 1)) / np * 100; },
};
const val = (m, c, i) => { const x = M[m](c, i); return x == null || !isFinite(x) ? null : x; };
module.exports = { B, CO, FIN, last, yi, v, val };
