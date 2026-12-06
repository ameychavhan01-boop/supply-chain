/* EQC engine — turns research files into app data (src/eqc.js).
   Run: node app-source/scripts/eqc/engine.js
   Reads:  research/days/*.json   (daily news + linked chain impacts, written by the 8:01 PM research)
           research/prices/*.json (Nifty 500 prices + trend: NSE via scripts/eqc/nseprices.py; older files TradingView; latest file used)
           research/drive/*.json  (Amey's Drive data converted: fii-dii, bulk deals, screener export)
           scripts/chaingen/nifty500_25nov2026.json (Screener.in export, fallback for results)
   Writes: src/eqc.js and research/calls.json (report card of every call)
   Stops with an error if any rule is broken (missing source link, unknown company id, etc.). */
"use strict";
const fs = require("fs"), path = require("path"), vm = require("vm");
const ROOT = path.resolve(__dirname, "..", ".."), SRC = path.join(ROOT, "src"), RES = path.join(ROOT, "research");
const ERR = [];
function fail(m) { ERR.push(m); }
function rj(p) { return JSON.parse(fs.readFileSync(p, "utf8")); }
function files(dir) { return fs.existsSync(dir) ? fs.readdirSync(dir).filter(f => /^\d{4}-\d{2}-\d{2}.*\.json$/.test(f)).sort() : []; }

/* ---------- load chains exactly as the app does ---------- */
const ctx = { window: {} }; vm.createContext(ctx);
["data.js", "energy.js"].concat(fs.readdirSync(path.join(SRC, "chains")).filter(f => f.endsWith(".js")).sort().map(f => "chains/" + f))
  .forEach(f => vm.runInContext(fs.readFileSync(path.join(SRC, f), "utf8"), ctx));
const CH = ctx.window.SC_CHAINS;
Object.keys(CH).forEach(cid => {
  const ch = CH[cid]; ch.byId = {}; ch.down = {};
  ch.nodes.forEach(n => { ch.byId[n.id] = n; ch.down[n.id] = []; });
  ch.nodes.forEach(n => (n.needs || []).forEach(p => { if (ch.down[p]) ch.down[p].push(n.id); }));
  ch.weakSet = new Set((ch.weak || []).concat(ch.hub ? [ch.hub] : []));
});

/* ---------- Nifty 500 universe (Screener.in export) ---------- */
const N5 = rj(path.join(ROOT, "scripts", "chaingen", "nifty500_25nov2026.json"));
const UNI = {}; N5.forEach(x => { UNI[x["NSE Code"]] = x; });
// Newer Screener export from Drive replaces the old one when present
const drv = files(path.join(RES, "drive"));
const latestOf = kind => { const f = drv.filter(x => x.indexOf(kind) > 0).pop(); return f ? Object.assign(rj(path.join(RES, "drive", f)), { _file: f }) : null; };
const SCR = latestOf("screener"), FLOWS = latestOf("fii-dii"), DEALS = latestOf("deals");
const RESULTS = {}; let resultsSrc = { name: "Screener.in export", date: "25 Nov 2026" };
N5.forEach(x => { RESULTS[x["NSE Code"]] = x; });
if (SCR) { SCR.rows.forEach(r => { if (r["NSE Code"]) RESULTS[r["NSE Code"]] = r; }); resultsSrc = { name: "Screener.in export (Amey's Drive)", date: SCR.date }; }

/* nse ticker -> list of {chain,node} */
const BYNSE = {};
Object.keys(CH).forEach(cid => CH[cid].nodes.forEach(n => { if (n.nse) (BYNSE[n.nse] = BYNSE[n.nse] || []).push({ cid, n }); }));
// prefer the name used in the app's chains (Screener writes some names with spaces, e.g. "O N G C")
function nameOf(t) { if (BYNSE[t]) return BYNSE[t][0].n.n.replace(/\s*\(.*\)$/, ""); const s = UNI[t] && UNI[t]["Nifty 500 Name"]; return s && !/^([A-Z&] )+[A-Z&]$/.test(s) ? s : t; }

/* ---------- domino rules ----------
   kind        source company   spreads to
   supply_cut  -                customers (down the chain) -, rivals that gain (alt) +
   price_up    +                customers - (their cost goes up)
   price_down  -                customers + (cost goes down)
   demand_up   +                suppliers (up the chain) +
   demand_down -                suppliers -
   direct_up   +                nobody (policy/news only for that company)
   direct_down -                nobody                                           */
