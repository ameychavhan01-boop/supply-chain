/* ================= TECHNICALS (Amey, 9 Dec 2026) =================
   5-minute candles of the F&O stocks + Nifty 50 + Nifty Bank (from Zerodha), kept ONLY on this iPad
   (IndexedDB "eqTech"). The chart data NEVER goes to GitHub: Amey gets a private .eqt file in chat, saves it to
   Files and taps "Import data". Importing again (updates) merges by time: a candle that is already saved is
   replaced, never doubled. Charts: 5m / 15m / 1h (15m and 1h are built from the 5m candles, counted from
   9:15 AM each day), RSI 14 (Wilder) under the chart, 12-hour AM/PM times. No backtest yet (Amey: wait).
   File = "EQT1" + gzip( uint32 header length + header JSON + pad to 4 + per symbol 6 Int32 columns:
   t unix minutes (first absolute, then differences), c paise (same), o/h/l = minus close, v volume ). */
var TC = (function () {
  ST.tech = ST.tech || {};
  var S = ST.tech; if (!S.sym) S.sym = "NIFTY50"; if (!S.tf) S.tf = 5;
  var DB = null, INFO = null, REC = null, SER = null, RS = null, q = "", busy = false, loadId = 0, checked = false;
  var UP = "#B9F12F", DN = "#FF5A5F", IST = 330, OPEN = 555; // 9:15 AM = minute 555 of the day
  var TF = [[5, "5m"], [15, "15m"], [60, "1h"]];
  var MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"], WD = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  /* ---------- time + number words ---------- */
  function lt(t) { return new Date((t + IST) * 60000); } // read with getUTC* = India time on any iPad
  function hm(t) { var d = lt(t), h = d.getUTCHours(), m = d.getUTCMinutes(); return (h % 12 || 12) + ":" + (m < 10 ? "0" : "") + m + " " + (h < 12 ? "AM" : "PM"); }
  function dm(t) { var d = lt(t); return d.getUTCDate() + " " + MON[d.getUTCMonth()]; }
  function dfull(t) { var d = lt(t); return WD[d.getUTCDay()] + ", " + d.getUTCDate() + " " + MON[d.getUTCMonth()] + " " + d.getUTCFullYear(); }
  function dayOf(t) { return Math.floor((t + IST) / 1440); }
  function iso2txt(s) { var p = String(s || "").split("-"); return p.length === 3 ? +p[2] + " " + MON[+p[1] - 1] + " " + p[0] : s; }
  function px(p) { return (p / 100).toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 }); }
  function vol(v) { return v >= 1e7 ? (v / 1e7).toFixed(2) + " Cr" : v >= 1e5 ? (v / 1e5).toFixed(2) + " L" : v >= 1e3 ? (v / 1e3).toFixed(1) + " K" : String(v); }
  function pct(a, b) { return b ? (a - b) / b * 100 : 0; }
  function sgn(x, d) { return (x > 0 ? "+" : x < 0 ? "−" : "") + Math.abs(x).toFixed(d == null ? 2 : d); }

  /* ---------- storage on this iPad (IndexedDB) ---------- */
  function idb() {
    if (DB) return Promise.resolve(DB);
    return new Promise(function (res, rej) {
      if (!window.indexedDB) { rej(new Error("This browser cannot keep chart data")); return; }
      var r = indexedDB.open("eqTech", 1);
      r.onupgradeneeded = function () { var d = r.result; if (!d.objectStoreNames.contains("sym")) d.createObjectStore("sym", { keyPath: "s" }); if (!d.objectStoreNames.contains("meta")) d.createObjectStore("meta"); };
      r.onsuccess = function () { DB = r.result; DB.onversionchange = function () { DB.close(); DB = null; }; res(DB); };
      r.onerror = function () { rej(r.error || new Error("Could not open chart storage")); };
    });
  }
  function rq(r) { return new Promise(function (res, rej) { r.onsuccess = function () { res(r.result); }; r.onerror = function () { rej(r.error); }; }); }
  function getInfo() { return idb().then(function (d) { return rq(d.transaction("meta").objectStore("meta").get("info")); }).then(function (x) { INFO = x || null; return INFO; }); }
  function getSym(s) { return idb().then(function (d) { return rq(d.transaction("sym").objectStore("sym").get(s)); }); }

  /* ---------- read a chart file ---------- */
  function readFile(f) {
    if (f.arrayBuffer) return f.arrayBuffer();
    return new Promise(function (res, rej) { var fr = new FileReader(); fr.onload = function () { res(fr.result); }; fr.onerror = function () { rej(fr.error); }; fr.readAsArrayBuffer(f); });
  }
  function gunzip(buf) {
    if (typeof DecompressionStream === "undefined") return Promise.reject(new Error("Please update iPadOS — this iPad cannot open the chart file yet"));
    return new Response(new Blob([buf]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer();
  }
  function decode(ab) {
    var dv = new DataView(ab), hl = dv.getUint32(0, true), head = JSON.parse(new TextDecoder().decode(new Uint8Array(ab, 4, hl)));
    var off = 4 + hl; while (off % 4) off++;
    if (!head || head.v !== 1 || head.tf !== 5 || !head.syms) throw new Error("Unknown chart file version");
    var recs = head.syms.map(function (m) {
      var n = m.c; if (off + n * 24 > ab.byteLength) throw new Error("The chart file is damaged (cut short)");
      function col() { var a = new Int32Array(ab, off, n); off += n * 4; return a; }
      var t = col(), c = col(), o = col(), h = col(), l = col(), v = col();
      var R = { s: m.s, n: m.n || m.s, k: m.k || "s", i: m.i || "", t: new Int32Array(n), o: new Int32Array(n), h: new Int32Array(n), l: new Int32Array(n), c: new Int32Array(n), v: new Int32Array(n) };
      var pt = 0, pc = 0;
      for (var i = 0; i < n; i++) {
        pt = i ? pt + t[i] : t[i]; pc = i ? pc + c[i] : c[i];
        if (i && pt <= R.t[i - 1]) throw new Error("The chart file is damaged (" + m.s + ")");
        R.t[i] = pt; R.c[i] = pc; R.o[i] = pc + o[i]; R.h[i] = pc + h[i]; R.l[i] = pc + l[i]; R.v[i] = v[i];
      }
      return R;
    });
    if (off !== ab.byteLength) throw new Error("The chart file is damaged (extra bytes)");
    return { head: head, recs: recs };
  }
  var K6 = ["t", "o", "h", "l", "c", "v"];
  function merge(a, b) { // a = saved, b = new file; same time = the new candle wins (no duplicates ever)
    if (!a || !a.t || !a.t.length) return { r: b, add: b.t.length };
    var na = a.t.length, nb = b.t.length, i = 0, j = 0, k = 0, add = 0, R = {}, x, src, ix;
    K6.forEach(function (key) { R[key] = new Int32Array(na + nb); });
    while (i < na || j < nb) {
      if (j >= nb || (i < na && a.t[i] < b.t[j])) { src = a; ix = i++; }
      else if (i >= na || b.t[j] < a.t[i]) { src = b; ix = j++; add++; }
      else { src = b; ix = j++; i++; }
      for (x = 0; x < 6; x++) R[K6[x]][k] = src[K6[x]][ix];
      k++;
    }
    var out = { s: b.s, n: b.n || a.n, k: b.k || a.k, i: b.i || a.i || "" };
    K6.forEach(function (key) { out[key] = R[key].slice(0, k); });
    return { r: out, add: add };
  }
  function summary(r) { // what the stock list needs without loading every chart
    var n = r.t.length, last = r.t[n - 1], d = dayOf(last), pc = null;
    for (var i = n - 1; i >= 0; i--) if (dayOf(r.t[i]) !== d) { pc = r.c[i]; break; }
    return { s: r.s, n: r.n, k: r.k, i: r.i, c: n, a: r.t[0], b: last, lc: r.c[n - 1], pc: pc };
  }
  function importFile(f) {
    if (busy) return; busy = true; status("Opening the file…");
    var name = f.name || "chart file";
    readFile(f).then(function (buf) {
      var u = new Uint8Array(buf, 0, Math.min(4, buf.byteLength));
      if (String.fromCharCode.apply(null, u) !== "EQT1") throw new Error("This is not an EQ chart file");
      status("Unpacking…"); return gunzip(buf.slice(4));
    }).then(function (ab) {
      var D = decode(ab); status("Saving 0 of " + D.recs.length + "…");
      return idb().then(function (d) {
        return new Promise(function (res, rej) {
          var tx = d.transaction(["sym", "meta"], "readwrite"), st = tx.objectStore("sym"), mt = tx.objectStore("meta"), info = null, added = 0, done = 0;
          var mg = mt.get("info"); mg.onsuccess = function () { info = mg.result || { syms: {}, files: [] }; };
          D.recs.forEach(function (r) {
            var g = st.get(r.s);
            g.onsuccess = function () {
              var m = merge(g.result, r); added += m.add; st.put(m.r); info.syms[r.s] = summary(m.r); done++;
              if (done % 20 === 0) status("Saving " + done + " of " + D.recs.length + "…");
              if (done === D.recs.length) {
                info.files.push({ name: name, made: D.head.made, from: D.head.from, to: D.head.to, n: D.recs.length, add: added, at: Date.now() });
                info.updated = Date.now(); mt.put(info, "info");
              }
            };
          });
          tx.oncomplete = function () { res({ info: info, added: added, n: D.recs.length }); };
          tx.onerror = tx.onabort = function () { rej(tx.error || new Error("Could not save the charts (is the iPad storage full?)")); };
        });
      });
    }).then(function (R) {
      busy = false; INFO = R.info; REC = null;
      try { if (navigator.storage && navigator.storage.persist) navigator.storage.persist(); } catch (e) {}
      beep(990, 0.08, "sine", 0.04);
      toast(R.added ? "Charts saved: " + R.added.toLocaleString("en-IN") + " new candles" : "Charts are already up to date");
      render();
    }).catch(function (e) { busy = false; status(""); toast((e && e.message) || "Import failed"); render(); });
  }
  function status(t) { var e = $("#tcSt"); if (e) { e.textContent = t; e.classList.toggle("on", !!t); } }
  function pick() {
    var inp = document.createElement("input"); inp.type = "file"; inp.style.display = "none";
    inp.onchange = function () { var f = inp.files && inp.files[0]; inp.remove(); if (f) importFile(f); };
    document.body.appendChild(inp); inp.click();
  }
  function wipe() {
    return idb().then(function (d) { return new Promise(function (res, rej) { var tx = d.transaction(["sym", "meta"], "readwrite"); tx.objectStore("sym").clear(); tx.objectStore("meta").clear(); tx.oncomplete = res; tx.onerror = function () { rej(tx.error); }; }); })
      .then(function () { INFO = null; REC = null; SER = null; closeModal(); toast("Chart data removed from this iPad"); render(); });
  }

  /* ---------- candles for a timeframe (15m / 1h built from 5m, counted from 9:15 AM) ---------- */
  function series(r, tf) {
    var n = r.t.length;
    if (tf === 5) return { t: r.t, o: r.o, h: r.h, l: r.l, c: r.c, v: r.v, n: n };
    var T = [], O = [], H = [], L = [], C = [], V = [], cur = null;
    for (var i = 0; i < n; i++) {
      var loc = r.t[i] + IST, day = Math.floor(loc / 1440), m = loc - day * 1440;
      var b = day * 1440 + OPEN + Math.floor((m - OPEN) / tf) * tf - IST;
      if (b !== cur) { cur = b; T.push(b); O.push(r.o[i]); H.push(r.h[i]); L.push(r.l[i]); C.push(r.c[i]); V.push(r.v[i]); }
      else { var k = T.length - 1; if (r.h[i] > H[k]) H[k] = r.h[i]; if (r.l[i] < L[k]) L[k] = r.l[i]; C[k] = r.c[i]; V[k] += r.v[i]; }
    }
    return { t: T, o: O, h: H, l: L, c: C, v: V, n: T.length };
  }
  function rsi(c, p) { // Wilder's RSI
    var n = c.length, out = new Float64Array(n), i, d, g = 0, l = 0;
    for (i = 0; i < n; i++) out[i] = NaN;
    if (n <= p) return out;
    function val() { return l === 0 ? (g === 0 ? 50 : 100) : 100 - 100 / (1 + g / l); }
    for (i = 1; i <= p; i++) { d = c[i] - c[i - 1]; if (d > 0) g += d; else l -= d; }
    g /= p; l /= p; out[p] = val();
    for (i = p + 1; i < n; i++) { d = c[i] - c[i - 1]; g = (g * (p - 1) + (d > 0 ? d : 0)) / p; l = (l * (p - 1) + (d < 0 ? -d : 0)) / p; out[i] = val(); }
    return out;
  }

  /* ---------- screen ---------- */
  function list() { return INFO ? Object.keys(INFO.syms).map(function (k) { return INFO.syms[k]; }) : []; }
  function watched(s) { return (ST.watch || []).some(function (w) { return w.nse === s.s || (s.i && w.isin === s.i); }); }
  function sorted() {
    return list().sort(function (a, b) {
      var ra = a.k === "i" ? 0 : watched(a) ? 1 : 2, rb = b.k === "i" ? 0 : watched(b) ? 1 : 2;
      return ra - rb || (a.k === "i" && b.k === "i" ? (a.s === "NIFTY50" ? -1 : 1) : a.s < b.s ? -1 : a.s > b.s ? 1 : 0);
    });
  }
  function row(s) {
    var ch = s.pc != null ? pct(s.lc, s.pc) : null, w = s.k !== "i" && watched(s);
    return '<button class="tcR' + (s.s === S.sym ? " on" : "") + '" data-s="' + esc(s.s) + '"' + (s.k === "i" ? "" : wlA(s.n, s.s, s.i)) + '><span class="tcRn"><b>' + esc(s.s) + (w ? '<i class="tcW">' + icon("star") + "</i>" : "") + "</b><small>" + esc(s.n) + '</small></span><span class="tcRp"><b>' + px(s.lc) + "</b>" + (ch == null ? "" : '<em class="' + (ch >= 0 ? "up" : "dn") + '">' + sgn(ch) + "%</em>") + "</span></button>";
  }
  function rows() {
    var ql = q.trim().toLowerCase(), L = sorted().filter(function (s) { return !ql || s.s.toLowerCase().indexOf(ql) >= 0 || String(s.n).toLowerCase().indexOf(ql) >= 0; });
    return L.length ? L.map(row).join("") : '<p class="tcNo">Nothing found</p>';
  }
  function range() {
    var L = list(); if (!L.length) return "";
    var a = Math.min.apply(null, L.map(function (s) { return s.a; })), b = Math.max.apply(null, L.map(function (s) { return s.b; }));
    return dm(a) + " – " + dm(b) + " " + lt(b).getUTCFullYear();
  }
  function render() {
    var B = $("#techBody"); if (!B) return;
    if (!checked) { B.innerHTML = '<div class="tcWrap"></div>'; getInfo().then(function () { checked = true; render(); }, function () { checked = true; render(); }); return; }
    if (!INFO) {
      B.innerHTML = '<div class="tcWrap"><div id="tcSt" class="tcSt"></div><div class="tcEmpty">' + icon("candle") + "<b>No chart data on this iPad yet</b>" +
        '<ol><li>Save the chart file from chat to Files</li><li>Tap Import data</li><li>Pick the file</li></ol><button class="btn acc" id="tcImp">' + icon("down") + "Import data</button></div></div>";
      $("#tcImp").onclick = function () { tapSound(); pick(); };
      return;
    }
    if (!INFO.syms[S.sym]) S.sym = INFO.syms.NIFTY50 ? "NIFTY50" : sorted()[0].s;
    var tf = TF.map(function (x) { return '<button data-tf="' + x[0] + '" class="' + (S.tf === x[0] ? "on" : "") + '">' + x[1] + "</button>"; }).join("");
    B.innerHTML = '<div class="tcWrap tcHas">' +
      '<aside class="tcSide" id="tcSide"><div class="tcSh"><h1>Technicals</h1><button class="tcIc" id="tcInfo" aria-label="Chart data">' + icon("info") + '</button><button class="tcIc" id="tcImp" aria-label="Import data">' + icon("down") + "</button></div>" +
      '<input id="tcQ" type="search" autocomplete="off" placeholder="Search stock" value="' + esc(q) + '"><div class="tcL" id="tcL">' + rows() + "</div>" +
      '<div class="tcFoot">' + list().length + " charts · " + range() + "</div></aside>" +
      '<section class="tcMain"><div class="tcHd"><button class="tcLB" id="tcLB">' + icon("list") + "Stocks</button>" +
      '<div class="tcNm" id="tcNm"></div><div class="tcTf" id="tcTf">' + tf + "</div></div>" +
      '<div class="tcChart" id="tcChart"><canvas id="tcCv"></canvas><div class="tcRd" id="tcRd"></div></div></section>' +
      '<div id="tcSt" class="tcSt"></div></div>';
    $("#tcImp").onclick = function () { tapSound(); pick(); };
    $("#tcInfo").onclick = function () { tapSound(); infoSheet(); };
    $("#tcLB").onclick = function () { tapSound(); $("#tcSide").classList.toggle("open"); };
    $("#tcQ").oninput = function () { q = this.value; $("#tcL").innerHTML = rows(); };
    $("#tcL").onclick = function (ev) {
      var b = ev.target.closest && ev.target.closest(".tcR"); if (!b || (WL.recent && WL.recent())) return;
      tapSound(); S.sym = b.dataset.s; save(); $$(".tcR", $("#tcL")).forEach(function (x) { x.classList.toggle("on", x === b); }); $("#tcSide").classList.remove("open"); load();
    };
    $$("#tcTf button").forEach(function (b) { b.onclick = function () { tapSound(); S.tf = +b.dataset.tf; save(); $$("#tcTf button").forEach(function (x) { x.classList.toggle("on", x === b); }); build(true); }; });
    var on = $(".tcR.on", $("#tcL")); if (on && on.scrollIntoView) on.scrollIntoView({ block: "nearest" });
    CH.attach($("#tcChart"));
    load();
  }
  function load() {
    var id = ++loadId, s = S.sym;
    if (REC && REC.s === s) { build(false); return; }
    getSym(s).then(function (r) { if (id !== loadId || !r) return; REC = r; build(true); }).catch(function (e) { toast((e && e.message) || "Could not read this chart"); });
  }
  function build(reset) {
    if (!REC) return;
    SER = series(REC, S.tf); RS = rsi(SER.c, 14);
    var m = INFO.syms[REC.s] || {}, ch = m.pc != null ? m.lc - m.pc : null;
    $("#tcNm").innerHTML = '<span class="tcNmT"><b>' + esc(REC.n) + "</b><small>" + esc(REC.s) + (REC.k === "i" ? " · Index" : " · NSE") + '</small></span><span class="tcPx"><b>' + px(m.lc) + "</b>" +
      (ch == null ? "" : '<em class="' + (ch >= 0 ? "up" : "dn") + '">' + sgn(ch / 100) + " (" + sgn(pct(m.lc, m.pc)) + "%)</em>") + "<small>" + dm(m.b) + ", " + hm(m.b) + " candle</small></span>";
    CH.set(SER, RS, reset);
  }
  function infoSheet() {
    var L = list(), n = L.reduce(function (a, s) { return a + s.c; }, 0), F = (INFO.files || []).slice().reverse();
    var b = openModal("Chart data on this iPad",
      '<div class="tcInf"><div class="tcInfK"><span><b>' + L.length + "</b>charts</span><span><b>" + n.toLocaleString("en-IN") + "</b>5-minute candles</span><span><b>" + esc(range()) + "</b>dates</span></div>" +
      "<h3>Imports</h3>" + F.map(function (f) { return '<div class="tcInfR"><b>' + esc(f.name) + "</b><small>" + iso2txt(f.from) + " – " + iso2txt(f.to) + " · " + f.n + " charts · " + (f.add || 0).toLocaleString("en-IN") + " new candles · imported " + new Date(f.at).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }) + "</small></div>"; }).join("") +
      '<p class="tcInfP">Source: Zerodha Kite. Kept only on this iPad — never on GitHub.</p><button class="btn red" id="tcWipe">' + icon("trash") + "Remove chart data from this iPad</button></div>");
    $("#tcWipe", b).onclick = function () { if (confirm("Remove all chart data from this iPad? You can import the file again later.")) wipe(); };
  }

  /* ---------- the chart (canvas): candles + RSI 14 ---------- */
  var CH = (function () {
    var wrap = null, cv = null, cx = null, rd = null, W = 0, H = 0, dpr = 1, D = null, R = null, V = { e: 0, n: 90 }, X = null, raf = 0, ro = null;
    var AX = 66, TA = 24, TOP = 34, GAP = 10;
    function plotW() { return Math.max(40, W - AX); }
    function cw() { return plotW() / V.n; }
    function xOf(i) { return plotW() - (V.e - i - 0.5) * cw(); }
    function iOf(x) { return Math.round(V.e - 0.5 - (plotW() - x) / cw()); }
    function panes() { var rh = Math.max(86, Math.round((H - TA) * 0.26)), pb = H - TA - rh - GAP; return { p0: TOP, p1: pb, r0: pb + GAP, r1: H - TA }; }
    function defN() { return S.tf === 5 ? 110 : S.tf === 15 ? 90 : 60; }
    function clamp() {
      if (!D) return; var N = D.n;
      V.n = Math.max(15, Math.min(Math.max(40, N + 20), V.n));
      V.e = Math.max(Math.min(N, V.n * 0.25), Math.min(N + V.n * 0.6, V.e));
    }
    function reset() { V.n = defN(); V.e = (D ? D.n : 0) + 4; clamp(); }
    function attach(el) {
      wrap = el; cv = $("canvas", el); rd = $(".tcRd", el); cx = cv.getContext("2d"); X = null;
      if (ro) ro.disconnect();
      if (window.ResizeObserver) { ro = new ResizeObserver(function () { size(); }); ro.observe(wrap); } else window.addEventListener("resize", size);
      wire(); size();
    }
    function set(d, r, rs) { D = d; R = r; if (rs || !V.n) reset(); else clamp(); X = null; draw(); }
    function size() {
      if (!wrap) return; var b = wrap.getBoundingClientRect(); if (!b.width) return;
      W = b.width; H = b.height; dpr = Math.min(3, window.devicePixelRatio || 1);
      cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); cv.style.width = W + "px"; cv.style.height = H + "px";
      clamp(); draw();
    }
    function ask() { if (!raf) raf = requestAnimationFrame(function () { raf = 0; draw(); }); }
    function nice(span, k) { var r = span / k, m = Math.pow(10, Math.floor(Math.log(r) / Math.LN10)), f = r / m; return (f < 1.5 ? 1 : f < 2.25 ? 2 : f < 3.5 ? 2.5 : f < 7.5 ? 5 : 10) * m; }
    function tag(x, y, w, h, bg, fg, txt, al) { cx.fillStyle = bg; rr(x, y, w, h, 5); cx.fill(); cx.fillStyle = fg; cx.textAlign = al || "center"; cx.textBaseline = "middle"; cx.fillText(txt, al === "left" ? x + 6 : x + w / 2, y + h / 2 + 0.5); }
    function rr(x, y, w, h, r) { cx.beginPath(); cx.moveTo(x + r, y); cx.arcTo(x + w, y, x + w, y + h, r); cx.arcTo(x + w, y + h, x, y + h, r); cx.arcTo(x, y + h, x, y, r); cx.arcTo(x, y, x + w, y, r); cx.closePath(); }
    function draw() {
      if (!cx || !W) return;
      cx.setTransform(dpr, 0, 0, dpr, 0, 0); cx.clearRect(0, 0, W, H);
      if (!D || !D.n) { readout(); return; }
      TOP = W < 640 ? 52 : 34;
      var P = panes(), pw = plotW(), c = cw(), i0 = Math.max(0, Math.floor(V.e - V.n) - 1), i1 = Math.min(D.n - 1, Math.ceil(V.e) + 1), i;
      var lo = Infinity, hi = -Infinity;
      for (i = i0; i <= i1; i++) { var xx = xOf(i); if (xx < -c || xx > pw + c) continue; if (D.l[i] < lo) lo = D.l[i]; if (D.h[i] > hi) hi = D.h[i]; }
      if (!isFinite(lo)) { lo = D.l[D.n - 1]; hi = D.h[D.n - 1]; }
      if (hi === lo) { hi += 100; lo -= 100; }
      var pad = (hi - lo) * 0.08; lo -= pad; hi += pad;
      var ph = P.p1 - P.p0, yP = function (p) { return P.p0 + (hi - p) / (hi - lo) * ph; };
      var rh = P.r1 - P.r0, yR = function (v) { return P.r0 + (100 - v) / 100 * rh; };
      cx.font = "500 11px -apple-system,system-ui,sans-serif"; cx.lineWidth = 1;
      // price grid
      var st = nice(hi - lo, 5), g0 = Math.ceil(lo / st) * st;
      cx.strokeStyle = "rgba(255,255,255,.06)"; cx.fillStyle = "rgba(245,245,242,.55)"; cx.textAlign = "left"; cx.textBaseline = "middle";
      var lyy = yP(D.c[D.n - 1]);
      for (var gv = g0; gv <= hi; gv += st) { var gy = Math.round(yP(gv)) + 0.5; cx.beginPath(); cx.moveTo(0, gy); cx.lineTo(pw, gy); cx.stroke(); if (Math.abs(gy - lyy) > 14) cx.fillText(px(gv), pw + 8, gy); }
      // day lines + time labels
      cx.save(); cx.beginPath(); cx.rect(0, 0, pw, H); cx.clip();
      var lastX = -1e9, step = [15, 30, 60, 120, 180].filter(function (m) { return m >= S.tf && (m / S.tf) * c >= 64; })[0];
      cx.textAlign = "center"; cx.textBaseline = "middle";
      var labels = [];
      for (i = Math.max(1, i0); i <= i1; i++) {
        var x = xOf(i); if (x < -40 || x > pw + 40) continue;
        var nd = dayOf(D.t[i]) !== dayOf(D.t[i - 1]);
        if (nd) { var lx = Math.round(x - c / 2) + 0.5; cx.strokeStyle = "rgba(255,255,255,.10)"; cx.beginPath(); cx.moveTo(lx, P.p0 - 6); cx.lineTo(lx, P.r1); cx.stroke(); labels.push([x, dm(D.t[i]), 1]); }
        else if (step) { var mm = (D.t[i] + IST) % 1440; if ((mm - OPEN) % step === 0) labels.push([x, hm(D.t[i]).replace(" ", " "), 0]); }
      }
      if (i0 === 0 && xOf(0) > -40) labels.unshift([xOf(0), dm(D.t[0]), 1]);
      if (!labels.some(function (L) { return L[2]; })) { var fi = Math.max(0, Math.min(D.n - 1, Math.ceil(V.e - V.n))); labels.push([Math.max(28, xOf(fi)), dm(D.t[fi]), 1]); }
      labels.sort(function (a, b) { return a[0] - b[0]; });
      var keep = []; labels.forEach(function (L) { // days win over times when they crowd
        var prev = keep[keep.length - 1];
        if (!prev || L[0] - prev[0] >= 62) keep.push(L); else if (L[2] && !prev[2]) keep[keep.length - 1] = L;
      });
      keep.forEach(function (L) { cx.fillStyle = L[2] ? "rgba(245,245,242,.92)" : "rgba(245,245,242,.5)"; cx.font = (L[2] ? "650 " : "500 ") + "11px -apple-system,system-ui,sans-serif"; var hw = cx.measureText(L[1]).width / 2 + 4; cx.fillText(L[1], Math.max(hw, Math.min(pw - hw, L[0])), H - TA / 2); });
      cx.font = "500 11px -apple-system,system-ui,sans-serif";
      // candles
      var bw = Math.max(1, Math.min(c * 0.7, c - 1));
      for (i = i0; i <= i1; i++) {
        x = xOf(i); if (x < -c || x > pw + c) continue;
        var up = D.c[i] >= D.o[i], col = up ? UP : DN; cx.strokeStyle = col; cx.fillStyle = col;
        var yh = yP(D.h[i]), yl = yP(D.l[i]), yo = yP(D.o[i]), yc = yP(D.c[i]), xr = Math.round(x) + 0.5;
        cx.beginPath(); cx.moveTo(xr, yh); cx.lineTo(xr, yl); cx.stroke();
        if (bw >= 2) { var top = Math.min(yo, yc), bh = Math.max(1, Math.abs(yc - yo)); cx.fillRect(Math.round(x - bw / 2), top, Math.max(1, Math.round(bw)), bh); }
      }
      // RSI pane
      cx.fillStyle = "rgba(185,241,47,.045)"; cx.fillRect(0, yR(70), pw, yR(30) - yR(70));
      cx.strokeStyle = "rgba(255,255,255,.12)"; cx.beginPath(); cx.moveTo(0, P.r0 - GAP / 2 + 0.5); cx.lineTo(pw, P.r0 - GAP / 2 + 0.5); cx.stroke();
      cx.setLineDash([4, 4]); cx.strokeStyle = "rgba(255,255,255,.22)";
      [70, 30].forEach(function (v) { var y = Math.round(yR(v)) + 0.5; cx.beginPath(); cx.moveTo(0, y); cx.lineTo(pw, y); cx.stroke(); });
      cx.setLineDash([2, 5]); cx.strokeStyle = "rgba(255,255,255,.10)"; var y50 = Math.round(yR(50)) + 0.5; cx.beginPath(); cx.moveTo(0, y50); cx.lineTo(pw, y50); cx.stroke(); cx.setLineDash([]);
      cx.strokeStyle = UP; cx.lineWidth = 1.5; cx.lineJoin = "round"; cx.beginPath(); var pen = false;
      for (i = i0; i <= i1; i++) { if (isNaN(R[i])) { pen = false; continue; } x = xOf(i); var ry = yR(R[i]); if (pen) cx.lineTo(x, ry); else { cx.moveTo(x, ry); pen = true; } }
      cx.stroke(); cx.lineWidth = 1;
      cx.restore();
      cx.fillStyle = "rgba(245,245,242,.5)"; cx.textAlign = "left"; cx.textBaseline = "middle";
      [70, 30].forEach(function (v) { cx.fillText(String(v), pw + 8, yR(v)); });
      // last price line
      var lc = D.c[D.n - 1], ly = yP(lc), lup = D.n < 2 || lc >= D.c[D.n - 2];
      if (ly > P.p0 - 2 && ly < P.p1 + 2) {
        cx.setLineDash([3, 4]); cx.strokeStyle = lup ? "rgba(185,241,47,.55)" : "rgba(255,90,95,.6)"; cx.beginPath(); cx.moveTo(0, Math.round(ly) + 0.5); cx.lineTo(pw, Math.round(ly) + 0.5); cx.stroke(); cx.setLineDash([]);
        cx.font = "650 11px -apple-system,system-ui,sans-serif"; tag(pw + 2, ly - 10, AX - 4, 20, lup ? UP : DN, lup ? "#0B0B0B" : "#fff", px(lc));
      }
      // RSI title + value
      var rl = X ? X.i : D.n - 1, rv = R[rl];
      cx.font = "650 11px -apple-system,system-ui,sans-serif"; cx.textAlign = "left"; cx.textBaseline = "top"; cx.fillStyle = "rgba(245,245,242,.6)"; cx.fillText("RSI 14", 8, P.r0 + 4);
      if (!isNaN(rv)) { cx.fillStyle = "#F5F5F2"; cx.fillText(rv.toFixed(1), 56, P.r0 + 4); }
      // crosshair
      if (X && X.i >= 0 && X.i < D.n) {
        x = Math.round(xOf(X.i)) + 0.5; cx.strokeStyle = "rgba(245,245,242,.45)"; cx.setLineDash([3, 3]);
        cx.beginPath(); cx.moveTo(x, P.p0 - 6); cx.lineTo(x, P.r1); cx.stroke();
        if (X.y != null && X.y >= P.p0 && X.y <= P.r1 && !(X.y > P.p1 && X.y < P.r0)) { var hy = Math.round(X.y) + 0.5; cx.beginPath(); cx.moveTo(0, hy); cx.lineTo(pw, hy); cx.stroke(); }
        cx.setLineDash([]); cx.font = "650 11px -apple-system,system-ui,sans-serif";
        if (X.y != null && X.y >= P.p0 && X.y <= P.p1) tag(pw + 2, X.y - 10, AX - 4, 20, "#F5F5F2", "#0B0B0B", px(hi - (X.y - P.p0) / ph * (hi - lo)));
        else if (X.y != null && X.y >= P.r0 && X.y <= P.r1) tag(pw + 2, X.y - 10, AX - 4, 20, "#F5F5F2", "#0B0B0B", (100 - (X.y - P.r0) / rh * 100).toFixed(1));
        var tt = dm(D.t[X.i]) + " · " + hm(D.t[X.i]), tw = cx.measureText(tt).width + 16, tx = Math.max(0, Math.min(pw - tw, x - tw / 2));
        tag(tx, H - TA + 2, tw, 20, "#F5F5F2", "#0B0B0B", tt);
      }
      readout();
    }
    function readout() {
      if (!rd) return; if (!D || !D.n) { rd.innerHTML = ""; return; }
      var i = X ? X.i : D.n - 1, pc = i > 0 ? D.c[i - 1] : D.o[i], ch = pct(D.c[i], pc), cl = D.c[i] >= D.o[i] ? "up" : "dn";
      rd.innerHTML = '<span class="tcT">' + dfull(D.t[i]) + " · " + hm(D.t[i]) + "</span><span>O <b class=" + cl + ">" + px(D.o[i]) + "</b></span><span>H <b class=" + cl + ">" + px(D.h[i]) + "</b></span><span>L <b class=" + cl + ">" + px(D.l[i]) + "</b></span><span>C <b class=" + cl + ">" + px(D.c[i]) + "</b></span>" +
        '<span class="' + (ch >= 0 ? "up" : "dn") + '">' + sgn(ch) + "%</span>" + (D.v[i] ? "<span>Vol <b>" + vol(D.v[i]) + "</b></span>" : "");
    }
    /* touch: drag = move · pinch = zoom · hold or tap = crosshair · double-tap = reset. Mouse: hover = crosshair, wheel = zoom */
    var P = {}, g = null, lastTap = 0;
    function pt(ev) { var b = cv.getBoundingClientRect(); return { x: ev.clientX - b.left, y: ev.clientY - b.top }; }
    function cross(p) { if (!D) return; var i = Math.max(0, Math.min(D.n - 1, iOf(p.x))); X = { i: i, y: p.y }; ask(); }
    function wire() {
      cv.onpointerdown = function (ev) {
        if (ev.pointerType === "mouse" && ev.button !== 0) return;
        try { cv.setPointerCapture(ev.pointerId); } catch (e) {}
        P[ev.pointerId] = pt(ev); var ids = Object.keys(P);
        if (ids.length === 2) { clearTimeout(g && g.hold); var a = P[ids[0]], b = P[ids[1]], mx = (a.x + b.x) / 2; g = { pinch: true, d0: Math.max(20, Math.abs(a.x - b.x)), n0: V.n, ai: V.e - 0.5 - (plotW() - mx) / cw() }; X = null; ask(); return; }
        var p = P[ev.pointerId]; g = { x0: p.x, y0: p.y, e0: V.e, mode: null, t0: Date.now(), mouse: ev.pointerType === "mouse" };
        if (!g.mouse) g.hold = setTimeout(function () { if (g && !g.mode) { g.mode = "cross"; cross(p); if (navigator.vibrate) try { navigator.vibrate(8); } catch (e) {} } }, 260);
      };
      cv.onpointermove = function (ev) {
        var p = pt(ev);
        if (!(ev.pointerId in P)) { if (ev.pointerType === "mouse") cross(p); return; }
        P[ev.pointerId] = p; if (!g) return;
        if (g.pinch) {
          var ids = Object.keys(P); if (ids.length < 2) return; var a = P[ids[0]], b = P[ids[1]], d = Math.max(20, Math.abs(a.x - b.x)), mx = (a.x + b.x) / 2;
          V.n = g.n0 * g.d0 / d; clamp(); V.e = g.ai + 0.5 + (plotW() - mx) / cw(); clamp(); ask(); return;
        }
        if (g.mode === "cross") { cross(p); return; }
        if (!g.mode && (Math.abs(p.x - g.x0) > 6 || Math.abs(p.y - g.y0) > 6)) { clearTimeout(g.hold); g.mode = "pan"; if (!g.mouse) { X = null; } }
        if (g.mode === "pan") { V.e = g.e0 - (p.x - g.x0) / cw(); clamp(); if (g.mouse) cross(p); else ask(); }
      };
      function up(ev) {
        if (!(ev.pointerId in P)) return; var p = P[ev.pointerId]; delete P[ev.pointerId];
        if (!g) return; clearTimeout(g.hold);
        if (g.pinch) { if (!Object.keys(P).length) g = null; return; }
        if (!g.mode && Date.now() - g.t0 < 260) { // a tap
          var now = Date.now();
          if (now - lastTap < 320) { lastTap = 0; reset(); X = null; ask(); }
          else { lastTap = now; if (!g.mouse && X && Math.abs(xOf(X.i) - p.x) < Math.max(10, cw())) X = null; else cross(p); ask(); }
        }
        g = null;
      }
      cv.onpointerup = up; cv.onpointercancel = up;
      cv.onpointerleave = function (ev) { if (ev.pointerType === "mouse" && !(ev.pointerId in P)) { X = null; ask(); } };
      cv.onwheel = function (ev) {
        ev.preventDefault(); var p = pt(ev), ai = V.e - 0.5 - (plotW() - p.x) / cw();
        if (Math.abs(ev.deltaX) > Math.abs(ev.deltaY) && !ev.ctrlKey) { V.e += ev.deltaX / cw(); clamp(); ask(); return; }
        V.n *= Math.exp(ev.deltaY * (ev.ctrlKey ? 0.01 : 0.0025)); clamp(); V.e = ai + 0.5 + (plotW() - p.x) / cw(); clamp(); ask();
      };
      cv.ondblclick = function () { reset(); X = null; ask(); };
    }
    return { attach: attach, set: set };
  })();

  function open(sym) { if (sym) { S.sym = String(sym).toUpperCase(); save(); REC = null; } showTab("tech"); }
  return { render: render, open: open, importFile: importFile, _series: series, _rsi: rsi, _merge: merge };
})();
