/* ================= TOP COMPANIES (Data tab card) =================
   The best businesses among EVERY listed company (made by scripts/data/mktop.py, locked). Amey, 5 Dec 2026.
   List (with time-frame lenses) -> company report. Every sentence is generated from Screener numbers; nothing is
   typed by hand. A research list to study further — never a buy/sell tip; lenses are not price predictions. */
var TP = (function () {
  var cache = {}, R = null, meta = null, view = "off", back = null;
  var S = { lens: "", sec: "", tier: "", conf: "", sort: "rank", co: null };
  var body = function () { return $("#dataBody"); };
  function isN(v) { return typeof v === "number" && isFinite(v); }
  function grp(x, dp) { return x.toLocaleString("en-IN", { minimumFractionDigits: dp, maximumFractionDigits: dp }); }
  function n(v, dp) { if (!isN(v)) return "–"; return (v < 0 ? "−" : "") + grp(Math.abs(v), dp == null ? (Math.abs(v) >= 100 ? 0 : 1) : dp); }
  function pct(v, dp) { return isN(v) ? n(v, dp == null ? 0 : dp) + "%" : "–"; }
  function sg(v, dp) { return isN(v) ? (v > 0 ? "+" : "") + pct(v, dp) : "–"; }
  function cls(v) { return isN(v) ? (v > 0 ? "pos" : v < 0 ? "neg" : "") : ""; }
  function cr(v) { if (!isN(v)) return "–"; var a = Math.abs(v), s = v < 0 ? "−" : ""; if (a >= 100000) return s + "₹" + grp(a / 100000, 2) + " lakh Cr"; return s + "₹" + (a >= 100 ? grp(Math.round(a), 0) : grp(a, a >= 10 ? 1 : 2)) + " Cr"; }
  function xx(v, dp) { return isN(v) ? n(v, dp == null ? 1 : dp) + "×" : "–"; }
  function tops() { return (window.SC_DATASETS || []).filter(function (x) { return x.kind === "top"; }); }
  function sec(id) { return (R && R.sectors.filter(function (s) { return s.id === id; })[0]) || { name: id, icon: "folder" }; }
  function ring(score, big) { var r = big ? 34 : 19, c = 2 * Math.PI * r, w = big ? 7 : 4.5, sz = 2 * r + w + 2, f = Math.max(0, Math.min(100, score)) / 100;
    return '<svg class="rpRing' + (big ? " big" : "") + '" viewBox="0 0 ' + sz + " " + sz + '"><circle cx="' + sz / 2 + '" cy="' + sz / 2 + '" r="' + r + '" class="bg" stroke-width="' + w + '"/><circle cx="' + sz / 2 + '" cy="' + sz / 2 + '" r="' + r + '" class="fg" stroke-width="' + w + '" stroke-dasharray="' + (c * f).toFixed(1) + " " + c.toFixed(1) + '" transform="rotate(-90 ' + sz / 2 + " " + sz / 2 + ')"/><text x="50%" y="50%" dominant-baseline="central" text-anchor="middle">' + Math.round(score) + "</text></svg>"; }
  function unz(buf) { return LOCK.open(buf).then(function (z) { return new Response(new Blob([z]).stream().pipeThrough(new DecompressionStream("gzip"))).text(); }).then(JSON.parse); }
  function load(m) {
    if (cache[m.id]) return Promise.resolve(cache[m.id]);
    return fetch(m.file).then(function (r) { if (!r.ok) throw new Error("Could not download the list"); return r.arrayBuffer(); }).then(unz)
      .then(function (d) { d.by = {}; d.top.forEach(function (c) { d.by[c.i] = c; c.list = "top"; }); d.near.forEach(function (c) { d.by[c.i] = d.by[c.i] || c; c.list = c.list || "near"; });
        d.L = {}; d.lenses.forEach(function (l) { d.L[l.k] = l; }); cache[m.id] = d; return d; });
  }
  function others() { if (typeof AL !== "undefined") AL.off(); if (typeof RP !== "undefined") RP.off(); if (typeof CO !== "undefined") CO.off(); }
  function open(id, isin, bk) {
    others(); back = bk || null;
    var m = tops().filter(function (x) { return x.id === id; })[0]; if (!m) { DT.home(); return; }
    if (!LOCK.unlocked()) { LOCK.askPass(function () { open(id, isin, bk); }); return; }
    view = "load"; body().innerHTML = '<div class="dtLoad"><div class="spin"></div><p class="muted">Opening Top Companies…</p></div>';
    load(m).then(function (d) { R = d; meta = m; if (isin && d.by[isin]) company(isin); else list(); })
      .catch(function (e) { view = "err"; body().innerHTML = '<div class="scroll lnScroll"><button class="btn" id="tpBk">' + icon("back") + 'Data</button><div class="card" style="margin-top:16px"><b>Could not open.</b><p class="muted">' + esc(e.message) + "</p></div></div>"; $("#tpBk").onclick = function () { view = "off"; DT.home(); }; });
  }
  var LN = { q: "Next quarter", h: "Next 6 months", y: "Next 1 year", f: "Next 5 years" };
  /* ---------- the list ---------- */
  function pillarBars(c) { return '<span class="rpPB tpPB">' + c.pillars.map(function (p) { return '<span title="' + esc(p.n) + " " + p.s + '"><i style="height:' + Math.max(6, p.s) + '%" class="' + (p.s >= 70 ? "hi" : p.s >= 45 ? "mid" : "lo") + '"></i></span>'; }).join("") + "</span>"; }
  function list() {
    view = "list"; var st = R, top = R.top;
    var tiers = { A: 0, B: 0, C: 0 }; top.forEach(function (c) { tiers[c.tier]++; });
    var h = '<div class="scroll rpWrap"><div class="coHdr"><button class="btn" id="tpBk">' + icon("back") + "Data</button></div>" +
      '<header class="rpHero tpHero"><div class="rpHeroGlow"></div><span class="rpKick">' + icon("star") + "Research list</span><h1>Top Companies</h1><p>The best businesses among all " + grp(st.universe, 0) + " companies listed in India.</p><small>Screener data of " + esc(st.date) + " · " + esc(st.quarter) + " · not a buy or sell tip</small></header>";
    h += '<div class="tpFun"><div><b>' + grp(st.universe, 0) + "</b><span>Checked</span><small>Every company on NSE + BSE</small></div><i>" + icon("back") + "</i><div><b>" + st.clean + "</b><span>Passed every safety rule</span><small>" + grp(st.universe - st.clean, 0) + ' removed — see why below</small></div><i>' + icon("back") + '</i><div class="last"><b>' + top.length + "</b><span>Top Companies</span><small>Tier A " + tiers.A + " · B " + tiers.B + " · C " + tiers.C + "</small></div></div>";
    h += '<div class="tpLens" role="tablist">' + [["", "All " + top.length, "Ranked by total score"]].concat(R.lenses.map(function (l) { return [l.k, l.t, l.sub + " · " + l.list.length]; })).map(function (x) { return '<button data-lens="' + x[0] + '" class="' + (S.lens === x[0] ? "on" : "") + '"><b>' + esc(x[1]) + "</b><small>" + esc(x[2]) + "</small></button>"; }).join("") + "</div>";
    h += '<div id="tpLensNote"></div>';
    h += '<div class="rpSecs">' + R.sectors.filter(function (s) { return s.n; }).sort(function (a, b) { return b.n - a.n; }).map(function (s) { return '<button class="rpSecC' + (S.sec === s.id ? " on" : "") + '" data-sec="' + s.id + '">' + icon(s.icon) + esc(s.name) + "<b>" + s.n + "</b></button>"; }).join("") + "</div>";
    h += '<div class="rpBar"><div class="seg rpSeg">' + [["", "All tiers"], ["A", "Tier A"], ["B", "Tier B"], ["C", "Tier C"]].map(function (x) { return '<button data-tier="' + x[0] + '" class="' + (S.tier === x[0] ? "on" : "") + '">' + x[1] + "</button>"; }).join("") + '</div><div class="seg rpSeg">' + [["", "Any confidence"], ["High", "High"], ["Medium", "Medium+"]].map(function (x) { return '<button data-cf="' + x[0] + '" class="' + (S.conf === x[0] ? "on" : "") + '">' + x[1] + "</button>"; }).join("") + '</div><span style="flex:1"></span><select id="tpSort" class="dtIn">' +
      [["rank", "Sort: rank"], ["mcap", "Sort: biggest first"], ["small", "Sort: smallest first"], ["pe", "Sort: lowest P/E"], ["growth", "Sort: fastest 5-yr sales growth"], ["roce", "Sort: highest ROCE / ROE"]].map(function (x) { return '<option value="' + x[0] + '"' + (S.sort === x[0] ? " selected" : "") + ">" + x[1] + "</option>"; }).join("") + "</select></div>";
    h += '<div id="tpRows" class="rpRows"></div>';
    h += '<h2 class="rpH2">Close behind</h2><p class="muted small">Passed every safety rule and scored just under the cut. Worth a look next quarter.</p><div class="rpMini">' + R.near.map(function (c) { return '<button data-c="' + c.i + '"' + wlA(c.n, c.nse, c.i, c.bse) + ">" + ring(c.score) + "<span><b>" + esc(c.n) + "</b><small>" + esc(c.ind) + "</small></span></button>"; }).join("") + "</div>";
    h += method();
    h += '<p class="small muted coFoot">Made by a scoring program from Screener.in numbers downloaded on ' + esc(R.date) + ". Every sentence about a company is generated from its numbers. This is a research list of companies worth studying — not a recommendation to buy or sell. Share prices can fall even when companies do well.</p></div>";
    body().innerHTML = h;
    $("#tpBk").onclick = function () { tapSound(); view = "off"; back = null; DT.home(); };
    $$("[data-lens]", body()).forEach(function (b) { b.onclick = function () { tapSound(); S.lens = b.dataset.lens; $$("[data-lens]", body()).forEach(function (x) { x.classList.toggle("on", x === b); }); rows(); }; });
    $$("[data-sec]", body()).forEach(function (b) { b.onclick = function () { S.sec = S.sec === b.dataset.sec ? "" : b.dataset.sec; $$("[data-sec]", body()).forEach(function (x) { x.classList.toggle("on", x.dataset.sec === S.sec); }); rows(); }; });
    $$("[data-tier]", body()).forEach(function (b) { b.onclick = function () { S.tier = b.dataset.tier; $$("[data-tier]", body()).forEach(function (x) { x.classList.toggle("on", x === b); }); rows(); }; });
    $$("[data-cf]", body()).forEach(function (b) { b.onclick = function () { S.conf = b.dataset.cf; $$("[data-cf]", body()).forEach(function (x) { x.classList.toggle("on", x === b); }); rows(); }; });
    $("#tpSort").onchange = function () { S.sort = this.value; rows(); };
    $$(".rpMini [data-c]", body()).forEach(function (b) { b.onclick = function () { tapSound(); company(b.dataset.c); }; });
    $$("[data-why]", body()).forEach(function (b) { b.onclick = function () { b.parentNode.classList.toggle("open"); }; });
    rows();
  }
  function current() {
    var L = S.lens ? R.L[S.lens].list.map(function (i) { return R.by[i]; }) : R.top.slice();
    L = L.filter(function (c) { return (!S.sec || c.s === S.sec) && (!S.tier || c.tier === S.tier) && (!S.conf || (S.conf === "High" ? c.conf === "High" : c.conf !== "Low")); });
    var k = function (c, x) { var v = c.k[x]; return isN(v) ? v : null; };
    var by = { mcap: function (a, b) { return (k(b, "mcap") || 0) - (k(a, "mcap") || 0); }, small: function (a, b) { return (k(a, "mcap") || 0) - (k(b, "mcap") || 0); }, pe: function (a, b) { return (k(a, "pe") || 1e9) - (k(b, "pe") || 1e9); },
      growth: function (a, b) { return (k(b, "sg5") || -1e9) - (k(a, "sg5") || -1e9); }, roce: function (a, b) { return ((b.fin ? k(b, "roe5") : k(b, "roce5")) || -1e9) - ((a.fin ? k(a, "roe5") : k(a, "roce5")) || -1e9); } };
    if (S.sort !== "rank") L.sort(by[S.sort]); else if (!S.lens) L.sort(function (a, b) { return a.rank - b.rank; });
    return L;
  }
  function rows() {
    var L = current(), ln = S.lens && R.L[S.lens];
    $("#tpLensNote").innerHTML = ln ? '<div class="tpNote"><b>' + esc(ln.t) + " — " + esc(ln.sub) + "</b><p>" + esc(ln.rule) + "</p><small>" + icon("info") + "What the numbers show today, ranked best first (max 20). Not a forecast of the share price — prices also move with news and the whole market.</small></div>" : "";
    $("#tpRows").innerHTML = '<div class="rpHead tpHead"><span>#</span><span>Company</span><span>Score</span><span class="rpPBh">Qual · Grow · Cash · Value · Now · Own</span><span>Market cap</span><span>P/E</span><span>ROCE / ROE 5Y</span><span>Sales 5Y</span><span>Profit 5Y</span><span>Confidence</span></div>' +
      L.map(function (c, j) { var k = c.k; return '<button class="rpRow tpRow" data-c="' + c.i + '"' + wlA(c.n, c.nse, c.i, c.bse) + '><span class="rpRk">' + (S.lens && S.sort === "rank" ? j + 1 : c.rank) + '</span><span class="rpNm"><b>' + esc(c.n) + ' <em class="tpT ' + c.tier + '">' + c.tier + "</em></b><small>" + esc(c.ind) + " · " + esc(sec(c.s).name) + (S.lens ? " · rank " + c.rank : "") + "</small></span>" + ring(c.score) + pillarBars(c) +
        '<span class="rpVals"><span data-l="Mcap">' + cr(k.mcap) + '</span><span data-l="P/E">' + n(k.pe, 1) + '</span><span data-l="' + (c.fin ? "ROE 5Y" : "ROCE 5Y") + '">' + pct(c.fin ? k.roe5 : k.roce5) + '</span><span data-l="Sales 5Y" class="' + cls(k.sg5) + '">' + sg(k.sg5) + '</span><span data-l="Profit 5Y" class="' + cls(k.pg5) + '">' + sg(k.pg5) + '</span><span><span class="rpCf ' + c.conf + '">' + c.conf + "</span>" + (c.lens.length ? '<small class="tpDots">' + c.lens.map(function (x) { return '<i class="L' + x + '" title="' + LN[x] + '"></i>'; }).join("") + "</small>" : "") + "</span></span></button>"; }).join("") +
      (L.length ? "" : '<div class="card" style="margin-top:10px">No company matches these filters.</div>');
    $$("#tpRows [data-c]").forEach(function (b) { b.onclick = function () { tapSound(); company(b.dataset.c); }; });
    if (typeof DP !== "undefined") DP.load().then(function (D) { $$("#tpRows [data-c]").forEach(function (b) { var t = b.querySelector(".rpNm b"); if (t && !t.querySelector(".dpBadge")) t.insertAdjacentHTML("beforeend", DP.badge(D, b.dataset.c)); }); });
  }
  function method() {
    function blk(t, M) { return '<div class="rpM"><h4>' + t + "</h4>" + M.map(function (p) { return '<div class="rpMP"><b>' + esc(p[0]) + " <em>" + p[1] + " points</em></b><ul>" + p[2].map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul></div>"; }).join("") + "</div>"; }
    var mx = Math.max.apply(null, R.funnel.map(function (f) { return f[1]; }));
    return '<h2 class="rpH2">How this list was made</h2><div class="rpMeth"><ol class="rpSteps">' +
      "<li><b>Safety rules first.</b> A company is judged only if it passes ALL of these: 5+ years of results · profit in each of the last 2 years and the last 12 months · traded at least ₹25 lakh a day · sales ₹100 Cr+ and profit ₹10 Cr+ a year · not a holding / investment company · P/E between 5 and 150 · ROCE 15%+ now and on 5-yr average · sales and profit growing 8%+ a year over 5 years · debt under 1× equity and interest cover 4×+ · at least 60% of 5-yr profit came in as cash · under 5% of promoter shares pledged · Altman Z-score out of the danger zone · not mostly other income. Banks & finance: ROE 12%+ (5-yr average 11%+), profit growth 10%+ and revenue growth 8%+ a year over 5 years; lenders also ₹1,000 Cr+ market cap and price under 8× book.</li>" +
      "<li><b>Score 0–100 on 6 pillars.</b> Each measure is a percentile among the " + R.clean + " companies that passed — half against all of them, half against the same sector (when it has 8+), so a cement maker is not judged by IT margins. Growth above 50% a year counts the same as 50%, so a tiny starting year cannot win. A missing number counts as below average.</li>" +
      "<li><b>Top list.</b> Every company scoring " + R.cut + "+ with Quality and Growth pillars both 40+ (the highest cut that still gives 100+ names). Tier A = top 25, B = next 35, C = the rest. No limit per sector.</li>" +
      "<li><b>Confidence.</b> High = 10-year record, at most 1 point to watch, ₹2 Cr+ traded a day, not SME. Low = under 10 years of history, 4+ points to watch, or an SME company.</li>" +
      "<li><b>Time-frame lists</b> (Next quarter / 6 months / 1 year / 5 years) pick from the Top list using what the numbers show today. They are not price predictions.</li></ol>" +
      '<h4 style="margin:6px 0 8px">Why ' + grp(R.universe - R.clean, 0) + ' companies were removed <small class="muted">(first rule each one failed)</small></h4><div class="tpOut">' + R.funnel.filter(function (f) { return f[1]; }).map(function (f) { return '<div><span>' + esc(f[0]) + "</span><i style=\"width:" + Math.max(2, 100 * f[1] / mx) + '%"></i><b>' + grp(f[1], 0) + "</b></div>"; }).join("") + "</div>" +
      '<div class="rpMs" style="margin-top:14px">' + blk("Most companies", R.method.nonfin) + blk("Banks & finance", R.method.fin) + "</div></div>";
  }
  /* ---------- company report ---------- */
  function tbl(head, rows_) { return '<div class="tpTblW"><table class="tpTbl"><thead><tr>' + head.map(function (x) { return "<th>" + x + "</th>"; }).join("") + "</tr></thead><tbody>" + rows_.map(function (r) { return "<tr>" + r.map(function (x, i) { return (i ? "<td>" : "<th>") + x + (i ? "</td>" : "</th>"); }).join("") + "</tr>"; }).join("") + "</tbody></table></div>"; }
  function g(v) { return '<span class="' + cls(v) + '">' + sg(v) + "</span>"; }
  function qd(s) { var m = /^(\d{4})(\d{2})/.exec(String(s || "")); return m ? ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][+m[2] - 1] + " " + m[1] : ""; }
  function company(isin) {
    var c = R.by[isin]; if (!c) { list(); return; }
    view = "co"; S.co = isin; var k = c.k, onTop = c.list === "top", L = onTop ? (S.lens ? R.L[S.lens].list.map(function (i) { return R.by[i]; }) : R.top) : R.near, pos = L.indexOf(c); if (pos < 0) { L = R.top; pos = L.indexOf(c); }
    var scr = "https://www.screener.in/company/" + encodeURIComponent(c.nse || c.bse) + "/consolidated/", q = qd(c.lrd);
    var kp = [["Market cap", cr(k.mcap)], ["Price", isN(k.price) ? "₹" + grp(k.price, 2) : "–"], ["P/E", n(k.pe, 1), "Own 10-yr avg " + n(k.hpe10 || k.hpe5, 1)], ["Industry P/E", n(k.ipe, 1)],
      [c.fin ? "ROE, 5-yr avg" : "ROCE, 5-yr avg", pct(c.fin ? k.roe5 : k.roce5, 1), c.fin ? "Now " + pct(k.roe, 1) : "Now " + pct(k.roce, 1)], [c.fin ? "Return on assets" : "ROCE, 10-yr median", c.fin ? pct(k.roa, 1) : pct(k.roce10m, 1)],
      ["Sales growth, 5 yrs", sg(k.sg5), "a year (CAGR)"], ["Profit growth, 5 yrs", sg(k.pg5), "a year (CAGR)"], ["Profit, last 12 months", sg(k.ttm_pg), "vs the 12 before"],
      [c.fin ? "Borrowing ÷ equity" : "Cash ÷ profit, 5 yrs", c.fin ? n(k.de, 2) : (isN(k.conv) ? Math.round(100 * k.conv) + "%" : "–"), c.fin ? "" : "operating cash vs net profit"], ["Promoters", pct(k.prom, 1), isN(k.pledge) && k.pledge > 0 ? pct(k.pledge, 1) + " pledged" : "No pledge"], ["Within its sector", "#" + c.srank + " of " + c.sn, "of companies that passed"]];
    var h = '<div class="scroll rpWrap"><div class="coHdr"><button class="btn" id="tpBk">' + icon("back") + "Top Companies</button>" + '<span class="coPos">' + (onTop ? "Rank " + c.rank + " of " + R.top.length + " · Tier " + c.tier : "Close behind") + "</span>" +
      '<button class="iconbtn" id="tpPrev" aria-label="Previous">' + icon("back") + '</button><button class="iconbtn coNext" id="tpNext" aria-label="Next">' + icon("back") + '</button><span style="flex:1"></span>' + WL.btn(c.n, c.nse, c.i, c.bse) + '<a class="btn" href="' + scr + '" target="_blank" rel="noopener">' + icon("share") + "Screener ↗</a>" +
      '<button class="btn acc" id="tpAll">' + icon("list") + "All numbers</button></div>";
    h += '<header class="rpCoHero tpCoHero">' + ring(c.score, 1) + '<div><span class="rpCf ' + c.conf + '">' + c.conf + " confidence</span>" + (onTop ? ' <span class="tpT big ' + c.tier + '">Tier ' + c.tier + "</span>" : "") + "<h1" + wlA(c.n, c.nse, c.i, c.bse) + ">" + esc(c.n) + '</h1><p class="muted">' + [c.nse && "NSE: " + esc(c.nse), c.bse && "BSE: " + esc(c.bse), esc(sec(c.s).name), c.sme ? "SME" : ""].filter(Boolean).join(" · ") + '</p><p class="rpStory">' + esc(c.story) + "</p>" +
      (c.lens.length ? '<div class="tpLc">' + c.lens.map(function (x) { var l = R.L[x]; return '<span class="L' + x + '">' + esc(l.t) + ": " + esc(l.sub) + "</span>"; }).join("") + "</div>" : "") + "</div></header>";
    h += '<div class="coKP rpKP">' + kp.map(function (x) { return "<div><span>" + x[0] + "</span><b>" + x[1] + "</b>" + (x[2] ? "<small>" + esc(x[2]) + "</small>" : "") + "</div>"; }).join("") + "</div>";
    h += '<div class="rpCols"><div class="rpCard good"><h3>' + icon("check") + "Why it is a top company</h3><ul>" + c.why.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul></div>" +
      '<div class="rpCard warn"><h3>' + icon("warn") + "What to watch</h3>" + (c.risks.length ? "<ul>" + c.risks.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>" : '<p class="muted">No warning signs in the numbers. Still read the annual report.</p>') + "</div></div>";
    h += '<div class="rpCard ask"><h3>' + icon("note") + "Questions for the annual report & concalls</h3><ol>" + c.ask.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ol></div>";
    // the deep numbers
    h += '<h2 class="rpH2">The full picture</h2><div class="tpGrid">';
    h += '<div class="tpBox"><h3>' + icon("up") + "Growth record <small>a year (CAGR)</small></h3>" + tbl(["", "3 yrs", "5 yrs", "7 yrs", "10 yrs"], [[c.fin ? "Revenue" : "Sales", g(k.sg3), g(k.sg5), g(k.sg7), g(k.sg10)], ["Net profit", g(k.pg3), g(k.pg5), g(k.pg7), g(k.pg10)], ["EPS", g(k.eg3), g(k.eg5), "–", g(k.eg10)]]) +
      '<p class="tpSm">Typical year of the last 10 (median sales growth): <b>' + sg(k.sgm10) + "</b> · last 12 months: sales " + g(k.ttm_sg) + ", profit " + g(k.ttm_pg) + "</p></div>";
    h += '<div class="tpBox"><h3>' + icon("gem") + "Quality — return on money used</h3>" + (c.fin ?
      tbl(["", "Now", "3-yr avg", "5-yr avg", "10-yr avg"], [["ROE", pct(k.roe, 1), pct(k.roe3, 1), pct(k.roe5, 1), pct(k.roe10, 1)], ["ROA", pct(k.roa, 1), "–", pct(k.roa5, 1), "–"]]) :
      tbl(["", "Now", "Year before", "3-yr avg", "5-yr avg", "10-yr median"], [["ROCE", pct(k.roce, 1), pct(k.roce_py, 1), pct(k.roce3, 1), pct(k.roce5, 1), pct(k.roce10m, 1)], ["ROE", pct(k.roe, 1), "–", pct(k.roe3, 1), pct(k.roe5, 1), pct(k.roe10, 1)]]) +
      '<p class="tpSm">Return on invested capital, 5-yr avg: <b>' + pct(k.roic5, 1) + "</b> · operating margin now <b>" + pct(k.opm, 1) + "</b> (5-yr avg " + pct(k.opm5, 1) + ", 10-yr avg " + pct(k.opm10, 1) + ")</p>") + "</div>";
    if (!c.fin) h += '<div class="tpBox"><h3>' + icon("drop") + "Cash & debt</h3>" + tbl(["", "3 yrs", "5 yrs", "10 yrs"], [["Operating cash (total)", cr(k.ocf3), cr(k.ocf5), cr(k.ocf10)], ["Free cash (total)", cr(k.fcf3), cr(k.fcf5), cr(k.fcf10)]]) +
      '<p class="tpSm">Cash ÷ profit, 5 yrs = operating cash ' + cr(k.ocf5) + " ÷ (5 × average profit " + cr(k.avgE5) + ") = <b>" + (isN(k.conv) ? Math.round(100 * k.conv) + "%" : "–") + "</b></p>" +
      tbl(["Debt", "Now", "3 yrs ago", "5 yrs ago"], [["Borrowings", cr(k.debt), cr(k.debt3), cr(k.debt5)]]) +
      '<p class="tpSm">Debt ÷ equity <b>' + n(k.de, 2) + "</b> · interest cover <b>" + xx(k.icov) + "</b> · cash in hand " + cr(k.cash) + " · Altman Z <b>" + n(k.altz, 1) + "</b> · Piotroski <b>" + n(k.pio, 0) + "/9</b> · working-capital days " + n(k.wcd, 0) + " · other income " + pct(k.oish) + " of profit before tax</p></div>";
    else h += '<div class="tpBox"><h3>' + icon("drop") + "Strength</h3><p class=\"tpSm\">Borrowing ÷ equity <b>" + n(k.de, 2) + "</b> · Piotroski <b>" + n(k.pio, 0) + "/9</b> · return on assets 5-yr avg <b>" + pct(k.roa5, 1) + "</b></p><p class=\"tpSm muted\">For lenders, read bad loans (NPA), credit cost and capital adequacy in the latest results — they are not in this data.</p></div>";
    h += '<div class="tpBox"><h3>' + icon("clock") + "Latest quarter" + (q ? " <small>" + q + "</small>" : "") + "</h3>" + tbl(["", "This quarter", "Year-ago quarter", "Change", "Previous quarter"], [[c.fin ? "Revenue" : "Sales", cr(k.sq), cr(k.sq_py), g(k.qsg), cr(k.sq_pq)], ["Net profit", cr(k.npq), cr(k.npq_py), g(k.qpg), cr(k.npq_pq)]].concat(c.fin ? [] : [["Operating margin", pct(k.opmq, 1), pct(k.opmq_py, 1), isN(k.opmq) && isN(k.opmq_py) ? '<span class="' + cls(k.opmq - k.opmq_py) + '">' + (k.opmq - k.opmq_py > 0 ? "+" : "") + n(k.opmq - k.opmq_py, 1) + " pts</span>" : "–", "–"]])) + "</div>";
    h += '<div class="tpBox"><h3>' + icon("compare") + "Price vs value</h3>" + tbl(["", "Now", "3-yr avg", "5-yr avg", "10-yr avg", "Industry"], [["P/E", n(k.pe, 1), n(k.hpe3, 1), n(k.hpe5, 1), n(k.hpe10, 1), n(k.ipe, 1)], ["P/B", n(k.pb, 1), "–", n(k.hpb5, 1), n(k.hpb10, 1), n(k.ipb, 1)]]) +
      '<p class="tpSm">P/E ÷ growth = ' + n(k.pe, 1) + " ÷ " + pct(k.grw) + " = <b>" + n(k.peg2, 2) + "</b> <span class=\"muted\">(growth = middle of 5-yr profit, 5-yr EPS and 12-month profit growth; under 1 = cheap for its growth)</span> · earnings yield " + pct(k.ey, 1) + " · EV/EBITDA " + n(k.evebitda, 1) + " · dividend yield " + pct(k.dy, 2) + "</p></div>";
    h += '<div class="tpBox"><h3>' + icon("star") + "Who owns it</h3>" + tbl(["", "Now", "Change, last qtr", "Change, 3 yrs"], [["Promoters", pct(k.prom, 1), isN(k.dprom) ? sg(k.dprom, 2) + " pts" : "–", isN(k.dprom3) ? sg(k.dprom3, 1) + " pts" : "–"], ["FIIs", pct(k.fii, 1), "–", isN(k.dfii3) ? sg(k.dfii3, 1) + " pts" : "–"], ["DIIs", pct(k.dii, 1), "–", isN(k.ddii3) ? sg(k.ddii3, 1) + " pts" : "–"], ["Public", pct(k.pub, 1), "–", "–"]]) +
      '<p class="tpSm">Pledged: <b>' + pct(k.pledge, 1) + "</b> of promoter shares · shareholders " + (isN(k.nsh) ? grp(k.nsh, 0) : "–") + (isN(k.nshg) ? " (" + sg(k.nshg) + " in a year)" : "") + "</p></div>";
    h += '<div class="tpBox"><h3>' + icon("up") + "Share price</h3>" + tbl(["1 m", "3 m", "6 m", "1 yr", "3 yrs", "5 yrs", "10 yrs"].map(function (x, i) { return x; }), []).replace("</thead><tbody></tbody>", "</thead><tbody><tr>" + [k.r1m, k.r3m, k.r6m, k.r1y, k.r3y, k.r5y, k.r10y].map(function (v) { return "<td>" + g(v) + "</td>"; }).join("") + "</tr></tbody>") +
      '<p class="tpSm">' + (isN(k.down52) ? pct(k.down52) + " below its 52-week high · " : "") + (isN(k.dma) ? (k.dma >= 0 ? pct(k.dma) + " above" : pct(-k.dma) + " below") + " its 200-day average · " : "") + "RSI " + n(k.rsi, 0) + (isN(k.mcx5) ? " · market cap " + n(k.mcx5, 1) + "× in 5 yrs" : "") + " · traded " + cr(k.tv1y) + " a day (1-yr avg)</p></div>";
    h += "</div>";
    h += '<h2 class="rpH2">Score breakdown</h2><p class="muted small">Each bar = percentile vs the ' + R.clean + " companies that passed the safety rules (100 = best)" + (c.fin ? ", banks & finance among themselves" : ", half vs all and half vs its own sector") + '. Grey = number not available (counted as below average).</p><div class="rpPil">' +
      c.pillars.map(function (p) { return '<div class="rpPi"><div class="rpPiH"><b>' + esc(p.n) + "</b><span>" + p.w + " points · <em>" + p.s + "</em>/100</span></div>" + p.items.map(function (it) { return '<div class="rpIt"><span>' + esc(it.l) + '</span><span class="rpIb"><i class="' + (it.r == null ? "na" : it.r >= 70 ? "hi" : it.r >= 45 ? "mid" : "lo") + '" style="width:' + (it.r == null ? 35 : Math.max(3, it.r)) + '%"></i></span><em>' + (it.r == null ? "n/a" : it.r) + "</em></div>"; }).join("") + "</div>"; }).join("") + "</div>";
    h += '<p class="small muted coFoot">Generated from Screener.in numbers of ' + esc(R.date) + ". Not a recommendation to buy or sell — read the annual report and concall transcripts before deciding anything.</p></div>";
    body().innerHTML = h; body().firstChild.scrollTop = 0;
    if (typeof DP !== "undefined") DP.attach(body().firstChild, c.i);
    $("#tpBk").onclick = function () { tapSound(); if (back && back.co === isin) { var b = back; back = null; view = "off"; b.fn(); } else list(); };
    if (back && back.co === isin) $("#tpBk").innerHTML = icon("back") + esc(back.label);
    $("#tpPrev").onclick = function () { tapSound(); company(L[(pos - 1 + L.length) % L.length].i); };
    $("#tpNext").onclick = function () { tapSound(); company(L[(pos + 1) % L.length].i); };
    $("#tpAll").onclick = function () { tapSound(); view = "off"; AL.open(R.all, c.i); };
  }
  function render() { if (view === "co" && R && S.co) company(S.co); else if (view === "list" && R) list(); else DT.home(); }
  function data(id) { var m = tops().filter(function (x) { return x.id === id; })[0]; return m ? load(m) : Promise.reject(); }
  return { open: open, render: render, data: data, active: function () { return view === "list" || view === "co"; }, off: function () { view = "off"; } };
})();
