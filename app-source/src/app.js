(function () {
"use strict";
var D = window.SC_CHAINS, ROLES = window.SC_ROLES, CL = window.SC_CHAIN_LIST, CO = window.SC_COUNTRIES,
    SPOTS = window.SC_SPOTS, ROUTES = window.SC_ROUTES, FACTS = window.SC_FACTS;
var NS = "http://www.w3.org/2000/svg";
function $(s, el) { return (el || document).querySelector(s); }
function $$(s, el) { return Array.prototype.slice.call((el || document).querySelectorAll(s)); }
function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
function wlA(n, nse, isin, bse) { return ' data-wl="' + esc([n || "", nse || "", isin || "", bse || ""].join("|")) + '"'; } // long-press -> Watchlist (datatab/watchlist.js)
function el(tag, attrs, parent) { var e = document.createElementNS(NS, tag); for (var k in attrs) e.setAttribute(k, attrs[k]); if (parent) parent.appendChild(e); return e; }

/* ---------------- Country names ---------------- */
var CNAME = { ZZ: "Sea route", WW: "World", BE: "Belgium", DE: "Germany", JP: "Japan", CN: "China", UA: "Ukraine", TW: "Taiwan", KR: "South Korea", US: "USA", IN: "India", NL: "Netherlands", GB: "UK", SA: "Saudi Arabia", RU: "Russia", AU: "Australia", AE: "UAE", MY: "Malaysia", TH: "Thailand", VN: "Vietnam" };
function flag(cc) { if (!cc || cc === "ZZ") return "🌊"; if (cc === "WW") return "🌍"; if (cc.length !== 2) return "🏳️"; try { return String.fromCodePoint.apply(null, cc.toUpperCase().split("").map(function (c) { return 127397 + c.charCodeAt(0); })); } catch (e) { return ""; } }

/* ---------------- Index data ---------------- */
var NODE = {}, NODE_CHAINS = {};
Object.keys(D).forEach(function (cid) {
  var ch = D[cid]; ch.byId = {}; ch.down = {};
  if (ch.roles) { Object.keys(ch.roles).forEach(function (k) { ROLES[cid + "_" + k] = ch.roles[k]; }); ch.nodes.forEach(function (n) { if (n.r.indexOf(cid + "_") !== 0) n.r = cid + "_" + n.r; }); }
  ch.nodes.forEach(function (n) { n.chain = cid; ch.byId[n.id] = n; if (!NODE[n.id]) NODE[n.id] = n; (NODE_CHAINS[n.id] = NODE_CHAINS[n.id] || []).push(cid); ch.down[n.id] = []; });
  ch.nodes.forEach(function (n) { (n.needs || []).forEach(function (p) { if (ch.down[p]) ch.down[p].push(n.id); }); });
  ch.lvIndex = {}; ch.levels.forEach(function (l, i) { ch.lvIndex[l.id] = i; });
});

/* ---------------- Storage ---------------- */
var KEY = "sc_v1";
function defaults() { return { stars: { chains: [], companies: [] }, folders: [], notes: [], risks: [], set: { theme: "midnight", mode: "dark", bg: "#0B1020", accent: "#F5B83D", sound: true, view: "tree", chLook: "classic" }, lastBackup: 0, installed: Date.now(), lastUpdateAck: Date.now(), backupSnooze: 0 }; }
var ST;
try { ST = JSON.parse(localStorage.getItem(KEY)) || defaults(); } catch (e) { ST = defaults(); }
(function fill(d, s) { for (var k in d) { if (s[k] === undefined) s[k] = d[k]; else if (d[k] && typeof d[k] === "object" && !Array.isArray(d[k])) fill(d[k], s[k]); } })(defaults(), ST);
function save() { try { localStorage.setItem(KEY, JSON.stringify(ST)); } catch (e) {} }

/* ---------------- Icons ---------------- */
var P = {
  home: '<path d="M3.5 11.2 12 4l8.5 7.2"/><path d="M5.8 9.6V20h4.4v-5.6h3.6V20h4.4V9.6"/>',
  learn: '<path d="M4 4.5A1.5 1.5 0 0 1 5.5 3H20v15H5.5A1.5 1.5 0 0 0 4 19.5z"/><path d="M4 19.5A1.5 1.5 0 0 0 5.5 21H20v-3"/><path d="M9 7h7M9 11h5"/>',
  eqc: '<path d="M3 17l5-5 4 3 8-9"/><path d="M15 6h5v5"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18"/>',
  link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
  star: '<path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8-4.3-4.1 5.9-.9z"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-2.9 1.2V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-2.9-1.2l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1A1.7 1.7 0 0 0 3 15H3a2 2 0 1 1 0-4h.1A1.7 1.7 0 0 0 4.6 9l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1A1.7 1.7 0 0 0 10.3 5V5a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 2.9 1.2l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0 1.2 2.9H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>',
  back: '<path d="M15 18l-6-6 6-6"/>',
  tree: '<rect x="9" y="3" width="6" height="4" rx="1"/><rect x="3" y="17" width="6" height="4" rx="1"/><rect x="15" y="17" width="6" height="4" rx="1"/><path d="M12 7v5M6 17v-3h12v3"/>',
  spider: '<circle cx="12" cy="12" r="2.5"/><circle cx="12" cy="12" r="6.5" opacity=".5"/><circle cx="12" cy="12" r="10" opacity=".35"/><path d="M12 2v7.5M12 14.5V22M2 12h7.5M14.5 12H22"/>',
  bolt: '<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  list: '<path d="M9 6h11M9 12h11M9 18h11"/><circle cx="4.5" cy="6" r="1"/><circle cx="4.5" cy="12" r="1"/><circle cx="4.5" cy="18" r="1"/>',
  share: '<path d="M12 3v12M7 8l5-5 5 5"/><path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7"/>',
  compare: '<rect x="3" y="4" width="7" height="16" rx="2"/><rect x="14" y="4" width="7" height="16" rx="2"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  minus: '<path d="M5 12h14"/>',
  x: '<path d="M6 6l12 12M18 6L6 18"/>',
  copy: '<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 0 1 2-2h8"/>',
  fit: '<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',
  chip: '<rect x="6" y="6" width="12" height="12" rx="2"/><rect x="9.5" y="9.5" width="5" height="5" rx="1"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>',
  drop: '<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>',
  bolt2: '<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',
  cable: '<path d="M4 20c0-6 4-6 8-8s8-2 8-8"/><circle cx="4" cy="20" r="1.5"/><circle cx="20" cy="4" r="1.5"/>',
  factory: '<path d="M3 21V10l6 3V10l6 3V6l6 3v12z"/><path d="M7 17h2M12 17h2M17 17h2"/>',
  gem: '<path d="M6 3h12l3 6-9 12L3 9z"/><path d="M3 9h18M9 3l3 18 3-18"/>',
  pill: '<rect x="2.5" y="8.5" width="19" height="7" rx="3.5" transform="rotate(-35 12 12)"/><path d="M9.5 8l5 8"/>',
  car: '<path d="M5 16l1.5-5a2 2 0 0 1 2-1.5h7a2 2 0 0 1 2 1.5L19 16"/><rect x="3" y="15" width="18" height="4" rx="1.5"/><circle cx="7" cy="19.5" r="1.5"/><circle cx="17" cy="19.5" r="1.5"/>',
  battery: '<rect x="3" y="7" width="16" height="10" rx="2"/><path d="M22 10v4M7 10v4M11 10v4"/>',
  leaf: '<path d="M5 19c0-9 6-14 15-14 0 9-5 15-14 15"/><path d="M5 19l7-7"/>',
  cart: '<circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/><path d="M2 3h3l2.5 12h11L21 7H6.2"/>',
  thread: '<circle cx="12" cy="12" r="8"/><path d="M6 8c4 1 8 1 12 0M5 12c4 1 10 1 14 0M6 16c4 1 8 1 12 0"/>',
  cube: '<path d="M12 2l9 5v10l-9 5-9-5V7z"/><path d="M3 7l9 5 9-5M12 12v10"/>',
  flask: '<path d="M9 3h6M10 3v6L4.5 19a1.5 1.5 0 0 0 1.3 2h12.4a1.5 1.5 0 0 0 1.3-2L14 9V3"/><path d="M7 15h10"/>',
  rock: '<path d="M3 18l3-8 5-4 6 2 4 6-2 4z"/>',
  bank: '<path d="M3 10h18L12 4z"/><path d="M5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 20h18"/>',
  building: '<rect x="4" y="3" width="11" height="18" rx="1"/><path d="M15 9h5v12h-5M7.5 7h4M7.5 11h4M7.5 15h4M17.5 13v.01M17.5 17v.01"/>',
  table: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9.5h18M3 15h18M9 4v16"/>',
  box: '<path d="M3 7l9-4 9 4-9 4z"/><path d="M3 7v10l9 4 9-4V7M12 11v10"/>',
  phone: '<rect x="7" y="2" width="10" height="20" rx="2.5"/><path d="M11 18h2"/>',
  pin: '<path d="M12 21s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="9" r="2.5"/>',
  folder: '<path d="M3 6a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
  trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>',
  down: '<path d="M12 4v12M7 11l5 5 5-5M5 20h14"/>',
  up: '<path d="M12 20V8M7 13l5-5 5 5M5 4h14"/>',
  sound: '<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16 9a4 4 0 0 1 0 6M19 6a8 8 0 0 1 0 12"/>',
  routes: '<path d="M4 18c4-10 12-10 16 0"/><path d="M17 15l3 3 1-4"/>',
  note: '<path d="M5 3h10l4 4v14H5z"/><path d="M14 3v5h5M8 13h8M8 17h6"/>',
  check: '<path d="M5 12l5 5 9-10"/>',
  candle: '<path d="M7 3v4M7 17v4M17 5v4M17 15v4"/><rect x="5" y="7" width="4" height="10" rx="1"/><rect x="15" y="9" width="4" height="6" rx="1"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>',
  warn: '<path d="M12 3l10 18H2z"/><path d="M12 10v5M12 18v.5"/>'
};
function icon(n, extra) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"' + (extra || "") + '>' + (P[n] || "") + "</svg>"; }
function starIcon(on) { return '<svg viewBox="0 0 24 24" fill="' + (on ? "currentColor" : "none") + '" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round">' + P.star + "</svg>"; }

/* ---------------- Time (12-hour) ---------------- */
function fmtTime(ts) {
  var d = new Date(ts), h = d.getHours(), m = d.getMinutes(), ap = h >= 12 ? "PM" : "AM"; h = h % 12 || 12;
  var mon = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][d.getMonth()];
  return d.getDate() + " " + mon + " " + d.getFullYear() + ", " + h + ":" + (m < 10 ? "0" : "") + m + " " + ap;
}

/* ---------------- Sound ---------------- */
var AC = null;
function beep(freq, dur, type, vol) {
  if (!ST.set.sound) return;
  try {
    AC = AC || new (window.AudioContext || window.webkitAudioContext)();
    var o = AC.createOscillator(), g = AC.createGain(); o.type = type || "sine"; o.frequency.value = freq;
    g.gain.setValueAtTime(vol || 0.06, AC.currentTime); g.gain.exponentialRampToValueAtTime(0.0001, AC.currentTime + (dur || 0.08));
    o.connect(g); g.connect(AC.destination); o.start(); o.stop(AC.currentTime + (dur || 0.08) + 0.02);
  } catch (e) {}
}
function tapSound() { beep(880, 0.05, "sine", 0.03); }
function dominoSound(i) { beep(220 - Math.min(i, 20) * 5, 0.12, "triangle", 0.09); }

/* ---------------- Toast / modal / side ---------------- */
var toastT;
function toast(msg) { var t = $("#toast"); t.textContent = msg; t.classList.add("on"); clearTimeout(toastT); toastT = setTimeout(function () { t.classList.remove("on"); }, 2200); }
function openModal(title, html, wide) {
  var m = $("#modal"); $("h2", m).innerHTML = title; $(".bd", m).innerHTML = html; m.classList.toggle("wide", !!wide);
  m.classList.add("on"); $("#veil").classList.add("on"); return $(".bd", m);
}
function closeModal() { $("#modal").classList.remove("on"); $("#veil").classList.remove("on"); }
$("#mClose").innerHTML = icon("x"); $("#mClose").onclick = closeModal; $("#veil").onclick = closeModal;
var side = $("#side");
function openSide(hd, bd) { $(".hd", side).innerHTML = hd; $(".bd", side).innerHTML = bd; $(".bd", side).scrollTop = 0; side.classList.add("open"); document.body.classList.add("sideOpen"); }
function closeSide() { side.classList.remove("open"); document.body.classList.remove("sideOpen"); }

/* ---------------- Theme (Amey, 6 Dec 2026) ----------------
   ONE look now: pure black + lime green (#B9F12F), always dark. Home ALWAYS uses the Swiss Editorial look on black
   (classes skin-swiss + swp-lime, set by showTab); every other screen uses the normal look (rounded cards, borders).
   The other themes, Light mode and Swiss colour sets were removed from Settings; their CSS is still in style.css, unused. */
var THEME = { bg: "#000000", accent: "#B9F12F", ink: "#0B0B0B" };
function lum(hex) { var h = hex.replace("#", ""); if (h.length === 3) h = h.replace(/./g, "$&$&"); var r = parseInt(h.substr(0, 2), 16) / 255, g = parseInt(h.substr(2, 2), 16) / 255, b = parseInt(h.substr(4, 2), 16) / 255; return 0.2126 * r + 0.7152 * g + 0.0722 * b; }
function FUT() { return !!(ST && ST.set && (ST.set.chLook === "future" || ST.set.chLook === "future2")); } // Settings › Chains look: "classic" (default), "future" (Futuristic 1) or "future2" (Futuristic 2)
function F2() { return !!(ST && ST.set && ST.set.chLook === "future2"); } // Futuristic 2 = the dot film for All chains (inside a chain it is the same as Futuristic 1)
function applyTheme(home) {
  var d = document.documentElement; home = home === undefined ? typeof curTab !== "undefined" && curTab === "home" : !!home;
  d.classList.remove("light"); d.classList.add("th-lime"); d.classList.toggle("skin-swiss", home); d.classList.toggle("swp-lime", home); d.classList.toggle("ch-fut", FUT()); d.classList.toggle("ch-f2", F2());
  var r = d.style; r.setProperty("--bg", THEME.bg); r.setProperty("--accent", THEME.accent); r.setProperty("--accent-ink", THEME.ink);
  var mt = $('meta[name="theme-color"]'); if (mt) mt.setAttribute("content", THEME.bg);
}
applyTheme(false);

/* ---------------- Tabs & routing ---------------- */
var TABS = [["home", "Home", "home"], ["world", "World map", "globe"], ["chains", "All chains", "link"], ["learn", "Learn", "learn"], ["data", "Data", "table"], ["watch", "Watchlist", "star"], ["tech", "Technicals", "candle"], ["settings", "Settings", "gear"]];
var curTab = "home";
$("#tabs").innerHTML = TABS.map(function (t) { return '<button data-t="' + t[0] + '">' + icon(t[2]) + t[1] + "</button>"; }).join("");
$$("#tabs button").forEach(function (b) { b.onclick = function () { tapSound(); showTab(b.dataset.t); }; });
/* ---- Liquid Glass menu (Amey, 6 Dec 2026: "100% like Apple — smoothness, magnify, liquid feel") ----
   A glass lens (#tabLens) sits behind the chosen tab and is moved by a real spring (it overshoots a little and
   stretches along the way like a drop of water). Tap a tab = the lens glides there. Press the chosen tab (or hold
   any tab for a moment) and slide: the lens lifts, grows like a magnifying drop, follows your finger and the icons
   under it swell; let go = the tab under the lens opens. */
var LQ = (function () {
  var bar = $("#tabs"), lens = document.createElement("span"); lens.id = "tabLens"; bar.insertBefore(lens, bar.firstChild);
  var S = { x: 0, w: 86, s: 1, vx: 0, vw: 0, vs: 0, tx: 0, tw: 86, ts: 1 }, raf = 0, last = 0, drag = null, hold = 0, eat = false, ready = false;
  var RM = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  function B() { return $$("#tabs button"); }
  function draw() {
    var st = Math.max(-1, Math.min(1, S.vx / 1400)), sx = S.s * (1 + Math.abs(st) * 0.28), sy = S.s * (1 - Math.abs(st) * 0.12);
    lens.style.width = S.w.toFixed(2) + "px";
    lens.style.transform = "translate3d(" + S.x.toFixed(2) + "px,0,0) scale(" + sx.toFixed(4) + "," + sy.toFixed(4) + ")";
    if (drag) mag();
  }
  function mag() { // icons near the lens centre swell (magnifying glass)
    var c = S.x + S.w / 2, r = S.w * 0.95;
    B().forEach(function (b) { var d = Math.abs(b.offsetLeft + b.offsetWidth / 2 - c), m = Math.max(0, 1 - d / r); var sv = b.firstElementChild; if (sv) sv.style.transform = m > 0.01 ? "scale(" + (1 + 0.32 * m).toFixed(3) + ") translateY(" + (-2 * m).toFixed(2) + "px)" : ""; });
  }
  function unmag() { B().forEach(function (b) { if (b.firstElementChild) b.firstElementChild.style.transform = ""; }); }
  function step(t) {
    var dt = Math.min(0.032, (t - (last || t)) / 1000) || 0.016; last = t;
    var k = drag ? 900 : 260, c = drag ? 52 : 24; // stiff + damped while following the finger; softer spring (small overshoot) when gliding
    for (var i = 0; i < 4; i++) {
      var h = dt / 4;
      S.vx += ((S.tx - S.x) * k - S.vx * c) * h; S.x += S.vx * h;
      S.vw += ((S.tw - S.w) * 260 - S.vw * 26) * h; S.w += S.vw * h;
      S.vs += ((S.ts - S.s) * 320 - S.vs * 20) * h; S.s += S.vs * h;
    }
    draw();
    var still = Math.abs(S.tx - S.x) < 0.3 && Math.abs(S.vx) < 4 && Math.abs(S.tw - S.w) < 0.3 && Math.abs(S.ts - S.s) < 0.002 && Math.abs(S.vs) < 0.01;
    if (still && !drag) { S.x = S.tx; S.w = S.tw; S.s = S.ts; S.vx = S.vw = S.vs = 0; draw(); raf = 0; last = 0; return; }
    raf = requestAnimationFrame(step);
  }
  function go() { if (RM) { S.x = S.tx; S.w = S.tw; S.s = S.ts; draw(); return; } if (!raf) { last = 0; raf = requestAnimationFrame(step); } }
  function target(b) { S.tx = b.offsetLeft; S.tw = b.offsetWidth; }
  function sync(instant) {
    var b = $("#tabs button.on"); lens.style.opacity = b ? 1 : 0; if (!b || !b.offsetWidth) return;
    target(b);
    if (instant || !ready) { S.x = S.tx; S.w = S.tw; S.vx = S.vw = 0; draw(); ready = true; } else go();
  }
  function nearest(x) { var best = null, bd = 1e9; B().forEach(function (b) { var d = Math.abs(b.offsetLeft + b.offsetWidth / 2 - x); if (d < bd) { bd = d; best = b; } }); return best; }
  function px(ev) { var r = bar.getBoundingClientRect(), sc = r.width / bar.offsetWidth || 1; return (ev.clientX - r.left) / sc + bar.scrollLeft; }
  function lift(ev) {
    drag.on = true; bar.classList.add("lqDrag"); lens.classList.add("lift"); S.ts = 1.16; follow(ev);
    try { bar.setPointerCapture(ev.pointerId); } catch (e) {}
  }
  function follow(ev) {
    var x = px(ev), b = nearest(x), all = B(), lo = all[0].offsetLeft, hi = all[all.length - 1].offsetLeft + all[all.length - 1].offsetWidth;
    S.tw = b.offsetWidth; S.tx = Math.max(lo - 8, Math.min(hi - S.tw + 8, x - S.tw / 2)); go();
  }
  function touchMode() { bar.style.touchAction = bar.scrollWidth > bar.clientWidth + 1 ? "pan-x" : "none"; }
  bar.addEventListener("pointerdown", function (ev) {
    var b = ev.target.closest && ev.target.closest("#tabs button"); if (!b || (ev.pointerType === "mouse" && ev.button !== 0)) return;
    drag = { id: ev.pointerId, x0: ev.clientX, y0: ev.clientY, on: false, b: b, sel: b.classList.contains("on") };
    clearTimeout(hold);
    if (drag.sel) { S.ts = 1.08; lens.classList.add("lift"); go(); } // the chosen tab's lens swells as soon as you touch it
    hold = setTimeout(function () { if (drag && !drag.on) { lift(ev); } }, drag.sel ? 140 : 260);
  });
  bar.addEventListener("pointermove", function (ev) {
    if (!drag || ev.pointerId !== drag.id) return;
    var dx = ev.clientX - drag.x0, dy = ev.clientY - drag.y0;
    if (!drag.on) {
      if (Math.abs(dx) > 6 && drag.sel) { clearTimeout(hold); lift(ev); }
      else if (Math.abs(dx) > 8 || Math.abs(dy) > 10) { clearTimeout(hold); end(false); }
      return;
    }
    ev.preventDefault(); follow(ev);
  });
  function end(open) {
    clearTimeout(hold); var d = drag; drag = null; bar.classList.remove("lqDrag"); lens.classList.remove("lift"); S.ts = 1; unmag();
    if (open && d && d.on) {
      var b = nearest(S.x + S.w / 2); eat = true; setTimeout(function () { eat = false; }, 400);
      if (b && !b.classList.contains("on")) { tapSound(); showTab(b.dataset.t); } else sync();
    } else sync();
  }
  bar.addEventListener("pointerup", function (ev) { if (drag && ev.pointerId === drag.id) end(true); });
  bar.addEventListener("pointercancel", function (ev) { if (drag && ev.pointerId === drag.id) end(false); });
  bar.addEventListener("click", function (ev) { if (eat) { ev.stopPropagation(); ev.preventDefault(); eat = false; } }, true);
  bar.addEventListener("contextmenu", function (ev) { ev.preventDefault(); });
  window.addEventListener("resize", function () { touchMode(); sync(true); });
  touchMode();
  return { sync: sync };
})();
// Home's EQ button sets window.EQ_FROM = "home" before opening EQC: EQC's back button (and the left-edge swipe) then returns to Home
function showTab(t, keepChain) {
  if (t !== "eqc" && curTab === "eqc") window.EQ_FROM = "data";
  curTab = t; closeSide(); if (typeof SCR !== "undefined") SCR.close();
  $$("#tabs button").forEach(function (b) { b.classList.toggle("on", b.dataset.t === (t === "eqc" ? (window.EQ_FROM === "home" ? "home" : "data") : t)); });
  if (typeof LQ !== "undefined" && LQ) LQ.sync();
  ["home", "eqc", "world", "chains", "chainView", "learn", "data", "watch", "tech", "saved", "settings"].forEach(function (s) { $("#" + s).classList.add("hide"); });
  menuQuiet(); document.body.classList.toggle("onHome", t === "home"); document.body.classList.toggle("inChain", t === "chains"); applyTheme(t === "home");
  if (t === "chains" && CV.chain && keepChain !== false) { $("#chainView").classList.remove("hide"); setTimeout(CV.resize, 30); CV.flows(); }
  else { $("#" + t).classList.remove("hide"); }
  if (t === "chains" && (!CV.chain || keepChain === false)) renderChains();
  if (t === "saved") { showTab("settings"); return; }
  if (t === "home") HM.render();
  if (t === "eqc") EQ.render(); else if (typeof EQ !== "undefined" && EQ) EQ.stop();
  if (t === "learn") LN.render();
  if (t === "data") DT.render();
  if (t === "watch") WL.render();
  if (t === "tech") TC.render();
  if (t === "settings") renderSettings();
  if (t === "world") setTimeout(W.resize, 30);
  updClean();
}

/* ================= MENU -> ★ (scroll or tap empty space: the menu slides to the right edge and becomes a ★ button) ================= */
var tabStar = document.createElement("button"); tabStar.id = "tabStar"; tabStar.setAttribute("aria-label", "Show menu"); tabStar.innerHTML = icon("star"); document.body.appendChild(tabStar);
var quietT = 0;
function menuQuiet() { quietT = Date.now(); }
// Amey (3 Dec 2026): the menu stays open on the MAIN page of All chains, Learn, Data, Watchlist and Settings;
// on their sub-pages (any page with a back button) and on every other screen it still folds into the ★.
var MENU_KEEP = ["chains", "learn", "data", "watch", "settings"];
function menuKeep() {
  var t = MENU_KEEP.filter(function (id) { var e = $("#" + id); return e && !e.classList.contains("hide"); })[0];
  if (!t || !$("#chainView").classList.contains("hide")) return false;
  return !$$('#' + t + ' [id$="Bk"],#' + t + ' [id$="Bk2"],#' + t + ' [id$="Back"],#' + t + ' [id$="Back2"],#trm.on').some(function (b) { return b.offsetParent && b.getBoundingClientRect().width > 0; });
}
function menuMini(on) { if (on && (Date.now() - quietT < 700 || menuKeep())) return; document.body.classList.toggle("tabsMini", !!on); }
// after any tap (pages re-draw on click), open the menu again if we are now on one of those main pages
document.addEventListener("click", function () { setTimeout(function () { if (menuKeep()) document.body.classList.remove("tabsMini"); }, 60); }, true);
tabStar.onclick = function () { tapSound(); menuQuiet(); menuMini(false); };
document.addEventListener("pointerdown", function (ev) { if (ev.target.closest && ev.target.closest("#tabs,#tabStar,#sideNav")) return; menuMini(true); }, true);
document.addEventListener("scroll", function (ev) { if (ev.target && ev.target.closest && ev.target.closest("#tabs,#sideNav")) return; menuMini(true); if (typeof SN !== "undefined") SN.close(); }, true);
document.addEventListener("wheel", function () { menuMini(true); }, { capture: true, passive: true });

/* ================= GLASS SIDE MENU (Amey, 8 Dec 2026) =================
   The ★ now sits at the BOTTOM-LEFT. Tap it = a frosted-glass rail rises upward from the star (icons only).
   The small round arrow at its top widens it into a full glass panel (names, sections, folders that open/close,
   counters, sound switch). Tap an item = that page opens and the menu closes. Tap outside / ★ again / Esc = close.
   The bottom menu itself is unchanged (it still shows on the main pages of All chains, Learn, Data, Watchlist, Settings). */
var SN = (function () {
  var nav = document.createElement("nav"); nav.id = "sideNav"; nav.setAttribute("aria-label", "Menu"); document.body.appendChild(nav);
  ST.set.sn = ST.set.sn || { wide: false, open: { data: true } };
  var S = ST.set.sn, q = "";
  function hashGo(h) { location.hash = h; route(); }
  function dsId(kind, src) { var d = (window.SC_DATASETS || []).filter(function (x) { return x.kind === kind && (!src || x.src === src); })[0]; return d ? d.id : null; }
  function bbCount() { var d = (window.SC_DATASETS || []).filter(function (x) { return x.id === "news-bloomberg"; })[0]; var c = d && d.chunks && d.chunks[d.chunks.length - 1]; return c ? c.n : 0; }
  // [key, label, icon, action, badge?, dot?]
  function items() {
    var top = dsId("top"), all = dsId("all"), rep = dsId("report");
    return [
      { sec: "Main" },
      { k: "home", n: "Home", i: "home", go: function () { showTab("home"); } },
      { k: "world", n: "World map", i: "globe", go: function () { showTab("world"); } },
      { k: "chains", n: "All chains", i: "link", go: function () { showTab("chains", false); } },
      { sec: "Study" },
      { k: "learn", n: "Learn", i: "learn", go: function () { showTab("learn"); }, kids: [
        ["Learn home", function () { showTab("learn"); }],
        ["Books", function () { hashGo("learn=books"); }],
        ["Company case studies", function () { hashGo("learn=stories"); }],
        ["Valuation lab", function () { hashGo("learn=valuation"); }],
        ["Real company practice", function () { hashGo("learn=realq"); }],
        ["Terms", function () { hashGo("learn=terms"); }]] },
      { sec: "Research" },
      { k: "data", n: "Data", i: "table", go: function () { showTab("data"); }, kids: [
        ["EQC", function () { showTab("eqc"); }, null, true],
        top && ["Top Companies", function () { hashGo("data=" + top); }],
        all && ["All listed companies", function () { hashGo("data=" + all); }],
        rep && ["Reports", function () { hashGo("data=" + rep); }],
        ["Bloomberg", function () { hashGo("data=news-bloomberg"); }, bbCount() || null],
        ["Screener", function () { hashGo("data=news-screener"); }]].filter(Boolean) },
      { k: "watch", n: "Watchlist", i: "star", go: function () { showTab("watch"); }, badge: (ST.watch || []).length || null },
      { k: "tech", n: "Technicals", i: "candle", go: function () { showTab("tech"); } },
      { k: "settings", n: "Settings", i: "gear", go: function () { showTab("settings"); } }
    ];
  }
  function cur() { var t = curTab === "eqc" ? "data" : curTab; return t; }
  function render() {
    var L = items(), i = 0, wide = !!S.wide, ql = q.trim().toLowerCase();
    var h = '<div class="snIn">' +
      '<div class="snHead"><span class="snLogo">EQ</span><span class="snT"><b>Research Platform</b><small>Amey\'s workspace</small></span></div>' +
      '<label class="snI snSearch" style="--i:' + (i++) + '">' + icon("search") + (wide ? '<input id="snQ" type="search" autocomplete="off" placeholder="Jump to…" value="' + esc(q) + '">' : "") + '<span class="snTip">Search</span></label>';
    if (ql) { // search: every page and sub-page whose name matches
      var hits = []; L.forEach(function (it) { if (it.sec) return; if (it.n.toLowerCase().indexOf(ql) >= 0) hits.push([it.n, it.go, it.i]); (it.kids || []).forEach(function (c) { if (c[0].toLowerCase().indexOf(ql) >= 0) hits.push([c[0], c[1], it.i]); }); });
      h += '<div class="snSec">Results</div>' + (hits.length ? hits.map(function (x, j) { return '<button class="snI" data-h="' + j + '" style="--i:' + (i++) + '">' + icon(x[2]) + '<span class="snL">' + esc(x[0]) + "</span></button>"; }).join("") : '<p class="snNo">Nothing found</p>');
      SN._hits = hits;
    } else {
      L.forEach(function (it) {
        if (it.sec) { h += '<div class="snSec" style="--i:' + (i++) + '"><span>' + it.sec + "</span></div>"; return; }
        var on = cur() === it.k, op = !!(S.open && S.open[it.k]);
        h += '<div class="snRow' + (on ? " on" : "") + '"><button class="snI' + (on ? " on" : "") + '" data-k="' + it.k + '" style="--i:' + (i++) + '">' + icon(it.i) +
          '<span class="snL">' + it.n + "</span>" + (it.badge ? '<em class="snB">' + it.badge + "</em>" : "") + (it.kids && wide ? "" : "") + '<span class="snTip">' + it.n + (it.badge ? " · " + it.badge : "") + "</span></button>" +
          (it.kids ? '<button class="snFold' + (op ? " op" : "") + '" data-f="' + it.k + '" aria-label="Show more">' + icon("back") + "</button>" : "") + "</div>";
        if (it.kids) h += '<div class="snSub' + (op && wide ? " op" : "") + '"><div>' + it.kids.map(function (c, j) {
          return '<button class="snK" data-k="' + it.k + '" data-j="' + j + '"><i' + (c[3] ? ' class="lv"' : "") + "></i><span>" + esc(c[0]) + "</span>" + (c[2] ? '<em class="snB">' + c[2] + "</em>" : "") + "</button>"; }).join("") + "</div></div>";
      });
      h += '<div class="snLine"></div><div class="snI snSw" style="--i:' + (i++) + '">' + icon("sound") + '<span class="snL">Sound effects</span><button class="snTg' + (ST.set.sound ? " on" : "") + '" id="snSnd" role="switch" aria-checked="' + !!ST.set.sound + '" aria-label="Sound effects"><i></i></button><span class="snTip">Sound ' + (ST.set.sound ? "on" : "off") + "</span></div>";
    }
    h += '<div class="snFoot" style="--i:' + (i++) + '"><span class="snAv">A</span><span class="snT"><b>Amey</b><small>Research Platform</small></span></div></div>' + '<button class="snWide" id="snWide" aria-label="' + (wide ? "Make smaller" : "Make wider") + '">' + icon("back") + "</button>";
    nav.innerHTML = h; nav.classList.toggle("wide", wide);
    var all = items().filter(function (x) { return !x.sec; }), by = {}; all.forEach(function (x) { by[x.k] = x; });
    $$(".snI[data-k]", nav).forEach(function (b) { b.onclick = function () { pick(by[b.dataset.k].go); }; });
    $$(".snK", nav).forEach(function (b) { b.onclick = function () { pick(by[b.dataset.k].kids[+b.dataset.j][1]); }; });
    $$(".snI[data-h]", nav).forEach(function (b) { b.onclick = function () { pick(SN._hits[+b.dataset.h][1]); }; });
    $$(".snFold", nav).forEach(function (b) { b.onclick = function (e) { e.stopPropagation(); tapSound(); var k = b.dataset.f;
      if (!S.wide) { S.wide = true; S.open[k] = true; keep(); render(); return; }
      S.open[k] = !S.open[k]; keep(); b.classList.toggle("op", S.open[k]); b.parentNode.nextElementSibling.classList.toggle("op", S.open[k]); }; });
    $("#snWide").onclick = function (e) { e.stopPropagation(); tapSound(); S.wide = !S.wide; if (!S.wide) q = ""; keep(); render(); };
    $(".snSw", nav) && ($(".snSw", nav).onclick = function () { if (S.wide) return; ST.set.sound = !ST.set.sound; keep(); if (ST.set.sound) tapSound(); render(); });
    var sw = $("#snSnd"); if (sw) sw.onclick = function (e) { e.stopPropagation(); ST.set.sound = !ST.set.sound; keep(); if (ST.set.sound) tapSound(); sw.classList.toggle("on", !!ST.set.sound); sw.setAttribute("aria-checked", !!ST.set.sound); };
    var se = $(".snSearch", nav); se.onclick = function () { if (!S.wide) { S.wide = true; keep(); render(); setTimeout(function () { var x = $("#snQ"); if (x) x.focus(); }, 380); } };
    var qi = $("#snQ"); if (qi) qi.oninput = function () { q = qi.value; var p = qi.selectionStart; render(); var n = $("#snQ"); if (n) { n.focus(); try { n.setSelectionRange(p, p); } catch (e) {} } };
    // touch: a quick label pops beside the icon while the finger is down (only when the rail is narrow)
    $$(".snI", nav).forEach(function (b) { b.addEventListener("pointerdown", function (e) { if (e.pointerType !== "mouse" && !S.wide) { b.classList.add("tip"); setTimeout(function () { b.classList.remove("tip"); }, 700); } }); });
  }
  function keep() { save(); }
  function pick(fn) { tapSound(); close(); setTimeout(function () { fn(); document.body.classList.add("tabsMini"); }, 120); }
  function open() { if (document.body.classList.contains("snOpen")) return; q = ""; render(); void nav.offsetWidth; document.body.classList.add("snOpen"); }
  function close() { document.body.classList.remove("snOpen"); }
  function toggle() { document.body.classList.contains("snOpen") ? close() : open(); }
  document.addEventListener("pointerdown", function (e) { if (!document.body.classList.contains("snOpen")) return; if (e.target.closest && e.target.closest("#sideNav,#tabStar")) return; close(); }, true);
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") close(); });
  return { open: open, close: close, toggle: toggle, render: render };
})();
tabStar.onclick = function () { tapSound(); menuQuiet(); SN.toggle(); };

/* ================= CLEAN VIEW (round globe button) ================= */
function onMapScreen() { return !$("#world").classList.contains("hide") || !$("#chainView").classList.contains("hide"); }
function updClean() { var m = onMapScreen(); $("#cleanBtn").classList.toggle("hide", !m); if (!m) document.body.classList.remove("clean"); }
$("#cleanBtn").onclick = function () { tapSound(); if (!$("#world").classList.contains("hide")) { var sh = document.body.classList.toggle("wshow"); $("#cleanBtn").setAttribute("aria-pressed", sh ? "true" : "false"); return; } var on = document.body.classList.toggle("clean"); $("#results").classList.add("hide"); $("#cleanBtn").setAttribute("aria-pressed", on ? "true" : "false"); CV.reclamp(); };

/* ================= SEARCH ================= */
var sInp = $("#search"), sRes = $("#results");
$("#searchWrap").insertAdjacentHTML("afterbegin", icon("search"));
function searchAll(q) {
  q = q.trim().toLowerCase(); if (!q) return [];
  var out = [];
  CL.forEach(function (c) { if (c.name.toLowerCase().indexOf(q) >= 0) out.push({ t: "chain", id: c.id, label: c.name, sub: c.ready ? "Chain" : "Chain · coming next" }); });
  Object.keys(NODE).forEach(function (id) { var n = NODE[id]; var hay = (n.n + " " + (n.x || "") + " " + (n.nse || "") + " " + (CNAME[n.c] || "")).toLowerCase(); if (hay.indexOf(q) >= 0) out.push({ t: "node", id: id, label: flag(n.c) + " " + n.n, sub: n.nse ? "NSE: " + n.nse : ROLES[n.r].name }); });
  W.list.forEach(function (w) { var cc = w.a2, c = CO[cc]; var hay = (w.n + " " + (CNAME[cc] || "") + " " + (c ? c.exports.join(" ") : "")).toLowerCase(); if (hay.indexOf(q) >= 0) out.push({ t: "country", id: cc, label: flag(cc) + " " + ((c && c.name) || w.n), sub: "Country" }); });
  SPOTS.forEach(function (s) { if ((s.name + " " + s.note).toLowerCase().indexOf(q) >= 0) out.push({ t: "spot", id: s.id, label: "🌊 " + s.name, sub: "Sea chokepoint" }); });
  /* product words */
  Object.keys(NODE).forEach(function (id) { var n = NODE[id]; if (out.some(function (o) { return o.id === id; })) return; if ((n.d + " " + n.w).toLowerCase().indexOf(q) >= 0 && q.length > 3) out.push({ t: "node", id: id, label: flag(n.c) + " " + n.n, sub: "mentions “" + q + "”" }); });
  return out.slice(0, 24);
}
var sItems = [];
sInp.addEventListener("input", function () {
  sItems = searchAll(sInp.value);
  if (!sInp.value.trim()) { sRes.classList.add("hide"); return; }
  sRes.innerHTML = sItems.length ? sItems.map(function (r, i) { return '<div class="r' + (i === 0 ? " on" : "") + '" data-i="' + i + '"' + (r.t === "node" && NODE[r.id] ? wlA(NODE[r.id].n, NODE[r.id].nse) : "") + ">" + esc(r.label) + "<small>" + esc(r.sub) + "</small></div>"; }).join("") : '<div class="r muted">No match</div>';
  sRes.classList.remove("hide");
  $$(".r[data-i]", sRes).forEach(function (d) { d.onclick = function () { pickSearch(sItems[+d.dataset.i]); }; });
});
sInp.addEventListener("keydown", function (e) { if (e.key === "Enter" && sItems[0]) pickSearch(sItems[0]); if (e.key === "Escape") { sInp.value = ""; sRes.classList.add("hide"); } });
document.addEventListener("pointerdown", function (e) { if (!$("#searchWrap").contains(e.target)) sRes.classList.add("hide"); });
function pickSearch(r) {
  sRes.classList.add("hide"); sInp.value = ""; sInp.blur(); tapSound();
  if (r.t === "chain") openChain(r.id);
  else if (r.t === "node") openChain(NODE[r.id].chain, r.id);
  else if (r.t === "country") { showTab("world"); setTimeout(function () { W.zoomCountry(r.id); }, 80); }
  else if (r.t === "spot") { showTab("world"); setTimeout(function () { W.openSpot(r.id); }, 80); }
}

/* ================= WORLD MAP ================= */
var W = (function () {
  var WD = window.SC_WORLD, svg = $("#worldSvg"), MW = WD.W, MH = WD.H, SS = WD.S, Y0 = WD.Y0;
  function ym(lat) { return 1.25 * Math.log(Math.tan(Math.PI / 4 + 0.4 * lat * Math.PI / 180)); }
  function pr(lon, lat) { lat = Math.max(-89, Math.min(89, lat)); return [(lon + 180) * MW / 360, SS * (Y0 - ym(lat))]; }
  function inv(x, y) { var m = Y0 - y / SS; return [x * 360 / MW - 180, (Math.atan(Math.exp(m / 1.25)) - Math.PI / 4) / 0.4 * 180 / Math.PI]; }
  var SHORT = { CD: "DR Congo", CG: "Congo", KR: "South Korea", KP: "North Korea", CF: "C. African Rep.", AE: "UAE", BA: "Bosnia & Herz.", DO: "Dominican Rep.", TT: "Trinidad & Tobago", TF: "Fr. S. Antarctic Lands" };
  var LONG = { CD: "DR Congo (Democratic Republic of the Congo)", CG: "Republic of the Congo", KR: "South Korea", KP: "North Korea", AE: "United Arab Emirates", US: "United States" };
  var WC = {}; WD.countries.forEach(function (c) { WC[c.a2] = c; if (LONG[c.a2]) c.n = LONG[c.a2]; if (!CNAME[c.a2]) CNAME[c.a2] = SHORT[c.a2] || c.n; });
  var CAP = {}; WD.caps.forEach(function (c) { CAP[c.a3] = c; });
  var GDPR = {}; (window.SC_GDP ? window.SC_GDP.list : []).forEach(function (r, i) { GDPR[r[0]] = { rank: i + 1, v: r[1] }; });
  var NOTES = window.SC_PLACE_NOTES || {};
  var vb = { x: 0, y: 0, w: MW, h: MH }, home = null, riskMode = false, showRoutes = true, selected = null, power = false, lastBucket = null;

  svg.innerHTML = '<defs><marker id="ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="4" markerHeight="4" orient="auto-start-reverse"><path d="M1 1L9 5L1 9z" fill="context-stroke"/></marker></defs>';
  var gSea = el("g", {}, svg), gGrat = el("g", { "class": "grat" }, svg), gC = el("g", {}, svg), gR = el("g", {}, svg), gDep = el("g", {}, svg),
      gSeaL = el("g", {}, svg), gCap = el("g", {}, svg), gL = el("g", {}, svg), gS = el("g", {}, svg), gRisk = el("g", {}, svg);
  el("rect", { x: -MW, y: -MH, width: MW * 3, height: MH * 3, "class": "sea" }, gSea);
  /* graticule every 30° */
  for (var lo = -150; lo <= 150; lo += 30) { var a = pr(lo, 84), b = pr(lo, -58); el("path", { d: "M" + a[0] + " " + a[1] + "V" + b[1] }, gGrat); }
  [-30, 0, 30, 60].forEach(function (la) { var y = pr(0, la)[1]; el("path", { d: "M0 " + y + "H" + MW, "class": la === 0 ? "eq" : "" }, gGrat); });

  /* countries (low detail when far, full detail when zoomed in) */
  var PATHS = [], hiDetail = false;
  WD.countries.forEach(function (c) {
    var cls = "ctry m" + (c.mc || 1) + (GDPR[c.a2] ? " top" : "") + (CO[c.a2] ? " pw-" + CO[c.a2].cat : "");
    PATHS.push({ e: el("path", { d: c.dl || c.d, "class": cls, "data-cc": c.a2 }, gC), c: c });
  });
  /* labels */
  var LBL = [];
  WD.countries.forEach(function (c) {
    if (c.a2.length !== 2) return;
    var sz = c.lr <= 2 ? "l1" : c.lr <= 3 ? "l2" : c.lr <= 4 ? "l3" : "l4";
    var t = el("text", { x: c.lx, y: c.ly, "text-anchor": "middle", "dominant-baseline": "central", "class": "cl " + sz }, gL);
    t.textContent = SHORT[c.a2] || c.n;
    var txt = SHORT[c.a2] || c.n, fs = { l1: 11.5, l2: 10.5, l3: 9.5, l4: 9 }[sz], up = c.lr <= 3;
    LBL.push({ e: t, ml: c.ml, cc: c.a2, x: c.lx, y: c.ly, wf: txt.length * fs * (up ? 0.72 : 0.56) + 4, hf: fs + 2, pri: c.lr * 1000 - (c.ar || 0) });
  });
  LBL.sort(function (a, b) { return a.pri - b.pri; });
  var CAPL = [];
  WD.caps.forEach(function (c) {
    var g = el("g", { "class": "cap" }, gCap);
    var d = el("text", { x: c.x, y: c.y, "text-anchor": "middle", "dominant-baseline": "central", "class": "capDot" }, g); d.textContent = "●";
    var t = el("text", { x: c.x, y: c.y, dx: 0, "class": "capTxt" }, g); t.textContent = c.n;
    var cc = null; WD.countries.forEach(function (k) { if (k.a3 === c.a3) cc = k; });
    CAPL.push({ e: g, ml: cc ? cc.ml : 5, x: c.x, y: c.y, wf: 8 + c.n.length * 5.4, hf: 12 });
  });
  var SEAL = [];
  (WD.seas || []).forEach(function (s) {
    var t = el("text", { x: s.x, y: s.y, "text-anchor": "middle", "dominant-baseline": "central", "class": "seaTxt r" + s.r }, gSeaL); t.textContent = s.n;
    SEAL.push({ e: t, r: s.r });
  });

  var RC = { tech: "#A78BFA", energy: "#FBBF24", materials: "#2DD4BF", factory: "#FB923C" };
  function curve(a, b, bend) {
    var dx = b[0] - a[0], mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2;
    var cy = my - Math.abs(dx) * (bend || 0.22) - 6;
    return "M" + a[0] + " " + a[1] + " Q" + mx + " " + cy + " " + b[0] + " " + b[1];
  }
  var CTR_FIX = { US: [-98, 39], CA: [-100, 56], RU: [60, 58], FR: [2.5, 46.6], NO: [9, 61], CL: [-71, -30] };
  function ctr(cc) { if (CTR_FIX[cc]) return pr(CTR_FIX[cc][0], CTR_FIX[cc][1]); var c = WC[cc]; return c ? [c.lx, c.ly] : null; }
  ROUTES.forEach(function (r) {
    var a = ctr(r.from), b = ctr(r.to); if (!a || !b) return;
    var p = el("path", { d: curve(a, b, 0.22), "class": "route", stroke: RC[r.cat], "marker-end": "url(#ah)", pathLength: 100 }, gR);
    el("title", {}, p).textContent = r.label;
  });
  /* scaled point items (spots, risks) */
  var PTS = [];
  function ptItem(parent, x, y, attrs) { var g = el("g", attrs, parent); PTS.push({ g: g, x: x, y: y }); return g; }
  SPOTS.forEach(function (s) {
    var c = pr(s.lon, s.lat), g = ptItem(gS, c[0], c[1], { "class": "spot choke", "data-spot": s.id });
    el("circle", { r: 13, "class": "hit" }, g);
    el("path", { d: "M0 -7L7 0L0 7L-7 0Z", "class": "h" }, g); el("path", { d: "M0 -5L5 0L0 5L-5 0Z", "class": "c" }, g);
    var t = el("text", { x: 9, y: 4, "class": "spotTxt" }, g); t.textContent = s.name;
  });
  function drawRisks() {
    gRisk.innerHTML = ""; PTS = PTS.filter(function (p) { return !!p.g.parentNode; });
    ST.risks.forEach(function (r) { var c = pr(r.lon, r.lat), g = ptItem(gRisk, c[0], c[1], { "class": "spot risk", "data-risk": r.id }); el("circle", { r: 12, "class": "hit" }, g); el("circle", { r: 8, "class": "h" }, g); el("circle", { r: 5, "class": "c" }, g); var t = el("text", { x: 9, y: 4, "class": "spotTxt", style: "fill:#FF6B81" }, g); t.textContent = r.title; });
    placePts();
  }
  var K = 1;
  function placePts() { PTS.forEach(function (p) { p.g.setAttribute("transform", "translate(" + p.x + "," + p.y + ") scale(" + K + ")"); }); }
  function labelVis() {
    var wz = Math.log(MW / vb.w) / Math.LN2 + 2.3, bucket = Math.round(wz * 4);
    if (bucket === lastBucket) return; lastBucket = bucket;
    hiDetail = wz >= 3.2;
    LBL.forEach(function (l) { l.e.classList.toggle("hd", l.ml > wz + 0.35); });
    var capOn = wz >= 3.9; CAPL.forEach(function (c) { c.e.classList.toggle("hd", !capOn || c.ml > wz + 0.2); });
    svg.classList.toggle("far", wz < 3.1);
    /* hide labels that would overlap (bigger countries win) */
    var placed = [];
    function tryPlace(b) { for (var i = 0; i < placed.length; i++) { var p = placed[i]; if (b[0] < p[2] && b[2] > p[0] && b[1] < p[3] && b[3] > p[1]) return false; } placed.push(b); return true; }
    LBL.forEach(function (l) { if (l.e.classList.contains("hd")) return; var hw = l.wf * K / 2, hh = l.hf * K / 2; if (!tryPlace([l.x - hw, l.y - hh, l.x + hw, l.y + hh])) l.e.classList.add("hd"); });
    CAPL.forEach(function (c) { if (c.e.classList.contains("hd")) return; if (!tryPlace([c.x - 4 * K, c.y - 6 * K, c.x + c.wf * K, c.y + 6 * K])) c.e.classList.add("hd"); });
    flowVis(wz, tryPlace);
    SEAL.forEach(function (s) { var need = s.r === 0 ? 0 : s.r === 1 ? 2.9 : s.r === 2 ? 3.7 : 4.5; s.e.classList.toggle("hd", wz < need || (s.r === 0 && wz > 5.2)); });
  }
  /* fast: while moving only the viewBox changes; sizes/labels settle when movement stops */
  /* Smooth motion: while the map moves we slide/scale the already-drawn picture (fast, done by the GPU)
     and only redraw it when it gets too blurry or an edge shows. Full detail + labels settle when motion stops. */
  var settleT = null, rafP = null, pendV = null, cvb = null, animId = 0, flying = false;
  function commit() {
    cvb = { x: vb.x, y: vb.y, w: vb.w, h: vb.h };
    svg.setAttribute("viewBox", vb.x + " " + vb.y + " " + vb.w + " " + vb.h); svg.style.transform = "";
    var px = svg.clientWidth || 1000; K = vb.w / px; svg.style.setProperty("--k", K); placePts(); labelVis();
  }
  function settle() { clearTimeout(settleT); settleT = null; commit(); detail(); svg.classList.remove("moving"); }
  function box() { return svg.parentNode.getBoundingClientRect(); }
  /* full-detail borders only for countries on screen; the rest stay light */
  function detail() {
    var mx = vb.w * 0.5, my = vb.h * 0.5, x0 = vb.x - mx, x1 = vb.x + vb.w + mx, y0 = vb.y - my, y1 = vb.y + vb.h + my;
    PATHS.forEach(function (p) { var b = p.c.bb, hi = hiDetail && b[0] < x1 && b[2] > x0 && b[1] < y1 && b[3] > y0, off = b[2] < x0 || b[0] > x1 || b[3] < y0 || b[1] > y1;
      var st = hi ? 2 : 1; if (p.st !== st) { p.st = st; p.e.setAttribute("d", hi ? p.c.d : (p.c.dl || p.c.d)); } });
  }
  function setVB(v, now) {
    vb = v;
    if (now || !cvb) return settle();
    svg.classList.add("moving");
    var sx = cvb.w / v.w, sy = cvb.h / v.h,
        gx = Math.max(cvb.x - v.x, v.x + v.w - cvb.x - cvb.w) / v.w, gy = Math.max(cvb.y - v.y, v.y + v.h - cvb.y - cvb.h) / v.h;
    var lim = flying ? 2.6 : 1.6, gap = flying ? 0.14 : 0.08;
    if (sx > lim || sx < 0.7 || gx > gap || gy > gap) commit();
    else svg.style.transform = "translate(" + ((cvb.x - v.x) / v.w * svg.clientWidth) + "px," + ((cvb.y - v.y) / v.h * svg.clientHeight) + "px) scale(" + sx + "," + sy + ")";
    clearTimeout(settleT); settleT = setTimeout(settle, 120);
  }
  function setVBraf(v) { pendV = v; if (rafP) return; rafP = requestAnimationFrame(function () { rafP = null; if (pendV) setVB(pendV); }); }
  drawRisks();
  /* ================= WORLD FLOW MAP (ships, flights, pipelines, rail, cables, India detail) ================= */
  var FL = window.SC_FLOWS || null, IND = FL ? FL.india : null;
  var LY = ST.layers = ST.layers || {};
  var LDEF = { oil: 1, lng: 1, box: 1, bulk: 1, grain: 1, car: 1, pax: 1, cargo: 1, pipe: 1, rail: 1, cable: 0, ports: 1, aps: 1, india: 1, onlyIN: 0, colors: 0, links: 0, anim: 1 };
  Object.keys(LDEF).forEach(function (k) { if (LY[k] === undefined) LY[k] = LDEF[k]; });
  var AIRC = { pax: ["Passenger flights", "#E2E8F0"], cargo: ["Cargo flights", "#FCD34D"] };
  var PIPEC = { oil: ["Oil pipeline", "#EAB308"], gas: ["Gas pipeline", "#2DD4BF"], dead: ["Not working", "#64748B"] };
  var INFC = { oil: ["Crude oil pipeline", "#EAB308"], gas: ["Gas pipeline", "#2DD4BF"], rail: ["Freight railway", "#FB923C"], coal: ["Coal & ore route", "#FB923C"], road: ["Expressway", "#E2E8F0"] };
  var FI = {}, gFl = null, gFlP = null, gInd = null, gIndP = null, SITEL = [], PORTL = [], CITYL = [], flSel = null;
  function fItem(key) { return FI[key]; }
  function ln(parent, key, d, color, w, kind, extra) {
    var g = el("g", { "class": "ln " + kind, "data-k": key, style: "--c:" + color + ";--w:" + w }, parent);
    el("path", { d: d, "class": "base" }, g);
    if (kind !== "cable") el("path", { d: d, "class": "dots" }, g);
    if (extra !== "nohit") el("path", { d: d, "class": "hit", "data-fl": key }, g);
    return g;
  }
  function buildFlows() {
    if (!FL) return;
    gFl = el("g", { "class": "fl" }); svg.insertBefore(gFl, gR);
    gFlP = el("g", { "class": "flp" }); svg.insertBefore(gFlP, gS);
    var gCab = el("g", { "class": "fCab" }, gFl), gPipe = el("g", { "class": "fPipe" }, gFl), gRail = el("g", { "class": "fRail" }, gFl),
        gAir = el("g", { "class": "fAir" }, gFl), gLane = el("g", { "class": "fLane" }, gFl);
    gInd = el("g", { "class": "fInd" }); svg.insertBefore(gInd, gFl);
    el("path", { d: IND.lines, "class": "inState" }, gInd);
    var gIF = el("g", { "class": "inFlows" }, gInd);
    FL.cables.forEach(function (c) { FI["cable:" + c.id] = { t: "cable", x: c }; c.g = ln(gCab, "cable:" + c.id, c.d, "#60A5FA", 1, "cable"); });
    FL.pipes.forEach(function (p) { FI["pipe:" + p.id] = { t: "pipe", x: p }; p.g = ln(gPipe, "pipe:" + p.id, p.d, PIPEC[p.cat][1], 0.6 + p.w * 0.35, "pipe " + p.cat); });
    FL.rails.forEach(function (r) { FI["rail:" + r.id] = { t: "rail", x: r }; r.g = ln(gRail, "rail:" + r.id, r.d, "#FB923C", 0.6 + r.w * 0.35, "rail"); });
    FL.air.forEach(function (a) { FI["air:" + a.id] = { t: "air", x: a }; a.g = ln(gAir, "air:" + a.id, a.d, AIRC[a.cat][1], 0.35 + a.w * 0.18, "air " + a.cat, "nohit"); });
    FL.lanes.forEach(function (l) { FI["lane:" + l.id] = { t: "lane", x: l }; l.g = ln(gLane, "lane:" + l.id, l.d, FL.cats[l.cat][1], 0.5 + l.w * 0.42, "sea " + l.cat); });
    IND.flows.forEach(function (f) { FI["iflow:" + f.id] = { t: "iflow", x: f }; f.g = ln(gIF, "iflow:" + f.id, f.d, INFC[f.cat][1], f.cat === "road" ? 0.7 : 1, "inf " + f.cat); });
    /* points: ports, airports, India cities & sites */
    var gPort = el("g", { "class": "fPorts" }, gFlP), gAp = el("g", { "class": "fAps" }, gFlP), gCity = el("g", { "class": "fCity" }, gFlP), gSite = el("g", { "class": "fSites" }, gFlP);
    gIndP = { city: gCity, site: gSite };
    IND.states.forEach(function (s) { var t = el("text", { x: s.p[0], y: s.p[1], "text-anchor": "middle", "dominant-baseline": "central", "class": "inStateTxt" }, gInd); t.textContent = s.n.toUpperCase(); s.e = t; });
    IND.cities.forEach(function (c) { var g = ptItem(gCity, c.p[0], c.p[1], { "class": "city r" + c.r }); el("circle", { r: c.r === 1 ? 2.6 : 2 }, g); var t = el("text", { x: 5, y: 3.5, "class": "cityTxt" }, g); t.textContent = c.n;
      CITYL.push({ e: g, t: t, x: c.p[0], y: c.p[1], need: c.r === 1 ? 4.0 : c.r === 2 ? 4.7 : 5.4, wf: 8 + c.n.length * 5.6, hf: 12 }); });
    IND.sites.forEach(function (s, i) { var col = IND.cats[s.cat][1], g = ptItem(gSite, s.p[0], s.p[1], { "class": "site c-" + s.cat, "data-site": i });
      el("circle", { r: 11, "class": "hit" }, g); el("circle", { r: 4.2, "class": "o", style: "fill:" + col }, g); var t = el("text", { x: 7, y: 3.5, "class": "siteTxt" }, g); t.textContent = s.n;
      SITEL.push({ e: g, t: t, x: s.p[0], y: s.p[1], wf: 10 + s.n.length * 5.4, hf: 12, cat: s.cat }); });
    FL.airports.forEach(function (a) { var g = ptItem(gAp, a.p[0], a.p[1], { "class": "ap b" + a.big + (a.c === "IN" ? " in" : ""), "data-ap": a.id });
      el("circle", { r: 11, "class": "hit" }, g); el("path", { d: "M0 -4.2L1 -1.2L4.2 0.4L4.2 1.4L1 0.6L0.7 3L1.8 3.8L1.8 4.4L0 3.9L-1.8 4.4L-1.8 3.8L-0.7 3L-1 0.6L-4.2 1.4L-4.2 0.4L-1 -1.2Z", "class": "pl", transform: "scale(" + (a.big >= 2 ? 1.15 : 0.95) + ")" }, g);
      var t = el("text", { x: 7, y: 3.5, "class": "apTxt" }, g); t.textContent = a.n; PORTL.push({ e: g, t: t, x: a.p[0], y: a.p[1], need: a.big >= 3 ? 3.4 : a.big === 2 ? 4.2 : 5.0, wf: 10 + a.n.length * 5.6, hf: 12, ap: 1 }); });
    FL.ports.forEach(function (p) { var g = ptItem(gPort, p.p[0], p.p[1], { "class": "port b" + p.big, "data-port": p.id });
      el("circle", { r: 11, "class": "hit" }, g); el("circle", { r: p.big >= 3 ? 4.4 : p.big === 2 ? 3.6 : 2.8, "class": "o" }, g); el("circle", { r: p.big >= 3 ? 1.8 : 1.4, "class": "i" }, g);
      var t = el("text", { x: 7, y: 3.5, "class": "portTxt" }, g); t.textContent = p.n; PORTL.push({ e: g, t: t, x: p.p[0], y: p.p[1], need: p.big >= 3 ? 2.9 : p.big === 2 ? 3.7 : 4.5, wf: 10 + p.n.length * 5.6, hf: 12 }); });
    placePts(); applyLayers();
  }
  /* which items are visible right now */
  function applyLayers() {
    if (!FL) return;
    svg.classList.toggle("flowmode", !LY.colors); svg.classList.toggle("noanim", !LY.anim);
    gR.style.display = LY.links ? "" : "none";
    FL.lanes.forEach(function (l) { l.g.style.display = LY[l.cat] && (!LY.onlyIN || l.ind) ? "" : "none"; });
    FL.air.forEach(function (a) { var ia = a.a, ib = a.b, isIN = /^(DEL|BOM|BLR|HYD|MAA|CCU|AMD|COK)$/.test(ia) || /^(DEL|BOM|BLR|HYD|MAA|CCU|AMD|COK)$/.test(ib); a.g.style.display = LY[a.cat] && (!LY.onlyIN || isIN) ? "" : "none"; });
    FL.pipes.forEach(function (p) { p.g.style.display = LY.pipe && !LY.onlyIN ? "" : "none"; });
    FL.rails.forEach(function (r) { r.g.style.display = LY.rail && !LY.onlyIN ? "" : "none"; });
    FL.cables.forEach(function (c) { c.g.style.display = LY.cable ? "" : "none"; });
    gFlP.querySelector(".fPorts").style.display = LY.ports ? "" : "none";
    gFlP.querySelector(".fAps").style.display = LY.aps ? "" : "none";
    gInd.style.display = LY.india ? "" : "none"; gIndP.city.style.display = gIndP.site.style.display = LY.india ? "" : "none";
    legend(); lastBucket = null; labelVis();
  }
  /* zoom-based detail: India layer, point labels (called from labelVis) */
  function flowVis(wz, tryPlace) {
    if (!FL) return;
    var inView = vb.x < 720 && vb.x + vb.w > 640 && vb.y < 270 && vb.y + vb.h > 170;
    gFl.classList.toggle("deep", wz >= 4.6);
    gInd.classList.toggle("zIn", wz >= 3.3 && inView); gInd.classList.toggle("zIn2", wz >= 4.3 && inView);
    var siteOn = LY.india && inView && (wz >= 3.7 || selected === "IN");
    gIndP.site.classList.toggle("on", siteOn);
    SITEL.forEach(function (s) { s.t.classList.add("hd"); });
    CITYL.forEach(function (c) { var on = LY.india && inView && wz >= c.need - 0.6; c.e.classList.toggle("hd", !on); c.t.classList.add("hd"); if (on && wz >= c.need && tryPlace([c.x - 2 * K, c.y - 6 * K, c.x + c.wf * K, c.y + 6 * K])) c.t.classList.remove("hd"); });
    PORTL.forEach(function (p) { p.t.classList.add("hd"); if (wz >= p.need && tryPlace([p.x - 3 * K, p.y - 6 * K, p.x + p.wf * K, p.y + 6 * K])) p.t.classList.remove("hd"); });
    if (siteOn && wz >= 5.2) SITEL.forEach(function (s) { if (!s.e.classList.contains("off") && tryPlace([s.x - 3 * K, s.y - 6 * K, s.x + s.wf * K, s.y + 6 * K])) s.t.classList.remove("hd"); });
  }
  function clearFlowSel() { flSel = null; if (gFl) { gFl.classList.remove("focus"); $$(".ln.on", gFl).forEach(function (g) { g.classList.remove("on"); }); gInd.classList.remove("focus"); $$(".ln.on", gInd).forEach(function (g) { g.classList.remove("on"); }); } }
  function focusFlow(key) {
    clearFlowSel(); flSel = key; var it = FI[key]; if (!it) return;
    var g = it.x.g; g.classList.add("on"); (it.t === "iflow" ? gInd : gFl).classList.add("focus"); if (it.t === "iflow") gFl.classList.add("focus");
    g.style.display = "";
  }
  function coList(refs) { return (refs || []).map(function (k) { var p = k.split(":"); return D[p[0]] && D[p[0]].byId[p[1]] ? { cid: p[0], n: D[p[0]].byId[p[1]] } : null; }).filter(Boolean); }
  function srcHtml(v, s) {
    if (!v) return "";
    return '<div class="fv"><div class="fvNum">' + esc(v) + "</div>" + (s ? '<a class="srcLink" href="' + esc(s.url) + '" target="_blank" rel="noopener">Source: ' + esc(s.src) + (s.date ? " · " + esc(s.date) : "") + " ↗</a>" : "") + "</div>";
  }
  var VIAN = { hormuz: "Strait of Hormuz", malacca_m: "Strait of Malacca", bab: "Bab el-Mandeb (Red Sea)", portsaid: "Suez Canal", cape: "Cape of Good Hope", panama_p: "Panama Canal", lombok: "Lombok Strait", taiwan_str: "Taiwan Strait", gib: "Strait of Gibraltar", bosporus: "Bosporus" };
  var KIND = { lane: "Ship route", pipe: "Pipeline", rail: "Freight railway", cable: "Undersea internet cable", air: "Air route", iflow: "Inside India" };
  function openFlow(key) {
    var it = FI[key]; if (!it) return; var x = it.x; tapSound(); selected = "flow";
    $$(".ctry", gC).forEach(function (p) { p.classList.remove("dim", "sel"); });
    focusFlow(key); focusBox(x.bb);
    var col = it.t === "lane" ? FL.cats[x.cat][1] : it.t === "pipe" ? PIPEC[x.cat][1] : it.t === "rail" ? "#FB923C" : it.t === "cable" ? "#60A5FA" : it.t === "air" ? AIRC[x.cat][1] : INFC[x.cat][1];
    var sub = it.t === "lane" ? FL.cats[x.cat][0] : it.t === "pipe" ? PIPEC[x.cat][0] : it.t === "iflow" ? INFC[x.cat][0] : KIND[it.t];
    var hd = '<div class="fIco" style="--c:' + col + '"></div><div class="t"><h2>' + esc(x.n) + '</h2><div class="muted small">' + esc(sub) + "</div></div><button class=\"iconbtn\" id=\"wHome\">" + icon("globe") + "</button>";
    var cos = coList(x.co), bd = "<p>" + esc(x.what || "") + "</p>" + srcHtml(x.v, x.s);
    if (x.via && x.via.length) bd += '<h3>Passes through</h3><div class="chips">' + x.via.map(function (v) { return '<span class="pill">' + esc(VIAN[v] || v) + "</span>"; }).join("") + "</div>";
    if (x.km) bd += '<div class="kv" style="margin-top:12px"><div class="k">Sea distance</div><div>about ' + x.km.toLocaleString("en-IN") + ' km <span class="ap">approx</span></div></div>';
    if (cos.length) bd += "<h3>Companies on this route</h3>" + companyButtons(cos);
    bd += '<p class="small muted" style="margin-top:16px">Moving dots show the direction of trade, not live ship positions. Routes are drawn along typical sea lanes.</p>';
    openSide(hd, bd); $("#wHome").onclick = goHome; wireNodes();
  }
  /* several routes under the finger → let the user choose */
  function pickFlow(cx, cy, first) {
    var keys = [];
    (document.elementsFromPoint ? document.elementsFromPoint(cx, cy) : []).forEach(function (e) { var k = e.getAttribute && e.getAttribute("data-fl"); if (k && keys.indexOf(k) < 0 && e.parentNode.style.display !== "none") keys.push(k); });
    if (keys.length <= 1) return openFlow(first);
    tapSound();
    openSide('<div style="font-size:30px;line-height:1">🧭</div><div class="t"><h2>' + keys.length + ' routes here</h2><div class="muted small">Pick one to see details</div></div><button class="iconbtn" id="wHome">' + icon("globe") + "</button>",
      keys.map(function (k) { var it = FI[k], x = it.x, col = it.t === "lane" ? FL.cats[x.cat][1] : it.t === "pipe" ? PIPEC[x.cat][1] : it.t === "rail" ? "#FB923C" : it.t === "cable" ? "#60A5FA" : INFC[x.cat] ? INFC[x.cat][1] : "#fff";
        return '<button class="cobtn" data-flk="' + k + '"><span class="fDot" style="background:' + col + '"></span>' + esc(x.n) + "</button>"; }).join(""));
    $("#wHome").onclick = goHome; wireFlk();
  }
  function laneBtn(l) { return '<button class="cobtn" data-flk="lane:' + l.id + '"><span class="fDot" style="background:' + FL.cats[l.cat][1] + '"></span>' + esc(l.n) + "</button>"; }
  function wireFlk() { $$("[data-flk]", side).forEach(function (b) { b.onclick = function () { openFlow(b.dataset.flk); }; }); }
  function openPort(id) {
    var p = FL.ports.filter(function (x) { return x.id === id; })[0]; if (!p) return; tapSound(); selected = "port";
    clearFlowSel(); focusBox([p.p[0] - 22, p.p[1] - 13, p.p[0] + 22, p.p[1] + 13]);
    var ls = FL.lanes.filter(function (l) { return p.lanes.indexOf(l.id) >= 0; }), cos = coList(p.co);
    openSide('<div style="font-size:30px;line-height:1">⚓</div><div class="t"><h2>' + esc(p.n) + '</h2><div class="muted small">' + flag(p.c) + " " + esc(CNAME[p.c] || p.c) + " · Sea port</div></div><button class=\"iconbtn\" id=\"wHome\">" + icon("globe") + "</button>",
      "<p>" + esc(p.d) + "</p>" + srcHtml(p.v, p.s) + (ls.length ? "<h3>Ship routes from here (" + ls.length + ")</h3>" + ls.map(laneBtn).join("") : "") + (cos.length ? "<h3>Companies</h3>" + companyButtons(cos) : ""));
    $("#wHome").onclick = goHome; wireFlk(); wireNodes();
  }
  function openAirport(code) {
    var a = FL.airports.filter(function (x) { return x.id === code; })[0]; if (!a) return; tapSound(); selected = "ap";
    clearFlowSel(); focusBox([a.p[0] - 22, a.p[1] - 13, a.p[0] + 22, a.p[1] + 13]);
    var rs = FL.air.filter(function (r) { return r.a === code || r.b === code; }), cos = coList(a.co);
    if (rs.length) { gFl.classList.add("focus"); rs.forEach(function (r) { r.g.classList.add("on"); r.g.style.display = ""; }); }
    openSide('<div style="font-size:30px;line-height:1">✈️</div><div class="t"><h2>' + esc(a.n) + '</h2><div class="muted small">' + flag(a.c) + " " + esc(CNAME[a.c] || a.c) + " · Airport " + esc(a.id) + "</div></div><button class=\"iconbtn\" id=\"wHome\">" + icon("globe") + "</button>",
      (a.d ? "<p>" + esc(a.d) + "</p>" : "") + srcHtml(a.v, a.s) + (rs.length ? "<h3>Main routes (" + rs.length + ")</h3>" + rs.map(function (r) { return '<div class="fRow"><span class="fDot" style="background:' + AIRC[r.cat][1] + '"></span><div><b>' + esc(r.n) + "</b>" + (r.what ? '<div class="small muted">' + esc(r.what) + "</div>" : "") + (r.v ? '<div class="small">' + esc(r.v) + (r.s ? ' <a class="srcLink" href="' + esc(r.s.url) + '" target="_blank" rel="noopener">' + esc(r.s.src) + " ↗</a>" : "") + "</div>" : "") + "</div></div>"; }).join("") : "") + (cos.length ? "<h3>Companies</h3>" + companyButtons(cos) : ""));
    $("#wHome").onclick = goHome; wireNodes();
  }
  function openSite(i) {
    var s = IND.sites[i]; if (!s) return; tapSound(); selected = "site";
    clearFlowSel(); focusBox([s.p[0] - 6, s.p[1] - 4, s.p[0] + 6, s.p[1] + 4]);
    var c = IND.cats[s.cat], cos = coList(s.co), near = IND.sites.filter(function (o) { return o !== s && Math.hypot(o.p[0] - s.p[0], o.p[1] - s.p[1]) < 2.2; });
    openSide('<div class="fIco dotc" style="--c:' + c[1] + '"></div><div class="t"><h2>' + esc(s.n) + '</h2><div class="muted small">🇮🇳 India · ' + esc(c[0]) + "</div></div><button class=\"iconbtn\" id=\"wHome\">" + icon("globe") + "</button>",
      "<p>" + esc(s.d) + "</p>" + (cos.length ? "<h3>Companies</h3>" + companyButtons(cos) : "") +
      (near.length ? "<h3>Nearby</h3>" + near.map(function (o) { return '<button class="cobtn" data-site2="' + IND.sites.indexOf(o) + '"><span class="fDot" style="background:' + IND.cats[o.cat][1] + '"></span>' + esc(o.n) + "</button>"; }).join("") : "") +
      '<div class="sep"></div><button class="btn" id="backIN">🇮🇳 Back to India</button>');
    $("#wHome").onclick = goHome; wireNodes(); $("#backIN").onclick = function () { zoomCountry("IN"); };
    $$("[data-site2]", side).forEach(function (b) { b.onclick = function () { openSite(+b.dataset.site2); }; });
  }
  /* India section added to India's country panel */
  function indiaPanelHtml() {
    if (!IND) return "";
    var cnt = {}; IND.sites.forEach(function (s) { cnt[s.cat] = (cnt[s.cat] || 0) + 1; });
    return '<h3>Inside India — factories, mines & plants</h3><div class="muted small">Tap a type to show or hide it on the map. Zoom in to see names.</div><div class="chips inCats">' +
      Object.keys(IND.cats).map(function (k) { var off = (LY.inOff || []).indexOf(k) >= 0; return '<button class="pill catChip' + (off ? " off" : "") + '" data-cat="' + k + '"><span class="fDot" style="background:' + IND.cats[k][1] + '"></span>' + esc(IND.cats[k][0]) + " · " + (cnt[k] || 0) + "</button>"; }).join("") +
      '</div><h3>Pipelines & freight inside India</h3>' + IND.flows.map(function (f) { return '<button class="cobtn" data-flk="iflow:' + f.id + '"><span class="fDot" style="background:' + INFC[f.cat][1] + '"></span>' + esc(f.n) + "</button>"; }).join("") +
      "<h3>India's sea routes</h3>" + FL.lanes.filter(function (l) { return l.ind; }).map(laneBtn).join("");
  }
  function applyCats() { var off = LY.inOff || []; SITEL.forEach(function (s) { s.e.classList.toggle("off", off.indexOf(s.cat) >= 0); }); lastBucket = null; labelVis(); }
  function wireIndia() {
    $$(".catChip", side).forEach(function (b) { b.onclick = function () { var off = LY.inOff = LY.inOff || [], k = b.dataset.cat, i = off.indexOf(k); if (i >= 0) off.splice(i, 1); else off.push(k); b.classList.toggle("off", i < 0); save(); applyCats(); }; });
    wireFlk();
  }
  /* Layers panel */
  function openLayers() {
    function row(k, label, color, kind) { return '<label class="lyRow"><span class="lySw ' + (kind || "ln") + '" style="--c:' + (color || "var(--muted)") + '"></span><span class="lyT">' + label + '</span><input type="checkbox" data-ly="' + k + '"' + (LY[k] ? " checked" : "") + "><span class=\"tg\"></span></label>"; }
    var bd = '<div class="muted small">Choose what moves on the map. Everything is offline, from public data (2025–26).</div>' +
      "<h3>🚢 Ships</h3>" + Object.keys(FL.cats).map(function (k) { return row(k, FL.cats[k][0], FL.cats[k][1]); }).join("") +
      "<h3>✈️ Flights</h3>" + row("pax", "Passenger routes", AIRC.pax[1]) + row("cargo", "Cargo flights", AIRC.cargo[1]) +
      "<h3>🛢️ Pipelines, rail & cables</h3>" + row("pipe", "Oil & gas pipelines", "#EAB308", "dash") + row("rail", "Freight railways", "#FB923C") + row("cable", "Undersea internet cables", "#60A5FA", "dot") +
      "<h3>📍 Places</h3>" + row("ports", "Sea ports", "#fff", "pt") + row("aps", "Airports", "#BFDBFE", "pt") + row("india", "India detail (factories, cities, pipelines)", "#F5B83D", "pt") +
      "<h3>View</h3>" + row("onlyIN", "Only India's trade", "#F5B83D", "pt") + row("anim", "Moving dots", "#fff", "pt") + row("colors", "Colourful countries", "#B9DB9B", "pt") + row("links", "Simple country links (old view)", "#A78BFA");
    openSide('<div style="font-size:30px;line-height:1">🗺️</div><div class="t"><h2>Map layers</h2><div class="muted small">World trade & transport</div></div><button class="iconbtn" id="wHome">' + icon("globe") + "</button>", bd);
    $("#wHome").onclick = goHome;
    $$("[data-ly]", side).forEach(function (c) { c.onchange = function () { LY[c.dataset.ly] = c.checked ? 1 : 0; save(); applyLayers(); }; });
  }
  buildFlows();
  function fitHome() {
    var W_ = svg.clientWidth || 1000, H_ = svg.clientHeight || 600, ar = W_ / H_;
    var h = MH, w = h * ar; if (w < MW) { w = MW; h = w / ar; }
    home = { x: (MW - w) / 2, y: (MH - h) / 2, w: w, h: h };
    return home;
  }
  function animVB(to, ms, done) {
    var from = { x: vb.x, y: vb.y, w: vb.w, h: vb.h }, t0 = 0, my = ++animId; flying = true;
    function ease(t) { return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }
    requestAnimationFrame(function () { requestAnimationFrame(function (n) { t0 = n; step(n); }); });
    function step(now) { if (my !== animId) return; var t = Math.min(1, (now - t0) / ms), e = ease(t);
      /* zoom in log space so it feels smooth */
      var lw = Math.exp(Math.log(from.w) + (Math.log(to.w) - Math.log(from.w)) * e), f = (from.w === to.w) ? e : (from.w - lw) / (from.w - to.w);
      setVB({ x: from.x + (to.x - from.x) * f, y: from.y + (to.y - from.y) * f, w: lw, h: lw * to.h / to.w });
      if (t < 1) requestAnimationFrame(step); else { flying = false; settle(); if (done) done(); } }
  }
  function resize() { var h = fitHome(); lastBucket = null; if (!selected) setVB(h, true); else setVB(vb, true); }
  function clampW(w) { return Math.max(6, Math.min(home ? home.w : MW, w)); }
  /* keep the view inside the map grid: no zooming out past the whole world, no dragging into empty space.
     extraR = screen pixels covered on the right (side panel), so the map can slide under it. */
  function clampV(v, extraR, prev) {
    var w = Math.min(v.w, home ? home.w : MW), h = w * v.h / v.w, x = v.x + (v.w - w) / 2, y = v.y + (v.h - h) / 2;
    var ex = (extraR || 0) / (svg.clientWidth || 1000) * w, same = prev && Math.abs(prev.w - w) < 1e-9;
    function ax(p, size, lo, hi, pp) {
      if (size >= hi - lo) return lo + (hi - lo - size) / 2;
      var a = lo, b = hi - size; if (pp != null) { a = Math.min(a, pp); b = Math.max(b, pp); }
      return Math.max(a, Math.min(b, p));
    }
    return { x: ax(x, w, 0, MW + ex, same ? prev.x : null), y: ax(y, h, 0, MH, same ? prev.y : null), w: w, h: h };
  }
  function sideX() { return side.classList.contains("open") ? 436 : 0; }
  /* --- pan & pinch --- */
  var pts = {}, drag = null, moved = false, downT = null;
  function svgPt(cx, cy) { var r = box(); return [vb.x + (cx - r.left) / r.width * vb.w, vb.y + (cy - r.top) / r.height * vb.h]; }
  svg.addEventListener("pointerdown", function (e) { if (flying) { animId++; flying = false; } if (e.isPrimary) { pts = {}; downT = e.target; } try { svg.setPointerCapture(e.pointerId); } catch (x) {} pts[e.pointerId] = [e.clientX, e.clientY]; moved = false; drag = { vb: { x: vb.x, y: vb.y, w: vb.w, h: vb.h }, p: Object.assign({}, pts) }; });
  svg.addEventListener("pointermove", function (e) {
    if (!pts[e.pointerId] || !drag) return; pts[e.pointerId] = [e.clientX, e.clientY];
    var ids = Object.keys(pts), r = box();
    if (ids.length === 1) {
      var s = drag.p[ids[0]]; if (!s) return; var dx = e.clientX - s[0], dy = e.clientY - s[1]; if (Math.abs(dx) + Math.abs(dy) > 6) moved = true;
      if (moved) setVBraf(clampV({ x: drag.vb.x - dx / r.width * drag.vb.w, y: drag.vb.y - dy / r.height * drag.vb.h, w: drag.vb.w, h: drag.vb.h }, sideX(), drag.vb));
    } else if (ids.length >= 2) {
      moved = true; var a0 = drag.p[ids[0]], b0 = drag.p[ids[1]], a1 = pts[ids[0]], b1 = pts[ids[1]]; if (!a0 || !b0) return;
      var d0 = Math.hypot(a0[0] - b0[0], a0[1] - b0[1]), d1 = Math.hypot(a1[0] - b1[0], a1[1] - b1[1]); var k = d0 / Math.max(1, d1);
      var m0x = (a0[0] + b0[0]) / 2, m0y = (a0[1] + b0[1]) / 2, m1x = (a1[0] + b1[0]) / 2, m1y = (a1[1] + b1[1]) / 2;
      var w = clampW(drag.vb.w * k), h = w * drag.vb.h / drag.vb.w;
      var fx = drag.vb.x + (m0x - r.left) / r.width * drag.vb.w, fy = drag.vb.y + (m0y - r.top) / r.height * drag.vb.h;
      setVBraf(clampV({ x: fx - (m1x - r.left) / r.width * w, y: fy - (m1y - r.top) / r.height * h, w: w, h: h }, sideX()));
    }
  });
  function up(e) {
    delete pts[e.pointerId]; if (Object.keys(pts).length) { drag = { vb: { x: vb.x, y: vb.y, w: vb.w, h: vb.h }, p: Object.assign({}, pts) }; return; }
    drag = null; if (moved) { if (rafP) { cancelAnimationFrame(rafP); rafP = null; if (pendV) setVB(pendV); } if (settleT) settle(); return; }
    var t = downT || e.target;
    var risk = t.closest && t.closest("[data-risk]"); if (risk) return openRisk(risk.dataset.risk);
    var spot = t.closest && t.closest("[data-spot]"); if (spot && !riskMode) return openSpot(spot.dataset.spot);
    if (!riskMode && t.closest) {
      var fp = t.closest("[data-port]"); if (fp) return openPort(fp.dataset.port);
      var fa = t.closest("[data-ap]"); if (fa) return openAirport(fa.dataset.ap);
      var fs = t.closest("[data-site]"); if (fs) return openSite(+fs.dataset.site);
      var ff = t.closest("[data-fl]"); if (ff) return pickFlow(e.clientX, e.clientY, ff.dataset.fl);
    }
    var cc = t.getAttribute && t.getAttribute("data-cc");
    if (riskMode) { var q = svgPt(e.clientX, e.clientY), ll = inv(q[0], q[1]); return addRisk(ll[0], ll[1]); }
    if (cc) return zoomCountry(cc);
    if (side.classList.contains("open")) { clearSel(); closeSide(); var cv = clampV(vb, 0); if (Math.abs(cv.x - vb.x) + Math.abs(cv.y - vb.y) > 0.01) animVB(cv, 500); }
  }
  svg.addEventListener("pointerup", up); svg.addEventListener("pointercancel", function (e) { delete pts[e.pointerId]; drag = null; });
  svg.addEventListener("wheel", function (e) { e.preventDefault(); var k = e.deltaY > 0 ? 1.12 : 0.89, q = svgPt(e.clientX, e.clientY); var w = clampW(vb.w * k), h = w * vb.h / vb.w; setVB(clampV({ x: q[0] - (q[0] - vb.x) * w / vb.w, y: q[1] - (q[1] - vb.y) * h / vb.h, w: w, h: h }, sideX())); }, { passive: false });
  function zoomBy(k) { var cx = vb.x + vb.w / 2, cy = vb.y + vb.h / 2, w = clampW(vb.w / k), h = w * vb.h / vb.w; animVB(clampV({ x: cx - w / 2, y: cy - h / 2, w: w, h: h }, sideX()), 350); }

  function clearSel() { $$(".ctry", gC).forEach(function (p) { p.classList.remove("dim", "sel"); }); gDep.innerHTML = ""; gR.style.opacity = showRoutes ? 1 : 0; selected = null; clearFlowSel(); lastBucket = null; labelVis(); }
  function goHome() { closeSide(); animVB(fitHome(), 900); clearSel(); }
  function focusBox(b, cb) {
    var r = box(), panelW = Math.min(420, r.width * 0.92), visW = Math.max(200, r.width - panelW - 40), ar = r.width / r.height;
    var bw = (b[2] - b[0]) * 1.5, bh = (b[3] - b[1]) * 1.5; bw = Math.max(bw, 14); bh = Math.max(bh, 10);
    var w = Math.max(bw * r.width / visW, bh * ar), h = w / ar;
    var cx = (b[0] + b[2]) / 2, cy = (b[1] + b[3]) / 2, upp = w / r.width, centerPx = (r.width - panelW) / 2;
    animVB(clampV({ x: cx - centerPx * upp, y: cy - h / 2, w: w, h: h }, panelW + 16), 1000, cb);
  }
  function zoomCountry(cc) {
    var c = WC[cc]; if (!c) return;
    tapSound(); selected = cc;
    $$(".ctry", gC).forEach(function (p) { p.classList.toggle("sel", p.dataset.cc === cc); if (p.dataset.cc === cc) p.classList.toggle("dim", false); });
    gR.style.opacity = 0.12; gDep.innerHTML = "";
    focusBox(c.zb || c.bb, function () { if (selected !== cc) return; $$(".ctry", gC).forEach(function (p) { p.classList.toggle("dim", p.dataset.cc !== cc); }); drawDeps(cc); });
    countryPanel(cc);
  }
  function drawDeps(cc) {
    gDep.innerHTML = ""; if (!CO[cc] || selected !== cc || (FL && !LY.colors)) return; var a = ctr(cc);
    (CO[cc].dependents || []).forEach(function (d, i) { var b = ctr(d); if (!b) return; el("path", { d: curve(a, b, 0.18), "class": "depArrow", "marker-end": "url(#ah)", pathLength: 300, style: "animation-delay:" + (i * 0.18) + "s" }, gDep); });
  }
  /* all companies (from every chain) based in a country */
  function companiesIn(cc) {
    var out = [];
    Object.keys(D).forEach(function (cid) { D[cid].nodes.forEach(function (n) { if (n.c === cc) out.push({ cid: cid, n: n }); }); });
    return out;
  }
  function chainsWith(list) { var s = []; list.forEach(function (x) { if (s.indexOf(x.cid) < 0) s.push(x.cid); }); return s; }
  function companyButtons(list) {
    var by = {}; list.forEach(function (x) { (by[x.cid] = by[x.cid] || []).push(x.n); });
    return Object.keys(by).map(function (cid) {
      return '<div class="muted small" style="margin:10px 0 4px">' + esc(D[cid].name) + "</div>" + by[cid].map(function (n) { return '<button class="cobtn" data-node="' + cid + ":" + n.id + '">' + esc(n.n) + (n.nse ? ' <span class="pill a">NSE</span>' : "") + "</button>"; }).join("");
    }).join("");
  }
  function whatIfFor(cc, list) {
    var chs = chainsWith(list), name = (CO[cc] && CO[cc].name) || CNAME[cc] || cc;
    function go(cid) { closeModal(); openChain(cid); setTimeout(function () { CV.askSeverity({ country: cc }); }, 350); }
    if (chs.length === 1) return go(chs[0]);
    openModal("What if " + esc(name) + " stops exports?", '<p class="muted">Which chain do you want to test?</p><div class="sev">' + chs.map(function (cid) { var n = list.filter(function (x) { return x.cid === cid; }).length; return '<button data-wc="' + cid + '">' + esc(D[cid].name) + "<small>" + n + " compan" + (n === 1 ? "y" : "ies") + " from " + esc(name) + "</small></button>"; }).join("") + "</div>");
    $$("[data-wc]", $("#modal")).forEach(function (b) { b.onclick = function () { go(b.dataset.wc); }; });
  }
  function wireNodes() { $$("[data-node]", side).forEach(function (b) { b.onclick = function () { var p = b.dataset.node.split(":"); openChain(p[0], p[1]); }; }); }
  function gdpText(v) { return v >= 1000 ? "$" + (v / 1000).toFixed(2) + " trillion" : "$" + Math.round(v) + " billion"; }
  function countryPanel(cc) {
    var w = WC[cc], c = CO[cc], g = GDPR[cc], cap = CAP[w.a3], list = companiesIn(cc), G = window.SC_GDP;
    var name = (c && c.name) || w.n;
    var hd = '<div style="font-size:36px;line-height:1">' + flag(cc) + '</div><div class="t"><h2>' + esc(name) + '</h2><div class="muted small">' + (g ? "No. " + g.rank + " economy in the world" : esc(w.cont)) + (c ? " · " + catName(c.cat) : "") + '</div></div><button class="iconbtn" id="wHome" title="Back to world">' + icon("globe") + "</button>";
    var bd = '<div class="kv">' +
      (cap ? '<div class="k">Capital</div><div>' + esc(cap.n) + "</div>" : "") +
      '<div class="k">Continent</div><div>' + esc(w.cont) + "</div>" +
      (g ? '<div class="k">GDP 2026</div><div><span class="tapnum" id="wGdp">' + gdpText(g.v) + '</span> <span class="ap">IMF estimate</span></div><div class="k">World rank</div><div>No. ' + g.rank + " of 191</div>" : '<div class="k">GDP rank</div><div class="muted">Outside top 100</div>') +
      "</div>" +
      (NOTES[cc] ? "<h3>Why it matters</h3><p>" + esc(NOTES[cc]) + "</p>" : "") +
      (c ? '<h3>What it exports</h3><ul>' + c.exports.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>" +
        '<h3>What it imports + from where</h3><div class="kv">' + c.imports.map(function (x) { return '<div class="k">' + esc(x[0]) + "</div><div>" + esc(x[1]) + "</div>"; }).join("") + "</div>" +
        '<h3>Who depends on it</h3><div>' + (c.dependents || []).map(function (d) { return '<button class="cobtn" data-cc="' + d + '">' + flag(d) + " " + esc((CO[d] && CO[d].name) || CNAME[d] || d) + "</button>"; }).join("") + "</div>" : "") +
      "<h3>Its companies in the app (" + list.length + ")</h3>" + (list.length ? companyButtons(list) : '<span class="muted small">None yet — will come with more chains.</span>') +
      (list.length ? '<div class="sep"></div><button class="btn red" id="wWhatIf">' + icon("bolt") + "What if " + esc(name) + " stops exports?</button>" : "");
    if (cc === "IN") bd = indiaPanelHtml() + '<div class="sep"></div>' + bd;
    openSide(hd, bd);
    if (cc === "IN") { wireIndia(); lastBucket = null; labelVis(); }
    $("#wHome").onclick = goHome;
    $$("[data-cc]", side).forEach(function (b) { b.onclick = function () { zoomCountry(b.dataset.cc); }; });
    wireNodes();
    var gb = $("#wGdp"); if (gb) gb.onclick = function () { openModal("Where this number comes from", '<p style="font-size:18px;font-weight:700">' + esc(name) + " GDP 2026: " + gdpText(g.v) + "</p><p class=\"muted\">As of: " + esc(G.date) + "</p><p>Source: " + esc(G.src) + '</p><a class="srcLink" href="' + esc(G.url) + '" target="_blank" rel="noopener">Open source ↗</a><p class="small muted" style="margin-top:14px"><span class="ap">approx</span> IMF numbers are projections in US dollars and change twice a year.</p>'); };
    var wb = $("#wWhatIf"); if (wb) wb.onclick = function () { whatIfFor(cc, list); };
  }
  function openSpot(id) {
    var s = SPOTS.filter(function (x) { return x.id === id; })[0]; if (!s) return; tapSound();
    selected = "spot"; var c = pr(s.lon, s.lat); gR.style.opacity = 0.35;
    $$(".ctry", gC).forEach(function (p) { p.classList.remove("dim", "sel"); });
    focusBox([c[0] - 9, c[1] - 6, c[0] + 9, c[1] + 6]);
    var nodes = (s.nodes || []).map(function (k) { var p = k.split(":"); return D[p[0]] && D[p[0]].byId[p[1]] ? { cid: p[0], n: D[p[0]].byId[p[1]] } : null; }).filter(Boolean);
    openSide('<div style="font-size:30px;line-height:1">🌊</div><div class="t"><h2>' + esc(s.name) + '</h2><div class="muted small">Sea chokepoint</div></div><button class="iconbtn" id="wHome">' + icon("globe") + "</button>",
      "<p>" + esc(s.note) + "</p>" + (nodes.length ? "<h3>Open in chain</h3>" + companyButtons(nodes) +
      '<div class="sep"></div><button class="btn red" id="wWhatIf">' + icon("bolt") + "What if " + esc(s.name) + " closes?</button>" : ""));
    $("#wHome").onclick = goHome; wireNodes();
    var wb = $("#wWhatIf"); if (wb) wb.onclick = function () { var x = nodes[0]; openChain(x.cid, x.n.id); setTimeout(function () { CV.askSeverity({ node: x.n.id }); }, 500); };
  }
  function addRisk(lon, lat) {
    openModal("Mark a risk spot", '<p class="muted">Example: “Strike at port”, “War zone”, “Flood”.</p><input class="inp" id="rkT" placeholder="Title" style="width:100%"><div style="height:10px"></div><textarea id="rkN" placeholder="Note (optional)"></textarea><div class="row" style="margin-top:14px"><button class="btn acc" id="rkS">' + icon("check") + "Save spot</button></div>");
    setTimeout(function () { $("#rkT").focus(); }, 200);
    $("#rkS").onclick = function () { var t = $("#rkT").value.trim() || "Risk"; ST.risks.push({ id: "r" + Date.now(), lon: lon, lat: lat, title: t, note: $("#rkN").value.trim(), ts: Date.now() }); save(); drawRisks(); closeModal(); toast("Risk spot saved"); };
  }
  function openRisk(id) {
    var r = ST.risks.filter(function (x) { return x.id === id; })[0]; if (!r) return;
    openModal(esc(r.title), '<div class="muted small">' + fmtTime(r.ts) + "</div><p>" + esc(r.note || "No note.") + '</p><button class="btn red" id="rkD">' + icon("trash") + "Delete spot</button>");
    $("#rkD").onclick = function () { ST.risks = ST.risks.filter(function (x) { return x.id !== id; }); save(); drawRisks(); closeModal(); };
  }
  function catName(c) { return { tech: "Technology power", energy: "Energy power", materials: "Materials power", factory: "Factory power", mix: "Mixed economy" }[c] || ""; }
  /* overlays */
  var fi = Math.floor((Date.now() - new Date(new Date().getFullYear(), 0, 0)) / 864e5) % FACTS.length;
  $("#fact").remove(); // "Did you know" now lives in Learn
  function legend() {
    if (FL && !power && !LY.colors) {
      var it = [];
      Object.keys(FL.cats).forEach(function (k) { if (LY[k]) it.push([FL.cats[k][1], FL.cats[k][0], "ln"]); });
      if (LY.pax) it.push([AIRC.pax[1], "Passenger flights", "ln thin"]); if (LY.cargo) it.push([AIRC.cargo[1], "Cargo flights", "ln thin"]);
      if (LY.pipe) it.push(["#EAB308", "Oil / gas pipelines", "dash"]); if (LY.rail) it.push(["#FB923C", "Freight railways", "ln"]); if (LY.cable) it.push(["#60A5FA", "Internet cables", "dot"]);
      $("#legend").innerHTML = '<div class="lgT">World trade' + (LY.onlyIN ? " · India" : "") + '</div><div class="lgG">' + it.map(function (x) { return '<div class="i"><span class="lySw ' + x[2] + '" style="--c:' + x[0] + '"></span>' + esc(x[1]) + "</div>"; }).join("") +
        (LY.ports ? '<div class="i"><span class="lyPt port"></span>Sea port</div>' : "") + (LY.aps ? '<div class="i"><span class="lyPt ap">✈</span>Airport</div>' : "") + '<div class="i"><span class="chokeL"></span>Chokepoint</div></div><div class="i muted small" style="margin-top:6px">Tap a route, port or airport · Layers to change</div>';
      return;
    }
    var h = power ? [["tech", "#7C5CFF", "Technology power"], ["energy", "#F59E0B", "Energy power"], ["materials", "#14B8A6", "Materials power"], ["factory", "#EF6A3A", "Factory power"], ["mix", "#E9B43C", "Mixed"]].map(function (x) { return '<div class="i"><span class="d" style="background:' + x[1] + '"></span>' + x[2] + "</div>"; }).join("")
      : '<div class="i"><span class="capDotL">●</span>Capital city</div><div class="i"><span class="chokeL"></span>Sea chokepoint</div>' + [["#FBBF24", "Energy route"], ["#A78BFA", "Tech route"], ["#2DD4BF", "Materials route"], ["#FB923C", "Factory goods"]].map(function (x) { return '<div class="i"><span class="ln" style="background:' + x[0] + '"></span>' + x[1] + "</div>"; }).join("");
    $("#legend").innerHTML = h + '<div class="i muted small" style="margin-top:6px">Tap any country · pinch to zoom</div>';
  }
  legend();
  $("#worldTools").innerHTML = '<button class="btn ghost" id="tRoutes">' + icon("routes") + 'Layers</button><button class="btn ghost" id="tPow">' + icon("star") + 'Top 10 powers</button><button class="btn ghost" id="tHome">' + icon("fit") + "Full world</button>";
  $("#tRoutes").onclick = function () { tapSound(); openLayers(); };
  $("#tPow").onclick = function () { power = !power; this.classList.toggle("on", power); svg.classList.toggle("power", power); legend(); };
  $("#tHome").onclick = goHome;
  window.addEventListener("resize", resize);
  setTimeout(resize, 30);
  return { resize: resize, zoomCountry: zoomCountry, openSpot: openSpot, goHome: goHome, has: function (cc) { return !!WC[cc]; }, list: WD.countries };
})();

/* ================= ALL CHAINS ================= */
function renderChains() {
  $("#chainsList").classList.toggle("cfOn", FUT() && !F2()); $("#chainsList").classList.toggle("f2On", F2());
  if (F2()) { CF2.render(); return; }
  CF2.destroy();
  if (FUT()) { CF.render(); return; }
  var groups = {}; CL.forEach(function (c) { (groups[c.group] = groups[c.group] || []).push(c); });
  var h = '<div class="row" style="justify-content:space-between;margin-top:8px"><div><h1>All chains</h1><div class="muted">Tap a chain to see who makes what, who depends on whom.</div></div><button class="btn" id="cmpBtn">' + icon("compare") + "Compare</button></div>";
  Object.keys(groups).forEach(function (g) {
    h += "<h2>" + esc(g) + '</h2><div class="chainGrid">' + groups[g].map(function (c) {
      var ch = D[c.id], st = ST.stars.chains.indexOf(c.id) >= 0;
      return '<div class="chainCard' + (c.ready ? "" : " lock") + '" data-c="' + c.id + '"><div class="ic">' + icon(c.icon) + '</div><div class="nm">' + esc(c.name) + '</div><div class="muted small">' + (c.ready ? ch.nodes.length + " companies · " + ch.levels.length + " levels" : "Coming next — ask Claude to add") + "</div>" +
        (c.ready ? '<button class="iconbtn star" data-star="' + c.id + '" style="color:' + (st ? "var(--accent)" : "inherit") + '">' + starIcon(st) + "</button>" : "") + "</div>";
    }).join("") + "</div>";
  });
  $("#chainsList").innerHTML = h;
  $$(".chainCard", $("#chainsList")).forEach(function (c) { c.onclick = function (e) { if (e.target.closest("[data-star]")) return; var info = CL.filter(function (x) { return x.id === c.dataset.c; })[0]; if (!info.ready) { toast(info.name + " — coming next"); return; } openChain(c.dataset.c); }; });
  $$("[data-star]", $("#chainsList")).forEach(function (b) { b.onclick = function () { toggleStar("chains", b.dataset.star); renderChains(); }; });
  $("#cmpBtn").onclick = function () { openCompare(); };
}
function z2(n, w) { n = String(n); while (n.length < (w || 2)) n = "0" + n; return n; }
function toggleStar(kind, id) {
  var a = ST.stars[kind], i = a.indexOf(id);
  if (i >= 0) { a.splice(i, 1); ST.folders.forEach(function (f) { f.items = f.items.filter(function (x) { return !(x.k === kind && x.id === id); }); }); toast("Removed from Saved"); }
  else { a.push(id); toast("Saved ★"); }
  save(); tapSound();
}

/* ---- Soft sound effects for chain motion (made by the app, no sound files; follow the Sound effects switch) ---- */
function sfxCtx() { if (!ST.set.sound) return null; try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); if (AC.state === "suspended") AC.resume(); return AC; } catch (e) { return null; } }
var NOISE = null;
function noiseBuf(a) { if (NOISE) return NOISE; var n = a.sampleRate * 1.5, b = a.createBuffer(1, n, a.sampleRate), d = b.getChannelData(0); for (var i = 0; i < n; i++) d[i] = Math.random() * 2 - 1; return (NOISE = b); }
function whoosh(dur, f0, f1, vol, delay) { // airy sweep: filtered noise
  var a = sfxCtx(); if (!a) return; var t = a.currentTime + (delay || 0), s = a.createBufferSource(), f = a.createBiquadFilter(), g = a.createGain();
  s.buffer = noiseBuf(a); f.type = "bandpass"; f.Q.value = 1.4; f.frequency.setValueAtTime(f0, t); f.frequency.exponentialRampToValueAtTime(f1, t + dur);
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol || 0.05, t + dur * 0.35); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  s.connect(f); f.connect(g); g.connect(a.destination); s.start(t); s.stop(t + dur + 0.05);
}
function tone(freq, dur, vol, delay, type, f2) {
  var a = sfxCtx(); if (!a) return; var t = a.currentTime + (delay || 0), o = a.createOscillator(), g = a.createGain();
  o.type = type || "sine"; o.frequency.setValueAtTime(freq, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + dur);
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol || 0.04, t + Math.min(0.03, dur / 4)); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g); g.connect(a.destination); o.start(t); o.stop(t + dur + 0.05);
}
function sfxPowerOn() { [220, 330, 440, 660].forEach(function (f, i) { tone(f, 0.9, 0.022, i * 0.05); }); }
function sfxBlip(i) { tone(1200 + (i % 6) * 90, 0.07, 0.012); }
function sfxBoom() { tone(130, 0.9, 0.16, 0, "sine", 34); whoosh(0.7, 900, 120, 0.06); }
function sfxChime() { tone(784, 0.5, 0.035); tone(1175, 0.6, 0.03, 0.09); }

