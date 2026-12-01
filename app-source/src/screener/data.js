/* Screener practice page — practice-company data generator (7 company types).
   ALL NUMBERS ARE MADE UP for learning. Rows are calculated from each other so ratios add up. */
window.SC_SCR_DATA = (function () {
  var FY = [2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025, 2026];
  var QL = ["Dec 2023", "Mar 2024", "Jun 2024", "Sep 2024", "Dec 2024", "Mar 2025", "Jun 2025", "Sep 2025", "Dec 2025", "Mar 2026", "Jun 2026", "Sep 2026"];
  var SEAS = [0.24, 0.25, 0.25, 0.26]; // Jun, Sep, Dec, Mar quarters of a financial year
  function r0(x) { return Math.round(x); }
  function r1(x) { return Math.round(x * 10) / 10; }
  function r2(x) { return Math.round(x * 100) / 100; }
  function seed(s) { return function () { s = (s * 9301 + 49297) % 233280; return s / 233280; }; }

  var T = {
    auto: { name: "Demo Motors Ltd", short: "Demo Motors", lender: false, sector: ["Automobiles", "Passenger Cars & Utility Vehicles"], peerHead: "Passenger vehicle makers",
      about: "Demo Motors makes passenger cars and SUVs in India and exports to other countries. It sells through a large dealer network and earns extra money from spare parts and service.",
      kp: ["Segment-wise domestic sales FY26: Compact cars 42% · Utility vehicles 38% · Vans 7%", "Exports to about 100 countries", "Debt-free with large cash and investments"],
      fv: 5, sh: 10, s0: 1000, g: [9, 10, -4, -12, 12, 25, 20, 12, 6, 8], opm: [15, 14, 12, 10, 9, 8, 11, 13, 13, 12], oi: 3, dep: 3, intr: 0.2, tax: 25, pay: 30, bor: [10, 12, 15, 20, 15, 10, 8, 6, 5, 5], pe: 30, ipe: 33.9, dd: 10, invd: 20, dp: 60, crt: 0.85, prom: 58.7, inv: 0.45, cwip: 0.03,
      peers: ["salesvol", "pvshare", "suvmix", "capacityveh", "rnd"], peerLabels: ["Sales Vol", "PV Share", "SUV Mix", "Capacity", "R&D"],
      ins: [["Total Sales Volume", "vehicles", "salesvol", 1652000, 0.07], ["Service Touchpoints", "count", "servicetouch", 4254, 0.06], ["Domestic PV Market Share", "%", "pvshare", 46.1, -0.03], ["Installed Production Capacity", "vehicles per annum", "capacityveh", 2350000, 0.05], ["Export Market Share", "%", "exportshare", 39, 0.03], ["CNG Vehicle Sales", "vehicles", "cngsales", 234000, 0.25], ["UV Share of Domestic Sales", "%", "suvmix", 21, 0.15]] },
    bank: { name: "Demo Bank Ltd", short: "Demo Bank", lender: "bank", sector: ["Banks", "Private Sector Bank"], peerHead: "Private & PSU banks",
      about: "Demo Bank is a private sector bank. It takes deposits from millions of customers and lends to individuals, small businesses and companies, and earns fees from cards, insurance and investment products.",
      kp: ["Market share in system advances about 4%", "Over 9,000 branches", "CASA ratio about 34%"],
      fv: 1, sh: 100, s0: 1000, g: [14, 16, 18, 12, 6, 8, 25, 60, 15, 4], ie: 0.53, ex: 0.55, oiL: 0.40, depL: 0.01, tax: 25, pay: 25, depRatio: 9.2, borRatio: 1.7, pb: 2.2, ipe: 13.9, prom: 0, gnpa: [0.94, 1.05, 1.3, 1.36, 1.26, 1.32, 1.17, 1.12, 1.24, 1.33, 1.15, 1.11],
      peers: ["gnpa", "casa", "creditcost", "nnpa", "advgrowth", "depgrowth"], peerLabels: ["GNPA", "CASA", "CreditCost", "NNPA", "AdvGrowth", "DepGrowth"],
      ins: [["CASA ratio", "%", "casa", 43.2, -0.02], ["Gross NPA ratio", "%", "gnpa", 1.2, 0], ["Number of branches", "count", "branches", 4520, 0.08], ["Number of customers", "million", "customers", 37.7, 0.11], ["Market share in system advances", "%", "mktadv", 5.8, 0.1], ["Market share in system deposits", "%", "mktdep", 5.4, 0.09]] },
    nbfc: { name: "Demo Finance Ltd", short: "Demo Finance", lender: "nbfc", sector: ["Finance", "Non Banking Financial Company (NBFC)"], peerHead: "Diversified retail NBFCs",
      about: "Demo Finance is a non-bank lender. It gives consumer loans, two-wheeler loans, personal loans and loans to small businesses, and borrows from banks and bond markets.",
      kp: ["One of the largest retail NBFCs", "Over 4,000 branches across India", "Customer franchise over 100 million"],
      fv: 1, sh: 60, s0: 400, g: [30, 35, 40, 25, 5, 30, 28, 30, 25, 22], ie: 0.36, ex: 0.33, oiL: 0.003, depL: 0.015, tax: 25, pay: 15, borRatio: 4.2, pe: 31.6, ipe: 16.4, prom: 54.7, gnpa: [0.95, 0.85, 0.86, 1.06, 1.12, 0.96, 1.03, 1.24, 1.21, 1.01, 0.96, 1.06],
      peers: ["aum", "customers", "branches"], peerLabels: ["AUM", "Customers", "Branches"],
      ins: [["Customer franchise", "MM", "custfranchise", 16.1, 0.25], ["New loans booked", "MM", "newloans", 6.8, 0.25], ["Cross-sell franchise", "MM", "crosssell", 15.4, 0.2], ["Products per Customer (PPC)", "count", "ppc", 4.1, 0.03]] },
    insurance: { name: "Demo Life Insurance Ltd", short: "Demo Life", lender: false, ins: true, sector: ["Insurance", "Life Insurance"], peerHead: "Life insurance companies", standalone: true,
      about: "Demo Life Insurance sells life insurance — protection (term), savings, ULIPs and annuities — through bank branches, agents and online channels.",
      kp: ["Product portfolio of about 40 individual and group plans", "Strong bancassurance partnership", "Solvency well above IRDAI's 150% minimum"],
      fv: 10, sh: 100, s0: 3000, g: [6, 7, 28, 32, -3, 12, 2, 4, 10, 6], opm: [3, 4, 3, 2.5, 2, 2, 2.5, 2.2, 2, 2.1], oi: 2.2, dep: 0.2, intr: 0, tax: 10, pay: 12, bor: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0], pe: 71, ipe: 67.4, dd: 0, invd: 0, dp: 0, crt: 1.4, prom: 55.3, inv: 0.88, cwip: 0.001,
      peers: ["ape", "persist13", "claimratio", "agents", "aum", "solvency"], peerLabels: ["APE", "13M Persist", "Claim Ratio", "Agents", "AUM", "Solvency"],
      ins: [["13th Month Persistency", "%", "persist13", 86.1, 0.002], ["Annualized Premium Equivalent (APE)", "₹ billion", "ape", 107, 0.15], ["APE Channel Mix – Bancassurance", "%", "bancamix", 60, 0.01], ["APE Product Mix – ULIP", "%", "ulipmix", 69.7, -0.03], ["Number of Insurance Agents", "count", "agents", 130418, 0.15], ["Number of Offices", "count", "offices", 937, 0.05], ["Private Market Share (IRP)", "%", "privshare", 23.2, 0], ["Individual New Business Sum Assured", "₹ billion", "nbsa", 1718, 0.2]] },
    cement: { name: "Demo Cement Ltd", short: "Demo Cement", lender: false, sector: ["Cement & Cement Products", "Cement & Cement Products"], peerHead: "Cement manufacturers",
      about: "Demo Cement makes grey cement, white cement and ready-mix concrete, with plants across India and a large dealer network.",
      kp: ["Among the largest cement makers by capacity", "Capacity expansion under way", "Rising share of green power"],
      fv: 10, sh: 30, s0: 2500, g: [1, 22, 34, 2, 5, 18, 21, 9, 7, 10], opm: [19, 20, 18, 22, 25, 22, 16, 18, 15, 19], oi: 1.5, dep: 5.5, intr: 2, tax: 26, pay: 15, bor: [16, 85, 195, 250, 230, 115, 110, 115, 240, 230], pe: 42, ipe: 29.1, dd: 25, invd: 210, dp: 210, crt: 0.7, prom: 58.5, inv: 0.15, cwip: 0.1,
      peers: ["cemvol", "capmtpa", "util", "premium", "trade", "green"], peerLabels: ["Cem vol", "Cap MTPA", "Util %", "Premium %", "Trade %", "Green %"],
      ins: [["Capacity Utilization", "%", "util", 73, 0.01], ["Grey Cement Sales Volume", "Million Tons", "greyvol", 84.8, 0.1], ["Cement Capacity", "MTPA", "capmtpa", 116.8, 0.11], ["Green Power Mix", "%", "green", 7, 0.25], ["UBS Outlets", "Number", "ubs", 2518, 0.2], ["RMC Plants", "Number", "rmc", 130, 0.3], ["WHRS Capacity", "MW", "whrs", 210, 0.12], ["Clinker Conversion Ratio", "times", "clinkerratio", 1.41, 0.01]] },
    it: { name: "Demo Tech Services Ltd", short: "Demo Tech", lender: false, sector: ["IT - Software", "Computers - Software & Consulting"], peerHead: "IT services & consulting",
      about: "Demo Tech Services provides IT services, consulting and business solutions to large companies worldwide, with most work done from India.",
      kp: ["Revenue mix (Q2 FY27): BFSI 32.6% · Consumer 14.9% · Life sciences & healthcare 10%", "Over 5 lakh employees", "Debt-free; high dividend payout"],
      fv: 1, sh: 360, s0: 11800, g: [4, 19, 7, 5, 17, 18, 7, 6, 5, 4], opm: [26, 26, 27, 26, 28, 27, 26, 26, 27, 27], oi: 2, dep: 2, intr: 0.5, tax: 25, pay: 75, bor: [0, 0, 0, 80, 77, 78, 77, 80, 90, 110], pe: 17.4, ipe: 17.5, dd: 80, invd: 0, dp: 0, crt: 2.5, prom: 71.8, inv: 0.12, cwip: 0.01,
      peers: ["bfsimix", "americas", "clients50", "clients10", "attrition", "tcv"], peerLabels: ["BFSI Mix", "Americas", "50M+ Clients", "10M+ Clients", "Attrition", "Order TCV"],
      ins: [["Total Headcount", "Employees", "headcount", 448464, 0.06], ["Number of $100M+ Clients", "Clients", "clients50", 49, 0.06], ["Women in Workforce", "Percent", "women", 36.2, -0.005], ["Total Contract Value (TCV) – Order Book", "USD Billion", "tcv", 31.6, 0.05], ["Voluntary LTM Attrition (IT Services)", "Percent", "attrition", 12.1, 0.05], ["North America Revenue Mix", "Percent", "americas", 50.5, -0.01], ["BFSI Vertical Revenue Mix", "Percent", "bfsimix", 31.7, 0.01], ["R&D Expenditure (% of Turnover)", "%", "rndpct", 1.3, -0.03]] },
    cong: { name: "Demo Industries Ltd", short: "Demo Industries", lender: false, sector: ["Petroleum Products", "Refineries & Marketing"], peerHead: "Company", noInsights: true,
      about: "Demo Industries is a conglomerate with oil-to-chemicals refining, retail stores, telecom and new energy businesses.",
      kp: ["Architecture: holds key stakes in its telecom and retail arms", "Large refining and petrochemical complex", "Fast-growing retail and digital businesses"],
      fv: 10, sh: 1350, s0: 39000, g: [20, 30, 30, -10, -25, 50, 25, 0, 4, 10], opm: [16, 14, 15, 15, 17, 16, 17, 18, 17, 17], oi: 2, dep: 5, intr: 3, tax: 23, pay: 10, bor: [21000, 23000, 30000, 35000, 28000, 31000, 45000, 34000, 37000, 40000], borAbs: true, pe: 22.6, ipe: 9.4, dd: 10, invd: 70, dp: 120, crt: 1.1, prom: 50.4, inv: 0.5, cwip: 0.15,
      peers: [], peerLabels: [],
      ins: [["Retail Store Count", "Number", "storecount", 11784, 0.1], ["Total Customer Base (Subscribers)", "Million", "jiosubs", 387, 0.06], ["Gas Production", "BCFe", "gasprod", 38.8, 0.1], ["O2C Refinery Throughput", "MMT", "o2c", 79.8, 0.01], ["Per Capita Data Consumption", "GB/month", "datapc", 11.3, 0.2], ["ARPU", "₹/month", "arpu", 130.6, 0.08], ["Retail Fuel Outlets", "Number", "fueloutlets", 1460, 0.08], ["Registered Customer Base", "Million", "custbase", 193, 0.15]] }
  };

  function build(id) {
    var c = T[id], rnd = seed(id.length * 97 + id.charCodeAt(0)), n = FY.length, i;
    var S = []; S[0] = c.s0; for (i = 1; i < n; i++) S[i] = S[i - 1] * (1 + c.g[i - 1] / 100);
    S = S.map(r0);
    var Y = { years: FY.map(function (y) { return "Mar " + y; }), sales: S };
    var shares = c.sh, eqcap = r0(shares * c.fv / 1) ;
    if (c.lender) {
      Y.interest = S.map(function (s) { return r0(s * c.ie); });
      Y.expenses = S.map(function (s, k) { return r0(s * (c.ex + (rnd() - 0.5) * 0.04)); });
      Y.fp = S.map(function (s, k) { return s - Y.interest[k] - Y.expenses[k]; });
      Y.fm = S.map(function (s, k) { return r0(Y.fp[k] / s * 100); });
      Y.oi = S.map(function (s) { return r0(s * (c.oiL + (rnd() - 0.5) * 0.02)); });
      Y.dep = S.map(function (s) { return r0(s * c.depL); });
      Y.pbt = S.map(function (s, k) { return Y.fp[k] + Y.oi[k] - Y.dep[k]; });
    } else {
      Y.opm = c.opm.slice();
      Y.op = S.map(function (s, k) { return r0(s * c.opm[k] / 100); });
      Y.expenses = S.map(function (s, k) { return s - Y.op[k]; });
      Y.oi = S.map(function (s) { return r0(s * c.oi / 100 * (0.8 + rnd() * 0.4)); });
      Y.interest = S.map(function (s, k) { return r0(c.borAbs ? c.bor[k] * 0.07 : s * c.intr / 100); });
      Y.dep = S.map(function (s) { return r0(s * c.dep / 100); });
      Y.pbt = S.map(function (s, k) { return Y.op[k] + Y.oi[k] - Y.interest[k] - Y.dep[k]; });
    }
    Y.tax = Y.pbt.map(function () { return c.tax + r0((rnd() - 0.5) * 4); });
    Y.np = Y.pbt.map(function (p, k) { return r0(p * (1 - Y.tax[k] / 100)); });
    Y.eps = Y.np.map(function (p) { return r2(p / shares); });
    Y.pay = Y.np.map(function () { return Math.max(0, c.pay + r0((rnd() - 0.5) * 6)); });
    // balance sheet
    Y.eqcap = FY.map(function () { return eqcap; });
    var res = [], R = c.lender ? S[0] * 1.2 : S[0] * (c.ins ? 0.05 : 0.5);
    for (i = 0; i < n; i++) { R += Y.np[i] * (1 - Y.pay[i] / 100); res[i] = r0(R); }
    Y.reserves = res;
    if (c.lender) {
      Y.deposits = c.lender === "bank" ? S.map(function (s) { return r0(s * c.depRatio); }) : null;
      Y.borrow = S.map(function (s) { return r0(s * c.borRatio); });
      Y.otherliab = S.map(function (s) { return r0(s * 0.5); });
    } else {
      Y.borrow = c.borAbs ? c.bor.slice() : c.bor.map(function (b, k) { return r0(b * (c.s0 / 1000)); });
      Y.otherliab = S.map(function (s) { return r0(s * (c.ins ? 1.6 : 0.3)); });
    }
    Y.totl = FY.map(function (_, k) { return Y.eqcap[k] + Y.reserves[k] + (Y.deposits ? Y.deposits[k] : 0) + Y.borrow[k] + Y.otherliab[k]; });
    Y.fa = S.map(function (s, k) { return r0(s * (c.lender ? 0.02 : (id === "cement" ? 0.95 : id === "it" ? 0.1 : c.ins ? 0.03 : 0.35)) * (0.9 + k * 0.02)); });
    Y.cwip = S.map(function (s, k) { return r0(s * (c.lender ? 0 : c.cwip) * (0.6 + rnd() * 0.8)); });
    Y.invest = Y.totl.map(function (t, k) { return r0(t * (c.lender ? 0.26 : c.inv) * (0.9 + rnd() * 0.2)); });
    Y.otherassets = Y.totl.map(function (t, k) { return t - Y.fa[k] - Y.cwip[k] - Y.invest[k]; });
    // cash flows
    var cfo = [], cfi = [], cff = [], net = [], fcf = [], cfoe = [];
    for (i = 0; i < n; i++) {
      var capex = i ? Math.max(0, (Y.fa[i] - Y.fa[i - 1]) + Y.dep[i] + (Y.cwip[i] - Y.cwip[i - 1])) : Y.dep[i];
      if (c.lender) { cfo[i] = r0(S[i] * (rnd() * 1.4 - 0.5)); cfi[i] = -r0(S[i] * 0.03); cff[i] = r0(S[i] * (rnd() * 0.6 - 0.2)); }
      else {
        var base = Y.op[i] - Y.pbt[i] * Y.tax[i] / 100;
        cfo[i] = r0(base * (0.85 + rnd() * 0.3) + (c.ins ? S[i] * 0.3 : 0));
        cfi[i] = -r0(capex + (i ? Math.max(0, Y.invest[i] - Y.invest[i - 1]) * 0.6 : 0));
        var dbor = i ? Y.borrow[i] - Y.borrow[i - 1] : 0;
        cff[i] = r0(dbor - Y.np[i] * Y.pay[i] / 100 - Y.interest[i]);
      }
      net[i] = cfo[i] + cfi[i] + cff[i];
      fcf[i] = cfo[i] - r0(c.lender ? S[i] * 0.01 : capex);
      cfoe[i] = c.lender ? null : r0(cfo[i] / Y.op[i] * 100);
    }
    Y.cfo = cfo; Y.cfi = cfi; Y.cff = cff; Y.net = net; Y.fcf = fcf; Y.cfoe = cfoe;
    // ratios
    Y.dd = FY.map(function () { return c.lender ? null : Math.max(0, r0(c.dd * (0.8 + rnd() * 0.4))); });
    Y.invd = FY.map(function () { return c.lender || !c.invd ? (c.lender ? null : 0) : r0(c.invd * (0.8 + rnd() * 0.4)); });
    Y.dp = FY.map(function () { return c.lender || !c.dp ? (c.lender ? null : 0) : r0(c.dp * (0.8 + rnd() * 0.4)); });
    Y.ccc = FY.map(function (_, k) { return c.lender ? null : Y.dd[k] + Y.invd[k] - Y.dp[k]; });
    Y.wcd = FY.map(function (_, k) { return c.lender ? null : r0(Y.ccc[k] * 0.7 - 10 + rnd() * 10); });
    Y.roce = FY.map(function (_, k) { var ce = Y.eqcap[k] + Y.reserves[k] + Y.borrow[k] + (Y.deposits ? Y.deposits[k] : 0); return r0((Y.pbt[k] + Y.interest[k]) / ce * 100); });
    Y.roe = FY.map(function (_, k) { var e0 = k ? Y.eqcap[k - 1] + Y.reserves[k - 1] : Y.eqcap[k] + Y.reserves[k] * 0.9, e1 = Y.eqcap[k] + Y.reserves[k]; return r0(Y.np[k] / ((e0 + e1) / 2) * 100); });

    // quarters (12): from FY24..FY26 and FY27 (2 quarters)
    var Q = { labels: QL, sales: [], expenses: [], op: [], opm: [], oi: [], interest: [], dep: [], pbt: [], tax: [], np: [], eps: [], fp: [], fm: [], gnpa: [], nnpa: [] };
    var fyIdx = { 2024: 7, 2025: 8, 2026: 9 };
    QL.forEach(function (l, q) {
      var mon = l.slice(0, 3), yr = +l.slice(4), fy = mon === "Mar" ? yr : yr + 1, qi = { Jun: 0, Sep: 1, Dec: 2, Mar: 3 }[mon];
      var fs = fy <= 2026 ? S[fyIdx[fy]] : S[9] * 1.08, k = fy <= 2026 ? fyIdx[fy] : 9;
      var s = r0(fs * SEAS[qi] * (0.98 + rnd() * 0.04));
      Q.sales.push(s);
      if (c.lender) {
        var it = r0(s * c.ie), ex = r0(s * (c.ex + (rnd() - 0.5) * 0.06)), fp = s - it - ex, oi = r0(s * (c.oiL + (rnd() - 0.5) * 0.02)), dp = r0(s * c.depL);
        Q.interest.push(it); Q.expenses.push(ex); Q.fp.push(fp); Q.fm.push(r0(fp / s * 100)); Q.oi.push(oi); Q.dep.push(dp); Q.pbt.push(fp + oi - dp);
        Q.gnpa.push(c.gnpa[q]); Q.nnpa.push(r2(c.gnpa[q] * 0.38));
      } else {
        var m = (c.opm[k] + (rnd() - 0.5) * 2), op = r0(s * m / 100), oi2 = r0(s * c.oi / 100 * (0.8 + rnd() * 0.4)), in2 = r0(Y.interest[k] / 4), dp2 = r0(Y.dep[k] / 4 * (fy > 2026 ? 1.06 : 1));
        Q.op.push(op); Q.expenses.push(s - op); Q.opm.push(r0(op / s * 100)); Q.oi.push(oi2); Q.interest.push(in2); Q.dep.push(dp2); Q.pbt.push(op + oi2 - in2 - dp2);
      }
      var tx = c.tax + r0((rnd() - 0.5) * 4); Q.tax.push(tx);
      var np = r0(Q.pbt[q] * (1 - tx / 100)); Q.np.push(np); Q.eps.push(r2(np / shares));
    });
    function sum4(a, end) { return a.slice(end - 3, end + 1).reduce(function (x, y) { return x + y; }, 0); }
    var L = QL.length - 1;
    var ttm = { sales: sum4(Q.sales, L), np: sum4(Q.np, L), pbt: sum4(Q.pbt, L), interest: sum4(Q.interest, L), dep: sum4(Q.dep, L), oi: sum4(Q.oi, L), expenses: sum4(Q.expenses, L) };
    if (c.lender) { ttm.fp = sum4(Q.fp, L); ttm.fm = r0(ttm.fp / ttm.sales * 100); } else { ttm.op = sum4(Q.op, L); ttm.opm = r0(ttm.op / ttm.sales * 100); }
    ttm.eps = r2(ttm.np / shares); ttm.salesPrev = sum4(Q.sales, L - 4); ttm.npPrev = sum4(Q.np, L - 4);
    // Sep 2026 half-year balance sheet column
    var bsSep = {}; ["eqcap", "reserves", "borrow", "otherliab", "fa", "cwip", "invest"].forEach(function (k) { bsSep[k] = r0(Y[k][9] * (k === "eqcap" ? 1 : 1.04)); });
    if (Y.deposits) bsSep.deposits = r0(Y.deposits[9] * 1.04);
    bsSep.totl = bsSep.eqcap + bsSep.reserves + (bsSep.deposits || 0) + bsSep.borrow + bsSep.otherliab;
    bsSep.otherassets = bsSep.totl - bsSep.fa - bsSep.cwip - bsSep.invest;

    // valuation
    var bvps = (bsSep.eqcap + bsSep.reserves) / shares;
    var price = c.lender === "bank" ? r0(bvps * c.pb) : r0(ttm.eps * c.pe);
    var mcap = r0(price * shares);
    var debt = bsSep.borrow + (bsSep.deposits || 0);
    var cash = r0(bsSep.invest * (c.lender ? 0.05 : c.ins ? 0.01 : 0.35));
    var ev = mcap + debt - cash;
    var ebit = ttm.pbt + ttm.interest;
    var cagr = function (a, yrs) { var e = a[a.length - 1], s = a[a.length - 1 - yrs]; return s > 0 && e > 0 ? r1((Math.pow(e / s, 1 / yrs) - 1) * 100) : null; };
    // price history (≈ 5 years of weekly-ish points; last 260 used for 1Y)
    var px = [], p = price / 1.35, pr = seed(id.charCodeAt(1) * 31 + 7);
    for (i = 0; i < 1300; i++) { p = p * (1 + (pr() - 0.493) * 0.03); px.push(p); }
    var f = price / px[px.length - 1]; px = px.map(function (v) { return r1(v * f); });
    var vol = px.map(function () { return r0(20 + pr() * 80 + (pr() > 0.97 ? 150 : 0)); });
    var ret = function (d) { var a = px[px.length - 1 - d]; return r1((price / a - 1) * 100); };
    var hi = Math.max.apply(null, px.slice(-250)), lo = Math.min.apply(null, px.slice(-250));
    var V = {
      price: price, chg: r2((rnd() - 0.6) * 2), mcap: mcap, shares: shares, hi: r0(hi), lo: r0(lo), bvps: r1(bvps), pe: r1(mcap / ttm.np), pb: r2(price / bvps),
      divYield: r2(Y.eps[9] * Y.pay[9] / 100 / price * 100), fv: c.fv, roce: Y.roce[9], roe: Y.roe[9], ps: r2(mcap / ttm.sales),
      salesGrowth: r1((ttm.sales / ttm.salesPrev - 1) * 100), salesG3: cagr(S, 3), salesG5: cagr(S, 5), profitGrowth: r1((ttm.np / ttm.npPrev - 1) * 100), profitG3: cagr(Y.np, 3), profitG5: cagr(Y.np, 5),
      patQtr: Q.np[L], qtrSalesVar: r1((Q.sales[L] / Q.sales[L - 4] - 1) * 100), qtrProfitVar: r1((Q.np[L] / Q.np[L - 4] - 1) * 100), eps: ttm.eps,
      ebitda: c.lender ? null : ttm.op, evebitda: c.lender ? r1(ev / (ttm.pbt + ttm.interest + ttm.dep)) : r1(ev / ttm.op), opm: c.lender ? r1(ttm.pbt / ttm.sales * 100) : ttm.opm,
      roe3: r1((Y.roe[7] + Y.roe[8] + Y.roe[9]) / 3), roe5: r1((Y.roe[5] + Y.roe[6] + Y.roe[7] + Y.roe[8] + Y.roe[9]) / 5),
      r1y: ret(250), r3m: ret(63), r6m: ret(125), r3y: r1((Math.pow(price / px[px.length - 750], 1 / 3) - 1) * 100), r5y: r1((Math.pow(price / px[0], 1 / 5) - 1) * 100),
      debt: debt, de: r2(debt / (bsSep.eqcap + bsSep.reserves)), intCov: r2(ebit / Math.max(1, ttm.interest)), currentRatio: c.crt || 2.1, peg: cagr(Y.np, 3) > 0 ? r2((mcap / ttm.np) / cagr(Y.np, 3)) : null,
      intrinsic: r0(Math.sqrt(22.5 * Math.max(0.01, ttm.eps) * bvps)), salesQtr: Q.sales[L], roa: r2(Y.np[9] / ((Y.totl[8] + Y.totl[9]) / 2) * 100), prom: c.prom,
      promChg: c.prom ? r2((rnd() - 0.5) * 0.2) : 0, pledged: 0, ey: r2(ebit / ev * 100), cmpfcf: Y.fcf[9] > 0 ? r1(mcap / Y.fcf[9]) : null, ev: ev, cash: cash, ebit: ebit, ipe: c.ipe
    };
    // shareholding (12 quarters)
    var shq = QL, prom = [], fii = [], dii = [], gov = [], pub = [], oth = [], nsh = [];
    QL.forEach(function (_, q) { var pm = c.prom ? r2(c.prom + (q - 6) * 0.01) : 0, fi = r2((c.prom ? 20 : 52) - q * (c.prom ? 0.4 : 1.1) + rnd()), di = r2((c.prom ? 14 : 30) + q * (c.prom ? 0.6 : 1.1) + rnd()), go = r2(0.1 + rnd() * 0.1), ot = id === "nbfc" || id === "cement" ? r2(0.1 + rnd() * 0.2) : 0; var pu = r2(100 - pm - fi - di - go - ot);
      prom.push(pm); fii.push(fi); dii.push(di); gov.push(go); oth.push(ot); pub.push(pu); nsh.push(r0(380000 * (1 + q * 0.03) * (shares / 50 + 1))); });
    var SH = { labels: shq, prom: prom, fii: fii, dii: dii, gov: gov, pub: pub, oth: oth, n: nsh };
    // peers
    var peerRows = [], names = ["Peer Alpha", "Peer Beta", "Peer Gamma", "Peer Delta", "Peer Epsilon"];
    function peerSector(k, scale) {
      var b = { salesvol: 1600000, pvshare: 40, suvmix: 38, capacityveh: 2900000, rnd: 676, gnpa: 1.2, casa: 35, creditcost: 0.4, nnpa: 0.35, advgrowth: 18, depgrowth: 19, aum: 509975, customers: 119, branches: 4098, ape: 270, persist13: 86, claimratio: 99, agents: 282000, solvency: 195, cemvol: 154, capmtpa: 210, util: 77, premium: 30, trade: 65, green: 47, bfsimix: 32, americas: 50, clients50: 120, clients10: 300, attrition: 13, tcv: 10 }[k];
      var v = b * scale; return k === "aum" || k === "agents" || k === "salesvol" || k === "capacityveh" || k === "customers" || k === "branches" || k === "rnd" || k === "clients50" || k === "clients10" ? r0(v) : r2(v);
    }
    var me = { name: c.name, cmp: price, pe: V.pe, mcap: mcap, dy: V.divYield, npq: Q.np[L], qpv: V.qtrProfitVar, sq: Q.sales[L], qsv: V.qtrSalesVar, roce: V.roce, pat: ttm.np, sec: c.peers.map(function (k) { return peerSector(k, 1); }), me: true };
    peerRows.push(me);
    names.forEach(function (nm, j) { var sc = [0.45, 0.8, 0.3, 0.2, 0.12][j], pe2 = r1(V.pe * (0.6 + rnd() * 0.8)), m2 = r0(mcap * sc);
      peerRows.push({ name: nm, cmp: r0(price * (0.2 + rnd() * 1.5)), pe: pe2, mcap: m2, dy: r2(rnd() * 2), npq: r0(m2 / pe2 / 4), qpv: r1((rnd() - 0.3) * 60), sq: r0(Q.sales[L] * sc * (0.8 + rnd() * 0.4)), qsv: r1((rnd() - 0.2) * 30), roce: r0(V.roce * (0.6 + rnd() * 0.8)), pat: r0(m2 / pe2), sec: c.peers.map(function (k) { return peerSector(k, (k === "util" || k === "persist13" || k === "claimratio" ? 0.9 + rnd() * 0.15 : sc * (0.7 + rnd() * 0.6))); }) }); });
    // insights (yearly, 6 years)
    var IY = ["Mar 2021", "Mar 2022", "Mar 2023", "Mar 2024", "Mar 2025", "Mar 2026"];
    var INS = c.ins.map(function (row) { var vals = [], v = row[3]; for (var y = 0; y < 6; y++) { vals.push(v < 20 ? r2(v) : r0(v)); v = v * (1 + row[4] + (rnd() - 0.5) * 0.02); } return { label: row[0], unit: row[1], key: row[2], vals: vals }; });
    // pros & cons (machine rules)
    var pros = [], cons = [];
    if (!c.lender && V.de < 0.1) pros.push("Company is almost debt free.");
    if (V.profitG5 > 15) pros.push("Company has delivered good profit growth of " + V.profitG5 + "% CAGR over last 5 years");
    if (Y.pay[9] > 25) pros.push("Company has been maintaining a healthy dividend payout of " + Y.pay[9] + "%");
    if (V.salesG5 > 15) pros.push("Company's median sales growth is " + V.salesG5 + "% of last 5 years");
    if (V.pb > 4) cons.push("Stock is trading at " + V.pb + " times its book value");
    if (V.intCov < 2) cons.push("Company has low interest coverage ratio.");
    if (ttm.oi > ttm.pbt * 0.3) cons.push("Earnings include an other income of Rs." + ttm.oi.toLocaleString("en-IN") + " Cr.");
    if (V.roe3 < 12) cons.push("Company has a low return on equity of " + V.roe3 + "% over last 3 years.");
    if (V.salesG5 < 8) cons.push("The company has delivered a poor sales growth of " + V.salesG5 + "% over past five years.");
    return { id: id, cfg: c, Y: Y, Q: Q, ttm: ttm, bsSep: bsSep, V: V, px: px, vol: vol, SH: SH, peers: peerRows, INS: INS, IY: IY, pros: pros, cons: cons, cagr: cagr };
  }
  return { types: T, order: ["auto", "bank", "nbfc", "insurance", "cement", "it", "cong"], build: build,
    typeNames: { auto: "Auto (normal company)", bank: "Bank", nbfc: "NBFC", insurance: "Insurance", cement: "Cement (commodity)", it: "IT services", cong: "Conglomerate" } };
})();
