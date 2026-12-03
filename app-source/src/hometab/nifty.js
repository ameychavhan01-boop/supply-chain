/* ================= NIFTY INTELLIGENCE (Home; Amey's sketch, 3 Dec 2026) =================
   Real Nifty 50 daily bars (TradingView NSE:NIFTY, SC_HOME.nifty, made by scripts/home/mkhome.py) → 14 studies.
   Left: the chart (canvas; drag = move, pinch = zoom, hold = exact numbers, double-tap = reset).
   Right: control panel (where we are now · pick a study · its settings · combine a 2nd study · My studies).
   Below: results (numbers that count up, plain-word insight, every occurrence — tap a row = zoom the chart there).
   Every number is CALCULATED here from the real closes; nothing is typed by hand. History, not a forecast; no tips. */
var NI = (function () {
  var H = window.SC_HOME || {}, R = H.nifty, EV = H.evdays, CA = {};
  ((H.causes && H.causes.items) || []).forEach(function (c) { CA[c.d] = c; });
  var N = 0, T = [], DS = [], O = [], HI = [], LO = [], C = [], CH = [], ATH = [];
  if (R && R.c && R.c.length > 60) {
    var t0 = Date.parse(R.start + "T00:00:00Z");
    R.d.forEach(function (dd) { t0 += dd * 864e5; T.push(t0); DS.push(new Date(t0).toISOString().slice(0, 10)); });
    O = R.o; HI = R.h; LO = R.l; C = R.c; N = C.length;
    for (var q = 0; q < N; q++) { CH.push(q ? C[q] / C[q - 1] - 1 : 0); ATH.push(q ? Math.max(ATH[q - 1], C[q]) : C[q]); }
    /* a cause shows only when that day's move matches the reported move (m, in %): guards against a wrong-day label in approx data */
    for (var q2 = 0; q2 < N; q2++) { var cz0 = CA[DS[q2]]; if (cz0 && typeof cz0.m === "number" && !(CH[q2] * cz0.m > 0 && Math.abs(CH[q2] * 100 - cz0.m) <= 1)) delete CA[DS[q2]]; }
  }
  ST.home = ST.home || {}; var S = ST.home.ni = ST.home.ni || {};
  S.st = S.st || "falls"; S.rng = S.rng || "10Y"; S.p = S.p || {}; S.saved = S.saved || []; if (S.st2 === S.st) S.st2 = "";
  var MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"], WD = ["Mon", "Tue", "Wed", "Thu", "Fri"];
  var RED = "#F05252", AMB = "#F5A524", BLU = "#4C8DF6", PUR = "#B67CF4", GOLD = "#E9B949";

  /* ---------- small helpers ---------- */
  function isN(v) { return typeof v === "number" && isFinite(v); }
  function f0(v) { return Math.round(v).toLocaleString("en-IN"); }
  function f2(v) { return (+v).toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 }); }
  function pc(v, dp) { if (!isN(v)) return "–"; var x = Math.abs(v * 100).toFixed(dp == null ? 1 : dp); return (+x === 0 ? "" : v > 0 ? "+" : "−") + x + "%"; }
  function pa(v, dp) { return isN(v) ? Math.abs(v * 100).toFixed(dp == null ? 1 : dp) + "%" : "–"; }
  function dP(i) { var p = DS[i].split("-"); return +p[2] + " " + MON[+p[1] - 1] + " " + p[0]; }
  function dM(i) { var p = DS[i].split("-"); return MON[+p[1] - 1] + " " + p[0]; }
  function dur(a, b) { var d = Math.round((T[b] - T[a]) / 864e5); return d < 60 ? d + " days" : d < 730 ? (d / 30.44).toFixed(1).replace(".0", "") + " months" : (d / 365.25).toFixed(1).replace(".0", "") + " years"; }
  function days(a, b) { return Math.round((T[b] - T[a]) / 864e5); }
  function cls(v) { return v > 0 ? "pos" : v < 0 ? "neg" : ""; }
  function rupee(v) { var a = Math.abs(v), s = v < 0 ? "−" : ""; return s + "₹" + (a >= 1e7 ? (a / 1e7).toFixed(2) + " Cr" : a >= 1e5 ? (a / 1e5).toFixed(2) + " L" : f0(a)); }
  function st(arr) { var L = arr.filter(isN); if (!L.length) return null; var s = 0, mx = -Infinity, mn = Infinity, pos = 0;
    L.forEach(function (v) { s += v; if (v > mx) mx = v; if (v < mn) mn = v; if (v > 0) pos++; }); var srt = L.slice().sort(function (a, b) { return a - b; });
    return { n: L.length, avg: s / L.length, max: mx, min: mn, med: srt[Math.floor(srt.length / 2)], pos: pos / L.length }; }
  /* monthly F&O expiry: last Thursday of the month (till Aug 2025), last Tuesday (from 1 Sep 2025); a holiday moves it to the trading day before */
  function expiries(A, B) {
    var out = [], seen = {};
    for (var i = Math.max(1, A); i <= B; i++) {
      var ym = DS[i].slice(0, 7); if (seen[ym]) continue; seen[ym] = 1;
      var y = +ym.slice(0, 4), m = +ym.slice(5, 7), wd = ym >= "2025-09" ? 2 : 4, last = new Date(Date.UTC(y, m, 0));
      while (last.getUTCDay() !== wd) last.setUTCDate(last.getUTCDate() - 1);
      var tgt = last.toISOString().slice(0, 10), k = -1;
      for (var j = i; j < N && DS[j].slice(0, 7) === ym; j++) if (DS[j] <= tgt) k = j;
      if (k < 1 || k > B || (k === N - 1 && tgt > DS[N - 1])) continue;
      out.push({ i: k, d: tgt, note: DS[k] !== tgt ? "moved — holiday on " + tgt.slice(8) + "/" + tgt.slice(5, 7) : "" });
    }
    return out;
  }
  function idxOf(iso, after) { for (var i = 0; i < N; i++) if (after ? DS[i] > iso : DS[i] >= iso) return i; return -1; }
  function fwd(i, h) { return i + h < N ? C[i + h] / C[i] - 1 : null; }
  function win() { var y = { "1Y": 1, "3Y": 3, "5Y": 5, "10Y": 10 }[S.rng], B = N - 1, A = 0;
    if (y) { var lim = T[B] - y * 365.25 * 864e5; while (A < B && T[A] < lim) A++; } return [A, B]; }
  function P(id) { var o = {}, sp = S.p[id] || {}; STU[id].ps.forEach(function (d) { o[d.k] = sp[d.k] != null ? sp[d.k] : d.def; }); return o; }

  /* ---------- swing finder (a move of at least x from the last turning point) ---------- */
  function zig(x, A, B) {
    var piv = [], hiI = A, loI = A, dir = 0, ext = A;
    for (var i = A + 1; i <= B; i++) {
      if (dir === 0) {
        if (1 - C[i] / C[hiI] >= x) { piv.push(hiI); dir = -1; ext = i; }
        else if (C[i] / C[loI] - 1 >= x) { piv.push(loI); dir = 1; ext = i; }
        else { if (C[i] > C[hiI]) hiI = i; if (C[i] < C[loI]) loI = i; }
      } else if (dir === 1) { if (C[i] >= C[ext]) ext = i; else if (1 - C[i] / C[ext] >= x) { piv.push(ext); dir = -1; ext = i; } }
      else { if (C[i] <= C[ext]) ext = i; else if (C[i] / C[ext] - 1 >= x) { piv.push(ext); dir = 1; ext = i; } }
    }
    var out = [];
    for (var k = 0; k + 1 < piv.length; k++) out.push({ a: piv[k], b: piv[k + 1], up: C[piv[k + 1]] > C[piv[k]] });
    if (dir !== 0 && piv.length) out.push({ a: piv[piv.length - 1], b: ext, up: dir === 1, open: true });
    return out;
  }
  function recov(a, b) { for (var i = b + 1; i < N; i++) if (C[i] >= C[a]) return i; return -1; }
  /* falls measured from the all-time high (running record close since the data starts) */
  function athFalls(x, A, B) {
    var out = [], i = 1;
    while (i < N) {
      if (C[i] <= ATH[i] * (1 - x)) {
        var pk = i; while (pk > 0 && C[pk] !== ATH[i]) pk--;
        var tr = i, r = -1; for (var j = i; j < N; j++) { if (C[j] >= ATH[i]) { r = j; break; } if (C[j] < C[tr]) tr = j; }
        if ((r < 0 ? N - 1 : r) >= A && i <= B) out.push({ a: pk, t: i, b: tr, r: r, open: r < 0 && C[N - 1] / C[tr] - 1 < x });
        if (r < 0) break; i = r + 1;
      } else i++;
    }
    return out;
  }
  function falls(p, A, B) {
    if (p.mode === "ath") return athFalls(p.x / 100, A, B);
    return zig(p.x / 100, A, B).filter(function (s) { return !s.up; }).map(function (s) {
      var t = s.a; while (t < s.b && 1 - C[t] / C[s.a] < p.x / 100) t++;
      var r = recov(s.a, s.b); return { a: s.a, t: t, b: s.b, r: r, open: !!s.open }; });
  }
  function noteCause(i) { var c = CA[DS[i]]; return c ? '<span class="niCz" title="' + esc(c.n) + '">' + esc(c.n) + "</span>" : ""; }

  /* ---------- the 14 studies ---------- */
  var STU = {
    falls: { n: "Falls", ic: "↘", ps: [{ k: "x", t: "rng", l: "Fall size", min: 3, max: 40, step: 1, def: 10, u: "%", chips: [5, 10, 15, 20, 30] },
      { k: "mode", t: "seg", l: "Measured from", o: [["peak", "Any high"], ["ath", "All-time high"]], def: "peak" }],
      lab: function (p) { return "Falls of " + p.x + "%+ from " + (p.mode === "ath" ? "the all-time high" : "any high"); },
      run: function (p, A, B) {
        var E = falls(p, A, B), x = p.x / 100, depth = E.map(function (e) { return 1 - C[e.b] / C[e.a]; });
        var toLow = E.map(function (e) { return days(e.a, e.b); }), back = E.filter(function (e) { return e.r > 0; }).map(function (e) { return days(e.b, e.r); });
        var sd = st(depth), sl = st(toLow), sb = st(back), out = { ranges: [], dots: [], lines: [], rows: [] };
        E.forEach(function (e) {
          out.ranges.push({ a: e.a, b: e.b, c: "dn" }); if (e.r > 0) out.ranges.push({ a: e.b, b: e.r, c: "rec" });
          out.dots.push({ i: e.b, c: RED, s: 4 });
          if (p.mode !== "ath") out.lines.push({ a: e.a, b: e.t, v: C[e.a] * (1 - x), c: RED });
        });
        if (p.mode === "ath") out.trail = x;
        out.sum = [{ l: "Times", v: E.length, f: "n" }, { l: "Average fall", v: sd && -sd.avg, f: "pct" }, { l: "Deepest", v: sd && -sd.max, f: "pct" },
          { l: "Smallest", v: sd && -sd.min, f: "pct" }, { l: "Avg time to bottom", v: sl && sl.avg, f: "days" }, { l: "Avg time to get back", v: sb && sb.avg, f: "days" }];
        out.head = ["High (start)", "Bottom", "Fall", "Time to bottom", "Back to the old high"];
        out.rows = E.slice().reverse().map(function (e) {
          return { a: e.a, b: e.r > 0 ? e.r : e.b, cells: [dP(e.a) + "<small>" + f0(C[e.a]) + "</small>", dP(e.b) + "<small>" + f0(C[e.b]) + "</small>" + noteCause(e.b),
            '<b class="neg">' + pc(C[e.b] / C[e.a] - 1) + "</b>" + (e.open && e.r < 0 ? "<small>still falling?</small>" : ""), dur(e.a, e.b),
            e.r > 0 ? dur(e.b, e.r) + "<small>" + dP(e.r) + "</small>" : '<span class="muted">not yet</span>'] }; });
        var big = E.length ? E.reduce(function (m, e) { return 1 - C[e.b] / C[e.a] > 1 - C[m.b] / C[m.a] ? e : m; }) : null;
        out.ins = E.length ? [
          "In this period the Nifty fell " + p.x + "% or more " + (p.mode === "ath" ? "below its record high " : "from a high ") + E.length + (E.length === 1 ? " time" : " times") + " — about once every " + ((T[B] - T[A]) / 864e5 / 365.25 / E.length).toFixed(1) + " years.",
          "The deepest was " + pa(1 - C[big.b] / C[big.a]) + " (" + dM(big.a) + " → " + dM(big.b) + ")" + (big.r > 0 ? ", and it took " + dur(big.b, big.r) + " from the bottom to get back." : ", and it has not got back yet."),
          sb ? "On average a fall took " + Math.round(sl.avg) + " days to reach the bottom and " + Math.round(sb.avg) + " days to climb back to the old high." : ""
        ] : ["No fall of " + p.x + "% or more in this period — try a smaller size or a longer range."];
        return out;
      } },
    rises: { n: "Rises", ic: "↗", ps: [{ k: "x", t: "rng", l: "Rise size", min: 5, max: 100, step: 1, def: 15, u: "%", chips: [10, 15, 25, 50] }],
      lab: function (p) { return "Rises of " + p.x + "%+ from a low"; },
      run: function (p, A, B) {
        var E = zig(p.x / 100, A, B).filter(function (s) { return s.up; }), g = E.map(function (e) { return C[e.b] / C[e.a] - 1; }), d = E.map(function (e) { return days(e.a, e.b); });
        var sg = st(g), sdd = st(d), out = { ranges: [], dots: [], lines: [] };
        E.forEach(function (e) { out.ranges.push({ a: e.a, b: e.b, c: "up" }); out.dots.push({ i: e.a, c: "win", s: 4 }); });
        out.sum = [{ l: "Times", v: E.length, f: "n" }, { l: "Average rise", v: sg && sg.avg, f: "pct" }, { l: "Biggest", v: sg && sg.max, f: "pct" }, { l: "Smallest", v: sg && sg.min, f: "pct" }, { l: "Average length", v: sdd && sdd.avg, f: "days" }];
        out.head = ["Low (start)", "Top", "Rise", "How long"];
        out.rows = E.slice().reverse().map(function (e) { return { a: e.a, b: e.b, cells: [dP(e.a) + "<small>" + f0(C[e.a]) + "</small>", dP(e.b) + "<small>" + f0(C[e.b]) + "</small>" + (e.open ? "<small>still rising?</small>" : ""), '<b class="pos">' + pc(C[e.b] / C[e.a] - 1) + "</b>", dur(e.a, e.b)] }; });
        var big = E.length ? E.reduce(function (m, e) { return C[e.b] / C[e.a] > C[m.b] / C[m.a] ? e : m; }) : null;
        out.ins = E.length ? ["The Nifty rose " + p.x + "% or more from a low " + E.length + (E.length === 1 ? " time." : " times."),
          "The biggest rise was " + pa(C[big.b] / C[big.a] - 1) + ", from " + dP(big.a) + " to " + dP(big.b) + " (" + dur(big.a, big.b) + ")."] : ["No rise of " + p.x + "% or more in this period."];
        return out;
      } },
    big: { n: "Big days", ic: "⚡", ps: [{ k: "x", t: "rng", l: "Move of at least", min: 1, max: 10, step: 0.5, def: 3, u: "%", chips: [2, 3, 4, 5] },
      { k: "dir", t: "seg", l: "Which days", o: [["both", "Both"], ["up", "Up"], ["down", "Down"]], def: "both" }],
      lab: function (p) { return (p.dir === "up" ? "Up" : p.dir === "down" ? "Down" : "Big") + " days of " + p.x + "%+"; },
      run: function (p, A, B) {
        var x = p.x / 100, L = [];
        for (var i = Math.max(1, A); i <= B; i++) { var c = CH[i]; if ((p.dir !== "down" && c >= x) || (p.dir !== "up" && c <= -x)) L.push(i); }
        var up = L.filter(function (i) { return CH[i] > 0; }), dn = L.filter(function (i) { return CH[i] < 0; }), out = { ranges: [], lines: [] };
        out.dots = L.map(function (i) { return { i: i, c: CH[i] > 0 ? "win" : RED, s: 3 + Math.min(6, Math.abs(CH[i]) * 100 / 2) }; });
        var nx5 = st(dn.map(function (i) { return fwd(i, 5); })), nx21 = st(dn.map(function (i) { return fwd(i, 21); }));
        out.sum = [{ l: "Days", v: L.length, f: "n" }, { l: "Up days", v: up.length, f: "n" }, { l: "Down days", v: dn.length, f: "n" },
          { l: "Biggest up", v: up.length ? Math.max.apply(null, up.map(function (i) { return CH[i]; })) : null, f: "pct" },
          { l: "Biggest down", v: dn.length ? Math.min.apply(null, dn.map(function (i) { return CH[i]; })) : null, f: "pct" },
          { l: "1 month after a big fall (avg)", v: nx21 && nx21.avg, f: "pct" }];
        out.head = ["Date", "Move", "Close", "Next week", "Next month"];
        out.rows = L.slice().sort(function (a, b) { return Math.abs(CH[b]) - Math.abs(CH[a]); }).map(function (i) {
          return { a: i, b: i, cells: [dP(i) + noteCause(i), '<b class="' + cls(CH[i]) + '">' + pc(CH[i], 2) + "</b>", f2(C[i]), '<span class="' + cls(fwd(i, 5)) + '">' + pc(fwd(i, 5)) + "</span>", '<span class="' + cls(fwd(i, 21)) + '">' + pc(fwd(i, 21)) + "</span>"] }; });
        var yrs = {}; L.forEach(function (i) { var y = DS[i].slice(0, 4); yrs[y] = (yrs[y] || 0) + 1; });
        var topY = Object.keys(yrs).sort(function (a, b) { return yrs[b] - yrs[a]; })[0], tot = B - A;
        out.ins = L.length ? ["Only " + L.length + " of " + f0(tot) + " sessions (" + (100 * L.length / tot).toFixed(1) + "%) moved " + p.x + "% or more in a day.",
          topY ? "The most came in " + topY + " (" + yrs[topY] + " days) — big days usually come in clusters, when markets are scared." : "",
          nx21 ? "After a big down day, the Nifty was higher 1 month later in " + Math.round(nx21.pos * 100) + "% of cases (average " + pc(nx21.avg) + ")." : ""] : ["No day moved " + p.x + "% or more in this period."];
        return out;
      } },
    recover: { n: "Recovery", ic: "⟲", ps: [{ k: "x", t: "rng", l: "Falls of at least", min: 3, max: 40, step: 1, def: 10, u: "%", chips: [5, 10, 20, 30] },
      { k: "mode", t: "seg", l: "Measured from", o: [["ath", "All-time high"], ["peak", "Any high"]], def: "ath" }],
      lab: function (p) { return "Recovery after " + p.x + "%+ falls"; },
      run: function (p, A, B) {
        var E = falls(p, A, B), done = E.filter(function (e) { return e.r > 0; }), tot = done.map(function (e) { return days(e.a, e.r); }), up = done.map(function (e) { return days(e.b, e.r); });
        var s1 = st(tot), s2 = st(up), out = { ranges: [], dots: [], lines: [] };
        E.forEach(function (e) { out.ranges.push({ a: e.a, b: e.r > 0 ? e.r : N - 1, c: "rec2" }); out.dots.push({ i: e.b, c: RED, s: 4 }); if (e.r > 0) out.dots.push({ i: e.r, c: "win", s: 4 }); });
        out.sum = [{ l: "Falls", v: E.length, f: "n" }, { l: "Got back", v: done.length, f: "n" }, { l: "Avg high → back", v: s1 && s1.avg, f: "days" },
          { l: "Avg bottom → back", v: s2 && s2.avg, f: "days" }, { l: "Fastest", v: s1 && s1.min, f: "days" }, { l: "Slowest", v: s1 && s1.max, f: "days" }];
        out.head = ["High", "Fall", "Bottom", "Back to high", "Under water"];
        out.rows = E.slice().reverse().map(function (e) { return { a: e.a, b: e.r > 0 ? e.r : N - 1, cells: [dP(e.a), '<b class="neg">' + pc(C[e.b] / C[e.a] - 1) + "</b>", dP(e.b), e.r > 0 ? dP(e.r) : '<span class="muted">not yet</span>', e.r > 0 ? dur(e.a, e.r) : dur(e.a, N - 1) + " so far"] }; });
        var w = done.length ? done.reduce(function (m, e) { return days(e.a, e.r) > days(m.a, m.r) ? e : m; }) : null;
        out.ins = E.length ? [s1 ? "After " + p.x + "%+ falls, the Nifty took on average " + fmtV({ v: s1.avg, f: "days" }) + " to get back to the old high (counting from the day of the high)." : "",
          w ? "The longest wait was " + dur(w.a, w.r) + " (" + dM(w.a) + " → " + dM(w.r) + ")." : "", E.length > done.length ? "One fall has not recovered yet." : ""] : ["No fall of " + p.x + "% or more in this period."];
        return out;
      } },
    streak: { n: "Streaks", ic: "≡", ps: [{ k: "n", t: "rng", l: "Days in a row", min: 3, max: 12, step: 1, def: 5, u: "", chips: [4, 5, 6, 8] },
      { k: "dir", t: "seg", l: "Direction", o: [["up", "Up"], ["down", "Down"]], def: "down" }],
      lab: function (p) { return p.n + "+ " + p.dir + " days in a row"; },
      run: function (p, A, B) {
        var L = [], s = -1, sg = p.dir === "up" ? 1 : -1;
        for (var i = Math.max(1, A); i <= B + 1; i++) { var ok = i <= B && CH[i] * sg > 0; if (ok && s < 0) s = i; if (!ok && s >= 0) { if (i - s >= p.n) L.push({ a: s - 1, b: i - 1, n: i - s }); s = -1; } }
        var out = { ranges: L.map(function (e) { return { a: e.a, b: e.b, c: sg > 0 ? "up" : "dn" }; }), dots: L.map(function (e) { return { i: e.b, c: sg > 0 ? "win" : RED, s: 4 }; }), lines: [] };
        var ch = st(L.map(function (e) { return C[e.b] / C[e.a] - 1; })), nx = st(L.map(function (e) { return fwd(e.b, 5); })), nx2 = st(L.map(function (e) { return fwd(e.b, 21); }));
        var lg = L.length ? L.reduce(function (m, e) { return e.n > m.n ? e : m; }) : null;
        out.sum = [{ l: "Streaks", v: L.length, f: "n" }, { l: "Longest", v: lg && lg.n, f: "n", u: " days" }, { l: "Avg move in streak", v: ch && ch.avg, f: "pct" },
          { l: "Next week (avg)", v: nx && nx.avg, f: "pct" }, { l: "Next month (avg)", v: nx2 && nx2.avg, f: "pct" }];
        out.head = ["Start", "End", "Days", "Move", "Next week", "Next month"];
        out.rows = L.slice().reverse().map(function (e) { return { a: e.a, b: e.b, cells: [dP(e.a + 1), dP(e.b), e.n, '<b class="' + cls(C[e.b] / C[e.a] - 1) + '">' + pc(C[e.b] / C[e.a] - 1) + "</b>", '<span class="' + cls(fwd(e.b, 5)) + '">' + pc(fwd(e.b, 5)) + "</span>", '<span class="' + cls(fwd(e.b, 21)) + '">' + pc(fwd(e.b, 21)) + "</span>"] }; });
        out.ins = L.length ? [L.length + " times the Nifty went " + p.dir + " " + p.n + " or more days in a row. The longest run was " + lg.n + " days (ending " + dP(lg.b) + ").",
          nx2 ? "One month after such a streak it was higher " + Math.round(nx2.pos * 100) + "% of the time (average " + pc(nx2.avg) + ")." : ""] : ["No " + p.n + "-day " + p.dir + " streak in this period."];
        return out;
      } },
    next: { n: "What next", ic: "⏭", ps: [{ k: "tr", t: "seg", l: "After…", o: [["fall", "A fall from record"], ["bigdn", "A big down day"], ["bigup", "A big up day"], ["ath", "A new record"], ["dnrun", "Days down in a row"]], def: "fall" },
      { k: "x", t: "rng", l: "Size", min: 1, max: 40, step: 0.5, def: 10, u: "%", chips: [2, 3, 5, 10, 20], hide: function (p) { return p.tr === "ath" || p.tr === "dnrun"; } },
      { k: "n", t: "rng", l: "Down days in a row", min: 3, max: 10, step: 1, def: 5, u: "", chips: [3, 4, 5, 6, 7], hide: function (p) { return p.tr !== "dnrun"; } }],
      lab: function (p) { return "What happened after " + ({ fall: "a " + p.x + "% fall from the record", bigdn: "a " + p.x + "% down day", bigup: "a " + p.x + "% up day", ath: "a new record after 3+ months", dnrun: p.n + " down days in a row" })[p.tr]; },
      run: function (p, A, B) {
        var x = p.x / 100, L = [], last = -99;
        if (p.tr === "fall") athFalls(x, A, B).forEach(function (e) { if (e.t >= A) L.push(e.t); });
        else for (var i = Math.max(1, A); i <= B; i++) {
          var hit = p.tr === "dnrun" ? (function () { var k = 0; while (k < p.n && i - k >= 1 && CH[i - k] < 0) k++; return k === p.n && !(CH[i - p.n] < 0); })() : p.tr === "bigdn" ? CH[i] <= -x : p.tr === "bigup" ? CH[i] >= x : (C[i] >= ATH[i] && i > 0 && C[i] > ATH[i - 1] && (function () { var k = i - 1; while (k > 0 && C[k] < ATH[k]) k--; return i - k >= 63; })());
          if (hit && i - last >= 10) { L.push(i); last = i; }
        }
        var HZ = [["1 month", 21], ["3 months", 63], ["6 months", 126], ["1 year", 252]], out = { ranges: [], lines: [], dots: L.map(function (i) { return { i: i, c: PUR, s: 5 }; }) };
        var tab = HZ.map(function (h) { return { h: h[0], s: st(L.map(function (i) { return fwd(i, h[1]); })) }; });
        out.sum = [{ l: "Times", v: L.length, f: "n" }].concat(tab.map(function (r) { return { l: r.h + " later (avg)", v: r.s && r.s.avg, f: "pct" }; }));
        out.extra = '<table class="niHz"><tr><th></th><th>Average</th><th>Best</th><th>Worst</th><th>Higher</th><th>Cases</th></tr>' + tab.map(function (r) { var s = r.s;
          return "<tr><th>" + r.h + " later</th>" + (s ? '<td class="' + cls(s.avg) + '">' + pc(s.avg) + '</td><td class="pos">' + pc(s.max) + '</td><td class="neg">' + pc(s.min) + "</td><td>" + Math.round(s.pos * 100) + "%</td><td>" + s.n + "</td>" : '<td colspan="5" class="muted">not enough time yet</td>') + "</tr>"; }).join("") + "</table>";
        out.head = ["Date", "Nifty", "1 month", "3 months", "6 months", "1 year"];
        out.rows = L.slice().reverse().map(function (i) { return { a: i, b: Math.min(N - 1, i + 252), cells: [dP(i) + noteCause(i), f0(C[i])].concat(HZ.map(function (h) { var v = fwd(i, h[1]); return v == null ? '<span class="muted">–</span>' : '<span class="' + cls(v) + '">' + pc(v) + "</span>"; })) }; });
        var y1 = tab[3].s;
        out.ins = L.length ? ["This happened " + L.length + (L.length === 1 ? " time" : " times") + " in the period.", y1 ? "1 year later the Nifty was higher in " + Math.round(y1.pos * y1.n) + " of " + y1.n + " cases — average " + pc(y1.avg) + ", best " + pc(y1.max) + ", worst " + pc(y1.min) + "." : "Not enough time has passed to see 1 year later.", "Past patterns can repeat or not — this is history, not a forecast."] : ["It did not happen in this period."];
        return out;
      } },
    months: { n: "Months", ic: "▦", ps: [{ k: "m", t: "sel", l: "Highlight month", o: [["", "All"]].concat(MON.map(function (m, i) { return [String(i + 1), m]; })), def: "" }],
      lab: function (p) { return "Best & worst months" + (p.m ? " — " + MON[+p.m - 1] : ""); },
      run: function (p, A, B) {
        var M = [], last = {};
        for (var i = A; i <= B; i++) { var k = DS[i].slice(0, 7); last[k] = i; }
        var keys = Object.keys(last).sort();
        keys.forEach(function (k, j) { var e = last[k], s = j ? last[keys[j - 1]] : (A > 0 && DS[A - 1].slice(0, 7) !== k ? A - 1 : -1); if (s < 0) return;
          M.push({ k: k, y: +k.slice(0, 4), m: +k.slice(5), a: s, b: e, r: C[e] / C[s] - 1, part: j === keys.length - 1 && DS[N - 1].slice(0, 7) === k }); });
        var full = M.filter(function (x) { return !x.part; }), byM = MON.map(function (n, i) { return st(full.filter(function (x) { return x.m === i + 1; }).map(function (x) { return x.r; })); });
        var out = { ranges: [], dots: [], lines: [] };
        if (p.m) M.filter(function (x) { return x.m === +p.m; }).forEach(function (x) { out.ranges.push({ a: x.a, b: x.b, c: x.r >= 0 ? "up" : "dn" }); });
        var best = full.length ? full.reduce(function (a, b) { return b.r > a.r ? b : a; }) : null, worst = full.length ? full.reduce(function (a, b) { return b.r < a.r ? b : a; }) : null;
        var bi = byM.map(function (s, i) { return { i: i, s: s }; }).filter(function (o) { return o.s; }).sort(function (a, b) { return b.s.avg - a.s.avg; });
        var all = st(full.map(function (x) { return x.r; }));
        out.sum = [{ l: "Months", v: full.length, f: "n" }, { l: "Months that rose", v: all && all.pos, f: "share" }, { l: "Best month", v: best && best.r, f: "pct", sub: best && MON[best.m - 1] + " " + best.y },
          { l: "Worst month", v: worst && worst.r, f: "pct", sub: worst && MON[worst.m - 1] + " " + worst.y }, { l: "Avg month", v: all && all.avg, f: "pct" }];
        var yrs = []; M.forEach(function (x) { if (yrs.indexOf(x.y) < 0) yrs.push(x.y); });
        var mx = Math.max.apply(null, M.map(function (x) { return Math.abs(x.r); }).concat([0.02]));
        out.extra = '<div class="niHeat"><table><tr><th></th>' + MON.map(function (m, i) { return '<th class="' + (p.m && +p.m === i + 1 ? "on" : "") + '">' + m + "</th>"; }).join("") + "</tr>" +
          yrs.map(function (y) { return "<tr><th>" + y + "</th>" + MON.map(function (m, i) { var x = M.filter(function (z) { return z.y === y && z.m === i + 1; })[0];
            if (!x) return "<td></td>"; var a = Math.min(1, Math.abs(x.r) / mx);
            return '<td data-a="' + x.a + '" data-b="' + x.b + '" style="--a:' + (0.12 + 0.7 * a).toFixed(2) + '" class="' + (x.r >= 0 ? "u" : "d") + (x.part ? " part" : "") + '">' + (x.r * 100).toFixed(1) + "</td>"; }).join("") + "</tr>"; }).join("") +
          '<tr class="avg"><th>Avg</th>' + byM.map(function (s) { return s ? '<td class="' + cls(s.avg) + '">' + (s.avg * 100).toFixed(1) + "</td>" : "<td></td>"; }).join("") + "</tr>" +
          '<tr class="avg"><th>Rose</th>' + byM.map(function (s) { return s ? "<td>" + Math.round(s.pos * 100) + "%</td>" : "<td></td>"; }).join("") + "</tr></table></div>";
        out.ins = bi.length ? ["On average the strongest month was " + MON[bi[0].i] + " (" + pc(bi[0].s.avg) + ", rose " + Math.round(bi[0].s.pos * 100) + "% of the time) and the weakest was " + MON[bi[bi.length - 1].i] + " (" + pc(bi[bi.length - 1].s.avg) + ").",
          "With only about " + Math.round(full.length / 12) + " examples of each month, one big year can change these averages a lot."] : [];
        out.head = null; return out;
      } },
    ath: { n: "New highs", ic: "★", ps: [], lab: function () { return "New all-time highs"; },
      run: function (p, A, B) {
        var L = []; for (var i = Math.max(1, A); i <= B; i++) if (C[i] > ATH[i - 1]) L.push(i);
        var out = { ranges: [], lines: [], dots: L.map(function (i) { return { i: i, c: GOLD, s: 3 }; }) }, yrs = {};
        L.forEach(function (i) { var y = DS[i].slice(0, 4); (yrs[y] = yrs[y] || []).push(i); });
        var gap = 0, ga = -1, gb = -1; for (var k = 1; k < L.length; k++) if (L[k] - L[k - 1] > gap) { gap = L[k] - L[k - 1]; ga = L[k - 1]; gb = L[k]; }
        var lastI = L.length ? L[L.length - 1] : -1;
        out.sum = [{ l: "Record closes", v: L.length, f: "n" }, { l: "Latest record", v: lastI >= 0 ? C[lastI] : null, f: "num", sub: lastI >= 0 && dP(lastI) },
          { l: "Now vs record", v: C[N - 1] / ATH[N - 1] - 1, f: "pct" }, { l: "Longest wait", v: ga >= 0 ? days(ga, gb) : null, f: "days" }];
        out.head = ["Year", "Record closes", "First", "Last", "Highest"];
        out.rows = Object.keys(yrs).sort().reverse().map(function (y) { var Y = yrs[y]; return { a: Y[0], b: Y[Y.length - 1], cells: [y, Y.length, dP(Y[0]), dP(Y[Y.length - 1]), f2(C[Y[Y.length - 1]])] }; });
        var by = Object.keys(yrs).sort(function (a, b) { return yrs[b].length - yrs[a].length; })[0];
        out.ins = L.length ? ["The Nifty closed at a new record " + L.length + " times in this period" + (by ? " — most in " + by + " (" + yrs[by].length + ")." : "."),
          ga >= 0 ? "The longest wait between two records was " + dur(ga, gb) + " (" + dP(ga) + " → " + dP(gb) + ")." : "",
          C[N - 1] >= ATH[N - 1] ? "Today is a record close." : "Today it is " + pa(1 - C[N - 1] / ATH[N - 1]) + " below the record of " + f2(ATH[N - 1]) + "."] : ["No new record in this period."];
        return out;
      } },
    gaps: { n: "Gaps", ic: "⇅", ps: [{ k: "x", t: "rng", l: "Gap of at least", min: 0.3, max: 5, step: 0.1, def: 1, u: "%", chips: [0.5, 1, 2, 3] },
      { k: "dir", t: "seg", l: "Which", o: [["both", "Both"], ["up", "Gap up"], ["down", "Gap down"]], def: "both" }],
      lab: function (p) { return "Gap " + (p.dir === "both" ? "up/down" : p.dir) + " of " + p.x + "%+"; },
      run: function (p, A, B) {
        var x = p.x / 100, L = [];
        for (var i = Math.max(1, A); i <= B; i++) { var g = O[i] / C[i - 1] - 1; if ((p.dir !== "down" && g >= x) || (p.dir !== "up" && g <= -x)) L.push({ i: i, g: g, fill: g > 0 ? LO[i] <= C[i - 1] : HI[i] >= C[i - 1] }); }
        var out = { ranges: [], lines: [], dots: L.map(function (e) { return { i: e.i, c: e.g > 0 ? "win" : RED, s: 3.5 }; }) };
        var fl = L.filter(function (e) { return e.fill; }).length, gu = L.filter(function (e) { return e.g > 0; }), gd = L.filter(function (e) { return e.g < 0; });
        var dayU = st(gu.map(function (e) { return C[e.i] / O[e.i] - 1; })), dayD = st(gd.map(function (e) { return C[e.i] / O[e.i] - 1; }));
        out.sum = [{ l: "Gaps", v: L.length, f: "n" }, { l: "Gap ups", v: gu.length, f: "n" }, { l: "Gap downs", v: gd.length, f: "n" }, { l: "Filled same day", v: L.length ? fl / L.length : null, f: "share" },
          { l: "Open→close after gap up", v: dayU && dayU.avg, f: "pct" }, { l: "Open→close after gap down", v: dayD && dayD.avg, f: "pct" }];
        out.head = ["Date", "Gap", "Open → close", "Day change", "Filled?"];
        out.rows = L.slice().reverse().map(function (e) { var oc = C[e.i] / O[e.i] - 1; return { a: e.i, b: e.i, cells: [dP(e.i) + noteCause(e.i), '<b class="' + cls(e.g) + '">' + pc(e.g, 2) + "</b>", '<span class="' + cls(oc) + '">' + pc(oc, 2) + "</span>", '<span class="' + cls(CH[e.i]) + '">' + pc(CH[e.i], 2) + "</span>", e.fill ? "yes" : "no"] }; });
        out.ins = L.length ? ["The Nifty opened " + p.x + "% or more away from the last close " + L.length + (L.length === 1 ? " time. " : " times. ") + Math.round(100 * fl / L.length) + "% of these gaps were 'filled' (price came back to the last close) the same day.",
          "Gap = open vs previous close. Index opening prices can be a little noisy in the first minutes."] : ["No gap of " + p.x + "% or more in this period."];
        return out;
      } },
    years: { n: "Years", ic: "▮", ps: [], lab: function () { return "Yearly returns"; },
      run: function (p, A, B) {
        var last = {}; for (var i = 0; i <= B; i++) last[DS[i].slice(0, 4)] = i;
        var ys = Object.keys(last).sort(), Y = [];
        ys.forEach(function (y, j) { if (!j) return; var a = last[ys[j - 1]], b = last[y]; if (b < A) return; Y.push({ y: y, a: a, b: b, r: C[b] / C[a] - 1, part: DS[N - 1].slice(0, 4) === y && DS[N - 1].slice(5) < "12-24" }); });
        var full = Y.filter(function (x) { return !x.part; }), s = st(full.map(function (x) { return x.r; })), out = { dots: [], lines: [], ranges: Y.map(function (x) { return { a: x.a, b: x.b, c: x.r >= 0 ? "upf" : "dnf" }; }) };
        var cagr = Y.length ? Math.pow(C[B] / C[Y[0].a], 365.25 / Math.max(1, days(Y[0].a, B))) - 1 : null;
        var mx = Math.max.apply(null, Y.map(function (x) { return Math.abs(x.r); }).concat([0.05]));
        out.sum = [{ l: "Years", v: full.length, f: "n" }, { l: "Years that rose", v: s && s.pos, f: "share" }, { l: "Average year", v: s && s.avg, f: "pct" },
          { l: "Best", v: s && s.max, f: "pct" }, { l: "Worst", v: s && s.min, f: "pct" }, { l: "Yearly growth (CAGR)", v: cagr, f: "pct" }];
        out.extra = '<div class="niYb">' + Y.map(function (x) { return '<div class="niYr" data-a="' + x.a + '" data-b="' + x.b + '"><span>' + x.y + (x.part ? "*" : "") + '</span><i class="' + (x.r >= 0 ? "u" : "d") + '" style="--h:' + (100 * Math.abs(x.r) / mx).toFixed(1) + '%"></i><b class="' + cls(x.r) + '">' + pc(x.r) + "</b></div>"; }).join("") + "</div>" + (Y.some(function (x) { return x.part; }) ? '<p class="niFn">* this year so far</p>' : "");
        out.ins = s ? ["The Nifty rose in " + Math.round(s.pos * s.n) + " of " + s.n + " full years. Average year " + pc(s.avg) + ", best " + pc(s.max) + ", worst " + pc(s.min) + ".",
          "Over the whole period it grew about " + pc(cagr) + " a year (price only, dividends not included)."] : [];
        out.head = null; return out;
      } },
    invest: { n: "If I invested", ic: "₹", ps: [{ k: "mode", t: "seg", l: "Way", o: [["sip", "Monthly SIP"], ["lump", "One time"]], def: "sip" },
      { k: "amt", t: "rng", l: "Amount", min: 500, max: 500000, step: 500, def: 10000, u: "₹", log: true, chips: [5000, 10000, 25000, 100000] },
      { k: "h", t: "seg", l: "Compare every start over", o: [["3", "3 yrs"], ["5", "5 yrs"], ["7", "7 yrs"], ["10", "10 yrs"]], def: "5" }],
      lab: function (p) { return (p.mode === "sip" ? "SIP of " : "One-time ") + rupee(p.amt) + " in the Nifty"; },
      run: function (p, A, B) {
        function months(a, b) { var L = [], m = ""; for (var i = a; i <= b; i++) { var k = DS[i].slice(0, 7); if (k !== m) { L.push(i); m = k; } } return L; }
        function sim(a, b) { if (p.mode === "lump") { return { inv: p.amt, val: p.amt * C[b] / C[a], r: Math.pow(C[b] / C[a], 365.25 / Math.max(1, days(a, b))) - 1, buys: [a] }; }
          var B2 = months(a, b), u = 0, cf = []; B2.forEach(function (i) { u += p.amt / C[i]; cf.push([T[i], -p.amt]); }); var val = u * C[b]; cf.push([T[b], val]);
          return { inv: p.amt * B2.length, val: val, r: xirr(cf), buys: B2 }; }
        var main = sim(A, B), h = +p.h, out = { ranges: [{ a: A, b: B, c: "acc" }], lines: [], dots: p.mode === "sip" ? main.buys.map(function (i) { return { i: i, c: BLU, s: 1.6 }; }) : [{ i: A, c: BLU, s: 5 }] };
        var starts = months(0, N - 1), W = [];
        starts.forEach(function (s) { var e = idxOf(new Date(T[s] + h * 365.25 * 864e5).toISOString().slice(0, 10)); if (e > 0 && e < N && T[e] - T[s] >= (h * 365.25 - 7) * 864e5) W.push({ a: s, b: e, r: sim(s, e).r }); });
        var sw = st(W.map(function (w) { return w.r; })), bw = W.length ? W.reduce(function (m, w) { return w.r > m.r ? w : m; }) : null, ww = W.length ? W.reduce(function (m, w) { return w.r < m.r ? w : m; }) : null;
        out.sum = [{ l: "Put in", v: main.inv, f: "rs" }, { l: "Worth now", v: main.val, f: "rs" }, { l: "Gain", v: main.val - main.inv, f: "rs" }, { l: p.mode === "sip" ? "Return a year (XIRR)" : "Return a year (CAGR)", v: main.r, f: "pct" },
          { l: "Avg of every " + h + "-yr start", v: sw && sw.avg, f: "pct" }, { l: "Worst " + h + "-yr start", v: sw && sw.min, f: "pct" }];
        var yl = {}; for (var i = A; i <= B; i++) yl[DS[i].slice(0, 4)] = i;
        out.head = ["Year end", "Put in so far", "Worth", "Gain"];
        out.rows = Object.keys(yl).sort().reverse().map(function (y) { var b = yl[y], s = sim(A, b); return { a: A, b: b, cells: [y + (b === N - 1 ? " (now)" : ""), rupee(s.inv), rupee(s.val), '<span class="' + cls(s.val - s.inv) + '">' + rupee(s.val - s.inv) + "</span>"] }; });
        out.ins = [(p.mode === "sip" ? rupee(p.amt) + " every month from " + dM(A) : rupee(p.amt) + " once in " + dM(A)) + " would be worth " + rupee(main.val) + " today — " + pc(main.r) + " a year.",
          sw ? "Looking at every possible " + h + "-year period since " + DS[0].slice(0, 4) + " (" + sw.n + " start months): average " + pc(sw.avg) + " a year, best " + pc(bw.r) + " (start " + dM(bw.a) + "), worst " + pc(ww.r) + " (start " + dM(ww.a) + ")." : "",
          "Nifty price index only — dividends, costs and taxes not included. A past result, not a promise."];
        return out;
      } },
    events: { n: "Event days", ic: "◎", ps: [{ k: "ty", t: "multi", l: "Events", o: [["rbi", "RBI policy"], ["fed", "US Fed"], ["budget", "Budget"], ["elec", "Elections"], ["muhurat", "Diwali Muhurat"], ["expiry", "F&O expiry"]], def: ["rbi", "fed", "budget", "elec", "muhurat"] }],
      lab: function (p) { return "Nifty on event days"; },
      run: function (p, A, B) {
        var TY = (EV && EV.types) || {}, COL = { rbi: BLU, fed: PUR, budget: AMB, elec: RED, muhurat: GOLD, expiry: "#2DD4BF" }, L = [];
        (p.ty || []).forEach(function (k) { var t = TY[k]; if (!t) return; t.d.forEach(function (d) { var i = idxOf(d[0], t.next); if (i < 1 || i < A || i > B || (T[i] - Date.parse(d[0] + "T00:00:00Z")) / 864e5 > 5 || (t.exact && DS[i] !== d[0])) return; L.push({ i: i, k: k, d: d[0], note: d[1] }); });
          if (t.rule && k === "expiry") expiries(A, B).forEach(function (e) { L.push({ i: e.i, k: k, d: e.d, note: e.note }); }); });
        L.sort(function (a, b) { return a.i - b.i; });
        var norm = st(CH.slice(Math.max(1, A), B + 1).map(Math.abs)), out = { ranges: [], lines: [], dots: L.map(function (e) { return { i: e.i, c: COL[e.k], s: 4 }; }) };
        var per = Object.keys(TY).filter(function (k) { return (p.ty || []).indexOf(k) >= 0; }).map(function (k) { var X = L.filter(function (e) { return e.k === k; }); return { k: k, n: TY[k].n, s: st(X.map(function (e) { return CH[e.i]; })), a: st(X.map(function (e) { return Math.abs(CH[e.i]); })) }; });
        var all = st(L.map(function (e) { return Math.abs(CH[e.i]); }));
        out.sum = [{ l: "Event days", v: L.length, f: "n" }, { l: "Avg size of move", v: all && all.avg, f: "pa" }, { l: "Normal day (avg size)", v: norm && norm.avg, f: "pa" }];
        out.extra = '<table class="niHz"><tr><th></th><th>Days</th><th>Avg move</th><th>Avg size</th><th>Best</th><th>Worst</th><th>Rose</th></tr>' + per.map(function (r) { var s = r.s;
          return '<tr><th><i class="niDot" style="background:' + COL[r.k] + '"></i>' + esc(r.n) + "</th>" + (s ? "<td>" + s.n + '</td><td class="' + cls(s.avg) + '">' + pc(s.avg, 2) + "</td><td>" + pa(r.a.avg, 2) + '</td><td class="pos">' + pc(s.max, 2) + '</td><td class="neg">' + pc(s.min, 2) + "</td><td>" + Math.round(s.pos * 100) + "%</td>" : '<td colspan="6" class="muted">none in this period</td>') + "</tr>"; }).join("") + "</table>";
        out.head = ["Date", "Event", "Nifty that session", "Next week"];
        out.rows = L.slice().reverse().map(function (e) { return { a: e.i, b: e.i, cells: [dP(e.i) + (TY[e.k].next ? "<small>US decision " + e.d.slice(8) + "/" + e.d.slice(5, 7) + "</small>" : DS[e.i] !== e.d ? "<small>next session</small>" : ""), '<i class="niDot" style="background:' + COL[e.k] + '"></i>' + esc(TY[e.k].n) + (e.note ? " <small>" + esc(e.note) + "</small>" : ""), '<b class="' + cls(CH[e.i]) + '">' + pc(CH[e.i], 2) + "</b>", '<span class="' + cls(fwd(e.i, 5)) + '">' + pc(fwd(e.i, 5)) + "</span>"] }; });
        var hot = per.filter(function (r) { return r.a; }).sort(function (a, b) { return b.a.avg - a.a.avg; })[0];
        var rt = hot && norm && norm.avg ? hot.a.avg / norm.avg : 0;
        out.ins = L.length ? [!hot ? "" : rt >= 1.15 ? "The biggest moves came on " + hot.n + " days: average size " + pa(hot.a.avg, 2) + ", about " + rt.toFixed(1) + "× a normal day (" + pa(norm.avg, 2) + ")."
          : "Even on " + hot.n + " days (the busiest type here) the Nifty moved about as much as on a normal day (" + pa(hot.a.avg, 2) + " vs " + pa(norm.avg, 2) + ") — markets often expect the news before it comes.",
          "US Fed decisions come at night in India, so we measure the next Indian session.",
          "Sources: " + per.map(function (r) { return TY[r.k].src; }).join(" · ")] : ["No event days in this period."];
        return out;
      } },
    vol: { n: "Volatility", ic: "〰", ps: [{ k: "th", t: "rng", l: "Calm vs stormy line (yearly %)", min: 8, max: 60, step: 1, def: 20, u: "%", chips: [15, 20, 25, 35] }],
      lab: function (p) { return "Stormy periods (volatility above " + p.th + "%)"; },
      run: function (p, A, B) {
        var V = [], n = 20; for (var i = 0; i < N; i++) { if (i < n) { V.push(null); continue; } var s = 0, s2 = 0; for (var k = i - n + 1; k <= i; k++) { var r = Math.log(C[k] / C[k - 1]); s += r; s2 += r * r; } var m = s / n; V.push(Math.sqrt(Math.max(0, s2 / n - m * m) * (n / (n - 1))) * Math.sqrt(252)); }
        var th = p.th / 100, Z = [], z = -1;
        for (var j = A; j <= B + 1; j++) { var on = j <= B && V[j] != null && V[j] > th; if (on && z < 0) z = j; if (!on && z >= 0) { Z.push({ a: z, b: j - 1, pk: Math.max.apply(null, V.slice(z, j)) }); z = -1; } }
        var inZ = Z.reduce(function (s, e) { return s + e.b - e.a + 1; }, 0), out = { lines: [], dots: [], ranges: Z.map(function (e) { return { a: e.a, b: e.b, c: "vol" }; }) };
        var ch = st(Z.map(function (e) { return C[e.b] / C[e.a] - 1; })), aft = st(Z.map(function (e) { return fwd(e.b, 63); }));
        out.sum = [{ l: "Volatility now", v: V[N - 1], f: "pa" }, { l: "Stormy periods", v: Z.length, f: "n" }, { l: "Time spent stormy", v: inZ / Math.max(1, B - A + 1), f: "share" },
          { l: "3 months after a storm (avg)", v: aft && aft.avg, f: "pct" }];
        out.head = ["From", "To", "Length", "Peak volatility", "Nifty during"];
        out.rows = Z.slice().reverse().map(function (e) { return { a: e.a, b: e.b, cells: [dP(e.a), dP(e.b), dur(e.a, e.b), pa(e.pk, 0), '<span class="' + cls(C[e.b] / C[e.a] - 1) + '">' + pc(C[e.b] / C[e.a] - 1) + "</span>"] }; });
        out.ins = ["Volatility = how much the Nifty swings day to day (last 20 sessions, as a yearly %). Today it is " + pa(V[N - 1], 0) + (V[N - 1] > th ? " — above your line (stormy)." : " — below your line (calm)."),
          Z.length ? "It was stormy " + Math.round(100 * inZ / Math.max(1, B - A + 1)) + "% of the time in this period, in " + Z.length + " separate spells." : "No stormy spell in this period."];
        out.vnow = V[N - 1]; return out;
      } },
    week: { n: "Weekdays", ic: "◷", ps: [], lab: function () { return "Weekday & month-turn effects"; },
      run: function (p, A, B) {
        var by = [[], [], [], [], []], turn = [], rest = [];
        for (var i = Math.max(1, A); i <= B; i++) { var wd = new Date(T[i]).getUTCDay(); if (wd >= 1 && wd <= 5) by[wd - 1].push(CH[i]);
          var m = DS[i].slice(0, 7), endM = i + 2 < N && DS[i + 2].slice(0, 7) !== m, startM = i - 3 >= 0 && DS[i - 3].slice(0, 7) !== m;
          (endM || startM ? turn : rest).push(CH[i]); }
        var S5 = by.map(st), st1 = st(turn), st2 = st(rest), mx = Math.max.apply(null, S5.map(function (s) { return s ? Math.abs(s.avg) : 0; }).concat([0.0005]));
        var out = { ranges: [], dots: [], lines: [] };
        out.sum = [{ l: "Month-turn days (avg)", v: st1 && st1.avg, f: "pct2" }, { l: "Other days (avg)", v: st2 && st2.avg, f: "pct2" }, { l: "Up days", v: st(CH.slice(Math.max(1, A), B + 1)).pos, f: "share" }];
        out.extra = '<div class="niWk">' + S5.map(function (s, k) { return s ? '<div><span>' + WD[k] + '</span><i class="' + (s.avg >= 0 ? "u" : "d") + '" style="--h:' + (100 * Math.abs(s.avg) / mx).toFixed(0) + '%"></i><b class="' + cls(s.avg) + '">' + pc(s.avg, 3) + "</b><small>up " + Math.round(s.pos * 100) + "% · " + s.n + " days</small></div>" : ""; }).join("") + "</div>";
        var bw = S5.map(function (s, k) { return { k: k, s: s }; }).filter(function (o) { return o.s; }).sort(function (a, b) { return b.s.avg - a.s.avg; });
        out.ins = bw.length ? ["Best weekday on average: " + WD[bw[0].k] + " (" + pc(bw[0].s.avg, 3) + "); weakest: " + WD[bw[bw.length - 1].k] + " (" + pc(bw[bw.length - 1].s.avg, 3) + "). These differences are tiny — don't read too much into them.",
          st1 && st2 ? "Month-turn days (last 2 + first 3 sessions of a month) averaged " + pc(st1.avg, 3) + " vs " + pc(st2.avg, 3) + " on other days." : ""] : [];
        out.head = null; return out;
      } }
  };
  var ORDER = ["falls", "rises", "big", "recover", "streak", "next", "months", "ath", "gaps", "years", "invest", "events", "vol", "week"];

  function xirr(cf) {
    function f(r) { var s = 0, t0 = cf[0][0]; cf.forEach(function (c) { s += c[1] / Math.pow(1 + r, (c[0] - t0) / (365.25 * 864e5)); }); return s; }
    var lo = -0.95, hi = 5, flo = f(lo), fhi = f(hi); if (flo * fhi > 0) return null;
    for (var k = 0; k < 90; k++) { var mid = (lo + hi) / 2, fm = f(mid); if (fm * flo > 0) { lo = mid; flo = fm; } else hi = mid; }
    return (lo + hi) / 2;
  }

  /* ---------- layout ---------- */
  var el = null, cv = null, ctx = null, view = null, OUT = null, OUT2 = null, prog = 1, anim = 0, flash = null, tipI = -1, ro = null;
  function render(host) {
    el = host; if (!el) return;
    if (!N) { el.innerHTML = ""; el.classList.add("hidden"); return; }
    el.classList.remove("hidden");
    el.innerHTML = '<div class="niTop"><div class="hmBox niChart"><div class="niBar"><div class="hmRng niRng">' + ["1Y", "3Y", "5Y", "10Y", "All"].map(function (r) { return '<button data-r="' + r + '"' + (S.rng === r ? ' class="on"' : "") + ">" + r + "</button>"; }).join("") +
      '</div><button class="niLog' + (S.log ? " on" : "") + '" id="niLog">Log</button><button class="niRst hidden" id="niRst">Reset zoom</button><span class="niTitle" id="niTitle"></span>' + (R.ap ? '<span class="niAp" title="' + esc(R.note || "") + '">≈ approx data</span>' : "") + '</div>' +
      '<div class="niCvW" id="niCvW"><canvas id="niCv"></canvas><div class="niTip hidden" id="niTip"></div></div></div>' +
      '<div class="hmBox niCtl" id="niCtl"></div></div><div class="hmBox niRes" id="niRes"></div>';
    cv = $("#niCv"); ctx = cv.getContext("2d");
    $$(".niRng button", el).forEach(function (b) { b.onclick = function () { tapSound(); S.rng = b.dataset.r; save(); $$(".niRng button", el).forEach(function (x) { x.classList.toggle("on", x === b); }); run(true); }; });
    $("#niLog").onclick = function () { tapSound(); S.log = !S.log; save(); this.classList.toggle("on", S.log); draw(); };
    $("#niRst").onclick = function () { tapSound(); var w = win(); tweenView(w[0], w[1]); };
    touch();
    if (ro) ro.disconnect(); ro = new ResizeObserver(function () { size(); draw(); }); ro.observe($("#niCvW"));
    run(true);
  }
  function size() { var w = $("#niCvW"); if (!w || !cv) return; var r = devicePixelRatio || 1; cv.width = Math.max(10, w.clientWidth * r); cv.height = Math.max(10, w.clientHeight * r); cv.style.width = w.clientWidth + "px"; cv.style.height = w.clientHeight + "px"; }

  /* run the study (and the 2nd one), then redraw chart + panel + results */
  function run(animate) {
    var w = win(); view = { a: w[0], b: w[1] }; flash = null;
    OUT = STU[S.st].run(P(S.st), w[0], w[1]); OUT2 = S.st2 && STU[S.st2] ? STU[S.st2].run(P(S.st2), w[0], w[1]) : null;
    $("#niTitle").textContent = STU[S.st].lab(P(S.st)) + (OUT2 ? " + " + STU[S.st2].lab(P(S.st2)) : "");
    panel(); results(); size();
    if (animate && !matchMedia("(prefers-reduced-motion: reduce)").matches) { var t0 = performance.now(); cancelAnimationFrame(anim);
      (function f(t) { prog = Math.min(1, (t - t0) / 1100); draw(); if (prog < 1) anim = requestAnimationFrame(f); })(t0); }
    else { prog = 1; draw(); }
  }
  function rerun() { var keep = view; run(false); if (keep) { view = keep; draw(); } }

  /* ---------- control panel ---------- */
  function nowLine() {
    var i = N - 1, dd = 1 - C[i] / ATH[i], pk = i; while (pk > 0 && C[pk] !== ATH[i]) pk--;
    var m1 = fwd(Math.max(0, i - 21), 21), y1 = i >= 252 ? C[i] / C[i - 252] - 1 : null;
    return '<div class="niNow"><b>' + f2(C[i]) + '</b><span class="' + cls(CH[i]) + '">' + pc(CH[i], 2) + '</span><small>' + dP(i) + "</small>" +
      '<p>' + (dd <= 0 ? "At a record high today." : pa(dd) + " below the record of " + f0(ATH[i]) + " (" + dP(pk) + ").") + " 1 month " + '<em class="' + cls(m1) + '">' + pc(m1) + "</em> · 1 year " + '<em class="' + cls(y1) + '">' + pc(y1) + "</em></p></div>";
  }
  function chipRow(sel, cur, skip) { return '<div class="niPick" data-sel="' + sel + '">' + ORDER.filter(function (k) { return k !== skip; }).map(function (k) { return '<button data-k="' + k + '"' + (cur === k ? ' class="on"' : "") + "><i>" + STU[k].ic + "</i>" + STU[k].n + "</button>"; }).join("") + "</div>"; }
  function fmtP(d, v) { return d.u === "₹" ? rupee(v) : (+v).toString() + (d.u || ""); }
  function setRow(id, d, p) {
    var v = p[d.k];
    if (d.hide && d.hide(p)) return "";
    if (d.t === "rng") {
      var pos = d.log ? (Math.log(v) - Math.log(d.min)) / (Math.log(d.max) - Math.log(d.min)) * 1000 : v;
      return '<div class="niSet"><label>' + esc(d.l) + '<b id="niV_' + id + d.k + '">' + fmtP(d, v) + "</b></label>" +
        '<input type="range" class="niR" data-id="' + id + '" data-k="' + d.k + '" min="' + (d.log ? 0 : d.min) + '" max="' + (d.log ? 1000 : d.max) + '" step="' + (d.log ? 1 : d.step) + '" value="' + pos + '">' +
        (d.chips ? '<div class="niQ">' + d.chips.map(function (c) { return '<button data-id="' + id + '" data-k="' + d.k + '" data-v="' + c + '"' + (+c === +v ? ' class="on"' : "") + ">" + fmtP(d, c) + "</button>"; }).join("") + "</div>" : "") + "</div>";
    }
    if (d.t === "seg" || d.t === "sel") return '<div class="niSet"><label>' + esc(d.l) + '</label><div class="niSeg' + (d.t === "sel" ? " wrap" : "") + '">' + d.o.map(function (o) { return '<button data-id="' + id + '" data-k="' + d.k + '" data-v="' + o[0] + '"' + (String(v) === o[0] ? ' class="on"' : "") + ">" + esc(o[1]) + "</button>"; }).join("") + "</div></div>";
    if (d.t === "multi") return '<div class="niSet"><label>' + esc(d.l) + '</label><div class="niSeg wrap">' + d.o.map(function (o) { return '<button data-id="' + id + '" data-k="' + d.k + '" data-m="' + o[0] + '"' + (v.indexOf(o[0]) >= 0 ? ' class="on"' : "") + ">" + esc(o[1]) + "</button>"; }).join("") + "</div></div>";
    return "";
  }
  function setP(id, k, v) { S.p[id] = S.p[id] || {}; S.p[id][k] = v; save(); }
  function panel() {
    var c = $("#niCtl"), p = P(S.st), p2 = S.st2 ? P(S.st2) : null;
    c.innerHTML = nowLine() + chipRow("1", S.st) +
      '<div class="niSets">' + STU[S.st].ps.map(function (d) { return setRow(S.st, d, p); }).join("") + "</div>" +
      '<div class="niTwo"><button class="niAdd' + (S.st2 ? " on" : "") + '" id="niAdd">' + (S.st2 ? "＋ " + STU[S.st2].n + " (dots)  ✕" : "＋ Combine a 2nd study") + "</button>" +
      (S.open2 && !S.st2 ? chipRow("2", "", S.st) : "") + (S.st2 ? '<div class="niSets two">' + STU[S.st2].ps.map(function (d) { return setRow(S.st2, d, p2); }).join("") + "</div>" : "") + "</div>" +
      '<div class="niMy"><div class="niMyH"><b>My studies</b><button id="niSave">★ Save this</button></div><div class="niMyL">' +
      (S.saved.length ? S.saved.map(function (s, i) { return '<span class="niMs" data-i="' + i + '"><button data-load="' + i + '">' + esc(s.n) + '</button><button data-del="' + i + '" aria-label="Delete">✕</button></span>'; }).join("") : '<small class="muted">Save a study to open it again with one tap.</small>') + "</div></div>";
    $$('.niPick[data-sel="1"] button', c).forEach(function (b) { b.onclick = function () { tapSound(); S.st = b.dataset.k; if (S.st2 === S.st) S.st2 = ""; save(); run(true); }; });
    $$('.niPick[data-sel="2"] button', c).forEach(function (b) { b.onclick = function () { tapSound(); S.st2 = b.dataset.k; S.open2 = false; save(); rerun(); }; });
    $("#niAdd").onclick = function () { tapSound(); if (S.st2) { S.st2 = ""; S.open2 = false; save(); rerun(); } else { S.open2 = !S.open2; panel(); } };
    var pend = 0;
    $$(".niR", c).forEach(function (r) { r.oninput = function () { var id = r.dataset.id, d = STU[id].ps.filter(function (x) { return x.k === r.dataset.k; })[0], v = +r.value;
      if (d.log) { v = Math.exp(Math.log(d.min) + v / 1000 * (Math.log(d.max) - Math.log(d.min))); v = Math.max(d.min, Math.round(v / d.step) * d.step); }
      setP(id, d.k, v); $("#niV_" + id + d.k).textContent = fmtP(d, v); cancelAnimationFrame(pend); pend = requestAnimationFrame(function () { soft(); }); };
      r.onchange = function () { panel(); }; });
    $$(".niQ button, .niSeg button", c).forEach(function (b) { b.onclick = function () { tapSound(); var id = b.dataset.id, k = b.dataset.k;
      if (b.dataset.m) { var cur = P(id)[k].slice(), j = cur.indexOf(b.dataset.m); if (j >= 0) { if (cur.length > 1) cur.splice(j, 1); } else cur.push(b.dataset.m); setP(id, k, cur); }
      else { var d = STU[id].ps.filter(function (x) { return x.k === k; })[0]; setP(id, k, d.t === "rng" ? +b.dataset.v : b.dataset.v); }
      soft(); panel(); }; });
    $("#niSave").onclick = function () { tapSound(); var n = STU[S.st].lab(P(S.st)) + (S.st2 ? " + " + STU[S.st2].n : "") + " · " + S.rng;
      if (S.saved.some(function (s) { return s.n === n; })) return; S.saved.unshift({ n: n, st: S.st, st2: S.st2 || "", rng: S.rng, p: JSON.parse(JSON.stringify(S.p)) }); S.saved = S.saved.slice(0, 20); save(); panel(); };
    $$("[data-load]", c).forEach(function (b) { b.onclick = function () { tapSound(); var s = S.saved[+b.dataset.load]; S.st = s.st; S.st2 = s.st2; S.rng = s.rng; S.p = JSON.parse(JSON.stringify(s.p)); save();
      $$(".niRng button", el).forEach(function (x) { x.classList.toggle("on", x.dataset.r === S.rng); }); run(true); }; });
    $$("[data-del]", c).forEach(function (b) { b.onclick = function () { tapSound(); S.saved.splice(+b.dataset.del, 1); save(); panel(); }; });
  }
  // a setting changed: recompute, keep the zoom, quick redraw (no big animation)
  function soft() { var keep = view, w = win(); OUT = STU[S.st].run(P(S.st), w[0], w[1]); OUT2 = S.st2 ? STU[S.st2].run(P(S.st2), w[0], w[1]) : null;
    $("#niTitle").textContent = STU[S.st].lab(P(S.st)) + (OUT2 ? " + " + STU[S.st2].lab(P(S.st2)) : ""); view = keep; prog = 1; draw(); results(true); }

  /* ---------- results ---------- */
  function fmtV(x) { var v = x.v; if (!isN(v)) return "–";
    switch (x.f) { case "n": return f0(v) + (x.u || ""); case "pct": return pc(v); case "pct2": return pc(v, 3); case "pa": return pa(v, 2); case "share": return Math.round(v * 100) + "%";
      case "days": return Math.round(v) < 60 ? Math.round(v) + " days" : Math.round(v) < 730 ? (v / 30.44).toFixed(1) + " months" : (v / 365.25).toFixed(1) + " years";
      case "rs": return rupee(v); case "num": return f2(v); } return String(v); }
  function results(quick) {
    var r = $("#niRes"), o = OUT; if (!r || !o) return;
    var rows = o.rows || [], head = o.head;
    r.innerHTML = '<div class="niSum">' + (o.sum || []).map(function (x, k) { return '<div class="niS" style="--k:' + k + '"><span>' + esc(x.l) + '</span><b class="' + (x.f === "pct" || x.f === "pct2" ? cls(x.v) : "") + '" data-v="' + (isN(x.v) ? x.v : "") + '" data-k="' + k + '">' + fmtV(x) + "</b>" + (x.sub ? "<small>" + esc(x.sub) + "</small>" : "") + "</div>"; }).join("") + "</div>" +
      '<div class="niIns">' + (o.ins || []).filter(Boolean).map(function (t) { return "<p>" + esc(t) + "</p>"; }).join("") + "</div>" +
      (o.extra || "") +
      (head && rows.length ? '<div class="niTbl"><div class="niTh" style="--n:' + head.length + '">' + head.map(function (h) { return "<span>" + esc(h) + "</span>"; }).join("") + '</div><div class="niTl">' +
        rows.slice(0, 250).map(function (x, i) { return '<button class="niTr" data-a="' + x.a + '" data-b="' + x.b + '" style="--n:' + head.length + '">' + x.cells.map(function (c) { return "<span>" + c + "</span>"; }).join("") + "</button>"; }).join("") + "</div></div>" : "") +
      (OUT2 ? '<p class="niFn niFn2"><i class="niDot ring"></i>Dots: ' + esc(STU[S.st2].lab(P(S.st2))) + " — " + esc(((OUT2.sum || [])[0] || {}).l || "") + " " + fmtV((OUT2.sum || [])[0] || {}) + "</p>" : "") +
      '<p class="niFn">Nifty 50 daily closes ' + esc(DS[0].slice(0, 4)) + "–" + esc(dP(N - 1)) + ' · <a class="srcLink" href="' + esc(R.url) + '" target="_blank" rel="noopener">' + (R.ap ? "≈ " : "") + esc(R.src) + "</a>" + (R.ap && R.note ? " · " + esc(R.note) : "") + " · calculated in the app · price index (no dividends) · history, not a forecast</p>";
    $$("[data-a]", r).forEach(function (b) { b.onclick = function () { tapSound(); var a = +b.dataset.a, z = +b.dataset.b, pad = Math.max(8, (z - a) * 0.35);
      flash = { a: a, b: z, t: performance.now() }; tweenView(Math.max(0, a - pad), Math.min(N - 1, z + pad)); $("#niCvW").scrollIntoView({ behavior: "smooth", block: "nearest" }); }; });
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var L = $$(".niS b", r).filter(function (b) { return b.dataset.v !== ""; }), t0 = performance.now(), sums = o.sum;
    (function f(t) { var k = Math.min(1, (t - t0) / (quick ? 350 : 900)), e = 1 - Math.pow(1 - k, 3);
      L.forEach(function (b) { var x = sums[+b.dataset.k], v = +b.dataset.v; b.textContent = fmtV({ v: x.f === "n" ? Math.round(v * e) : v * e, f: x.f, u: x.u }); });
      if (k < 1) requestAnimationFrame(f); })(t0);
  }

  /* ---------- chart ---------- */
  function css(n, d) { var v = getComputedStyle(document.body).getPropertyValue(n).trim(); return v || d; }
  function niceStep(x) { var p = Math.pow(10, Math.floor(Math.log10(x))), f = x / p; return (f < 1.5 ? 1 : f < 3 ? 2 : f < 7 ? 5 : 10) * p; }
  function col(c, G) { return c === "win" ? G : c; }
  function geo() { var r = devicePixelRatio || 1, W = cv.width / r, Hh = cv.height / r; return { r: r, W: W, H: Hh, m: { l: 8, r: 64, t: 14, b: 24 } }; }
  function draw() {
    if (!cv || !OUT || !view) return; var g = geo(), W = g.W, Hh = g.H, m = g.m, iw = W - m.l - m.r, ih = Hh - m.t - m.b; if (iw < 40 || ih < 40) return;
    var TX = css("--text", "#eee"), MU = css("--muted", "#999"), LN = css("--line", "#333"), AC = css("--accent", "#E9B949"), G = css("--win", "#34D399");
    ctx.setTransform(g.r, 0, 0, g.r, 0, 0); ctx.clearRect(0, 0, W, Hh);
    var a = view.a, b = view.b, ia = Math.max(0, Math.floor(a)), ib = Math.min(N - 1, Math.ceil(b));
    var lo = Infinity, hi = -Infinity; for (var i = ia; i <= ib; i++) { if (C[i] < lo) lo = C[i]; if (C[i] > hi) hi = C[i]; }
    if (OUT.trail) for (i = ia; i <= ib; i++) lo = Math.min(lo, ATH[i] * (1 - OUT.trail));
    (OUT.lines || []).forEach(function (L) { if (L.b >= ia && L.a <= ib) { lo = Math.min(lo, L.v); hi = Math.max(hi, L.v); } });
    var lg = S.log, pad = lg ? 0.03 : (hi - lo) * 0.06; lo = lg ? lo / (1 + pad) : lo - pad; hi = lg ? hi * (1 + pad) : hi + pad;
    var X = function (i) { return m.l + (i - a) / Math.max(1e-9, b - a) * iw; };
    var Y = lg ? function (v) { return m.t + (1 - (Math.log(v) - Math.log(lo)) / (Math.log(hi) - Math.log(lo))) * ih; } : function (v) { return m.t + (1 - (v - lo) / (hi - lo)) * ih; };
    geo.X = X; geo.Y = Y; geo.lo = lo; geo.hi = hi;
    // grid + price axis
    ctx.font = "10.5px -apple-system, system-ui, sans-serif"; ctx.textBaseline = "middle"; ctx.lineWidth = 1;
    var step = niceStep((hi - lo) / 5);
    for (var v = Math.ceil(lo / step) * step; v <= hi; v += step) { var y = Math.round(Y(v)) + 0.5; ctx.strokeStyle = LN; ctx.globalAlpha = 0.7; ctx.beginPath(); ctx.moveTo(m.l, y); ctx.lineTo(m.l + iw, y); ctx.stroke(); ctx.globalAlpha = 1; ctx.fillStyle = MU; ctx.textAlign = "left"; ctx.fillText(f0(v), m.l + iw + 8, y); }
    // time axis
    var span = (T[ib] - T[ia]) / 864e5, yrs = span > 900, lastK = "", minGap = 54, lastX = -999; ctx.textAlign = "center"; ctx.fillStyle = MU;
    for (i = Math.max(1, ia); i <= ib; i++) { var k = yrs ? DS[i].slice(0, 4) : DS[i].slice(0, 7); if (k !== DS[i - 1].slice(0, yrs ? 4 : 7) && X(i) - lastX > minGap && X(i) > m.l + 10 && X(i) < m.l + iw - 10) {
      if (!yrs && span > 200 && +DS[i].slice(5, 7) % 3 !== 1) continue;
      ctx.fillText(yrs ? k : (DS[i].slice(5, 7) === "01" ? k.slice(0, 4) : MON[+DS[i].slice(5, 7) - 1]), X(i), Hh - 9); lastX = X(i);
      ctx.strokeStyle = LN; ctx.globalAlpha = 0.35; ctx.beginPath(); ctx.moveTo(Math.round(X(i)) + 0.5, m.t); ctx.lineTo(Math.round(X(i)) + 0.5, m.t + ih); ctx.stroke(); ctx.globalAlpha = 1; } }
    ctx.save(); ctx.beginPath(); ctx.rect(m.l, 0, iw * prog, Hh); ctx.clip();
    var mk = Math.max(0, Math.min(1, (prog - 0.35) / 0.65));
    // study bands
    var BAND = { dn: [RED, 0.085], rec: [G, 0.04], up: [G, 0.085], rec2: [AMB, 0.12], vol: [AMB, 0.16], acc: [AC, 0.06], upf: [G, 0.06], dnf: [RED, 0.07] };
    (OUT.ranges || []).forEach(function (rg) { if (rg.b < ia || rg.a > ib) return; var bb = BAND[rg.c] || [AC, 0.1]; ctx.fillStyle = bb[0]; ctx.globalAlpha = bb[1] * mk; var x1 = X(rg.a), x2 = Math.max(X(rg.b), x1 + 1.5); ctx.fillRect(x1, m.t, x2 - x1, ih); });
    if (flash) { var fa = Math.max(0, 1 - (performance.now() - flash.t) / 2600); if (fa > 0) { ctx.fillStyle = AC; ctx.globalAlpha = 0.22 * fa; var fx1 = X(flash.a) - 3, fx2 = X(flash.b) + 3; ctx.fillRect(fx1, m.t, fx2 - fx1, ih); requestAnimationFrame(draw); } else flash = null; }
    ctx.globalAlpha = 1;
    // area + price line
    var grd = ctx.createLinearGradient(0, m.t, 0, m.t + ih); grd.addColorStop(0, hexA(AC, 0.22)); grd.addColorStop(1, hexA(AC, 0));
    ctx.beginPath(); for (i = ia; i <= ib; i++) { if (i === ia) ctx.moveTo(X(i), Y(C[i])); else ctx.lineTo(X(i), Y(C[i])); } ctx.lineTo(X(ib), m.t + ih); ctx.lineTo(X(ia), m.t + ih); ctx.closePath(); ctx.fillStyle = grd; ctx.fill();
    ctx.lineJoin = "round"; ctx.lineWidth = (b - a) < 300 ? 1.8 : 1.4; ctx.strokeStyle = TX; ctx.globalAlpha = 0.92;
    ctx.beginPath(); for (i = ia; i <= ib; i++) { if (i === ia) ctx.moveTo(X(i), Y(C[i])); else ctx.lineTo(X(i), Y(C[i])); } ctx.stroke(); ctx.globalAlpha = 1;
    // colour the line inside falls / rises
    (OUT.ranges || []).forEach(function (rg) { if ((rg.c !== "dn" && rg.c !== "up") || rg.b < ia || rg.a > ib) return; ctx.strokeStyle = rg.c === "dn" ? RED : G; ctx.lineWidth = 2.2; ctx.globalAlpha = mk;
      ctx.beginPath(); for (var j = Math.max(ia, rg.a); j <= Math.min(ib, rg.b); j++) { if (j === Math.max(ia, rg.a)) ctx.moveTo(X(j), Y(C[j])); else ctx.lineTo(X(j), Y(C[j])); } ctx.stroke(); });
    ctx.globalAlpha = 1;
    // the "x% below the record" line (follows the record high)
    if (OUT.trail) { ctx.setLineDash([5, 4]); ctx.strokeStyle = RED; ctx.lineWidth = 1.3; ctx.globalAlpha = 0.85 * mk; ctx.beginPath();
      for (i = ia; i <= ib; i++) { var yy = Y(ATH[i] * (1 - OUT.trail)); if (i === ia) ctx.moveTo(X(i), yy); else ctx.lineTo(X(i), yy); } ctx.stroke(); ctx.setLineDash([]);
      ctx.globalAlpha = mk; ctx.fillStyle = RED; ctx.textAlign = "left"; ctx.font = "600 10.5px -apple-system, system-ui, sans-serif"; ctx.fillText("−" + Math.round(OUT.trail * 100) + "% from record", m.l + 6, Y(ATH[ia] * (1 - OUT.trail)) - 9); }
    (OUT.lines || []).forEach(function (L) { if (L.b < ia || L.a > ib) return; ctx.setLineDash([4, 3]); ctx.strokeStyle = L.c; ctx.lineWidth = 1.3; ctx.globalAlpha = 0.9 * mk; ctx.beginPath(); ctx.moveTo(X(L.a), Y(L.v)); ctx.lineTo(X(L.b) + 6, Y(L.v)); ctx.stroke(); ctx.setLineDash([]); });
    ctx.globalAlpha = 1;
    // dots (main study filled, 2nd study as rings)
    function dots(L, ring) { (L || []).forEach(function (d) { if (d.i < ia || d.i > ib) return; var x = X(d.i), y = Y(C[d.i]), s = (d.s || 3.5) * (0.4 + 0.6 * mk); ctx.globalAlpha = mk;
      ctx.beginPath(); ctx.arc(x, y, ring ? s + 1.5 : s, 0, 6.2832); if (ring) { ctx.strokeStyle = BLU; ctx.lineWidth = 2; ctx.stroke(); } else { ctx.fillStyle = col(d.c, G); ctx.fill(); ctx.strokeStyle = css("--panel-solid", "#111"); ctx.lineWidth = 1; ctx.stroke(); } }); ctx.globalAlpha = 1; }
    dots(OUT.dots, false);
    if (OUT2) dots((OUT2.dots && OUT2.dots.length ? OUT2.dots : (OUT2.ranges || []).map(function (r) { return { i: r.a, s: 3 }; })), true);
    // cause labels for big moves (only when zoomed in enough to read them)
    if (b - a < 420) { ctx.font = "600 10px -apple-system, system-ui, sans-serif"; ctx.textAlign = "center";
      for (i = ia; i <= ib; i++) { var cz = CA[DS[i]]; if (!cz) continue; var cx = X(i), cyy = Y(C[i]) + (CH[i] < 0 ? 18 : -16); ctx.globalAlpha = mk; ctx.fillStyle = CH[i] < 0 ? RED : G; ctx.fillText(cz.s || cz.n, cx, cyy); } ctx.globalAlpha = 1; }
    ctx.restore();
    // last price tag
    var ly = Y(C[ib]); ctx.fillStyle = AC; roundRect(m.l + iw + 2, ly - 9, 60, 18, 4); ctx.fill(); ctx.fillStyle = css("--accent-ink", "#111"); ctx.textAlign = "left"; ctx.font = "700 10.5px -apple-system, system-ui, sans-serif"; ctx.fillText(f0(C[ib]), m.l + iw + 7, ly);
    // cursor
    if (tipI >= ia && tipI <= ib) { var tx = Math.round(X(tipI)) + 0.5; ctx.strokeStyle = TX; ctx.globalAlpha = 0.4; ctx.setLineDash([3, 3]); ctx.beginPath(); ctx.moveTo(tx, m.t); ctx.lineTo(tx, m.t + ih); ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha = 1;
      ctx.beginPath(); ctx.arc(X(tipI), Y(C[tipI]), 4.5, 0, 6.2832); ctx.fillStyle = AC; ctx.fill(); ctx.strokeStyle = TX; ctx.lineWidth = 1.5; ctx.stroke(); }
    var zoomed = view.a > win()[0] + 1 || view.b < win()[1] - 1; $("#niRst").classList.toggle("hidden", !zoomed);
  }
  function roundRect(x, y, w, h, r) { ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); }
  function hexA(c, a) { var m = /^#([0-9a-f]{6})$/i.exec(c); if (!m) { var t = document.createElement("canvas").getContext("2d"); t.fillStyle = c; m = /^#([0-9a-f]{6})$/i.exec(t.fillStyle); if (!m) return "rgba(200,170,80," + a + ")"; }
    var n = parseInt(m[1], 16); return "rgba(" + (n >> 16) + "," + ((n >> 8) & 255) + "," + (n & 255) + "," + a + ")"; }
  function tweenView(a2, b2) { var a1 = view.a, b1 = view.b, t0 = performance.now(); cancelAnimationFrame(anim); prog = 1;
    (function f(t) { var k = Math.min(1, (t - t0) / 450), e = 1 - Math.pow(1 - k, 3); view = { a: a1 + (a2 - a1) * e, b: b1 + (b2 - b1) * e }; draw(); if (k < 1) anim = requestAnimationFrame(f); })(t0); }
  function clampV(a, b) { var span = Math.max(15, Math.min(N - 1, b - a)); if (a < 0) a = 0; if (a + span > N - 1) a = N - 1 - span; return { a: a, b: a + span }; }

  /* ---------- tooltip ---------- */
  function showTip(px) {
    var g = geo(), i = Math.round(view.a + (px - g.m.l) / (g.W - g.m.l - g.m.r) * (view.b - view.a)); i = Math.max(Math.max(0, Math.floor(view.a)), Math.min(Math.min(N - 1, Math.ceil(view.b)), i));
    tipI = i; draw(); var t = $("#niTip"), dd = 1 - C[i] / ATH[i], cz = CA[DS[i]];
    var inF = (OUT.ranges || []).filter(function (r) { return (r.c === "dn" || r.c === "up" || r.c === "vol") && i >= r.a && i <= r.b; })[0];
    t.innerHTML = "<b>" + dP(i) + "</b><div><span>Close</span><em>" + f2(C[i]) + "</em></div><div><span>Day</span><em class=\"" + cls(CH[i]) + "\">" + pc(CH[i], 2) + "</em></div>" +
      "<div><span>Below record</span><em>" + (dd <= 0 ? "record" : "−" + pa(dd)) + "</em></div>" + (O[i] ? '<div class="sm"><span>Open · High · Low</span><em>' + f0(O[i]) + " · " + f0(HI[i]) + " · " + f0(LO[i]) + "</em></div>" : "") +
      (inF && inF.c !== "vol" ? '<div class="sm"><span>' + (inF.c === "dn" ? "In a fall" : "In a rise") + " from " + dP(inF.a) + "</span><em>" + pc(C[i] / C[inF.a] - 1) + "</em></div>" : "") +
      (cz ? '<p class="cz">' + esc(cz.n) + ' <a href="' + esc(cz.url) + '" target="_blank" rel="noopener">source</a></p>' : "");
    t.classList.remove("hidden"); var x = g.m.l + (i - view.a) / (view.b - view.a) * (g.W - g.m.l - g.m.r);
    var tw = t.offsetWidth || 190; t.style.left = (x + 16 + tw > g.W - g.m.r ? x - tw - 16 : x + 16) + "px"; t.style.top = "10px";
  }
  function hideTip() { tipI = -1; var t = $("#niTip"); if (t) t.classList.add("hidden"); draw(); }

  /* ---------- touch: drag = move · pinch = zoom · hold or tap = numbers · double-tap = reset ---------- */
  function touch() {
    var w = $("#niCvW"), pts = {}, md = null, s0 = null, hold = 0, lastTap = 0;
    function xy(e) { var r = w.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; }
    function ids() { return Object.keys(pts); }
    w.addEventListener("pointerdown", function (e) {
      pts[e.pointerId] = xy(e); try { w.setPointerCapture(e.pointerId); } catch (x) {}
      var I = ids();
      if (I.length === 2) { clearTimeout(hold); var p1 = pts[I[0]], p2 = pts[I[1]]; md = "pinch"; s0 = { d: Math.abs(p1.x - p2.x) || 1, mid: (p1.x + p2.x) / 2, a: view.a, b: view.b }; hideTip(); return; }
      md = e.pointerType === "mouse" ? "maybe" : "wait"; s0 = { x: pts[e.pointerId].x, y: pts[e.pointerId].y, a: view.a, b: view.b, t: performance.now() };
      if (e.pointerType !== "mouse") { clearTimeout(hold); hold = setTimeout(function () { if (md === "wait") { md = "scrub"; showTip(s0.x); } }, 230); }
    });
    w.addEventListener("pointermove", function (e) {
      if (!pts[e.pointerId]) { if (e.pointerType === "mouse") showTip(xy(e).x); return; }
      var p = pts[e.pointerId] = xy(e), g = geo(), iw = g.W - g.m.l - g.m.r;
      if (md === "pinch") { var I = ids(); if (I.length < 2) return; var p1 = pts[I[0]], p2 = pts[I[1]], d = Math.abs(p1.x - p2.x) || 1, span0 = s0.b - s0.a, span = span0 * s0.d / d;
        var at = s0.a + (s0.mid - g.m.l) / iw * span0, mid = (p1.x + p2.x) / 2, a = at - (mid - g.m.l) / iw * span; view = clampV(a, a + span); draw(); return; }
      if (md === "scrub") { showTip(p.x); return; }
      var dx = p.x - s0.x, dy = p.y - s0.y;
      if ((md === "wait" || md === "maybe") && Math.abs(dx) > 6 && Math.abs(dx) > Math.abs(dy)) { md = "pan"; clearTimeout(hold); hideTip(); }
      if (md === "wait" && Math.abs(dy) > 8) { clearTimeout(hold); md = "none"; }
      if (md === "maybe" && e.buttons === 0) { showTip(p.x); return; }
      if (md === "pan") { var sh = -dx / iw * (s0.b - s0.a); view = clampV(s0.a + sh, s0.b + sh); draw(); }
    });
    function up(e) {
      var was = md, p = pts[e.pointerId]; delete pts[e.pointerId]; clearTimeout(hold);
      if (was === "pinch") { if (ids().length === 1) { var k = ids()[0]; md = "pan"; s0 = { x: pts[k].x, y: pts[k].y, a: view.a, b: view.b }; } else md = null; return; }
      if ((was === "wait" || was === "maybe") && p && e.type === "pointerup") { var now = performance.now();
        if (now - lastTap < 300) { var wv = win(); tweenView(wv[0], wv[1]); hideTip(); lastTap = 0; } else { lastTap = now; if (tipI >= 0 && e.pointerType !== "mouse") hideTip(); else showTip(p.x); } }
      if (was === "scrub" && e.pointerType !== "mouse") { /* keep the numbers showing until the next tap */ }
      md = null;
    }
    w.addEventListener("pointerup", up); w.addEventListener("pointercancel", up);
    w.addEventListener("pointerleave", function (e) { if (e.pointerType === "mouse" && !pts[e.pointerId]) hideTip(); });
    w.addEventListener("wheel", function (e) { if (!e.ctrlKey && !e.shiftKey) return; e.preventDefault(); var g = geo(), iw = g.W - g.m.l - g.m.r, r = w.getBoundingClientRect(), at = view.a + (e.clientX - r.left - g.m.l) / iw * (view.b - view.a);
      var f = Math.exp((e.deltaY || e.deltaX) * 0.004), a = at - (at - view.a) * f, b = at + (view.b - at) * f; view = clampV(a, b); draw(); }, { passive: false });
  }

  return { render: render, redraw: function () { if (cv && el && !el.classList.contains("hidden")) { size(); draw(); } }, has: function () { return N > 0; } };
})();