/* ================= CHAINS FILM — the Futuristic chains look (Settings › Chains look = Futuristic; Amey, 6 Dec 2026) =================
   All chains = a film that plays only as you scroll (one full screen per scene, snaps):
   scene 0 = a dotted 3D Earth with the REAL country-to-country links of all chains (from "needs"),
   then one screen per chain: its levels drawn as a slowly turning glass TOWER (one floor per level, one dot per company,
   red dot = weak point, thin lines = real "needs" links) that builds floor by floor as it scrolls in and lifts apart as it leaves.
   Each chain group has its own colour (GCOL). Tap the tower or "Enter" = open the chain. Very little text on screen.
   Classic look = renderChains(), unchanged. */
var GCOL = { "Technology": "#B9F12F", "Energy": "#FF9F1C", "Finance": "#4DA3FF", "Auto": "#FF5D5D", "Health": "#FF6FB5", "Consumer": "#FFC93C", "Industrials": "#8DA2FF",
  "Farm & Food": "#6EE7A0", "Real Estate": "#E8B887", "Metals": "#C3CEDD", "Materials": "#C78BFF", "Transport": "#3EE6E0", "Services": "#FF8A65" };
function gcol(g) { return GCOL[g] || "#B9F12F"; }
function chCol(cid) { var c = CL.filter(function (x) { return x.id === cid; })[0]; return gcol(c && c.group); }
function rgbOf(hex) { var h = hex.replace("#", ""); return [parseInt(h.substr(0, 2), 16), parseInt(h.substr(2, 2), 16), parseInt(h.substr(4, 2), 16)]; }
function clamp01(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }

/* real geography for the film: land dots from the app's own world map + country links counted from every chain */
var GEO = (function () {
  var LAND = null, NET = null;
  function rad(d) { return d * Math.PI / 180; }
  function ym(lat) { return 1.25 * Math.log(Math.tan(Math.PI / 4 + 0.4 * lat * Math.PI / 180)); }
  function land() {
    if (LAND) return LAND;
    var WD = window.SC_WORLD, c = document.createElement("canvas"), sc = 0.6; c.width = Math.round(WD.W * sc); c.height = Math.round(WD.H * sc);
    var x = c.getContext("2d"); x.scale(sc, sc); x.fillStyle = "#fff";
    WD.countries.forEach(function (k) { try { x.fill(new Path2D(k.d)); } catch (e) {} });
    var img = x.getImageData(0, 0, c.width, c.height).data, out = [];
    for (var la = -56; la <= 80; la += 1.9) {
      var st = 1.9 / Math.max(0.2, Math.cos(rad(la)));
      for (var lo = -180; lo < 180; lo += st) {
        var px = Math.round((lo + 180) * WD.W / 360 * sc), py = Math.round(WD.S * (WD.Y0 - ym(la)) * sc);
        if (px >= 0 && py >= 0 && px < c.width && py < c.height && img[(py * c.width + px) * 4 + 3] > 100) out.push([rad(lo), rad(la)]);
      }
    }
    return (LAND = out);
  }
  function net() {
    if (NET) return NET;
    var WD = window.SC_WORLD, C = {}, cnt = {}, ar = {}, ids = {};
    function inv(x, y) { var m = WD.Y0 - y / WD.S; return [x * 360 / WD.W - 180, (Math.atan(Math.exp(m / 1.25)) - Math.PI / 4) / 0.4 * 180 / Math.PI]; }
    WD.countries.forEach(function (k) { if (k.lx != null) { var ll = inv(k.lx, k.ly); C[k.a2] = [rad(ll[0]), rad(ll[1])]; } });
    Object.keys(D).forEach(function (cid) {
      var ch = D[cid], by = {}; (ch.nodes || []).forEach(function (n) { by[n.id] = n; if (!ids[n.id]) { ids[n.id] = 1; if (C[n.c]) cnt[n.c] = (cnt[n.c] || 0) + 1; } });
      (ch.nodes || []).forEach(function (n) { (n.needs || []).forEach(function (p) { var a = by[p]; if (a && a.c !== n.c && C[a.c] && C[n.c]) { var k = a.c + ">" + n.c; ar[k] = (ar[k] || 0) + 1; } }); });
    });
    var arcs = Object.keys(ar).sort(function (a, b) { return ar[b] - ar[a]; }).slice(0, 40).map(function (k) { var p = k.split(">"); return { a: p[0], b: p[1], n: ar[k] }; });
    return (NET = { C: C, cnt: cnt, arcs: arcs, nCo: Object.keys(ids).length, nCt: Object.keys(cnt).length });
  }
  return { land: land, net: net, rad: rad };
})();