const KINDS = { supply_cut: [-1, "down", -1], price_up: [1, "down", -1], price_down: [-1, "down", 1], demand_up: [1, "up", 1], demand_down: [-1, "up", -1], direct_up: [1, null, 0], direct_down: [-1, null, 0] };
const SIZE = { small: 0.35, medium: 0.65, big: 1 };
const CONF = ["low", "medium", "high"], CW = { high: 1, medium: 0.7, low: 0.4 };
const MAXHOP = 2, MIN = 0.15;
function dropConf(c, hops) { return CONF[Math.max(0, CONF.indexOf(c) - hops)]; }

function spread(imp, news) {
  const ch = CH[imp.chain]; const src = ch && ch.byId[imp.node]; const K = KINDS[imp.kind];
  const out = []; // {node, sign, val, hops, path:[ids], conf}
  const base = SIZE[imp.size];
  out.push({ n: src, sign: K[0], val: base, hops: 0, path: [src.id], conf: news.conf, role: "source" });
  if (K[1]) {
    const seen = { [src.id]: base }; let q = [{ id: src.id, val: base, hops: 0, path: [src.id] }];
    while (q.length) {
      const u = q.shift(); if (u.hops >= MAXHOP) continue;
      const nxt = K[1] === "down" ? ch.down[u.id] : (ch.byId[u.id].needs || []);
      nxt.forEach(v => {
        const vn = ch.byId[v]; if (!vn) return;
        // shipping routes/ports carry goods but do not buy them, so a price change does not pass through them;
        // "skip" lets the research leave out links for a different product (e.g. gas when crude oil moves)
        if (/^price_/.test(imp.kind) && /route|port|ship/i.test(vn.lv)) return;
        if ((imp.skip || []).indexOf(v) >= 0) return;
        // more alternatives at the same level = smaller hit (same idea as the app's What-if)
        const peers = K[1] === "down" ? (vn.needs || []).filter(p => ch.byId[p] && ch.byId[p].lv === ch.byId[u.id].lv).length : (ch.down[v] || []).length;
        // a price change hits every buyer the same way (no dilution); a supply cut or demand change is shared among peers
        const val = /^price_/.test(imp.kind) ? u.val * 0.8 : u.val * 0.92 / Math.sqrt(Math.max(1, peers));
        if (val < MIN || val <= (seen[v] || 0) + 0.01) return;
        seen[v] = val; const p = u.path.concat(v);
        out.push({ n: vn, sign: K[2], val, hops: u.hops + 1, path: p, conf: dropConf(news.conf, u.hops + 1), role: K[1] === "down" ? "customer" : "supplier" });
        q.push({ id: v, val, hops: u.hops + 1, path: p });
      });
    }
  }
  if (imp.kind === "supply_cut") (src.alt || []).forEach(a => { const an = ch.byId[a]; if (an) out.push({ n: an, sign: 1, val: base * 0.8, hops: 1, path: [src.id, a], conf: dropConf(news.conf, 1), role: "rival" }); });
  return out;
}

/* ---------- read & check day files ---------- */
const DAYS = files(path.join(RES, "days")).map(f => Object.assign(rj(path.join(RES, "days", f)), { _file: f }));
if (!DAYS.length) { console.error("No research day files in research/days"); process.exit(1); }
const okUrl = u => typeof u === "string" && /^https:\/\/[^\s]+\.[^\s]+/.test(u);
DAYS.forEach(d => {
  const at = d._file;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(d.date)) fail(at + ": bad date");
  (d.news || []).forEach((nw, i) => {
    const w = at + " news " + (i + 1);
    ["id", "title", "fact", "short", "long", "conf", "type"].forEach(k => { if (!nw[k]) fail(w + ": missing " + k); });
    if (CONF.indexOf(nw.conf) < 0) fail(w + ": conf must be high/medium/low");
    if (!nw.sources || !nw.sources.length) fail(w + ": needs at least one source");
    (nw.sources || []).forEach(s => { if (!s.name || !okUrl(s.url) || !s.date) fail(w + ": source needs name, https url, date"); });
    (nw.impacts || []).forEach((im, j) => {
      const ww = w + " impact " + (j + 1);
      if (!CH[im.chain]) return fail(ww + ": unknown chain " + im.chain);
      if (!CH[im.chain].byId[im.node]) return fail(ww + ": unknown company id '" + im.node + "' in chain " + im.chain);
      if (!KINDS[im.kind]) fail(ww + ": unknown kind " + im.kind);
      if (!SIZE[im.size]) fail(ww + ": size must be small/medium/big");
      if (!im.why) fail(ww + ": missing why");
      (im.skip || []).forEach(x => { if (!CH[im.chain].byId[x]) fail(ww + ": unknown skip id " + x); });
    });
  });
  if (d.market) Object.keys(d.market).forEach(k => { const m = d.market[k]; if (m && (!okUrl(m.url) || m.v == null)) fail(at + " market." + k + ": needs value and https url"); });
});

