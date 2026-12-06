/* ================= LEARN extras — Economy, Annual report, Concall, Valuation lab, Case quizzes, My checklist =================
   Injected into app.js by build.py (after the Screener UI). Content lives in src/learnx/content.js (window.SC_LX, SC_LX_T).
   Practice companies take their numbers from SC_SCR_DATA so they match the Screener practice page. */
var LX = (function () {
  var C = window.SC_LX || {}, DATA = window.SC_SCR_DATA;
  function body(h) { $("#learnBody").innerHTML = '<div class="scroll lnScroll lxWrap">' + h + "</div>"; var b = $("#lxBack"); if (b) b.onclick = function () { tapSound(); SCR.close(); LN.home(); }; wireTerms(); }
  function back(t) { return '<button class="btn" id="lxBack">' + icon("back") + "Learn</button>" + (t ? "<h1>" + t + "</h1>" : ""); }
  function r1(x) { return Math.round(x * 10) / 10; }
  function F(n) { return n == null || isNaN(n) ? "–" : (n < 0 ? "−" : "") + Math.abs(n).toLocaleString("en-IN"); }
  function wireTerms() { var root = $("#learnBody"); if (root.dataset.lx) return; root.dataset.lx = 1;
    root.addEventListener("click", function (e) { var t = e.target.closest("[data-x]"); if (!t || !root.contains(t)) return; e.preventDefault(); tapSound(); SCR.term(t.dataset.x, t.dataset.c || null, t); }); }
  /* [[key|words|cls]] → tappable; {{v}} → number */
  function rich(s, V, who) {
    s = s.replace(/\{\{(\w+)\}\}/g, function (m, k) { return V && V[k] != null ? (typeof V[k] === "number" ? F(V[k]) : V[k]) : m; });
    return esc(s).replace(/\[\[([^|\]]+)\|([^|\]]+)(?:\|([a-z]))?\]\]/g, function (m, k, w, c) { k = k.replace(/^s:/, ""); return '<span class="tk lxT' + (c ? " lx-" + c : "") + '" data-x="' + k + '"' + (who ? ' data-c="' + esc(who) + '"' : "") + ">" + w + "</span>"; });
  }
  function seg(id, opts, cur) { return '<div class="lxSeg" id="' + id + '">' + opts.map(function (o) { return '<button data-v="' + o[0] + '" class="' + (o[0] === cur ? "on" : "") + '">' + esc(o[1]) + "</button>"; }).join("") + "</div>"; }
  function practice() { return '<span class="pill a">Practice data — made up for learning</span>'; }

  /* ---------- practice numbers (same as Screener practice page) ---------- */
  function vals(t) {
    var d = DATA.build(t), Y = d.Y, V = d.V, Q = d.Q, i = 9, j = 8, nw = Y.eqcap[i] + Y.reserves[i], g = function (a) { return r1((a[i] / a[j] - 1) * 100); }, o = { d: d };
    o.sales = Y.sales[i]; o.salesG = g(Y.sales); o.np = Y.np[i]; o.npG = g(Y.np); o.pbt = Y.pbt[i]; o.oi = Y.oi[i]; o.cfo = Y.cfo[i];
    o.qp = Q.np[11]; o.qs = Q.sales[11]; o.qsG = r1((Q.sales[11] / Q.sales[7] - 1) * 100);
    if (t === "bank") {
      o.dep = Y.deposits[i]; o.depG = g(Y.deposits); o.gnpa = Q.gnpa[9]; o.nnpa = Q.nnpa[9]; o.qg = Q.gnpa[11]; o.qn = Q.nnpa[11]; o.pcr = Math.round((1 - o.nnpa / o.gnpa) * 100);
      var ca = d.INS.filter(function (x) { return x.key === "casa"; })[0]; o.casa = Math.round(ca.vals[5]); o.casaP = Math.round(ca.vals[4]);
    } else {
      o.opm = Y.opm[i]; o.opmP = Y.opm[j]; o.pay = Y.pay[i]; o.dps = r1(Y.eps[i] * Y.pay[i] / 100); o.inv = Y.invest[i] + V.cash;
      o.roy = Math.round(o.sales * 0.035); o.royP = 3.5; o.remr = 85; o.remg = 9; o.csr = r1((Y.pbt[6] + Y.pbt[7] + Y.pbt[8]) / 3 * 0.02);
      o.dd = Y.dd[i]; o.ddP = Y.dd[j]; o.invd = Y.invd[i]; o.invdP = Y.invd[j]; o.roe = Y.roe[i]; o.roeP = Y.roe[j];
      o.war = Math.round(o.sales * 0.012); o.warP = Math.round(Y.sales[j] * 0.012); o.ctax = Math.round(nw * 0.025); o.cgst = Math.round(nw * 0.012); o.coth = Math.round(nw * 0.006);
      o.ctot = o.ctax + o.cgst + o.coth; o.ctotP = r1(o.ctot / nw * 100); o.commit = Math.round((Y.cfo[i] - Y.fcf[i]) * 1.2); o.rec6 = 97; o.capex = Math.round((Y.cfo[i] - Y.fcf[i]) * 1.3); o.qopm = Q.opm[11];
    }
    return o;
  }
  function fsTable(t, o) {
    var Y = o.d.Y, i = 9, j = 8, row = function (k, l, a, b) { return '<tr><td class="lxL"><span class="tk lxT" data-x="' + k + '">' + l + "</span></td><td>" + F(a[j]) + "</td><td><b>" + F(a[i]) + "</b></td></tr>"; }, h = function (x) { return '<tr class="lxH"><td colspan="3">' + x + "</td></tr>"; };
    var nw = Y.eqcap.map(function (x, k) { return x + Y.reserves[k]; });
    var r = '<div class="lnTblW"><table class="lnTbl lxFS"><thead><tr><th>₹ crore</th><th>FY25</th><th>FY26</th></tr></thead><tbody>' + h("Profit & loss") +
      (t === "bank" ? row("revenue", "Interest earned", Y.sales) + row("interest", "Interest expended", Y.interest) + row("otherincome", "Other income", Y.oi) + row("expenses", "Operating expenses + provisions", Y.expenses) : row("sales", "Revenue from operations", Y.sales) + row("otherincome", "Other income", Y.oi) + row("expenses", "Total expenses (before interest & depreciation)", Y.expenses) + row("depreciation", "Depreciation", Y.dep)) +
      row("pbt", "Profit before tax", Y.pbt) + row("netprofit", "Profit after tax", Y.np) + row("eps", "EPS (₹)", Y.eps) + h("Balance sheet") +
      row("reserves", "Net worth (equity + reserves)", nw) + (t === "bank" ? row("deposits", "Deposits", Y.deposits) : "") + row("borrowings", "Borrowings", Y.borrow) + row("otherliab", "Other liabilities", Y.otherliab) + row("totalliab", "Total", Y.totl) +
      (t === "bank" ? "" : row("fixedassets", "Fixed assets", Y.fa) + row("cwip", "Capital work in progress", Y.cwip)) + row("investments", "Investments", Y.invest) + row("otherassets", t === "bank" ? "Loans & other assets" : "Other assets (incl. receivables, inventory, cash)", Y.otherassets) +
      h("Cash flow") + row("cfo", "Cash from operations", Y.cfo) + row("cfi", "Cash from investing", Y.cfi) + row("cff", "Cash from financing", Y.cff) + "</tbody></table></div>";
    return r + '<p class="small muted">Same numbers as the Screener practice page for ' + esc(o.d.cfg.name) + ". Tap any line to learn it.</p>";
  }

  /* ---------- 1. Annual report reader ---------- */
  function annual(t) {
    t = t || "auto"; var A = C.ar[t], o = vals(t);
    body(back() + '<div class="lxHead"><div><h1>Annual report reader</h1><p class="muted">Read a real-style annual report. Tap any <span class="tk lxT">underlined word</span> to learn what it means, what to look for and the red flags.</p></div>' + seg("lxTy", [["auto", "Demo Motors"], ["bank", "Demo Bank"]], t) + "</div>" + practice() +
      '<div class="lxDoc"><aside class="lxToc">' + A.chapters.map(function (c, i) { return '<button data-ch="' + c.id + '">' + (i + 1) + ". " + esc(c.t) + "</button>"; }).join("") + '<button data-ch="pro">★ What a pro notices</button></aside><div class="lxPaper" id="lxPaper"><div class="lxCover"><small>' + esc(A.year) + "</small><b>" + esc(A.co) + '</b><span>Practice document · not a real company</span></div>' +
      A.chapters.map(function (c, i) { return '<section class="lxCh" id="ch-' + c.id + '"><h2><span>' + (i + 1) + "</span>" + esc(c.t) + "</h2>" + (c.table ? fsTable(t, o) : c.paras.map(function (p) { return "<p>" + rich(p, o, A.co) + "</p>"; }).join("")) + "</section>"; }).join("") +
      '<section class="lxCh lxPro" id="ch-pro"><h2><span>★</span>What a pro notices</h2><ul>' + A.pro.map(function (p) { return "<li>" + rich(p, o) + "</li>"; }).join("") + '</ul><p class="small muted">Read the auditor\'s report and notes first, then the letters. Always ask: does the story match the numbers?</p></section></div></div>');
    $$("#lxTy button").forEach(function (b) { b.onclick = function () { tapSound(); annual(b.dataset.v); }; });
    var P = $("#lxPaper"); $$("[data-ch]").forEach(function (b) { b.onclick = function () { var s = $("#ch-" + b.dataset.ch); if (s) P.scrollTo({ top: s.offsetTop - 8, behavior: "smooth" }); }; });
  }

  /* ---------- 2. Concall reader ---------- */
  function concall(t, f) {
    t = t || "auto"; f = f || "all"; var A = C.call[t], o = vals(t);
    var legend = [["g", "Guidance"], ["t", "Tone"], ["r", "Red-flag words"], ["j", "Jargon"]];
    body(back() + '<div class="lxHead"><div><h1>Concall reader</h1><p class="muted">A practice earnings-call transcript. Coloured words are what a pro marks while reading. Tap any of them.</p></div>' + seg("lxTy", [["auto", "Demo Motors"], ["bank", "Demo Bank"]], t) + "</div>" + practice() +
      '<div class="lxLeg">' + seg("lxF", [["all", "Show all"]].concat(legend), f) + "</div>" +
      '<div class="lxCall lxF-' + f + '"><div class="lxCover"><small>' + esc(A.q) + "</small><b>" + esc(A.co) + "</b><span>Practice transcript · not a real company</span></div>" +
      A.lines.map(function (l) { var an = /^Analyst/.test(l[0]); return '<div class="lxLine' + (an ? " an" : l[0] === "Moderator" ? " mod" : "") + '"><b>' + esc(l[0]) + "</b><p>" + rich(l[1], o, A.co) + "</p></div>"; }).join("") +
      '<section class="lxCh lxPro"><h2><span>★</span>What a pro writes down</h2><ul>' + A.pro.map(function (p) { return "<li>" + rich(p, o) + "</li>"; }).join("") + '</ul><p class="small muted">Tip: keep a simple notebook — guidance given, questions dodged, words that changed from last call. Check them next quarter.</p></section></div>');
    $$("#lxTy button").forEach(function (b) { b.onclick = function () { tapSound(); concall(b.dataset.v, f); }; });
    $$("#lxF button").forEach(function (b) { b.onclick = function () { tapSound(); concall(t, b.dataset.v); }; });
  }

  /* ---------- 4. Valuation lab ----------
     Practice companies (made-up numbers) OR any real listed company (Amey, 7 Dec 2026): search → its Screener numbers fill in
     (locked data, password). Every number can be typed exactly (tap it). 3 cases (bad / normal / good) are set by written rules
     from the company's own history, so you see a RANGE, not one number. Not advice. */
  var VL = { tab: "dcf", co: "auto", p: {}, real: null, q: "", busy: false, err: "" };
  var VCOLS = ["Current Price", "EPS", "Price to Earning", "EPS growth 5Years", "EPS growth 10Years", "Historical PE 5Years", "Historical PE 10Years",
    "Market Capitalization", "Number of equity shares", "Book value", "Return on equity", "Average return on equity 5Years", "Profit after tax",
    "Free cash flow 3years", "Debt", "Cash Equivalents", "Profit growth 5Years", "Profit growth 10Years"];
  function dcfValue(cf, g1, g2, tg, r, n1, n2) { var pv = 0, x = cf, rows = []; for (var y = 1; y <= n1 + n2; y++) { x = x * (1 + (y <= n1 ? g1 : g2)); var v = x / Math.pow(1 + r, y); pv += v; rows.push([y, x, v]); }
    var tv = r > tg ? x * (1 + tg) / (r - tg) : NaN, tvp = tv / Math.pow(1 + r, n1 + n2); return { pv: pv, tvp: tvp, total: pv + tvp, rows: rows }; }
  function coDefaults(co) { var d = DATA.build(co), V = d.V; return { name: d.cfg.short, price: V.price, shares: V.shares, cf: d.ttm.np, eps: V.eps, pe: V.eps > 0 ? V.price / V.eps : null, hpe: null, net: Math.round(V.mcap - V.ev), bv: V.bvps, roe: V.roe, roeAvg: V.roe3, roeL: "3-yr avg", g5: V.profitG5, pg: V.profitG5, eg: V.profitG5, mcap: V.mcap }; }
  function realDefaults(R) {
    function g(k) { var v = R[k]; return v == null || v === "" || isNaN(+v) ? null : +v; }
    var f3 = g("Free cash flow 3years"), pat = g("Profit after tax"), useF = f3 != null && f3 > 0, cf = useF ? f3 / 3 : pat;
    var eg = g("EPS growth 10Years") != null ? g("EPS growth 10Years") : g("EPS growth 5Years"), pg = g("Profit growth 10Years") != null ? g("Profit growth 10Years") : g("Profit growth 5Years");
    return { name: R.n, real: true, price: g("Current Price"), shares: g("Number of equity shares"), cf: cf != null && cf > 0 ? Math.round(cf) : null, cfF: useF, eps: g("EPS"), pe: g("Price to Earning"),
      hpe: g("Historical PE 10Years") || g("Historical PE 5Years"), hpeL: g("Historical PE 10Years") ? "10-yr" : "5-yr", net: Math.round((g("Cash Equivalents") || 0) - (g("Debt") || 0)),
      bv: g("Book value"), roe: g("Return on equity"), roeAvg: g("Average return on equity 5Years"), roeL: "5-yr avg", g5: g("Profit growth 5Years"), g10: g("Profit growth 10Years"),
      eg: eg, egL: g("EPS growth 10Years") != null ? "10-yr" : "5-yr", pg: pg, pgL: g("Profit growth 10Years") != null ? "10-yr" : "5-yr", mcap: g("Market Capitalization") };
  }
  function cl(x, a, b) { return Math.max(a, Math.min(b, x)); }
  function valLab(tab) {
    if (tab) VL.tab = tab; var lender = VL.tab === "pb", real = VL.co === "real";
    if (!real) { if (lender && ["bank", "nbfc"].indexOf(VL.co) < 0) VL.co = "bank"; if (!lender && ["bank", "nbfc", "insurance"].indexOf(VL.co) >= 0) VL.co = "auto"; }
    var cos = (lender ? [["bank", "Demo Bank"], ["nbfc", "Demo Finance"]] : [["auto", "Demo Motors"], ["it", "Demo Tech"], ["cement", "Demo Cement"], ["cong", "Demo Industries"]]).concat([["real", "Real company"]]);
    var tabs = [["dcf", "DCF (cash flow)"], ["pe", "P/E based"], ["pb", "P/B for banks"], ["rdcf", "Reverse DCF"]];
    var intro = { dcf: "A company is worth all the cash it will make in future, brought back to today's money. Move the sliders and watch the fair value change.", pe: "Guess the EPS in a few years and the P/E the market may pay then → a future price. Bring it back to today with the return you want.", pb: "For banks, value comes from earning a good return on book value. Justified P/B = (ROE − growth) ÷ (cost of equity − growth).", rdcf: "Turn the question around: what growth is the market price already expecting? If it needs more than the company has ever done, be careful." }[VL.tab];
    var head = back() + '<div class="lxHead"><div><h1>Valuation lab</h1><p class="muted">' + intro + "</p></div>" + seg("lxCo", cos, VL.co) + "</div>" + seg("lxTab", tabs, VL.tab) + " ";
    function wire0() {
      $$("#lxCo button").forEach(function (b) { b.onclick = function () { tapSound(); VL.co = b.dataset.v; VL.err = ""; valLab(); }; });
      $$("#lxTab button").forEach(function (b) { b.onclick = function () { tapSound(); valLab(b.dataset.v); }; });
    }
    /* ----- real company: search first ----- */
    if (real && !VL.real) {
      var locked = !LOCK.unlocked();
      body(head + '<span class="pill">Real Screener numbers</span><div class="lxRS card">' + (locked ? '<p><b>Your data is locked.</b></p><p class="muted">Real company numbers come from your locked Screener file.</p><button class="btn pri" id="lxUnl">' + icon("check") + "Unlock</button>" :
        '<label class="lxQ">' + icon("search") + '<input id="lxQ" type="search" autocomplete="off" placeholder="Search any listed company — name or NSE code" value="' + esc(VL.q) + '"></label><div id="lxRes" class="lxRes"></div>' +
        (VL.busy ? '<p class="muted"><span class="spin sm"></span> Getting the numbers…</p>' : "") + (VL.err ? '<p class="lxWarn">' + icon("warn") + " " + esc(VL.err) + "</p>" : "")) + "</div>");
      wire0();
      if (locked) { $("#lxUnl").onclick = function () { LOCK.askPass(function () { valLab(); }); }; return; }
      var qi = $("#lxQ"), res = $("#lxRes"), tk = 0;
      function run() { var my = ++tk; VL.q = qi.value; AL.vSearch(qi.value).then(function (L) { if (my !== tk) return;
        res.innerHTML = !L ? "" : !L.length ? (qi.value.trim() ? '<p class="muted">No company found.</p>' : "") : L.map(function (c) { return '<button class="lxRI" data-i="' + esc(c.isin) + '"' + wlA(c.n, c.nse, c.isin, c.bse) + "><b>" + esc(c.n) + "</b><small>" + esc(c.nse ? "NSE: " + c.nse : "BSE: " + c.bse) + "</small></button>"; }).join("");
        $$(".lxRI", res).forEach(function (b) { b.onclick = function () { tapSound(); VL.busy = true; VL.err = ""; valLab();
          AL.vFull(b.dataset.i, VCOLS).then(function (R) { VL.busy = false; if (!R) { VL.err = "Could not find this company's numbers."; valLab(); return; } VL.real = R; valLab(); })
            .catch(function (e) { VL.busy = false; VL.err = e.message || "Could not get the numbers."; valLab(); }); }; });
      }).catch(function () { if (my === tk) res.innerHTML = '<p class="lxWarn">' + icon("warn") + ' Could not open the company list. Check the internet and try again.</p>'; }); }
      qi.oninput = run; if (VL.q) run(); if (!VL.busy) qi.focus();
      return;
    }
    var D = real ? realDefaults(VL.real) : coDefaults(VL.co), key = VL.tab + (real ? "R" + VL.real.isin : VL.co);
    // the 3 cases come from written rules (shown on screen); "normal" also starts your sliders
    var N_E = cl(D.eg != null ? D.eg : 12, 0, 25), N_P = cl(D.pg != null ? D.pg : 12, 0, 25), tpe = D.pe != null && D.pe > 0 ? D.pe : null;
    var xN = Math.round((tpe != null ? (D.hpe ? Math.min(tpe, D.hpe) : tpe) : (D.hpe || 20)) * 10) / 10, xG = Math.round(Math.max(tpe || 0, xN * 1.2) * 10) / 10;
    var roeN = D.roeAvg != null ? D.roeAvg : (D.roe != null ? D.roe : 15);
    var P = VL.p[key] = VL.p[key] || ({
      dcf: { cf: D.cf != null ? D.cf : 1, g1: real ? r1(N_P) : 12, g2: real ? r1(N_P / 2) : 8, tg: 5, r: 12, net: D.net || 0, sh: D.shares || 1, px: D.price || 1 },
      pe: { eps: D.eps != null && D.eps > 0 ? D.eps : 1, g: real ? r1(N_E) : 12, n: real ? 10 : 5, xpe: real ? r1(xN) : 25, r: 12, px: D.price || 1 },
      pb: { bv: D.bv || 1, roe: real ? r1(roeN) : 17, g: 8, coe: 13, px: D.price || 1 },
      rdcf: { mc: D.mcap || 100, net: D.net || 0, cf: D.cf != null ? D.cf : 1, r: 12, tg: 5 } })[VL.tab];
    function mx(v, m, f) { return Math.max(f, Math.round(Math.abs(v || 0) * m)); }
    var S = { // slider specs: key, label, min, max, step, unit, term (any value can also be typed)
      dcf: [["cf", "Cash flow this year (₹ cr)" + (real ? (D.cfF ? " — avg free cash flow, last 3 yrs" : " — TTM profit") : " — we start from TTM net profit"), 1, mx(D.cf, 4, 50), 1, "", "fcf"], ["g1", "Growth, years 1–5", -20, 60, 0.5, "%", ""], ["g2", "Growth, years 6–10", -20, 40, 0.5, "%", ""], ["tg", "Growth forever after (terminal)", 0, 8, 0.5, "%", ""], ["r", "Discount rate (return you want)", 6, 25, 0.5, "%", ""], ["net", "Net cash (+) / net debt (−) (₹ cr)", -mx(D.net, 3, 1000), mx(D.net, 3, 1000), 1, "", "netcash"], ["sh", "Shares (crore)", 0.1, mx(D.shares, 3, 20), 0.01, "", ""], ["px", "Today's price (₹)", 1, mx(D.price, 3, 100), 0.05, "", "cmp"]],
      pe: [["eps", "EPS now (₹)", 0.1, mx(D.eps, 4, 10), 0.01, "", "eps"], ["g", "EPS growth per year", -20, 60, 0.5, "%", ""], ["n", "Years", 1, 20, 1, "", ""], ["xpe", "P/E at the end (exit P/E)", 3, 150, 0.5, "", "pe"], ["r", "Return you want per year", 6, 25, 0.5, "%", ""], ["px", "Today's price (₹)", 1, mx(D.price, 3, 100), 0.05, "", "cmp"]],
      pb: [["bv", "Book value per share (₹)", 1, mx(D.bv, 3, 50), 0.01, "", "bv"], ["roe", "ROE you expect long-term (" + D.roeL + " " + (D.roeAvg == null ? "–" : r1(D.roeAvg)) + "%)", 0, 60, 0.5, "%", "roe"], ["g", "Long-term growth", 0, 20, 0.5, "%", ""], ["coe", "Cost of equity (return you want)", 6, 25, 0.5, "%", ""], ["px", "Today's price (₹)", 1, mx(D.price, 3, 100), 0.05, "", "cmp"]],
      rdcf: [["mc", "Market cap (₹ cr)", 1, mx(D.mcap, 3, 300), 1, "", "mcap"], ["net", "Net cash (+) / net debt (−) (₹ cr)", -mx(D.net, 3, 1000), mx(D.net, 3, 1000), 1, "", "netcash"], ["cf", "Cash flow this year (₹ cr)", 1, mx(D.cf, 4, 50), 1, "", "fcf"], ["r", "Discount rate", 6, 25, 0.5, "%", ""], ["tg", "Terminal growth", 0, 8, 0.5, "%", ""]]
    }[VL.tab];
    S.forEach(function (s) { var v = P[s[0]]; if (v < s[2]) s[2] = v; if (v > s[3]) s[3] = v; }); // a typed value outside the range widens it
    var pill = real ? '<span class="pill">Real Screener numbers · ' + esc(VL.real.quarter || "") + " · " + esc(VL.real.date || "") + " — the guesses are yours</span>" : practice();
    var chip = real ? '<div class="lxCoChip"><b' + wlA(VL.real.n, VL.real.nse, VL.real.isin, VL.real.bse) + ">" + esc(VL.real.n) + "</b><small>" + esc(VL.real.nse ? "NSE: " + VL.real.nse : "BSE: " + VL.real.bse) + " · price ₹" + F(D.price) + (tpe ? " · P/E " + r1(tpe) : "") + '</small><button class="btn" id="lxChg">' + icon("search") + "Change company</button></div>" : "";
    body(head + pill + chip +
      '<div class="lxVL"><div class="lxSl">' + S.map(function (s) { return '<label class="lxS"><span>' + (s[6] ? '<span class="tk lxT" data-x="' + s[6] + '">' + esc(s[1]) + "</span>" : esc(s[1])) + '<b class="lxNum" id="sv-' + s[0] + '" data-k="' + s[0] + '" role="button" tabindex="0" title="Tap to type"></b></span><input type="range" min="' + s[2] + '" max="' + s[3] + '" step="' + s[4] + '" value="' + P[s[0]] + '" data-k="' + s[0] + '" data-u="' + s[5] + '"></label>'; }).join("") +
      '<p class="small muted lxTypeHint">Tap any number to type it exactly.</p><button class="btn" id="lxReset">Reset to ' + esc(D.name) + (real ? " numbers" : "") + "</button></div><div class=\"lxOut\" id=\"lxOut\"></div></div>" +
      '<p class="small muted">' + (real ? "Real numbers from your Screener file; the future guesses are yours. " : "Practice numbers for learning — ") + "A model is only as good as its guesses. Small changes in growth or discount rate change the answer a lot; use a range, never one exact number. Not advice.</p>");
    wire0();
    if (real) $("#lxChg").onclick = function () { tapSound(); VL.real = null; valLab(); };
    $("#lxReset").onclick = function () { delete VL.p[key]; valLab(); };
    $$(".lxS input[type=range]").forEach(function (inp) { inp.oninput = function () { P[inp.dataset.k] = +inp.value; out(); }; });
    $$(".lxNum").forEach(function (b) { b.onclick = function (e) { e.preventDefault(); e.stopPropagation(); edit(b); }; b.onkeydown = function (e) { if (e.key === "Enter") { e.preventDefault(); edit(b); } }; });
    function edit(b) { if (b.querySelector("input")) return; var k = b.dataset.k, inp = document.createElement("input"); inp.type = "number"; inp.inputMode = "decimal"; inp.step = "any"; inp.value = P[k]; inp.className = "lxNumIn"; b.textContent = ""; b.appendChild(inp); inp.focus(); inp.select();
      var done = false; function fin(save) { if (done) return; done = true; var v = parseFloat(inp.value); if (save && isFinite(v)) { P[k] = v; var sl = $('.lxS input[data-k="' + k + '"]'); if (+sl.min > v) sl.min = v; if (+sl.max < v) sl.max = v; sl.value = v; } out(); }
      inp.onkeydown = function (e) { e.stopPropagation(); if (e.key === "Enter") { e.preventDefault(); fin(true); } else if (e.key === "Escape") fin(false); }; inp.onblur = function () { fin(true); }; inp.onclick = function (e) { e.preventDefault(); e.stopPropagation(); }; }
    function show() { $$(".lxS input[type=range]").forEach(function (inp) { var k = inp.dataset.k, v = P[k], u = inp.dataset.u; $("#sv-" + k).textContent = (u === "%" ? r1(v) + "%" : F(Math.round(v * 100) / 100)); }); }
    function verdict(fv, px) { var m = fv / px - 1; return '<div class="lxV ' + (m > 0.15 ? "pos" : m < -0.15 ? "neg" : "") + '"><small>Fair value vs price</small><b>' + (m >= 0 ? "+" : "") + Math.round(m * 100) + "%</b><span>" + (m > 0.15 ? "Price is below this estimate — a margin of safety, if your guesses are right." : m < -0.15 ? "Price is above this estimate — the market expects more than your guesses." : "Price is close to this estimate.") + "</span></div>"; }
    function bar(parts) { var tot = parts.reduce(function (a, p) { return a + Math.max(0, p[1]); }, 0) || 1; return '<div class="lxBar">' + parts.map(function (p, i) { return '<i class="b' + i + '" style="width:' + Math.max(0, p[1]) / tot * 100 + '%"></i>'; }).join("") + '</div><div class="lxBarL">' + parts.map(function (p, i) { return '<span><i class="b' + i + '"></i>' + esc(p[0]) + " ₹" + F(Math.round(p[1])) + " cr</span>"; }).join("") + "</div>"; }
    function pct(v, px) { var m = v / px - 1; return '<td class="' + (m > 0.15 ? "up" : m < -0.15 ? "dn" : "") + '">' + (m >= 0 ? "+" : "") + Math.round(m * 100) + "%</td>"; }
    /* 3 cases: same years / return / net cash as your sliders; only the growth and the exit multiple change, by the rules below the table */
    function cases(px) {
      var rows = [], rule = "", head2 = "";
      if (VL.tab === "pe") { head2 = "<th>EPS growth</th><th>Exit P/E</th>";
        [["Bad", N_E / 2, xN * 0.7], ["Normal", N_E, xN], ["Good", Math.min(N_E * 1.4, 35), xG]].forEach(function (c) { var v = P.eps * Math.pow(1 + c[1] / 100, P.n) * c[2] / Math.pow(1 + P.r / 100, P.n); rows.push([c[0], r1(c[1]) + "%", r1(c[2]), v]); });
        rule = "EPS growth: Normal = the company's " + (real ? D.egL : "past") + " EPS growth" + (D.eg == null ? " (not given → 12%)" : " (" + r1(D.eg) + "%)") + ", kept between 0% and 25% (few companies grow faster for 10 years); Bad = half; Good = 1.4× (max 35%). Exit P/E: Normal = the lower of today's P/E" + (tpe ? " (" + r1(tpe) + ")" : "") + (D.hpe ? " and its own " + D.hpeL + " average P/E (" + r1(D.hpe) + ")" : "") + "; Bad = 30% lower; Good = the higher of today's P/E and 1.2× Normal. Years (" + P.n + ") and return wanted (" + P.r + "%) are your sliders."; }
      else if (VL.tab === "dcf") { head2 = "<th>Growth yrs 1–5</th><th>Yrs 6–10</th>";
        [["Bad", N_P / 2], ["Normal", N_P], ["Good", Math.min(N_P * 1.4, 35)]].forEach(function (c) { var R = dcfValue(P.cf, c[1] / 100, c[1] / 200, P.tg / 100, P.r / 100, 5, 5), v = P.r > P.tg ? (R.total + P.net) / P.sh : NaN; rows.push([c[0], r1(c[1]) + "%", r1(c[1] / 2) + "%", v]); });
        rule = "Growth: Normal = the company's " + (real ? D.pgL : "past") + " profit growth" + (D.pg == null ? " (not given → 12%)" : " (" + r1(D.pg) + "%)") + ", kept between 0% and 25%; Bad = half; Good = 1.4× (max 35%). Years 6–10 grow at half that. Cash flow, discount rate, terminal growth, net cash and shares are your sliders."; }
      else if (VL.tab === "pb") { head2 = "<th>ROE</th><th>P/B</th>";
        [["Bad", roeN * 0.75], ["Normal", roeN], ["Good", Math.max(D.roe != null ? D.roe : 0, roeN * 1.15)]].forEach(function (c) { var pb = P.coe > P.g ? (c[1] - P.g) / (P.coe - P.g) : NaN; rows.push([c[0], r1(c[1]) + "%", r1(pb) + "×", pb * P.bv]); });
        rule = "ROE: Normal = the " + D.roeL + " ROE (" + (D.roeAvg == null ? "–" : r1(D.roeAvg)) + "%); Bad = 25% lower; Good = the higher of ROE now (" + (D.roe == null ? "–" : r1(D.roe)) + "%) and 1.15× Normal. Growth, cost of equity and book value are your sliders."; }
      else return "";
      var nv = rows[1][3];
      return '<div class="lxCases"><small>3 cases — a range, not one number</small><div class="lnTblW"><table class="lnTbl"><thead><tr><th>Case</th>' + head2 + "<th>Value today</th><th>vs price ₹" + F(px) + "</th></tr></thead><tbody>" +
        rows.map(function (r) { return '<tr class="c' + r[0] + '"><td><b>' + r[0] + "</b></td><td>" + r[1] + "</td><td>" + r[2] + "</td><td>₹" + F(Math.round(r[3])) + "</td>" + (isFinite(r[3]) ? pct(r[3], px) : "<td>–</td>") + "</tr>"; }).join("") + "</tbody></table></div>" +
        (isFinite(nv) && nv > 0 ? '<p class="lxMos">Normal value with a 25% safety cushion = <b>₹' + F(Math.round(nv * 0.75)) + "</b> (many investors want the price clearly below their value, because guesses are often wrong).</p>" : "") +
        '<details class="lxRule"><summary>How the 3 cases are set</summary><p>' + esc(rule) + "</p></details></div>";
    }
    function out() { show(); var o = $("#lxOut"), h = "";
      if (VL.tab === "dcf") { var R = dcfValue(P.cf, P.g1 / 100, P.g2 / 100, P.tg / 100, P.r / 100, 5, 5);
        if (!(P.r > P.tg)) h = '<div class="lxWarn">' + icon("warn") + " Discount rate must be higher than terminal growth — otherwise the value becomes infinite.</div>";
        else if (real && D.cf == null) h = '<div class="lxWarn">' + icon("warn") + " This company had no positive free cash flow or profit, so a cash-flow value cannot start from its own numbers. Type a cash flow you expect to try it.</div>";
        else { var eq = R.total + P.net, fv = eq / P.sh; h = '<div class="lxBig"><small>Fair value per share' + (real ? " · your guesses" : "") + "</small><b>₹" + F(Math.round(fv)) + "</b><span>vs price ₹" + F(P.px) + "</span></div>" + verdict(fv, P.px) + cases(P.px) + bar([["Next 10 years", R.pv], ["After year 10 (terminal)", R.tvp], ["Net cash", P.net]]) +
          '<div class="lxF">Value of business = ₹' + F(Math.round(R.pv)) + " + ₹" + F(Math.round(R.tvp)) + " = ₹" + F(Math.round(R.total)) + " cr<br>+ net cash ₹" + F(P.net) + " cr = ₹" + F(Math.round(eq)) + " cr ÷ " + P.sh + " cr shares = <b>₹" + F(Math.round(fv)) + "</b></div>" +
          '<div class="lnTblW"><table class="lnTbl lxYr"><thead><tr><th>Year</th><th>Cash flow</th><th>Worth today</th></tr></thead><tbody>' + R.rows.map(function (x) { return "<tr><td>" + x[0] + "</td><td>" + F(Math.round(x[1])) + "</td><td>" + F(Math.round(x[2])) + "</td></tr>"; }).join("") + "</tbody></table></div>" +
          '<p class="lxNote">' + (R.tvp > R.pv ? "Notice: more than half the value comes from <b>after year 10</b>. That is normal — and it is why the terminal growth and discount rate matter so much." : "Most of the value comes from the next 10 years.") + "</p>"; } }
      if (VL.tab === "pe") {
        if (real && !(D.eps > 0)) h = '<div class="lxWarn">' + icon("warn") + " This company has no positive EPS (a loss), so the P/E method cannot start from its own numbers. Try DCF or Reverse DCF, or type an EPS you expect.</div>";
        else { var fe = P.eps * Math.pow(1 + P.g / 100, P.n), fp = fe * P.xpe, pv = fp / Math.pow(1 + P.r / 100, P.n), ir = Math.pow(fp / P.px, 1 / P.n) - 1;
        h = '<div class="lxBig"><small>Fair value today' + (real ? " · your guesses" : "") + "</small><b>₹" + F(Math.round(pv)) + "</b><span>vs price ₹" + F(P.px) + "</span></div>" + verdict(pv, P.px) + cases(P.px) +
          '<div class="lxF">EPS in ' + P.n + " years = ₹" + P.eps + " × (1 + " + P.g + "%)<sup>" + P.n + "</sup> = ₹" + r1(fe) + "<br>Future price = ₹" + r1(fe) + " × P/E " + P.xpe + " = ₹" + F(Math.round(fp)) + "<br>Worth today = ₹" + F(Math.round(fp)) + " ÷ (1 + " + P.r + "%)<sup>" + P.n + "</sup> = <b>₹" + F(Math.round(pv)) + "</b></div>" +
          '<div class="lxV ' + (ir * 100 >= P.r ? "pos" : "neg") + '"><small>If you buy at today\'s price</small><b>' + r1(ir * 100) + "% a year</b><span>expected return (before dividends) if these guesses come true.</span></div>" +
          '<p class="lxNote">The exit P/E is the hidden risk: if today\'s P/E is high and it falls back to normal, it can eat most of the earnings growth.</p>'; } }
      if (VL.tab === "pb") { var ok = P.coe > P.g, pb = ok ? (P.roe - P.g) / (P.coe - P.g) : NaN, fv2 = pb * P.bv;
        h = (real ? '<p class="lxNote">This method is made for banks and finance companies. For other companies use DCF or P/E.</p>' : "") + (!ok ? '<div class="lxWarn">' + icon("warn") + " Cost of equity must be higher than growth.</div>" : '<div class="lxBig"><small>Fair value per share</small><b>₹' + F(Math.round(fv2)) + "</b><span>justified P/B " + r1(pb) + "× · price ₹" + F(P.px) + " (P/B " + r1(P.px / P.bv) + "×)</span></div>" + verdict(fv2, P.px) + cases(P.px) +
          '<div class="lxF">Justified P/B = (ROE ' + P.roe + "% − growth " + P.g + "%) ÷ (cost of equity " + P.coe + "% − growth " + P.g + "%) = <b>" + r1(pb) + "×</b><br>Fair value = " + r1(pb) + " × book value ₹" + P.bv + " = <b>₹" + F(Math.round(fv2)) + "</b></div>" +
          '<p class="lxNote">' + (P.roe < P.coe ? "ROE below cost of equity → the bank should trade <b>below</b> book value: every rupee kept in the business earns less than shareholders want." : "ROE above cost of equity → the bank deserves a P/B above 1. The higher and more lasting the ROE, the higher the P/B.") + " Bad loans hit ROE — so asset quality decides the multiple.</p>"); }
      if (VL.tab === "rdcf") { var target = P.mc - P.net;
        function implied(r) { var lo = -0.3, hi = 0.8, mid = 0; for (var it = 0; it < 60; it++) { mid = (lo + hi) / 2; var R2 = dcfValue(P.cf, mid, mid, P.tg / 100, r, 5, 5); if (R2.total > target) hi = mid; else lo = mid; } return mid; }
        function gtxt(m) { return m >= 0.79 ? "80%+" : r1(m * 100) + "%"; }
        if (!(P.r > P.tg)) h = '<div class="lxWarn">' + icon("warn") + " Discount rate must be higher than terminal growth.</div>";
        else if (target <= 0) h = '<div class="lxWarn">' + icon("warn") + " Net cash is bigger than the market cap — the market is valuing the business below zero.</div>";
        else { var mid = implied(P.r / 100), gi = r1(mid * 100), past = D.g5, past10 = real ? D.g10 : null, best = past10 != null ? past10 : past;
          h = '<div class="lxBig"><small>The price expects cash flow to grow</small><b>' + gtxt(mid) + "</b><span>every year for 10 years</span></div>" +
          '<div class="lxV ' + (best != null && gi <= best ? "pos" : "neg") + '"><small>Past profit growth</small><b>' + (past == null ? "–" : r1(past) + "%") + (past10 != null ? " · " + r1(past10) + "%" : "") + "</b><span>" + (past10 != null ? "5-yr · 10-yr. " : "5-yr. ") + (best == null ? "" : gi <= best ? "The price needs growth at or below the past — possible if the business stays strong." : "The price needs faster growth than the company has delivered — a high bar.") + "</span></div>" +
          '<div class="lxCases"><small>3 cases — the return you want</small><div class="lnTblW"><table class="lnTbl"><thead><tr><th>Return you want</th><th>Growth the price needs</th></tr></thead><tbody>' +
            [Math.max(P.tg + 1, P.r - 2), P.r, P.r + 2].map(function (r) { return "<tr><td>" + r + "%</td><td>" + gtxt(implied(r / 100)) + "</td></tr>"; }).join("") + "</tbody></table></div></div>" +
          '<div class="lxF">Business value the market pays = market cap ₹' + F(P.mc) + " − net cash ₹" + F(P.net) + " = ₹" + F(target) + " cr<br>We search for the growth rate that makes the DCF equal this value.</div>" +
          '<p class="lxNote">Reverse DCF is great for very popular stocks: you do not guess the value — you check whether the market\'s guess is realistic.</p>'; } }
      o.innerHTML = h; }
    out();
  }

  /* ---------- 6. Economy dashboard ---------- */
  function econ() {
    var M = window.SC_MACRO, E = C.econ, L = (window.SC_LEARN || { pages: {} }).pages;
    if (!M) { body(back("Economy dashboard") + '<p class="muted">Economy data file missing.</p>'); return; }
    var items = M.items.slice(); if (M.dii) items.splice(4, 0, { id: "dii", v: (M.dii.v >= 0 ? "+" : "−") + "₹" + F(Math.abs(Math.round(M.dii.v))) + " cr", asOf: M.dii.d, src: M.dii.src, url: M.dii.url, prev: "FII same day: " + (M.dii.fii >= 0 ? "+" : "−") + "₹" + F(Math.abs(Math.round(M.dii.fii))) + " cr" });
    body(back() + '<div class="lxHead"><div><h1>Economy dashboard</h1><p class="muted">The 8 numbers that move Indian markets — latest value, what it means, and which sectors it may help or hurt. Updated by the daily 8:01 PM research task.</p></div><span class="pill">Updated ' + esc(M.updated) + "</span></div>" +
      '<div class="lxEco">' + items.map(function (x) { var e = E[x.id] || { n: x.id }; return '<button class="lxE" data-e="' + x.id + '"><span class="lxEI">' + icon(e.ic || "eqc") + "</span><small>" + esc(e.n) + '</small><b>' + esc(x.v) + (x.dir ? ' <i class="' + (x.dir === "up" ? "up" : "dn") + '">' + (x.dir === "up" ? "▲" : "▼") + "</i>" : "") + "</b><span>" + esc(x.asOf || "") + "</span>" + (x.ap ? '<span class="ap">approx</span>' : "") + "</button>"; }).join("") + "</div>" +
      '<p class="small muted">Tap a card for the full explanation, sector effects and source. Sector effects are general patterns ("may"), not predictions — each company is different.</p>');
    $$("[data-e]").forEach(function (b) { b.onclick = function () { tapSound(); var x = items.filter(function (i) { return i.id === b.dataset.e; })[0], e = E[x.id];
      var lk = function (l) { return '<li><b>' + (L[l[0]] ? '<button class="lxGo" data-golearn="' + l[0] + '">' + esc(l[1].split(" — ")[0]) + " ›</button>" : esc(l[1].split(" — ")[0])) + "</b>" + (l[1].indexOf(" — ") > 0 ? " — " + esc(l[1].split(" — ")[1]) : "") + "</li>"; };
      SCR.term({ n: e.n, s: e.what, w: e.why, r: "Latest: " + x.v + " (" + (x.asOf || "") + "). " + (x.prev ? "Before / trend: " + x.prev + ". " : "") + (x.extra || "") + (x.next ? " Next update: " + x.next + "." : ""), p: e.tip, f: "", rel: [],
        calc: '<div class="lxSE"><div><h6>' + icon("up") + ' When it rises, may help</h6><ul>' + (e.up.length ? e.up.map(lk).join("") : "<li>—</li>") + '</ul></div><div><h6>' + icon("down") + ' When it rises, may hurt</h6><ul>' + (e.down.length ? e.down.map(lk).join("") : "<li>—</li>") + '</ul></div></div><a class="srcLink" href="' + esc(x.url) + '" target="_blank" rel="noopener">Source: ' + esc(x.src) + " ↗</a>" + (x.ap ? '<p class="small muted"><span class="ap">approx</span> month-to-date or sources differ slightly.</p>' : "") + '<p class="small muted">Data source type: ' + esc(e.src) + "</p>" }, x.v, null); b.classList.add("tkHit"); }; });
  }

  /* ---------- 11. Case quizzes ---------- */
  function quiz(i) {
    var L = C.cases, st = ST.learn.cq = ST.learn.cq || {}; i = i == null ? 0 : i; var K = L[i], R = K.rows, ans = st[K.id];
    var lab = { sales: "Sales", np: "Net profit", cfo: "Cash from operations", debt: "Debt", prom: "Promoter holding %", pledge: "Pledged % of promoter shares", loans: "Loans", gnpa: "Gross NPA %", casa: "CASA %", pcr: "Provision cover %" };
    var tk = { sales: "sales", np: "netprofit", cfo: "cfo", debt: "debt", prom: "promoter", pledge: "pledged", loans: "advances", gnpa: "gnpa", casa: "casa", pcr: "pcr" };
    var kl = { roce: ["ROCE", "%", "roce"], pe: ["P/E", "", "pe"], dd: ["Debtor days", "", "debtordays"], opm: ["OPM", "%", "opm"], roe: ["ROE", "%", "roe"], pb: ["P/B", "", "pb"], nim: ["NIM", "%", "nim"], ic: ["Interest cover", "", "intcoverage"], oi: ["Other income share of profit", "%", "otherincome"] };
    var done = L.filter(function (c) { return st[c.id]; }), right = done.filter(function (c) { return st[c.id] === c.ans; }).length;
    body(back() + '<div class="lxHead"><div><h1>Case quizzes</h1><p class="muted">Look at a practice company\'s numbers like a pro. Decide: strong, be careful, or danger? Then see the expert view.</p></div><span class="pill a">Score ' + right + " / " + done.length + " answered</span></div>" +
      '<div class="lxQN">' + L.map(function (c, j) { return '<button data-q="' + j + '" class="' + (j === i ? "on " : "") + (st[c.id] ? (st[c.id] === c.ans ? "ok" : "bad") : "") + '">' + (j + 1) + "</button>"; }).join("") + "</div>" +
      '<div class="lxCase"><div class="lxCH"><div><small>' + esc(K.ty) + " · practice company</small><b>" + esc(K.n) + '</b></div><div class="lxK">' + Object.keys(K.k).map(function (k) { var z = kl[k]; return '<span class="tk lxT" data-x="' + z[2] + '"><small>' + z[0] + "</small><b>" + K.k[k] + z[1] + "</b></span>"; }).join("") + "</div></div>" +
      '<div class="lnTblW"><table class="lnTbl lxQT"><thead><tr><th>₹ crore</th>' + R.yrs.map(function (y) { return "<th>" + y + "</th>"; }).join("") + "</tr></thead><tbody>" + Object.keys(R).filter(function (k) { return k !== "yrs"; }).map(function (k) { return '<tr><td class="lxL"><span class="tk lxT" data-x="' + tk[k] + '">' + lab[k] + "</span></td>" + R[k].map(function (v) { return "<td>" + F(v) + "</td>"; }).join("") + "</tr>"; }).join("") + "</tbody></table></div>" +
      '<div class="lxAns">' + [["good", "Strong business", "check"], ["careful", "Be careful", "info"], ["danger", "Danger — avoid", "warn"]].map(function (a) { return '<button data-a="' + a[0] + '" class="' + (ans ? (a[0] === K.ans ? "ok" : a[0] === ans ? "bad" : "") : "") + '">' + icon(a[2]) + a[1] + "</button>"; }).join("") + "</div>" +
      (ans ? '<div class="lxExp"><h3>' + (ans === K.ans ? "✓ Right" : "Expert view") + '</h3><p>' + esc(K.why) + '</p><div class="lxClues">' + K.clues.map(function (c) { return "<span>" + esc(c) + "</span>"; }).join("") + "</div>" + (i < L.length - 1 ? '<button class="btn acc" id="lxNext">Next case →</button>' : '<button class="btn" id="lxAgain">Start again</button>') + "</div>" : '<p class="small muted">Tip: tap any row name or ratio to learn what it means before you decide.</p>') + "</div>");
    $$("[data-q]").forEach(function (b) { b.onclick = function () { tapSound(); quiz(+b.dataset.q); }; });
    $$("[data-a]").forEach(function (b) { b.onclick = function () { if (st[K.id]) return; st[K.id] = b.dataset.a; save(); b.dataset.a === K.ans ? beep(880, .08, "sine", .05) : beep(200, .12, "triangle", .06); quiz(i); }; });
    var n = $("#lxNext"); if (n) n.onclick = function () { tapSound(); quiz(i + 1); };
    var a = $("#lxAgain"); if (a) a.onclick = function () { ST.learn.cq = {}; save(); quiz(0); };
  }

  /* ---------- 14. My research checklist ---------- */
  function rcStore() { ST.rc = ST.rc || { list: [], cur: null }; return ST.rc; }
  function checklist() {
    var R = rcStore(), cur = R.list.filter(function (x) { return x.id === R.cur; })[0] || R.list[0];
    var steps = C.check, total = steps.reduce(function (a, s) { return a + s.items.length; }, 0);
    var head = back() + '<div class="lxHead"><div><h1>My research checklist</h1><p class="muted">Go through every step for any company. Saved on this iPad. Copy it to Apple Notes or save it as a file.</p></div><button class="btn acc" id="rcNew">' + icon("plus") + "New company</button></div>";
    if (!cur) { body(head + '<div class="lxEmpty">' + icon("note") + "<b>No company yet</b><p>Tap <b>New company</b> and type its name to start.</p></div>"); $("#rcNew").onclick = newCo; return; }
    R.cur = cur.id; var a = cur.a = cur.a || {}, n = cur.n = cur.n || {};
    var yes = 0, no = 0; Object.keys(a).forEach(function (k) { if (a[k] === 1) yes++; else if (a[k] === -1) no++; });
    body(head + '<div class="lxRC"><aside class="lxRCL">' + R.list.map(function (x) { return '<button data-co="' + x.id + '" class="' + (x.id === cur.id ? "on" : "") + '"><b>' + esc(x.name) + "</b><small>" + fmtTime(x.ts) + "</small></button>"; }).join("") + '</aside><div class="lxRCM"><div class="lxRCH"><input id="rcName" value="' + esc(cur.name) + '" aria-label="Company name"><div class="lxRCS"><span class="pos">✓ ' + yes + '</span><span class="neg">✗ ' + no + "</span><span>" + (total - yes - no) + ' open</span></div><div class="lxBar"><i class="b0" style="width:' + (yes / total * 100) + '%"></i><i class="b2" style="width:' + (no / total * 100) + '%"></i></div></div>' +
      steps.map(function (s, si) { return '<section class="lxRS"><h3>' + esc(s.h) + "</h3>" + s.items.map(function (it, ii) { var k = si + "-" + ii, v = a[k] || 0; return '<div class="lxRI' + (v === 1 ? " y" : v === -1 ? " n" : "") + '"><p>' + esc(it) + '</p><div class="lxRB"><button data-k="' + k + '" data-v="1" class="' + (v === 1 ? "on" : "") + '">✓ Yes</button><button data-k="' + k + '" data-v="-1" class="' + (v === -1 ? "on" : "") + '">✗ No</button></div><textarea data-n="' + k + '" placeholder="Note (optional)" rows="1">' + esc(n[k] || "") + "</textarea></div>"; }).join("") + "</section>"; }).join("") +
      '<section class="lxRS"><h3>My reasoning (own words)</h3><textarea id="rcView" rows="5" placeholder="Why I like or don\'t like this business, what could go wrong, what would change my mind…">' + esc(cur.view || "") + '</textarea><p class="small muted">This is your own research notebook — not advice.</p></section>' +
      '<div class="lxRCA"><button class="btn acc" id="rcCopy">' + icon("copy") + 'Copy for Apple Notes</button><button class="btn" id="rcFile">' + icon("down") + 'Save as file</button><button class="btn" id="rcDel">' + icon("trash") + "Delete</button></div></div></div>");
    $("#rcNew").onclick = newCo;
    $$("[data-co]").forEach(function (b) { b.onclick = function () { tapSound(); R.cur = b.dataset.co; save(); checklist(); }; });
    $("#rcName").onchange = function () { cur.name = this.value.trim() || cur.name; cur.ts = Date.now(); save(); checklist(); };
    $$(".lxRB button").forEach(function (b) { b.onclick = function () { tapSound(); var k = b.dataset.k, v = +b.dataset.v; a[k] = a[k] === v ? 0 : v; cur.ts = Date.now(); save(); var sc = $(".lxRC .lxRCM").scrollTop, ws = $(".lxWrap").scrollTop; checklist(); $(".lxWrap").scrollTop = ws; }; });
    $$("[data-n]").forEach(function (t) { t.oninput = function () { n[t.dataset.n] = t.value; cur.ts = Date.now(); save(); }; });
    $("#rcView").oninput = function () { cur.view = this.value; cur.ts = Date.now(); save(); };
    $("#rcCopy").onclick = function () { copyText(text(cur)); };
    $("#rcFile").onclick = function () { shareOrDownload(new Blob([text(cur)], { type: "text/plain" }), "Research - " + cur.name.replace(/[^\w\- ]+/g, "") + ".txt", "text/plain"); };
    $("#rcDel").onclick = function () { if (!confirm("Delete the checklist for " + cur.name + "?")) return; R.list = R.list.filter(function (x) { return x.id !== cur.id; }); R.cur = R.list[0] ? R.list[0].id : null; save(); checklist(); };
    function newCo() { var nm = prompt("Company name (e.g. Maruti Suzuki)"); if (!nm || !nm.trim()) return; var x = { id: "c" + Date.now(), name: nm.trim(), ts: Date.now(), a: {}, n: {}, view: "" }; R.list.unshift(x); R.cur = x.id; save(); checklist(); }
  }
  function text(cur) { var s = "Research checklist — " + cur.name + "\n" + new Date(cur.ts).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short", hour12: true }) + "\n";
    C.check.forEach(function (st, si) { s += "\n" + st.h + "\n"; st.items.forEach(function (it, ii) { var k = si + "-" + ii, v = (cur.a || {})[k]; s += (v === 1 ? "✅ " : v === -1 ? "❌ " : "⬜ ") + it + ((cur.n || {})[k] ? "\n    Note: " + cur.n[k] : "") + "\n"; }); });
    return s + "\nMy reasoning:\n" + (cur.view || "—") + "\n\n(Own research notes — not advice.)"; }

  document.addEventListener("click", function (e) { var g = e.target.closest("[data-golearn]"); if (!g) return; tapSound(); SCR.close(); LN.open(g.dataset.golearn); });
  return { annual: annual, concall: concall, val: valLab, econ: econ, quiz: quiz, checklist: checklist };
})();