var CF = (function () {
  var api = { last: 0 }, list = [], cv = null, x = null, raf = 0, W = 0, H = 0, dpr = 1, TW = {}, stars = [], lastI = -1, lastP = -1, T0 = performance.now(), TX = [], RAIL = [], EARTH = null;
  /* Real 3D scenes (three.js) for some chains; every other chain keeps its tower (Amey 6 Dec 2026).
     Chips = chip3d.js, 3 scroll stops (closed -> half open -> fully open).
     Oil & Gas = oil3d.js, 4 scroll stops (inside the rig -> out over the sea -> high view with tank island + tankers -> sea opens, oil rises);
       the camera flies smoothly between the stops, only with the finger.
     A 3D scene owns xp extra pages, so page P shows scene pg2sc(P). */
  var OILS = [0, 0.4, 0.7, 1];
  function oilMap(u) { if (u <= 0) return u; if (u >= 3) return 1 + (u - 3); var k = Math.floor(u), f = u - k; return OILS[k] + (OILS[k + 1] - OILS[k]) * f; }
  // Power = power3d.js, 4 scroll stops (turbine hall -> cooling towers -> along the line -> city lights up) (Amey, 6 Dec 2026)
  var POWS = [0, 0.35, 0.7, 1];
  function powMap(u) { if (u <= 0) return u; if (u >= 3) return 1 + (u - 3); var k = Math.floor(u), f = u - k; return POWS[k] + (POWS[k + 1] - POWS[k]) * f; }
  var GS = [{ id: "chips", xp: 2, file: "chip3d.js", glob: "CHIP3D", map: function (u) { return u; } },
            { id: "oil", xp: 3, file: "oil3d.js", glob: "OIL3D", map: oilMap },
            { id: "power", xp: 3, file: "power3d.js", glob: "POWER3D", map: powMap }];
  GS.forEach(function (g) { g.i = -1; g.cv = null; g.obj = null; g.bad = false; g.loading = false; });
  var G = { shade: null };
  function act() { return GS.filter(function (g) { return g.i >= 0; }).sort(function (a, b) { return a.i - b.i; }); }
  function pg2sc(P) { var off = 0, A = act(); for (var k = 0; k < A.length; k++) { var st = A[k].i + off; if (P <= st) return P - off; if (P <= st + A[k].xp) return A[k].i; off += A[k].xp; } return P - off; }
  function sc2pg(i) { var off = 0; act().forEach(function (g) { if (g.i < i) off += g.xp; }); return i + off; }
  function pages() { var n = list.length + 1; act().forEach(function (g) { n += g.xp; }); return n; }
  function gsOf(i) { for (var k = 0; k < GS.length; k++) if (GS[k].i === i && GS[k].i >= 0) return GS[k]; return null; }
  function glInit(g) {
    if (!g || g.bad || g.obj || g.i < 0) return;
    if (!window[g.glob]) { if (g.loading) return; g.loading = true; var el = document.createElement("script"); el.src = g.file; el.onload = function () { g.loading = false; glInit(g); }; el.onerror = function () { g.loading = false; g.bad = true; }; document.head.appendChild(el); return; }
    if (!g.cv) { g.cv = document.createElement("canvas"); g.cv.className = "cfGl"; }
    try { g.obj = window[g.glob].create(g.cv); } catch (e) { g.bad = true; g.obj = null; return; }
    glPlace(); if (W) g.obj.size(W, H, wide());
  }
  function glPlace() { if (!cv || !cv.parentNode) return; var after = cv; act().forEach(function (g) { if (!g.cv) return; if (g.cv.previousSibling !== after) cv.parentNode.insertBefore(g.cv, after.nextSibling); after = g.cv; }); }
  var RM = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  function sc() { return $("#chainsList"); }
  function wide() { return W >= 760 && W > H * 0.9; }
  function cx() { return wide() ? W * 0.68 : W * 0.5; }
  function cy() { return wide() ? H * 0.46 : H * 0.34; }
  function rr() { return wide() ? Math.min(W * 0.15, H * 0.205) : Math.min(W * 0.27, H * 0.2); }
  function colOf(s) { return s <= 0 ? "#B9F12F" : gcol(list[Math.min(list.length, s) - 1].group); }
  /* tower geometry of one chain (made once): floor index + spot on the floor for every company, and the real links */
  function tower(cid) {
    if (TW[cid]) return TW[cid];
    var ch = D[cid], pts = [], idx = {}, links = [];
    ch.levels.forEach(function (lv, li) {
      var ns = ch.nodes.filter(function (n) { return n.lv === lv.id; }), m = ns.length, cols = Math.max(1, Math.ceil(Math.sqrt(m))), rows = Math.max(1, Math.ceil(m / cols));
      ns.forEach(function (n, j) { var c = j % cols, r = Math.floor(j / cols); idx[n.id] = pts.length; pts.push({ li: li, x: cols > 1 ? -0.7 + 1.4 * c / (cols - 1) : 0, z: rows > 1 ? -0.7 + 1.4 * r / (rows - 1) : 0, w: ch.weak.indexOf(n.id) >= 0 }); });
    });
    ch.nodes.forEach(function (n) { (n.needs || []).forEach(function (p) { if (idx[p] != null && idx[n.id] != null) links.push([idx[p], idx[n.id]]); }); });
    return (TW[cid] = { L: ch.levels.length, pts: pts, links: links });
  }
  function render() {
    list = CL.filter(function (c) { return c.ready && D[c.id]; });
    GS.forEach(function (g) { g.i = -1; list.forEach(function (c, i) { if (c.id === g.id) g.i = i + 1; }); });
    var N = GEO.net(), s = sc(), old = $("#cfIndex"); if (old) old.parentNode.removeChild(old);
    var h = '<div class="cfFilm" style="--n:' + pages() + '"><div class="cfStage"><canvas class="cfCv"></canvas><div class="cfShade"></div>' +
      '<div class="cfT" data-s="0"><span class="cfK">Supply chain network</span><b class="cfBig">All chains</b><div class="cfNums">' +
      [[list.length, "chains"], [N.nCo, "companies"], [N.nCt, "countries"]].map(function (v) { return "<span><em>" + v[0].toLocaleString("en-IN") + "</em>" + v[1] + "</span>"; }).join("") +
      '</div><span class="cfScroll"><i></i>Scroll</span></div>';
    list.forEach(function (c, i) {
      var ch = D[c.id], cnt = {}, on = ST.stars.chains.indexOf(c.id) >= 0; ch.nodes.forEach(function (n) { if (n.c && n.c.length === 2 && n.c !== "ZZ" && n.c !== "WW") cnt[n.c] = (cnt[n.c] || 0) + 1; });
      var top = Object.keys(cnt).sort(function (a, b) { return cnt[b] - cnt[a]; }).slice(0, 4);
      h += '<div class="cfT" data-s="' + (i + 1) + '" style="--c:' + gcol(c.group) + '"><span class="cfK">' + z2(i + 1) + " / " + z2(list.length) + " · " + esc(c.group) + '</span><b class="cfBig">' + esc(c.name) + "</b>" +
        '<div class="cfNums"><span><em>' + ch.nodes.length + "</em>companies</span><span><em>" + ch.levels.length + '</em>levels</span><span class="r"><em>' + ch.weak.length + '</em>weak points</span><span class="fl">' + top.map(flag).join(" ") + "</span></div>" +
        '<div class="cfAct"><button class="cfGo" data-go="' + c.id + '">Enter' + icon("back") + '</button><button class="cfStar' + (on ? " on" : "") + '" data-star="' + c.id + '">' + starIcon(on) + "</button></div></div>";
    });
    h += '<div class="cfRail">' + list.map(function (c, i) { return i; }).concat([list.length]).map(function (i) { return '<button data-j="' + i + '" style="--c:' + colOf(i) + '"></button>'; }).join("") + "</div>" +
      '<div class="cfTop"><button class="cfB" id="cfIdx">' + icon("list") + "All " + list.length + '</button><button class="cfB" id="cmpBtn">' + icon("compare") + "Compare</button></div>" +
      '</div><div class="cfSnaps">' + new Array(pages() + 1).join("<div></div>") + "</div></div>";
    s.innerHTML = h;
    cv = $(".cfCv", s); x = cv.getContext("2d"); TX = $$(".cfT", s); RAIL = $$(".cfRail button", s); lastI = -1; lastP = -1; G.shade = $(".cfShade", s);
    glPlace(); size(); s.scrollTop = sc2pg(Math.min(list.length, api.last || 0)) * H;
    // the nearest 3D scene loads first, the others a moment later (so opening the film stays smooth)
    var here = Math.min(list.length, api.last || 0); act().slice().sort(function (a, b) { return Math.abs(a.i - here) - Math.abs(b.i - here); }).forEach(function (g, k) { if (!k) glInit(g); else setTimeout(function () { glInit(g); }, 900 * k); });
    $$("[data-go]", s).forEach(function (b) { b.onclick = function (e) { e.stopPropagation(); enter(b.dataset.go); }; });
    $$("[data-star]", s).forEach(function (b) { b.onclick = function (e) { e.stopPropagation(); toggleStar("chains", b.dataset.star); var on = ST.stars.chains.indexOf(b.dataset.star) >= 0; b.classList.toggle("on", on); b.innerHTML = starIcon(on); }; });
    RAIL.forEach(function (b) { b.onclick = function (e) { e.stopPropagation(); jump(+b.dataset.j); }; });
    $("#cfIdx").onclick = index; $("#cmpBtn").onclick = function () { openCompare(); };
    $(".cfStage", s).onclick = function (e) { // tap the tower = open that chain
      if (e.target.closest("button")) return; var P = s.scrollTop / H, j = Math.round(P); if (Math.abs(P - j) > 0.25) return; var i = pg2sc(j); if (i < 1) return;
      var r = s.getBoundingClientRect(), dx = e.clientX - r.left - cx(), dy = e.clientY - r.top - cy(); var g3 = gsOf(i); if (Math.hypot(dx, dy) < rr() * (g3 && g3.obj ? 2.1 : 1.5)) enter(list[i - 1].id);
    };
    start();
  }
  function enter(cid) { var i = 0; list.forEach(function (c, k) { if (c.id === cid) i = k + 1; }); api.last = i; tapSound(); openChain(cid); }
  function jump(i, instant) { var s = sc(); s.scrollTo({ top: sc2pg(i) * H, behavior: instant || RM ? "auto" : "smooth" }); }
  function size() {
    var s = sc(); W = s.clientWidth; H = s.clientHeight; dpr = Math.min(2, window.devicePixelRatio || 1);
    $(".cfFilm", s).style.setProperty("--H", H + "px");
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
    stars = []; for (var i = 0; i < 170; i++) stars.push([Math.random() * W, Math.random() * H, 0.3 + Math.random() * 1.2, Math.random() * 6]);
    GS.forEach(function (g) { if (g.obj) g.obj.size(W, H, wide()); });
  }
  function start() { if (!raf) raf = requestAnimationFrame(loop); }
  function loop(now) {
    raf = 0; var s = sc();
    if (!cv || !cv.isConnected || !FUT() || $("#chains").classList.contains("hide")) return;
    raf = requestAnimationFrame(loop); if (document.hidden) return;
    if (s.clientHeight !== H || s.clientWidth !== W) { var keep = Math.round(s.scrollTop / (H || 1)); size(); s.scrollTop = keep * H; }
    var P = Math.max(0, Math.min(pages() - 1, s.scrollTop / H)), p = pg2sc(P);
    draw(p, now); texts(p); gl3d(P, now);
    var j = Math.round(P); if (j !== lastP) { if (lastP >= 0) { tone(330 + j * 9, 0.18, 0.012); whoosh(0.35, 400, 1400, 0.012); } lastP = j; }
    var i = Math.round(p); if (i !== lastI) { lastI = i; RAIL.forEach(function (b, k) { b.classList.toggle("on", k === i); }); }
  }
  /* the 3D scenes: u = page position inside the scene (-1 coming in, 0 .. xp = the stops, xp + 1 gone); only the visible one draws */
  function gl3d(P, now) {
    var sh = 0;
    act().forEach(function (g) {
      if (!g.obj) return;
      var u = P - sc2pg(g.i), d = u < 0 ? -u : u > g.xp ? u - g.xp : 0, o = d < 1 ? clamp01((1 - d) * 1.8) : 0;
      if (d >= 2) glInit(g);
      g.cv.style.opacity = o.toFixed(3); sh = Math.max(sh, o);
      if (d < 1) { try { g.obj.frame(g.map(u), now); } catch (e) { g.bad = true; g.cv.style.opacity = 0; g.obj = null; } }
    });
    act().forEach(function (g) { if (!g.obj && !g.bad && !g.loading) { var u = P - sc2pg(g.i); if (u > -2.5 && u < g.xp + 2.5) glInit(g); } });
    if (G.shade) G.shade.style.opacity = sh.toFixed(3);
  }
  function texts(p) {
    TX.forEach(function (t, s) {
      var q = p - s, a = Math.abs(q);
      if (a >= 1) { if (t.style.visibility !== "hidden") t.style.visibility = "hidden"; return; }
      t.style.visibility = "visible"; t.style.opacity = Math.max(0, 1 - a * 2.4).toFixed(3); t.style.transform = "translate3d(0," + (-q * 170).toFixed(1) + "px,0)"; t.style.pointerEvents = a < 0.4 ? "auto" : "none";
    });
  }
  function draw(p, now) {
    var t = RM ? 0 : now - T0, i0 = Math.floor(p), f = p - i0, c0 = rgbOf(colOf(i0)), c1 = rgbOf(colOf(Math.min(list.length, i0 + 1)));
    var c = [0, 1, 2].map(function (k) { return Math.round(c0[k] + (c1[k] - c0[k]) * f); }).join(",");
    x.setTransform(dpr, 0, 0, dpr, 0, 0); x.globalCompositeOperation = "source-over"; x.fillStyle = "#000"; x.fillRect(0, 0, W, H);
    var g = x.createRadialGradient(cx(), cy(), 0, cx(), cy(), Math.max(W, H) * 0.75); g.addColorStop(0, "rgba(" + c + ",.17)"); g.addColorStop(0.45, "rgba(" + c + ",.045)"); g.addColorStop(1, "rgba(0,0,0,0)");
    x.fillStyle = g; x.fillRect(0, 0, W, H);
    stars.forEach(function (s) { var y = (s[1] - p * s[2] * 90) % H; if (y < 0) y += H; x.fillStyle = "rgba(255,255,255," + (0.12 + 0.3 * (0.5 + 0.5 * Math.sin(t / 700 + s[3]))).toFixed(3) + ")"; x.fillRect(s[0], y, s[2], s[2]); });
    for (var s = Math.max(0, i0 - 1); s <= Math.min(list.length, i0 + 2); s++) { var q = p - s; if (Math.abs(q) >= 1) continue; if (s === 0) earth(q, t); else { var g3 = gsOf(s); if (!g3 || !g3.obj) towerDraw(s, q, t); } }
  }
  /* scene 0: dotted Earth turning, real chain links travel as light pulses between countries */
  function earth(q, t) {
    var L = GEO.land(), N = GEO.net(), a = 1 - Math.max(0, q), R = Math.min(W, H) * (wide() ? 0.33 : 0.3) * (1 - Math.max(0, q) * 0.35), X0 = cx(), Y0 = cy() - Math.max(0, q) * H * 0.25;
    var rot = GEO.rad(78) - t * 0.00009 * Math.PI, tilt = GEO.rad(-18), ct = Math.cos(tilt), st2 = Math.sin(tilt), cr = Math.cos(rot), sr = Math.sin(rot);
    function v3(ll) { return [Math.cos(ll[1]) * Math.sin(ll[0]), Math.sin(ll[1]), Math.cos(ll[1]) * Math.cos(ll[0])]; }
    if (!EARTH) EARTH = N.arcs.slice(0, 24).map(function (ar, k) {
      var A = v3(N.C[ar.a]), B = v3(N.C[ar.b]), om = Math.acos(Math.max(-1, Math.min(1, A[0] * B[0] + A[1] * B[1] + A[2] * B[2]))), pts = [];
      for (var s = 0; s <= 28; s++) { var u = s / 28, f1 = Math.sin((1 - u) * om) / Math.sin(om || 1e-6), f2 = Math.sin(u * om) / Math.sin(om || 1e-6), hh = 1 + (0.05 + om * 0.14) * Math.sin(Math.PI * u); pts.push([(A[0] * f1 + B[0] * f2) * hh, (A[1] * f1 + B[1] * f2) * hh, (A[2] * f1 + B[2] * f2) * hh]); }
      return { pts: pts, ph: (k * 0.173) % 1 };
    });
    function P(v) { var X = v[0] * cr - v[2] * sr, Z = v[0] * sr + v[2] * cr, Y = v[1], Y2 = Y * ct - Z * st2, Z2 = Y * st2 + Z * ct; return [X0 + X * R, Y0 - Y2 * R, Z2]; }
    var core = x.createRadialGradient(X0 - R * 0.3, Y0 - R * 0.35, R * 0.1, X0, Y0, R); core.addColorStop(0, "rgba(40,60,20," + 0.5 * a + ")"); core.addColorStop(1, "rgba(4,7,3," + 0.85 * a + ")");
    x.fillStyle = core; x.beginPath(); x.arc(X0, Y0, R, 0, 7); x.fill();
    x.strokeStyle = "rgba(185,241,47," + 0.25 * a + ")"; x.lineWidth = 1; x.beginPath(); x.arc(X0, Y0, R * 1.06, 0, 7); x.stroke();
    x.globalCompositeOperation = "lighter";
    for (var i = 0; i < L.length; i++) { var ll = L[i], cl = Math.cos(ll[1]), qq = P([cl * Math.sin(ll[0]), Math.sin(ll[1]), cl * Math.cos(ll[0])]); if (qq[2] < 0) continue; x.fillStyle = "rgba(185,241,47," + ((0.14 + 0.6 * qq[2]) * a).toFixed(3) + ")"; var r = 0.8 + qq[2] * 1.1; x.fillRect(qq[0] - r / 2, qq[1] - r / 2, r, r); }
    function line(pts, i0, i1) { x.beginPath(); var on = false; for (var j = i0; j <= i1; j++) { var w = P(pts[j]); if (w[2] < 0 && Math.hypot(w[0] - X0, w[1] - Y0) < R) { on = false; continue; } if (!on) { x.moveTo(w[0], w[1]); on = true; } else x.lineTo(w[0], w[1]); } x.stroke(); }
    EARTH.forEach(function (A) { var u = (t / 3200 + A.ph) % 1, n = A.pts.length - 1, i1 = Math.round(u * n); x.lineWidth = 0.8; x.strokeStyle = "rgba(205,255,90," + 0.16 * a + ")"; line(A.pts, 0, n); x.lineWidth = 1.6; x.strokeStyle = "rgba(230,255,160," + 0.8 * a + ")"; line(A.pts, Math.max(0, i1 - 7), i1); });
    Object.keys(N.cnt).forEach(function (k) { var w = P(v3(N.C[k])); if (w[2] < 0.05) return; x.fillStyle = "rgba(235,255,190," + ((0.4 + 0.5 * w[2]) * a).toFixed(3) + ")"; x.beginPath(); x.arc(w[0], w[1], Math.min(4, 1 + Math.sqrt(N.cnt[k]) * 0.4), 0, 7); x.fill(); });
    x.globalCompositeOperation = "source-over";
  }
  /* one chain = a glass tower: floor per level (top = first level), dot per company, red = weak point, lines = real links */
  function towerDraw(s, q, t) {
    var c = list[s - 1], T = tower(c.id), col = rgbOf(gcol(c.group)).join(","), L = T.L, CX = cx(), CY = cy(), R = rr(), F = 5, PL = 0.9;
    var yaw = (RM ? 0.7 : t * 0.00016) + s * 0.9 + q * 1.7, pit = 0.52 + (q < 0 ? -q * 0.4 : q * 0.12), ca = Math.cos(yaw), sa = Math.sin(yaw), cb = Math.cos(pit), sb = Math.sin(pit);
    var gap = L > 1 ? Math.min(0.5, 2.2 / (L - 1)) : 0, spread = 1 + Math.max(0, q) * 1.4, lift = Math.max(0, q) * 1.2, fade = q > 0 ? 1 - q : 1, k = q < 0 ? q + 1 : 1, FY = [];
    for (var li = 0; li < L; li++) { var ef = q < 0 ? clamp01((k - li * (0.45 / L)) / 0.55) : 1; ef = 1 - Math.pow(1 - ef, 3); FY.push({ y: ((L - 1) / 2 - li) * gap * spread + lift + (1 - ef) * 1.8, a: ef * fade }); }
    function P(px, py, pz) { var X = px * ca - pz * sa, Z = px * sa + pz * ca, up = py * cb - Z * sb, d = Z * cb + py * sb, f = F / (F - d); return [CX + X * f * R, CY - up * f * R, f]; }
    // shadow on the ground
    var gy = P(0, FY[L - 1].y - 0.55, 0), sh = x.createRadialGradient(gy[0], gy[1], 0, gy[0], gy[1], R * 1.3); sh.addColorStop(0, "rgba(" + col + "," + 0.18 * fade + ")"); sh.addColorStop(1, "rgba(" + col + ",0)");
    x.save(); x.translate(gy[0], gy[1]); x.scale(1, 0.32); x.translate(-gy[0], -gy[1]); x.fillStyle = sh; x.beginPath(); x.arc(gy[0], gy[1], R * 1.3, 0, 7); x.fill(); x.restore();
    // glass pillars at the 4 corners
    var top = FY[0], bot = FY[L - 1];
    x.lineWidth = 1; x.strokeStyle = "rgba(" + col + "," + (0.22 * Math.min(top.a, bot.a)).toFixed(3) + ")"; x.beginPath();
    [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(function (k2) { var a1 = P(k2[0] * PL, top.y, k2[1] * PL), b1 = P(k2[0] * PL, bot.y, k2[1] * PL); x.moveTo(a1[0], a1[1]); x.lineTo(b1[0], b1[1]); }); x.stroke();
    // links between floors (one path, thin)
    x.lineWidth = 0.8; x.strokeStyle = "rgba(" + col + "," + (0.2 * fade).toFixed(3) + ")"; x.beginPath();
    T.links.forEach(function (lk) { var A = T.pts[lk[0]], B = T.pts[lk[1]]; if (FY[A.li].a < 0.95 || FY[B.li].a < 0.95) return; var a1 = P(A.x * PL, FY[A.li].y, A.z * PL), b1 = P(B.x * PL, FY[B.li].y, B.z * PL); x.moveTo(a1[0], a1[1]); x.lineTo(b1[0], b1[1]); }); x.stroke();
    // floors from the bottom up (upper floors sit over lower ones)
    x.font = "600 10px ui-monospace,Menlo,monospace";
    for (li = L - 1; li >= 0; li--) {
      var fy = FY[li]; if (fy.a <= 0.01) continue;
      var cn = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(function (k2) { return P(k2[0] * PL, fy.y, k2[1] * PL); });
      x.beginPath(); cn.forEach(function (w, j) { if (j) x.lineTo(w[0], w[1]); else x.moveTo(w[0], w[1]); }); x.closePath();
      x.fillStyle = "rgba(" + col + "," + (0.075 * fy.a).toFixed(3) + ")"; x.fill();
      x.lineWidth = 1.2; x.strokeStyle = "rgba(" + col + "," + (0.55 * fy.a).toFixed(3) + ")"; x.stroke();
      var lx = cn.reduce(function (m, w) { return w[0] < m[0] ? w : m; }, cn[0]);
      x.fillStyle = "rgba(" + col + "," + (0.7 * fy.a).toFixed(3) + ")"; x.fillText("L" + z2(li + 1), lx[0] - 34, lx[1] + 3);
      T.pts.forEach(function (pt) {
        if (pt.li !== li) return; var w = P(pt.x * PL, fy.y, pt.z * PL), r = (1.5 + w[2] * 1.3) * R / 250;
        if (pt.w) { x.fillStyle = "rgba(255,77,61," + fy.a.toFixed(3) + ")"; x.beginPath(); x.arc(w[0], w[1], r * 1.5, 0, 7); x.fill(); x.strokeStyle = "rgba(255,77,61," + (0.6 * fy.a).toFixed(3) + ")"; x.lineWidth = 1; x.beginPath(); x.arc(w[0], w[1], r * 3, 0, 7); x.stroke(); }
        else { x.fillStyle = "rgba(240,246,230," + (0.85 * fy.a).toFixed(3) + ")"; x.beginPath(); x.arc(w[0], w[1], r, 0, 7); x.fill(); }
      });
    }
  }
  /* "All 26": giant list of every chain, tap = jump there */
  function index() {
    var o = document.createElement("div"); o.id = "cfIndex";
    o.innerHTML = '<button class="iconbtn" id="cfIxX">' + icon("x") + '</button><div class="cfIxG">' + list.map(function (c, i) { return '<button data-j="' + (i + 1) + '" style="--c:' + gcol(c.group) + ";--k:" + i + '"><i>' + z2(i + 1) + "</i><b>" + esc(c.name) + "</b><span>" + esc(c.group) + "</span></button>"; }).join("") + "</div>";
    $("#chains").appendChild(o); requestAnimationFrame(function () { o.classList.add("on"); }); tapSound();
    function close() { o.classList.remove("on"); setTimeout(function () { if (o.parentNode) o.parentNode.removeChild(o); }, 350); }
    $("#cfIxX", o).onclick = close;
    $$("[data-j]", o).forEach(function (b) { b.onclick = function () { jump(+b.dataset.j, true); close(); }; });
  }
  api.render = render;
  return api;
})();

/* ================= ALL CHAINS — FUTURISTIC 2: the dot film (Amey, 8 Dec 2026) =================
   film2.js (made from app-source/src/film2, three.js) is loaded only when this look opens. One swipe = the next chain;
   every chain is its own dotted 3D scene. Coming back from a chain, the dots gather into the chain you left. */
var CF2 = (function () {
  var api = { last: 0 }, film = null, loading = false;
  function chains() { return CL.filter(function (c) { return c.ready && D[c.id]; }); }
  function data() { return chains().map(function (c) { var ch = D[c.id]; return { id: c.id, name: c.name, group: c.group, n: ch.nodes.length, lv: ch.levels.length, wk: (ch.weak || []).length }; }); }
  function load(cb) {
    if (window.FILM2) return cb();
    if (loading) return; loading = true;
    var sc = document.createElement("script"); sc.src = "film2.js"; sc.async = true;
    sc.onload = function () { loading = false; cb(); };
    sc.onerror = function () { loading = false; msg("The film could not load. Open the app once with internet, then it works offline."); };
    document.head.appendChild(sc);
  }
  function msg(t) { var s = $("#chainsList"); s.innerHTML = '<div class="f2Fail"><p>' + esc(t) + '</p><button class="btn" id="f2Retry">Try again</button></div>'; $("#f2Retry").onclick = function () { render(); }; }
  function visible() { return F2() && !$("#chains").classList.contains("hide") && !$("#cfIndex"); }
  function render() {
    var s = $("#chainsList");
    if (film && film.ok && s.querySelector(".f2")) { film.replay(api.last); return; } // back from a chain: same film, the dots gather again
    destroy(); s.innerHTML = ""; s.scrollTop = 0;
    load(function () {
      if (!F2() || film || $("#chains").classList.contains("hide")) return;
      var L = data();
      film = window.FILM2.mount(s, {
        chains: L, start: Math.min(L.length, api.last || 0),
        intro: { k: "Supply chain network", t: ["All ", "chains"], nums: [[L.length, "chains"]] },
        hint: "ontouchstart" in window ? "Swipe up" : "Scroll", indexLabel: "All " + L.length, goLabel: "Open this chain",
        noGL: "This look needs a newer browser. Choose Futuristic 1 in Settings.", lost: "The film paused to save memory.",
        visible: visible,
        onOpen: function (id) { var i = 0; L.forEach(function (c, k) { if (c.id === id) i = k + 1; }); api.last = i; tapSound(); openChain(id); },
        onChange: function (i) { api.last = i; },
        onTurn: function (i) { tone(330 + i * 9, 0.18, 0.012); whoosh(0.35, 400, 1400, 0.012); },
        onIndex: index, onReload: function () { film = null; render(); }
      });
      if (!film.ok) film = null;
    });
  }
  function destroy() { if (film) { try { film.destroy(); } catch (e) { } film = null; } }
  function index() {
    var L = chains(); if ($("#cfIndex")) return;
    var o = document.createElement("div"); o.id = "cfIndex";
    o.innerHTML = '<button class="iconbtn" id="cfIxX">' + icon("x") + '</button><div class="cfIxG">' + L.map(function (c, i) { return '<button data-j="' + (i + 1) + '" style="--c:' + gcol(c.group) + ";--k:" + i + '"><i>' + z2(i + 1) + "</i><b>" + esc(c.name) + "</b><span>" + esc(c.group) + "</span></button>"; }).join("") + "</div>";
    $("#chains").appendChild(o); requestAnimationFrame(function () { o.classList.add("on"); }); tapSound();
    function close(after) { o.classList.remove("on"); setTimeout(function () { if (o.parentNode) o.parentNode.removeChild(o); if (after) after(); }, 300); }
    $("#cfIxX", o).onclick = function () { close(); };
    $$("[data-j]", o).forEach(function (b) { b.onclick = function () { var j = +b.dataset.j; close(function () { if (film) film.go(j); }); }; });
  }
  api.render = render; api.destroy = destroy; api.index = index;
  return api;
})();

/* Animate the r of an SVG ring (works in every browser): ring(group, x, y, toR, colour, ms, width) */
function fxRing(g, x, y, R, col, ms, w, delay) {
  var c = document.createElementNS("http://www.w3.org/2000/svg", "circle"); c.setAttribute("cx", x); c.setAttribute("cy", y); c.setAttribute("r", 1); c.setAttribute("class", "fxRing");
  c.style.stroke = col; c.style.strokeWidth = w || 6; c.style.opacity = 0; g.appendChild(c);
  var t0 = performance.now() + (delay || 0);
  (function step(now) {
    if (!c.parentNode) return; var t = (now - t0) / ms; if (t < 0) { requestAnimationFrame(step); return; }
    if (t >= 1) { c.parentNode.removeChild(c); return; }
    var e = 1 - Math.pow(1 - t, 3); c.setAttribute("r", (R * e).toFixed(1)); c.style.opacity = (1 - t) * 0.9; c.style.strokeWidth = (w || 6) * (1 - t * 0.7);
    requestAnimationFrame(step);
  })(performance.now());
}

/* ================= CHAIN VIEW ================= */
var CV = (function () {
  var svg = $("#chainSvg"), scene = $("#scene"), wrap = $("#canvasWrap");
  var st = { chain: null, view: "tree", sel: null, pos: {}, bounds: null, t: { x: 0, y: 0, k: 1 }, wi: null };
  var NW = 210, NH = 80, GX = 26, PER = 9;
  var api = { chain: null };
  /* ---- LEVELS view (Futuristic look; Amey, 6 Dec 2026): walk down a chain one level at a time ----
     Scroll = next level (snaps). The level's companies stand as big cards on a curved 3D wall; the level above floats
     small at the top, with thin lines from the companies that supply this level. No moving lights.
     Tap a card = it comes forward + its panel. "Full map" in the bar = the whole chain on one screen (st.mode "map").
     What-if here = a domino film that walks down the levels by itself (flDomino). */
  var RMQ = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  var FLb = document.createElement("div"); FLb.id = "chFloors"; FLb.className = "hide"; $("#chainView").insertBefore(FLb, $("#chainBar"));
  var fl = { raf: 0, p: -1, lastI: -1, dirty: 0, sel: null, world: null, linesFor: -1, so: false };
  function flOn() { return FUT() && st.mode === "floors"; }
  function flCard(id) { return fl.cards ? fl.cards[id] : null; }
  function flBuild() {
    var ch = st.chain, col = chCol(ch.id), L = ch.levels.length; fl.lv = {}; fl.byLv = []; fl.cards = {}; fl.sel = null; fl.p = -1; fl.lastI = -1; fl.linesFor = -1; fl.so = false; fl.ready = false;
    var h = '<div id="flScroll"><div class="flFilm" style="--n:' + L + ";--c:" + col + ";--rgb:" + rgbOf(col).join(",") + '"><div class="flStage"><div class="flGlow"></div><svg class="flLines"></svg><div class="flWorld">';
    ch.levels.forEach(function (lv, li) {
      var ns = ch.nodes.filter(function (n) { return n.lv === lv.id; }); fl.byLv.push(ns.map(function (n) { return n.id; })); ns.forEach(function (n) { fl.lv[n.id] = li; });
      h += '<div class="flFloor" data-l="' + li + '"><div class="flWall">' + ns.map(function (n) {
        var weak = ch.weak.indexOf(n.id) >= 0, on = ST.stars.companies.indexOf(n.id) >= 0;
        return '<div class="flCard' + (weak ? " weak" : "") + '" data-id="' + esc(n.id) + '"' + wlA(n.n, n.nse) + '><div class="flIn"><span class="rc" style="background:' + ROLES[n.r].color + '"></span><span class="fg">' + flag(n.c) + "</span><b>" + esc(n.n) + "</b><i>" + (n.nse ? "NSE " + esc(n.nse) : esc(CNAME[n.c] || n.c)) + "</i>" + (weak ? "<em>Weak</em>" : "") + "<u>" + (on ? "★" : "") + "</u></div></div>";
      }).join("") + "</div></div>";
    });
    h += '</div><div class="flHds">' + ch.levels.map(function (lv, li) { return '<div class="flHd" data-l="' + li + '"><span class="flNo">' + z2(li + 1) + '</span><span class="flK">Level ' + (li + 1) + " of " + L + "</span><b>" + esc(lv.name) + '</b><span class="flC">' + icon(lv.icon) + fl.byLv[li].length + " companies</span></div>"; }).join("") + "</div>" +
      '<div class="flRail">' + ch.levels.map(function (lv, li) { return '<button data-fl="' + li + '" aria-label="' + esc(lv.name) + '">' + icon(lv.icon) + "</button>"; }).join("") + "</div>" +
      '</div><div class="flSnaps">' + new Array(L + 1).join("<div></div>") + "</div></div></div>";
    FLb.innerHTML = h;
    fl.sc = $("#flScroll", FLb); fl.world = $(".flWorld", FLb); fl.svg = $(".flLines", FLb); fl.floors = $$(".flFloor", FLb); fl.heads = $$(".flHd", FLb); fl.rail = $$(".flRail button", FLb); fl.n = L;
    $$(".flCard", FLb).forEach(function (c) { fl.cards[c.dataset.id] = c; });
    flLayout();
  }
  function flLayout() {
    var sc = fl.sc; fl.W = sc.clientWidth; fl.H = sc.clientHeight; if (!fl.H) return;
    $(".flFilm", FLb).style.setProperty("--H", fl.H + "px");
    fl.wide = fl.W >= 900; fl.cx = fl.wide ? fl.W * 0.27 + (fl.W * 0.73 - 70) / 2 : fl.W / 2; fl.cy = fl.wide ? fl.H * 0.6 : fl.H * 0.64; fl.gy = fl.H * 0.215;
    fl.world.style.perspectiveOrigin = fl.cx.toFixed(0) + "px " + (fl.H * 0.5).toFixed(0) + "px";
    var wallW = fl.wide ? fl.W * 0.73 - 130 : fl.W - 70, maxH = fl.H * (fl.wide ? 0.5 : 0.5);
    fl.floors.forEach(function (f) {
      var cards = $$(".flCard", f), n = cards.length, cmp = n > 18 || !fl.wide, gp = cmp ? (fl.wide ? 9 : 8) : 14, cw = cmp ? (fl.wide ? 138 : Math.min(170, Math.floor((wallW - gp) / 2))) : 172, chh = cmp ? (fl.wide ? 58 : 52) : 92;
      var colsMax = Math.max(1, Math.floor((wallW + gp) / (cw + gp))), rows = Math.max(1, Math.ceil(n / colsMax)), cols = Math.ceil(n / rows);
      var tot = rows * (chh + gp) - gp, half = Math.max(cw, cols * (cw + gp) - gp) / 2, Rw = half / Math.sin(0.45);
      f._s = Math.min(1, maxH / tot, (fl.W - 20) / (half * 2 + 40));
      cards.forEach(function (c, j) {
        var r = Math.floor(j / cols), inRow = Math.min(cols, n - r * cols), off = (j - r * cols - (inRow - 1) / 2) * (cw + gp), th = Math.asin(Math.max(-1, Math.min(1, off / Rw)));
        var z = Rw * (1 - Math.cos(th)), y = (r - (rows - 1) / 2) * (chh + gp);
        c.classList.toggle("cmp", cmp); c.style.width = cw + "px"; c.style.height = chh + "px";
        c.style.transform = "translate3d(" + (off - cw / 2).toFixed(1) + "px," + (y - chh / 2).toFixed(1) + "px," + z.toFixed(1) + "px) rotateY(" + (-th).toFixed(4) + "rad)";
      });
    });
    fl.p = -1; fl.linesFor = -1;
  }
  function kf(d) { // floor pose by distance from the current level: [y, scale, opacity, tilt]
    var K = [[-2, -0.12 * fl.H, 0.3, 0, 40], [-1, fl.gy, 0.42, fl.wide ? 0.5 : 0, 26], [0, fl.cy, 1, 1, 0], [1, fl.H * 1.18, 0.86, 0, -40]];
    if (d <= -2) return K[0].slice(1); if (d >= 1) return K[3].slice(1);
    for (var i = 0; i < 3; i++) if (d <= K[i + 1][0]) { var a = K[i], b = K[i + 1], f = (d - a[0]) / (b[0] - a[0]); return [1, 2, 3, 4].map(function (j) { return a[j] + (b[j] - a[j]) * f; }); }
  }
  function flPos(p) {
    fl.floors.forEach(function (f, li) {
      var d = li - p; if (d < -2.2 || d > 1.2) { if (f.style.display !== "none") f.style.display = "none"; return; }
      f.style.display = ""; var k = kf(d);
      f.style.transform = "translate3d(" + fl.cx.toFixed(1) + "px," + k[0].toFixed(1) + "px,0) rotateX(" + k[3].toFixed(2) + "deg) scale(" + (k[1] * (f._s || 1)).toFixed(4) + ")";
      f.style.setProperty("--o", k[2].toFixed(3)); f.style.pointerEvents = k[2] > 0.3 ? "auto" : "none";
    });
    fl.heads.forEach(function (h, li) {
      var q = p - li, a = Math.abs(q); if (a >= 1) { if (h.style.visibility !== "hidden") h.style.visibility = "hidden"; return; }
      h.style.visibility = "visible"; h.style.opacity = Math.max(0, 1 - a * 1.8).toFixed(3); h.style.transform = "translate3d(0," + (-q * 80).toFixed(1) + "px,0)";
    });
  }
  function hitC(c) { return c.classList.contains("down") || c.classList.contains("shake") || c.classList.contains("src"); }
  function flLines(p) { // thin lines: suppliers on the level above -> companies on this level
    var svg = fl.svg, i = Math.round(p), now = performance.now();
    if (!fl.wide || i < 1 || Math.abs(p - i) > 0.04) { if (fl.linesFor !== -1) { svg.classList.add("off"); fl.linesFor = -1; } return; }
    if (fl.linesFor === i && now > fl.dirty) return;
    var fresh = fl.linesFor !== i; fl.linesFor = i; svg.classList.remove("off");
    var sr = svg.getBoundingClientRect(), ch = st.chain, up = {}, h = "";
    fl.byLv[i - 1].forEach(function (id) { up[id] = 1; });
    fl.byLv[i].forEach(function (id) {
      var bc = flCard(id), br = bc.getBoundingClientRect();
      (ch.byId[id].needs || []).forEach(function (pid) {
        if (!up[pid]) return; var ac = flCard(pid), ar = ac.getBoundingClientRect();
        var x1 = ar.left + ar.width / 2 - sr.left, y1 = ar.bottom - sr.top, x2 = br.left + br.width / 2 - sr.left, y2 = br.top - sr.top, my = (y1 + y2) / 2;
        var cls = hitC(bc) && hitC(ac) ? "hit" : fl.sel && (fl.sel === id || fl.sel === pid) ? "hl" : "";
        h += '<path pathLength="1" class="' + cls + (fresh ? " gr" : "") + '" d="M' + x1.toFixed(1) + " " + y1.toFixed(1) + "C" + x1.toFixed(1) + " " + my.toFixed(1) + " " + x2.toFixed(1) + " " + my.toFixed(1) + " " + x2.toFixed(1) + " " + y2.toFixed(1) + '"/>';
      });
    });
    svg.innerHTML = h;
  }
  function flLoop(now) {
    fl.raf = 0; if (!flOn() || !st.chain || !fl.world || FLb.classList.contains("hide") || $("#chainView").classList.contains("hide")) return;
    fl.raf = requestAnimationFrame(flLoop); if (document.hidden) return;
    var sc = fl.sc; if (sc.clientHeight !== fl.H || sc.clientWidth !== fl.W) { var keep = Math.round(sc.scrollTop / (fl.H || 1)); flLayout(); sc.scrollTop = keep * fl.H; }
    var so = document.body.classList.contains("sideOpen") && fl.wide;
    if (so !== fl.so) { fl.so = so; fl.world.style.transform = so ? "translateX(" + (-(fl.cx - (fl.W - 452) / 2)).toFixed(0) + "px)" : ""; FLb.classList.toggle("so", so); fl.dirty = now + 650; }
    var p = Math.max(0, Math.min(fl.n - 1, sc.scrollTop / fl.H));
    if (p !== fl.p) { fl.p = p; flPos(p); }
    flLines(p);
    var i = Math.round(p); if (i !== fl.lastI) { fl.lastI = i; fl.rail.forEach(function (b, k) { b.classList.toggle("on", k === i); }); if (fl.ready) { tone(240 + i * 40, 0.2, 0.014); whoosh(0.3, 300, 900, 0.012); } fl.ready = true; }
  }
  function flStart() { if (!fl.raf) fl.raf = requestAnimationFrame(flLoop); }
  function flGoLevel(li, instant) { if (!fl.sc) return; fl.sc.scrollTo({ top: li * fl.H, behavior: instant || RMQ ? "auto" : "smooth" }); }
  function flGo(id) { var li = fl.lv[id]; if (li == null) return; var far = Math.abs(li - fl.p) > 0.05; flGoLevel(li); setTimeout(function () { flSelect(id); }, far ? 750 : 0); }
  function flSelect(id) {
    if (st.wi) { companyPanel(id); return; }
    flClear(); fl.sel = st.sel = id; tapSound();
    var ch = st.chain, keep = {}; keep[id] = 1; (ch.byId[id].needs || []).forEach(function (p) { keep[p] = 1; }); (ch.down[id] || []).forEach(function (c) { keep[c] = 1; });
    fl.world.classList.add("dim"); Object.keys(keep).forEach(function (k) { var c = flCard(k); if (c) c.classList.add(k === id ? "sel" : "hl"); });
    fl.dirty = performance.now() + 700; companyPanel(id);
  }
  function flClear() { fl.sel = null; if (!fl.world) return; fl.world.classList.remove("dim"); $$(".flCard.sel,.flCard.hl", FLb).forEach(function (c) { c.classList.remove("sel", "hl"); }); fl.dirty = performance.now() + 300; }
  function flStar(id) { var c = flCard(id); if (c) $("u", c).textContent = ST.stars.companies.indexOf(id) >= 0 ? "★" : ""; }
  FLb.addEventListener("click", function (e) {
    if (typeof WL !== "undefined" && WL.recent()) return;
    var b = e.target.closest("[data-fl]"); if (b) { flGoLevel(+b.dataset.fl); return; }
    var c = e.target.closest(".flCard");
    if (c) {
      var id = c.dataset.id;
      if (st.wiPick) { st.wiPick = false; $("#wiBanner").classList.add("hide"); askSeverity({ node: id }); return; }
      if (fl.lv[id] !== Math.round(fl.p)) { flGo(id); return; }
      flSelect(id); return;
    }
    if (st.wi) { resetWI(); closeSide(); flClear(); } else { flClear(); closeSide(); }
  });
  /* Levels <-> Full map */
  function setMode(m, nodeId) {
    st.mode = m; var f = m === "floors"; $("#chainView").classList.toggle("flMode", f); FLb.classList.toggle("hide", !f);
    if (f) { flBuild(); if (nodeId && fl.lv[nodeId] != null) { flGoLevel(fl.lv[nodeId], true); setTimeout(function () { flSelect(nodeId); }, 260); } flStart(); }
    else { FLb.innerHTML = ""; fl.world = null; fl.cards = null; if (FUT()) boot(); }
  }
  /* What-if in Levels = a domino film: it walks down the levels by itself, following the wave */
  function flDomino(srcs, hit, imp, ord, gains) {
    var nHit = 0, nBig = 0, byL = {}, T;
    function at(ms, fn) { st.timers.push(setTimeout(fn, ms)); }
    function mark(id) { var c = flCard(id); if (c) c.classList.add.apply(c.classList, [].slice.call(arguments, 1)); fl.dirty = performance.now() + 500; }
    hit.forEach(function (id) { var l = fl.lv[id]; if (l != null) (byL[l] = byL[l] || []).push(id); });
    var lv = Object.keys(byL).map(Number).sort(function (a, b) { return Math.min.apply(null, byL[a].map(function (id) { return ord[id]; })) - Math.min.apply(null, byL[b].map(function (id) { return ord[id]; })) || a - b; });
    flGoLevel(fl.lv[srcs[0]]);
    at(800, function () {
      srcs.forEach(function (id) { mark(id, "src", "down"); }); sfxBoom(); dominoSound(0);
      var stg = $(".flStage", FLb); if (stg) { stg.classList.remove("quake"); void stg.offsetWidth; stg.classList.add("quake"); }
      var fx = document.createElement("div"); fx.className = "wiFlash"; $("#chainView").appendChild(fx); setTimeout(function () { if (fx.parentNode) fx.parentNode.removeChild(fx); }, 1200);
    });
    T = 1900;
    lv.forEach(function (l, k) {
      at(T, function () { flGoLevel(l); var bb = $("#hudBar"); if (bb) bb.style.width = Math.round(100 * (k + 1) / (lv.length + 1)) + "%"; });
      byL[l].forEach(function (id, j) { at(T + 750 + j * 120, function () { var big = imp[id] >= 0.45; mark(id, big ? "down" : "shake"); dominoSound(nHit + 1); nHit++; hudSet("hudHit", nHit); if (big) { nBig++; hudSet("hudBig", nBig); } }); });
      T += 750 + byL[l].length * 120 + 650;
    });
    if (gains.length) { at(T, function () { flGoLevel(fl.lv[gains[0]]); }); at(T + 750, function () { gains.forEach(function (g) { mark(g, "gain"); }); sfxChime(); hudSet("hudGain", gains.length); }); T += 1600; }
    else at(T, function () { hudSet("hudGain", 0); });
    at(T, function () { var bb = $("#hudBar"); if (bb) bb.style.width = "100%"; });
    at(T + 700, summary);
  }
  /* camera: frame a set of companies (used to follow the What-if wave) */
  function frameIds(ids, ms, kmax) {
    var x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; ids.forEach(function (id) { var p = st.pos[id]; if (!p) return; x0 = Math.min(x0, p.x); y0 = Math.min(y0, p.y); x1 = Math.max(x1, p.x + p.w); y1 = Math.max(y1, p.y + p.h); });
    if (x0 > x1) return; var a = area(), pad = 160, k = Math.min(kmax || 1.05, Math.min(a.w / (x1 - x0 + pad * 2), a.h / (y1 - y0 + pad * 2)));
    animT({ k: k, x: a.x + a.w / 2 - (x0 + x1) / 2 * k, y: a.y + a.h / 2 - (y0 + y1) / 2 * k }, ms || 700);
  }
  /* live impact counter (glass panel, bottom-left) */
  function hud(on) {
    var h = $("#wiHud"); if (!on) { if (h) h.parentNode.removeChild(h); return; }
    if (!h) { h = document.createElement("div"); h.id = "wiHud"; $("#chainView").appendChild(h); }
    h.innerHTML = '<span class="k">Impact</span><div class="r"><b id="hudHit">0</b><span>companies hit</span></div><div class="r"><b id="hudBig">0</b><span>big hits</span></div><div class="r g"><b id="hudGain">0</b><span>may gain</span></div><div class="bar"><i id="hudBar"></i></div>';
  }
  function hudSet(id, v) { var e = $("#" + id); if (e) { e.textContent = v; e.classList.remove("pop"); void e.offsetWidth; e.classList.add("pop"); } }

  function layoutTree(ch) {
    var pos = {}, labels = [], y = 0, rowW = PER * NW + (PER - 1) * GX;
    ch.levels.forEach(function (lv, li) {
      var ns = ch.nodes.filter(function (n) { return n.lv === lv.id; }), rows = [];
      for (var i = 0; i < ns.length; i += PER) rows.push(ns.slice(i, i + PER));
      var top = y;
      rows.forEach(function (r) { var w = r.length * NW + (r.length - 1) * GX, x0 = -w / 2; r.forEach(function (n, i) { pos[n.id] = { x: x0 + i * (NW + GX), y: y, w: NW, h: NH }; }); y += NH + 26; });
      labels.push({ lv: lv, x: -rowW / 2 - 30, y: top, h: y - top - 26 });
      y += 70;
    });
    return { pos: pos, labels: labels, bounds: { x: -rowW / 2 - 330, y: -40, w: rowW + 380, h: y } };
  }
  var CW = 72;
  function layoutSpider(ch) {
    var pos = {}, rings = [], R0 = 200, DR = 125, Rprev = 0;
    ch.levels.forEach(function (lv, li) {
      var ns = ch.nodes.filter(function (n) { return n.lv === lv.id; });
      var R = Math.max(li ? Rprev + DR : R0, ns.length * 150 / (2 * Math.PI)); Rprev = R;
      var step = 2 * Math.PI / ns.length, off = -Math.PI / 2 + step / 2 + (li % 2) * step * 0.3;
      ns.forEach(function (n, i) { var a = off + i * step; pos[n.id] = { x: Math.cos(a) * R - CW / 2, y: Math.sin(a) * R - CW / 2, w: CW, h: CW }; });
      rings.push({ lv: lv, R: R });
    });
    var M = Rprev + 130;
    return { pos: pos, rings: rings, bounds: { x: -M, y: -M, w: 2 * M, h: 2 * M } };
  }
  function wrapName(s) {
    if (s.length <= 23) return [s];
    var w = s.split(" "), a = "", b = ""; for (var i = 0; i < w.length; i++) { if ((a + " " + w[i]).trim().length <= 23 && !b) a = (a + " " + w[i]).trim(); else b = (b + " " + w[i]).trim(); }
    if (b.length > 25) b = b.slice(0, 24) + "…"; return [a, b];
  }
  function render() {
    var ch = st.chain; scene.innerHTML = ""; scene.classList.remove("dim"); var F = st.lookR = FUT();
    var L = st.view === "tree" ? layoutTree(ch) : layoutSpider(ch); st.pos = L.pos; st.bounds = L.bounds;
    var gBg = el("g", {}, scene), gLink = el("g", {}, scene), gNode = el("g", {}, scene); st.gFx = el("g", { "class": "fx" }, scene);
    var LVI = {}, cnt = {}; ch.levels.forEach(function (lv, i) { LVI[lv.id] = i; }); // level order -> power-on delay (110 ms per level)
    if (st.view === "tree") {
      L.labels.forEach(function (lb) {
        el("rect", { x: lb.x - 280, y: lb.y - 14, width: (PER * NW + (PER - 1) * GX) + 340, height: lb.h + 28, rx: F ? 4 : 22, "class": "lvlBand", style: "--d:" + LVI[lb.lv.id] * 110 + "ms" }, gBg);
        var g = el("g", { "class": "lvlG", style: "--d:" + LVI[lb.lv.id] * 110 + "ms", transform: "translate(" + (lb.x - 260) + "," + (lb.y + lb.h / 2 - 22) + ")" }, gBg);
        var fo = el("foreignObject", { x: 0, y: 0, width: 44, height: 44 }, g); fo.innerHTML = '<div xmlns="http://www.w3.org/1999/xhtml" style="width:44px;height:44px;' + (F ? "border-radius:4px;border:1px solid rgba(185,241,47,.5);box-sizing:border-box;box-shadow:inset 0 0 14px rgba(185,241,47,.18);" : "border-radius:14px;") + 'display:flex;align-items:center;justify-content:center;background:color-mix(in srgb,var(--accent) ' + (F ? 7 : 18) + '%,transparent);color:var(--accent)">' + icon(lb.lv.icon, ' width="26" height="26"') + "</div>";
        var t = el("text", { x: 56, y: 28, "class": "lvlLabel" }, g); t.textContent = F ? "L" + z2(LVI[lb.lv.id] + 1) + " · " + lb.lv.name.toUpperCase() : lb.lv.name;
      });
    } else {
      el("circle", { cx: 0, cy: 0, r: 110, fill: "color-mix(in srgb,var(--accent) 14%,transparent)", stroke: "var(--accent)", "stroke-width": 3 }, gBg);
      var ht = el("text", { x: 0, y: -6, "text-anchor": "middle", "class": "hubTxt" }, gBg); ht.textContent = ch.short || ch.name;
      var ht2 = el("text", { x: 0, y: 22, "text-anchor": "middle", "class": "lvlLabel" }, gBg); ht2.textContent = "Supply chain";
      L.rings.forEach(function (r) {
        el("circle", { cx: 0, cy: 0, r: r.R, fill: "none", stroke: "color-mix(in srgb,var(--text) 16%,transparent)", "stroke-width": 3, "stroke-dasharray": "10 10" }, gBg);
      });
    }
    /* links */
    ch.nodes.forEach(function (n) {
      (n.needs || []).forEach(function (pid) {
        var a = st.pos[pid], b = st.pos[n.id]; if (!a || !b) return; var d;
        if (st.view === "tree") {
          if (Math.abs(a.y - b.y) < 5) { var ax = a.x + a.w / 2, bx = b.x + b.w / 2; d = "M" + ax + " " + a.y + " C" + ax + " " + (a.y - 60) + " " + bx + " " + (b.y - 60) + " " + bx + " " + b.y; }
          else { var x1 = a.x + a.w / 2, y1 = a.y + a.h, x2 = b.x + b.w / 2, y2 = b.y, my = (y1 + y2) / 2; d = "M" + x1 + " " + y1 + " C" + x1 + " " + my + " " + x2 + " " + my + " " + x2 + " " + y2; }
        } else {
          var p1 = [a.x + a.w / 2, a.y + a.h / 2], p2 = [b.x + b.w / 2, b.y + b.h / 2], mx = (p1[0] + p2[0]) / 2 * 0.82, my2 = (p1[1] + p2[1]) / 2 * 0.82;
          d = "M" + p1[0] + " " + p1[1] + " Q" + mx + " " + my2 + " " + p2[0] + " " + p2[1];
        }
        el("path", { d: d, "class": "link", "data-a": pid, "data-b": n.id, pathLength: 1, style: "--d:" + (LVI[n.lv] * 110 + 120) + "ms" }, gLink);
      });
    });
    /* nodes */
    ch.nodes.forEach(function (n) {
      var p = st.pos[n.id], weak = ch.weak.indexOf(n.id) >= 0, starred = ST.stars.companies.indexOf(n.id) >= 0;
      var ki = cnt[n.lv] = (cnt[n.lv] || 0) + 1;
      var g = el("g", { "class": "node" + (weak ? " weakN" : ""), "data-id": n.id, "data-wl": [n.n, n.nse || "", "", ""].join("|"), style: "--d:" + (LVI[n.lv] * 110 + Math.min(ki, 18) * 16) + "ms", transform: "translate(" + p.x + "," + p.y + ")" }, gNode);
      var f = el("g", { "class": "fall" }, g);
      if (st.view === "spider") {
        var r0 = CW / 2;
        if (weak) el("circle", { cx: r0, cy: r0, r: r0 + 9, "class": "wring" }, f);
        el("circle", { cx: r0, cy: r0, r: r0, "class": "box", style: "stroke:" + ROLES[n.r].color + ";stroke-width:5" }, f);
        var fl = el("text", { x: r0, y: r0 + 10, "text-anchor": "middle", style: "font-size:28px" }, f); fl.textContent = flag(n.c);
        var short = n.n.replace(/\s*\(.*\)\s*/g, " ").trim(), ws = short.split(" "), l1 = "", l2 = "";
        ws.forEach(function (w) { if ((l1 + " " + w).trim().length <= 15 && !l2) l1 = (l1 + " " + w).trim(); else l2 = (l2 + " " + w).trim(); });
        if (l2.length > 16) l2 = l2.slice(0, 15) + "…";
        [l1, l2].forEach(function (ln, i) { if (!ln) return; var t = el("text", { x: r0, y: CW + 22 + i * 18, "text-anchor": "middle", "class": "nm", style: "font-size:16px" }, f); t.textContent = ln; });
        if (n.nse) { var nt = el("text", { x: r0, y: CW + 22 + (l2 ? 2 : 1) * 18, "text-anchor": "middle", "class": "sub", style: "font-size:13px;fill:var(--accent)" }, f); nt.textContent = "NSE " + n.nse; }
        if (starred) { var s2 = el("text", { x: CW + 2, y: 8, fill: "var(--accent)", style: "font-size:18px" }, f); s2.textContent = "★"; }
        return;
      }
      if (weak) el("rect", { x: -6, y: -6, width: NW + 12, height: NH + 12, rx: F ? 6 : 18, "class": "wring" }, f);
      el("rect", { x: 0, y: 0, width: NW, height: NH, rx: F ? 3 : 14, "class": "box" }, f);
      if (F) el("path", { d: "M-4 12V-4H12M" + (NW - 12) + " -4H" + (NW + 4) + "V12M" + (NW + 4) + " " + (NH - 12) + "V" + (NH + 4) + "H" + (NW - 12) + "M12 " + (NH + 4) + "H-4V" + (NH - 12), "class": "brk" }, f);
      el("rect", F ? { x: 0, y: 0, width: 3, height: NH, fill: ROLES[n.r].color, "class": "rstr" } : { x: 0, y: 10, width: 5, height: NH - 20, rx: 2.5, fill: ROLES[n.r].color }, f);
      var lines = wrapName(n.n), ty = lines.length > 1 ? 20 : 24;
      lines.forEach(function (ln, i) { var t = el("text", { x: 16, y: ty + i * 16, "class": "nm", style: lines.length > 1 ? "font-size:13px" : "" }, f); t.textContent = ln; });
      var sy = lines.length > 1 ? 54 : 46;
      var sub = el("text", { x: 16, y: sy, "class": "sub" }, f); sub.textContent = flag(n.c) + " " + (CNAME[n.c] || n.c) + (n.nse ? "  ·  NSE " + n.nse : "");
      var bw = n.l ? 52 : 70, bx = NW - bw - 10;
      el("rect", F ? { x: bx, y: NH - 22, width: bw, height: 15, rx: 2, fill: "none", stroke: n.l ? "rgba(185,241,47,.55)" : "rgba(148,163,184,.4)", "class": "bdgR" } : { x: bx, y: NH - 22, width: bw, height: 15, rx: 7.5, fill: n.l ? "rgba(34,197,94,.18)" : "rgba(148,163,184,.2)" }, f);
      var bt = el("text", { x: bx + bw / 2, y: NH - 11, "text-anchor": "middle", "class": "badge", fill: n.l ? (F ? "#B9F12F" : "#22C55E") : "#94A3B8" }, f); bt.textContent = n.l ? "LISTED" : "UNLISTED";
      if (n.s) { var full = NW - bw - 36; el("rect", { x: 16, y: NH - 18, width: full, height: 6, rx: F ? 0 : 3, "class": "bar0" }, f); el("rect", { x: 16, y: NH - 18, width: Math.max(4, full * Math.min(100, n.s.v) / 100), height: 6, rx: F ? 0 : 3, "class": "bar1" }, f); }
      if (weak) { el("rect", { x: NW - 92, y: -20, width: 86, height: 17, rx: F ? 2 : 8.5, fill: "var(--weak)" }, f); var wt = el("text", { x: NW - 49, y: -8, "text-anchor": "middle", "class": "badge", fill: "#fff" }, f); wt.textContent = "WEAK POINT"; }
      if (starred) { var s = el("text", { x: NW - 10, y: 18, "text-anchor": "end", fill: "var(--accent)", style: "font-size:13px" }, f); s.textContent = "★"; }
    });
    if (st.view === "spider") {
      var gTop = el("g", {}, scene);
      L.rings.forEach(function (r, i) {
        var a = -Math.PI / 2 - 0.0, x = 0, y = -r.R;
        var w = r.lv.name.length * 10.5 + 34;
        el("rect", { x: x - w / 2, y: y - 17, width: w, height: 34, rx: 17, fill: "var(--panel-solid)", stroke: "color-mix(in srgb,var(--accent) 60%,transparent)", "stroke-width": 2 }, gTop);
        var t = el("text", { x: x, y: y + 6, "text-anchor": "middle", "class": "lvlLabel", style: "font-size:17px;fill:var(--accent)" }, gTop); t.textContent = r.lv.name;
      });
    }
    drawMini();
  }
  /* ---- transform ---- */
  var rafA = null, tAnim = 0;
  function apply() { scene.setAttribute("transform", "translate(" + st.t.x + "," + st.t.y + ") scale(" + st.t.k + ")"); updMini(); }
  function applySoon() { if (rafA) return; rafA = requestAnimationFrame(function () { rafA = null; apply(); }); }
  /* free screen area for the chain: below the top bar, above the bottom menu, left of an open panel */
  function area(noSide) {
    var W_ = wrap.clientWidth, H_ = wrap.clientHeight, cl = document.body.classList.contains("clean");
    var top = cl ? 70 : Math.max(70, $("#chainBar").getBoundingClientRect().bottom - wrap.getBoundingClientRect().top + 6), bot = cl ? 20 : 96;
    var right = !noSide && side.classList.contains("open") ? 452 : 20;
    return { x: 20, y: top, w: Math.max(100, W_ - 20 - right), h: Math.max(100, H_ - top - bot) };
  }
  function fitK() { var b = st.bounds, a = area(true); return Math.min(a.w / b.w, a.h / b.h); }
  /* never zoom out past the whole chain, never drag the boxes away from the screen edges */
  function clampT(t) {
    var b = st.bounds, a = area(), k = Math.max(fitK(), Math.min(3, t.k));
    function ax(p, lo0, size, aLo, aSize) { var cs = size * k; if (cs <= aSize) return aLo + (aSize - cs) / 2 - lo0 * k; return Math.max(aLo + aSize - (lo0 + size) * k, Math.min(aLo - lo0 * k, p)); }
    return { k: k, x: ax(t.x, b.x, b.w, a.x, a.w), y: ax(t.y, b.y, b.h, a.y, a.h) };
  }
  function fit(anim) {
    if (!wrap.clientWidth || !st.bounds) return; var to = clampT({ k: fitK(), x: 0, y: 0 });
    if (anim) animT(to); else { tAnim++; st.t = to; apply(); }
  }
  function animT(to, ms) {
    to = clampT(to); var from = { x: st.t.x, y: st.t.y, k: st.t.k }, t0 = performance.now(), my = ++tAnim; ms = ms || 650;
    (function step(now) { if (my !== tAnim) return; var t = Math.min(1, (now - t0) / ms), e = 1 - Math.pow(1 - t, 3); st.t = { x: from.x + (to.x - from.x) * e, y: from.y + (to.y - from.y) * e, k: from.k + (to.k - from.k) * e }; apply(); if (t < 1) requestAnimationFrame(step); })(t0);
  }
  function centerOn(id, k) {
    var p = st.pos[id]; if (!p) return; var a = area(); k = k || Math.max(st.t.k, 0.9);
    animT({ k: k, x: a.x + a.w / 2 - (p.x + p.w / 2) * k, y: a.y + a.h / 2 - (p.y + p.h / 2) * k });
  }
  function zoomBy(f, cx, cy) {
    var a = area(); cx = cx == null ? a.x + a.w / 2 : cx; cy = cy == null ? a.y + a.h / 2 : cy;
    var k = Math.max(fitK(), Math.min(3, st.t.k * f)); tAnim++;
    st.t = clampT({ k: k, x: cx - (cx - st.t.x) * k / st.t.k, y: cy - (cy - st.t.y) * k / st.t.k }); apply();
  }
  /* ---- gestures ---- */
  var pts = {}, g0 = null, moved = false;
  var downT2 = null;
  wrap.addEventListener("pointerdown", function (e) { if (e.target.closest && e.target.closest("#mini")) return; tAnim++; if (e.isPrimary) { pts = {}; downT2 = e.target; } try { wrap.setPointerCapture(e.pointerId); } catch (x) {} pts[e.pointerId] = [e.clientX, e.clientY]; moved = false; g0 = { t: Object.assign({}, st.t), p: Object.assign({}, pts) }; });
  wrap.addEventListener("pointermove", function (e) {
    if (!pts[e.pointerId] || !g0) return; pts[e.pointerId] = [e.clientX, e.clientY];
    var ids = Object.keys(pts), r = wrap.getBoundingClientRect();
    if (ids.length === 1) { var s = g0.p[ids[0]]; if (!s) return; var dx = e.clientX - s[0], dy = e.clientY - s[1]; if (Math.abs(dx) + Math.abs(dy) > 6) moved = true; if (moved) { st.t = clampT({ k: g0.t.k, x: g0.t.x + dx, y: g0.t.y + dy }); applySoon(); } }
    else { moved = true; var a0 = g0.p[ids[0]], b0 = g0.p[ids[1]], a1 = pts[ids[0]], b1 = pts[ids[1]]; if (!a0 || !b0) return;
      var k = Math.max(fitK(), Math.min(3, g0.t.k * Math.hypot(a1[0] - b1[0], a1[1] - b1[1]) / Math.hypot(a0[0] - b0[0], a0[1] - b0[1])));
      var m0 = [(a0[0] + b0[0]) / 2 - r.left, (a0[1] + b0[1]) / 2 - r.top], m1 = [(a1[0] + b1[0]) / 2 - r.left, (a1[1] + b1[1]) / 2 - r.top];
      var wx = (m0[0] - g0.t.x) / g0.t.k, wy = (m0[1] - g0.t.y) / g0.t.k; st.t = clampT({ k: k, x: m1[0] - wx * k, y: m1[1] - wy * k }); applySoon(); }
  });
  wrap.addEventListener("pointerup", function (e) {
    delete pts[e.pointerId]; if (Object.keys(pts).length) { g0 = { t: Object.assign({}, st.t), p: Object.assign({}, pts) }; return; }
    g0 = null; if (moved) return; if (typeof WL !== "undefined" && WL.recent()) return; // a long-press opened the Watchlist menu
    var tg = downT2 || e.target, nodeEl = tg.closest && tg.closest(".node");
    if (nodeEl) { var id = nodeEl.dataset.id; if (st.wiPick) { st.wiPick = false; $("#wiBanner").classList.add("hide"); askSeverity({ node: id }); } else select(id); }
    else if (st.wi) { resetWI(); closeSide(); clearSel(); }
    else { clearSel(); closeSide(); }
  });
  wrap.addEventListener("pointercancel", function (e) { delete pts[e.pointerId]; g0 = null; });
  wrap.addEventListener("wheel", function (e) { e.preventDefault(); var r = wrap.getBoundingClientRect(); zoomBy(e.deltaY > 0 ? 0.9 : 1.11, e.clientX - r.left, e.clientY - r.top); }, { passive: false });

  /* ---- minimap ---- */
  var mini = $("#mini"), miniSvg, miniVp;
  function drawMini() {
    var b = st.bounds; mini.innerHTML = ""; miniSvg = el("svg", { viewBox: b.x + " " + b.y + " " + b.w + " " + b.h, preserveAspectRatio: "xMidYMid meet" }, mini);
    st.chain.nodes.forEach(function (n) { var p = st.pos[n.id]; el("rect", { x: p.x, y: p.y, width: p.w, height: p.h, rx: st.view === "spider" ? p.w / 2 : (FUT() ? 3 : 12), fill: ROLES[n.r].color, opacity: 0.85 }, miniSvg); });
    miniVp = el("rect", { "class": "vp", rx: FUT() ? 4 : 20 }, miniSvg);
    /* drag on the mini map: the big view follows the finger */
    var miniDrag = false;
    function miniGo(e) {
      var r = miniSvg.getBoundingClientRect(), sc = Math.max(b.w / r.width, b.h / r.height), ox = (r.width - b.w / sc) / 2, oy = (r.height - b.h / sc) / 2;
      var wx = b.x + (e.clientX - r.left - ox) * sc, wy = b.y + (e.clientY - r.top - oy) * sc;
      st.t = clampT({ k: st.t.k, x: wrap.clientWidth / 2 - wx * st.t.k, y: wrap.clientHeight / 2 - wy * st.t.k }); applySoon();
    }
    mini.onpointerdown = function (e) { e.stopPropagation(); e.preventDefault(); tAnim++; miniDrag = true; try { mini.setPointerCapture(e.pointerId); } catch (x) {} miniGo(e); };
    mini.onpointermove = function (e) { if (miniDrag) { e.preventDefault(); miniGo(e); } };
    mini.onpointerup = mini.onpointercancel = function () { miniDrag = false; };
    updMini();
  }
  function updMini() { if (!miniVp) return; var k = st.t.k; miniVp.setAttribute("x", -st.t.x / k); miniVp.setAttribute("y", -st.t.y / k); miniVp.setAttribute("width", wrap.clientWidth / k); miniVp.setAttribute("height", wrap.clientHeight / k); miniVp.setAttribute("stroke-width", 3 / k * 6); }

  /* ---- selection ---- */
  function clearSel() { st.sel = null; flClear(); scene.classList.remove("dim"); $$(".node", scene).forEach(function (n) { n.classList.remove("hl", "sel"); }); $$(".link,.flow", scene).forEach(function (l) { l.classList.remove("hl"); }); }
  function select(id, noPanel) {
    if (st.wi) return companyPanel(id);
    clearSel(); st.sel = id; tapSound(); scene.classList.add("dim");
    var ch = st.chain, keep = {}; keep[id] = 1;
    (ch.byId[id].needs || []).forEach(function (p) { keep[p] = 1; }); (ch.down[id] || []).forEach(function (c) { keep[c] = 1; });
    $$(".node", scene).forEach(function (n) { if (keep[n.dataset.id]) n.classList.add("hl"); if (n.dataset.id === id) n.classList.add("sel"); });
    $$(".link,.flow", scene).forEach(function (l) { if (l.dataset.a === id || l.dataset.b === id) l.classList.add("hl"); });
    if (!noPanel) companyPanel(id);
  }

  /* ---- company panel ---- */
  function srcBtn(obj, label) { return '<span class="tapnum" data-src=\'' + esc(JSON.stringify({ t: label, s: obj.src, u: obj.url, d: obj.date || obj.y || "", ap: obj.ap })) + "'>" + esc(label) + "</span>" + (obj.ap ? '<span class="ap">approx</span>' : ""); }
  function companyPanel(id) {
    var ch = st.chain, n = ch.byId[id] || NODE[id], weak = ch.weak.indexOf(id) >= 0, starred = ST.stars.companies.indexOf(id) >= 0;
    var hd = '<div style="font-size:34px;line-height:1">' + flag(n.c) + '</div><div class="t"><h2>' + esc(n.n) + '</h2><div class="row" style="margin-top:6px;gap:6px"><span class="pill" style="color:' + ROLES[n.r].color + '">' + ROLES[n.r].name + "</span>" + (n.l ? '<span class="pill g">Listed</span>' : '<span class="pill">Unlisted</span>') + (weak ? '<span class="pill r">Weak point</span>' : "") + '</div></div><button class="iconbtn" id="cpStar" style="color:' + (starred ? "var(--accent)" : "inherit") + '">' + starIcon(starred) + '</button><button class="iconbtn" id="cpX">' + icon("x") + "</button>";
    var needs = (n.needs || []).map(function (p) { return ch.byId[p]; }).filter(Boolean), downs = (ch.down[id] || []).map(function (c) { return ch.byId[c]; });
    var notes = ST.notes.filter(function (x) { return x.ref === id; }).sort(function (a, b) { return b.ts - a.ts; });
    var bd = "<h3>What it does</h3><p>" + esc(n.d) + "</p><h3>Why it gets affected</h3><p>" + esc(n.w) + "</p>" +
      '<h3>Stock</h3><div class="row"><span class="pill ' + (n.nse ? "a" : "") + '">' + esc(n.x || "Not listed") + "</span></div>" +
      '<h3>Numbers</h3><div class="kv">' +
      '<div class="k">Market share</div><div>' + (n.s ? srcBtn(n.s, n.s.t) : '<span class="muted">—</span>') + "</div>" +
      '<div class="k">Revenue</div><div>' + (n.rev ? srcBtn({ src: n.rev.src, url: n.rev.url, y: n.rev.y, ap: n.rev.ap }, n.rev.t + " (" + n.rev.y + ")") : '<span class="muted">—</span>') + "</div>" +
      '<div class="k">Market cap</div><div>' + esc(n.mc || "—") + (n.mc && ["Mega", "Large", "Mid", "Small"].indexOf(n.mc) >= 0 ? ' <span class="ap">size band</span>' : "") + "</div>" +
      '<div class="k">Main customers</div><div>' + esc(n.cu || "—") + "</div>" +
      '<div class="k">Main suppliers</div><div>' + esc(n.su || "—") + "</div></div>" +
      "<h3>Depends on (" + needs.length + ")</h3><div>" + (needs.length ? needs.map(function (x) { return '<button class="cobtn" data-go="' + x.id + '">' + flag(x.c) + " " + esc(x.n) + "</button>"; }).join("") : '<span class="muted small">Starting point of the chain</span>') + "</div>" +
      "<h3>Supplies to (" + downs.length + ")</h3><div>" + (downs.length ? downs.map(function (x) { return '<button class="cobtn" data-go="' + x.id + '">' + flag(x.c) + " " + esc(x.n) + "</button>"; }).join("") : '<span class="muted small">End of the chain</span>') + "</div>" +
      "<h3>Part of these chains</h3><div>" + NODE_CHAINS[id].map(function (c) { return c === ch.id ? '<span class="pill a">' + esc(D[c].name) + " (here)</span>" : '<button class="cobtn" data-och="' + c + '">' + esc(D[c].name) + " ↗</button>"; }).join(" ") + "</div>" + (ch.linkNote ? '<p class="small muted" style="margin-top:10px">' + esc(ch.linkNote) + "</p>" : "") +
      '<div class="sep"></div><div class="row"><button class="btn red" id="cpWI">' + icon("bolt") + 'What if it stops?</button><button class="btn" id="cpFold">' + icon("folder") + 'Add to folder</button><button class="btn" id="cpCmp">' + icon("compare") + "Compare</button></div>" +
      '<h3>My notes</h3><textarea id="cpNote" placeholder="Write a note…"></textarea><div class="row" style="margin-top:8px"><button class="btn acc" id="cpAdd">' + icon("plus") + "Add note</button></div>" +
      notes.map(function (x) { return '<div class="note"><div class="meta">' + fmtTime(x.ts) + '<button data-del="' + x.id + '">Delete</button></div>' + esc(x.text).replace(/\n/g, "<br>") + "</div>"; }).join("");
    openSide(hd, bd);
    $("#cpX").onclick = function () { closeSide(); clearSel(); };
    $("#cpStar").onclick = function () { toggleStar("companies", id); render(); flStar(id); if (flOn()) { companyPanel(id); return; } if (st.sel) select(id, true); companyPanel(id); };
    $$("[data-go]", side).forEach(function (b) { b.onclick = function () { if (flOn()) flGo(b.dataset.go); else { select(b.dataset.go); centerOn(b.dataset.go); } }; });
    $$("[data-src]", side).forEach(function (b) { b.onclick = function () { showSource(JSON.parse(b.dataset.src)); }; });
    $("#cpWI").onclick = function () { askSeverity({ node: id }); };
    $$("[data-och]", side).forEach(function (b) { b.onclick = function () { openChain(b.dataset.och, id); }; });
    $("#cpFold").onclick = function () { folderPicker("companies", id); };
    $("#cpCmp").onclick = function () { openCompare("n:" + id); };
    $("#cpAdd").onclick = function () { var t = $("#cpNote").value.trim(); if (!t) return; ST.notes.push({ id: "n" + Date.now(), ref: id, text: t, ts: Date.now() }); save(); toast("Note saved"); companyPanel(id); };
    $$("[data-del]", side).forEach(function (b) { b.onclick = function () { ST.notes = ST.notes.filter(function (x) { return x.id !== b.dataset.del; }); save(); companyPanel(id); }; });
  }
  function showSource(o) {
    openModal("Where this number comes from", '<p style="font-size:18px;font-weight:700">' + esc(o.t) + "</p>" + (o.d ? '<p class="muted">As of: ' + esc(o.d) + "</p>" : "") + "<p>Source: " + esc(o.s) + "</p>" + (o.u ? '<a class="srcLink" href="' + esc(o.u) + '" target="_blank" rel="noopener">Open source ↗</a>' : "") + (o.ap ? '<p class="small muted" style="margin-top:14px"><span class="ap">approx</span> This number is approximate or not fully confirmed. It will be checked in the monthly update with Claude.</p>' : ""));
  }

  /* ---- motion helpers (Amey, 6 Dec 2026) ---- */
  function ringAt(id, col, R, ms, w, delay) { var p = st.pos[id]; if (!p || !st.gFx) return; fxRing(st.gFx, p.x + p.w / 2, p.y + p.h / 2, R, col, ms, w, delay); }
  function quake() { var sv = $("#chainSvg"); sv.classList.remove("quake"); void sv.getBoundingClientRect(); sv.classList.add("quake"); setTimeout(function () { sv.classList.remove("quake"); }, 650); }
  function boot() { // power-on: level bands, links and boxes light up from the first level to the last
    if (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    scene.classList.add("boot"); clearTimeout(st.bootT); st.bootT = setTimeout(function () { scene.classList.remove("boot"); }, st.chain.levels.length * 110 + 1200);
    whoosh(0.8, 500, 2200, 0.04); setTimeout(sfxPowerOn, 220);
  }
  /* ---- WHAT IF ---- */
  var SEV = { small: { v: 0.35, n: "Small problem", d: "Slower supply for a few weeks" }, medium: { v: 0.65, n: "Medium problem", d: "Big cut in supply for months" }, full: { v: 1, n: "Full stop", d: "Supply stops completely" } };
  function askSeverity(o) {
    var label = o.country ? ((CO[o.country] && CO[o.country].name) || CNAME[o.country]) + " stops exports" : (st.chain.byId[o.node] || NODE[o.node]).n + (st.chain.byId[o.node] && st.chain.byId[o.node].lv === "route" ? " closes" : " stops");
    openModal("What if " + esc(label) + "?", '<p class="muted">How bad is the problem?</p><div class="sev">' + Object.keys(SEV).map(function (k) { return '<button data-sev="' + k + '">' + SEV[k].n + "<small>" + SEV[k].d + "</small></button>"; }).join("") + "</div>");
    $$("[data-sev]", $("#modal")).forEach(function (b) { b.onclick = function () { closeModal(); closeSide(); runWhatIf(o, b.dataset.sev, label); }; });
  }
  function resetWI() {
    st.wi = null; $("#wiBanner").classList.add("hide");
    $$(".node", scene).forEach(function (n) { n.classList.remove("down", "shake", "gain", "src"); }); $$(".link,.flow", scene).forEach(function (l) { l.classList.remove("hit"); }); scene.classList.remove("wi"); if (st.gFx) st.gFx.innerHTML = "";
    (st.timers || []).forEach(clearTimeout); st.timers = []; hud(false);
    if (fl.cards) { $$(".flCard", FLb).forEach(function (c) { c.classList.remove("down", "shake", "gain", "src"); }); fl.dirty = performance.now() + 300; }
  }
  function runWhatIf(o, sevKey, label) {
    resetWI(); clearSel();
    var ch = st.chain, sev = SEV[sevKey].v, srcs = o.country ? ch.nodes.filter(function (n) { return n.c === o.country; }).map(function (n) { return n.id; }) : [o.node];
    if (!srcs.length) { toast("No companies from there in this chain yet"); return; }
    var imp = {}, ord = {}, via = {}, q = [];
    srcs.forEach(function (s) { imp[s] = sev; ord[s] = 0; q.push(s); });
    while (q.length) {
      var u = q.shift(), un = ch.byId[u];
      (ch.down[u] || []).forEach(function (v) {
        var vn = ch.byId[v]; var k = (vn.needs || []).filter(function (p) { var pn = ch.byId[p]; return pn && pn.lv === un.lv && !(srcs.indexOf(p) >= 0 && o.country); }).length || 1;
        if (o.country) { var all = (vn.needs || []).filter(function (p) { return ch.byId[p] && ch.byId[p].lv === un.lv; }); var hitAll = all.filter(function (p) { return imp[p] >= 0.15; }).length; k = Math.max(1, all.length - hitAll + 1) / Math.max(1, hitAll) ; k = Math.max(1, k); }
        var f = 0.92 / Math.sqrt(k), val = imp[u] * f;
        if (val > (imp[v] || 0) + 0.01) { imp[v] = Math.min(1, val); ord[v] = ord[u] + 1; (via[v] = via[v] || []).indexOf(u) < 0 && via[v].push(u); q.push(v); }
        else if (val >= 0.15) { (via[v] = via[v] || []).indexOf(u) < 0 && via[v].push(u); }
      });
    }
    var hit = Object.keys(imp).filter(function (id) { return srcs.indexOf(id) < 0 && imp[id] >= 0.15; }).sort(function (a, b) { return ord[a] - ord[b] || imp[b] - imp[a]; });
    var gains = []; srcs.forEach(function (s) { (ch.byId[s].alt || []).forEach(function (a) { if (ch.byId[a] && !(imp[a] >= 0.15) && srcs.indexOf(a) < 0 && gains.indexOf(a) < 0) gains.push(a); }); });
    st.wi = { srcs: srcs, imp: imp, hit: hit, gains: gains, via: via, label: label, sev: sevKey };
    var big0 = hit.filter(function (id) { return imp[id] >= 0.45; }).length, nHit = 0, nBig = 0, maxOrd = 0; hit.forEach(function (id) { maxOrd = Math.max(maxOrd, ord[id]); });
    var F = FUT(); if (F) { frameIds(srcs, 900, 1.35); hud(true); } else fit(true);
    var b = $("#wiBanner"); b.innerHTML = icon("bolt", ' width="18" height="18"') + " What if: " + esc(label) + " (" + SEV[sevKey].n + ') <button class="btn" id="wiSum" style="height:30px">Summary</button><button class="btn" id="wiReset" style="height:30px">Reset</button>'; b.classList.remove("hide");
    $("#wiReset").onclick = function () { resetWI(); fit(true); }; $("#wiSum").onclick = function () { summary(); };
    st.timers = [];
    if (F && st.mode === "floors") { flDomino(srcs, hit, imp, ord, gains); return; }
    setTimeout(function () {
      srcs.forEach(function (s) { var n = $('.node[data-id="' + s + '"]', scene); if (n) n.classList.add("src", "down"); });
      if (!F) dominoSound(0); else {
      scene.classList.add("wi"); sfxBoom(); quake(); var fl = document.createElement("div"); fl.className = "wiFlash"; $("#chainView").appendChild(fl); setTimeout(function () { if (fl.parentNode) fl.parentNode.removeChild(fl); }, 1200);
      for (var od = 1; od <= maxOrd; od++) (function (od) { st.timers.push(setTimeout(function () { frameIds(srcs.concat(hit.filter(function (id) { return ord[id] <= od; })), 600); var bb = $("#hudBar"); if (bb) bb.style.width = Math.round(100 * od / maxOrd) + "%"; }, 380 + od * 420)); })(od);
      var BR = Math.max(st.bounds.w, st.bounds.h) * 0.9; srcs.forEach(function (s) { ringAt(s, "var(--lose)", BR, 1700, 12); ringAt(s, "var(--lose)", BR * 0.8, 1700, 7, 240); ringAt(s, "#FF9A8A", BR * 0.6, 1500, 4, 480); });
      }
      var last = 0;
      hit.forEach(function (id, i) {
        var d = 500 + ord[id] * 420 + i * 45; last = Math.max(last, d);
        st.timers.push(setTimeout(function () {
          var n = $('.node[data-id="' + id + '"]', scene); if (n) n.classList.add(imp[id] >= 0.45 ? "down" : "shake"); dominoSound(i + 1); if (F) { nHit++; hudSet("hudHit", nHit); if (imp[id] >= 0.45) { nBig++; hudSet("hudBig", nBig); } ringAt(id, imp[id] >= 0.45 ? "var(--lose)" : "var(--warn)", 170, 750, 5); }
          (via[id] || []).forEach(function (u) { $$('.link[data-a="' + u + '"][data-b="' + id + '"],.flow[data-a="' + u + '"][data-b="' + id + '"]', scene).forEach(function (l) { l.classList.add("hit"); }); });
        }, d));
      });
      st.timers.push(setTimeout(function () { if (!F) { gains.forEach(function (g) { var n = $('.node[data-id="' + g + '"]', scene); if (n) n.classList.add("gain"); }); beep(660, 0.15, "sine", 0.05); return; } gains.forEach(function (g, gi) { var n = $('.node[data-id="' + g + '"]', scene); if (n) n.classList.add("gain"); ringAt(g, "var(--win)", 210, 1100, 6, gi * 60); ringAt(g, "var(--win)", 140, 900, 3, 200 + gi * 60); }); if (gains.length) sfxChime(); hudSet("hudGain", gains.length); var bb = $("#hudBar"); if (bb) bb.style.width = "100%"; fit(true); }, last + 500));
      st.timers.push(setTimeout(summary, last + 1300));
    }, 650);
  }
  function summary() {
    var w = st.wi; if (!w) return; var ch = st.chain;
    var losers = w.hit.slice().sort(function (a, b) { return w.imp[b] - w.imp[a]; }).slice(0, 12);
    function reason(id) { var n = ch.byId[id], v = (w.via[id] || []).map(function (u) { return ch.byId[u].n; }).slice(0, 2); var big = w.imp[id] >= 0.45; return (big ? "Big hit — " : "Small hit — ") + "needs " + v.join(" & ") + (big ? "" : ", but has other suppliers"); }
    var nseIds = w.srcs.concat(w.hit).concat(w.gains).filter(function (id) { return ch.byId[id].nse; });
    var html = '<div class="sumGrid"><div class="col"><h3 style="color:#F87171">Who loses most</h3>' + (losers.length ? losers.map(function (id) { return '<div class="it"><b>' + flag(ch.byId[id].c) + " " + esc(ch.byId[id].n) + " " + (w.imp[id] >= 0.45 ? '<span class="pill r">Big</span>' : '<span class="pill" style="color:#F59E0B">Small</span>') + "</b><span>" + esc(reason(id)) + "</span></div>"; }).join("") : '<div class="it muted">Nobody else is badly hit — there are other suppliers.</div>') + "</div>" +
      '<div class="col"><h3 style="color:#22C55E">Who gains (replacements)</h3>' + (w.gains.length ? w.gains.map(function (id) { return '<div class="it"><b>' + flag(ch.byId[id].c) + " " + esc(ch.byId[id].n) + "</b><span>Can supply instead — gets new orders</span></div>"; }).join("") : '<div class="it muted">No easy replacement. That is why this is a weak point.</div>') + "</div>" +
      '<div class="col"><h3 style="color:var(--accent)">NSE stocks to watch</h3>' + (nseIds.length ? nseIds.map(function (id) { var n = ch.byId[id], g = w.gains.indexOf(id) >= 0; return '<div class="it"><b>' + esc(n.nse) + " " + (g ? '<span class="pill g">May gain</span>' : '<span class="pill r">May fall</span>') + "</b><span>" + esc(n.n) + "</span></div>"; }).join("") : '<div class="it muted">No NSE stock directly in this path.</div>') + "</div></div>" +
      '<p class="small muted" style="margin-top:14px">This is a simple model to train your thinking — real markets also depend on stockpiles, prices and news. Not investment advice.</p>' +
      '<div class="row"><button class="btn acc" id="sumCopy">' + icon("copy") + 'Copy summary</button></div>';
    openModal("What if " + esc(w.label) + "?", html, true);
    $("#sumCopy").onclick = function () {
      var t = "WHAT IF " + w.label.toUpperCase() + " (" + SEV[w.sev].n + ")\nLoses most:\n" + losers.map(function (id) { return "• " + ch.byId[id].n + " — " + reason(id); }).join("\n") + "\nGains:\n" + (w.gains.map(function (id) { return "• " + ch.byId[id].n; }).join("\n") || "• None") + "\nNSE to watch: " + (nseIds.map(function (id) { return ch.byId[id].nse; }).join(", ") || "—");
      copyText(t);
    };
  }

  /* ---- toolbar ---- */
  function bar() {
    var ch = st.chain, starred = ST.stars.chains.indexOf(ch.id) >= 0;
    $("#chainBar").innerHTML = '<button class="iconbtn" id="cbBack">' + icon("back") + '</button><span class="title">' + (FUT() ? "<i>// Supply chain · " + ch.nodes.length + " nodes · " + ch.levels.length + " levels</i>" : "") + esc(ch.name) + '</span><button class="iconbtn" id="cbStar" style="color:' + (starred ? "var(--accent)" : "inherit") + '">' + starIcon(starred) + "</button>" +
      '<span style="flex:1"></span>' + (FUT() ? '<button class="btn" id="cbMode">' + (st.mode === "floors" ? icon("fit") + "Full map" : icon("list") + "Levels") + "</button>" : "") + '<button class="btn red" id="cbWI">' + icon("bolt") + 'What if?</button><button class="btn" id="cbHist">' + icon("clock") + 'History</button><button class="btn" id="cbKP">' + icon("list") + 'Key points</button><button class="btn" id="cbExp">' + icon("share") + "Export</button>";
    $("#cbBack").onclick = function () { resetWI(); closeSide(); api.chain = st.chain = null; showTab("chains", false); location.hash = "chains"; };
    $("#cbStar").onclick = function () { toggleStar("chains", ch.id); bar(); };
    $$("[data-v]", $("#chainBar")).forEach(function (b) { b.onclick = function () { st.view = ST.set.view = b.dataset.v; save(); resetWI(); closeSide(); render(); bar(); fit(true); tapSound(); }; });
    $("#cbWI").onclick = function () { if (st.wi) { resetWI(); fit(true); return; } st.wiPick = true; var b = $("#wiBanner"); b.innerHTML = icon("bolt", ' width="18" height="18"') + ' Tap any company to make it fail <button class="btn" id="wiCancel" style="height:30px">Cancel</button>'; b.classList.remove("hide"); $("#wiCancel").onclick = function () { st.wiPick = false; b.classList.add("hide"); }; };
    $("#cbHist").onclick = history;
    if ($("#cbMode")) $("#cbMode").onclick = function () { resetWI(); closeSide(); clearSel(); setMode(st.mode === "floors" ? "map" : "floors"); bar(); if (st.mode === "map") setTimeout(function () { fit(false); }, 40); tapSound(); };
    $("#cbKP").onclick = function () { var t = ch.keyPoints.join("\n"); openModal("Key points — copy to Apple Notes", '<pre class="kp">' + esc(t) + '</pre><div class="row" style="margin-top:14px"><button class="btn acc" id="kpCopy">' + icon("copy") + "Copy</button></div>"); $("#kpCopy").onclick = function () { copyText(t); }; };
    $("#cbExp").onclick = exportImage;
  }
  function history() {
    var ch = st.chain;
    openModal("History — " + esc(ch.name), '<div class="tl">' + ch.history.map(function (h) {
      return '<div class="ev"><div class="dt">' + esc(h.date) + '</div><div class="tt">' + esc(h.title) + "</div><p>" + esc(h.what) + "</p>" + (h.moves || []).map(function (m) { return '<span class="mv ' + (m.p < 0 ? "dn" : "up") + '">' + (m.p < 0 ? "▼ " : "▲ ") + esc(m.n) + " " + (m.p > 0 ? "+" : "") + m.p + "% <span style='font-weight:500'>" + esc(m.t) + "</span></span>"; }).join("") + (h.url ? '<div style="margin-top:6px"><a class="srcLink" href="' + esc(h.url) + '" target="_blank" rel="noopener">Source: ' + esc(h.src) + " ↗</a></div>" : "") + "</div>";
    }).join("") + "</div>", true);
  }
  /* ---- export 16:9 ---- */
  var STYLE_PROPS = ["fill", "stroke", "stroke-width", "opacity", "font-size", "font-weight", "stroke-dasharray", "fill-opacity", "stroke-opacity", "transform"];
  function exportImage() {
    toast("Making image…");
    var clone = scene.cloneNode(true), src = [scene].concat($$("*", scene)), dst = [clone].concat($$("*", clone));
    src.forEach(function (s, i) { var cs = getComputedStyle(s), d = dst[i]; if (d.tagName === "foreignObject") { d.parentNode && d.parentNode.removeChild(d); return; } ["fill", "stroke", "stroke-width", "opacity", "font-size", "font-weight", "stroke-dasharray"].forEach(function (p) { var v = cs.getPropertyValue(p); if (v) d.style.setProperty(p, v); }); if (s.classList && s.classList.contains("fall")) { var tr = cs.getPropertyValue("transform"); if (tr && tr !== "none") d.setAttribute("transform", tr.replace("matrix", "matrix")); } d.removeAttribute("class"); });
    var b = st.bounds, Wd = 1920, Hd = 1080, top = 150, k = Math.min(Wd / b.w, (Hd - top - 30) / b.h) * 0.96;
    clone.setAttribute("transform", "translate(" + (Wd / 2 - (b.x + b.w / 2) * k) + "," + (top + (Hd - top) / 2 - (b.y + b.h / 2) * k) + ") scale(" + k + ")");
    var cs = getComputedStyle(document.documentElement), bg = cs.getPropertyValue("--bg").trim(), tx = cs.getPropertyValue("--text").trim() || "#fff", acc = cs.getPropertyValue("--accent").trim();
    var title = st.chain.name + (st.wi ? " — What if " + st.wi.label + "?" : " supply chain");
    var s = '<svg xmlns="http://www.w3.org/2000/svg" width="' + Wd + '" height="' + Hd + '" viewBox="0 0 ' + Wd + " " + Hd + '"><rect width="100%" height="100%" fill="' + bg + '"/>' +
      '<rect x="' + (Wd / 2 - 150) + '" y="26" width="300" height="40" rx="20" fill="#0A0A0A" stroke="rgba(255,255,255,.2)"/><text x="' + Wd / 2 + '" y="52" text-anchor="middle" fill="#fff" font-family="-apple-system,Helvetica,Arial" font-size="15" font-weight="700" letter-spacing="5">EQ · EQUITY CAPITAL</text>' +
      '<text x="60" y="122" fill="' + tx + '" font-family="-apple-system,Helvetica,Arial" font-size="34" font-weight="800">' + esc(title) + '</text><rect x="60" y="138" width="120" height="5" rx="2.5" fill="' + acc + '"/>' +
      '<g font-family="-apple-system,Helvetica,Arial">' + new XMLSerializer().serializeToString(clone).replace(/^<g[^>]*xmlns="[^"]*"/, function (m) { return m; }) + "</g></svg>";
    var img = new Image(), url = URL.createObjectURL(new Blob([s], { type: "image/svg+xml;charset=utf-8" }));
    img.onload = function () {
      var c = document.createElement("canvas"); c.width = Wd; c.height = Hd; var x = c.getContext("2d"); x.drawImage(img, 0, 0); URL.revokeObjectURL(url);
      c.toBlob(function (blob) { shareOrDownload(blob, "supply-chain-" + st.chain.id + ".png", "image/png"); }, "image/png");
    };
    img.onerror = function () { toast("Could not make image"); };
    img.src = url;
  }

  function open(cid, nodeId) {
    var ch = D[cid]; if (!ch) return; resetWI(); closeSide();
    api.chain = st.chain = ch; showTab("chains");
    if (!$("#chainView").classList.contains("hide")) {}
    $("#chains").classList.add("hide"); $("#chainView").classList.remove("hide"); updClean();
    render(); st.mode = FUT() ? "floors" : "map"; bar(); setMode(st.mode, nodeId);
    var usedR = []; ch.nodes.forEach(function (n) { if (usedR.indexOf(n.r) < 0) usedR.push(n.r); });
    $("#roleLegend").innerHTML = usedR.map(function (r) { return '<div class="i"><span class="d" style="background:' + ROLES[r].color + '"></span>' + ROLES[r].name + "</div>"; }).join("") + '<div class="i"><span class="d" style="background:var(--weak)"></span>Weak point</div><div class="i"><span class="d" style="background:var(--accent)"></span>Market share bar</div>';
    $("#roleLegend").classList.add("hide");
    $("#zoomBtns").innerHTML = '<button class="iconbtn" id="zLeg" title="Legend">' + icon("info") + '</button><button class="iconbtn" id="zIn">' + icon("plus") + '</button><button class="iconbtn" id="zOut">' + icon("minus") + '</button><button class="iconbtn" id="zFit">' + icon("fit") + "</button>";
    $("#zLeg").onclick = function () { $("#roleLegend").classList.toggle("hide"); }; $("#zIn").onclick = function () { zoomBy(1.25); }; $("#zOut").onclick = function () { zoomBy(0.8); }; $("#zFit").onclick = function () { fit(true); };
    setTimeout(function () { fit(false); if (nodeId && st.mode === "map") setTimeout(function () { select(nodeId); centerOn(nodeId, 1); }, 120); }, 40);
    location.hash = "chain=" + cid + (nodeId ? "&node=" + nodeId : "");
  }
  api.flows = function () { if (!st.chain) return; if (st.lookR !== FUT()) { resetWI(); clearSel(); closeSide(); render(); st.mode = FUT() ? "floors" : "map"; bar(); setMode(st.mode); setTimeout(function () { fit(false); }, 40); } else if (st.mode === "floors") flStart(); }; api.open = open; api.resize = function () { if (st.chain) { fit(false); } }; api.askSeverity = askSeverity;
  api.reclamp = function () { if (st.chain && !$("#chainView").classList.contains("hide")) setTimeout(function () { animT(st.t, 350); }, 320); };
  window.addEventListener("resize", function () { if (st.chain && !$("#chainView").classList.contains("hide")) fit(false); });
  return api;
})();
function openChain(cid, nodeId) { CV.open(cid, nodeId); }

/* ================= helpers: copy / share / folders ================= */
function copyText(t) {
  function fb() { var ta = document.createElement("textarea"); ta.value = t; document.body.appendChild(ta); ta.select(); try { document.execCommand("copy"); toast("Copied — paste in Apple Notes"); } catch (e) { toast("Copy failed"); } ta.remove(); }
  if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t).then(function () { toast("Copied — paste in Apple Notes"); }, fb); else fb();
}
function shareOrDownload(blob, name, type) {
  var file; try { file = new File([blob], name, { type: type }); } catch (e) {}
  if (file && navigator.canShare && navigator.canShare({ files: [file] })) { navigator.share({ files: [file], title: name }).catch(function () {}); return; }
  var a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 4000); toast("Saved " + name);
}
function folderPicker(kind, id) {
  if (ST.stars[kind].indexOf(id) < 0) { ST.stars[kind].push(id); save(); }
  function draw() {
    var html = '<p class="muted">Tap a folder to add or remove. Item is also in Saved ★.</p>' + (ST.folders.length ? ST.folders.map(function (f) { var on = f.items.some(function (x) { return x.k === kind && x.id === id; }); return '<div class="savedItem" data-f="' + f.id + '">' + icon("folder", ' width="22" height="22"') + '<div class="grow"><b>' + esc(f.name) + '</b></div><span class="pill ' + (on ? "g" : "") + '">' + (on ? "✓ In folder" : "Add") + "</span></div>"; }).join("") : '<div class="empty">No folders yet.</div>') +
      '<div class="row" style="margin-top:12px"><input class="inp" id="fNew" placeholder="New folder name (e.g. Watchlist)" style="flex:1"><button class="btn acc" id="fAdd">' + icon("plus") + "Create</button></div>";
    var bd = openModal("Add to folder", html);
    $$("[data-f]", bd).forEach(function (r) { r.onclick = function () { var f = ST.folders.filter(function (x) { return x.id === r.dataset.f; })[0], i = -1; f.items.forEach(function (x, j) { if (x.k === kind && x.id === id) i = j; }); if (i >= 0) f.items.splice(i, 1); else f.items.push({ k: kind, id: id }); save(); draw(); }; });
    $("#fAdd").onclick = function () { var nm = $("#fNew").value.trim(); if (!nm) return; ST.folders.push({ id: "f" + Date.now(), name: nm, items: [{ k: kind, id: id }] }); save(); draw(); };
  }
  draw();
}

