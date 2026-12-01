/* Builds src/learn.js from app-source/learn/*.js (Learn > Sectors pages).
   Run: node app-source/scripts/learn/mklearn.js
   Checks: every {source} exists with an https link; every number-looking fact in text has a source chip;
   company tickers exist in the Nifty 500 list. Stops without writing if anything is wrong. */
"use strict";
const fs = require("fs"), path = require("path"), vm = require("vm");
const ROOT = path.resolve(__dirname, "..", ".."), DIR = path.join(ROOT, "learn");
const ERR = []; const fail = m => ERR.push(m);

/* The sector list (investor view). ready = page exists in learn/<id>.js */
const SECTORS = [
  ["banks", "Banks", "Finance", "box"], ["nbfc", "NBFCs (lenders that are not banks)", "Finance", "box"], ["insurance", "Insurance", "Finance", "check"],
  ["capmkt", "Capital markets (AMCs, exchanges, brokers)", "Finance", "compare"], ["it", "IT Services", "Technology", "phone"], ["telecom", "Telecom", "Technology", "phone"],
  ["auto", "Auto & Auto Parts", "Consumer", "car"], ["fmcg", "FMCG (daily-use products)", "Consumer", "cart"], ["retail", "Retail & Consumer durables", "Consumer", "cart"],
  ["pharma", "Pharma", "Health", "pill"], ["hospitals", "Hospitals & Diagnostics", "Health", "plus"], ["oilgas", "Oil & Gas", "Energy", "drop"],
  ["power", "Power & Utilities", "Energy", "bolt"], ["metals", "Metals & Mining", "Materials", "factory"], ["cement", "Cement", "Materials", "cube"],
  ["chem", "Chemicals", "Materials", "flask"], ["capgoods", "Capital goods & Engineering", "Industrials", "gear"], ["defence", "Defence", "Industrials", "star"],
  ["realty", "Real estate", "Industrials", "cube"], ["logistics", "Logistics & Transport", "Industrials", "routes"], ["agri", "Fertilisers & Agri", "Farm & Food", "leaf"],
  ["textile", "Textiles", "Materials", "thread"]
];

/* Topic pages (not sectors): shown as their own cards in Learn home */
const TOPICS = [["fraud", "Fraud & red-flag school", "Skills", "warn"]];

/* chains (for names) + Nifty 500 (Screener export) + latest prices (TradingView) */
const ctx = { window: {} }; vm.createContext(ctx); const SRC = path.join(ROOT, "src");
["data.js", "energy.js"].concat(fs.readdirSync(path.join(SRC, "chains")).filter(f => f.endsWith(".js")).sort().map(f => "chains/" + f)).forEach(f => vm.runInContext(fs.readFileSync(path.join(SRC, f), "utf8"), ctx));
const NAME = {}; Object.values(ctx.window.SC_CHAINS).forEach(ch => ch.nodes.forEach(n => { if (n.nse && !NAME[n.nse]) NAME[n.nse] = n.n.replace(/\s*\(.*\)$/, ""); }));
const N5 = {}; JSON.parse(fs.readFileSync(path.join(ROOT, "scripts", "chaingen", "nifty500_25nov2026.json"), "utf8")).forEach(x => { N5[x["NSE Code"]] = x; });
const pdir = path.join(ROOT, "research", "prices"); const pf = fs.existsSync(pdir) ? fs.readdirSync(pdir).filter(f => f.endsWith(".json")).sort() : [];
const PR = {}; let prDate = null; if (pf.length) { const d = JSON.parse(fs.readFileSync(path.join(pdir, pf[pf.length - 1]), "utf8")); prDate = d.date; d.rows.forEach(r => { PR[r.nse] = r; }); }
const num = v => { const x = parseFloat(v); return isFinite(x) ? x : null; };

const NUMRE = /(\d[\d,.]*\s?(%|lakh|crore|cr\b|bn|billion|million|units|times))|([₹$]\s?\d)/i;
function checkText(where, s, keys, allowNoSrc) {
  if (typeof s !== "string") return;
  (s.match(/\{([a-z0-9_]+)\}/gi) || []).forEach(m => { const k = m.slice(1, -1); if (!keys[k]) fail(where + ": unknown source {" + k + "}"); });
  if (!allowNoSrc && NUMRE.test(s.replace(/\{[a-z0-9_]+\}/gi, "")) && !/\{[a-z0-9_]+\}/i.test(s)) fail(where + ": has a number but no {source}: " + s.slice(0, 90));
}