/* ---------- impacts per Indian company ---------- */
const TODAY = DAYS[DAYS.length - 1];
const dayIdx = d => Math.round((Date.parse(TODAY.date) - Date.parse(d.date)) / 864e5);
const IMP = {}; // nse -> {score (decayed, 30 days), recent (last 7 days), reasons[]}
DAYS.forEach(d => {
  const age = dayIdx(d); if (age > 30 || age < 0) return;
  const decay = Math.pow(0.5, age / 10);
  (d.news || []).forEach(nw => {
    const best = {}; // per event keep strongest effect per company
    (nw.impacts || []).forEach(im => spread(im, nw).forEach(e => {
      const t = e.n.nse; if (!t || e.n.c !== "IN") return;
      const s = e.sign * e.val * CW[e.conf];
      if (!best[t] || Math.abs(s) > Math.abs(best[t].s)) best[t] = { s, e, im };
    }));
    Object.keys(best).forEach(t => {
      const b = best[t], ch = CH[b.im.chain];
      const r = IMP[t] = IMP[t] || { score: 0, recent: 0, reasons: [] };
      r.score += b.s * decay; if (age <= 7) r.recent += b.s * decay;
      const prev = b.e.path.length > 1 ? ch.byId[b.e.path[b.e.path.length - 2]].n : null;
      const WHY = { customer: { price_down: "Buys from " + prev + " — its input cost may go down", price_up: "Buys from " + prev + " — its input cost may go up", supply_cut: "Buys from " + prev + " — its supply may be cut" },
        supplier: { demand_up: "Sells to " + prev + " — may get more orders", demand_down: "Sells to " + prev + " — may get fewer orders" }, rival: { supply_cut: "Can win customers while " + prev + " has problems" } };
      const why = b.e.role === "source" ? b.im.why : ((WHY[b.e.role] || {})[b.im.kind] || "Linked to " + prev);
      if (age <= 7) r.reasons.push({ news: nw.id, date: d.date, title: nw.title, dir: b.s > 0 ? "up" : "down", conf: b.e.conf, role: b.e.role, why: why, cause: b.e.role === "source" ? null : b.im.why,
        path: b.e.path.map(id => ch.byId[id].n), chain: b.im.chain, chainName: ch.name, node: b.e.n.id, sources: nw.sources });
    });
  });
});

/* ---------- EQ Score parts (0-100, 50 = neutral) ---------- */
function pctRank(map) { const ks = Object.keys(map).filter(k => map[k] != null && isFinite(map[k])); const s = ks.map(k => map[k]).sort((a, b) => a - b); const out = {}; ks.forEach(k => { let lo = 0, hi = s.length; while (lo < hi) { const m = (lo + hi) >> 1; if (s[m] < map[k]) lo = m + 1; else hi = m; } out[k] = s.length > 1 ? Math.round(100 * lo / (s.length - 1)) : 50; }); return out; }
const num = v => { const x = parseFloat(v); return isFinite(x) ? x : null; };
const T = Object.keys(UNI);

// 1 News & domino
const pNews = {}; T.forEach(t => { const r = IMP[t]; pNews[t] = r ? Math.round(50 + 50 * Math.tanh(r.score * 1.5)) : 50; });

// 2 Money flow: change in FII + DII holding (Screener export) and net bulk/block deals (Drive)
const pMoney = {}; let moneySrc = null;
if (SCR && SCR.rows.some(r => r["Change in FII holding"] != null || r["Change in DII holding"] != null)) {
  const raw = {}; SCR.rows.forEach(r => { const a = num(r["Change in FII holding"]), b = num(r["Change in DII holding"]); if (a != null || b != null) raw[r["NSE Code"]] = (a || 0) + (b || 0); });
  Object.assign(pMoney, pctRank(raw)); moneySrc = resultsSrc;
}
if (DEALS && DEALS.rows) { const net = {}; DEALS.rows.forEach(r => { if (!UNI[r.nse]) return; net[r.nse] = (net[r.nse] || 0) + (r.side === "BUY" ? 1 : -1) * (num(r.value_cr) || 0); });
  Object.keys(net).forEach(t => { const adj = Math.max(-15, Math.min(15, net[t] / 20)); pMoney[t] = Math.max(0, Math.min(100, Math.round((pMoney[t] != null ? pMoney[t] : 50) + adj))); }); moneySrc = moneySrc || { name: "Bulk/block deals (Amey's Drive)", date: DEALS.date }; }