/* ================= COMPARE ================= */
function openCompare(pre) {
  var opts = '<optgroup label="Chains">' + CL.filter(function (c) { return c.ready; }).map(function (c) { return '<option value="c:' + c.id + '">' + esc(c.name) + "</option>"; }).join("") + '</optgroup><optgroup label="Companies">' + Object.keys(NODE).sort(function (a, b) { return NODE[a].n.localeCompare(NODE[b].n); }).map(function (id) { return '<option value="n:' + id + '">' + esc(NODE[id].n) + "</option>"; }).join("") + "</optgroup>";
  var bd = openModal("Compare", '<div class="row"><select id="cmA" style="flex:1">' + opts + '</select><span class="muted">vs</span><select id="cmB" style="flex:1">' + opts + '</select></div><div id="cmOut" style="margin-top:16px"></div>', true);
  var a = $("#cmA"), b = $("#cmB"); a.value = pre || "n:tsmc"; b.value = pre === "n:samsung" ? "n:tsmc" : (pre && pre !== "n:samsung" ? "n:samsung" : "n:samsung");
  if (pre && pre.indexOf("c:") === 0) b.value = "n:tsmc";
  function rowsFor(v) {
    var t = v.split(":")[0], id = v.split(":")[1];
    if (t === "c") { var ch = D[id], ctry = {}; ch.nodes.forEach(function (n) { ctry[n.c] = 1; }); return { Name: ch.name, Type: "Chain", Companies: ch.nodes.length, Levels: ch.levels.length, "Weak points": ch.weak.map(function (w) { return ch.byId[w].n; }).join(", "), Countries: Object.keys(ctry).map(function (c) { return flag(c); }).join(" "), "NSE stocks": ch.nodes.filter(function (n) { return n.nse; }).map(function (n) { return n.nse; }).join(", "), "History events": ch.history.length }; }
    var n = NODE[id], ch2 = D[n.chain];
    return { Name: n.n, Type: ROLES[n.r].name, Country: flag(n.c) + " " + (CNAME[n.c] || n.c), Listed: n.l ? "Yes" : "No", Stock: n.x || "—", "Market share": n.s ? n.s.t + (n.s.ap ? " (approx)" : "") : "—", Revenue: n.rev ? n.rev.t + " (" + n.rev.y + ")" + (n.rev.ap ? " approx" : "") : "—", "Market cap": n.mc || "—", "Weak point": ch2.weak.indexOf(id) >= 0 ? "Yes ⚠️" : "No", "Depends on": (n.needs || []).length + " companies", "Supplies to": (ch2.down[id] || []).length + " companies", Customers: n.cu || "—", Suppliers: n.su || "—" };
  }
  function draw() {
    var A = rowsFor(a.value), B = rowsFor(b.value), keys = Object.keys(A).concat(Object.keys(B).filter(function (k) { return !(k in A); }));
    $("#cmOut").innerHTML = '<div class="cmp"><div class="h"></div><div class="h">' + esc(A.Name) + '</div><div class="h">' + esc(B.Name) + "</div>" + keys.filter(function (k) { return k !== "Name"; }).map(function (k) { return '<div class="k">' + esc(k) + "</div><div>" + esc(A[k] == null ? "—" : A[k]) + "</div><div>" + esc(B[k] == null ? "—" : B[k]) + "</div>"; }).join("") + "</div>";
  }
  a.onchange = draw; b.onchange = draw; draw();
}

