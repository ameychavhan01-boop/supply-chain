/* ================= HOME (headquarters view) =================
   India first, global news. Every number comes from a real file:
   - SC_HOME (scripts/home/mkhome.py): sector index history (TradingView monthly; last month kept fresh from NSE), daily prices (NSE), pulse (Nifty, VIX, sectors from NSE; Gold, Sensex, Nasdaq, S&P from TradingView)
   - SC_MACRO / EQC (scripts/eqc/engine.js): rupee, crude, FII/DII, news, "may help" names
   - Companies card (locked, Screener.in): sector shares and P/E
   Missing data shows "not available". Not stock tips: "may help", never buy/sell. */
var HM = (function () {
  var H = window.SC_HOME || { series: [], px: {} }, E = window.EQC || null, MAC = window.SC_MACRO || null;
  ST.home = ST.home || {}; var S = ST.home; S.hide = S.hide || {}; S.rng = S.rng || "5Y"; S.pie = S.pie || "mc";
  var RNG = [["1Y", 12], ["5Y", 60], ["10Y", 120], ["Max", 0]];
  var MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  var SECCOL = { fin: "#4C8DF6", it: "#2BC9A8", pharma: "#E5579A", auto: "#F5A524", eng: "#7FB24A", chem: "#B67CF4", metal: "#A3A9B5", power: "#F26B3A",
    infra: "#C9A227", build: "#8C6E52", cons: "#9B7CF4", tex: "#E08A6C", media: "#5FB7E5", logi: "#6C8FB0", agri: "#5DAA68", other: "#7D8597" };
  var clock = null, body = function () { return $("#homeBody"); };
  function isN(v) { return typeof v === "number" && isFinite(v); }
  function f0(v) { return Math.round(v).toLocaleString("en-IN"); }
  function f2(v) { return (+v).toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 }); }
  function sgn(v, dp) { return (v > 0 ? "+" : v < 0 ? "−" : "") + Math.abs(v).toFixed(dp == null ? 2 : dp) + "%"; }
  function dS(iso) { var p = String(iso || "").split("-"); return p.length < 3 ? (iso || "") : +p[2] + " " + MON[+p[1] - 1] + " " + p[0]; }
  function NA(t) { return '<span class="hmNA">' + (t || "not available") + "</span>"; }

  /* ---------- layout ---------- */
  function render() {
    var b = body();
    b.innerHTML = '<div class="hmWrap" id="hmWrap"><div class="hmTick" id="hmTick"></div><div class="hmGrid">' +
      '<div class="hmMain"><div class="hmHead"><div class="hmHello" id="hmHello"></div><div class="hmPulse" id="hmPulse"></div></div>' +
      '<div class="hmNwBar" id="hmNwBar"><button class="hmNb bb" id="hmNbB" data-p="bb"><i class="hmNi">B</i><span><b>Bloomberg</b><small id="hmNbBs">last 12 hours</small></span><u class="hmChev"></u></button>' +
      '<button class="hmEqB" id="hmEqB" aria-label="Open EQC"><b>EQ</b><i></i></button>' +
      '<button class="hmNb sc" id="hmNbS" data-p="sc"><i class="hmNi">S</i><span><b>Screener</b><small id="hmNbSs">company updates</small></span><u class="hmChev"></u></button>' +
      '<div class="hmDrop l" id="hmDropB"><div class="hmBox nwBox" id="hmBb"></div></div><div class="hmDrop r" id="hmDropS"><div class="hmBox nwBox" id="hmSc"></div></div></div>' +
      '<div class="hmBox hmChart"><div class="hmBh"><h3>Sectors vs Nifty 50</h3><span class="hmSub" id="hmCsub"></span><div class="hmRng" id="hmRng">' +
      RNG.map(function (r) { return '<button data-r="' + r[0] + '"' + (S.rng === r[0] ? ' class="on"' : "") + ">" + r[0] + "</button>"; }).join("") + "</div></div>" +
      '<div class="hmSvgW" id="hmSvgW"><svg id="hmSvg"></svg><div class="hmTip hidden" id="hmTip"></div></div></div>' +
      '<div class="hmRow3"><div class="hmBox hmTog" id="hmTog"></div><div class="hmBox hmPie" id="hmPie"></div><div class="hmBox hmPe" id="hmPe"></div></div></div>' +
      '<div class="hmSide"><div class="hmBox hmNews" id="hmNews"></div><div class="hmBox hmHelp" id="hmHelp"></div></div>' +
      '</div><div class="hmRow5"><div class="hmBox hxFlow" id="hmFlow"></div><div class="hmBox hxDaily" id="hmFlowD"></div><div class="hxAcc" id="hmAcc"></div></div>' +
      '<section class="niWrap" id="hmNI"></section></div>';
    hello(); ticker(); pulse(); toggles(); chart(); news(); help(); locked(); NW.home(); drops();
    HX.flows($("#hmFlow")); HX.flowsD($("#hmFlowD")); HX.acc($("#hmAcc")); NI.render($("#hmNI"));
    $$("#hmRng button").forEach(function (x) { x.onclick = function () { tapSound(); S.rng = x.dataset.r; save(); $$("#hmRng button").forEach(function (y) { y.classList.toggle("on", y === x); }); chart(); toggles(); }; });
    clearTimeout(clock); (function tick() { if ($("#home").classList.contains("hide")) return; clockTick(); clock = setTimeout(tick, 1000 - (Date.now() % 1000) + 5); })();
  }

  /* ---------- Bloomberg · EQ · Screener buttons (above the big chart): tap = glass panel drops down ---------- */
  var openP = null;
  function drops() {
    var bar = $("#hmNwBar"); openP = null;
    function close() { if (!openP) return; var d = $(openP === "bb" ? "#hmDropB" : "#hmDropS"); if (d) { d.classList.remove("on"); d.classList.add("out"); setTimeout(function () { d.classList.remove("out"); }, 320); }
      $$(".hmNb").forEach(function (x) { x.classList.remove("on"); }); openP = null; }
    function open(k) { close(); var d = $(k === "bb" ? "#hmDropB" : "#hmDropS"); openP = k; d.classList.remove("out"); d.getBoundingClientRect(); d.classList.add("on"); $(k === "bb" ? "#hmNbB" : "#hmNbS").classList.add("on"); }
    $$(".hmNb", bar).forEach(function (b) { b.onclick = function () { tapSound(); var k = b.dataset.p; if (openP === k) close(); else open(k); }; });
    $("#hmEqB").onclick = function () { tapSound(); close(); window.EQ_FROM = "home"; showTab("eqc"); };
    if (!drops.bound) { drops.bound = true;
      document.addEventListener("pointerdown", function (e) { if (!openP || $("#home").classList.contains("hide")) return; if (e.target.closest(".hmDrop.on,.hmNb,#modal,#veil,.wlPop")) return; drops.close(); drops.eat = Date.now(); }, true);
      // the tap that closes the panel only closes it (it does not also open what is under the finger)
      document.addEventListener("click", function (e) { if (drops.eat && Date.now() - drops.eat < 700) { drops.eat = 0; e.stopPropagation(); e.preventDefault(); } }, true);
      document.addEventListener("keydown", function (e) { if (e.key === "Escape" && drops.close) drops.close(); }); }
    drops.close = close;
  }
  function nwInfo(src, txt) { var s = $(src === "bloomberg" ? "#hmNbBs" : "#hmNbSs"); if (s && txt) s.textContent = txt; }

  /* ---------- greeting + Nifty 50 ---------- */
  function hello() {
    var n = new Date(), h = n.getHours(), g = h < 12 ? "Good morning" : h < 17 ? "Good afternoon" : "Good evening";
    var tm = '<b id="hmClk">' + clk(n) + "</b>";
    var dt = n.toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
    var P = H.pulse && H.pulse.nifty, nv = P && isN(P.close) ? P.close : H.niftyClose, nd = P && isN(P.close) ? H.pulse.date : H.pxDate, ch = P && isN(P.chg) ? P.chg : null;
    $("#hmHello").innerHTML = "<h1>" + g + ", Amey</h1><div class=\"hmTime\">" + tm + "<span>" + esc(dt) + "</span></div>" +
      '<div class="hmNifty"><span>Nifty 50</span><b>' + (isN(nv) ? f2(nv) : "–") + "</b>" + (ch != null ? '<em class="' + (ch >= 0 ? "pos" : "neg") + '">' + (ch >= 0 ? "▲ " : "▼ ") + sgn(ch) + "</em>" : "") +
      (nd ? "<small>" + (H.pulse && H.pulse.time && H.pulse.date === nd ? esc(psrc("nifty")) + " · " + esc(H.pulse.time) + ", " : "close · ") + esc(dS(nd)) + "</small>" : "") + "</div>";
  }
  function clk(n) { var h = n.getHours(); return (h % 12 || 12) + ":" + String(n.getMinutes()).padStart(2, "0") + '<i>:' + String(n.getSeconds()).padStart(2, "0") + "</i> " + (h < 12 ? "AM" : "PM"); }
  var lastH = -1;
  function clockTick() { var n = new Date(), c = $("#hmClk"); if (!c || n.getHours() !== lastH) { lastH = n.getHours(); hello(); return; } c.innerHTML = clk(n); }

  /* ---------- Watchlist ticker (daily close + day change) ---------- */
  function ticker() {
    var t = $("#hmTick"), W = ST.watch || [];
    if (!W.length) { t.innerHTML = '<div class="hmTickE">' + icon("star") + "Watchlist is empty — long-press any company name to add it</div>"; t.onclick = function () { tapSound(); showTab("watch"); }; return; }
    var item = function (e) { var p = e.nse && H.px[e.nse], c = p && p[0], d = p && p[1];
      return '<span class="hmTi"' + wlA(e.n, e.nse, e.isin, e.bse) + "><b>" + esc(e.nse || e.n) + "</b>" + (isN(c) ? "<i>₹" + f2(c) + "</i>" : "") +
        (isN(d) ? '<em class="' + (d >= 0 ? "pos" : "neg") + '">' + (d >= 0 ? "▲ " : "▼ ") + sgn(d) + "</em>" : "") + "</span>"; };
    var one = W.map(item).join(""), dur = Math.max(9, W.length * 2.5);
    t.innerHTML = '<div class="hmTr" style="animation-duration:' + dur + 's">' + one + one + "</div>" + (H.pxDate ? '<span class="hmTd">close ' + esc(dS(H.pxDate)) + "</span>" : "");
    t.onclick = function (ev) { if (ev.target.closest(".hmTi")) { tapSound(); showTab("watch"); } };
  }

  /* ---------- Market pulse tiles ---------- */
  function mItem(id) { return MAC && MAC.items ? MAC.items.filter(function (x) { return x.id === id; })[0] : null; }
  /* who gave this pulse number: pulse.by = {nifty:"NSE", vix:"NSE", gold:"TradingView", ...} (older files: all TradingView) */
  function psrc(k) { var P = H.pulse || {}; return (P.by && P.by[k]) || "TradingView"; }
  var NSEU = "https://www.nseindia.com/market-data/live-market-indices";
  function pd() { var P = H.pulse || {}, p = String(P.date || "").split("-"); return (P.time ? P.time.replace(" IST", "") + " · " : "") + (p.length === 3 ? +p[2] + " " + MON[+p[1] - 1] : ""); }
  function pulse() {
    var P = H.pulse || {}, T = [];
    var inr = mItem("inr"), br = mItem("brent"), fpi = mItem("fpi");
    T.push(inr ? { k: "inr", l: "Rupee vs $", v: inr.v.replace(" per $", ""), s: inr.prev, d: inr.asOf, src: inr.src, url: inr.url, x: inr.extra } : { l: "Rupee vs $" });
    T.push(br ? { k: "brent", l: "Crude (Brent)", v: br.v.replace(" a barrel", ""), s: br.prev, d: br.asOf, src: br.src, url: br.url, x: br.extra } : { l: "Crude (Brent)" });
    T.push(P.gold && isN(P.gold.close) ? { l: "Gold ($/oz)", v: "$" + f0(P.gold.close), c: P.gold.chg, d: pd(), src: "TradingView — TVC:GOLD", url: "https://www.tradingview.com/symbols/TVC-GOLD/" } : { l: "Gold ($/oz)" });
    T.push(P.vix && isN(P.vix.close) ? { l: "India VIX", v: f2(P.vix.close), c: P.vix.chg, d: pd(), src: psrc("vix") === "NSE" ? "NSE — India VIX (official index data)" : "TradingView — NSE:INDIAVIX", url: psrc("vix") === "NSE" ? NSEU : "https://www.tradingview.com/symbols/NSE-INDIAVIX/", x: "Fear gauge: higher = traders expect bigger swings." } : { l: "India VIX" });
    var m = E && E.market || {}, fd = MAC && MAC.dii;
    if (m.fii || m.dii || fd) {
      var fv = m.fii ? +m.fii.v : fd ? +fd.fii : null, dv = m.dii ? +m.dii.v : fd ? +fd.v : null, cr = function (v) { return isN(v) ? (v >= 0 ? "+" : "−") + "₹" + f0(Math.abs(v)) + " cr" : "–"; };
      T.push({ l: "FII / DII (net)", v: cr(fv) + " / " + cr(dv), d: (m.fii && m.fii.d) || (fd && fd.d) || "", src: (m.fii && m.fii.src) || (fd && fd.src), url: (m.fii && m.fii.url) || (fd && fd.url), flow: 1 });
    } else if (fpi) T.push({ l: "FII this month", v: fpi.v.replace(" cr", " Cr"), s: fpi.prev, d: fpi.asOf, src: fpi.src, url: fpi.url, ap: fpi.ap, x: fpi.extra });
    T = T.filter(function (t) { return t.v; });
    var I = [["sensex", "Sensex", "BSE:SENSEX", "BSE-SENSEX"], ["nasdaq", "Nasdaq", "NASDAQ:IXIC", "NASDAQ-IXIC"], ["spx", "S&P 500", "SP:SPX", "SP-SPX"]].filter(function (x) { return P[x[0]] && isN(P[x[0]].close); });
    I.forEach(function (x) { var q = P[x[0]]; T.push({ l: x[1], v: f2(q.close), c: q.chg, d: pd(), src: "TradingView — " + x[2], url: "https://www.tradingview.com/symbols/" + x[3] + "/", ix: 1 }); });
    $("#hmPulse").innerHTML = T.map(function (t, i) {
      return '<button class="hmTile' + (t.ix ? " ix" : "") + '" data-pi="' + i + '"><span>' + esc(t.l) + "</span><b>" + (t.ap ? "≈ " : "") + esc(t.v) + "</b>" +
        (isN(t.c) ? '<em class="' + (t.c >= 0 ? "pos" : "neg") + '">' + (t.c >= 0 ? "▲ " : "▼ ") + sgn(t.c) + "</em>" : t.s ? "<em>" + esc(t.s) + "</em>" : "") + "<small>" + esc(t.d || "") + "</small></button>";
    }).join("");
    $$("#hmPulse [data-pi]").forEach(function (b) { b.onclick = function () { tapSound(); var t = T[+b.dataset.pi];
      openModal(esc(t.l), '<p class="hmMv"><b>' + (t.ap ? "≈ " : "") + esc(t.v) + "</b></p>" + (t.s ? "<p>" + esc(t.s) + "</p>" : "") + (t.x ? '<p class="muted">' + esc(t.x) + "</p>" : "") +
        (t.ap ? '<p class="muted small">≈ = approximate (not the final official number).</p>' : "") + '<p class="small muted">' + esc(t.d || "") + "</p>" + (t.url ? '<a class="srcLink" href="' + esc(t.url) + '" target="_blank" rel="noopener">' + esc(t.src || "Source") + "</a>" : "")); }; });
  }

  /* ---------- sector chart (all lines start together at 100) ---------- */
  function mi(ym) { var p = ym.split("-"); return +p[0] * 12 + (+p[1] - 1); }
  function mlab(t, yr) { return yr ? String(Math.floor(t / 12)) : MON[t % 12] + " " + String(Math.floor(t / 12)).slice(2); }
  function vis() { var v = H.series.filter(function (s) { return !S.hide[s.id]; }); return v.length ? v : H.series.slice(0, 1); }
  function win() {
    var V = vis(), end = Math.max.apply(null, V.map(function (s) { return mi(s.start) + s.v.length - 1; })), st0 = Math.max.apply(null, V.map(function (s) { return mi(s.start); }));
    var n = (RNG.filter(function (r) { return r[0] === S.rng; })[0] || RNG[1])[1];
    return { a: n ? Math.max(st0, end - n) : st0, b: end, V: V };
  }
  function lines(w) {
    return w.V.map(function (s) { var o = mi(s.start), base = s.v[w.a - o], pts = [];
      for (var t = w.a; t <= w.b; t++) { var x = s.v[t - o]; pts.push(isN(x) && base ? 100 * x / base : null); }
      return { s: s, p: pts }; });
  }
  function chart() {
    var wrap = $("#hmSvgW"), svg = $("#hmSvg"); if (!wrap || !H.series.length) { if (wrap) wrap.innerHTML = NA("Chart data not available"); return; }
    var W = wrap.clientWidth, Hh = wrap.clientHeight; if (W < 50 || Hh < 50) { setTimeout(chart, 60); return; }
    var w = win(), L = lines(w), N = w.b - w.a, m = { l: 44, r: 118, t: 10, b: 26 }, iw = W - m.l - m.r, ih = Hh - m.t - m.b;
    var lo = Infinity, hi = -Infinity; L.forEach(function (l) { l.p.forEach(function (v) { if (isN(v)) { lo = Math.min(lo, v); hi = Math.max(hi, v); } }); });
    var pad = (hi - lo) * 0.06 || 5; lo -= pad; hi += pad;
    var X = function (i) { return m.l + (N ? i / N : 0) * iw; }, Y = function (v) { return m.t + (1 - (v - lo) / (hi - lo)) * ih; };
    var step = niceStep((hi - lo) / 5), g = "";
    for (var v = Math.ceil(lo / step) * step; v <= hi; v += step) g += '<line class="hmGl' + (Math.abs(v - 100) < 1e-6 ? " base" : "") + '" x1="' + m.l + '" x2="' + (m.l + iw) + '" y1="' + Y(v) + '" y2="' + Y(v) + '"/><text class="hmAx" x="' + (m.l - 6) + '" y="' + (Y(v) + 4) + '" text-anchor="end">' + Math.round(v) + "</text>";
    var yr = N > 30, every = N <= 14 ? 2 : N <= 30 ? 6 : N <= 72 ? 12 : N <= 130 ? 24 : 36;
    for (var i = 0; i <= N; i++) { var t = w.a + i; if ((yr ? t % 12 === 0 && (Math.floor(t / 12) % (every / 12) === 0) : i % every === 0)) g += '<text class="hmAx" x="' + X(i) + '" y="' + (Hh - 6) + '" text-anchor="middle">' + mlab(t, yr) + "</text>"; }
    var ends = [];
    L.forEach(function (l) {
      var d = ""; l.p.forEach(function (v, i) { if (isN(v)) d += (d ? "L" : "M") + X(i).toFixed(1) + " " + Y(v).toFixed(1); });
      g += '<path class="hmLn' + (l.s.id === "nifty" ? " nifty" : "") + '" d="' + d + '" stroke="' + l.s.color + '" pathLength="1"/>';
      var lv = l.p[l.p.length - 1]; if (isN(lv)) ends.push({ y: Y(lv), v: lv, s: l.s });
    });
    ends.sort(function (a, b) { return a.y - b.y; }); for (var k = 1; k < ends.length; k++) if (ends[k].y - ends[k - 1].y < 15) ends[k].y = ends[k - 1].y + 15;
    ends.forEach(function (e) { g += '<circle cx="' + X(N) + '" cy="' + Y(e.v) + '" r="3.5" fill="' + e.s.color + '"/><text class="hmEnd" x="' + (X(N) + 8) + '" y="' + (e.y + 4) + '" fill="' + e.s.color + '">' + esc(e.s.name) + " " + sgn(e.v - 100, 0) + "</text>"; });
    g += '<line class="hmCur hidden" id="hmCur" y1="' + m.t + '" y2="' + (m.t + ih) + '"/>';
    svg.setAttribute("viewBox", "0 0 " + W + " " + Hh); svg.innerHTML = g;
    requestAnimationFrame(function () { $$(".hmLn", svg).forEach(function (p) { p.classList.add("in"); }); });
    $("#hmCsub").textContent = "Start = 100 · " + mlab(w.a) + " → " + dS(H.series[0].asOf) + " · TradingView" + (psrc("nifty") === "NSE" ? " + NSE (latest month)" : "");
    var tip = $("#hmTip"), cur = $("#hmCur");
    wrap.onpointermove = wrap.onpointerdown = function (ev) {
      var r = wrap.getBoundingClientRect(), i = Math.round((ev.clientX - r.left - m.l) / (iw || 1) * N); if (i < 0 || i > N) { tip.classList.add("hidden"); cur.classList.add("hidden"); return; }
      cur.setAttribute("x1", X(i)); cur.setAttribute("x2", X(i)); cur.classList.remove("hidden");
      var rows = L.map(function (l) { return { s: l.s, v: l.p[i] }; }).filter(function (x) { return isN(x.v); }).sort(function (a, b) { return b.v - a.v; });
      tip.innerHTML = "<b>" + mlab(w.a + i) + "</b>" + rows.map(function (x) { return '<div><i style="background:' + x.s.color + '"></i>' + esc(x.s.name) + "<span>" + sgn(x.v - 100, 0) + "</span></div>"; }).join("");
      tip.classList.remove("hidden"); var tx = X(i) + 14; if (tx + 170 > W) tx = X(i) - 184; tip.style.left = tx + "px"; tip.style.top = "8px";
    };
    wrap.onpointerleave = function () { tip.classList.add("hidden"); cur.classList.add("hidden"); };
  }
  function niceStep(x) { var p = Math.pow(10, Math.floor(Math.log10(x))), f = x / p; return (f < 1.5 ? 1 : f < 3 ? 2 : f < 7 ? 5 : 10) * p; }

  /* ---------- sector toggle box (controls the big chart) ---------- */
  function toggles() {
    var w = win(), L = {}; lines(w).forEach(function (l) { L[l.s.id] = l.p[l.p.length - 1]; });
    $("#hmTog").innerHTML = '<div class="hmBh"><h3>Sectors</h3><span class="hmSub">tap to show / hide</span></div><div class="hmTl">' + H.series.map(function (s) {
      var on = !S.hide[s.id], r = L[s.id];
      return '<button class="hmTg' + (on ? " on" : "") + '" data-s="' + s.id + '" style="--c:' + s.color + '"><i></i><b>' + esc(s.name) + "</b>" + (on && isN(r) ? '<span class="' + (r >= 100 ? "pos" : "neg") + '">' + sgn(r - 100, 0) + "</span>" : "<span></span>") + "</button>";
    }).join("") + "</div>";
    $$("#hmTog [data-s]").forEach(function (b) { b.onclick = function () { tapSound(); var id = b.dataset.s;
      if (!S.hide[id] && H.series.filter(function (s) { return !S.hide[s.id]; }).length <= 1) return;
      S.hide[id] = !S.hide[id]; save(); toggles(); chart(); }; });
  }

  /* ---------- News (global) + "may help" ---------- */
  function news() {
    var n = $("#hmNews");
    if (!E || !E.news || !E.news.length) { n.innerHTML = '<div class="hmBh"><h3>Latest news</h3></div>' + NA("News not available yet"); return; }
    n.innerHTML = '<div class="hmBh"><h3>Latest news</h3><span class="hmSub">' + esc(dS(E.date)) + "</span></div><ol class=\"hmNl\">" + E.news.slice(0, 5).map(function (x, i) {
      return '<li><button data-ni="' + i + '"><b>' + esc(x.title) + "</b><span>" + esc(x.fact) + "</span><small>" + x.sources.map(function (s) { return esc(s.name); }).slice(0, 2).join(" · ") + "</small></button></li>"; }).join("") + "</ol>";
    $$("#hmNews [data-ni]").forEach(function (b) { b.onclick = function () { tapSound(); var x = E.news[+b.dataset.ni];
      openModal(esc(x.title), "<p>" + esc(x.fact) + "</p>" + (x.short ? "<h4>Next 1–4 weeks (may)</h4><p>" + esc(x.short) + "</p>" : "") + (x.long ? "<h4>Next 3–6 months (may)</h4><p>" + esc(x.long) + "</p>" : "") +
        "<h4>Sources</h4>" + x.sources.map(function (s) { return '<div class="eqSrc"><b>' + esc(s.name) + '</b> <span class="muted small">' + esc(s.date) + '</span><br><a class="srcLink" href="' + esc(s.url) + '" target="_blank" rel="noopener">Open source</a></div>'; }).join("")); }; });
  }
  function help() {
    var h = $("#hmHelp"), U = E && E.up ? E.up.slice(0, 3) : [];
    h.innerHTML = '<div class="hmBh"><h3>May be helped by this news</h3></div>' + (U.length ? '<ol class="hmHl">' + U.map(function (x, i) {
      var w = (x.why && x.why[0]) || {};
      return '<li><button data-hi="' + i + '"><em>' + (i + 1) + '</em><span><b' + wlA(x.n, x.t) + ">" + esc(x.n) + "</b><small>" + esc(w.why || "") + "</small><i>" + esc(w.title || "") + "</i></span></button></li>"; }).join("") + "</ol>" : NA("Not available yet"));
    $$("#hmHelp [data-hi]").forEach(function (b) { b.onclick = function () { tapSound(); if (EQ.stock) EQ.stock("up", +b.dataset.hi); }; });
  }

  /* ---------- sector share pie + P/E bars (from the locked Companies card) ---------- */
  function coMeta() { return (window.SC_DATASETS || []).filter(function (x) { return x.kind === "companies"; })[0]; }
  function lockBox(el, title) {
    el.innerHTML = '<div class="hmBh"><h3>' + title + '</h3></div><button class="hmLock">' + icon("info") + "<b>Locked</b><span>Tap to unlock with your password</span></button>";
    $(".hmLock", el).onclick = function () { tapSound(); LOCK.askPass(function () { locked(); NW.home(); }); };
  }
  function locked() {
    var m = coMeta(), pie = $("#hmPie"), pe = $("#hmPe");
    if (!m) { pie.innerHTML = '<div class="hmBh"><h3>Sector share</h3></div>' + NA(); pe.innerHTML = '<div class="hmBh"><h3>P/E vs 10-yr average</h3></div>' + NA(); return; }
    if (!LOCK.unlocked()) { lockBox(pie, "Sector share"); lockBox(pe, "P/E vs 10-yr average"); return; }
    pie.innerHTML = pe.innerHTML = '<div class="dtLoad"><div class="spin"></div></div>';
    CO.data(m.id).then(function (d) { var A = agg(d); pieDraw(A, d, m); peDraw(A, d, m); }, function () { pie.innerHTML = pe.innerHTML = NA("Could not open the data"); });
  }
  var AGG = null;
  function agg(d) {
    if (AGG && AGG.d === d) return AGG;
    var si = d.snap.indexOf("Market Capitalization"), A = {};
    d.sectors.forEach(function (s) { A[s.id] = { s: s, mc: 0, sales: 0, np: 0, n: 0, mcT: 0, npT: 0, yr: {} }; });
    d.cos.forEach(function (c) {
      var a = A[c.s]; if (!a) return; var mc = c.t[si], q = c.q, L = q.np.length;
      var q4 = function (k) { if (L < 4) return null; var s = 0; for (var i = L - 4; i < L; i++) { if (!isN(q[k][i])) return null; s += q[k][i]; } return s; };
      var ns = q4("sales"), nn = q4("np");
      if (isN(mc)) a.mc += mc; if (isN(ns)) a.sales += ns; if (isN(nn)) a.np += nn; a.n++;
      if (isN(mc) && isN(nn)) { a.mcT += mc; a.npT += nn; }
      var bi = {}; c.b.d.forEach(function (x, i) { bi[x] = i; });
      c.y.d.forEach(function (x, i) { var j = bi[x], yy = (String(x).match(/\d{4}/) || [])[0]; if (j == null || !yy) return;
        var pr = c.y.price[i], sh = c.b.sh[j], np = c.y.np[i]; if (!isN(pr) || !isN(sh) || !isN(np) || sh <= 0) return;
        var r = a.yr[yy] = a.yr[yy] || { mc: 0, np: 0, n: 0 }; r.mc += pr * sh / 1e7; r.np += np; r.n++; });
    });
    Object.keys(A).forEach(function (k) { var a = A[k]; a.pe = a.npT > 0 ? a.mcT / a.npT : null;
      var ys = Object.keys(a.yr).sort().slice(-10).filter(function (y) { return a.yr[y].n >= 3 && a.yr[y].np > 0; });
      a.avg = ys.length >= 5 ? ys.reduce(function (s, y) { return s + a.yr[y].mc / a.yr[y].np; }, 0) / ys.length : null; a.yrs = ys; });
    AGG = { d: d, A: A }; return AGG;
  }
  function pieDraw(G, d, m) {
    var el = $("#hmPie"), K = { mc: "Market cap", sales: "Sales", np: "Profit" }, key = S.pie;
    var rows = Object.keys(G.A).map(function (k) { return { id: k, s: G.A[k].s, v: G.A[k][key] }; }).filter(function (r) { return r.v > 0; }).sort(function (a, b) { return b.v - a.v; });
    var tot = rows.reduce(function (s, r) { return s + r.v; }, 0), top = rows.slice(0, 7), rest = rows.slice(7).reduce(function (s, r) { return s + r.v; }, 0);
    if (rest > 0) top.push({ id: "rest", s: { name: "Others" }, v: rest });
    var R = 62, r0 = 38, cx = 70, cy = 70, a0 = -Math.PI / 2, arcs = "";
    top.forEach(function (r) { var a1 = a0 + 2 * Math.PI * r.v / tot, big = a1 - a0 > Math.PI ? 1 : 0, col = SECCOL[r.id] || "#5A6170";
      var p = function (rad, a) { return (cx + rad * Math.cos(a)).toFixed(2) + " " + (cy + rad * Math.sin(a)).toFixed(2); };
      arcs += '<path d="M' + p(R, a0) + "A" + R + " " + R + " 0 " + big + " 1 " + p(R, a1) + "L" + p(r0, a1) + "A" + r0 + " " + r0 + " 0 " + big + " 0 " + p(r0, a0) + 'Z" fill="' + col + '"/>'; a0 = a1; });
    el.innerHTML = '<div class="hmBh"><h3>Sector share</h3><div class="hmSeg">' + Object.keys(K).map(function (k) { return '<button data-k="' + k + '"' + (k === key ? ' class="on"' : "") + ">" + K[k] + "</button>"; }).join("") + "</div></div>" +
      '<div class="hmPieB"><svg viewBox="0 0 140 140" class="hmDon">' + arcs + '<text x="70" y="67" text-anchor="middle" class="hmDt">' + d.cos.length + '</text><text x="70" y="82" text-anchor="middle" class="hmDs">companies</text></svg><div class="hmLg">' +
      top.map(function (r) { return '<div><i style="background:' + (SECCOL[r.id] || "#5A6170") + '"></i><span>' + esc(r.s.name) + "</span><b>" + (100 * r.v / tot).toFixed(1) + "%</b></div>"; }).join("") + "</div></div>" +
      '<p class="hmFn">' + (key === "mc" ? "Market cap today" : "Last 4 quarters") + " · Screener.in · " + esc(m.title) + " (" + esc(m.quarter || m.date || "") + ")</p>";
    $$(".hmSeg button", el).forEach(function (b) { b.onclick = function () { tapSound(); S.pie = b.dataset.k; save(); pieDraw(G, d, m); }; });
  }
  function peDraw(G, d, m) {
    var el = $("#hmPe"), rows = Object.keys(G.A).map(function (k) { return G.A[k]; }).filter(function (a) { return a.mc > 0; }).sort(function (a, b) { return b.mc - a.mc; });
    var mx = Math.max.apply(null, rows.map(function (a) { return Math.max(a.pe || 0, a.avg || 0); }).concat([1]));
    el.innerHTML = '<div class="hmBh"><h3>P/E vs 10-yr average</h3></div><div class="hmPl">' + rows.map(function (a) {
      var col = SECCOL[a.s.id] || "#5A6170", diff = a.pe && a.avg ? 100 * (a.pe / a.avg - 1) : null;
      return '<div class="hmPr"><span class="hmPn">' + esc(a.s.name) + '</span><div class="hmPb">' + (a.pe ? '<i style="width:' + (100 * a.pe / mx).toFixed(1) + "%;background:" + col + '"></i>' : "") +
        (a.avg ? '<u style="left:' + (100 * a.avg / mx).toFixed(1) + '%"></u>' : "") + '</div><span class="hmPv">' + (a.pe ? a.pe.toFixed(1) : "n/a") + "<small>" + (a.avg ? "avg " + a.avg.toFixed(1) : "avg n/a") + "</small></span>" +
        '<span class="hmPd ' + (diff == null ? "" : diff > 0 ? "neg" : "pos") + '">' + (diff == null ? "" : (diff > 0 ? "above " : "below ") + Math.abs(diff).toFixed(0) + "%") + "</span></div>"; }).join("") + "</div>" +
      '<p class="hmFn">P/E = total market cap ÷ total profit (last 4 quarters) · bar = today, line = 10-yr average · Screener.in</p>';
  }

  return { render: render, nwInfo: nwInfo, redraw: function () { if (!$("#home").classList.contains("hide")) { chart(); NI.redraw(); HX.redraw(); } }, unlocked: function () { if (!$("#home").classList.contains("hide")) { locked(); NW.home(); } } };
})();
window.addEventListener("resize", function () { if (typeof HM !== "undefined") HM.redraw(); });