// 3 Results: profit growth, sales growth, ROCE (ranked inside the Nifty 500)
const rP = {}, rS = {}, rR = {}; T.forEach(t => { const x = RESULTS[t] || {}; rP[t] = num(x["YOY Quarterly profit growth"]); rS[t] = num(x["YOY Quarterly sales growth"]); rR[t] = num(x["Return on capital employed"]); });
const kP = pctRank(rP), kS = pctRank(rS), kR = pctRank(rR), pRes = {};
T.forEach(t => { const v = [kP[t], kS[t], kR[t]].filter(x => x != null); pRes[t] = v.length ? Math.round(v.reduce((a, b) => a + b, 0) / v.length) : null; });

// 4 Price trend: 3 and 6 month change, above/below 200-day average (NSE store, TradingView until it has enough days)
const pf = files(path.join(RES, "prices")); const PR = pf.length ? rj(path.join(RES, "prices", pf[pf.length - 1])) : null;
const pPrice = {};
if (PR) { const a = {}, b = {}; PR.rows.forEach(r => { a[r.nse] = r.p3m; b[r.nse] = r.p6m; }); const ka = pctRank(a), kb = pctRank(b);
  PR.rows.forEach(r => { if (ka[r.nse] == null && kb[r.nse] == null) return; const v = [ka[r.nse], kb[r.nse]].filter(x => x != null); let s = v.reduce((x, y) => x + y, 0) / v.length; if (r.vs200 != null) s += r.vs200 > 0 ? 5 : -5; pPrice[r.nse] = Math.max(0, Math.min(100, Math.round(s))); }); }

// 5 Risk (higher = safer): chain weak points, China dependence, easy to replace
const pRisk = {}, riskWhy = {};
T.forEach(t => { const L = BYNSE[t]; if (!L) { pRisk[t] = null; return; } let s = 85; const why = [];
  if (L.some(x => CH[x.cid].weakSet.has(x.n.id))) { s -= 20; why.push("is a weak point in a chain"); }
  let cn = 0; L.forEach(x => (x.n.needs || []).forEach(p => { const pn = CH[x.cid].byId[p]; if (pn && pn.c === "CN") cn++; }));
  if (cn) { s -= Math.min(20, cn * 5); why.push("depends on " + cn + " China supplier" + (cn > 1 ? "s" : "")); }
  const alt = Math.max.apply(null, L.map(x => (x.n.alt || []).length)); if (alt >= 3) { s -= 10; why.push("customers have " + alt + " other options"); }
  const x = RESULTS[t]; if (x && num(x["YOY Quarterly profit growth"]) != null && num(x["YOY Quarterly profit growth"]) < -25) { s -= 10; why.push("profit fell more than 25% last quarter"); }
  pRisk[t] = Math.max(0, s); riskWhy[t] = why; });

const PARTS = [
  { k: "news", name: "News & domino", src: "Daily research (sources on each news point)" },
  { k: "money", name: "Money flow", src: moneySrc ? moneySrc.name + ", " + moneySrc.date : null },
  { k: "results", name: "Results", src: resultsSrc.name + ", " + resultsSrc.date },
  { k: "price", name: "Price trend", src: PR ? (/NSE/.test(PR.source || "") ? "NSE" + (/TradingView/.test(PR.source) ? " + TradingView trend" : "") : "TradingView") + ", " + PR.date : null },
  { k: "risk", name: "Risk (higher = safer)", src: "Chain links in this app + results" }
];
const PV = { news: pNews, money: pMoney, results: pRes, price: pPrice, risk: pRisk };
function jsr(t) { const parts = PARTS.map(p => (PV[p.k][t] != null ? PV[p.k][t] : null)); const have = parts.filter(x => x != null); return { s: have.length ? Math.round(have.reduce((a, b) => a + b, 0) / have.length) : null, p: parts, n: have.length }; }

/* ---------- lists: likely helped / likely hurt (last 7 days, Indian NSE only) ---------- */
const listed = Object.keys(IMP).filter(t => UNI[t] && Math.abs(IMP[t].recent) >= 0.08);
const mk = t => { const j = jsr(t), r = IMP[t]; return { t, n: nameOf(t), v: +r.recent.toFixed(3), j: j.s, p: j.p, k: j.n, rw: riskWhy[t] || [], why: r.reasons.sort((a, b) => (b.date > a.date ? 1 : -1)).slice(0, 4) }; };
const UP = listed.filter(t => IMP[t].recent > 0).map(mk).sort((a, b) => b.v - a.v || (b.j || 0) - (a.j || 0));
const DOWN = listed.filter(t => IMP[t].recent < 0).map(mk).sort((a, b) => a.v - b.v || (a.j || 0) - (b.j || 0));

