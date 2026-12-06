/* ================= ALL LISTED COMPANIES (Data tab card) =================
   Every company listed in India (Screener export, made by scripts/data/mkall.py). A CALM place (Amey, 5 Dec 2026):
   a quiet list + a Control centre (sector, size, ROCE, growth, P/E, debt, pledge, promoters, exchange, SME, Watchlist,
   sort, what to show on each row) + "Look by" overviews (sectors / size / ROCE). Tap a company = a simple page
   with the key numbers in plain words, "within its sector" position, Open on Screener, and "All numbers" (every
   Screener column, from the -full file, opened only when asked). Numbers are Screener's own, never typed by hand. */
var AL = (function () {
  var cache = {}, meta = null, d = null, view = "off", shown = 60, coIsin = null, full = null, fullP = null;
  var body = function () { return $("#dataBody"); };
  ST.data = ST.data || {};
  var DEF = { look: "list", q: "", sec: "", ind: "", size: [], roce: [], pe: [], sg: 0, de: "", pl: "", pr: 0, ex: "all", sme: "all", wl: false, sort: "mc", desc: true, show: ["roce", "pe"] };
  function S() { if (!ST.data.al) ST.data.al = JSON.parse(JSON.stringify(DEF)); var s = ST.data.al; for (var k in DEF) if (s[k] == null) s[k] = JSON.parse(JSON.stringify(DEF[k])); return s; }
  /* ---------- columns (exact Screener names in the light file) ---------- */
  var K = { mc: ["Market Capitalization", "cr", "Market cap"], px: ["Current Price", "rs", "Share price"], sales: ["Sales", "cr", "Sales (12 months)"],
    pat: ["Profit after tax", "cr", "Net profit (12 months)"], opm: ["OPM", "%", "Operating margin"],
    roce: ["Return on capital employed", "%", "ROCE"], roe: ["Return on equity", "%", "ROE"],
    roce5: ["Average return on capital employed 5Years", "%", "ROCE, 5-yr average"], roe5: ["Average return on equity 5Years", "%", "ROE, 5-yr average"],
    sg3: ["Sales growth 3Years", "%", "Sales growth, 3 yrs"], sg5: ["Sales growth 5Years", "%", "Sales growth, 5 yrs"],
    pg3: ["Profit growth 3Years", "%", "Profit growth, 3 yrs"], pg5: ["Profit growth 5Years", "%", "Profit growth, 5 yrs"],
    qsg: ["YOY Quarterly sales growth", "%", "Quarter sales vs a year ago"], qpg: ["YOY Quarterly profit growth", "%", "Quarter profit vs a year ago"],
    sq: ["Sales latest quarter", "cr", "Sales"], pq: ["Net Profit latest quarter", "cr", "Net profit"], lrd: ["Last result date", "t", "Results for"],
    pe: ["Price to Earning", "x", "P/E"], ipe: ["Industry PE", "x", "Industry P/E"], pb: ["Price to book value", "x", "P/B"],
    dy: ["Dividend yield", "%", "Dividend yield"], ev: ["EVEBITDA", "x", "EV / EBITDA"], hpe5: ["Historical PE 5Years", "x", "Historical P/E, 5 yrs"],
    debt: ["Debt", "cr", "Debt"], de: ["Debt to equity", "x", "Debt / equity"], icr: ["Interest Coverage Ratio", "x", "Interest coverage"],
    cur: ["Current ratio", "x", "Current ratio"], pl: ["Pledged percentage", "%", "Promoter shares pledged"], pio: ["Piotroski score", "n", "Piotroski score (0–9)"],
    prom: ["Promoter holding", "%", "Promoters"], dprom: ["Change in promoter holding", "pp", "Change in promoter holding"],
    fii: ["FII holding", "%", "FIIs"], dii: ["DII holding", "%", "DIIs"], pub: ["Public holding", "%", "Public"], nsh: ["Number of Shareholders", "n", "Shareholders"],
    r1: ["Return over 1year", "%", "Return over 1 year"], r3: ["Return over 3years", "%", "Return over 3 years"], r5: ["Return over 5years", "%", "Return over 5 years"],
    sme: ["Is SME", "n", "SME"] };
  var IX = {};
  function v(r, k) { var i = IX[k]; return i == null ? null : r[i]; }
  function isN(x) { return typeof x === "number" && isFinite(x); }
  /* ---------- number formats (display only; the stored value is Screener's) ---------- */
  function grp(x, dp) { return x.toLocaleString("en-IN", { minimumFractionDigits: dp, maximumFractionDigits: dp }); }
  function cr(x, short) { if (!isN(x)) return "–"; var a = Math.abs(x), s = x < 0 ? "−" : "";
    if (short && a >= 100000) return s + "₹" + grp(a / 100000, 2) + " lakh Cr";
    return s + "₹" + (a >= 100 ? grp(Math.round(a), 0) : grp(a, a >= 10 ? 1 : 2)) + " Cr"; }
  function fmt(x, u, short) {
    if (x == null || x === "") return "–";
    if (u === "t") return esc(x);
    if (!isN(x)) return esc(x);
    var a = Math.abs(x), sg = x < 0 ? "−" : "";
    if (u === "cr") return cr(x, short);
    if (u === "rs") return sg + "₹" + grp(a, 2);
    if (u === "%") return sg + grp(a, 1) + "%";
    if (u === "pp") return (x > 0 ? "+" : sg) + grp(a, 2) + " pts";
    if (u === "x") return sg + grp(a, a >= 100 ? 1 : 2);
    return sg + (a >= 1000 ? grp(a, 0) : String(a));
  }
  function F(r, k, short) { return fmt(v(r, k), K[k][1], short); }
  /* ---------- groups used by the Control centre and "Look by" ---------- */
  var SIZES = [["giant", "Giant", 100000, Infinity, "₹1 lakh Cr and above"], ["large", "Large", 20000, 100000, "₹20,000 Cr – 1 lakh Cr"], ["mid", "Mid", 5000, 20000, "₹5,000 – 20,000 Cr"],
    ["small", "Small", 1000, 5000, "₹1,000 – 5,000 Cr"], ["micro", "Micro", 500, 1000, "₹500 – 1,000 Cr"], ["tiny", "Tiny", 100, 500, "₹100 – 500 Cr"], ["nano", "Nano", -Infinity, 100, "Under ₹100 Cr"]];
  var ROCES = [["neg", "Below 0%", -Infinity, 0], ["0", "0 – 10%", 0, 10], ["10", "10 – 15%", 10, 15], ["15", "15 – 20%", 15, 20], ["20", "20 – 30%", 20, 30], ["30", "30% and above", 30, Infinity]];
  var PES = [["no", "No P/E (loss or not given)"], ["15", "Under 15", -Infinity, 15], ["25", "15 – 25", 15, 25], ["40", "25 – 40", 25, 40], ["60", "40 – 60", 40, 60], ["hi", "60 and above", 60, Infinity]];
  function inB(x, b) { return isN(x) && x >= b[2] && x < b[3]; }
  function sizeOf(r) { var m = v(r, "mc"); for (var i = 0; i < SIZES.length; i++) if (inB(m, SIZES[i])) return SIZES[i][0]; return null; }
  function secName(id) { var s = d.sectors.filter(function (x) { return x.id === id; })[0]; return s ? s.name : id; }
  function secIcon(id) { var s = d.sectors.filter(function (x) { return x.id === id; })[0]; return s ? s.icon : "folder"; }
  function onWatch(r) { return (ST.watch || []).some(function (w) { return (w.isin && w.isin === r[3]) || (w.nse && r[2] && w.nse === r[2]); }); }
  /* ---------- load ---------- */
  function unz(buf) { return LOCK.open(buf).then(function (z) { return new Response(new Blob([z]).stream().pipeThrough(new DecompressionStream("gzip"))).text(); }).then(JSON.parse); }
  function load(m) {
    if (cache[m.id]) return Promise.resolve(cache[m.id]);
    return fetch(m.file).then(function (r) { if (!r.ok) throw new Error("Could not download the data file"); return r.arrayBuffer(); }).then(unz)
      .then(function (x) { x.by = {}; x.rows.forEach(function (r) { x.by[r[3]] = r; }); cache[m.id] = x; return x; });
  }
  function loadFull() {
    if (full) return Promise.resolve(full); if (fullP) return fullP;
    fullP = fetch(meta.full).then(function (r) { if (!r.ok) throw new Error("Could not download all numbers"); return r.arrayBuffer(); }).then(unz)
      .then(function (x) { x.by = {}; x.rows.forEach(function (r) { x.by[r[3]] = r; }); full = x; return x; }).catch(function (e) { fullP = null; throw e; });
    return fullP;
  }
  function open(id, isin) {
    if (typeof CO !== "undefined") CO.off(); if (typeof RP !== "undefined") RP.off(); if (typeof TP !== "undefined") TP.off();
    var m = (window.SC_DATASETS || []).filter(function (x) { return x.id === id; })[0]; if (!m) { DT.home(); return; }
    if (!LOCK.unlocked()) { LOCK.askPass(function () { open(id, isin); }); return; }
    view = "load"; body().innerHTML = '<div class="dtLoad"><div class="spin"></div><p class="muted">Opening ' + esc(m.title) + "…</p></div>";
    load(m).then(function (x) {
      if (meta && meta.id !== m.id) { full = null; fullP = null; }
      d = x; meta = m; IX = {}; var off = d.id_cols.length;
      Object.keys(K).forEach(function (k) { var i = -1; d.cols.forEach(function (c, j) { if (c.n === K[k][0]) i = j; }); if (i >= 0) IX[k] = off + i; });
      if (isin && d.by[isin]) company(isin); else list();
    }).catch(function (e) { view = "err"; body().innerHTML = '<div class="scroll lnScroll"><button class="btn" id="alBk">' + icon("back") + 'Data</button><div class="card" style="margin-top:16px"><b>Could not open.</b><p class="muted">' + esc(e.message) + "</p></div></div>"; $("#alBk").onclick = function () { view = "off"; DT.home(); }; });
  }
  /* ---------- filtering ---------- */
  function match(r, s, skip) {
    if (s.q) { var q = s.q.toLowerCase(); if ((r[0] + " " + r[1] + " " + r[2] + " " + r[3]).toLowerCase().indexOf(q) < 0) return false; }
    if (skip !== "sec" && s.sec && r[6] !== s.sec) return false;
    if (skip !== "sec" && s.ind && r[5] !== s.ind) return false;
    if (skip !== "size" && s.size.length && s.size.indexOf(sizeOf(r)) < 0) return false;
    if (skip !== "roce" && s.roce.length && !ROCES.some(function (b) { return s.roce.indexOf(b[0]) >= 0 && inB(v(r, "roce"), b); })) return false;
    if (s.pe.length) { var pe = v(r, "pe"); if (!PES.some(function (b) { return s.pe.indexOf(b[0]) >= 0 && (b[0] === "no" ? !isN(pe) : inB(pe, b)); })) return false; }
    if (s.sg) { var g = v(r, "sg3"); if (!isN(g) || g < s.sg) return false; }
    if (s.de) { var de = v(r, "de"); if (!isN(de) || (s.de === "0" ? de !== 0 : de >= +s.de)) return false; }
    if (s.pl) { var pl = v(r, "pl"); if (!isN(pl) || (s.pl === "0" ? pl !== 0 : pl >= +s.pl)) return false; }
    if (s.pr) { var pr = v(r, "prom"); if (!isN(pr) || pr < s.pr) return false; }
    if (s.ex === "nse" && !r[2]) return false; if (s.ex === "bse" && r[2]) return false;
    if (s.sme === "hide" && v(r, "sme") === 1) return false; if (s.sme === "only" && v(r, "sme") !== 1) return false;
    if (s.wl && !onWatch(r)) return false;
    return true;
  }
  var SORTS = [["mc", "Market cap"], ["roce", "ROCE"], ["roe", "ROE"], ["sg3", "Sales growth, 3 yrs"], ["pg3", "Profit growth, 3 yrs"], ["qsg", "Quarter sales vs a year ago"], ["pe", "P/E"], ["pb", "P/B"], ["dy", "Dividend yield"], ["de", "Debt / equity"], ["prom", "Promoters"], ["r1", "Return over 1 year"], ["name", "Name (A–Z)"]];
  var SHOWS = ["roce", "roe", "pe", "pb", "sg3", "pg3", "qsg", "opm", "de", "dy", "prom", "pl", "r1", "sales", "pat", "px"];
  function rowsNow() {
    var s = S(), out = d.rows.filter(function (r) { return match(r, s); });
    if (s.sort === "name") out.sort(function (a, b) { return s.desc ? b[0].localeCompare(a[0]) : a[0].localeCompare(b[0]); });
    else { var dir = s.desc ? -1 : 1; out.sort(function (a, b) { var x = v(a, s.sort), y = v(b, s.sort), nx = !isN(x), ny = !isN(y); if (nx || ny) return nx === ny ? 0 : nx ? 1 : -1; return dir * (x - y) || a[0].localeCompare(b[0]); }); }
    return out;
  }
  function nActive() { var s = S(), n = 0; ["sec", "de", "pl"].forEach(function (k) { if (s[k]) n++; }); ["size", "roce", "pe"].forEach(function (k) { if (s[k].length) n++; }); if (s.sg) n++; if (s.pr) n++; if (s.ex !== "all") n++; if (s.sme !== "all") n++; if (s.wl) n++; return n; }
  /* ---------- main screen ---------- */
  function list() {
    view = "list"; coIsin = null; var s = S(), m = meta;
    body().innerHTML = '<div class="alWrap"><div class="alMain" id="alMain"><div class="alHead"><button class="btn" id="alBk">' + icon("back") + 'Data</button>' +
      '<div class="alTT"><h1>All listed companies</h1><p class="muted">' + grp(d.rows.length, 0) + " companies on NSE &amp; BSE · Screener data, " + esc(m.date) + "</p></div>" +
      '<button class="btn alCcBtn" id="alCcOpen">' + icon("gear") + 'Control centre<span class="alBadge" id="alBadge"></span></button></div>' +
      '<div class="alSearch"><input id="alQ" class="dtIn" type="search" placeholder="Find a company, NSE or BSE code" value="' + esc(s.q) + '" autocomplete="off" autocorrect="off" spellcheck="false"></div>' +
      '<div class="alLook" id="alLook">' + [["list", "Companies"], ["sec", "Sectors"], ["size", "Size"], ["roce", "ROCE"]].map(function (x) { return '<button data-look="' + x[0] + '" class="' + (s.look === x[0] ? "on" : "") + '">' + x[1] + "</button>"; }).join("") + "</div>" +
      '<div class="alChips" id="alChips"></div><div id="alOut"></div></div>' +
      '<aside class="alCc" id="alCc"></aside><div class="alScrim" id="alScrim"></div></div>';
    $("#alBk").onclick = function () { tapSound(); view = "off"; DT.home(); };
    var qt; $("#alQ").oninput = function () { var val = this.value; clearTimeout(qt); qt = setTimeout(function () { S().q = val.trim(); save(); shown = 60; paint(); }, 160); };
    $$("[data-look]").forEach(function (b) { b.onclick = function () { tapSound(); S().look = b.dataset.look; save(); $$("[data-look]").forEach(function (x) { x.classList.toggle("on", x === b); }); shown = 60; paint(); }; });
    $("#alCcOpen").onclick = function () { tapSound(); $(".alWrap").classList.add("ccOn"); };
    $("#alScrim").onclick = function () { $(".alWrap").classList.remove("ccOn"); };
    cc(); paint();
  }
  function paint() { chips(); var s = S(); if (s.look === "list") listOut(); else overview(s.look); var b = $("#alBadge"), n = nActive(); if (b) { b.textContent = n || ""; b.classList.toggle("on", n > 0); } }
  /* the little summary line of what is switched on (each can be removed) */
  function chips() {
    var s = S(), c = [];
    if (s.sec) c.push(["sec", secName(s.sec) + (s.ind ? " › " + s.ind : "")]);
    s.size.forEach(function (k) { var b = SIZES.filter(function (x) { return x[0] === k; })[0]; c.push(["size:" + k, b[1] + " (" + b[4] + ")"]); });
    s.roce.forEach(function (k) { var b = ROCES.filter(function (x) { return x[0] === k; })[0]; c.push(["roce:" + k, "ROCE " + b[1]]); });
    s.pe.forEach(function (k) { var b = PES.filter(function (x) { return x[0] === k; })[0]; c.push(["pe:" + k, k === "no" ? b[1] : "P/E " + b[1]]); });
    if (s.sg) c.push(["sg", "Sales growth 3 yrs ≥ " + s.sg + "%"]);
    if (s.de) c.push(["de", s.de === "0" ? "Debt free" : "Debt / equity under " + s.de]);
    if (s.pl) c.push(["pl", s.pl === "0" ? "No pledged shares" : "Pledged under " + s.pl + "%"]);
    if (s.pr) c.push(["pr", "Promoters ≥ " + s.pr + "%"]);
    if (s.ex !== "all") c.push(["ex", s.ex === "nse" ? "On NSE" : "BSE only"]);
    if (s.sme !== "all") c.push(["sme", s.sme === "hide" ? "SME hidden" : "SME only"]);
    if (s.wl) c.push(["wl", "My Watchlist"]);
    var n = d.rows.filter(function (r) { return match(r, s); }).length;
    $("#alChips").innerHTML = '<span class="alCount"><b>' + grp(n, 0) + "</b> of " + grp(d.rows.length, 0) + "</span>" + c.map(function (x) { return '<button class="alChip" data-rm="' + esc(x[0]) + '">' + esc(x[1]) + icon("x") + "</button>"; }).join("") + (c.length ? '<button class="alClear" id="alClr">Clear all</button>' : "");
    $$("[data-rm]", $("#alChips")).forEach(function (b) { b.onclick = function () { tapSound(); var k = b.dataset.rm.split(":"), s = S();
      if (k[0] === "sec") { s.sec = ""; s.ind = ""; } else if (k.length === 2) s[k[0]] = s[k[0]].filter(function (x) { return x !== k[1]; });
      else if (k[0] === "ex" || k[0] === "sme") s[k[0]] = "all"; else if (k[0] === "wl") s.wl = false; else s[k[0]] = DEF[k[0]];
      save(); shown = 60; cc(); paint(); }; });
    var cl = $("#alClr"); if (cl) cl.onclick = function () { tapSound(); reset(); };
  }
  function reset() { var s = S(), keep = { look: s.look, sort: s.sort, desc: s.desc, show: s.show }; ST.data.al = JSON.parse(JSON.stringify(DEF)); for (var k in keep) ST.data.al[k] = keep[k]; save(); shown = 60; var q = $("#alQ"); if (q) q.value = ""; cc(); paint(); }
  function listOut() {
    var s = S(), rows = rowsNow(), out = $("#alOut");
    var cols = ["mc"]; if (s.sort !== "mc" && s.sort !== "name") cols.push(s.sort); s.show.forEach(function (k) { if (cols.indexOf(k) < 0 && cols.length < 3) cols.push(k); });
    if (!rows.length) { out.innerHTML = '<div class="alEmpty">' + icon("search") + "<b>No company matches.</b><p class=\"muted\">Loosen a setting in the Control centre, or tap Clear all.</p></div>"; return; }
    var h = '<div class="alSort muted">Sorted by ' + esc(sortName(s.sort)) + (s.sort === "name" ? "" : s.desc ? ", highest first" : ", lowest first") + "</div><div class=\"alList\" id=\"alList\">";
    h += rows.slice(0, shown).map(function (r) { return rowH(r, cols); }).join("") + "</div>";
    if (rows.length > shown) h += '<button class="btn alMore" id="alMore">Show more · ' + grp(rows.length - shown, 0) + " left</button>";
    out.innerHTML = h;
    $$(".alRow", out).forEach(function (el) { el.onclick = function () { tapSound(); company(el.dataset.i); }; });
    var mo = $("#alMore"); if (mo) { mo.onclick = function () { shown += 120; listOut(); };
      if ("IntersectionObserver" in window) { var io = new IntersectionObserver(function (en) { if (en[0].isIntersecting) { io.disconnect(); shown += 120; listOut(); } }, { rootMargin: "400px" }); io.observe(mo); } }
  }
  function sortName(k) { var x = SORTS.filter(function (y) { return y[0] === k; })[0]; return x ? x[1] : k; }
  function rowH(r, cols) {
    var sub = [r[2] ? "NSE " + r[2] : "BSE " + r[1], secName(r[6])].concat(v(r, "sme") === 1 ? ["SME"] : []);
    return '<button class="alRow" data-i="' + esc(r[3]) + '"' + wlA(r[0], r[2], r[3], r[1]) + '><span class="alNm"><b>' + esc(r[0]) + "</b><small>" + esc(sub.join(" · ")) + "</small></span>" +
      cols.map(function (k) { return '<span class="alV"><small>' + esc(K[k][2]) + "</small><b>" + F(r, k, true) + "</b></span>"; }).join("") + "</button>";
  }
  /* ---------- Look by: sectors / size / ROCE ---------- */
  function median(xs) { xs = xs.filter(isN).sort(function (a, b) { return a - b; }); if (!xs.length) return null; var m = xs.length >> 1; return xs.length % 2 ? xs[m] : (xs[m - 1] + xs[m]) / 2; }
  function sumMc(rs) { var t = 0; rs.forEach(function (r) { var m = v(r, "mc"); if (isN(m)) t += m; }); return t; }
  function tile(key, ic, name, sub, rs, on) {
    return '<button class="alTile' + (on ? " on" : "") + '" data-k="' + esc(key) + '"><span class="alTi">' + icon(ic) + '</span><span class="alTx"><b>' + esc(name) + "</b>" + (sub ? "<small>" + esc(sub) + "</small>" : "") + '</span><span class="alTn"><b>' + grp(rs.length, 0) + "</b><small>" + (rs.length === 1 ? "company" : "companies") + "</small></span>" +
      '<span class="alTs"><span><small>Total market cap</small>' + cr(sumMc(rs), true) + '</span><span><small>Middle ROCE</small>' + fmt(median(rs.map(function (r) { return v(r, "roce"); })), "%") + "</span></span></button>";
  }
  function overview(by) {
    var s = S(), out = $("#alOut"), h = "";
    if (by === "sec") {
      var base = d.rows.filter(function (r) { return match(r, s, "sec"); });
      h = '<p class="alHint muted">Tap a sector to see its companies. Numbers follow your Control centre settings. Middle ROCE = the ROCE of the company in the middle when they are put in order.</p><div class="alTiles">' + d.sectors.map(function (x) { var rs = base.filter(function (r) { return r[6] === x.id; }); return rs.length ? tile("sec:" + x.id, x.icon, x.name, "", rs, s.sec === x.id) : ""; }).join("") + "</div>";
    } else if (by === "size") {
      var b2 = d.rows.filter(function (r) { return match(r, s, "size"); });
      h = '<p class="alHint muted">Size = market cap in ₹ (our groups, not SEBI\'s large/mid/small list). Tap one to see its companies.</p><div class="alTiles">' + SIZES.map(function (x) { var rs = b2.filter(function (r) { return sizeOf(r) === x[0]; }); return tile("size:" + x[0], "cube", x[1], x[4], rs, s.size.indexOf(x[0]) >= 0); }).join("") + "</div>";
    } else {
      var b3 = d.rows.filter(function (r) { return match(r, s, "roce"); }), nov = b3.filter(function (r) { return !isN(v(r, "roce")); }).length;
      h = '<p class="alHint muted">ROCE = return on capital employed, last full year. Tap a group to see its companies.' + (nov ? " " + grp(nov, 0) + " companies have no ROCE on Screener." : "") + '</p><div class="alTiles">' + ROCES.map(function (x) { var rs = b3.filter(function (r) { return inB(v(r, "roce"), x); }); return tile("roce:" + x[0], "up", "ROCE " + x[1], "", rs, s.roce.indexOf(x[0]) >= 0); }).join("") + "</div>";
    }
    out.innerHTML = h;
    $$(".alTile", out).forEach(function (t) { t.onclick = function () { tapSound(); var k = t.dataset.k.split(":"), s = S();
      if (k[0] === "sec") { s.sec = k[1]; s.ind = ""; } else s[k[0]] = [k[1]];
      s.look = "list"; save(); shown = 60; $$("[data-look]").forEach(function (x) { x.classList.toggle("on", x.dataset.look === "list"); }); cc(); paint(); $("#alMain").scrollTop = 0; }; });
  }
  /* ---------- Control centre ---------- */
  function seg(key, opts, multi) {
    var s = S(), cur = s[key];
    return '<div class="alSeg' + (multi ? " multi" : "") + '" data-seg="' + key + '">' + opts.map(function (o) { var on = multi ? cur.indexOf(o[0]) >= 0 : String(cur) === String(o[0]); return '<button data-v="' + esc(o[0]) + '" class="' + (on ? "on" : "") + '">' + esc(o[1]) + "</button>"; }).join("") + "</div>";
  }
  function sec(title, inner, note) { return '<section class="alCs"><h3>' + esc(title) + "</h3>" + inner + (note ? '<p class="alNote muted">' + note + "</p>" : "") + "</section>"; }
  function cc() {
    var s = S(), el = $("#alCc"); if (!el) return;
    var inds = {}; if (s.sec) d.rows.forEach(function (r) { if (r[6] === s.sec && r[5]) inds[r[5]] = 1; });
    el.innerHTML = '<div class="alCcHead"><b>Control centre</b><button class="alCcX" id="alCcX" aria-label="Close">' + icon("x") + "</button></div>" +
      sec("Sort by", '<div class="alSortRow"><select id="alSortSel" class="dtIn">' + SORTS.map(function (x) { return '<option value="' + x[0] + '"' + (x[0] === s.sort ? " selected" : "") + ">" + esc(x[1]) + "</option>"; }).join("") + '</select><button class="btn" id="alDir">' + (s.sort === "name" ? (s.desc ? "Z → A" : "A → Z") : s.desc ? "High → low" : "Low → high") + "</button></div>") +
      sec("Sector", '<select id="alSec" class="dtIn"><option value="">All sectors</option>' + d.sectors.map(function (x) { return '<option value="' + x.id + '"' + (x.id === s.sec ? " selected" : "") + ">" + esc(x.name) + "</option>"; }).join("") + "</select>" +
        (s.sec ? '<select id="alInd" class="dtIn" style="margin-top:8px"><option value="">All industries in it</option>' + Object.keys(inds).sort().map(function (x) { return "<option" + (x === s.ind ? " selected" : "") + ">" + esc(x) + "</option>"; }).join("") + "</select>" : "")) +
      sec("Size (market cap)", seg("size", SIZES.map(function (x) { return [x[0], x[1] + " · " + x[4]]; }), true), "Pick one or more. Our groups by ₹ market cap.") +
      sec("ROCE (last year)", seg("roce", ROCES.map(function (x) { return [x[0], x[1]]; }), true)) +
      sec("Sales growth, 3 years", seg("sg", [[0, "Any"], [10, "10%+"], [15, "15%+"], [20, "20%+"], [30, "30%+"]])) +
      sec("P/E", seg("pe", PES.map(function (x) { return [x[0], x[1]]; }), true)) +
      sec("Debt", seg("de", [["", "Any"], ["0", "Debt free"], ["0.5", "D/E under 0.5"], ["1", "D/E under 1"]])) +
      sec("Promoter pledge", seg("pl", [["", "Any"], ["0", "None pledged"], ["5", "Under 5%"]])) +
      sec("Promoter holding", seg("pr", [[0, "Any"], [50, "50%+"], [70, "70%+"]])) +
      sec("Exchange", seg("ex", [["all", "All"], ["nse", "On NSE"], ["bse", "BSE only"]])) +
      sec("SME companies", seg("sme", [["all", "Show"], ["hide", "Hide"], ["only", "Only SME"]]), "SME = small companies on the NSE Emerge / BSE SME platforms.") +
      sec("Watchlist", seg("wl", [[false, "All companies"], [true, "Only my Watchlist"]])) +
      sec("Show on each row", '<div class="alSeg multi" id="alShow">' + SHOWS.map(function (k) { return '<button data-sh="' + k + '" class="' + (s.show.indexOf(k) >= 0 ? "on" : "") + '">' + esc(K[k][2]) + "</button>"; }).join("") + "</div>", "Market cap is always shown. Pick up to 2 more.") +
      '<button class="btn alReset" id="alReset">' + icon("x") + "Reset everything</button>" +
      '<p class="alNote muted">A company with no value for a setting you switched on is hidden while it is on. Groups include the lower number, not the upper one (ROCE 10 – 15% = 10% up to just under 15%).</p>';
    $("#alCcX").onclick = function () { $(".alWrap").classList.remove("ccOn"); };
    $("#alSortSel").onchange = function () { var s = S(); s.sort = this.value; s.desc = !(s.sort === "pe" || s.sort === "pb" || s.sort === "de" || s.sort === "name"); save(); shown = 60; cc(); paint(); };
    $("#alDir").onclick = function () { var s = S(); s.desc = !s.desc; save(); shown = 60; cc(); paint(); };
    $("#alSec").onchange = function () { var s = S(); s.sec = this.value; s.ind = ""; save(); shown = 60; cc(); paint(); };
    var ind = $("#alInd"); if (ind) ind.onchange = function () { S().ind = this.value; save(); shown = 60; paint(); };
    $$("[data-seg]", el).forEach(function (g) { var key = g.dataset.seg, multi = g.classList.contains("multi");
      $$("button", g).forEach(function (b) { b.onclick = function () { tapSound(); var s = S(), val = b.dataset.v;
        if (multi) { var i = s[key].indexOf(val); if (i >= 0) s[key].splice(i, 1); else s[key].push(val); }
        else s[key] = key === "sg" || key === "pr" ? +val : key === "wl" ? val === "true" : val;
        save(); shown = 60; cc(); paint(); }; }); });
    $$("[data-sh]", el).forEach(function (b) { b.onclick = function () { tapSound(); var s = S(), k = b.dataset.sh, i = s.show.indexOf(k); if (i >= 0) s.show.splice(i, 1); else { s.show.push(k); if (s.show.length > 2) s.show.shift(); } save(); cc(); paint(); }; });
    $("#alReset").onclick = function () { tapSound(); ST.data.al = JSON.parse(JSON.stringify(DEF)); save(); shown = 60; var q = $("#alQ"); if (q) q.value = ""; $$("[data-look]").forEach(function (x) { x.classList.toggle("on", x.dataset.look === "list"); }); cc(); paint(); toast("Everything reset"); };
  }
  /* ---------- company page ---------- */
  function pctRank(r, k) { // share of companies in the same sector with a LOWER value (exact count)
    var x = v(r, k); if (!isN(x)) return null; var n = 0, lo = 0;
    d.rows.forEach(function (o) { if (o[6] !== r[6]) return; var y = v(o, k); if (!isN(y)) return; n++; if (y < x) lo++; });
    return n > 1 ? { p: Math.round(lo / (n - 1) * 100), n: n } : null;
  }
  function card(title, keys, r, note) {
    var rows = keys.filter(function (k) { return IX[k] != null; }).map(function (k) { return '<div class="alKV"><span>' + esc(K[k][2]) + "</span><b>" + F(r, k) + "</b></div>"; }).join("");
    return '<section class="alCard"><h3>' + esc(title) + "</h3>" + rows + (note ? '<p class="alNote muted">' + note + "</p>" : "") + "</section>";
  }
  function company(isin) {
    var r = d.by[isin]; if (!r) { list(); return; }
    view = "co"; coIsin = isin; var nse = r[2], bse = r[1], fin = r[6] === "fin";
    var chain = null; if (nse && typeof D !== "undefined") Object.keys(D).some(function (c) { var n = D[c].nodes.filter(function (x) { return x.nse === nse; })[0]; if (n) { chain = [c, n.id]; return true; } });
    var scr = "https://www.screener.in/company/" + encodeURIComponent(nse || bse) + "/consolidated/";
    var pos = [["mc", "Market cap"], ["roce", "ROCE"], ["sg3", "Sales growth, 3 yrs"], ["pe", "P/E"], ["de", "Debt / equity"]].map(function (x) { var p = pctRank(r, x[0]); if (!p) return "";
      return '<div class="alPos"><span>' + esc(x[1]) + '</span><span class="alBar"><i style="left:' + p.p + '%"></i></span><b>' + F(r, x[0]) + "</b><small>higher than " + p.p + "% of the sector</small></div>"; }).join("");
    var nIn = d.rows.filter(function (o) { return o[6] === r[6]; }).length;
    var h = '<div class="scroll alCo"><div class="alCoTop"><button class="btn" id="alBk2">' + icon("back") + "All companies</button>" + WL.btn(r[0], nse, r[3], bse) +
      '<a class="btn acc" href="' + scr + '" target="_blank" rel="noopener">' + icon("share") + "Open on Screener ↗</a>" + (chain ? '<button class="btn" id="alCh">' + icon("link") + "See in its chain</button>" : "") + "</div>" +
      '<div class="alCoHead"><span class="alTi">' + icon(secIcon(r[6])) + '</span><div><h1>' + esc(r[0]) + "</h1><p class=\"muted\">" + esc(secName(r[6])) + (r[5] ? " › " + esc(r[5]) : "") + (v(r, "sme") === 1 ? " · SME" : "") + "<br>" +
      [nse && "NSE: " + nse, bse && "BSE: " + bse, "ISIN: " + r[3]].filter(Boolean).map(esc).join(" · ") + '</p></div><div class="alBig"><small>Market cap</small><b>' + F(r, "mc", true) + "</b><small>Share price " + F(r, "px") + "</small></div></div>" +
      '<div class="alCards">' +
      card("Size", ["sales", "pat", "opm", "nsh"], r) +
      card("Quality", ["roce", "roe", "roce5", "roe5", "pio"], r, fin ? "For banks and finance companies, ROE is the main one to look at." : "") +
      card("Growth", ["sg3", "sg5", "pg3", "pg5"], r) +
      card("Latest quarter", ["lrd", "sq", "pq", "qsg", "qpg"], r) +
      card("Price vs earnings", ["pe", "ipe", "hpe5", "pb", "ev", "dy"], r) +
      card("Safety", ["debt", "de", "icr", "cur", "pl"], r) +
      card("Who owns it", ["prom", "dprom", "fii", "dii", "pub"], r) +
      card("Share price", ["r1", "r3", "r5"], r) + "</div>" +
      (pos ? '<section class="alCard alWide"><h3>Within its sector · ' + esc(secName(r[6])) + " · " + grp(nIn, 0) + " companies</h3>" + pos + '<p class="alNote muted">Dot = where this company sits among sector companies that have a value (left = lowest, right = highest).</p></section>' : "") +
      '<section class="alCard alWide"><button class="alAllBtn" id="alAll">' + icon("list") + "<span><b>All numbers</b><small>" + grp(meta.columns, 0) + " Screener columns for this company</small></span>" + icon("down") + '</button><div id="alAllBox"></div></section>' +
      '<p class="small muted alFoot">Numbers exactly as downloaded from Screener.in on ' + esc(meta.date) + " (" + esc(meta.quarter) + "). Money in ₹ crore. “–” = Screener has no value. Facts only — not advice.</p></div>";
    body().innerHTML = h; body().firstChild.scrollTop = 0;
    $("#alBk2").onclick = function () { tapSound(); list(); };
    var ch = $("#alCh"); if (ch) ch.onclick = function () { openChain(chain[0], chain[1]); };
    $("#alAll").onclick = function () { tapSound(); var box = $("#alAllBox"), btn = this; if (box.innerHTML) { box.innerHTML = ""; btn.classList.remove("on"); return; } btn.classList.add("on");
      box.innerHTML = '<div class="dtLoad" style="min-height:120px"><div class="spin"></div><p class="muted">Opening all numbers… (first time only)</p></div>';
      loadFull().then(function (f) { if (coIsin !== isin) return; allNums(f, isin, 0); }).catch(function (e) { box.innerHTML = '<p class="muted">' + esc(e.message) + "</p>"; }); };
  }
  function allNums(f, isin, t) {
    var r = f.by[isin], box = $("#alAllBox"); if (!r || !box) return; var off = f.id_cols.length;
    var nf = function (x, c) { if (x == null || x === "") return '<span class="muted">–</span>'; if (typeof x !== "number") return esc(x); var a = Math.abs(x); var s = a >= 1000 ? grp(Math.round(x), 0) : grp(x, a >= 100 ? 1 : 2); return c.u === "%" ? s + "%" : s; };
    var g = f.groups[t];
    box.innerHTML = '<div class="alTabs">' + f.groups.map(function (x, i) { return '<button data-at="' + i + '" class="' + (i === t ? "on" : "") + '">' + esc(x[0]) + "</button>"; }).join("") + "</div>" +
      g[1].map(function (p) { var items = p[1].filter(function (i) { return f.empty.indexOf(f.cols[i].n) < 0; }); return (g[1].length > 1 ? '<h4 class="muted">' + esc(p[0]) + "</h4>" : "") + '<div class="dtKV">' + items.map(function (i) { var c = f.cols[i]; return "<div><span>" + esc(c.n) + "</span><b>" + nf(r[off + i], c) + "</b></div>"; }).join("") + "</div>"; }).join("") +
      '<p class="alNote muted">Screener’s own column names and tabs. Money in ₹ crore; % where Screener gives a percent.</p>';
    $$("[data-at]", box).forEach(function (b) { b.onclick = function () { tapSound(); allNums(f, isin, +b.dataset.at); }; });
  }
  /* Screener numbers for other screens (Deep report peers): isins -> {isin: {n, nse, bse, ind, <key>: value}}. Does not change this screen. */
  function nums(isins, keys) {
    var m = (window.SC_DATASETS || []).filter(function (x) { return x.kind === "all"; })[0];
    if (!m || !LOCK.unlocked()) return Promise.resolve({});
    return load(m).then(function (x) {
      var ix = {}, off = x.id_cols.length; keys.forEach(function (k) { x.cols.forEach(function (c, j) { if (K[k] && c.n === K[k][0]) ix[k] = off + j; }); });
      var o = {}; isins.forEach(function (i) { var r = x.by[i]; if (!r) return; var e = { n: r[0], bse: r[1], nse: r[2], ind: r[5] }; keys.forEach(function (k) { e[k] = ix[k] == null ? null : r[ix[k]]; }); o[i] = e; });
      return o;
    }).catch(function () { return {}; });
  }
  /* Valuation lab (Learn): search every listed company (light file) and read the numbers a valuation needs (-full file).
     Locked like the rest of the data; numbers are Screener's own. */
  var VF = null, VFP = null;
  function allMeta() { return (window.SC_DATASETS || []).filter(function (x) { return x.kind === "all"; })[0]; }
  function vSearch(q) {
    var m = allMeta(); if (!m || !LOCK.unlocked()) return Promise.resolve(null);
    return load(m).then(function (x) { q = (q || "").trim().toLowerCase(); if (!q) return []; var a = [], b = [];
      x.rows.forEach(function (r) { var n = (r[0] || "").toLowerCase(), c = (r[2] || "").toLowerCase(), z = (r[1] || "").toLowerCase();
        if (c === q || n === q || z === q) a.unshift(r); else if (n.indexOf(q) === 0 || c.indexOf(q) === 0) a.push(r); else if (n.indexOf(q) > 0) b.push(r); });
      return a.concat(b).slice(0, 8).map(function (r) { return { isin: r[3], n: r[0], nse: r[2], bse: r[1] }; }); });
  }
  function vFull(isin, names) {
    var m = allMeta(); if (!m || !LOCK.unlocked()) return Promise.resolve(null);
    var p = full && meta && meta.id === m.id ? Promise.resolve(full) : VF ? Promise.resolve(VF) : VFP || (VFP = fetch(m.full).then(function (r) { if (!r.ok) throw new Error("Could not download the numbers"); return r.arrayBuffer(); }).then(unz)
      .then(function (x) { x.by = {}; x.rows.forEach(function (r) { x.by[r[3]] = r; }); VF = x; return x; }).catch(function (e) { VFP = null; throw e; }));
    return p.then(function (x) { var r = x.by[isin]; if (!r) return null; var off = x.id_cols.length, o = { n: r[0], bse: r[1], nse: r[2], isin: isin, date: m.date, quarter: m.quarter };
      names.forEach(function (nm) { var j = -1; x.cols.forEach(function (c, k) { if (c.n === nm) j = k; }); o[nm] = j < 0 ? null : r[off + j]; }); return o; });
  }
  function render() { if (!d) { DT.home(); return; } if (view === "co" && coIsin) company(coIsin); else list(); }
  return { open: open, render: render, active: function () { return !!d && (view === "list" || view === "co"); }, off: function () { view = "off"; },
    row: function (isin) { return d && d.by[isin] ? d.by[isin] : null; }, nums: nums, vSearch: vSearch, vFull: vFull, fmt: function (x, k) { return fmt(x, K[k][1], true); } };
})();