/* ================= SAVED ================= */
var savedSeg = "companies", savedFolder = "all", noteQ = "";
function renderSaved() {
  var inF = function (k, id) { if (savedFolder === "all") return true; var f = ST.folders.filter(function (x) { return x.id === savedFolder; })[0]; return f && f.items.some(function (x) { return x.k === k && x.id === id; }); };
  var h = '<h1>Saved</h1><div class="row" style="margin:10px 0"><div class="seg"><button data-s="chains" class="' + (savedSeg === "chains" ? "on" : "") + '">Starred chains</button><button data-s="companies" class="' + (savedSeg === "companies" ? "on" : "") + '">Starred companies</button><button data-s="notes" class="' + (savedSeg === "notes" ? "on" : "") + '">All my notes</button></div></div>';
  if (savedSeg !== "notes") {
    h += '<div class="folderBar"><button class="btn ' + (savedFolder === "all" ? "acc" : "") + '" data-fd="all">All</button>' + ST.folders.map(function (f) { return '<button class="btn ' + (savedFolder === f.id ? "acc" : "") + '" data-fd="' + f.id + '">' + icon("folder") + esc(f.name) + " (" + f.items.filter(function (x) { return x.k === savedSeg; }).length + ")</button>"; }).join("") + '<button class="btn" id="fdNew">' + icon("plus") + "New folder</button>" + (savedFolder !== "all" ? '<button class="btn" id="fdDel">' + icon("trash") + "Delete folder</button>" : "") + "</div>";
  }
  if (savedSeg === "chains") {
    var cs = ST.stars.chains.filter(function (id) { return D[id] && inF("chains", id); });
    h += cs.length ? cs.map(function (id) { return '<div class="savedItem" data-oc="' + id + '">' + icon("link", ' width="22" height="22"') + '<div class="grow"><b>' + esc(D[id].name) + '</b><div class="muted small">' + D[id].nodes.length + ' companies</div></div><button class="iconbtn" data-fold="chains:' + id + '">' + icon("folder") + "</button></div>"; }).join("") : '<div class="empty">No starred chains yet. Tap ☆ on a chain.</div>';
  } else if (savedSeg === "companies") {
    var ns = ST.stars.companies.filter(function (id) { return NODE[id] && inF("companies", id); });
    h += ns.length ? ns.map(function (id) { var n = NODE[id]; return '<div class="savedItem" data-on="' + id + '"><div style="font-size:26px">' + flag(n.c) + '</div><div class="grow"><b>' + esc(n.n) + '</b><div class="muted small">' + esc(ROLES[n.r].name) + (n.nse ? " · NSE " + esc(n.nse) : "") + '</div></div><button class="iconbtn" data-fold="companies:' + id + '">' + icon("folder") + "</button></div>"; }).join("") : '<div class="empty">No starred companies yet. Open a company and tap ☆.</div>';
  } else {
    h += '<input class="inp" id="nq" placeholder="Search my notes" style="width:100%;margin-bottom:12px" value="' + esc(noteQ) + '">';
    var list = ST.notes.filter(function (x) { var n = NODE[x.ref]; return !noteQ || (x.text + " " + (n ? n.n : "")).toLowerCase().indexOf(noteQ.toLowerCase()) >= 0; }).sort(function (a, b) { return b.ts - a.ts; });
    h += list.length ? list.map(function (x) { var n = NODE[x.ref]; return '<div class="savedItem" data-on="' + x.ref + '" style="align-items:flex-start">' + icon("note", ' width="22" height="22"') + '<div class="grow"><b>' + esc(n ? n.n : "Note") + '</b><div class="muted small">' + fmtTime(x.ts) + '</div><div style="margin-top:6px">' + esc(x.text).replace(/\n/g, "<br>") + "</div></div></div>"; }).join("") : '<div class="empty">No notes found.</div>';
  }
  var body = $("#savedBox") || $("#savedBody"); body.innerHTML = h.replace("<h1>Saved</h1>", "<h2>Saved</h2>");
  $$("[data-s]", body).forEach(function (b) { b.onclick = function () { savedSeg = b.dataset.s; renderSaved(); }; });
  $$("[data-fd]", body).forEach(function (b) { b.onclick = function () { savedFolder = b.dataset.fd; renderSaved(); }; });
  var fn = $("#fdNew"); if (fn) fn.onclick = function () { openModal("New folder", '<input class="inp" id="fNm" placeholder="Folder name" style="width:100%"><div class="row" style="margin-top:12px"><button class="btn acc" id="fOk">Create</button></div>'); $("#fOk").onclick = function () { var nm = $("#fNm").value.trim(); if (!nm) return; ST.folders.push({ id: "f" + Date.now(), name: nm, items: [] }); save(); closeModal(); renderSaved(); }; };
  var fdl = $("#fdDel"); if (fdl) fdl.onclick = function () { ST.folders = ST.folders.filter(function (f) { return f.id !== savedFolder; }); savedFolder = "all"; save(); renderSaved(); toast("Folder deleted (items stay starred)"); };
  $$("[data-oc]", body).forEach(function (d) { d.onclick = function (e) { if (e.target.closest("[data-fold]")) return; openChain(d.dataset.oc); }; });
  $$("[data-on]", body).forEach(function (d) { d.onclick = function (e) { if (e.target.closest("[data-fold]")) return; openChain(NODE[d.dataset.on].chain, d.dataset.on); }; });
  $$("[data-fold]", body).forEach(function (b) { b.onclick = function () { var p = b.dataset.fold.split(":"); folderPicker(p[0], p[1]); }; });
  var nq = $("#nq"); if (nq) { nq.oninput = function () { noteQ = nq.value; var pos = nq.selectionStart; renderSaved(); var n2 = $("#nq"); n2.focus(); n2.setSelectionRange(pos, pos); }; }
}

