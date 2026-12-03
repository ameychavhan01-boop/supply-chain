/* ================= REAL COMPANY PRACTICE (Learn) =================
   5 topics. Each topic = a short lesson (with a live example) + 5 questions (picked at random from 7 kinds) built from the REAL numbers
   of the 50 biggest companies in the Nifty 500 card (Amey: "top 50 = Nifty 50"). Numbers are read live from
   the locked Data card, so nothing is typed by hand and every quarter's update refreshes the questions. */
var RQ = (function () {
  var D = null, TOP = [], cur = null;
  ST.learn = ST.learn || {}; ST.learn.rq = ST.learn.rq || {};
  var FIN = ["Banks", "Finance", "Insurance", "Capital Markets", "Financial Technology (Fintech)"];
  function isN(v) { return typeof v === "number" && isFinite(v); }
  function f(v, d) { if (!isN(v)) return "–"; return Math.abs(v) >= 1000 ? Math.round(v).toLocaleString("en-IN") : (+v.toFixed(d == null ? 1 : d)).toLocaleString("en-IN"); }
  function rs(v, d) { return isN(v) && v < 0 ? "−₹" + f(-v, d == null ? 0 : d) : "₹" + f(v, d == null ? 0 : d); }
  function pc(v, d) { return f(v, d == null ? 0 : d) + "%"; }
  function g(r, col) { var i = D.ix[col]; return i == null ? null : r[D.off + i]; }
  function co(r) { return { n: r[0], nse: r[2], isin: r[3], ig: r[4], ind: r[5], r: r }; }
  function fin(c) { return FIN.indexOf(c.ig) >= 0; }
  function pick(list, used, n) { var out = []; for (var i = 0; i < list.length && out.length < (n || 1); i++) if (!used[list[i].isin]) { out.push(list[i]); used[list[i].isin] = 1; } return out.length === (n || 1) ? out : null; }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function nonfin() { return TOP.filter(function (c) { return !fin(c); }); }
  function by(list, fn, desc) { return list.filter(function (c) { return isN(fn(c)); }).sort(function (a, b) { return desc ? fn(b) - fn(a) : fn(a) - fn(b); }); }
  /* ---------- the 5 topics ---------- */
  var TOPICS = [
   { id: "price", ic: "eqc", t: "How a share price is made", lesson: function (ex) { return [
      ["The one formula", "Share price = EPS × P/E. EPS (earnings per share) is the profit the company makes for each share — that is the business. P/E is how many rupees people pay for each ₹1 of that profit — that is the market’s trust and mood."],
      ["Two engines", "A price can only go up if profit per share grows, or if P/E goes up (people trust the company more). Big winners usually have both: profit triples and P/E rises → price can go 5–6×."],
      ["Live example", ex ? ex.n + ": price " + rs(g(ex.r, "Current Price")) + ", EPS " + rs(g(ex.r, "EPS"), 1) + ", P/E " + f(g(ex.r, "Price to Earning")) + ". Check: " + rs(g(ex.r, "EPS"), 1) + " × " + f(g(ex.r, "Price to Earning")) + " ≈ " + rs(g(ex.r, "EPS") * g(ex.r, "Price to Earning")) + " (small gaps come from rounding and the latest quarter)." : ""],
      ["Remember", "Profit is something the company controls. P/E is set by the market and can change quickly — up when news is good, down when people are scared."]]; } },
   { id: "value", ic: "compare", t: "Cheap or costly? (Valuation)", lesson: function (ex) { return [
      ["P/E alone is not enough", "A P/E of 50 can be cheap for a company growing 40% a year, and a P/E of 10 can be costly for a company that is shrinking. Always compare P/E with growth."],
      ["PEG = P/E ÷ profit growth %", "Below 1 often means the price looks reasonable for the growth; above 2 means the price already expects a lot. It is a rule of thumb, not a law."],
      ["Earnings yield = 100 ÷ P/E", "It turns P/E into a % you can compare with a fixed deposit. P/E 25 → earnings yield 4%. The company’s profit can grow, an FD’s interest cannot — that is why people accept a lower yield for growing companies."],
      ["Compare with the industry", ex ? ex.n + " has a P/E of " + f(g(ex.r, "Price to Earning")) + " vs its industry P/E of " + f(g(ex.r, "Industry PE")) + ". A much higher P/E than the industry means the market expects it to be better than its peers." : "Compare a company’s P/E with its industry’s P/E."],
      ["Banks are different", "For banks and finance companies, investors use Price ÷ Book value (P/B) together with ROE, because their business is their balance sheet (loans and deposits)."]]; } },
   { id: "quality", ic: "star", t: "Quality & safety", lesson: function (ex) { return [
      ["ROCE — how well money is used", "ROCE = operating profit (before interest & tax) ÷ all the money used in the business (equity + debt). ROCE 25% means every ₹100 invested earns ₹25 a year. Above 20% is excellent, 12–20% good."],
      ["Trend matters", "Compare today’s ROCE with its own 5-year average. Rising ROCE = the business is getting better. Falling ROCE = new money is earning less."],
      ["Debt", "Debt ÷ equity shows how much of the business is borrowed. Debt is not always bad, but high debt hurts when sales fall or interest rates rise."],
      ["Interest cover", "Operating profit ÷ interest cost. 10× means the company earns its yearly interest 10 times over — very safe. Under 2–3× is risky."],
      ["Promoters", ex ? ex.n + " has promoter holding of " + pc(g(ex.r, "Promoter holding"), 1) + ". Some great companies have no promoters at all — they are owned by the public and funds. Pledged promoter shares are the real warning sign." : "Pledged promoter shares are a warning sign."]]; } },
   { id: "cash", ic: "drop", t: "Is the profit real cash?", lesson: function (ex) { return [
      ["Profit is an opinion, cash is a fact", "Profit follows accounting rules. Cash from operations shows the money that really came in. Over a few years the two should be close."],
      ["Cash ÷ profit", "If cash from operations is about the same as or more than net profit, the profit is real. If it stays much lower year after year, money may be stuck with customers or in stock — or worse."],
      ["Debtor days", "Money owed by customers ÷ sales × 365. If it rises fast, the company may be selling on easy credit to show more sales."],
      ["Free cash flow", "Cash from operations minus money spent on new factories (capex). Negative free cash flow is fine for a while if the company is building for growth — check that growth comes later."],
      ["Live example", ex ? ex.n + ": last year cash from operations " + rs(g(ex.r, "Cash from operations last year")) + " Cr vs net profit " + rs(g(ex.r, "Profit after tax last year")) + " Cr → " + pc(100 * g(ex.r, "Cash from operations last year") / g(ex.r, "Profit after tax last year")) + " of profit came in as cash." : ""]]; } },
   { id: "growth", ic: "up", t: "Growth & margins", lesson: function (ex) { return [
      ["CAGR", "Compound annual growth rate: growth per year, compounded. 26% a year for 3 years means sales are 1.26 × 1.26 × 1.26 ≈ 2× bigger."],
      ["Operating leverage", "Many costs (rent, salaries, machines) stay almost fixed. So when sales grow, profit can grow even faster — margins widen. It also works in reverse when sales fall."],
      ["Margins (OPM)", "Operating profit margin = operating profit ÷ sales. Compare it with its own 5-year average: falling margins can mean rising costs or price pressure."],
      ["Live example", ex ? ex.n + ": latest quarter sales " + (g(ex.r, "YOY Quarterly sales growth") >= 0 ? "+" : "") + pc(g(ex.r, "YOY Quarterly sales growth")) + " but profit " + (g(ex.r, "YOY Quarterly profit growth") >= 0 ? "+" : "") + pc(g(ex.r, "YOY Quarterly profit growth")) + " vs the same quarter last year." : ""],
      ["Remember", "Profit cannot grow much faster than sales forever — margins have a ceiling. Long-term winners grow sales AND profit together."]]; } }
  ];
  /* ---------- question generators (each returns null if no suitable company) ---------- */
  function Q(c, facts, q, right, wrong, why, extra) { return { c: c, facts: facts, q: q, opts: shuffle([right].concat(wrong.filter(function (w, i) { return w !== right && wrong.indexOf(w) === i; }))), right: right, why: why, extra: extra }; }
  var GEN = {
   price: [
    function (u) { var c = pick(by(TOP, function (x) { return g(x.r, "EPS") > 0 && g(x.r, "Price to Earning") ? g(x.r, "Market Capitalization") : null; }, true), u); if (!c) return null; c = c[0];
      var P = g(c.r, "Current Price"), E = g(c.r, "Price to Earning"), eps = P / E;
      return Q(c, [["Price", rs(P)], ["P/E", f(E)]], "Using price and P/E, about how much profit does " + c.n + " make per share (EPS)?", rs(eps, 1), [rs(P * E / 100, 1), rs(P / E * 4, 1), rs(E, 1)],
        "EPS = Price ÷ P/E = " + rs(P) + " ÷ " + f(E) + " ≈ " + rs(eps, 1) + ". The P/E tells you how many years of today’s profit you are paying for."); },
    function (u) { var c = pick(by(TOP, function (x) { var pe = g(x.r, "Price to Earning"); return g(x.r, "EPS") > 0 && pe > 0 && pe < 100 ? pe : null; }, true), u); if (!c) return null; c = c[0];
      var e = g(c.r, "EPS"), E = g(c.r, "Price to Earning");
      return Q(c, [["EPS", rs(e, 1)], ["P/E", f(E)]], c.n + " earns " + rs(e, 1) + " per share and trades at a P/E of " + f(E) + ". What should its share price roughly be?", rs(e * E), [rs(e + E), rs(e * E / 2), rs(e * E * 2)],
        "Price = EPS × P/E = " + rs(e, 1) + " × " + f(E) + " ≈ " + rs(e * E) + ". (Its actual price is " + rs(g(c.r, "Current Price")) + " — close, the small gap is rounding/latest results.)"); },
    function (u) { var c = pick(by(nonfin(), function (x) { return g(x.r, "Price to Earning") > 0 ? g(x.r, "Market Capitalization") : null; }, true), u); if (!c) return null; c = c[0];
      var P = g(c.r, "Current Price");
      return Q(c, [["Price", rs(P)], ["P/E", f(g(c.r, "Price to Earning"))]], "If " + c.n + "’s profit per share grows 30% and its P/E stays the same, where would the price be?", rs(P * 1.3), [rs(P), rs(P * 1.09), rs(P * 1.6)],
        "If P/E stays the same, price moves exactly with profit: " + rs(P) + " × 1.30 = " + rs(P * 1.3) + ". This is engine 1 — profit growth."); },
    function (u) { var c = pick(by(TOP, function (x) { var pe = g(x.r, "Price to Earning"); return pe > 30 && pe < 150 ? pe : null; }, true), u); if (!c) return null; c = c[0];
      var P = g(c.r, "Current Price"), E = g(c.r, "Price to Earning");
      return Q(c, [["Price", rs(P)], ["P/E", f(E)]], c.n + " has a high P/E of " + f(E) + ". If people lose some trust and the P/E falls to " + f(E * 0.75) + " while profit stays the same, what happens to the price?", "Falls about 25% to " + rs(P * 0.75), ["Stays " + rs(P) + " because profit did not change", "Falls about 7.5%", "Rises, because a lower P/E is cheaper"],
        "Price = EPS × P/E. Same EPS, P/E down 25% → price down 25%: " + rs(P) + " → " + rs(P * 0.75) + ". This is why high-P/E shares can fall hard even when the business is fine."); },
    function (u) { var c = pick(by(nonfin(), function (x) { return g(x.r, "Price to Earning") > 0 ? -g(x.r, "Market Capitalization") : null; }, true), u); if (!c) return null; c = c[0];
      var P = g(c.r, "Current Price");
      return Q(c, [["Price", rs(P)]], "Suppose " + c.n + "’s profit grows 50%, but the market gets nervous and its P/E falls 20%. What happens to the price?", "Up about 20% to " + rs(P * 1.2), ["Up 50% to " + rs(P * 1.5), "Up 30% to " + rs(P * 1.3), "Down 20% to " + rs(P * 0.8)],
        "New price = old × 1.5 (profit) × 0.8 (P/E) = old × 1.2 → about +20%, " + rs(P * 1.2) + ". Both engines matter — growth can be eaten by a falling P/E."); }],
   value: [
    function (u) { var c = pick(by(TOP, function (x) { return g(x.r, "Price to Earning") > 0 ? g(x.r, "Market Capitalization") : null; }, true), u); if (!c) return null; c = c[0];
      var E = g(c.r, "Price to Earning");
      return Q(c, [["P/E", f(E)]], c.n + " trades at a P/E of " + f(E) + ". What is its earnings yield (to compare with an FD)?", pc(100 / E, 1), [pc(E, 1), pc(E / 10, 1), pc(100 / E * 2, 1)],
        "Earnings yield = 100 ÷ P/E = 100 ÷ " + f(E) + " ≈ " + pc(100 / E, 1) + ". If an FD pays ~7% and this is lower, investors are paying extra because they expect the profit to grow."); },
    function (u) { var c = pick(by(nonfin(), function (x) { var e = g(x.r, "Price to Earning"), i = g(x.r, "Industry PE"); return e > 0 && e < 150 && i > 0 ? e / i : null; }, true), u); if (!c) return null; c = c[0];
      var E = g(c.r, "Price to Earning"), I = g(c.r, "Industry PE");
      return Q(c, [["P/E", f(E)], ["Industry P/E", f(I)]], c.n + "’s P/E is " + f(E) + " while its industry’s P/E is " + f(I) + ". What does this most likely mean?", "The market expects it to grow faster or be better than peers — there is little room for mistakes", ["It is a cheap share", "Its profit is falling", "P/E and industry P/E have no link"],
        "A P/E " + f(E / I, 1) + "× the industry means investors pay a premium for expected quality/growth. If results disappoint, the P/E can fall towards the industry level (" + f(I) + ") — that alone would cut the price a lot."); },
    function (u) { var L = by(nonfin(), function (x) { var e = g(x.r, "Price to Earning"), gr = g(x.r, "Profit growth 3Years"); return e > 0 && gr > 3 ? e / gr : null; }); if (L.length < 4) return null;
      var a = pick(L, u), b = pick(L.slice().reverse(), u); if (!a || !b) return null; a = a[0]; b = b[0];
      var pa = g(a.r, "Price to Earning") / g(a.r, "Profit growth 3Years"), pb = g(b.r, "Price to Earning") / g(b.r, "Profit growth 3Years");
      return Q(a, [[a.n + " P/E", f(g(a.r, "Price to Earning"))], [a.n + " profit growth 3Y", pc(g(a.r, "Profit growth 3Years"))], [b.n + " P/E", f(g(b.r, "Price to Earning"))], [b.n + " profit growth 3Y", pc(g(b.r, "Profit growth 3Years"))]],
        "Looking at P/E compared with profit growth (PEG), which company looks cheaper for its growth?", a.n + " (PEG ≈ " + f(pa, 2) + ")", [b.n + " (PEG ≈ " + f(pb, 2) + ")", "Both are the same", "You can’t compare them"],
        "PEG = P/E ÷ profit growth. " + a.n + ": " + f(g(a.r, "Price to Earning")) + " ÷ " + f(g(a.r, "Profit growth 3Years")) + " ≈ " + f(pa, 2) + ". " + b.n + ": " + f(g(b.r, "Price to Earning")) + " ÷ " + f(g(b.r, "Profit growth 3Years")) + " ≈ " + f(pb, 2) + ". Lower PEG = paying less for each unit of growth (if that growth continues).", [a, b]); },
    function (u) { var L = by(nonfin(), function (x) { var gr = g(x.r, "Profit growth 3Years"), e = g(x.r, "Price to Earning"); return gr > 8 && gr < 30 && e > 0 ? e : null; }); if (L.length < 4) return null;
      var lo = pick(L, u), hi = pick(L.slice().reverse(), u); if (!lo || !hi) return null; lo = lo[0]; hi = hi[0];
      return Q(lo, [[lo.n + " P/E", f(g(lo.r, "Price to Earning"))], [lo.n + " profit growth 3Y", pc(g(lo.r, "Profit growth 3Years"))], [hi.n + " P/E", f(g(hi.r, "Price to Earning"))], [hi.n + " profit growth 3Y", pc(g(hi.r, "Profit growth 3Years"))]],
        "Both companies grew profit at a similar-ish pace. If both keep growing like this, which has more ‘margin of safety’?", lo.n + " — its lower P/E leaves room for mistakes and for the P/E to rise", [hi.n + " — a higher P/E always means a better company", "Neither — P/E never changes", "Both are equally safe"],
        "With similar growth, a lower P/E (" + f(g(lo.r, "Price to Earning")) + " vs " + f(g(hi.r, "Price to Earning")) + ") means less is already ‘priced in’. If things go wrong the fall is usually smaller; if things go right the P/E can rise too. Still check quality — sometimes a low P/E has a reason.", [lo, hi]); },
    function (u) { var c = pick(by(TOP.filter(fin), function (x) { return g(x.r, "Price to book value") > 0 && g(x.r, "Return on equity") ? g(x.r, "Market Capitalization") : null; }, true), u); if (!c) return null; c = c[0];
      return Q(c, [["Price / Book", f(g(c.r, "Price to book value"), 2)], ["ROE", pc(g(c.r, "Return on equity"), 1)]], c.n + " is a " + (c.ind || c.ig) + ". Why do investors look at Price ÷ Book value with ROE for it, more than P/E alone?", "Its business is its balance sheet (loans/deposits/investments), so book value and the return on it (ROE) matter most", ["Banks have no profit", "P/E is illegal for banks", "Book value is the share price"],
        "For lenders, the money they lend IS the business. P/B " + f(g(c.r, "Price to book value"), 2) + " with ROE " + pc(g(c.r, "Return on equity"), 1) + ": a higher ROE usually justifies a higher P/B. Bad loans can wipe out book value — that’s why asset quality (NPA) is checked next."); }],
   quality: [
    function (u) { var L = by(nonfin(), function (x) { return g(x.r, "Return on capital employed"); }, true); var a = pick(L, u), b = pick(L.slice().reverse(), u); if (!a || !b) return null; a = a[0]; b = b[0];
      return Q(a, [[a.n + " ROCE", pc(g(a.r, "Return on capital employed"), 1)], [b.n + " ROCE", pc(g(b.r, "Return on capital employed"), 1)]], "Which company earns more on every ₹100 used in its business?", a.n, [b.n, "Both earn the same", "ROCE doesn’t show this"],
        a.n + " earns about ₹" + f(g(a.r, "Return on capital employed"), 0) + " a year on every ₹100 of capital, " + b.n + " about ₹" + f(g(b.r, "Return on capital employed"), 0) + ". High ROCE businesses can grow without needing much new money.", [a, b]); },
    function (u) { var c = pick(by(nonfin(), function (x) { var n = g(x.r, "Return on capital employed"), a5 = g(x.r, "Average return on capital employed 5Years"); return isN(n) && isN(a5) ? Math.abs(n - a5) : null; }, true), u); if (!c) return null; c = c[0];
      var n = g(c.r, "Return on capital employed"), a5 = g(c.r, "Average return on capital employed 5Years"), up = n > a5;
      return Q(c, [["ROCE now", pc(n, 1)], ["5-yr average", pc(a5, 1)]], "What does " + c.n + "’s ROCE trend tell you?", up ? "The business is getting better at using its money" : "New money is earning less than before — the business is getting weaker at using capital", [up ? "The business is getting worse" : "The business is improving fast", "Nothing — only the share price matters", "The company has no debt"],
        "ROCE now " + pc(n, 1) + " vs its 5-year average " + pc(a5, 1) + " → " + (up ? "improving." : "falling.") + " Always ask WHY — new plants not yet full, price cuts, or a better product mix?"); },
    function (u) { var L = by(nonfin(), function (x) { return g(x.r, "Debt to equity"); }, true); var hi = pick(L, u), lo = pick(L.slice().reverse(), u); if (!hi || !lo) return null; hi = hi[0]; lo = lo[0];
      return Q(hi, [[hi.n + " debt/equity", f(g(hi.r, "Debt to equity"), 2)], [lo.n + " debt/equity", f(g(lo.r, "Debt to equity"), 2)]], "If interest rates rise sharply, which company’s profit is more at risk?", hi.n, [lo.n, "Both equally", "Neither — debt doesn’t matter"],
        hi.n + " has " + f(g(hi.r, "Debt to equity"), 2) + "× debt to equity vs " + f(g(lo.r, "Debt to equity"), 2) + "× for " + lo.n + ". More debt = more interest to pay when rates rise. Some sectors (power, telecom) normally carry more debt — compare within the sector too.", [hi, lo]); },
    function (u) { var c = pick(by(nonfin(), function (x) { var i = g(x.r, "Interest Coverage Ratio"); return i > 0 && i < 200 ? g(x.r, "Market Capitalization") : null; }, true), u); if (!c) return null; c = c[0];
      var i = g(c.r, "Interest Coverage Ratio");
      return Q(c, [["Interest cover", f(i, 1) + "×"]], c.n + " has an interest coverage of " + f(i, 1) + "×. What does it mean?", "Its operating profit pays its yearly interest about " + f(i, 1) + " times over", ["It pays " + f(i, 1) + "% interest on loans", "Its debt is " + f(i, 1) + " times its profit", "It will repay all debt in " + f(i, 1) + " years"],
        "Interest cover = operating profit (before interest & tax) ÷ interest. " + f(i, 1) + "× → " + (i >= 8 ? "very comfortable." : i >= 3 ? "okay." : "tight — a bad year could hurt.") + " Under about 2× is a warning sign."); },
    function (u) { var c = pick(TOP.filter(function (x) { return g(x.r, "Promoter holding") === 0; }), u); if (!c) return null; c = c[0];
      return Q(c, [["Promoter holding", "0%"]], c.n + " has 0% promoter holding. Is that automatically a red flag?", "No — some companies have no promoter; they are owned by the public and big funds. The real warning is promoters selling or pledging", ["Yes, always avoid such companies", "Yes, it means the company is bankrupt", "It means the government owns it"],
        "Widely-held companies (like many large banks and a few old companies) have professional management and no promoter group. What matters: a promoter steadily SELLING, or PLEDGING shares for loans."); }],
   cash: [
    function (u) { var c = pick(by(nonfin(), function (x) { var cf = g(x.r, "Cash from operations last year"), p = g(x.r, "Profit after tax last year"); return p > 0 && cf > 0 ? cf / p : null; }, true), u); if (!c) return null; c = c[0];
      var cf = g(c.r, "Cash from operations last year"), p = g(c.r, "Profit after tax last year");
      return Q(c, [["Cash from operations", rs(cf) + " Cr"], ["Net profit", rs(p) + " Cr"]], c.n + "’s cash from operations was more than its net profit last year. What does that suggest?", "The profit is backed by real cash (plus non-cash costs like depreciation)", ["The company is hiding profit", "It borrowed money", "Cash and profit are always the same"],
        "Cash ÷ profit = " + rs(cf) + " ÷ " + rs(p) + " ≈ " + f(cf / p, 2) + "×. Above 1× is healthy: depreciation is a cost in profit but not a cash outflow, so good businesses often have cash > profit."); },
    function (u) { var c = pick(by(nonfin(), function (x) { var cf = g(x.r, "Cash from operations last year"), p = g(x.r, "Profit after tax last year"); return p > 0 && cf > 0 && cf < p ? cf / p : null; }), u); if (!c) return null; c = c[0];
      var cf = g(c.r, "Cash from operations last year"), p = g(c.r, "Profit after tax last year");
      return Q(c, [["Cash from operations", rs(cf) + " Cr"], ["Net profit", rs(p) + " Cr"]], c.n + " brought in less cash than its profit last year. What should you check next?", "Whether money is getting stuck in customer dues (debtors) or inventory — and whether it is a one-year blip", ["Nothing — profit is what matters", "That the share price went up", "Its dividend history"],
        "Cash was only " + pc(100 * cf / p) + " of profit. One weak year can happen (big orders, stock build-up, or a lending/finance arm inside the group — loans given out count as cash going out); many years in a row is a red flag. Look at debtor days, inventory and the cash-flow notes."); },
    function (u) { var c = pick(by(nonfin(), function (x) { var a = g(x.r, "Debtor days"), b = g(x.r, "Debtor days 3years back"); return a > 0 && b > 0 && a > b ? a - b : null; }, true), u); if (!c) return null; c = c[0];
      var a = g(c.r, "Debtor days"), b = g(c.r, "Debtor days 3years back");
      return Q(c, [["Debtor days now", f(a, 0)], ["3 years ago", f(b, 0)]], "Customers of " + c.n + " now take " + f(a, 0) + " days to pay vs " + f(b, 0) + " days three years ago. What could it mean?", "Customers are paying slower — the company may be giving easier credit, which ties up cash", ["Sales are falling", "The company has less debt", "Customers are paying faster"],
        "Debtor days = money owed by customers ÷ sales × 365. A rise from " + f(b, 0) + " to " + f(a, 0) + " days means more cash is stuck outside. Check the reason in the annual report — new big customers, government clients, or aggressive selling?"); },
    function (u) { var c = pick(by(nonfin(), function (x) { return g(x.r, "Free cash flow 3years"); }), u); if (!c) return null; c = c[0];
      var fcf = g(c.r, "Free cash flow 3years");
      return Q(c, [["Free cash flow (3 yrs)", rs(fcf) + " Cr"]], c.n + "’s free cash flow over 3 years is " + rs(fcf) + " Cr. " + (fcf < 0 ? "Negative" : "Positive") + " free cash flow most likely means:", fcf < 0 ? "It is spending more on new plants/assets than its business brings in — fine if growth follows, so check" : "After paying for new assets, the business still made spare cash it can use for dividends, buybacks or cutting debt", [fcf < 0 ? "It is about to go bankrupt" : "It has stopped investing completely", "Its profit is fake", "Nothing useful"],
        "Free cash flow = cash from operations − capex (money spent on fixed assets). " + (fcf < 0 ? "Heavy investment shows up as negative FCF. The question is whether those new assets later earn a good ROCE." : "Positive FCF gives the company choices without borrowing.")); },
    function (u) { var c = pick(by(nonfin(), function (x) { var v = g(x.r, "CFO to EBITDA last year"); return isN(v) && v > 0 ? g(x.r, "Market Capitalization") : null; }, true), u); if (!c) return null; c = c[0];
      var v = g(c.r, "CFO to EBITDA last year"), vp = v > 3 ? v : v * 100;
      return Q(c, [["Cash from ops ÷ EBITDA", pc(vp)]], c.n + "’s cash from operations was about " + pc(vp) + " of its EBITDA (operating profit before depreciation) last year. Is that healthy?", vp >= 70 ? "Yes — most of its operating profit turned into cash" : "Not great — a big part of operating profit did not turn into cash this year", [vp >= 70 ? "No — it should be exactly 0%" : "Yes — lower is always better", "It shows the share price", "It shows only the tax paid"],
        "A rough rule: cash from operations at 70–100% of EBITDA is healthy (some goes to tax and working capital). Much lower year after year needs an explanation."); }],
   growth: [
    function (u) { var c = pick(by(nonfin(), function (x) { var s = g(x.r, "YOY Quarterly sales growth"), p = g(x.r, "YOY Quarterly profit growth"); return s > 3 && p > s + 10 && p < 300 ? p - s : null; }, true), u); if (!c) return null; c = c[0];
      var s = g(c.r, "YOY Quarterly sales growth"), p = g(c.r, "YOY Quarterly profit growth");
      return Q(c, [["Sales growth (qtr)", "+" + pc(s)], ["Profit growth (qtr)", "+" + pc(p)]], "Sales of " + c.n + " grew " + pc(s) + " but profit grew " + pc(p) + " vs the same quarter last year. What is the most likely reason?", "Margins widened — costs grew slower than sales (operating leverage), or one-off gains; check which", ["The company sold more shares", "Profit and sales always grow together", "The share price went up"],
        "When fixed costs stay flat, extra sales drop straight into profit — operating leverage. But also check ‘other income’ and one-off items in the results before trusting it."); },
    function (u) { var c = pick(by(nonfin(), function (x) { var s = g(x.r, "Sales growth 3Years"); return s > 8 && s < 60 ? s : null; }, true), u); if (!c) return null; c = c[0];
      var s = g(c.r, "Sales growth 3Years"), m = Math.pow(1 + s / 100, 3);
      return Q(c, [["Sales growth, 3-yr CAGR", pc(s, 1)]], c.n + " grew sales " + pc(s, 1) + " a year (compounded) for 3 years. Roughly how many times bigger are its sales now than 3 years ago?", f(m, 2) + "×", [f(1 + 3 * s / 100 * 0.6, 2) + "×", f(1 + s / 100, 2) + "×", f(3 * (1 + s / 100), 2) + "×"],
        "(1 + " + f(s / 100, 3) + ")³ = " + f(1 + s / 100, 3) + " × " + f(1 + s / 100, 3) + " × " + f(1 + s / 100, 3) + " ≈ " + f(m, 2) + "×. Compounding makes growth add up faster than simple addition."); },
    function (u) { var c = pick(by(nonfin(), function (x) { var o = g(x.r, "OPM"), o5 = g(x.r, "OPM 5Year"); return isN(o) && isN(o5) && o5 > 0 ? o5 - o : null; }, true), u); if (!c) return null; c = c[0];
      var o = g(c.r, "OPM"), o5 = g(c.r, "OPM 5Year");
      return Q(c, [["Operating margin now", pc(o, 1)], ["5-yr average", pc(o5, 1)]], c.n + "’s operating margin is " + pc(o, 1) + " vs its 5-year average of " + pc(o5, 1) + ". What should you find out?", "Why margins are lower — higher raw-material costs, price cuts, competition — and whether it is temporary", ["Nothing — margins never matter", "That sales must be falling", "That it has more cash"],
        "Each margin point is profit. A drop from " + pc(o5, 1) + " to " + pc(o, 1) + " can come from costs (fixable) or competition (harder). The concall usually explains it."); },
    function (u) { var c = pick(by(nonfin(), function (x) { var s = g(x.r, "Sales growth 3Years"), p = g(x.r, "Profit growth 3Years"); return s > 0 && p > s + 10 && p < 200 ? p - s : null; }, true), u); if (!c) return null; c = c[0];
      var s = g(c.r, "Sales growth 3Years"), p = g(c.r, "Profit growth 3Years");
      return Q(c, [["Sales growth 3Y", pc(s)], ["Profit growth 3Y", pc(p)]], c.n + "’s profit grew " + pc(p) + " a year over 3 years but sales only " + pc(s) + ". Can this gap continue for the next 10 years?", "Not forever — margins have a ceiling; long-term profit growth comes back towards sales growth", ["Yes, profit can always grow faster than sales", "Profit growth will become 0", "Sales growth will stop"],
        "Faster profit growth means margins rose. That is great — but a business cannot reach 100% margin. For long-term value, look for sales growth that can last."); },
    function (u) { var c = pick(by(nonfin(), function (x) { var s = g(x.r, "YOY Quarterly sales growth"), p = g(x.r, "YOY Quarterly profit growth"); return s > 0 && p < -5 ? s - p : null; }, true), u); if (!c) return null; c = c[0];
      var s = g(c.r, "YOY Quarterly sales growth"), p = g(c.r, "YOY Quarterly profit growth");
      return Q(c, [["Sales growth (qtr)", "+" + pc(s)], ["Profit growth (qtr)", pc(p)]], c.n + "’s sales grew " + pc(s) + " but profit fell " + pc(-p) + " vs the same quarter last year. Which is the best first step?", "Read the quarterly results and concall: check costs, one-off items, interest and tax to see why", ["Ignore it — sales grew, so all is fine", "Assume the company is a fraud", "Only look at the share price chart"],
        "Sales up but profit down means costs, interest, tax or one-offs grew faster. One bad quarter is common; the reason matters more than the number."); }]
  };
  /* ---------- more questions (4 Dec 2026): each quiz now picks 5 at random from all generators of its topic ---------- */
  function top3(list, fn, n, low) { /* n random companies whose fn values all differ; returns [companies, index of the highest (or lowest)] */
    var L = shuffle(list.filter(function (c) { return isN(fn(c)); })), out = [], seen = {};
    for (var i = 0; i < L.length && out.length < n; i++) { var k = f(fn(L[i]), 1); if (!seen[k]) { seen[k] = 1; out.push(L[i]); } }
    if (out.length < n) return null; var b = 0; out.forEach(function (c, j) { if (low ? fn(c) < fn(out[b]) : fn(c) > fn(out[b])) b = j; }); return [out, b]; }
  function cfr(c) { var a = g(c.r, "Cash from operations last year"), p = g(c.r, "Profit after tax last year"); return isN(a) && p > 0 ? 100 * a / p : null; }
  var MORE = {
   price: [
    function (u) { var c = pick(shuffle(TOP.filter(function (x) { return g(x.r, "Market Capitalization") > 0 && g(x.r, "Current Price") > 0; })), u); if (!c) return null; c = c[0];
      var M = g(c.r, "Market Capitalization"), P = g(c.r, "Current Price"), s = M / P, d = s < 10 ? 2 : 1;
      return Q(c, [["Market cap", rs(M) + " Cr"], ["Price", rs(P)]], "Market cap = price × number of shares. About how many shares does " + c.n + " have?", f(s, d) + " crore shares", [f(s * 10, d) + " crore shares", f(s / 10, d) + " crore shares", f(s * 100, d) + " crore shares"],
        "Shares = market cap ÷ price = " + rs(M) + " Cr ÷ " + rs(P) + " ≈ " + f(s, d) + " crore shares. The number of shares changes only with new shares, buybacks, splits or bonus shares — so day to day, market cap moves exactly with the price."); },
    function (u) { var c = pick(shuffle(TOP.filter(function (x) { return g(x.r, "Market Capitalization") > 0 && g(x.r, "Price to Earning") > 0; })), u); if (!c) return null; c = c[0];
      var M = g(c.r, "Market Capitalization"), E = g(c.r, "Price to Earning"), p = M / E;
      return Q(c, [["Market cap", rs(M) + " Cr"], ["P/E", f(E)]], "Using market cap and P/E, about how much yearly profit does " + c.n + " make?", rs(p) + " Cr", [rs(p * 10) + " Cr", rs(p / 10) + " Cr", rs(M * E / 100) + " Cr"],
        "P/E works for the whole company too: market cap ÷ yearly profit. So profit ≈ " + rs(M) + " Cr ÷ " + f(E) + " ≈ " + rs(p) + " Cr. Same idea as price ÷ EPS, just for all the shares together."); }],
   value: [
    function (u) { var c = pick(shuffle(TOP.filter(function (x) { return g(x.r, "Price to book value") > 0 && g(x.r, "Current Price") > 0; })), u); if (!c) return null; c = c[0];
      var P = g(c.r, "Current Price"), B = g(c.r, "Price to book value"), bv = P / B, d = bv < 100 ? 1 : 0;
      return Q(c, [["Price", rs(P)], ["Price ÷ Book (P/B)", f(B, 2)]], "Using price and P/B, about how much book value (shareholders’ money) does " + c.n + " have per share?", rs(bv, d), [rs(P * B, d), rs(bv * 10, d), rs(bv / 10, d)],
        "Book value per share = price ÷ P/B = " + rs(P) + " ÷ " + f(B, 2) + " ≈ " + rs(bv, d) + ". A P/B of " + f(B, 2) + " means buyers pay ₹" + f(B, 2) + " for each ₹1 of the company’s net worth — more than ₹1 only makes sense if it earns a good return (ROE) on that money."); },
    function (u) { var fn = function (x) { var e = g(x.r, "Price to Earning"); return e > 0 && e < 300 ? e : null; }, T = top3(nonfin().filter(function (x) { return !u[x.isin]; }), fn, 4); if (!T) return null;
      var L = T[0], a = L[T[1]]; L.forEach(function (x) { u[x.isin] = 1; });
      return Q(a, L.map(function (x) { return [x.n + " P/E", f(fn(x))]; }), "For which of these companies does the market pay the most for each ₹1 of yearly profit?", a.n, L.filter(function (x) { return x !== a; }).map(function (x) { return x.n; }),
        "The highest P/E = people pay the most rupees for each ₹1 of profit: " + a.n + " at " + f(fn(a)) + "×. A high P/E usually means the market expects faster or safer growth — it is not automatically ‘costly’, and a low one is not automatically ‘cheap’.", L); }],
   quality: [
    function (u) { var fn = function (x) { var v = g(x.r, "Interest Coverage Ratio"); return v > 0 ? v : null; }, T = top3(nonfin().filter(function (x) { return !u[x.isin]; }), fn, 3, true); if (!T) return null;
      var L = T[0], a = L[T[1]]; L.forEach(function (x) { u[x.isin] = 1; });
      return Q(a, L.map(function (x) { return [x.n + " interest cover", f(fn(x)) + "×"]; }), "If profit fell sharply, which company would find it hardest to pay its interest?", a.n, L.filter(function (x) { return x !== a; }).map(function (x) { return x.n; }),
        "Interest cover = operating profit ÷ interest cost. " + a.n + " has the lowest (" + f(fn(a)) + "×), so it has the least room if profit falls. Very high numbers usually mean almost no debt.", L); },
    function (u) { var c = pick(shuffle(nonfin().filter(function (x) { return g(x.r, "Return on equity") > 0; })), u); if (!c) return null; c = c[0]; var R = g(c.r, "Return on equity");
      return Q(c, [["ROE", pc(R, 1)]], c.n + " has a return on equity (ROE) of " + pc(R, 1) + ". What does that mean?", "It earned about ₹" + f(R, 0) + " a year for every ₹100 of shareholders’ money", ["Its share price went up " + pc(R, 1) + " this year", "It earned about ₹" + f(R, 0) + " for every ₹100 of sales", "It pays a dividend of " + pc(R, 1)],
        "ROE = net profit ÷ shareholders’ equity (net worth). Profit as a % of sales is the net margin, and the share price change is the stock’s return — different things. A high ROE with little debt is a sign of a strong business."); }],
   cash: [
    function (u) { var c = pick(shuffle(nonfin().filter(function (x) { return g(x.r, "Cash from operations last year") > 0 && g(x.r, "Profit after tax last year") > 0; })), u); if (!c) return null; c = c[0];
      var A = g(c.r, "Cash from operations last year"), B = g(c.r, "Profit after tax last year"), r = 100 * A / B;
      return Q(c, [["Net profit last year", rs(B) + " Cr"], ["Cash from operations last year", rs(A) + " Cr"]], "What share of " + c.n + "’s profit came in as cash from operations last year?", pc(r), [pc(100 * B / A), pc(r * 2), pc(r / 2)],
        "Cash ÷ profit = " + rs(A) + " Cr ÷ " + rs(B) + " Cr ≈ " + pc(r) + ". " + (r >= 90 ? "Around or above 100% → the profit is backed by cash (depreciation, a non-cash cost, is added back)." : "Well below 100% → find out where the money is stuck: customers, stock, or other items.") + " One year can be noisy — look at 3–5 years together."); },
    function (u) { var T = top3(nonfin().filter(function (x) { return !u[x.isin]; }), cfr, 3); if (!T) return null; var L = T[0], a = L[T[1]]; L.forEach(function (x) { u[x.isin] = 1; });
      var facts = []; L.forEach(function (x) { facts.push([x.n + " profit", rs(g(x.r, "Profit after tax last year")) + " Cr"]); facts.push([x.n + " cash from ops", rs(g(x.r, "Cash from operations last year")) + " Cr"]); });
      return Q(a, facts, "Which company turned the biggest share of its profit into cash last year?", a.n, L.filter(function (x) { return x !== a; }).map(function (x) { return x.n; }),
        "Cash ÷ profit: " + L.map(function (x) { return x.n + " ≈ " + pc(cfr(x)); }).join(", ") + ". Compare the ratio, not the size — a big company always has bigger numbers.", L); }],
   growth: [
    function (u) { var c = pick(shuffle(nonfin().filter(function (x) { var s = g(x.r, "Sales growth 3Years"), p = g(x.r, "Profit growth 3Years"); return s > 0 && isN(p) && p - s >= 8; })), u); if (!c) return null; c = c[0];
      var s = g(c.r, "Sales growth 3Years"), p = g(c.r, "Profit growth 3Years");
      return Q(c, [["Sales growth 3Y (a year)", pc(s)], ["Profit growth 3Y (a year)", pc(p)]], c.n + "’s profit grew about " + pc(p) + " a year for 3 years, but sales grew only " + pc(s) + " a year. What does that tell you?", "Its profit margin got wider — costs (or interest/tax) grew slower than sales", ["Its sales must have fallen", "Its profit margin got thinner", "Nothing — profit and sales always grow at the same speed"],
        "When profit grows faster than sales, each ₹100 of sales leaves more profit — operating leverage, better prices, or lower interest/tax. It can also mean profit was unusually low 3 years ago. Margins have a ceiling, so this gap cannot last forever."); },
    function (u) { var c = pick(shuffle(nonfin().filter(function (x) { var s = g(x.r, "Sales growth 3Years"), p = g(x.r, "Profit growth 3Years"); return s > 0 && isN(p) && s - p >= 8; })), u); if (!c) return null; c = c[0];
      var s = g(c.r, "Sales growth 3Years"), p = g(c.r, "Profit growth 3Years");
      return Q(c, [["Sales growth 3Y (a year)", pc(s)], ["Profit growth 3Y (a year)", pc(p)]], c.n + "’s sales grew about " + pc(s) + " a year for 3 years, but profit " + (p >= 0 ? "grew only " + pc(p) : "fell " + pc(-p)) + " a year. What does that tell you?", "Its profit margin got thinner — costs (or interest/tax) grew faster than sales", ["Its profit margin got wider", "Its sales must have fallen", "It means the company has no debt"],
        "Each ₹100 of sales now leaves less profit. Find out why: higher raw-material costs, price cuts, new plants not yet full, more interest or tax — or profit was unusually high 3 years ago."); }]
  };
  Object.keys(MORE).forEach(function (k) { GEN[k] = GEN[k].concat(MORE[k]); });
  /* ---------- screens ---------- */
  function load() {
    if (D) return Promise.resolve(D);
    var m = (window.SC_DATASETS || []).filter(function (x) { return x.id === "2026-09" || (x.kind === "table" && /nifty 500/i.test(x.title)); })[0];
    if (!m) return Promise.reject(new Error("Nifty 500 data not found"));
    return DT.data(m.id).then(function (d) { D = d;
      TOP = d.rows.slice().sort(function (a, b) { return (b[d.off + d.ix["Market Capitalization"]] || 0) - (a[d.off + d.ix["Market Capitalization"]] || 0); }).slice(0, 50).map(co); return D; });
  }
  function body() { return $("#learnBody"); }
  function render() {
    if (!LOCK.unlocked()) { LOCK.askPass(render); return; }
    body().innerHTML = '<div class="dtLoad"><div class="spin"></div></div>';
    load().then(home).catch(function (e) { body().innerHTML = '<div class="scroll lnScroll"><button class="btn" id="rqBk">' + icon("back") + 'Learn</button><div class="card" style="margin-top:16px">' + esc(e.message) + "</div></div>"; $("#rqBk").onclick = LN.home; });
  }
  function home() {
    cur = null;
    body().innerHTML = '<div class="scroll lnScroll"><button class="btn" id="rqBk">' + icon("back") + 'Learn</button><h1 style="margin-top:14px">Real company practice</h1><div class="rqTopics">' +
      TOPICS.map(function (t, i) { var s = ST.learn.rq[t.id] || {}; return '<button class="rqTopic" data-t="' + i + '"><span class="rqN">' + (i + 1) + '</span><span class="lnTI">' + icon(t.ic) + "</span><b>" + esc(t.t) + "</b>" + (s.best != null ? '<span class="rqBest">' + s.best + "/5</span>" : "") + "</button>"; }).join("") + "</div></div>";
    $("#rqBk").onclick = function () { tapSound(); LN.home(); };
    $$("[data-t]", body()).forEach(function (b) { b.onclick = function () { tapSound(); lesson(+b.dataset.t); }; });
  }
  function lesson(i) {
    var t = TOPICS[i], ex = exampleFor(t.id);
    body().innerHTML = '<div class="scroll lnScroll rqWrap"><button class="btn" id="rqBk">' + icon("back") + 'Topics</button><div class="rqLesHero"><span>Topic ' + (i + 1) + ' of 5 · Lesson</span><h1>' + esc(t.t) + '</h1></div><div class="rqLes">' +
      t.lesson(ex).filter(function (x) { return x[1]; }).map(function (x, k) { return '<div class="rqL"><span>' + (k + 1) + "</span><div><b>" + esc(x[0]) + "</b><p>" + esc(x[1]) + "</p></div></div>"; }).join("") +
      '</div><button class="btn acc rqGo" id="rqGo">Start 5 questions ' + icon("back") + "</button></div>";
    $("#rqBk").onclick = function () { tapSound(); home(); };
    $("#rqGo").onclick = function () { tapSound(); quiz(i); };
  }
  function exampleFor(id) {
    var L = id === "value" ? by(nonfin(), function (x) { return g(x.r, "Industry PE") > 0 && g(x.r, "Price to Earning") > 0 ? g(x.r, "Market Capitalization") : null; }, true)
      : id === "quality" ? TOP.filter(function (x) { return isN(g(x.r, "Promoter holding")); })
      : id === "cash" ? by(nonfin(), function (x) { return g(x.r, "Profit after tax last year") > 0 && isN(g(x.r, "Cash from operations last year")) ? g(x.r, "Market Capitalization") : null; }, true)
      : id === "growth" ? by(nonfin(), function (x) { return isN(g(x.r, "YOY Quarterly sales growth")) && isN(g(x.r, "YOY Quarterly profit growth")) ? g(x.r, "Market Capitalization") : null; }, true)
      : by(TOP, function (x) { return g(x.r, "EPS") > 0 && g(x.r, "Price to Earning") > 0 ? g(x.r, "Market Capitalization") : null; }, true);
    return L[0] || null;
  }
  function quiz(ti) {
    var t = TOPICS[ti], used = {}; var exm = exampleFor(t.id); if (exm) used[exm.isin] = 1;
    var qs = [], gens = shuffle(GEN[t.id]); for (var gi = 0; gi < gens.length && qs.length < 5; gi++) { try { var qq = gens[gi](used); if (qq) qs.push(qq); } catch (e) {} }
    var k = 0, score = 0, wrong = [];
    function show() {
      if (k >= qs.length) return done();
      var q = qs[k], cs = q.extra || [q.c];
      body().innerHTML = '<div class="scroll lnScroll rqWrap"><div class="rqTop"><button class="btn" id="rqBk">' + icon("back") + 'Topics</button><span class="rqProg"><i style="width:' + (100 * k / qs.length) + '%"></i></span><span class="muted small">' + (k + 1) + " / " + qs.length + "</span></div>" +
        '<div class="rqCard"><div class="rqCo">' + cs.map(function (c) { return '<span class="rqCoN"' + wlA(c.n, c.nse, c.isin) + "><b>" + esc(c.n) + "</b><small>" + esc(c.ind || c.ig || "") + "</small></span>"; }).join("") + "</div>" +
        '<div class="rqFacts">' + q.facts.map(function (x) { return "<span><i>" + esc(x[0]) + "</i><b>" + esc(x[1]) + "</b></span>"; }).join("") + '</div><h2 class="rqQ">' + esc(q.q) + '</h2><div class="rqOpts">' +
        q.opts.map(function (o, j) { return '<button data-o="' + j + '"><span>' + "ABCD"[j] + "</span>" + esc(o) + "</button>"; }).join("") + '</div><div class="rqWhy hide" id="rqWhy"></div></div>' +
        '<p class="small muted">Real numbers from your Nifty 500 data (' + esc(D.meta.quarter) + ").</p></div>";
      $("#rqBk").onclick = function () { tapSound(); home(); };
      $$("[data-o]", body()).forEach(function (b) { b.onclick = function () {
        if ($(".rqOpts").classList.contains("done")) return; $(".rqOpts").classList.add("done");
        var ok = q.opts[+b.dataset.o] === q.right; if (ok) score++; else wrong.push(q);
        $$("[data-o]", body()).forEach(function (x) { if (q.opts[+x.dataset.o] === q.right) x.classList.add("ok"); }); if (!ok) b.classList.add("bad");
        ok ? beep(880, .08, "sine", .05) : beep(200, .12, "triangle", .06);
        var w = $("#rqWhy"); w.innerHTML = '<b class="' + (ok ? "ok" : "bad") + '">' + (ok ? "Correct!" : "Not quite.") + "</b><p>" + esc(q.why) + '</p><button class="btn acc" id="rqNext">' + (k + 1 < qs.length ? "Next question" : "See score") + "</button>"; w.classList.remove("hide");
        $("#rqNext").onclick = function () { tapSound(); k++; show(); }; }; });
    }
    function done() {
      var s = ST.learn.rq[t.id] = ST.learn.rq[t.id] || {}; s.best = Math.max(s.best || 0, score); s.last = score; save();
      body().innerHTML = '<div class="scroll lnScroll rqWrap"><div class="rqDone"><div class="rqScore">' + score + "<small>/ " + qs.length + "</small></div><h2>" + (score === qs.length ? "Perfect!" : score >= qs.length - 1 ? "Very good!" : score >= 3 ? "Good — review the ones you missed" : "Read the lesson again, then retry") + '</h2><p class="muted">Best: ' + s.best + " / 5</p></div>" +
        (wrong.length ? '<h3>Review</h3><div class="rqRev">' + wrong.map(function (q) { return '<div class="rqRevI"><b>' + esc(q.q) + "</b><p><span class=\"ok\">Answer:</span> " + esc(q.right) + "</p><p class=\"muted\">" + esc(q.why) + "</p></div>"; }).join("") + "</div>" : "") +
        '<div class="row" style="gap:10px;flex-wrap:wrap;margin-top:16px"><button class="btn" id="rqAgain">' + icon("back") + 'Try again</button><button class="btn" id="rqLes">Lesson</button>' + (ti + 1 < TOPICS.length ? '<button class="btn acc" id="rqNextT">Next topic: ' + esc(TOPICS[ti + 1].t) + "</button>" : '<button class="btn acc" id="rqHome">All topics</button>') + "</div></div>";
      $("#rqAgain").onclick = function () { tapSound(); quiz(ti); }; $("#rqLes").onclick = function () { tapSound(); lesson(ti); };
      var n = $("#rqNextT"); if (n) n.onclick = function () { tapSound(); lesson(ti + 1); }; var hm = $("#rqHome"); if (hm) hm.onclick = function () { tapSound(); home(); };
    }
    show();
  }
  return { render: render };
})();