/* ---------- report card: save each day's top 5 with the price on that day ---------- */
const CALLS = path.join(RES, "calls.json");
const calls = fs.existsSync(CALLS) ? rj(CALLS) : [];
const priceNow = {}; if (PR) PR.rows.forEach(r => { priceNow[r.nse] = r.close; });
// check old calls once enough time has passed (vs Nifty 50, so only real out-performance counts)
const card = { checked: 0, right: 0, after: "4 weeks" };
calls.forEach(c => { const age = dayIdx(c); if (age < 28 || !PR || !c.nifty || !PR.nifty) return; const nx = PR.nifty / c.nifty - 1;
  c.up.forEach(x => { if (x.px && priceNow[x.t]) { card.checked++; if (priceNow[x.t] / x.px - 1 > nx) card.right++; } });
  c.down.forEach(x => { if (x.px && priceNow[x.t]) { card.checked++; if (priceNow[x.t] / x.px - 1 < nx) card.right++; } }); });

// Economy dashboard (Learn > Economy): research/macro.json — every value needs a source link and date
const MACRO_F = path.join(ROOT, "research", "macro.json");
let MACRO = null;
if (fs.existsSync(MACRO_F)) { MACRO = JSON.parse(fs.readFileSync(MACRO_F, "utf8"));
  const need = ["gdp", "cpi", "repo", "fpi", "inr", "brent", "g10"];
  need.forEach(id => { if (!MACRO.items.some(x => x.id === id)) fail("macro.json: missing indicator " + id); });
  MACRO.items.forEach(x => { if (!x.v || !x.asOf || !x.src || !/^https:\/\/\S+\.\S+/.test(x.url || "")) fail("macro.json " + x.id + ": needs v, asOf, src and https url"); });
  if (FLOWS && FLOWS.dii != null) MACRO.dii = { v: FLOWS.dii, fii: FLOWS.fii, d: FLOWS.date, src: FLOWS.source || "NSE (file in Amey's Drive)", url: FLOWS.url };
}
if (ERR.length) { console.error("EQC CHECK FAILED — nothing written:\n - " + ERR.join("\n - ")); process.exit(1); }

// FII/DII from Amey's Drive file (same day) fills the market strip
if (FLOWS && FLOWS.date === TODAY.date && !(TODAY.market && TODAY.market.fii)) {
  TODAY.market = TODAY.market || {};
  ["fii", "dii"].forEach(k => { if (FLOWS[k] != null) TODAY.market[k] = { v: FLOWS[k], src: FLOWS.source || "NSE (file in Amey's Drive)", url: FLOWS.url, d: FLOWS.date }; });
}
/* ---------- EQC screen (Amey, 3 Dec 2026): best names only + simple "why" summary + sources used ---------- */
// Best names: strongest effect first; drop a name when its EQ Score clearly disagrees (helped but score < 45,
// hurt but score > 65). About 10 per side; more than 10 only for extra names with HIGH confidence.
const CONFV = { high: 3, medium: 2, low: 1 };
const bestC = x => Math.max.apply(null, x.why.map(r => CONFV[r.conf] || 1));
function pickBest(L, side) {
  const ok = L.map((x, i) => ({ x, i })).filter(o => o.x.j == null || (side === "up" ? o.x.j >= 45 : o.x.j <= 65));
  ok.sort((a, b) => Math.abs(b.x.v) - Math.abs(a.x.v) || bestC(b.x) - bestC(a.x) || (side === "up" ? (b.x.j || 0) - (a.x.j || 0) : (a.x.j || 100) - (b.x.j || 100)));
  return ok.filter((o, k) => k < 10 || bestC(o.x) === 3).map(o => o.i);
}
const PICK = { up: pickBest(UP, "up"), down: pickBest(DOWN, "down") };
// Summary: one point per news story behind the picked names. Text = the day file's "sum" (written in simple words by
// the 8:01 PM task); if missing, a plain sentence made from the domino role.
const GEN = { up: { customer: "They buy from the companies in this news, so their costs may go down.", supplier: "Their buyers may need more, so they may sell more.", rival: "Their rivals may struggle, so buyers may turn to them." },
  down: { customer: "They buy from the companies in this news, so their costs may go up.", supplier: "Their buyers may need less, so they may sell less.", rival: "Their rivals may gain, so they may lose some buyers." } };