/* ================= SETTINGS ================= */
var UPDATE_MSG = "Please update my Supply Chain app (GitHub repo: supply-chain). Refresh market caps, revenues and market shares with sources, add new history events, and keep my design the same. Current data version: " + window.SC_DATA_VERSION + ".";
function renderSettings() {
  var s = ST.set;
  var h = '<h1>Settings</h1><div id="savedBox"></div><h2>General</h2><div class="card">' +
    '<div class="setRow"><div><b>Sound effects</b><div class="muted small">Taps and domino falls</div></div><button class="toggle ' + (s.sound ? "on" : "") + '" id="tSnd"></button></div>' +
    '<div class="setRow"><div><b>Chains look</b><div class="muted small">Changes only the chains section</div></div><div class="seg" id="chLk"><button data-lk="classic" class="' + (!FUT() ? "on" : "") + '">Classic</button><button data-lk="future" class="' + (s.chLook === "future" ? "on" : "") + '">Futuristic 1</button><button data-lk="future2" class="' + (s.chLook === "future2" ? "on" : "") + '">Futuristic 2</button></div></div></div>' +
    '<h2>Backup</h2><div class="card"><div class="setRow"><div><b>Back up now</b><div class="muted small">Saves notes, stars, folders and risk spots as a file. Reminder every Sunday 2:00 PM.<br>Last backup: ' + (ST.lastBackup ? fmtTime(ST.lastBackup) : "never") + '</div></div><button class="btn acc" id="bkNow">' + icon("down") + 'Back up</button></div>' +
    '<div class="setRow"><div><b>Restore from backup</b><div class="muted small">Pick a backup file from Files</div></div><label class="btn">' + icon("up") + 'Restore<input type="file" id="bkFile" accept=".json,application/json" class="hide"></label></div></div>' +
    '<h2>Data updates</h2><div class="card"><div class="setRow"><div><b>Data version</b><div class="muted small">' + esc(window.SC_DATA_VERSION) + " · Monthly reminder to refresh numbers with Claude</div></div><span class=\"pill a\">" + Math.max(0, 30 - Math.floor((Date.now() - ST.lastUpdateAck) / 864e5)) + ' days left</span></div>' +
    '<div class="setRow"><div><b>Message for Claude</b><div class="muted small">' + esc(UPDATE_MSG) + '</div></div><button class="btn" id="cpMsg">' + icon("copy") + "Copy</button></div></div>" +
    '<h2>Privacy</h2><div class="card"><div class="setRow"><div><b>Lock app</b><div class="muted small">The app and your Data cards are locked with your password. This iPad remembers it — tap Lock to forget it here until you type it again.</div></div><button class="btn" id="lkNow">' + icon("x") + 'Lock</button></div></div>' +
    '<h2>Reset</h2><div class="card"><div class="setRow"><div><b>Reset to default</b><div class="muted small">Sound, chains look and view go back to default. Your notes stay.</div></div><button class="btn" id="rsSet">Reset</button></div>' +
    '<div class="setRow"><div><b>Erase my data</b><div class="muted small">Deletes notes, stars, folders and risk spots</div></div><button class="btn red" id="rsAll">Erase</button></div></div>' +
    '<p class="muted small" style="margin:24px 0">Research Platform · EQ · Works offline. World map shapes are simplified. Numbers marked “approx” are estimates — tap any number to see its source. Not investment advice.</p>';
  var b = $("#settingsBody"); b.innerHTML = h;
  renderSaved(); // Saved now lives at the top of Settings
  $("#tSnd").onclick = function () { s.sound = !s.sound; save(); renderSettings(); tapSound(); };
  $$("[data-lk]", b).forEach(function (x) { x.onclick = function () { if (s.chLook === x.dataset.lk || (x.dataset.lk === "classic" && !FUT())) return; s.chLook = x.dataset.lk; save(); applyTheme(); renderSettings(); tapSound(); toast("Chains look: " + ({ classic: "Classic", future: "Futuristic 1", future2: "Futuristic 2" })[x.dataset.lk]); }; });
  $("#bkNow").onclick = backupNow;
  $("#bkFile").onchange = function () { var f = this.files[0]; if (!f) return; var r = new FileReader(); r.onload = function () { try { var d = JSON.parse(r.result); if (!d.stars) throw 0; var keepSet = ST.set; ST = d; ST.set = d.set || keepSet; save(); applyTheme(); renderSettings(); toast("Backup restored"); } catch (e) { toast("Not a valid backup file"); } }; r.readAsText(f); };
  $("#cpMsg").onclick = function () { copyText(UPDATE_MSG); };
  $("#lkNow").onclick = function () { LOCK.lockNow(); };
  $("#rsSet").onclick = function () { ST.set = defaults().set; save(); applyTheme(); renderSettings(); toast("Settings reset"); };
  $("#rsAll").onclick = function () { openModal("Erase all my data?", '<p>This deletes all notes, stars, folders and risk spots. Make a backup first if you want to keep them.</p><div class="row"><button class="btn red" id="rsYes">Yes, erase</button><button class="btn" id="rsNo">Cancel</button></div>'); $("#rsNo").onclick = closeModal; $("#rsYes").onclick = function () { var keep = ST.set; ST = defaults(); ST.set = keep; save(); closeModal(); renderSettings(); toast("Data erased"); }; };
}
function backupNow() {
  ST.lastBackup = Date.now(); save();
  var d = new Date(), name = "supply-chain-backup-" + d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate() + ".json";
  shareOrDownload(new Blob([JSON.stringify(ST, null, 1)], { type: "application/json" }), name, "application/json");
  $("#banner").classList.add("hide");
  if (curTab === "settings") renderSettings();
}

/* ================= Reminders: weekly backup (Sun 2 PM) + monthly update ================= */
function lastSunday2pm() { var d = new Date(); d.setHours(14, 0, 0, 0); var diff = d.getDay(); d.setDate(d.getDate() - diff); if (d.getTime() > Date.now()) d.setDate(d.getDate() - 7); return d.getTime(); }
function checkReminders() {
  var bn = $("#banner"), ls = lastSunday2pm();
  if (ST.lastBackup < ls && ST.installed < ls && Date.now() > (ST.backupSnooze || 0)) {
    bn.innerHTML = '<div class="card row" style="justify-content:space-between;box-shadow:var(--shadow)"><div class="row">' + icon("down", ' width="22" height="22"') + '<div><b>Weekly backup</b><div class="muted small">Sunday 2:00 PM — save your notes & stars to Files</div></div></div><div class="row"><button class="btn acc" id="bnB">Back up now</button><button class="btn" id="bnL">Later</button></div></div>';
    bn.classList.remove("hide"); $("#bnB").onclick = backupNow; $("#bnL").onclick = function () { ST.backupSnooze = Date.now() + 3 * 3600e3; save(); bn.classList.add("hide"); };
  } else if (Date.now() - ST.lastUpdateAck > 30 * 864e5) {
    bn.innerHTML = '<div class="card row" style="justify-content:space-between;box-shadow:var(--shadow)"><div class="row">' + icon("info", ' width="22" height="22"') + '<div><b>Monthly update</b><div class="muted small">Time to refresh market cap & revenue numbers with Claude</div></div></div><div class="row"><button class="btn acc" id="bnC">Copy message</button><button class="btn" id="bnD">Done</button></div></div>';
    bn.classList.remove("hide"); $("#bnC").onclick = function () { copyText(UPDATE_MSG); }; $("#bnD").onclick = function () { ST.lastUpdateAck = Date.now(); save(); bn.classList.add("hide"); };
  } else bn.classList.add("hide");
}
checkReminders(); setInterval(checkReminders, 10 * 60e3);


/* ================= EQC — Equity Capital intelligence dashboard ================= */
var EQ = (function () {
  var E = window.EQC || null;
  var CONFN = { high: "High", medium: "Medium", low: "Low" };
  /* EQC screen (Amey's sketch, 3 Dec 2026): sources at the top → wires meet in the middle → split into
     a GREEN "may go up" box and a RED "may go down" box (names only) → a simple "why" under each.
     The animation plays every time EQC opens; tap anywhere to skip. */
  var anims = [], timer = null, ro = null;
  function names(side) {
    var L = E[side] || [], P = (E.pick && E.pick[side]) || L.map(function (x, i) { return i; }).slice(0, 10);
    return P.map(function (i, k) { var x = L[i]; return '<span class="eqNm" role="button" data-eqi="' + side + ":" + i + '" style="--k:' + k + '"' + wlA(x.n, x.t) + ">" + esc(x.n) + "</span>"; }).join("");
  }
  function sums(side) {
    var S = (E.sum && E.sum[side]) || [];
    return S.map(function (x, k) { return '<div class="eqSi" style="--k:' + k + '"><b>' + esc(x.t) + "</b><p>" + esc(x.p) + "</p><small>" + esc(x.names.join(" · ")) + "</small></div>"; }).join("") ||
      '<p class="muted small">No clear effect found today.</p>';
  }
  /* Next 1 month (Amey, 6 Dec 2026): names whose numbers today look most like shares that tend to beat the Nifty 50
     over the next month (engine: price trend, results, EQC news). Labelled "Testing" — the scorecard checks every list after 1 month. */
  function trackLine() {
    var T = E.track; if (!T) return "";
    var L = T.lists || {}, m = L.m1 || { n: 0 }, u = L.up || { n: 0 }, d = L.down || { n: 0 };
    if (!m.n && !u.n && !d.n) return "Scorecard: first results on " + esc(dd(T.due)) + " · " + (T.tracking || 0) + " names being tracked";
    function one(k, x, lab) { return x.n ? lab + " " + Math.round(x.hit / x.n * 100) + "% right (" + x.hit + " of " + x.n + ")" : ""; }
    return "Scorecard: " + [one("m1", m, "1 month"), one("up", u, "May go up"), one("down", d, "May go down")].filter(Boolean).join(" · ");
  }
  function m1Box() {
    var M = E.m1 || []; if (!M.length) return "";
    return '<section class="eqM1" id="eqM1"><div class="eqM1h"><h3>Next 1 month</h3><span class="eqTest">Testing</span><span style="flex:1"></span><button class="eqTrk" id="eqTrk">' + trackLine() + ' ›</button></div>' +
      '<p class="eqM1s">May beat the Nifty 50 in the next month</p><div class="eqNms">' +
      M.map(function (x, k) { return '<span class="eqNm" role="button" data-m1="' + k + '" style="--k:' + k + '"' + wlA(x.n, x.t) + ">" + esc(x.n) + "</span>"; }).join("") + "</div></section>";
  }
  function m1Panel(x) {
    function rs(L, cls) { return L.map(function (r) { return '<div class="eqWhy ' + cls + '"><b>' + (cls === "pro" ? "▲ " : "▼ ") + esc(r.t) + '</b><div class="eqDet">' + srcList(r.s || []) + "</div></div>"; }).join(""); }
    var bd = '<div class="eqWhyHd up"><b>Why it may beat the Nifty 50</b><span>' + x.pro.length + " for · " + x.con.length + " against</span></div>" +
      '<p class="muted small" style="margin-top:8px">From today\'s numbers (' + esc(dd(E.date)) + '). This list is being TESTED — see the scorecard. A possibility, not a fact — not advice.</p>' +
      '<h4 class="eqM1t">For</h4>' + (rs(x.pro, "pro") || '<p class="muted small">None</p>') +
      '<h4 class="eqM1t">Against</h4>' + (rs(x.con, "con") || '<p class="muted small">Nothing against in today\'s numbers</p>') +
      '<div class="row" style="margin-top:14px"><a class="btn acc" href="https://www.screener.in/company/' + encodeURIComponent(x.t) + '/" target="_blank" rel="noopener">Open on Screener ↗</a></div>';
    openSide('<div class="t"><h2>' + esc(x.n) + '</h2><div class="muted small">NSE: ' + esc(x.t) + '</div></div><button class="iconbtn" id="eqSx">' + icon("x") + "</button>", bd);
    $("#eqSx").onclick = closeSide;
  }
  function trackPanel() {
    var T = E.track || { lists: {}, rows: [] }, L = T.lists || {};
    var LB = { m1: "Next 1 month", up: "May go up", down: "May go down" };
    var tiles = ["m1", "up", "down"].map(function (k) { var x = L[k] || { n: 0, hit: 0, ex: 0 };
      return '<div class="eqTk"><small>' + LB[k] + "</small><b>" + (x.n ? Math.round(x.hit / x.n * 100) + "%" : "–") + "</b><span>" + (x.n ? x.hit + " of " + x.n + " right · avg " + (x.ex >= 0 ? "+" : "") + (x.ex * 100).toFixed(1) + "% vs Nifty" : "No results yet") + "</span></div>"; }).join("");
    var rows = (T.rows || []).map(function (r) { var ex = r.r - r.nx, ok = r.k === "down" ? ex < 0 : ex > 0;
      return '<div class="eqTr"><span class="' + (ok ? "g" : "r") + '">' + (ok ? "✓" : "✗") + "</span><b>" + esc(r.n) + "</b><small>" + LB[r.k] + " · " + esc(dd(r.d)) + " → " + esc(dd(r.d1)) + "</small><em>" + (r.r >= 0 ? "+" : "") + (r.r * 100).toFixed(1) + "% · Nifty " + (r.nx >= 0 ? "+" : "") + (r.nx * 100).toFixed(1) + "%</em></div>"; }).join("");
    var bd = '<p class="muted small" style="margin-top:10px">Every name EQC shows is saved with that day\'s price and checked against the Nifty 50 one month later (first price after 28 days). Right = beat the Nifty (May go up, Next 1 month) or did worse than it (May go down). Results are never changed.</p>' +
      '<div class="eqTks">' + tiles + "</div>" +
      (rows ? '<h4 class="eqM1t">Checked names</h4>' + rows : '<p class="muted" style="margin-top:14px">First results on ' + esc(dd(T.due)) + ". " + (T.tracking || 0) + " names are being tracked since " + esc(dd(T.since)) + ".</p>");
    openSide('<div class="t"><h2>Scorecard</h2><div class="muted small">How often EQC was right</div></div><button class="iconbtn" id="eqSx">' + icon("x") + "</button>", bd);
    $("#eqSx").onclick = closeSide;
  }
  function render() {
    var b = $("#eqcBody"); stop();
    if (!E) { b.innerHTML = '<div class="scroll"><h1>EQC</h1><p class="muted">No research yet. The first update arrives at 8:01 PM.</p></div>'; return; }
    var up = E.updated ? fmtTime(Date.parse(E.updated)) : E.date, F = E.feeds || [];
    b.innerHTML = '<div class="eqScroll" id="eqScroll"><div class="eqS" id="eqS">' +
      '<svg class="eqWires" id="eqW" aria-hidden="true"></svg>' +
      '<div class="eqBar"><button class="btn eqBk" id="eqBk">' + icon("back") + (window.EQ_FROM === "home" ? "Home" : "Data") + '</button><div class="eqTitle"><b>EQC</b><span>Equity Capital</span></div><small class="eqUpd">Updated ' + esc(up) + "</small></div>" +
      '<div class="eqFeeds" id="eqFeeds">' + F.map(function (f, i) { return '<div class="eqF" data-f="' + f.k + '" style="--i:' + i + '"><b>' + esc(f.n) + "</b><small>" + esc(f.c) + "</small></div>"; }).join("") + "</div>" +
      '<div class="eqMid"><div class="eqHub" id="eqHub" aria-label="EQC"><canvas class="eqOrb" width="300" height="300"></canvas></div></div>' +
      '<div class="eqDuo"><section class="eqBox up" id="eqBu"><h3><i></i>May go up</h3><div class="eqNms">' + names("up") + "</div></section>" +
      '<section class="eqBox down" id="eqBd"><h3><i></i>May go down</h3><div class="eqNms">' + names("down") + "</div></section></div>" +
      '<div class="eqDuo eqWhyR"><div class="eqSum up"><h4>Why they may go up</h4>' + sums("up") + '</div><div class="eqSum down"><h4>Why they may go down</h4>' + sums("down") + "</div></div>" +
      m1Box() +
      '<p class="eqNote">Possibilities from public news and data — not advice. <button class="srcLink" id="eqSrcs">Sources</button></p>' +
      '<div class="eqSkip" id="eqSkip">Tap to skip</div></div></div>';
    $("#eqBk").onclick = function (ev) { ev.stopPropagation(); tapSound(); showTab(window.EQ_FROM === "home" ? "home" : "data"); };
    $("#eqSrcs").onclick = function (ev) { ev.stopPropagation(); openModal("Today's news and sources", E.news.map(function (n) { return '<h4 style="margin:14px 0 2px">' + esc(n.title) + '</h4><p class="muted small" style="margin:0 0 4px">' + esc(n.fact) + "</p>" + srcList(n.sources); }).join("")); };
    requestAnimationFrame(function () { play(); });
  }
  function stop() { anims.forEach(function (a) { try { a.cancel(); } catch (e) {} }); anims = []; clearTimeout(timer); if (ro) { ro.disconnect(); ro = null; } }
  // wire geometry, measured from the real boxes (works for any screen size)
  function geo() {
    var S = $("#eqS"); if (!S) return null; var r0 = { width: S.clientWidth };
    // offsetTop/Left ignore the CSS transforms of the entrance animation, so wires land where the boxes end up
    function pt(el, where) { var x = 0, y = 0, e = el; while (e && e !== S) { x += e.offsetLeft; y += e.offsetTop; e = e.offsetParent; }
      return { x: x + el.offsetWidth / 2, y: where === "top" ? y : y + el.offsetHeight }; }
    var hub = $("#eqHub");
    return { w: r0.width, h: S.scrollHeight, hub: pt(hub, "top"), hubB: pt(hub, "bottom"),
      feeds: $$(".eqF", S).map(function (f) { return pt(f, "bottom"); }), up: pt($("#eqBu"), "top"), down: pt($("#eqBd"), "top") };
  }
  function curve(a, b) { var d = (b.y - a.y) * 0.62; return "M" + a.x.toFixed(1) + " " + a.y.toFixed(1) + "C" + a.x.toFixed(1) + " " + (a.y + d).toFixed(1) + " " + b.x.toFixed(1) + " " + (b.y - d).toFixed(1) + " " + b.x.toFixed(1) + " " + b.y.toFixed(1); }
  /* the EQC hub = a small living orb (Amey, 6 Dec 2026: "like the picture I sent, and it should be alive"): glass ball with
     pink/violet colours swirling inside, bright wobbling light rings and a blue glow. Drawn with code (no image file). */
  function orb() {
    var cv = $("#eqHub canvas"); if (!cv || cv._on) return; cv._on = 1;
    var x = cv.getContext("2d"), S = 300, C = S / 2, R = 48, reduce = matchMedia("(prefers-reduced-motion: reduce)").matches, t0 = performance.now();
    function ring(t, i, n) { // one thin, softly wobbling ring around the ball
      var ph = i * 0.9, a1 = 4.6 + 3.2 * Math.sin(t * 0.7 + i), a2 = 3 + 2.4 * Math.cos(t * 0.5 + ph);
      x.beginPath();
      for (var k = 0; k <= 72; k++) { var th = k / 72 * Math.PI * 2;
        var r = R + 6 + i * 1.35 + a1 * Math.sin(2 * th + t * 0.9 + ph) + a2 * Math.sin(3 * th - t * 0.6 + ph * 1.7) + 2.5 * Math.sin(th + t * 0.35 + ph);
        var px = C + Math.cos(th) * r, py = C + Math.sin(th) * r * (0.96 + 0.04 * Math.sin(t + i)); if (k) x.lineTo(px, py); else x.moveTo(px, py); }
      x.closePath(); x.strokeStyle = "rgba(" + (120 + i * 6) + "," + (110 + i * 4) + ",255," + (0.5 - i / n * 0.34).toFixed(3) + ")"; x.lineWidth = 1.3; x.stroke();
    }
    function blob(px, py, r, c0, c1) { var g = x.createRadialGradient(px, py, 0, px, py, r); g.addColorStop(0, c0); g.addColorStop(1, c1); x.fillStyle = g; x.fillRect(C - R, C - R, R * 2, R * 2); }
    function frame(now) {
      if (!cv.isConnected) { cv._on = 0; return; }
      var t = (now - t0) / 1000; x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, S, S); x.globalCompositeOperation = "source-over";
      var pulse = 1 + 0.04 * Math.sin(t * 1.6);
      var gl = x.createRadialGradient(C, C, R * 0.6, C, C, C); // deep blue glow
      gl.addColorStop(0, "rgba(70,50,255," + (0.55 * pulse).toFixed(3) + ")"); gl.addColorStop(0.45, "rgba(40,30,200,.22)"); gl.addColorStop(1, "rgba(20,10,120,0)");
      x.fillStyle = gl; x.fillRect(0, 0, S, S);
      x.globalCompositeOperation = "lighter"; for (var i = 0; i < 14; i++) ring(t, i, 14);
      x.globalCompositeOperation = "source-over";
      x.save(); x.beginPath(); x.arc(C, C, R, 0, Math.PI * 2); x.clip(); // the glass ball
      var b = x.createLinearGradient(C - R, C - R, C + R, C + R); b.addColorStop(0, "#8f7bff"); b.addColorStop(0.5, "#c86bf2"); b.addColorStop(1, "#ff8fd8");
      x.fillStyle = b; x.fillRect(C - R, C - R, R * 2, R * 2);
      x.globalCompositeOperation = "screen";
      blob(C + Math.cos(t * 0.8) * R * 0.45, C + Math.sin(t * 0.6) * R * 0.4, R * 0.85, "rgba(255,150,230,.95)", "rgba(255,150,230,0)");
      blob(C + Math.cos(t * 0.55 + 2) * R * 0.5, C + Math.sin(t * 0.75 + 1) * R * 0.5, R * 0.7, "rgba(190,210,255,.8)", "rgba(190,210,255,0)");
      x.globalCompositeOperation = "multiply";
      blob(C + Math.cos(t * 0.45 + 4) * R * 0.55, C + Math.sin(t * 0.5 + 3) * R * 0.55, R * 0.8, "rgba(70,40,220,.85)", "rgba(70,40,220,0)");
      x.globalCompositeOperation = "source-over";
      var hl = x.createRadialGradient(C - R * 0.35, C - R * 0.45, 0, C - R * 0.35, C - R * 0.45, R * 0.7); hl.addColorStop(0, "rgba(255,255,255,.45)"); hl.addColorStop(1, "rgba(255,255,255,0)");
      x.fillStyle = hl; x.fillRect(C - R, C - R, R * 2, R * 2);
      var ed = x.createRadialGradient(C, C, R * 0.7, C, C, R); ed.addColorStop(0, "rgba(40,20,160,0)"); ed.addColorStop(1, "rgba(40,20,160,.45)");
      x.fillStyle = ed; x.fillRect(C - R, C - R, R * 2, R * 2);
      x.restore();
      x.beginPath(); x.arc(C, C, R + 1.5, 0, Math.PI * 2); x.strokeStyle = "rgba(255,255,255,.95)"; x.lineWidth = 3; // bright rim
      x.shadowColor = "rgba(150,140,255,1)"; x.shadowBlur = 18; x.stroke(); x.shadowBlur = 0;
      if (!reduce) requestAnimationFrame(frame); else cv._on = 0;
    }
    requestAnimationFrame(frame);
  }
  function draw(animate) {
    var g = geo(), svg = $("#eqW"); if (!g || !svg) return;
    orb();
    anims.forEach(function (a) { try { a.cancel(); } catch (e) {} }); anims = [];
    svg.setAttribute("viewBox", "0 0 " + g.w + " " + g.h); svg.style.height = g.h + "px";
    var W = g.feeds.map(function (p) { return { d: curve(p, g.hub), c: "in" }; })
      .concat([{ d: curve(g.hubB, g.up), c: "up" }, { d: curve(g.hubB, g.down), c: "down" }]);
    svg.innerHTML = W.map(function (w) { return '<path class="eqWb ' + w.c + '" d="' + w.d + '"/>'; }).join("") +
      W.map(function (w) { return '<path class="eqWf ' + w.c + '" d="' + w.d + '"/>'; }).join("");
    var base = $$(".eqWb", svg), flow = $$(".eqWf", svg), n = g.feeds.length, reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    base.forEach(function (p, i) { var L = p.getTotalLength(); p.style.strokeDasharray = L; p.style.strokeDashoffset = 0;
      if (animate && !reduce) { var out = i >= n;
        anims.push(p.animate([{ strokeDashoffset: L }, { strokeDashoffset: 0 }], { duration: out ? 620 : 760, delay: out ? 1500 : 420 + i * 55, easing: "cubic-bezier(.45,0,.2,1)", fill: "backwards" })); } });
    if (reduce) return;
    flow.forEach(function (p, i) { var L = p.getTotalLength(), out = i >= n; p.style.strokeDasharray = "26 " + Math.ceil(L + 40);
      anims.push(p.animate([{ strokeDashoffset: 26 }, { strokeDashoffset: -L }], { duration: Math.max(1600, L * 9), delay: (animate ? (out ? 2300 : 1300) : 0) + (i * 377) % 1900, iterations: Infinity, easing: "cubic-bezier(.4,0,.6,1)", fill: "backwards" })); });
  }
  function play() {
    var S = $("#eqS"); if (!S) return;
    $$(".eqNm[data-m1]", S).forEach(function (n) { n.onclick = function () { var x = (E.m1 || [])[+n.dataset.m1]; if (x) { tapSound(); m1Panel(x); } }; });
    if ($("#eqTrk")) $("#eqTrk").onclick = function (ev) { ev.stopPropagation(); tapSound(); trackPanel(); };
    $$(".eqNm[data-eqi]", S).forEach(function (n) { n.onclick = function () { var q = n.dataset.eqi.split(":"); if (E[q[0]] && E[q[0]][+q[1]]) { tapSound(); stock(E[q[0]][+q[1]], q[0]); } }; });
    draw(true); S.getBoundingClientRect(); // start state is painted first, so every part fades in
    requestAnimationFrame(function () { S.classList.add("go"); });
    function finish() { clearTimeout(timer); S.classList.add("done"); S.removeEventListener("pointerdown", skip); }
    function skip() { S.classList.add("skip"); anims.forEach(function (a) { if (a.effect && a.effect.getTiming().iterations !== Infinity) try { a.finish(); } catch (e) {} }); finish(); }
    S.addEventListener("pointerdown", skip);
    timer = setTimeout(finish, 3400);
    if (window.ResizeObserver) { var last = S.clientWidth; ro = new ResizeObserver(function () { if (Math.abs(S.clientWidth - last) < 2) return; last = S.clientWidth; S.classList.add("skip", "done"); draw(false); }); ro.observe(S); }
  }
  function dd(d) { var m = /^(\d{4})-(\d\d)-(\d\d)/.exec(d || ""); return m ? +m[3] + " " + "Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec".split(" ")[+m[2] - 1] + " " + m[1] : d || ""; }
  function srcList(S) { return S.map(function (s) { return '<div class="eqSrc"><b>' + esc(s.name) + '</b><span class="muted small">' + esc(dd(s.date)) + '</span><a class="srcLink" href="' + esc(s.url) + '" target="_blank" rel="noopener">Open ↗</a></div>'; }).join(""); }
  function stock(x, side) {
    var roleN = { source: "Directly affected", customer: "Domino: buyer", supplier: "Domino: supplier", rival: "Domino: rival" };
    var nS = 0; x.why.forEach(function (r) { nS += r.sources.length; });
    var bd = '<div class="eqWhyHd ' + (side === "up" ? "up" : "down") + '"><b>' + (side === "up" ? "▲ Why it may go up" : "▼ Why it may go down") + "</b><span>" + x.why.length + (x.why.length === 1 ? " reason" : " reasons") + " · " + nS + (nS === 1 ? " source" : " sources") + "</span></div>" +
      '<p class="muted small" style="margin-top:8px">From today\'s EQC update (' + esc(dd(E.date)) + "). A possibility, not a fact — not advice.</p>" +
      x.why.map(function (r) {
        return '<div class="eqWhy"><div class="row" style="justify-content:space-between"><b>' + esc(r.title) + '</b><span class="pill ' + (r.dir === "up" ? "g" : "r") + '">' + (r.dir === "up" ? "▲ may rise" : "▼ may fall") + "</span></div>" +
          '<div class="eqPath">' + r.path.map(function (p) { return "<span>" + esc(p) + "</span>"; }).join("<i>→</i>") + "</div>" +
          (r.date ? '<p class="muted small">News of ' + esc(dd(r.date)) + "</p>" : "") + "<p>" + esc(r.why) + "</p>" + (r.cause ? '<p class="muted small">Start of the domino: ' + esc(r.cause) + "</p>" : "") +
          '<div class="row small"><span class="eqC ' + r.conf + '">' + CONFN[r.conf] + " confidence</span><span class=\"muted\">· " + roleN[r.role] + " · " + esc(r.chainName) + ' chain</span></div>' +
          '<div class="eqDet"><h5>Sources (' + r.sources.length + ")</h5>" + srcList(r.sources) + "</div>" +
          '<button class="btn" data-eqch="' + r.chain + ":" + r.node + '" style="margin-top:8px">' + icon("link") + "See it in the chain</button></div>";
      }).join("") +
      '<div class="row" style="margin-top:14px"><a class="btn acc" href="https://www.screener.in/company/' + encodeURIComponent(x.t) + '/" target="_blank" rel="noopener">Open on Screener ↗</a><button class="btn" id="eqJ2"><i style="font-style:normal;font-weight:800;font-size:11px">EQ</i> ' + (x.j == null ? "–" : x.j) + " breakdown</button></div>";
    openSide('<div class="t"><h2>' + esc(x.n) + '</h2><div class="muted small">NSE: ' + esc(x.t) + '</div></div><button class="iconbtn" id="eqSx">' + icon("x") + "</button>", bd);
    $("#eqSx").onclick = closeSide;
    $$("[data-eqch]", side === undefined ? document : document).forEach(function (b) { b.onclick = function () { var p = b.dataset.eqch.split(":"); closeSide(); openChain(p[0], p[1]); }; });
    $("#eqJ2").onclick = function (ev) { jsr(x, ev.currentTarget); };
  }
  /* EQ Score breakdown — grows out of the tapped score with a smooth animation */
  function jsr(x, from) {
    var old = $("#jsrPop"); if (old) old.remove();
    var veil = $("#jsrVeil") || (function () { var v = document.createElement("div"); v.id = "jsrVeil"; document.body.appendChild(v); return v; })();
    var pop = document.createElement("div"); pop.id = "jsrPop";
    var R = 54, C = 2 * Math.PI * R, s = x.j == null ? 0 : x.j;
    var col = s >= 65 ? "var(--win)" : s <= 40 ? "var(--lose)" : "var(--accent)";
    pop.innerHTML = '<div class="jHd"><div><b>' + esc(x.n) + '</b><small class="muted">EQ Score · ' + x.k + " of 5 parts have data</small></div><button class=\"iconbtn\" id=\"jX\">" + icon("x") + "</button></div>" +
      '<div class="jBody"><div class="jRing"><svg viewBox="0 0 128 128"><circle cx="64" cy="64" r="' + R + '" class="bg"/><circle cx="64" cy="64" r="' + R + '" class="fg" style="stroke:' + col + ";stroke-dasharray:" + C + ";stroke-dashoffset:" + C + '"/></svg><div class="jNum"><b>0</b><small>of 100</small></div></div>' +
      '<div class="jParts">' + E.parts.map(function (p, i) { var v = x.p[i];
        return '<div class="jPart" style="--d:' + (0.18 + i * 0.08) + 's"><div class="row" style="justify-content:space-between"><span>' + esc(p.name) + "</span><b>" + (v == null ? '<span class="muted">No data yet</span>' : v) + '</b></div><div class="jBar' + (v == null ? " none" : "") + '"><span style="--w:' + (v == null ? 100 : v) + '%;background:' + (v == null ? "" : v >= 65 ? "var(--win)" : v <= 40 ? "var(--lose)" : "var(--accent)") + '"></span></div><small class="muted">' + esc(p.src || "Needs a file in your Drive") + "</small></div>"; }).join("") + "</div></div>" +
      '<p class="jNote muted small">Each part is 0–100 (50 = neutral). EQ Score = the average of the parts that have data. ' + (x.rw.length ? "Risk notes: " + esc(x.rw.join(", ")) + "." : "") + "</p>";
    document.body.appendChild(pop);
    var b = from.getBoundingClientRect(), f = pop.getBoundingClientRect();
    var dx = b.left + b.width / 2 - (f.left + f.width / 2), dy = b.top + b.height / 2 - (f.top + f.height / 2);
    pop.style.transform = "translate(calc(-50% + " + dx + "px), calc(-50% + " + dy + "px)) scale(.12)"; pop.style.opacity = "0";
    pop.getBoundingClientRect();
    requestAnimationFrame(function () {
      pop.classList.add("on"); veil.classList.add("on"); pop.style.transform = ""; pop.style.opacity = "";
      var fg = $(".fg", pop); setTimeout(function () { fg.style.strokeDashoffset = C * (1 - s / 100); }, 120);
      var t0 = performance.now(), nb = $(".jNum b", pop);
      (function tick(t) { var k = Math.min(1, (t - t0 - 120) / 900); if (k < 0) k = 0; var e = 1 - Math.pow(1 - k, 3); nb.textContent = x.j == null ? "–" : Math.round(s * e); if (k < 1) requestAnimationFrame(tick); })(t0);
    });
    function close() { pop.classList.remove("on"); pop.classList.add("off"); veil.classList.remove("on"); setTimeout(function () { pop.remove(); }, 320); }
    $("#jX", pop).onclick = close; veil.onclick = close;
  }
  return { render: render, stop: stop, stock: function (side, i) { if (E && E[side] && E[side][i]) stock(E[side][i], side); } };
})();