const PAGES = {};
fs.readdirSync(DIR).filter(f => f.endsWith(".js")).sort().forEach(f => {
  const P = require(path.join(DIR, f)), at = f;
  if (!SECTORS.some(s => s[0] === P.id) && !TOPICS.some(s => s[0] === P.id)) fail(at + ": id not in sector or topic list");
  if (TOPICS.some(s => s[0] === P.id)) P.topic = true;
  const K = P.sources || {};
  Object.keys(K).forEach(k => { const s = K[k]; if (!s.n || !/^https:\/\/\S+\.\S+/.test(s.u || "") || !s.d) fail(at + " source " + k + ": needs n, https u, d"); });
  checkText(at + " tagline", P.tagline, K);
  const seen = new Set();
  P.sections.forEach(sec => {
    if (seen.has(sec.id)) fail(at + ": duplicate section " + sec.id); seen.add(sec.id);
    sec.blocks.forEach((b, i) => {
      const w = at + " " + sec.id + "#" + i + "(" + b.t + ")";
      if (b.t === "p") checkText(w, b.x, K, /made-up|example/i.test(b.x));
      else if (b.t === "note") checkText(w, b.x, K, /made-up|example/i.test(b.x));
      else if (b.t === "list") b.items.forEach(x => checkText(w, x, K));
      else if (b.t === "kpis") b.items.forEach(x => { if (!K[x.s]) fail(w + ": kpi '" + x.l + "' needs a valid source"); });
      else if (b.t === "players") b.groups.forEach(g => g.items.forEach(x => checkText(w + " " + x.n, x.d, K)));
      else if (b.t === "flow") b.steps.forEach(x => checkText(w, x.d, K));
      else if (b.t === "rules") b.items.forEach(x => { checkText(w, x.w, K); checkText(w, x.b, K); });
      else if (b.t === "metrics") b.items.forEach(x => checkText(w + " " + x.n, x.w, K));
      else if (b.t === "timeline") b.items.forEach(x => { if (x.s && !K[x.s]) fail(w + ": unknown source " + x.s); if (!x.s && NUMRE.test(x.d + " " + x.h)) fail(w + ": timeline '" + x.h + "' has a number but no source"); });
      else if (b.t === "flags") { b.red.forEach(x => checkText(w, x, K)); b.green.forEach(x => checkText(w, x, K)); }
      else if (b.t === "terms") {}
      else if (b.t === "checklist") b.items.forEach(x => checkText(w, x, K));
      else if (b.t === "cases") b.items.forEach(x => { if (x.s && !K[x.s]) fail(w + ": unknown source " + x.s); checkText(w + " " + x.h, x.d + (x.s ? " {" + x.s + "}" : ""), K); checkText(w + " lesson", x.l, K); });
      else if (b.t === "track") b.items.forEach(x => checkText(w, x.why, K));
      else if (b.t === "quiz") b.items.forEach((q, j) => { if (!(q.c >= 0 && q.c < q.a.length)) fail(w + ": quiz " + (j + 1) + " bad answer index"); });
      else if (b.t === "companies") {
        b.rows = b.tickers.map(t => { const x = N5[t]; if (!x) { fail(w + ": ticker not in Nifty 500 list: " + t); return null; }
          const p = PR[t]; return { t, n: (b.names && b.names[t]) || NAME[t] || x["Nifty 500 Name"], mcap: num(x["Market Capitalization"]), pe: num(x["Price to Earning"]), sg: num(x["YOY Quarterly sales growth"]), pg: num(x["YOY Quarterly profit growth"]), roce: num(x["Return on capital employed"]), price6m: p && p.p6m != null ? +p.p6m.toFixed(1) : null }; }).filter(Boolean);
        b.src = { scr: "Screener.in export, 25 Nov 2026", tv: prDate ? "TradingView, " + prDate : null };
      } else fail(w + ": unknown block type");
    });
  });
  PAGES[P.id] = P;
});
if (ERR.length) { console.error("LEARN CHECK FAILED — nothing written:\n - " + ERR.join("\n - ")); process.exit(1); }
const OUT = { sectors: SECTORS.map(s => ({ id: s[0], name: s[1], group: s[2], icon: s[3], ready: !!PAGES[s[0]] })), topics: TOPICS.map(s => s[0]), pages: PAGES };
fs.writeFileSync(path.join(SRC, "learn.js"), "/* GENERATED by scripts/learn/mklearn.js from app-source/learn/*.js — do not edit by hand */\nwindow.SC_LEARN = " + JSON.stringify(OUT) + ";\n");
console.log("Learn ok:", Object.keys(PAGES).join(", "), "| sectors", SECTORS.length);