const SUMIN = TODAY.sum || {};
["up", "down"].forEach(side => (SUMIN[side] || []).forEach((s, k) => {
  if (!s.news || !s.p) fail("sum." + side + "[" + k + "]: needs news (id) and p (text)");
  else if (!(TODAY.news || []).some(n => n.id === s.news)) fail("sum." + side + "[" + k + "]: unknown news id " + s.news);
  if (/\b(buy|sell|accumulate|avoid)\s+(the\s+|this\s+)?(stock|share)s?\b|recommend|target price|stop.?loss/i.test(s.p || "")) fail("sum." + side + "[" + k + "]: no tips (buy/sell the stock, recommend, target price)");
}));
function summary(side) {
  const L = side === "up" ? UP : DOWN, G = {}, order = [];
  PICK[side].forEach(i => { const x = L[i], r = x.why.find(w => w.dir === side) || x.why[0]; if (!r) return;
    if (!G[r.news]) { G[r.news] = { news: r.news, t: r.title, names: [], roles: {} }; order.push(r.news); }
    G[r.news].names.push(x.n); G[r.news].roles[r.role] = (G[r.news].roles[r.role] || 0) + 1; if (r.role === "source" && !G[r.news].src) G[r.news].src = r.why; });
  return order.map(id => { const g = G[id], hand = (SUMIN[side] || []).find(s => s.news === id);
    const role = Object.keys(g.roles).sort((a, b) => g.roles[b] - g.roles[a])[0];
    return { t: g.t, p: hand ? hand.p : role === "source" ? g.src : GEN[side][role] || "Linked to this news through the supply chain.", names: g.names }; });
}
const SUM = { up: summary("up"), down: summary("down") };

/* ---------- NEXT 1 MONTH (Amey, 6 Dec 2026) ----------
   Companies whose numbers TODAY look most like shares that tend to beat the Nifty 50 over the next month.
   Signals (each turned into a z-score across the Nifty 500, capped at ±3):
     6-month price move 0.30 · 3-month move 0.15 · last-month dip −0.10 (short-term pull-back inside an up-trend)
     · distance above the 200-day average 0.10 · quarterly profit growth vs a year ago 0.15 · quarterly sales growth 0.10
     · EQC news effect (last 7 days) 0.10.
   Filters: needs a price and a 6-month move; EQ Score ≥ 45 when known; out if last quarter's profit fell > 25% or the
   share is > 10% below its 200-day average. Top 10 = the list. Weights are a starting point from widely published
   research (momentum, results surprise) — NOT yet tested on Indian data, so the app labels it "Testing" and the
   scorecard below measures every list honestly vs the Nifty 50 after one month. Never a buy/sell tip. */
const PROW = {}; if (PR) PR.rows.forEach(r => { PROW[r.nse] = r; });
const fin = v => v != null && isFinite(v);
function zmap(get) { const T = Object.keys(PROW).filter(t => UNI[t] && fin(get(t))); const v = T.map(get), m = v.reduce((a, b) => a + b, 0) / (v.length || 1);
  const sd = Math.sqrt(v.reduce((a, b) => a + (b - m) * (b - m), 0) / (v.length || 1)) || 1; const o = {}; T.forEach(t => { o[t] = Math.max(-3, Math.min(3, (get(t) - m) / sd)); }); return o; }
const cap = (v, a) => fin(v) ? Math.max(-a, Math.min(a, v)) : null;
const SIG = [
  { k: "p6m", w: 0.30, z: zmap(t => PROW[t].p6m) }, { k: "p3m", w: 0.15, z: zmap(t => PROW[t].p3m) }, { k: "p1m", w: -0.10, z: zmap(t => PROW[t].p1m) },
  { k: "vs200", w: 0.10, z: zmap(t => PROW[t].vs200) }, { k: "prof", w: 0.15, z: zmap(t => cap(num((RESULTS[t] || {})["YOY Quarterly profit growth"]), 150)) },
  { k: "sales", w: 0.10, z: zmap(t => cap(num((RESULTS[t] || {})["YOY Quarterly sales growth"]), 100)) },
  { k: "news", w: 0.10, z: (() => { const o = {}; Object.keys(PROW).forEach(t => { o[t] = IMP[t] ? Math.max(-3, Math.min(3, IMP[t].recent * 4)) : 0; }); return o; })() }];
