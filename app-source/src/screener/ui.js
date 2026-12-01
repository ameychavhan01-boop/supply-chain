
/* ================= LEARN > SCREENER — practice company page (tap any term to learn) =================
   Injected into app.js by build.py. Uses window.SC_SCR_DATA (made-up numbers) and window.SC_SCR_T (explanations). */
var SCR = (function () {
  var DATA = window.SC_SCR_DATA, TERMS = window.SC_SCR_T || {}, d = null, hist = [], range = 250, show = { dma50: false, dma200: false, vol: true }, keyIns = true;
  TERMS.clients100 = TERMS.clients100 || { n: "Number of $100M+ Clients", s: "Clients paying the company more than $100 million a year.", w: "From client-bucket disclosures in results.", r: "More very large clients = deep, sticky relationships and stable revenue.", rel: ["clients50", "clients10", "tcv"] };
  function F(n, dec) { if (n == null || n === "" || isNaN(n)) return ""; var neg = n < 0, a = Math.abs(n); var s = dec != null ? a.toLocaleString("en-IN", { minimumFractionDigits: dec, maximumFractionDigits: dec }) : a.toLocaleString("en-IN"); return (neg ? "-" : "") + s; }
  function R(n) { return n == null ? "" : (n < 0 ? "−₹" : "₹") + F(Math.abs(n)); }
  function P(n) { return n == null ? "–" : F(n) + "%"; }
  function tk(key, label, ctx, cls) { return '<span class="tk' + (cls ? " " + cls : "") + '" data-t="' + key + '"' + (ctx != null ? ' data-c="' + esc(ctx) + '"' : "") + ">" + label + "</span>"; }
  function info(key) { return '<button class="tkI" data-t="' + key + '" aria-label="Explain">ⓘ</button>'; }
  function cagr(a, y) { return d.cagr(a, y); }
  var isL = function () { return !!d.cfg.lender; };

  /* ---------- live formulas with the numbers on screen ---------- */
  function line(t) { return '<div class="trF">' + t + "</div>"; }
  var V = function () { return d.V; };
  var CALC = {
    mcap: function () { return line("Market Cap = Price " + R(V().price) + " × " + F(V().shares) + " crore shares = <b>" + R(V().mcap) + " Cr</b>"); },
    cmp: function () { return line("Current price = <b>" + R(V().price) + "</b> (" + (V().chg >= 0 ? "+" : "") + V().chg + "% today)"); },
    pe: function () { return line("P/E = Market Cap " + R(V().mcap) + " Cr ÷ TTM profit " + R(d.ttm.np) + " Cr = <b>" + V().pe + "</b>") + line("Same as Price " + R(V().price) + " ÷ EPS ₹" + V().eps + " = " + (V().price / V().eps).toFixed(1)); },
    bv: function () { return line("Book value = (Equity " + R(d.bsSep.eqcap) + " + Reserves " + R(d.bsSep.reserves) + ") ÷ " + F(V().shares) + " Cr shares = <b>₹" + V().bvps + "</b>"); },
    divyield: function () { var dps = (d.Y.eps[9] * d.Y.pay[9] / 100); return line("Dividend per share ≈ EPS ₹" + d.Y.eps[9] + " × payout " + d.Y.pay[9] + "% = ₹" + dps.toFixed(2)) + line("Yield = ₹" + dps.toFixed(2) + " ÷ Price " + R(V().price) + " = <b>" + V().divYield + "%</b>"); },
    roce: function () { var k = 9, ce = d.Y.eqcap[k] + d.Y.reserves[k] + d.Y.borrow[k] + (d.Y.deposits ? d.Y.deposits[k] : 0); return line("EBIT (FY26) = PBT " + R(d.Y.pbt[k]) + " + Interest " + R(d.Y.interest[k]) + " = " + R(d.Y.pbt[k] + d.Y.interest[k])) + line("Capital employed = Equity " + R(d.Y.eqcap[k] + d.Y.reserves[k]) + " + Borrowings " + R(d.Y.borrow[k] + (d.Y.deposits ? d.Y.deposits[k] : 0)) + " = " + R(ce)) + line("ROCE ≈ <b>" + V().roce + "%</b>"); },
    roe: function () { var k = 9, e0 = d.Y.eqcap[8] + d.Y.reserves[8], e1 = d.Y.eqcap[9] + d.Y.reserves[9]; return line("Net profit FY26 " + R(d.Y.np[k]) + " ÷ Average equity " + R(Math.round((e0 + e1) / 2)) + " = <b>" + V().roe + "%</b>"); },
    ps: function () { return line("Price to Sales = Market Cap " + R(V().mcap) + " ÷ TTM sales " + R(d.ttm.sales) + " = <b>" + V().ps + "</b>"); },
    peg: function () { return V().peg == null ? line("PEG can't be calculated because 3-year profit growth is zero or negative.") : line("PEG = P/E " + V().pe + " ÷ 3-yr profit growth " + V().profitG3 + "% = <b>" + V().peg + "</b>"); },
    industrype: function () { return line("Company P/E <b>" + V().pe + "</b> vs Industry P/E <b>" + V().ipe + "</b> → " + (V().pe > V().ipe ? "valued above a typical peer" : "valued below a typical peer")); },
    sales: function () { return line("TTM sales = last 4 quarters: " + d.Q.sales.slice(-4).map(F).join(" + ") + " = <b>" + R(d.ttm.sales) + " Cr</b>"); },
    pat: function () { return line("TTM profit = " + d.Q.np.slice(-4).map(F).join(" + ") + " = <b>" + R(d.ttm.np) + " Cr</b>"); },
    salesgrowth: function () { return line("TTM sales " + R(d.ttm.sales) + " ÷ year-ago TTM " + R(d.ttm.salesPrev) + " − 1 = <b>" + V().salesGrowth + "%</b>"); },
    salesgrowth3: function () { var a = d.Y.sales; return line("(" + R(a[9]) + " ÷ " + R(a[6]) + ")^(1/3) − 1 = <b>" + V().salesG3 + "% a year</b>"); },
    salesgrowth5: function () { var a = d.Y.sales; return line("(" + R(a[9]) + " ÷ " + R(a[4]) + ")^(1/5) − 1 = <b>" + V().salesG5 + "% a year</b>"); },
    profitgrowth: function () { return line("TTM profit " + R(d.ttm.np) + " ÷ year-ago TTM " + R(d.ttm.npPrev) + " − 1 = <b>" + V().profitGrowth + "%</b>"); },
    profitvar3: function () { var a = d.Y.np; return line("(" + R(a[9]) + " ÷ " + R(a[6]) + ")^(1/3) − 1 = <b>" + V().profitG3 + "% a year</b>"); },
    profitvar5: function () { var a = d.Y.np; return line("(" + R(a[9]) + " ÷ " + R(a[4]) + ")^(1/5) − 1 = <b>" + V().profitG5 + "% a year</b>"); },
    patqtr: function () { return line("Latest quarter (" + d.Q.labels[11] + ") net profit = <b>" + R(d.Q.np[11]) + " Cr</b>"); },
    qtrsalesvar: function () { return line(d.Q.labels[11] + " sales " + R(d.Q.sales[11]) + " ÷ " + d.Q.labels[7] + " " + R(d.Q.sales[7]) + " − 1 = <b>" + V().qtrSalesVar + "%</b>"); },
    qtrprofitvar: function () { return line(d.Q.labels[11] + " profit " + R(d.Q.np[11]) + " ÷ " + d.Q.labels[7] + " " + R(d.Q.np[7]) + " − 1 = <b>" + V().qtrProfitVar + "%</b>"); },
    eps: function () { return line("EPS = TTM profit " + R(d.ttm.np) + " Cr ÷ " + F(V().shares) + " Cr shares = <b>₹" + V().eps + "</b>"); },
    evebitda: function () { return isL() ? line("For lenders this ratio isn't meaningful (deposits/borrowings inflate EV).") : line("EV " + R(V().ev) + " ÷ TTM EBITDA " + R(d.ttm.op) + " = <b>" + V().evebitda + "</b>"); },
    opm: function (c) { if (c && c.i != null) { var A = c.q ? d.Q : d.Y, i = c.i; if (isL()) return ""; return line("OPM (" + c.p + ") = Operating profit " + R(A.op[i]) + " ÷ Sales " + R(A.sales[i]) + " = <b>" + Math.round(A.op[i] / A.sales[i] * 100) + "%</b>"); } return isL() ? line("For lenders Screener's top-box OPM ≈ profit before tax ÷ revenue = <b>" + V().opm + "%</b>") : line("TTM Operating profit " + R(d.ttm.op) + " ÷ TTM Sales " + R(d.ttm.sales) + " = <b>" + V().opm + "%</b>"); },
    roe3: function () { return line("Average of ROE FY24–FY26: " + d.Y.roe.slice(7).join("%, ") + "% = <b>" + V().roe3 + "%</b>"); },
    roe5: function () { return line("Average of ROE FY22–FY26: " + d.Y.roe.slice(5).join("%, ") + "% = <b>" + V().roe5 + "%</b>"); },
    ret1y: function () { return line("Price now " + R(V().price) + " vs a year ago → <b>" + V().r1y + "%</b>"); },
    ret3m: function () { return line("Price change over 3 months → <b>" + V().r3m + "%</b>"); },
    ret6m: function () { return line("Price change over 6 months → <b>" + V().r6m + "%</b>"); },
    ret3y: function () { return line("Price growth per year over 3 years → <b>" + V().r3y + "%</b>"); },
    ret5y: function () { return line("Price growth per year over 5 years → <b>" + V().r5y + "%</b>"); },
    debt: function () { return line("Debt = Borrowings " + R(d.bsSep.borrow) + (d.bsSep.deposits ? " + Deposits " + R(d.bsSep.deposits) : "") + " = <b>" + R(V().debt) + " Cr</b>"); },
    de: function () { return line("Debt " + R(V().debt) + " ÷ Equity " + R(d.bsSep.eqcap + d.bsSep.reserves) + " = <b>" + V().de + "</b>"); },
    intcoverage: function () { return line("(PBT " + R(d.ttm.pbt) + " + Interest " + R(d.ttm.interest) + ") ÷ Interest " + R(d.ttm.interest) + " = <b>" + V().intCov + "</b>"); },
    pb: function () { return line("Price " + R(V().price) + " ÷ Book value ₹" + V().bvps + " = <b>" + V().pb + "</b>"); },
    intrinsic: function () { return line("Graham number = √(22.5 × EPS ₹" + V().eps + " × Book value ₹" + V().bvps + ") = <b>" + R(V().intrinsic) + "</b>") + line("vs Price " + R(V().price) + " — one rough method only."); },
    roa: function () { return line("Net profit FY26 " + R(d.Y.np[9]) + " ÷ Average total assets " + R(Math.round((d.Y.totl[8] + d.Y.totl[9]) / 2)) + " = <b>" + V().roa + "%</b>"); },
    earningsyield: function () { return line("EBIT " + R(V().ebit) + " ÷ EV " + R(V().ev) + " = <b>" + V().ey + "%</b>"); },
    cmpfcf: function () { return V().cmpfcf == null ? line("Free cash flow is negative or not meaningful here.") : line("Market Cap " + R(V().mcap) + " ÷ FCF " + R(d.Y.fcf[9]) + " = <b>" + V().cmpfcf + "</b>"); },
    ev: function () { return line("EV = Market Cap " + R(V().mcap) + " + Debt " + R(V().debt) + " − Cash " + R(V().cash) + " = <b>" + R(V().ev) + " Cr</b>"); },
    op: function (c) { if (!c || c.i == null || isL()) return ""; var A = c.q ? d.Q : d.Y; return line("Operating profit (" + c.p + ") = Sales " + R(A.sales[c.i]) + " − Expenses " + R(A.expenses[c.i]) + " = <b>" + R(A.op[c.i]) + "</b>"); },
    pbt: function (c) { if (!c || c.i == null) return ""; var A = c.q ? d.Q : d.Y, i = c.i; return isL() ? line("PBT (" + c.p + ") = Financing profit " + R(A.fp[i]) + " + Other income " + R(A.oi[i]) + " − Depreciation " + R(A.dep[i]) + " = <b>" + R(A.pbt[i]) + "</b>") : line("PBT (" + c.p + ") = Op. profit " + R(A.op[i]) + " + Other income " + R(A.oi[i]) + " − Interest " + R(A.interest[i]) + " − Depreciation " + R(A.dep[i]) + " = <b>" + R(A.pbt[i]) + "</b>"); },
    netprofit: function (c) { if (!c || c.i == null) return ""; var A = c.q ? d.Q : d.Y; return line("Net profit (" + c.p + ") = PBT " + R(A.pbt[c.i]) + " × (1 − tax " + A.tax[c.i] + "%) ≈ <b>" + R(A.np[c.i]) + "</b>"); },
    epsrow: function (c) { if (!c || c.i == null) return ""; var A = c.q ? d.Q : d.Y; return line("EPS (" + c.p + ") = Net profit " + R(A.np[c.i]) + " Cr ÷ " + F(V().shares) + " Cr shares = <b>₹" + A.eps[c.i] + "</b>"); },
    financingprofit: function (c) { var A = c && c.q ? d.Q : d.Y, i = c && c.i != null ? c.i : 9, p = c && c.p ? c.p : "Mar 2026"; return line("Financing profit (" + p + ") = Revenue " + R(A.sales[i]) + " − Interest " + R(A.interest[i]) + " − Expenses " + R(A.expenses[i]) + " = <b>" + R(A.fp[i]) + "</b>"); },
    financingmargin: function (c) { var A = c && c.q ? d.Q : d.Y, i = c && c.i != null ? c.i : 9; return line("Financing profit " + R(A.fp[i]) + " ÷ Revenue " + R(A.sales[i]) + " = <b>" + A.fm[i] + "%</b>"); },
    totalliab: function (c) { var i = c && c.i != null ? c.i : 9, Y = d.Y, sep = i === 10; var g = function (k) { return sep ? d.bsSep[k] : (Y[k] ? Y[k][i] : 0); }; return line("Equity " + R(g("eqcap")) + " + Reserves " + R(g("reserves")) + (Y.deposits ? " + Deposits " + R(g("deposits")) : "") + " + Borrowings " + R(g("borrow")) + " + Other " + R(g("otherliab")) + " = <b>" + R(g("totl")) + "</b>"); },
    totalassets: function (c) { var i = c && c.i != null ? c.i : 9, sep = i === 10; var g = function (k) { return sep ? d.bsSep[k] : d.Y[k][i]; }; return line("Fixed " + R(g("fa")) + " + CWIP " + R(g("cwip")) + " + Investments " + R(g("invest")) + " + Other " + R(g("otherassets")) + " = <b>" + R(g("totl")) + "</b> (= Total liabilities)"); },
    netcash: function (c) { var i = c && c.i != null ? c.i : 9; return line("CFO " + R(d.Y.cfo[i]) + " + CFI " + R(d.Y.cfi[i]) + " + CFF " + R(d.Y.cff[i]) + " = <b>" + R(d.Y.net[i]) + "</b>"); },
    fcf: function (c) { var i = c && c.i != null ? c.i : 9; return line("FCF (" + d.Y.years[i] + ") = CFO " + R(d.Y.cfo[i]) + " − Capex " + R(d.Y.cfo[i] - d.Y.fcf[i]) + " = <b>" + R(d.Y.fcf[i]) + "</b>"); },
    cfoebitda: function (c) { if (isL()) return ""; var i = c && c.i != null ? c.i : 9; return line("CFO " + R(d.Y.cfo[i]) + " ÷ EBITDA " + R(d.Y.op[i]) + " = <b>" + d.Y.cfoe[i] + "%</b>"); },
    ccc: function (c) { if (isL()) return ""; var i = c && c.i != null ? c.i : 9; return line("Debtor " + d.Y.dd[i] + " + Inventory " + d.Y.invd[i] + " − Payable " + d.Y.dp[i] + " = <b>" + d.Y.ccc[i] + " days</b>"); },
    payout: function (c) { var i = c && c.i != null ? c.i : 9; return line("Dividend ≈ " + R(Math.round(d.Y.np[i] * d.Y.pay[i] / 100)) + " ÷ Net profit " + R(d.Y.np[i]) + " = <b>" + d.Y.pay[i] + "%</b>"); },
    cagrsales: function () { var a = d.Y.sales; return line("9 yrs: " + cagr(a, 9) + "% · 5 yrs: " + cagr(a, 5) + "% · 3 yrs: " + cagr(a, 3) + "% · TTM: " + V().salesGrowth + "%"); },
    cagrprofit: function () { var a = d.Y.np; return line("9 yrs: " + cagr(a, 9) + "% · 5 yrs: " + cagr(a, 5) + "% · 3 yrs: " + cagr(a, 3) + "% · TTM: " + V().profitGrowth + "%"); },
    ttm: function () { return line("TTM = " + d.Q.labels.slice(-4).join(" + ")); },
    hold: null
  };

  /* ---------- page ---------- */
  var RB = [["mcap", "Market Cap", function (v) { return "₹ " + F(v.mcap) + " Cr."; }], ["cmp", "Current Price", function (v) { return "₹ " + F(v.price); }], ["highlow", "High / Low", function (v) { return "₹ " + F(v.hi) + " / " + F(v.lo); }],
    ["pe", "Stock P/E", function (v) { return v.pe; }], ["bv", "Book Value", function (v) { return "₹ " + F(Math.round(v.bvps)); }], ["divyield", "Dividend Yield", function (v) { return v.divYield + " %"; }],
    ["roce", "ROCE", function (v) { return v.roce + " %"; }], ["roe", "ROE", function (v) { return v.roe + " %"; }], ["facevalue", "Face Value", function (v) { return "₹ " + v.fv.toFixed(2); }],
    ["ps", "Price to Sales", function (v) { return v.ps; }], ["peg", "PEG Ratio", function (v) { return v.peg == null ? "–" : v.peg; }], ["industrype", "Industry PE", function (v) { return v.ipe; }],
    ["sales", "Sales", function () { return "₹ " + F(d.ttm.sales) + " Cr."; }], ["salesgrowth", "Sales growth", function (v) { return v.salesGrowth + " %"; }], ["salesgrowth3", "Sales growth 3Years", function (v) { return v.salesG3 + " %"; }],
    ["salesgrowth5", "Sales growth 5Years", function (v) { return v.salesG5 + " %"; }], ["pat", "Profit after tax", function () { return "₹ " + F(d.ttm.np) + " Cr."; }], ["profitgrowth", "Profit growth", function (v) { return v.profitGrowth + " %"; }],
    ["profitvar3", "Profit Var 3Yrs", function (v) { return v.profitG3 + " %"; }], ["profitvar5", "Profit Var 5Yrs", function (v) { return v.profitG5 + " %"; }], ["patqtr", "PAT Qtr", function (v) { return "₹ " + F(v.patQtr) + " Cr."; }],
    ["qtrsalesvar", "Qtr Sales Var", function (v) { return v.qtrSalesVar + " %"; }], ["qtrprofitvar", "Qtr Profit Var", function (v) { return v.qtrProfitVar + " %"; }], ["eps", "EPS", function (v) { return "₹ " + v.eps; }],
    ["evebitda", "EVEBITDA", function (v) { return v.evebitda; }], ["opm", "OPM", function (v) { return v.opm + " %"; }], ["roe3", "ROE 3Yr", function (v) { return v.roe3 + " %"; }],
    ["roe5", "ROE 5Yr", function (v) { return v.roe5 + " %"; }], ["ret1y", "Return over 1year", function (v) { return v.r1y + " %"; }], ["ret3y", "Return over 3years", function (v) { return v.r3y + " %"; }],
    ["ret5y", "Return over 5years", function (v) { return v.r5y + " %"; }], ["ret3m", "Return over 3months", function (v) { return v.r3m + " %"; }], ["ret6m", "Return over 6months", function (v) { return v.r6m + " %"; }],
    ["debt", "Debt", function (v) { return "₹ " + F(v.debt) + " Cr."; }], ["de", "Debt to equity", function (v) { return v.de; }], ["intcoverage", "Int Coverage", function (v) { return v.intCov; }],
    ["currentratio", "Current ratio", function (v) { return v.currentRatio; }], ["pb", "Price to book value", function (v) { return v.pb; }], ["intrinsic", "Intrinsic Value", function (v) { return "₹ " + F(v.intrinsic); }],
    ["salesqtr", "Sales Qtr", function (v) { return "₹ " + F(v.salesQtr) + " Cr."; }], ["roa", "Return on assets", function (v) { return v.roa + " %"; }], ["promoter", "Promoter holding", function (v) { return v.prom.toFixed(2) + " %"; }],
    ["promchange", "Change in Prom Hold", function (v) { return v.promChg.toFixed(2) + " %"; }], ["pledged", "Pledged percentage", function (v) { return v.pledged.toFixed(2) + " %"; }], ["earningsyield", "Earnings yield", function (v) { return v.ey + " %"; }],
    ["cmpfcf", "CMP / FCF", function (v) { return v.cmpfcf == null ? "–" : v.cmpfcf; }], ["ev", "Enterprise Value", function (v) { return "₹ " + F(v.ev) + " Cr."; }]];

  function hdr() {
    var c = d.cfg, v = d.V;
    var html = '<div class="scCard scTop" id="sc-company"><div class="scHead"><div><div class="scName">' + tk("company", '<span class="scLogo">' + esc(c.short.split(" ").map(function (w) { return w[0]; }).join("")) + "</span>" + esc(c.name)) + '</div><div class="scPx">' + tk("cmp", "₹ " + F(v.price)) + ' <span class="' + (v.chg >= 0 ? "pos" : "neg") + '">' + (v.chg >= 0 ? "+" : "") + v.chg + '%</span><small>' + tk("company", "01 Dec 2:35 p.m.") + '</small></div></div><div class="scBtns">' + tk("export", "⤓ EXPORT TO EXCEL", null, "scBtn") + tk("follow", "+ FOLLOW", null, "scBtn acc") + "</div></div>" +
      '<div class="scLinks">' + tk("website", "⌁ practice-company.example") + tk("bsecode", "↗ BSE: 9" + (10000 + c.name.length * 731) % 99999) + tk("bsecode", "↗ NSE: " + c.short.toUpperCase().replace(/\s+/g, "")) + tk("fno", "↗ F&O") + "</div>" +
      '<div class="scTopGrid"><div class="scRatios"><div class="scRG">' + RB.map(function (r) { return '<div class="scRI" data-t="' + r[0] + '"><span class="tk" data-t="' + r[0] + '">' + r[1] + '</span><b class="tk" data-t="' + r[0] + '">' + r[2](v) + "</b></div>"; }).join("") + "</div>" +
      '<div class="scAdd">' + tk("addratio", "Add ratio to table") + '<div class="scAddRow"><span class="scInput tk" data-t="addratio">eg. Promoter holding</span>' + tk("addratio", "✎ EDIT RATIOS", null, "scLink") + "</div></div></div>" +
      '<div class="scAbout"><h4>' + tk("about", "ABOUT") + "</h4><p>" + tk("about", esc(c.about)) + "</p><h4>" + tk("keypoints", "KEY POINTS") + '</h4><ul>' + c.kp.map(function (k) { return "<li>" + tk("keypoints", esc(k)) + "</li>"; }).join("") + "</ul>" + tk("keypoints", "READ MORE ›", null, "scLink") + "</div></div></div>";
    return html;
  }
  function chart() {
    var px = d.px.slice(-range), vol = d.vol.slice(-range), W = 1000, H = 300, n = px.length, mn = Math.min.apply(null, px) * 0.98, mx = Math.max.apply(null, px) * 1.02;
    var x = function (i) { return 40 + i * (W - 80) / (n - 1); }, y = function (v) { return 20 + (mx - v) / (mx - mn) * (H - 70); };
    var pth = px.map(function (v, i) { return (i ? "L" : "M") + x(i).toFixed(1) + " " + y(v).toFixed(1); }).join("");
    var vm = Math.max.apply(null, vol), bars = show.vol ? vol.map(function (v, i) { var h = v / vm * 70; return '<rect x="' + (x(i) - 1).toFixed(1) + '" y="' + (H - 30 - h).toFixed(1) + '" width="' + Math.max(1, (W - 80) / n - 0.6).toFixed(1) + '" height="' + h.toFixed(1) + '"/>'; }).join("") : "";
    function dma(k) { var all = d.px, out = []; for (var i = all.length - range; i < all.length; i++) { var s = 0, c = 0; for (var j = Math.max(0, i - k + 1); j <= i; j++) { s += all[j]; c++; } out.push(s / c); } return out.map(function (v, i) { return (i ? "L" : "M") + x(i).toFixed(1) + " " + y(Math.min(mx, Math.max(mn, v))).toFixed(1); }).join(""); }
    var ch = ((d.px[d.px.length - 1] / d.px[d.px.length - range] - 1) * 100).toFixed(1);
    var R = [["1M", 21], ["6M", 125], ["1Yr", 250], ["3Yr", 750], ["5Yr", 1299], ["10Yr", 1299], ["Max", 1299]];
    return '<div class="scCard" id="sc-chart"><div class="scChTop"><div class="scSeg">' + R.map(function (r) { return '<button class="' + (r[1] === range && !(r[0] === "10Yr" || r[0] === "Max") || (r[0] === "5Yr" && range === 1299) ? "on" : "") + '" data-rg="' + r[1] + '">' + r[0] + "</button>"; }).join("") + info("ranges") + '<span class="' + (ch >= 0 ? "pos" : "neg") + '">' + (ch >= 0 ? "▲ " : "▼ ") + Math.abs(ch) + "%</span></div>" +
      '<div class="scSeg">' + tk("chart", "Price", null, "on") + tk("pechart", "PE Ratio") + tk("pechart", "More ▾") + tk("alerts", "🔔 Alerts") + "</div></div>" +
      '<svg class="scSvg" viewBox="0 0 ' + W + " " + H + '" preserveAspectRatio="none"><g class="scVol">' + bars + '</g><path class="scLine" d="' + pth + '"/>' + (show.dma50 ? '<path class="scD50" d="' + dma(50) + '"/>' : "") + (show.dma200 ? '<path class="scD200" d="' + dma(200) + '"/>' : "") + '<rect class="scHit" x="0" y="0" width="' + W + '" height="' + H + '"/></svg><div class="scTip hide" id="scTip"></div>' +
      '<div class="scLeg">' + [["Price", "chart", null], ["50 DMA", "dma50", "dma50"], ["200 DMA", "dma200", "dma200"], ["Volume", "volume", "vol"]].map(function (l) { return '<label><input type="checkbox" ' + (l[2] ? (show[l[2]] ? "checked" : "") : "checked disabled") + (l[2] ? ' data-sw="' + l[2] + '"' : "") + ">" + tk(l[1], l[0]) + "</label>"; }).join("") + "</div>" +
      '<p class="scSmall">Practice price line (made up). Tap the chart to see a day; tap any label to learn it.</p></div>';
  }
  function proscons() {
    function map(t) { return /debt free/.test(t) ? "de" : /profit growth/.test(t) ? "cagrprofit" : /dividend payout/.test(t) ? "payout" : /sales growth/.test(t) ? "cagrsales" : /book value/.test(t) ? "pb" : /interest coverage/.test(t) ? "intcoverage" : /other income/.test(t) ? "otherincome" : /return on equity/.test(t) ? "roe" : "pros"; }
    return '<div class="scCard scPC" id="sc-analysis"><div class="scPro"><h4>' + tk("pros", "PROS") + "</h4><ul>" + d.pros.map(function (p) { return "<li>" + tk(map(p), esc(p)) + "</li>"; }).join("") + '</ul></div><div class="scCon"><h4>' + tk("cons", "CONS") + "</h4><ul>" + d.cons.map(function (p) { return "<li>" + tk(map(p), esc(p)) + "</li>"; }).join("") + '</ul></div><p class="scSmall">' + tk("pros", "* The pros and cons are machine generated. ⓘ") + "</p></div>";
  }
  function peers() {
    var c = d.cfg, sec = keyIns && c.peers.length, units = { salesvol: "vehicles", capacityveh: "veh p.a.", rnd: "₹ crore", aum: "₹ Cr", customers: "million", branches: "count", ape: "₹ billion", agents: "count", cemvol: "MnT", capmtpa: "MTPA", clients50: "clients", clients10: "clients", tcv: "USD bn" };
    var pct = { pvshare: 1, suvmix: 1, gnpa: 1, casa: 1, creditcost: 1, nnpa: 1, advgrowth: 1, depgrowth: 1, persist13: 1, claimratio: 1, solvency: 1, util: 1, premium: 1, trade: 1, green: 1, bfsimix: 1, americas: 1, attrition: 1 };
    var std = [["cmp", "CMP", "Rs.", "cmp"], ["pe", "P/E", "", "pe"], ["mcap", "Mar Cap", "Rs.Cr.", "mcap"], ["dy", "Div Yld", "", "divyield"], ["npq", "NP Qtr", "Rs.Cr.", "npqtr"], ["qpv", "Qtr Profit Var", "", "qtrprofitvar"], ["sq", "Sales Qtr", "Rs.Cr.", "salesqtr"], ["qsv", "Qtr Sales Var", "", "qtrsalesvar"]];
    if (!c.peers.length) std = std.concat([["roce", "ROCE", "", "roce"], ["pat", "PAT 12M", "Rs.Cr.", "pat12m"]]);
    var head = '<tr><th class="scSt">' + tk("peers", esc(c.peerHead)) + "</th>" + (sec ? c.peers.map(function (k, j) { return "<th>" + tk(k, esc(c.peerLabels[j])) + (units[k] ? "<small>" + units[k] + "</small>" : "") + "</th>"; }).join("") : "") + std.map(function (s) { return "<th>" + tk(s[3], s[1]) + (s[2] ? "<small>" + s[2] + "</small>" : "") + "</th>"; }).join("") + "</tr>";
    var fv = function (k, v) { return pct[k] ? v + "%" : F(v); };
    var body = d.peers.map(function (p) { return "<tr" + (p.me ? ' class="me"' : "") + '><td class="scSt">' + tk("peers", (p.me ? "" : "☐ ") + esc(p.name)) + "</td>" + (sec ? c.peers.map(function (k, j) { return "<td>" + tk(k, fv(k, p.sec[j]), p.name) + "</td>"; }).join("") : "") + std.map(function (s) { var v = p[s[0]]; return "<td>" + tk(s[3], s[0] === "dy" || s[0] === "qpv" || s[0] === "qsv" || s[0] === "roce" ? v + "%" : F(v), p.name) + "</td>"; }).join("") + "</tr>"; }).join("");
    var med = function (k) { var a = d.peers.map(function (p) { return p[k]; }).sort(function (x, y) { return x - y; }); return a[Math.floor(a.length / 2)]; };
    body += '<tr class="med"><td class="scSt">' + tk("median", "Median: " + d.peers.length + " Co.") + "</td>" + (sec ? c.peers.map(function () { return "<td></td>"; }).join("") : "") + std.map(function (s) { var v = med(s[0]); return "<td>" + tk("median", s[0] === "dy" || s[0] === "qpv" || s[0] === "qsv" || s[0] === "roce" ? v + "%" : F(v)) + "</td>"; }).join("") + "</tr>";
    return '<div class="scCard" id="sc-peers"><div class="scRowH"><div><h2>' + tk("peers", "Peer comparison") + '</h2><div class="scSmall">' + tk("peers", "Part of 42 indices ▾") + '</div><div class="scCrumb">' + tk("peers", esc(c.sector[0])) + " › " + tk("peers", esc(c.sector[1])) + '</div></div><div class="row">' + (c.peers.length ? '<label class="scChk"><input type="checkbox" id="scKI" ' + (keyIns ? "checked" : "") + ">" + tk("keyinsights", "Key Insights") + "</label>" : "") + tk("editcols", "⚙ EDIT COLUMNS", null, "scBtn") + "</div></div>" +
      '<div class="scTW"><table class="scT">' + head + body + "</table></div>" + tk("editcols", "+ Add peer", null, "scBtn ghost") + "</div>";
  }
  function table(id, title, sub, cols, rows, btns, extra) {
    return '<div class="scCard" id="' + id + '"><div class="scRowH"><div><h2>' + title + '</h2><div class="scSmall">' + sub + '</div></div><div class="row">' + (btns || "") + '</div></div><div class="scTW"><table class="scT"><tr><th class="scSt"></th>' + cols.map(function (c) { return "<th>" + c + "</th>"; }).join("") + "</tr>" +
      rows.map(function (r) { return "<tr" + (r.b ? ' class="b"' : "") + '><td class="scSt">' + tk(r.k, r.l + (r.plus ? " +" : "")) + "</td>" + r.v.map(function (v, i) { return "<td>" + (v == null ? "" : r.raw ? v : tk(r.k, r.pct ? v + "%" : F(v), (r.q ? "q" : "y") + ":" + i + ":" + cols[i])) + "</td>"; }).join("") + "</tr>"; }).join("") + "</table></div>" + (extra || "") + "</div>";
  }
  function sub(cons) { return tk("consol", d.cfg.standalone ? "Figures in Rs. Crores" : "Consolidated Figures in Rs. Crores") + (d.cfg.standalone ? "" : " / " + tk("consol", "View Standalone", null, "scLink")); }
  function results() {
    var Q = d.Q, Y = d.Y, L = isL(), q = function (a, k, l, o) { o = o || {}; return { k: k, l: l, v: a, q: true, b: o.b, pct: o.pct, plus: o.plus }; };
    var qr = L ? [q(Q.sales, "revenue", "Revenue", { plus: 1 }), q(Q.interest, "interest", "Interest"), q(Q.expenses, "expenses", "Expenses", { plus: 1 }), q(Q.fp, "financingprofit", "Financing Profit", { b: 1 }), q(Q.fm, "financingmargin", "Financing Margin %", { pct: 1 }), q(Q.oi, "otherincome", "Other Income", { plus: 1 }), q(Q.dep, "depreciation", "Depreciation"), q(Q.pbt, "pbt", "Profit before tax", { b: 1 }), q(Q.tax, "taxpct", "Tax %", { pct: 1 }), q(Q.np, "netprofit", "Net Profit", { b: 1, plus: 1 }), q(Q.eps, "epsrow", "EPS in Rs"), q(Q.gnpa, "gnpa", "Gross NPA %", { pct: 1 }), q(Q.nnpa, "nnpa", "Net NPA %", { pct: 1 })]
      : [q(Q.sales, "sales", "Sales", { plus: 1 }), q(Q.expenses, "expenses", "Expenses", { plus: 1 }), q(Q.op, "op", "Operating Profit", { b: 1 }), q(Q.opm, "opm", "OPM %", { pct: 1 }), q(Q.oi, "otherincome", "Other Income", { plus: 1 }), q(Q.interest, "interest", "Interest"), q(Q.dep, "depreciation", "Depreciation"), q(Q.pbt, "pbt", "Profit before tax", { b: 1 }), q(Q.tax, "taxpct", "Tax %", { pct: 1 }), q(Q.np, "netprofit", "Net Profit", { b: 1, plus: 1 }), q(Q.eps, "epsrow", "EPS in Rs")];
    qr.push({ k: "rawpdf", l: "Raw PDF", raw: true, v: Q.labels.map(function () { return tk("rawpdf", "📄"); }) });
    var segBtn = /cong|it|insurance/.test(d.id) ? tk("segments", "◔ PRODUCT SEGMENTS", null, "scBtn") : "";
    var out = table("sc-quarters", tk("quarters", "Quarterly Results"), sub(), Q.labels, qr, segBtn);
    var cols = Y.years.concat(["TTM"]), t = d.ttm, y = function (a, ttmv, k, l, o) { o = o || {}; return { k: k, l: l, v: a.concat([ttmv]), b: o.b, pct: o.pct, plus: o.plus }; };
    var pr = L ? [y(Y.sales, t.sales, "revenue", "Revenue", { plus: 1 }), y(Y.interest, t.interest, "interest", "Interest"), y(Y.expenses, t.expenses, "expenses", "Expenses", { plus: 1 }), y(Y.fp, t.fp, "financingprofit", "Financing Profit", { b: 1 }), y(Y.fm, t.fm, "financingmargin", "Financing Margin %", { pct: 1 }), y(Y.oi, t.oi, "otherincome", "Other Income", { plus: 1 }), y(Y.dep, t.dep, "depreciation", "Depreciation"), y(Y.pbt, t.pbt, "pbt", "Profit before tax", { b: 1 }), y(Y.tax, null, "taxpct", "Tax %", { pct: 1 }), y(Y.np, t.np, "netprofit", "Net Profit", { b: 1, plus: 1 }), y(Y.eps, t.eps, "epsrow", "EPS in Rs"), y(Y.pay, null, "payout", "Dividend Payout %", { pct: 1 })]
      : [y(Y.sales, t.sales, "sales", "Sales", { plus: 1 }), y(Y.expenses, t.expenses, "expenses", "Expenses", { plus: 1 }), y(Y.op, t.op, "op", "Operating Profit", { b: 1 }), y(Y.opm, t.opm, "opm", "OPM %", { pct: 1 }), y(Y.oi, t.oi, "otherincome", "Other Income", { plus: 1 }), y(Y.interest, t.interest, "interest", "Interest"), y(Y.dep, t.dep, "depreciation", "Depreciation"), y(Y.pbt, t.pbt, "pbt", "Profit before tax", { b: 1 }), y(Y.tax, null, "taxpct", "Tax %", { pct: 1 }), y(Y.np, t.np, "netprofit", "Net Profit", { b: 1, plus: 1 }), y(Y.eps, t.eps, "epsrow", "EPS in Rs"), y(Y.pay, null, "payout", "Dividend Payout %", { pct: 1 })];
    var V2 = d.V, pxC = function (yrs) { var a = d.px, i = Math.max(0, a.length - 1 - Math.round(yrs * 250)); return Math.round((Math.pow(a[a.length - 1] / a[i], 1 / yrs) - 1) * 100); };
    var box = function (key, title, rows) { return '<div class="scBox">' + tk(key, "<b>" + title + "</b>") + rows.map(function (r) { return '<div class="row">' + tk(key, r[0] + ":") + '<span class="tk" data-t="' + key + '">' + (r[1] == null ? "–" : r[1] + "%") + "</span></div>"; }).join("") + "</div>"; };
    var boxes = '<div class="scBoxes">' + box("cagrsales", "Compounded Sales Growth", [["9 Years", cagr(Y.sales, 9)], ["5 Years", cagr(Y.sales, 5)], ["3 Years", cagr(Y.sales, 3)], ["TTM", V2.salesGrowth]]) + box("cagrprofit", "Compounded Profit Growth", [["9 Years", cagr(Y.np, 9)], ["5 Years", cagr(Y.np, 5)], ["3 Years", cagr(Y.np, 3)], ["TTM", V2.profitGrowth]]) + box("stockcagr", "Stock Price CAGR", [["5 Years", pxC(5)], ["3 Years", pxC(3)], ["1 Year", V2.r1y]]) + box("roebox", "Return on Equity", [["9 Years", Math.round(Y.roe.slice(1).reduce(function (a, b) { return a + b; }, 0) / 9)], ["5 Years", Math.round(V2.roe5)], ["3 Years", Math.round(V2.roe3)], ["Last Year", Y.roe[9]]]) + "</div>";
    var plBtns = (L ? "" : tk("forecast", "↗ FORECAST", null, "scBtn")) + tk("relatedparty", "👥 RELATED PARTY", null, "scBtn") + (segBtn ? segBtn : "");
    out += table("sc-pl", tk("pl", "Profit & Loss"), sub(), cols, pr, plBtns, boxes);
    var bc = Y.years.concat(["Sep 2026"]), S = d.bsSep, b = function (k, key, l, o) { o = o || {}; return { k: key, l: l, v: Y[k].concat([S[k]]), b: o.b, plus: o.plus }; };
    var br = [b("eqcap", "equitycap", "Equity Capital"), b("reserves", "reserves", "Reserves")];
    if (Y.deposits) br.push(b("deposits", "deposits", "Deposits"));
    br = br.concat([b("borrow", "borrowings", L ? "Borrowing" : "Borrowings", { plus: !L }), b("otherliab", "otherliab", "Other Liabilities", { plus: 1 }), b("totl", "totalliab", "Total Liabilities", { b: 1 }), b("fa", "fixedassets", "Fixed Assets", { plus: 1 }), b("cwip", "cwip", "CWIP"), b("invest", "investments", "Investments"), b("otherassets", "otherassets", "Other Assets", { plus: 1 }), b("totl", "totalassets", "Total Assets", { b: 1 })]);
    out += table("sc-bs", tk("bs", "Balance Sheet"), sub(), bc, br, tk("corpactions", "CORPORATE ACTIONS", null, "scBtn"));
    var cr = [{ k: "cfo", l: "Cash from Operating Activity", v: Y.cfo, plus: 1 }, { k: "cfi", l: "Cash from Investing Activity", v: Y.cfi, plus: 1 }, { k: "cff", l: "Cash from Financing Activity", v: Y.cff, plus: 1 }, { k: "netcash", l: "Net Cash Flow", v: Y.net, b: 1 }, { k: "fcf", l: "Free Cash Flow", v: Y.fcf }];
    if (!L) cr.push({ k: "cfoebitda", l: "CFO/EBITDA ⓘ", v: Y.cfoe, pct: 1 });
    out += table("sc-cf", tk("cf", "Cash Flows"), sub(), Y.years, cr);
    var rr = L ? [{ k: "roerow", l: "ROE %", v: Y.roe, pct: 1 }] : [{ k: "debtordays", l: "Debtor Days", v: Y.dd }, { k: "inventorydays", l: "Inventory Days", v: Y.invd }, { k: "dayspayable", l: "Days Payable", v: Y.dp }, { k: "ccc", l: "Cash Conversion Cycle", v: Y.ccc, b: 1 }, { k: "workingcapdays", l: "Working Capital Days", v: Y.wcd }, { k: "rocerow", l: "ROCE %", v: Y.roce, pct: 1, b: 1 }];
    out += table("sc-ratios", tk("ratios", "Ratios"), d.cfg.standalone ? tk("consol", "Standalone") : tk("consol", "Consolidated") + " / " + tk("consol", "View Standalone", null, "scLink"), Y.years, rr);
    return out;
  }
  function insights() {
    var rows = d.INS.map(function (r) { return { k: r.key, l: esc(r.label) + '<small>' + esc(r.unit) + " · Standalone data</small>", v: r.vals }; });
    return table("sc-insights", tk("insights", "Insights") + ' <span class="scBeta tk" data-t="insights">In beta</span> ' + tk("insights", "⚑ Flag error", null, "scSmallLink"), tk("insights", "Yearly / Quarterly"), d.IY, rows, "", '<p class="scSmall">' + tk("insights", "✦ Extracted by Screener AI") + "</p>");
  }
  function shp() {
    var S = d.SH, rows = [];
    if (d.cfg.prom) rows.push({ k: "promoter", l: "Promoters", v: S.prom, pct: 1, plus: 1 });
    rows.push({ k: "fii", l: "FIIs", v: S.fii, pct: 1, plus: 1 }, { k: "dii", l: "DIIs", v: S.dii, pct: 1, plus: 1 }, { k: "govt", l: "Government", v: S.gov, pct: 1, plus: 1 }, { k: "public", l: "Public", v: S.pub, pct: 1, plus: 1 });
    if (S.oth.some(function (x) { return x > 0; })) rows.push({ k: "others", l: "Others", v: S.oth, pct: 1, plus: 1 });
    rows.push({ k: "noshareholders", l: "No. of Shareholders", v: S.n });
    return table("sc-investors", tk("shp", "Shareholding Pattern"), tk("shp", "Numbers in percentages"), S.labels, rows, tk("shp", "Quarterly", null, "scBtn on") + tk("shp", "Yearly", null, "scBtn") + tk("trades", "TRADES", null, "scBtn"), '<p class="scSmall">' + tk("shpnote", "* The classifications might have changed from Sep'2022 onwards. ⓘ") + "</p>");
  }
  function docs() {
    var an = [["Announcement under Regulation 30 (LODR) - Change in Management", "lodr", "18h - Practice example: a senior officer retires; a successor is appointed."], ["Announcement under Regulation 30 (LODR) - Analyst / Investor Meet - Intimation", "lodr", "1d - Practice example: management to meet investors next week."], ["Monthly business update", "announcements", "2d - Practice example: monthly volumes / business numbers released."]];
    return '<div class="scCard" id="sc-documents"><h2>' + tk("documents", "Documents") + '</h2><div class="scDocs"><div class="scDoc"><h4>' + tk("announcements", "Announcements") + '</h4><div class="scSeg sm">' + ["Recent", "Important", "Search", "All ↗"].map(function (x, i) { return tk("announcements", x, null, i ? "" : "on"); }).join("") + "</div>" + an.map(function (a) { return '<div class="scAn">' + tk(a[1], esc(a[0]), null, "scLink") + "<small>" + tk("announcements", esc(a[2])) + "</small></div>"; }).join("") + "</div>" +
      '<div class="scDoc"><h4>' + tk("annualreports", "Annual reports") + "</h4>" + [2026, 2025, 2024, 2023, 2022].map(function (y, i) { return '<div class="scAn">' + tk("annualreports", "Annual Report " + y, null, "scLink") + "<small>" + tk("annualreports", "from bse") + (i ? "" : " " + tk("aisummary", "AI Summary", null, "scPill")) + "</small></div>"; }).join("") + "</div>" +
      '<div class="scDoc"><h4>' + tk("ratings", "Credit ratings") + "</h4>" + [["2d from crisil"], ["23 Oct from care"], ["27 Aug from care"], ["19 Aug from fitch"]].map(function (r) { return '<div class="scAn">' + tk("ratings", "Rating update", null, "scLink") + "<small>" + tk("ratings", r[0]) + "</small></div>"; }).join("") + "</div>" +
      '<div class="scDoc wide"><h4>' + tk("concalls", "Concalls") + " " + tk("addmissing", "⚑ Add Missing", null, "scSmallLink") + "</h4>" + ["Oct 2026", "Jul 2026", "Apr 2026", "Jan 2026"].map(function (q) { return '<div class="scCc">' + tk("concalls", q) + tk("transcript", "Transcript", null, "scPill") + tk("aisummary", "AI Summary", null, "scPill") + tk("ppt", "PPT", null, "scPill") + tk("rec", "REC", null, "scPill") + "</div>"; }).join("") + "</div></div></div>";
  }
  var NAV = [["sc-company", "Company"], ["sc-chart", "Chart"], ["sc-analysis", "Analysis"], ["sc-peers", "Peers"], ["sc-quarters", "Quarters"], ["sc-pl", "Profit & Loss"], ["sc-bs", "Balance Sheet"], ["sc-cf", "Cash Flow"], ["sc-ratios", "Ratios"], ["sc-investors", "Investors"], ["sc-documents", "Documents"]];
  function render(type) {
    type = type || ST.scrType || "auto"; ST.scrType = type; save();
    d = DATA.build(type);
    var top = '<div class="scBar"><button class="btn" id="scBack">' + icon("back") + 'Learn</button><div class="scTypes">' + DATA.order.map(function (t) { return '<button data-ty="' + t + '" class="' + (t === type ? "on" : "") + '">' + DATA.typeNames[t] + "</button>"; }).join("") + "</div></div>" +
      '<div class="scWarn">' + icon("info") + "<span><b>Practice data — not a real company.</b> Layout like Screener.in. Tap any word or number to learn what it means.</span></div>" +
      '<nav class="scNav">' + NAV.map(function (n) { return '<button data-go="' + n[0] + '">' + n[1] + "</button>"; }).join("") + "</nav>";
    $("#learnBody").innerHTML = '<div class="scWrap">' + top + '<div class="scScroll" id="scScroll">' + hdr() + chart() + proscons() + peers() + results() + insights() + shp() + docs() + '<p class="scFoot">Layout inspired by Screener.in for learning. All numbers on this page are made up and consistent with each other so you can practise the formulas.</p></div></div>';
    wire();
  }
  function wire() {
    var root = $(".scWrap"), sc = $("#scScroll");
    $("#scBack").onclick = function () { LN.render(); };
    $$("[data-ty]", root).forEach(function (b) { b.onclick = function () { tapSound(); closeTerm(); render(b.dataset.ty); }; });
    $$("[data-go]", root).forEach(function (b) { b.onclick = function () { var t = $("#" + b.dataset.go); if (t) sc.scrollTo({ top: t.offsetTop - 6, behavior: "smooth" }); }; });
    $$("[data-rg]", root).forEach(function (b) { b.onclick = function () { range = +b.dataset.rg; rerenderChart(); }; });
    $$("[data-sw]", root).forEach(function (b) { b.onchange = function () { show[b.dataset.sw] = b.checked; rerenderChart(); }; });
    var ki = $("#scKI"); if (ki) ki.onchange = function () { keyIns = ki.checked; var p = $("#sc-peers"); p.outerHTML = peers(); wire(); };
    var hit = $(".scHit", root); if (hit) hit.onclick = function (e) { var r = hit.getBoundingClientRect(), f = (e.clientX - r.left) / r.width, n = Math.min(range, d.px.length), i = Math.max(0, Math.min(n - 1, Math.round((f * 1000 - 40) / (920) * (n - 1)))); var idx = d.px.length - n + i, tip = $("#scTip");
      tip.innerHTML = tk("cmp", "<small>DAY −" + (n - 1 - i) + "</small><b>₹ " + F(d.px[idx]) + "</b>") + tk("volume", "<small>VOL</small><b>" + d.vol[idx] + "L</b>") + tk("delivery", "<small>DEL</small><b>" + (40 + (idx * 7) % 35) + "%</b>"); tip.classList.remove("hide"); tip.style.left = Math.min(r.width - 220, Math.max(0, e.clientX - r.left - 100)) + "px"; };
    if (!root.dataset.w) { root.dataset.w = 1; root.addEventListener("click", function (e) { var t = e.target.closest("[data-t]"); if (!t || t.closest("#trm")) return; if (t.matches("input")) return; e.preventDefault(); openTerm(t.dataset.t, t.dataset.c, t); }); }
  }
  function rerenderChart() { var c = $("#sc-chart"); c.outerHTML = chart(); wire(); }

  /* ---------- the learning side panel ---------- */
  function ensurePanel() {
    if ($("#trm")) return;
    var v = document.createElement("div"); v.id = "trmVeil"; document.body.appendChild(v); v.onclick = closeTerm;
    var p = document.createElement("aside"); p.id = "trm"; p.innerHTML = '<div class="trH"><button class="iconbtn" id="trBack">' + icon("back") + '</button><div class="trT"></div><button class="iconbtn" id="trX">' + icon("x") + '</button></div><div class="trB"></div>'; document.body.appendChild(p);
    $("#trX").onclick = closeTerm; $("#trBack").onclick = function () { hist.pop(); var h = hist.pop(); if (h) openTerm(h.k, h.c, null, true); };
    p.addEventListener("click", function (e) { var t = e.target.closest("[data-rel]"); if (t) { tapSound(); openTerm(t.dataset.rel, null, null); } });
  }
  function parseCtx(c) { if (!c) return null; var m = /^([qy]):(\d+):(.*)$/.exec(c); return m ? { q: m[1] === "q", i: +m[2], p: m[3] } : { who: c }; }
  function openTerm(key, c, el, fromBack) {
    var T = typeof key === "object" ? key : TERMS[key] || (window.SC_LX_T || {})[key]; if (!T) { toast("No explanation yet for this item"); return; }
    ensurePanel();
    var vEl = el && el.classList.contains("scRI") ? el.querySelector("b") : el, ctx = parseCtx(c), val = vEl ? vEl.textContent.trim() : "";
    if (ctx && ctx.i != null && !ctx.q && ctx.i >= 10 && !/^total/.test(key)) ctx.i = null; // TTM / half-year column: no row formula
    hist.push({ k: key, c: c });
    $$(".tkHit").forEach(function (x) { x.classList.remove("tkHit"); }); if (el) { el.classList.add("tkHit"); }
    var calc = ""; try { calc = T.calc || (typeof key === "string" && CALC[key] && d ? CALC[key](ctx) : ""); } catch (e) { calc = ""; }
    var tapped = el && val && val.length < 60 && val !== T.n && /\d/.test(val) ? '<div class="trTap"><span>You tapped</span><b>' + esc(val) + "</b>" + (ctx && ctx.p ? "<small>" + esc(ctx.p) + "</small>" : ctx && ctx.who ? "<small>" + esc(ctx.who) + "</small>" : "") + "</div>" : "";
    var sec = function (ic, h, body, cls) { return body ? '<section class="trS' + (cls ? " " + cls : "") + '"><h5>' + ic + " " + h + "</h5>" + body + "</section>" : ""; };
    var html = tapped + '<p class="trSimple">' + esc(T.s) + "</p>" +
      sec("⚙️", "How it works", "<p>" + esc(T.w || "") + "</p>" + (calc ? '<div class="trCalc"><span>With this page\'s numbers</span>' + calc + "</div>" : "")) +
      sec("📖", "How to read it", T.r ? "<p>" + esc(T.r) + "</p>" : "") +
      sec("🏭", "Different sectors", T.sec ? "<p>" + esc(T.sec) + "</p>" : "") +
      sec("💡", "Pro tips", T.p ? "<p>" + esc(T.p) + "</p>" : "", "tip") +
      sec("🚩", "Red flags", T.f ? "<p>" + esc(T.f) + "</p>" : "", "flag") +
      (T.rel && T.rel.length ? '<section class="trS"><h5>🔗 Related terms</h5><div class="trRel">' + T.rel.filter(function (r) { return TERMS[r] || (window.SC_LX_T || {})[r]; }).map(function (r) { return '<button data-rel="' + r + '">' + esc((TERMS[r] || window.SC_LX_T[r]).n) + "</button>"; }).join("") + "</div></section>" : "");
    var p = $("#trm"); $(".trT", p).innerHTML = "<small>Learn</small><b>" + esc(T.n) + "</b>"; $("#trBack").style.visibility = hist.length > 1 ? "visible" : "hidden";
    var b = $(".trB", p); b.innerHTML = html; b.scrollTop = 0;
    $$(".trB > *", p).forEach(function (x, i) { x.style.setProperty("--i", i); });
    if (!p.classList.contains("on")) { p.classList.add("on"); $("#trmVeil").classList.add("on"); } else { b.classList.remove("swap"); void b.offsetWidth; b.classList.add("swap"); }
  }
  function closeTerm() { var p = $("#trm"); if (!p) return; p.classList.remove("on"); $("#trmVeil").classList.remove("on"); hist = []; $$(".tkHit").forEach(function (x) { x.classList.remove("tkHit"); }); }
  return { render: render, close: closeTerm, term: function (k, ctx, el) { openTerm(k, ctx, el); }, use: function (t) { d = DATA.build(t); } };
})();
