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

  /* ---------- 4. Valuation lab ---------- */
  var VL = { tab: "dcf", co: "auto", p: {} };
  function dcfValue(cf, g1, g2, tg, r, n1, n2) { var pv = 0, x = cf, rows = []; for (var y = 1; y <= n1 + n2; y++) { x = x * (1 + (y <= n1 ? g1 : g2)); var v = x / Math.pow(1 + r, y); pv += v; rows.push([y, x, v]); }
    var tv = r > tg ? x * (1 + tg) / (r - tg) : NaN, tvp = tv / Math.pow(1 + r, n1 + n2); return { pv: pv, tvp: tvp, total: pv + tvp, rows: rows }; }
  function coDefaults(co) { var d = DATA.build(co), V = d.V; return { name: d.cfg.short, price: V.price, shares: V.shares, cf: d.ttm.np, eps: V.eps, net: Math.round(V.mcap - V.ev), bv: V.bvps, roe: V.roe, roe3: V.roe3, g5: V.profitG5, mcap: V.mcap }; }
  function valLab(tab) {
    if (tab) VL.tab = tab; var lender = VL.tab === "pb"; if (lender && ["bank", "nbfc"].indexOf(VL.co) < 0) VL.co = "bank"; if (!lender && ["bank", "nbfc", "insurance"].indexOf(VL.co) >= 0) VL.co = "auto";
    var D = coDefaults(VL.co), key = VL.tab + VL.co, P = VL.p[key] = VL.p[key] || ({
      dcf: { cf: D.cf, g1: 12, g2: 8, tg: 5, r: 12, net: D.net, sh: D.shares, px: D.price },
      pe: { eps: D.eps, g: 12, n: 5, xpe: 25, r: 12, px: D.price },
      pb: { bv: D.bv, roe: 17, g: 8, coe: 13, px: D.price },
      rdcf: { mc: D.mcap, net: D.net, cf: D.cf, r: 12, tg: 5 } })[VL.tab];
    var cos = lender ? [["bank", "Demo Bank"], ["nbfc", "Demo Finance"]] : [["auto", "Demo Motors"], ["it", "Demo Tech"], ["cement", "Demo Cement"], ["cong", "Demo Industries"]];
    var S = { // slider specs: key, label, min, max, step, unit, term
      dcf: [["cf", "Cash flow this year (₹ cr) — we start from TTM net profit", 1, Math.max(50, Math.round(D.cf * 4)), 1, "", "fcf"], ["g1", "Growth, years 1–5", -10, 40, 0.5, "%", ""], ["g2", "Growth, years 6–10", -10, 30, 0.5, "%", ""], ["tg", "Growth forever after (terminal)", 0, 8, 0.5, "%", ""], ["r", "Discount rate (return you want)", 8, 20, 0.5, "%", ""], ["net", "Net cash (+) / net debt (−) (₹ cr)", -Math.max(1000, Math.abs(D.net) * 3), Math.max(1000, Math.abs(D.net) * 3), 1, "", "netcash"], ["sh", "Shares (crore)", 1, Math.max(20, D.shares * 3), 0.1, "", ""], ["px", "Today's price (₹)", 1, Math.round(D.price * 3), 1, "", "cmp"]],
      pe: [["eps", "EPS now (₹)", 0.5, Math.round(D.eps * 4) + 1, 0.1, "", "eps"], ["g", "EPS growth per year", -10, 40, 0.5, "%", ""], ["n", "Years", 1, 10, 1, "", ""], ["xpe", "P/E at the end (exit P/E)", 5, 80, 0.5, "", "pe"], ["r", "Return you want per year", 6, 20, 0.5, "%", ""], ["px", "Today's price (₹)", 1, Math.round(D.price * 3), 1, "", "cmp"]],
      pb: [["bv", "Book value per share (₹)", 1, Math.round(D.bv * 3), 0.1, "", "bv"], ["roe", "ROE you expect long-term (3-yr avg " + D.roe3 + "%)", 4, 30, 0.5, "%", "roe"], ["g", "Long-term growth", 0, 15, 0.5, "%", ""], ["coe", "Cost of equity (return you want)", 9, 18, 0.5, "%", ""], ["px", "Today's price (₹)", 1, Math.round(D.price * 3), 1, "", "cmp"]],
      rdcf: [["mc", "Market cap (₹ cr)", 100, Math.round(D.mcap * 3), 1, "", "mcap"], ["net", "Net cash (+) / net debt (−) (₹ cr)", -Math.max(1000, Math.abs(D.net) * 3), Math.max(1000, Math.abs(D.net) * 3), 1, "", "netcash"], ["cf", "Cash flow this year (₹ cr)", 1, Math.max(50, Math.round(D.cf * 4)), 1, "", "fcf"], ["r", "Discount rate", 8, 20, 0.5, "%", ""], ["tg", "Terminal growth", 0, 8, 0.5, "%", ""]]
    }[VL.tab];
    var tabs = [["dcf", "DCF (cash flow)"], ["pe", "P/E based"], ["pb", "P/B for banks"], ["rdcf", "Reverse DCF"]];
    var intro = { dcf: "A company is worth all the cash it will make in future, brought back to today's money. Move the sliders and watch the fair value change.", pe: "Guess the EPS in a few years and the P/E the market may pay then → a future price. Bring it back to today with the return you want.", pb: "For banks, value comes from earning a good return on book value. Justified P/B = (ROE − growth) ÷ (cost of equity − growth).", rdcf: "Turn the question around: what growth is the market price already expecting? If it needs more than the company has ever done, be careful." }[VL.tab];
    body(back() + '<div class="lxHead"><div><h1>Valuation lab</h1><p class="muted">' + intro + "</p></div>" + seg("lxCo", cos, VL.co) + "</div>" + seg("lxTab", tabs, VL.tab) + " " + practice() +
      '<div class="lxVL"><div class="lxSl">' + S.map(function (s) { return '<label class="lxS"><span>' + (s[6] ? '<span class="tk lxT" data-x="' + s[6] + '">' + esc(s[1]) + "</span>" : esc(s[1])) + '<b id="sv-' + s[0] + '"></b></span><input type="range" min="' + s[2] + '" max="' + s[3] + '" step="' + s[4] + '" value="' + P[s[0]] + '" data-k="' + s[0] + '" data-u="' + s[5] + '"></label>'; }).join("") +
      '<button class="btn" id="lxReset">Reset to ' + esc(D.name) + "</button></div><div class=\"lxOut\" id=\"lxOut\"></div></div>" +
      '<p class="small muted">Practice numbers for learning — a model is only as good as its guesses. Small changes in growth or discount rate change the answer a lot; use a range, never one exact number. Not advice.</p>');
    $$("#lxCo button").forEach(function (b) { b.onclick = function () { tapSound(); VL.co = b.dataset.v; valLab(); }; });
    $$("#lxTab button").forEach(function (b) { b.onclick = function () { tapSound(); valLab(b.dataset.v); }; });
    $("#lxReset").onclick = function () { delete VL.p[key]; valLab(); };
    $$(".lxS input").forEach(function (inp) { inp.oninput = function () { P[inp.dataset.k] = +inp.value; out(); }; });
    function show() { $$(".lxS input").forEach(function (inp) { var v = +inp.value, u = inp.dataset.u; $("#sv-" + inp.dataset.k).textContent = (u === "%" ? v + "%" : F(v)); }); }
    function verdict(fv, px) { var m = fv / px - 1; return '<div class="lxV ' + (m > 0.15 ? "pos" : m < -0.15 ? "neg" : "") + '"><small>Fair value vs price</small><b>' + (m >= 0 ? "+" : "") + Math.round(m * 100) + "%</b><span>" + (m > 0.15 ? "Price is below this estimate — a margin of safety, if your guesses are right." : m < -0.15 ? "Price is above this estimate — the market expects more than your guesses." : "Price is close to this estimate.") + "</span></div>"; }
    function bar(parts) { var tot = parts.reduce(function (a, p) { return a + Math.max(0, p[1]); }, 0) || 1; return '<div class="lxBar">' + parts.map(function (p, i) { return '<i class="b' + i + '" style="width:' + Math.max(0, p[1]) / tot * 100 + '%"></i>'; }).join("") + '</div><div class="lxBarL">' + parts.map(function (p, i) { return '<span><i class="b' + i + '"></i>' + esc(p[0]) + " ₹" + F(Math.round(p[1])) + " cr</span>"; }).join("") + "</div>"; }
    function out() { show(); var o = $("#lxOut"), h = "";
      if (VL.tab === "dcf") { var R = dcfValue(P.cf, P.g1 / 100, P.g2 / 100, P.tg / 100, P.r / 100, 5, 5);
        if (!(P.r > P.tg)) h = '<div class="lxWarn">' + icon("warn") + " Discount rate must be higher than terminal growth — otherwise the value becomes infinite.</div>";
        else { var eq = R.total + P.net, fv = eq / P.sh; h = '<div class="lxBig"><small>Fair value per share</small><b>₹' + F(Math.round(fv)) + "</b><span>vs price ₹" + F(P.px) + "</span></div>" + verdict(fv, P.px) + bar([["Next 10 years", R.pv], ["After year 10 (terminal)", R.tvp], ["Net cash", P.net]]) +
          '<div class="lxF">Value of business = ₹' + F(Math.round(R.pv)) + " + ₹" + F(Math.round(R.tvp)) + " = ₹" + F(Math.round(R.total)) + " cr<br>+ net cash ₹" + F(P.net) + " cr = ₹" + F(Math.round(eq)) + " cr ÷ " + P.sh + " cr shares = <b>₹" + F(Math.round(fv)) + "</b></div>" +
          '<div class="lnTblW"><table class="lnTbl lxYr"><thead><tr><th>Year</th><th>Cash flow</th><th>Worth today</th></tr></thead><tbody>' + R.rows.map(function (x) { return "<tr><td>" + x[0] + "</td><td>" + F(Math.round(x[1])) + "</td><td>" + F(Math.round(x[2])) + "</td></tr>"; }).join("") + "</tbody></table></div>" +
          '<p class="lxNote">' + (R.tvp > R.pv ? "Notice: more than half the value comes from <b>after year 10</b>. That is normal — and it is why the terminal growth and discount rate matter so much." : "Most of the value comes from the next 10 years.") + "</p>"; } }
      if (VL.tab === "pe") { var fe = P.eps * Math.pow(1 + P.g / 100, P.n), fp = fe * P.xpe, pv = fp / Math.pow(1 + P.r / 100, P.n), ir = Math.pow(fp / P.px, 1 / P.n) - 1;
        h = '<div class="lxBig"><small>Fair value today</small><b>₹' + F(Math.round(pv)) + "</b><span>vs price ₹" + F(P.px) + "</span></div>" + verdict(pv, P.px) +
          '<div class="lxF">EPS in ' + P.n + " years = ₹" + P.eps + " × (1 + " + P.g + "%)<sup>" + P.n + "</sup> = ₹" + r1(fe) + "<br>Future price = ₹" + r1(fe) + " × P/E " + P.xpe + " = ₹" + F(Math.round(fp)) + "<br>Worth today = ₹" + F(Math.round(fp)) + " ÷ (1 + " + P.r + "%)<sup>" + P.n + "</sup> = <b>₹" + F(Math.round(pv)) + "</b></div>" +
          '<div class="lxV ' + (ir * 100 >= P.r ? "pos" : "neg") + '"><small>If you buy at today\'s price</small><b>' + r1(ir * 100) + "% a year</b><span>expected return (before dividends) if these guesses come true.</span></div>" +
          '<p class="lxNote">The exit P/E is the hidden risk: if today\'s P/E is high and it falls back to normal, it can eat most of the earnings growth.</p>'; }
      if (VL.tab === "pb") { var ok = P.coe > P.g, pb = ok ? (P.roe - P.g) / (P.coe - P.g) : NaN, fv2 = pb * P.bv;
        h = !ok ? '<div class="lxWarn">' + icon("warn") + " Cost of equity must be higher than growth.</div>" : '<div class="lxBig"><small>Fair value per share</small><b>₹' + F(Math.round(fv2)) + "</b><span>justified P/B " + r1(pb) + "× · price ₹" + F(P.px) + " (P/B " + r1(P.px / P.bv) + "×)</span></div>" + verdict(fv2, P.px) +
          '<div class="lxF">Justified P/B = (ROE ' + P.roe + "% − growth " + P.g + "%) ÷ (cost of equity " + P.coe + "% − growth " + P.g + "%) = <b>" + r1(pb) + "×</b><br>Fair value = " + r1(pb) + " × book value ₹" + P.bv + " = <b>₹" + F(Math.round(fv2)) + "</b></div>" +
          '<p class="lxNote">' + (P.roe < P.coe ? "ROE below cost of equity → the bank should trade <b>below</b> book value: every rupee kept in the business earns less than shareholders want." : "ROE above cost of equity → the bank deserves a P/B above 1. The higher and more lasting the ROE, the higher the P/B.") + " Bad loans hit ROE — so asset quality decides the multiple.</p>"; }
      if (VL.tab === "rdcf") { var target = P.mc - P.net, lo = -0.3, hi = 0.8, mid, R2;
        if (!(P.r > P.tg)) h = '<div class="lxWarn">' + icon("warn") + " Discount rate must be higher than terminal growth.</div>";
        else if (target <= 0) h = '<div class="lxWarn">' + icon("warn") + " Net cash is bigger than the market cap — the market is valuing the business below zero.</div>";
        else { for (var it = 0; it < 60; it++) { mid = (lo + hi) / 2; R2 = dcfValue(P.cf, mid, mid, P.tg / 100, P.r / 100, 5, 5); if (R2.total > target) hi = mid; else lo = mid; }
          var gi = r1(mid * 100), past = D.g5; h = '<div class="lxBig"><small>The price expects cash flow to grow</small><b>' + (mid >= 0.79 ? "80%+" : gi + "%") + "</b><span>every year for 10 years</span></div>" +
          '<div class="lxV ' + (past != null && gi <= past ? "pos" : "neg") + '"><small>Past 5-year profit growth</small><b>' + (past == null ? "–" : past + "%") + "</b><span>" + (past == null ? "" : gi <= past ? "The price needs growth at or below the past — achievable if the business stays strong." : "The price needs faster growth than the company has delivered — a high bar.") + "</span></div>" +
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