/* ================= LEARN — self-education (Sectors) ================= */
/* ---------------- Picture banner at the top of Learn and Data (Amey, 6 Dec 2026) ----------------
   Default = a soft moving colour mix (CSS only, no image file). The small picture button lets Amey put his own photo
   from the iPad: it is shrunk to max 1800 px, saved on THIS iPad only (localStorage "sc_hero_<key>"), and can go back to default. */
var HERO_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="9" cy="10" r="2"/><path d="M21 16l-5-5-9 9"/></svg>';
function heroImg(key) { try { return localStorage.getItem("sc_hero_" + key) || ""; } catch (e) { return ""; } }
function pgHero(key, kick, title, word, extra) {
  var im = heroImg(key);
  return '<section class="pgHero" data-hero="' + key + '">' +
    (im ? '<img class="pgImg" alt="" src="' + im + '">' : '<div class="pgImg pgMesh pgMesh-' + key + '"><i></i><i></i><i></i><i></i><i></i></div>') +
    '<div class="pgShade"></div><div class="pgHeroT"><span class="lnKick">' + kick + '</span><h1 class="lnBig">' + title + " <em>" + word + "</em></h1></div>" + (extra || "") +
    '<button class="pgEd" aria-label="Change picture">' + HERO_SVG + "</button></section>";
}
function pgHeroWire(root, again) {
  $$(".pgHero", root).forEach(function (h) {
    var key = h.dataset.hero, b = $(".pgEd", h);
    function pick() {
      var f = document.createElement("input"); f.type = "file"; f.accept = "image/*";
      f.onchange = function () {
        var file = f.files[0]; if (!file) return; var url = URL.createObjectURL(file), img = new Image();
        img.onload = function () {
          var k = Math.min(1, 1800 / img.naturalWidth, 1200 / img.naturalHeight), c = document.createElement("canvas");
          c.width = Math.round(img.naturalWidth * k); c.height = Math.round(img.naturalHeight * k); c.getContext("2d").drawImage(img, 0, 0, c.width, c.height); URL.revokeObjectURL(url);
          var data = c.toDataURL("image/jpeg", 0.84);
          try { localStorage.setItem("sc_hero_" + key, data); toast("Picture changed"); again(); } catch (e) { toast("Picture too big to save — try a smaller one"); }
        };
        img.onerror = function () { toast("Could not open this picture"); }; img.src = url;
      };
      f.click();
    }
    b.onclick = function (ev) {
      ev.stopPropagation(); tapSound();
      if (!heroImg(key)) { pick(); return; }
      openModal("Top picture", '<div class="row"><button class="btn acc" id="hrNew">' + HERO_SVG + 'Choose a new picture</button><button class="btn" id="hrDef">Back to default</button></div>');
      $("#hrNew").onclick = function () { closeModal(); pick(); };
      $("#hrDef").onclick = function () { try { localStorage.removeItem("sc_hero_" + key); } catch (e) {} closeModal(); toast("Default picture"); again(); };
    };
  });
}

var LN = (function () {
  var L = window.SC_LEARN || { sectors: [], pages: {} }, cur = null;
  ST.learn = ST.learn || {};
  function prog(id) { var p = L.pages[id], s = ST.learn[id] || {}; if (!p) return 0; return Math.round(100 * ((s.done || []).length) / p.sections.length); }
  function md(s, P) { var keys = Object.keys(P.sources || {});
    return esc(s).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>").replace(/\{([a-z0-9_]+)\}/gi, function (m, k) { var i = keys.indexOf(k); return i < 0 ? "" : '<button class="cite" data-cite="' + k + '">' + (i + 1) + "</button>"; }); }
  function home() {
    var ready = L.sectors.filter(function (s) { return s.ready; }).length;
    // Learn home v2 (Amey, 6 Dec 2026: "make it look professional"): hero scene + one coloured word + glass fact card, 3 big featured cards, then the rest
    var F = DYK.map(function (n) { return { t: FACTS[n - 1] }; }).concat(window.SC_DYK_MORE || []), fd = F[Math.floor((Date.now() - new Date(new Date().getFullYear(), 0, 0)) / 864e5) % F.length];
    var FEAT = [["lnSec", "list", "Sectors", ""], ["", "note", "Books", "books"], ["", "star", "Company case studies", "stories"]];
    var rest = [["lnDyk", "info", "Did you know?", ""], ["lnScr", "search", "Screener", ""]].concat(X.filter(function (x) { return x[0] !== "books" && x[0] !== "stories"; }).map(function (x) { return ["", x[1], x[2], x[0]]; }));
    function tile(x, cls) { return '<button class="' + cls + '"' + (x[0] ? ' id="' + x[0] + '"' : "") + (x[3] ? ' data-lx="' + x[3] + '"' : "") + '><span class="lnTI">' + icon(x[1]) + "</span><b>" + x[2] + "</b>" + (cls === "lnFeat" ? '<i class="lnFArt"></i>' : "") + "</button>"; }
    $("#learnBody").innerHTML = '<div class="scroll lnScroll lnV2">' + pgHero("learn", "Learn", "Think like an", "investor.",
      '<button class="lnGlass" id="lnFact"><span>' + icon("info") + "Fact of the day</span><p>" + esc(fd.t) + "</p></button>" +
      '<div class="lnGlass lnCount"><b>' + (rest.length + FEAT.length) + "</b><span>courses &amp; tools</span></div>") +
      '<div class="lnFeats">' + FEAT.map(function (x) { return tile(x, "lnFeat"); }).join("") + "</div>" +
      '<h2 class="lnAllH">Everything else</h2><div class="lnRest">' + rest.map(function (x) { return tile(x, "lnTopic lnSmall"); }).join("") + "</div></div>";
    $("#lnFact").onclick = function () { tapSound(); dyk(); };
    pgHeroWire($("#learnBody"), home);
    $("#lnSec").onclick = function () { tapSound(); sectors(); };
    $("#lnScr").onclick = function () { tapSound(); SCR.render(); };
    $("#lnDyk").onclick = function () { tapSound(); dyk(); };
    $$("[data-lx]", $("#learnBody")).forEach(function (b) { b.onclick = function () { tapSound(); go(b.dataset.lx); }; });
  }
  var X = [["balancesheet", "box", "Balance sheet school", "Become a professional balance-sheet reader: 14 lessons, 7 real balance sheets to explore and unlimited drills.", false, "Real data"],
    ["comparison", "compare", "Company Comparison Lab", "Study two companies with their names hidden. Make your call and check it against the next year.", false, "Blind cases"],
    ["economy", "eqc", "Economy dashboard", "GDP, inflation, repo rate, FII/DII, rupee, crude, bond yield — latest values and which sectors each one moves.", false, "Live values"],
    ["annual", "note", "Annual report reader", "A practice annual report — tap any line to learn MD&A, the auditor's report, notes, related parties and contingent liabilities.", true, "Practice data"],
    ["concall", "sound", "Concall reader", "A practice earnings-call transcript with guidance, tone and red-flag words highlighted.", true, "Practice data"],
    ["valuation", "compare", "Valuation lab", "Move sliders, watch fair value change: DCF, P/E based, P/B for banks and Reverse DCF.", true, "Practice data"],
    ["fraud", "warn", "Fraud & red-flag school", "Satyam, Yes Bank, IL&FS, DHFL, Manpasand, Gensol — the warning signs that were public before the crash.", false, "Real cases"],
    ["stories", "star", "Company case studies", "", false, ""],
    ["realq", "check", "Real company practice", "", false, ""],
    ["letters", "note", "Shareholder letters", "", false, ""],
    ["books", "note", "Books", "", false, ""],
    ["terms", "list", "Terms", "", false, ""],
    ["checklist", "list", "My research checklist", "A step-by-step checklist for any company. Saved on this iPad; copy to Apple Notes.", false, "Your notebook"]];
  function go(id) { if (id === "comparison") ComparisonLab.home(); else if (id === "balancesheet") BSS.render(); else if (id === "economy") LX.econ(); else if (id === "annual") LX.annual(); else if (id === "concall") LX.concall(); else if (id === "valuation") LX.val(); else if (id === "cases") LX.quiz(); else if (id === "realq") RQ.render(); else if (id === "stories") CS.render(); else if (id === "letters") LT.render(); else if (id === "books") BK.render(); else if (id === "ii") BK.ii(); else if (id === "wizards") MW.render(); else if (id === "terms") TM.render(); else if (id === "checklist") LX.checklist(); else if (id === "fraud" && L.pages.fraud) page("fraud"); }
  function sectors() {
    cur = null; var groups = {}; L.sectors.forEach(function (s) { (groups[s.group] = groups[s.group] || []).push(s); });
    $("#learnBody").innerHTML = '<div class="scroll lnScroll"><button class="btn" id="lnBack">' + icon("back") + 'Learn</button><h1>Sectors</h1>' +
      Object.keys(groups).map(function (g) { return '<h3 class="lnG">' + esc(g) + '</h3><div class="lnGrid">' + groups[g].map(function (s) { var p = prog(s.id);
        return '<button class="lnSector' + (s.ready ? "" : " soon") + '" data-sec="' + s.id + '"><span class="lnIc">' + icon(s.icon) + "</span><span class=\"lnSt\"><b>" + esc(s.name) + "</b>" + (s.ready ? "" : "<small>Coming soon</small>") + "</span></button>"; }).join("") + "</div>"; }).join("") + "</div>";
    $("#lnBack").onclick = home;
    $$("[data-sec]", $("#learnBody")).forEach(function (b) { b.onclick = function () { var s = b.dataset.sec; if (!L.pages[s]) { toast("Coming soon"); return; } tapSound(); page(s); }; });
  }
  /* Did you know? — 150 facts: 25 checked facts the World map used to show + 125 more with sources (SC_DYK_MORE) */
  var DYK = [1, 2, 3, 4, 5, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 30];
  function dyk() {
    cur = null; var F = DYK.map(function (n) { return { t: FACTS[n - 1] }; }).concat(window.SC_DYK_MORE || []);
    var day = Math.floor((Date.now() - new Date(new Date().getFullYear(), 0, 0)) / 864e5) % F.length;
    $("#learnBody").innerHTML = '<div class="scroll lnScroll"><button class="btn" id="lnBack">' + icon("back") + 'Learn</button><h1>Did you know?</h1>' +
      '<div class="dykHero"><span>Fact of the day</span><p>' + esc(F[day].t) + "</p>" + (F[day].s ? "<small>Source: " + esc(F[day].s) + "</small>" : "") + '</div><div class="dykList">' +
      F.map(function (f, i) { return '<div class="dykI"><b>' + (i + 1) + "</b><p>" + esc(f.t) + (f.s ? "<small>" + esc(f.s) + "</small>" : "") + "</p></div>"; }).join("") + "</div></div>";
    $("#lnBack").onclick = home;
  }
  function block(b, P) {
    if (b.t === "p") return "<p>" + md(b.x, P) + "</p>";
    if (b.t === "note") return '<div class="lnNote">' + md(b.x, P) + "</div>";
    if (b.t === "list") return '<ul class="lnList">' + b.items.map(function (x) { return "<li>" + md(x, P) + "</li>"; }).join("") + "</ul>";
    if (b.t === "kpis") return '<div class="lnKpis">' + b.items.map(function (x) { return '<div class="lnKpi"><b>' + esc(x.v) + "</b><span>" + esc(x.l) + "</span>" + md("{" + x.s + "}", P) + "</div>"; }).join("") + "</div>";
    if (b.t === "players") return '<div class="lnPlayers">' + b.groups.map(function (g) { return '<div class="lnPG"><h4>' + esc(g.g) + "</h4>" + g.items.map(function (x) { return '<div class="lnP"><b>' + esc(x.n) + "</b><p>" + md(x.d, P) + "</p></div>"; }).join("") + "</div>"; }).join("") + "</div>";
    if (b.t === "flow") return '<div class="lnFlow">' + b.steps.map(function (x, i) { return '<div class="lnStep"><span class="lnSN">' + (i + 1) + "</span><b>" + esc(x.h) + "</b><p>" + md(x.d, P) + "</p></div>"; }).join('<span class="lnArrow">→</span>') + "</div>";
    if (b.t === "rules") return '<div class="lnRules">' + b.items.map(function (x) { return '<div class="lnRule"><b>' + esc(x.n) + '</b><div class="lnRw"><span class="pill">Usual rule</span><p>' + md(x.w, P) + '</p></div><div class="lnRb"><span class="pill a">In this sector</span><p>' + md(x.b, P) + "</p></div></div>"; }).join("") + "</div>";
    if (b.t === "metrics") return '<div class="lnTblW"><table class="lnTbl"><thead><tr><th>Number</th><th>How to calculate</th><th>Good sign (rule of thumb)</th><th>Why it matters</th></tr></thead><tbody>' + b.items.map(function (x) { return "<tr><td><b>" + esc(x.n) + "</b></td><td>" + esc(x.f) + "</td><td>" + esc(x.g) + "</td><td>" + md(x.w, P) + "</td></tr>"; }).join("") + "</tbody></table></div>";
    if (b.t === "timeline") return '<div class="lnTime">' + b.items.map(function (x) { return '<div class="lnTI2"><span class="lnY">' + esc(x.y) + '</span><div><b>' + esc(x.h) + "</b><p>" + esc(x.d) + (x.s ? " " + md("{" + x.s + "}", P) : "") + "</p></div></div>"; }).join("") + "</div>";
    if (b.t === "flags") return '<div class="lnFlags"><div class="lnFR"><h4>' + icon("warn") + "Red flags</h4><ul>" + b.red.map(function (x) { return "<li>" + md(x, P) + "</li>"; }).join("") + '</ul></div><div class="lnFG"><h4>' + icon("check") + "Green flags</h4><ul>" + b.green.map(function (x) { return "<li>" + md(x, P) + "</li>"; }).join("") + "</ul></div></div>";
    if (b.t === "checklist") return '<ol class="lnCheck">' + b.items.map(function (x) { return "<li>" + md(x, P) + "</li>"; }).join("") + "</ol>";
    if (b.t === "cases") return '<div class="lnCases">' + b.items.map(function (x) { return '<div class="lnCase"><div class="lnCaseH"><span class="lnY">' + esc(x.y) + "</span><b>" + esc(x.h) + "</b></div><p>" + md(x.d, P) + (x.s ? " " + md("{" + x.s + "}", P) : "") + '</p><div class="lnLesson"><span class="pill a">Lesson</span><p>' + md(x.l, P) + "</p></div></div>"; }).join("") + "</div>";
    if (b.t === "track") return '<div class="lnTblW"><table class="lnTbl"><thead><tr><th>What to track</th><th>Where to find it</th><th>How often</th><th>What it tells you</th></tr></thead><tbody>' + b.items.map(function (x) { return "<tr><td><b>" + esc(x.w) + "</b></td><td>" + esc(x.f) + "</td><td>" + esc(x.o) + "</td><td>" + md(x.why, P) + "</td></tr>"; }).join("") + "</tbody></table></div>";
    if (b.t === "terms") return '<div class="lnTerms">' + b.items.map(function (x) { return "<div><b>" + esc(x[0]) + "</b><span>" + esc(x[1]) + "</span></div>"; }).join("") + "</div>";
    if (b.t === "companies") { var C = { mcap: ["Market cap (₹ cr)", function (v) { return Math.round(v).toLocaleString("en-IN"); }], pe: ["P/E", function (v) { return v.toFixed(1); }], sg: ["Sales growth (qtr, YoY)", pct], pg: ["Profit growth (qtr, YoY)", pct], roce: ["ROCE", function (v) { return v.toFixed(1) + "%"; }], price6m: ["Price, 6 months", pct] };
      function pct(v) { return '<span class="' + (v >= 0 ? "pos" : "neg") + '">' + (v >= 0 ? "+" : "") + v.toFixed(1) + "%</span>"; }
      return '<div class="lnTblW"><table class="lnTbl lnCo"><thead><tr><th>Company</th>' + b.cols.map(function (c) { return "<th>" + C[c][0] + "</th>"; }).join("") + "</tr></thead><tbody>" + b.rows.map(function (r) { return '<tr data-co="' + esc(r.t) + '"' + wlA(r.n, r.t) + '><td><b>' + esc(r.n) + "</b><small>" + esc(r.t) + "</small></td>" + b.cols.map(function (c) { return "<td>" + (r[c] == null ? "–" : C[c][1](r[c])) + "</td>"; }).join("") + "</tr>"; }).join("") + '</tbody></table></div><p class="small muted">Source: ' + esc(b.src.scr) + (b.src.tv ? " · price change: " + esc(b.src.tv) : "") + ". Tap a company to see it in its chain.</p>"; }
    if (b.t === "quiz") return '<div class="lnQuiz" data-quiz="1">' + b.items.map(function (q, i) { var ord = q.a.map(function (_, j) { return j; }).sort(function () { return Math.random() - 0.5; });
      return '<div class="lnQ" data-qi="' + i + '"><b>' + (i + 1) + ". " + esc(q.q) + '</b><div class="lnOpts">' + ord.map(function (j) { return '<button data-qa="' + j + '">' + esc(q.a[j]) + "</button>"; }).join("") + '</div><p class="lnWhy hide">' + esc(q.w) + "</p></div>"; }).join("") + '<div class="lnScore hide"></div></div>';
    return "";
  }
  function page(id) {
    var P = L.pages[id], st = ST.learn[id] = ST.learn[id] || { done: [] }; cur = id;
    var keys = Object.keys(P.sources);
    $("#learnBody").innerHTML = '<div class="lnPage"><aside class="lnSide"><button class="btn" id="lnBack2">' + icon("back") + (P.topic ? "Learn" : "Sectors") + '</button><div class="lnTitle"><span class="lnIc">' + icon(P.icon) + "</span><b>" + esc(P.name) + '</b></div><nav>' +
      P.sections.map(function (s, i) { return '<button data-go="' + s.id + '">' + (i + 1) + ". " + esc(s.title) + "</button>"; }).join("") + '<button data-go="srcs">All sources</button></nav>' +
      (P.chain ? '<button class="btn" id="lnChain">' + icon("link") + "Open the chain</button>" : "") + '</aside><div class="lnMain" id="lnMain"><header class="lnHero"><h1>' + esc(P.name) + "</h1><p>" + md(P.tagline, P) + "</p></header>" +
      P.sections.map(function (s, i) { return '<section class="lnSec" id="ln-' + s.id + '" data-sid="' + s.id + '"><h2><span>' + (i + 1) + "</span>" + esc(s.title) + "</h2>" + s.blocks.map(function (b) { return block(b, P); }).join("") + '<div class="lnEnd" data-end="' + s.id + '"></div></section>'; }).join("") +
      '<section class="lnSec" id="ln-srcs"><h2><span>' + icon("list") + "</span>All sources</h2><ol class=\"lnSrcs\">" + keys.map(function (k) { var s = P.sources[k]; return "<li><b>" + esc(s.n) + '</b> <span class="muted small">' + esc(s.d) + (s.ap ? ' <span class="ap">approx</span>' : "") + '</span> <a class="srcLink" href="' + esc(s.u) + '" target="_blank" rel="noopener">Open ↗</a></li>'; }).join("") + '</ol><p class="small muted">Numbers marked approx differ slightly between sources. Concepts and formulas are standard finance knowledge; every number has a source. This is learning material, not advice.</p></section></div></div>';
    $("#lnBack2").onclick = function () { if (P.topic) { cur = null; home(); } else sectors(); };
    var ch = $("#lnChain"); if (ch) ch.onclick = function () { openChain(P.chain); };
    var main = $("#lnMain");
    $$("[data-go]", $("#learnBody")).forEach(function (b) { b.onclick = function () { var t = $("#ln-" + b.dataset.go); if (t) main.scrollTo({ top: t.offsetTop - 8, behavior: "smooth" }); }; });
    $$("[data-cite]", main).forEach(function (b) { b.onclick = function () { var s = P.sources[b.dataset.cite]; openModal("Source " + (keys.indexOf(b.dataset.cite) + 1), '<p style="font-size:18px;font-weight:700">' + esc(s.n) + '</p><p class="muted">Date: ' + esc(s.d) + "</p>" + (s.ap ? '<p class="small muted"><span class="ap">approx</span> Sources give slightly different numbers.</p>' : "") + '<a class="srcLink" href="' + esc(s.u) + '" target="_blank" rel="noopener">Open source ↗</a>'); }; });
    $$("[data-co]", main).forEach(function (r) { r.onclick = function () { var t = r.dataset.co, ch = D[P.chain], n = ch && ch.nodes.filter(function (x) { return x.nse === t; })[0];
      if (n) openChain(P.chain, n.id); else { var any = null; Object.keys(D).some(function (c) { var m = D[c].nodes.filter(function (x) { return x.nse === t; })[0]; if (m) { any = [c, m.id]; return true; } }); if (any) openChain(any[0], any[1]); } }; });
    $$(".lnQ", main).forEach(function (q) { var qi = +q.dataset.qi, Q = P.sections.filter(function (s) { return s.id === "quiz"; })[0].blocks.filter(function (b) { return b.t === "quiz"; })[0].items[qi];
      $$("[data-qa]", q).forEach(function (b) { b.onclick = function () { if (q.classList.contains("ans")) return; q.classList.add("ans"); var ok = +b.dataset.qa === Q.c; b.classList.add(ok ? "ok" : "bad"); $('[data-qa="' + Q.c + '"]', q).classList.add("ok"); $(".lnWhy", q).classList.remove("hide"); q.dataset.ok = ok ? 1 : 0; ok ? beep(880, .08, "sine", .05) : beep(200, .12, "triangle", .06);
        var all = $$(".lnQ", main), done = all.filter(function (x) { return x.classList.contains("ans"); }); if (done.length === all.length) { var sc = done.filter(function (x) { return x.dataset.ok === "1"; }).length; st.quiz = Math.max(st.quiz || 0, sc); save();
          var el = $(".lnScore", main); el.innerHTML = "<b>Score: " + sc + " / " + all.length + "</b><span>" + (sc === all.length ? "Perfect — you know this sector." : sc >= all.length * 0.7 ? "Good. Re-read the parts you missed." : "Read the page again, then retry.") + " Best: " + st.quiz + "/" + all.length + '</span><button class="btn" id="lnRetry">Try again</button>'; el.classList.remove("hide"); $("#lnRetry").onclick = function () { page(id); setTimeout(function () { var t = $("#ln-quiz"); main.scrollTo({ top: t.offsetTop - 8 }); }, 30); }; } }; }); });
    // Amey (3 Dec 2026): index only — no automatic "read" marks or progress bars
    var act = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) $$("[data-go]", $("#learnBody")).forEach(function (b) { b.classList.toggle("on", "ln-" + b.dataset.go === e.target.id); }); }); }, { root: main, rootMargin: "-20% 0px -70% 0px" });
    $$(".lnSec", main).forEach(function (x) { act.observe(x); });
  }
  return { render: function () { if (cur && L.pages[cur]) page(cur); else home(); }, open: page, sectors: sectors, home: function () { cur = null; home(); }, go: go, dyk: dyk };
})();

/*SCREENER_UI*/
/*LEARNX_UI*/
/*BS_UI*/
/*COMPARISON_UI*/
/*DATA_UI*/
LOCK.start();
/* ================= Start ================= */
function route() {
  var h = location.hash.replace(/^#/, ""), q = {}; h.split("&").forEach(function (p) { var kv = p.split("="); q[kv[0]] = decodeURIComponent(kv[1] || ""); });
  if (q.chain && D[q.chain]) { openChain(q.chain, q.node || null); return; }
  if (h === "home" || h === "eqc" || h === "chains" || h === "learn" || h === "data" || h === "watch" || h === "tech" || h === "saved" || h === "settings") { showTab(h); return; }
  if (q.tech) { TC.open(q.tech); return; }
  if (q.learn === "dyk") { showTab("learn"); LN.dyk(); return; }
  if (q.data) { showTab("data"); var dm = (window.SC_DATASETS || []).filter(function (x) { return x.id === q.data; })[0]; if (dm && dm.kind === "companies") CO.open(q.data, q.co); else if (dm && dm.kind === "all") AL.open(q.data, q.co); else if (dm && dm.kind === "report") RP.open(q.data, q.co); else if (dm && dm.kind === "top") TP.open(q.data, q.co); else DT.open(q.data, q.co); return; }
  if (q.learn === "screener") { showTab("learn"); SCR.render(q.type); return; }
  if (q.learn === "stories") { showTab("learn"); CS.render(q.co); return; }
  if (["comparison", "balancesheet", "economy", "annual", "concall", "valuation", "cases", "checklist", "realq", "letters", "wizards", "terms", "books", "ii"].indexOf(q.learn) >= 0) { showTab("learn"); LN.go(q.learn); return; }
  if (q.learn && window.SC_LEARN && window.SC_LEARN.pages[q.learn]) { showTab("learn"); LN.open(q.learn); return; }
  showTab("home");
}
route();
if ("serviceWorker" in navigator && location.protocol === "https:") {
  try {
    var hadCtl = !!navigator.serviceWorker.controller;
    navigator.serviceWorker.register("sw.js").then(function (reg) {
      document.addEventListener("visibilitychange", function () { if (document.visibilityState === "visible") reg.update().catch(function () {}); });
      setInterval(function () { reg.update().catch(function () {}); }, 30 * 60e3);
    });
    navigator.serviceWorker.addEventListener("controllerchange", function () {
      if (!hadCtl) { hadCtl = true; return; }
      var lk = $("#lock"); if (lk && !lk.classList.contains("hide")) { location.reload(); return; } // new version while the lock screen is up: load it at once
      var bn = $("#banner"); bn.innerHTML = '<div class="card row" style="justify-content:space-between;box-shadow:var(--shadow)"><div class="row">' + icon("down", ' width="22" height="22"') + '<div><b>New version ready</b><div class="muted small">Tap Update to load the latest app</div></div></div><button class="btn acc" id="bnUp">Update</button></div>';
      bn.classList.remove("hide"); $("#bnUp").onclick = function () { location.reload(); };
    });
  } catch (e) {}
}

/* ================= Swipe from the left edge = Back (Amey, 3 Dec 2026) =================
   Start a touch at the left edge and drag right. A round arrow follows the finger; let go past the line and the app
   does exactly what the screen's own back button does. An open popup / side panel / term panel is closed first. */
(function () {
  var EDGE = 26, GO = 90, BACKS = '#trBack,#eqBk,#cbBack,#scBack,#lnBack,#lnBack2,#lxBack,[id$="Bk"],[id$="Bk2"]';
  var ind = document.createElement("div"); ind.id = "swBack"; ind.innerHTML = icon("back"); document.body.appendChild(ind);
  function seen(el) { if (!el || !el.offsetParent) return false; var r = el.getBoundingClientRect(); if (r.width === 0 || r.right <= 0 || r.left >= innerWidth || r.bottom <= 0 || r.top >= innerHeight) return false;
    var s = getComputedStyle(el); return s.visibility !== "hidden" && +s.opacity !== 0; }
  function target() {
    var jp = $("#jsrPop"); if (jp && jp.classList.contains("on")) return function () { var x = $("#jX", jp); if (x) x.click(); };
    var tb = $("#trBack"); if (seen(tb)) return function () { tb.click(); };
    if ($("#modal").classList.contains("on")) return closeModal;
    if (side.classList.contains("open")) return closeSide;
    var L = $$(BACKS).filter(seen); return L.length ? function () { L[0].click(); } : null;
  }
  var sx = 0, sy = 0, on = false, act = null, dx = 0;
  document.addEventListener("touchstart", function (e) {
    if (e.touches.length !== 1) return; var t = e.touches[0]; on = false;
    if (t.clientX > EDGE) return; act = target(); if (!act) return;
    sx = t.clientX; sy = t.clientY; dx = 0; on = true;
  }, { passive: true });
  document.addEventListener("touchmove", function (e) {
    if (!on) return; var t = e.touches[0]; dx = t.clientX - sx; var dy = t.clientY - sy;
    if (dx < 12 && Math.abs(dy) > 14) { on = false; ind.className = ""; return; }      // a vertical scroll, not a back swipe
    if (dx <= 0) return;
    if (e.cancelable) e.preventDefault();                                                // keep the map/chain from moving
    var k = Math.min(1, dx / GO);
    ind.className = "show" + (k >= 1 ? " ready" : ""); ind.style.top = t.clientY + "px";
    ind.style.transform = "translate(" + (Math.min(dx, GO * 1.25) * 0.7 - 46) + "px,-50%) scale(" + (0.6 + 0.4 * k) + ")";
  }, { passive: false });
  function end() {
    if (!on) return; on = false; var go = dx >= GO && act;
    ind.className = go ? "fire" : ""; ind.style.transform = "translate(-46px,-50%) scale(.6)";
    if (go) { try { tapSound(); } catch (e) {} act(); }
    act = null;
  }
  document.addEventListener("touchend", end, { passive: true }); document.addEventListener("touchcancel", function () { on = false; ind.className = ""; }, { passive: true });
})();
})();