const pct = v => (v > 0 ? "+" : "") + (Math.abs(v) >= 10 ? Math.round(v) : Math.round(v * 10) / 10) + "%";
const fmtD = d => { const m = /^(\d{4})-(\d\d)-(\d\d)/.exec(d || ""); return m ? +m[3] + " " + "Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec".split(" ")[+m[2] - 1] + " " + m[1] : d; };
function m1why(t) {
  const r = PROW[t], x = RESULTS[t] || {}, pro = [], con = [];
  const ps = [{ name: (PR && PR.source) || "Prices", date: PR && PR.date, url: "https://www.nseindia.com/get-quotes/equity?symbol=" + encodeURIComponent(t) }];
  const rs = [{ name: resultsSrc.name, date: resultsSrc.date, url: "https://www.screener.in/company/" + encodeURIComponent(t) + "/" }];
  if (fin(r.p6m)) (r.p6m > 0 ? pro : con).push({ t: "Share price " + (r.p6m > 0 ? "up " : "down ") + pct(r.p6m).replace(/^[+-]/, "") + " in the last 6 months", s: ps });
  if (fin(r.p3m)) (r.p3m > 0 ? pro : con).push({ t: "Share price " + (r.p3m > 0 ? "up " : "down ") + pct(r.p3m).replace(/^[+-]/, "") + " in the last 3 months", s: ps });
  if (fin(r.p1m) && fin(r.p6m) && r.p6m > 0 && r.p1m < 0) pro.push({ t: "Dipped " + pct(r.p1m).replace("-", "") + " in the last month while the 6-month trend is up (a pull-back, not a fall)", s: ps });
  else if (fin(r.p1m) && r.p1m > 12) con.push({ t: "Already up " + pct(r.p1m).replace("+", "") + " in the last month — fast moves often cool off", s: ps });
  if (fin(r.vs200)) (r.vs200 >= 0 ? pro : con).push({ t: r.vs200 >= 0 ? "Trading " + pct(r.vs200).replace("+", "") + " above its 200-day average (up-trend)" : "Trading " + pct(r.vs200).replace("-", "") + " below its 200-day average", s: ps });
  const pg = num(x["YOY Quarterly profit growth"]), sg = num(x["YOY Quarterly sales growth"]);
  if (fin(pg)) (pg >= 10 ? pro : pg < 0 ? con : pro).push({ t: "Last quarter's profit " + (pg >= 0 ? "up " : "down ") + pct(pg).replace(/^[+-]/, "") + " vs a year ago", s: rs });
  if (fin(sg)) (sg >= 8 ? pro : sg < 0 ? con : pro).push({ t: "Last quarter's sales " + (sg >= 0 ? "up " : "down ") + pct(sg).replace(/^[+-]/, "") + " vs a year ago", s: rs });
  if (IMP[t]) IMP[t].reasons.filter(w => dayIdx(w) <= 7).slice(0, 3).forEach(w => (w.dir === "up" ? pro : con).push({ t: (w.dir === "up" ? "In EQC news (may help): " : "In EQC news (may hurt): ") + w.title, s: w.sources }));
  return { pro, con };
}
const M1 = [];
if (PR) {
  Object.keys(PROW).filter(t => UNI[t] && fin(PROW[t].close) && fin(PROW[t].p6m)).forEach(t => {
    const j = jsr(t).s, pg = num((RESULTS[t] || {})["YOY Quarterly profit growth"]), v2 = PROW[t].vs200;
    if ((j != null && j < 45) || (fin(pg) && pg < -25) || (fin(v2) && v2 < -10)) return;
    let sc = 0; SIG.forEach(g => { sc += g.w * (g.z[t] || 0); });
    M1.push({ t, sc });
  });
  M1.sort((a, b) => b.sc - a.sc); M1.length = Math.min(10, M1.length);
}
const M1OUT = M1.map(o => { const w = m1why(o.t); return { t: o.t, n: nameOf(o.t), sc: +o.sc.toFixed(2), px: PROW[o.t].close, pro: w.pro, con: w.con }; });

/* ---------- SCORECARD (Amey, 6 Dec 2026): every list is checked honestly after one month ----------
   Each day saves ALL shown names (May go up, May go down, Next 1 month) with that day's close + Nifty 50.
   The check uses the FIRST price file 28+ days later (a fixed 1-month window) and is saved once (never changed).
   May go up / Next 1 month = right when the share beat the Nifty 50; May go down = right when it did worse. */
if (PR) {
  const ix = calls.findIndex(c => c.date === TODAY.date), rec = { date: TODAY.date, prDate: PR.date, nifty: PR.nifty,
    up: PICK.up.map(i => ({ t: UP[i].t, px: priceNow[UP[i].t] || null })), down: PICK.down.map(i => ({ t: DOWN[i].t, px: priceNow[DOWN[i].t] || null })),
    m1: M1OUT.map(x => ({ t: x.t, px: x.px })) };
  if (ix < 0) calls.push(rec); else if (!calls[ix].m1 && !calls[ix].done) calls[ix] = rec;
}
const PFC = {}; const pfile = f => PFC[f] || (PFC[f] = rj(path.join(RES, "prices", f)));
calls.forEach(c => { if (c.done || !c.nifty) return; const from = Date.parse(c.prDate || c.date) + 28 * 864e5;
  const f = pf.find(x => Date.parse(x.slice(0, 10)) >= from); if (!f) return; const F = pfile(f); if (!F.nifty) return;
  const close = {}; F.rows.forEach(r => { close[r.nse] = r.close; });
  c.d1 = F.date; c.nx = +(F.nifty / c.nifty - 1).toFixed(4);
  ["up", "down", "m1"].forEach(k => (c[k] || []).forEach(x => { if (x.px && close[x.t]) x.r = +(close[x.t] / x.px - 1).toFixed(4); }));
  c.done = true; });
const TRACK = { since: calls.length ? calls[0].date : null, due: null, lists: {}, rows: [] };
["up", "down", "m1"].forEach(k => { const L = { n: 0, hit: 0, ex: 0 }; calls.forEach(c => { if (!c.done) return; (c[k] || []).forEach(x => { if (x.r == null) return;
  const ex = x.r - c.nx; L.n++; L.ex += ex; if (k === "down" ? ex < 0 : ex > 0) L.hit++; TRACK.rows.push({ d: c.date, d1: c.d1, k, t: x.t, n: nameOf(x.t), r: x.r, nx: c.nx }); }); });
  L.ex = L.n ? +(L.ex / L.n).toFixed(4) : 0; TRACK.lists[k] = L; });
TRACK.rows = TRACK.rows.sort((a, b) => (b.d > a.d ? 1 : -1)).slice(0, 120);
const open = calls.filter(c => !c.done).map(c => Date.parse(c.prDate || c.date) + 28 * 864e5).sort();
if (open.length) TRACK.due = new Date(open[0]).toISOString().slice(0, 10);
TRACK.tracking = calls.filter(c => !c.done).reduce((a, c) => a + (c.up || []).length + (c.down || []).length + (c.m1 || []).length, 0);
fs.writeFileSync(CALLS, JSON.stringify(calls, null, 1));
// Sources used today (only the ones that really fed this update are shown)
const pulseF = files(path.join(ROOT, "research", "home", "pulse")).filter(f => f <= TODAY.date + ".json");
const PULSE = pulseF.length ? rj(path.join(ROOT, "research", "home", "pulse", pulseF[pulseF.length - 1])) : null;
const MAIL = TODAY.mail || {};
const FEEDS = [
  { k: "news", n: "World news", c: (TODAY.news || []).length + " stories" },
  MAIL.bloomberg ? { k: "bloomberg", n: "Bloomberg", c: MAIL.bloomberg + " emails" } : null,
  MAIL.screener ? { k: "screener", n: "Screener alerts", c: MAIL.screener + " emails" } : null,
  FLOWS ? { k: "flows", n: "FII / DII", c: FLOWS.date } : null,
  DEALS ? { k: "deals", n: "Bulk & block deals", c: (DEALS.rows || []).length + " deals" } : null,
  { k: "chains", n: "Supply chains", c: Object.keys(CH).length + " chains" },
  { k: "results", n: "Results", c: Object.keys(RESULTS).length ? Object.keys(RESULTS).length + " companies" : "Nifty 500" },
  PR ? { k: "prices", n: "Prices", c: PR.rows.length + " stocks" } : null,
  PULSE && (PULSE.spx || PULSE.nasdaq) ? { k: "global", n: "Global markets", c: "S&P 500 · Nasdaq" } : null,
  MACRO ? { k: "economy", n: "Economy", c: MACRO.items.length + " numbers" } : null
].filter(Boolean);
if (ERR.length) { console.error("EQC CHECK FAILED — nothing written:\n - " + ERR.join("\n - ")); process.exit(1); }

const OUT = {
  pick: PICK, sum: SUM, feeds: FEEDS, m1: M1OUT, track: TRACK,
  date: TODAY.date, updated: TODAY.updated || null, market: TODAY.market || {}, next: TODAY.next || [], nextSrc: TODAY.nextSrc || null, news: (TODAY.news || []).map(n => ({ id: n.id, title: n.title, fact: n.fact, short: n.short, long: n.long, conf: n.conf, type: n.type, sources: n.sources, chains: Array.from(new Set((n.impacts || []).map(i => i.chain))) })),
  up: UP, down: DOWN, parts: PARTS, card, missing: { flows: !FLOWS, deals: !DEALS, screener: !SCR }, days: DAYS.length
};
fs.writeFileSync(path.join(SRC, "eqc.js"), "/* GENERATED by scripts/eqc/engine.js — do not edit by hand */\nwindow.EQC = " + JSON.stringify(OUT) + ";\nwindow.SC_MACRO = " + JSON.stringify(MACRO) + ";\n");
console.log("EQC ok:", TODAY.date, "news", OUT.news.length, "| helped", UP.length, "| hurt", DOWN.length, "| prices", PR ? PR.rows.length : 0, "| report card", card.checked ? card.right + "/" + card.checked : "starts after 4 weeks");
