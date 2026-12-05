/* ================= REPORTS (Data tab card) =================
   Research reports made by scripts/data/mkreport.py (locked). Reports list -> report page -> company summary.
   Every sentence in a summary is generated from Screener numbers; nothing is typed by hand. Not advice. */
var RP = (function () {
  var cache = {}, R = null, meta = null, view = "off", S = { conf: "", sec: "", sort: "rank", co: null, list: "picks" };
  var body = function () { return $("#dataBody"); };
  function isN(v) { return typeof v === "number" && isFinite(v); }
  function fmt(v, dp) { if (!isN(v)) return "–"; var a = Math.abs(v); if (dp == null) dp = a >= 1000 ? 0 : a >= 100 ? 1 : 2; return a >= 1000 ? Math.round(v).toLocaleString("en-IN") : (+v.toFixed(dp)).toLocaleString("en-IN", { maximumFractionDigits: dp }); }
  function pct(v, dp) { return isN(v) ? fmt(v, dp == null ? 0 : dp) + "%" : "–"; }
  function sg(v) { return isN(v) ? (v > 0 ? "+" : "") + pct(v) : "–"; }
  function cls(v) { return isN(v) ? (v > 0 ? "pos" : v < 0 ? "neg" : "") : ""; }
  function reports() { return (window.SC_DATASETS || []).filter(function (x) { return x.kind === "report"; }); }
  function sec(id) { return (R && R.sectors.filter(function (s) { return s.id === id; })[0]) || { name: id, icon: "folder" }; }
  function ring(score, big) { var r = big ? 34 : 19, c = 2 * Math.PI * r, w = big ? 7 : 4.5, sz = 2 * r + w + 2, f = Math.max(0, Math.min(100, score)) / 100;
    return '<svg class="rpRing' + (big ? " big" : "") + '" viewBox="0 0 ' + sz + " " + sz + '"><circle cx="' + sz / 2 + '" cy="' + sz / 2 + '" r="' + r + '" class="bg" stroke-width="' + w + '"/><circle cx="' + sz / 2 + '" cy="' + sz / 2 + '" r="' + r + '" class="fg" stroke-width="' + w + '" stroke-dasharray="' + (c * f).toFixed(1) + " " + c.toFixed(1) + '" transform="rotate(-90 ' + sz / 2 + " " + sz / 2 + ')"/><text x="50%" y="50%" dominant-baseline="central" text-anchor="middle">' + Math.round(score) + "</text></svg>"; }
  function load(m) {
    if (cache[m.id]) return Promise.resolve(cache[m.id]);
    return fetch(m.file).then(function (r) { if (!r.ok) throw new Error("Could not download the report"); return r.arrayBuffer(); })
      .then(LOCK.open).then(function (z) { return new Response(new Blob([z]).stream().pipeThrough(new DecompressionStream("gzip"))).text(); })
      .then(function (t) { var d = JSON.parse(t); d.all = {}; ["picks", "near", "new"].forEach(function (k) { d[k].forEach(function (c) { d.all[c.i] = c; c.list = k; }); }); cache[m.id] = d; return d; });
  }
  /* ---------- Reports list: one rounded box per report ---------- */
  function home() { if (typeof AL !== "undefined") AL.off(); if (typeof TP !== "undefined") TP.off();
    view = "home"; R = null;
    var L = reports();
    body().innerHTML = '<div class="scroll lnScroll"><button class="btn" id="rpBk">' + icon("back") + 'Data</button><h1 style="margin-top:14px">Reports</h1><div class="rpList">' +
      L.map(function (m) { return '<button class="rpBox" data-r="' + esc(m.id) + '"><span class="rpBoxI">' + icon("star") + '</span><span class="rpBoxT"><b>' + esc(m.head) + "</b><span>" + m.picked + " companies picked · from the " + esc((window.SC_DATASETS || []).filter(function (x) { return x.id === m.companies; }).map(function (x) { return x.source; })[0] || "") + ' list</span><small>' + esc(m.date) + '</small></span><span class="rpBoxA">' + icon("back") + "</span></button>"; }).join("") + "</div></div>";
    $("#rpBk").onclick = function () { tapSound(); DT.home(); };
    $$("[data-r]", body()).forEach(function (b) { b.onclick = function () { tapSound(); open(b.dataset.r); }; });
  }
  var back = null;
  function open(id, isin, bk) { if (typeof AL !== "undefined") AL.off(); if (typeof TP !== "undefined") TP.off();
    back = bk || null;
    var m = reports().filter(function (x) { return x.id === id; })[0]; if (!m) { home(); return; }
    if (!LOCK.unlocked()) { LOCK.askPass(function () { open(id, isin); }); return; }
    body().innerHTML = '<div class="dtLoad"><div class="spin"></div><p class="muted">Opening the report…</p></div>';
    load(m).then(function (d) { R = d; meta = m; if (isin && d.all[isin]) company(isin); else report(); })
      .catch(function (e) { body().innerHTML = '<div class="scroll lnScroll"><button class="btn" id="rpBk">' + icon("back") + 'Reports</button><div class="card" style="margin-top:16px"><b>Could not open.</b><p class="muted">' + esc(e.message) + "</p></div></div>"; $("#rpBk").onclick = home; });
  }
  /* ---------- Report page ---------- */
  function pillarBars(c) { var P = c.pillars.slice(); if (c.fin) P.splice(2, 0, null); // finance: no cash pillar — keep the 5 slots lined up
    return '<span class="rpPB">' + P.map(function (p) { if (!p) return '<span class="na" title="Cash pillar does not apply to banks & finance"></span>'; return '<span title="' + esc(p.n) + " " + p.s + '"><i style="height:' + Math.max(6, p.s) + '%" class="' + (p.s >= 70 ? "hi" : p.s >= 45 ? "mid" : "lo") + '"></i></span>'; }).join("") + "</span>"; }
  function report() {
    view = "report"; if (S.conf && S.conf !== "High") S.conf = ""; var st = R.stats, total = R.universe;
    var fun = [["Screened", total, "All companies in the list"], ["Removed", st.removed, "Failed a hard safety rule"], ["Too new", st.new, "Under 3 years of results"], ["Clean", st.clean, "Passed every rule"], ["Picked", st.picked, "Score " + R.pass + "+ with strong growth & quality"]];
    var h = '<div class="scroll rpWrap"><div class="coHdr"><button class="btn" id="rpBk">' + icon("back") + 'Reports</button></div>' +
      '<header class="rpHero"><div class="rpHeroGlow"></div><span class="rpKick">' + icon("star") + "Research report</span><h1>" + esc(R.title) + "</h1><p>" + esc(R.sub) + '</p><small>Report date ' + esc(R.date) + " · Screener data of " + esc(R.date) + " · latest results: Sep 2026 quarter · " + total + " companies checked</small></header>";
    h += '<div class="rpFunnel">' + fun.map(function (f, i) { return '<div class="rpF' + (i === 4 ? " last" : "") + '"><b>' + f[1] + "</b><span>" + f[0] + "</span><small>" + f[2] + '</small><i style="width:' + Math.max(4, 100 * f[1] / total) + '%"></i></div>'; }).join("") + "</div>";
    h += '<div class="rpSecs">' + R.sectors.filter(function (s) { return s.n; }).sort(function (a, b) { return b.n - a.n; }).map(function (s) { return '<button class="rpSecC' + (S.sec === s.id ? " on" : "") + '" data-sec="' + s.id + '">' + icon(s.icon) + esc(s.name) + "<b>" + s.n + "</b></button>"; }).join("") + "</div>";
    h += '<div class="rpBar"><div class="seg rpSeg">' + [["", "All"], ["High", "High confidence"]].map(function (x) { return '<button data-cf="' + x[0] + '" class="' + (S.conf === x[0] ? "on" : "") + '">' + x[1] + "</button>"; }).join("") + '</div><span style="flex:1"></span><select id="rpSort" class="dtIn">' +
      [["rank", "Sort: rank"], ["mcap", "Sort: smallest first"], ["pe", "Sort: lowest P/E"], ["growth", "Sort: fastest sales growth"]].map(function (x) { return '<option value="' + x[0] + '"' + (S.sort === x[0] ? " selected" : "") + ">" + x[1] + "</option>"; }).join("") + "</select></div>";
    h += '<div id="rpRows" class="rpRows"></div>';
    h += section("near", "Close behind", "Clean companies that scored just under the cut (" + (R.pass - 5) + "–" + (R.pass - 0.1) + "). Worth a look next quarter.");
    h += section("new", "Too new to judge", "Strong numbers but fewer than 3 years of annual results — not ranked.");
    h += '<h2 class="rpH2">Strong growth, but removed</h2><p class="muted small">Fast growers that failed a safety rule. This is why they are not in the list.</p><div class="rpLeft">' + R.left.map(function (c) { return '<div><b>' + esc(c.n) + '</b><small>' + esc(c.ind) + "</small><p>" + c.why.map(esc).join(" · ") + "</p></div>"; }).join("") + "</div>";
    h += method();
    h += '<p class="small muted coFoot">Made by a scoring program from Screener.in numbers downloaded on ' + esc(R.date) + ". Every sentence about a company is generated from its numbers. This is a research shortlist to study further with annual reports and concall transcripts — not a recommendation to buy or sell. Share prices can fall even when companies do well.</p></div>";
    body().innerHTML = h;
    $("#rpBk").onclick = function () { tapSound(); home(); };
    $$("[data-cf]", body()).forEach(function (b) { b.onclick = function () { S.conf = b.dataset.cf; $$("[data-cf]", body()).forEach(function (x) { x.classList.toggle("on", x === b); }); rows(); }; });
    $$("[data-sec]", body()).forEach(function (b) { b.onclick = function () { S.sec = S.sec === b.dataset.sec ? "" : b.dataset.sec; $$("[data-sec]", body()).forEach(function (x) { x.classList.toggle("on", x.dataset.sec === S.sec); }); rows(); }; });
    $("#rpSort").onchange = function () { S.sort = this.value; rows(); };
    $$(".rpMini [data-c]", body()).forEach(function (b) { b.onclick = function () { tapSound(); company(b.dataset.c); }; });
    rows();
  }
  function section(k, t, sub) { if (!R[k].length) return ""; return '<h2 class="rpH2">' + t + '</h2><p class="muted small">' + sub + '</p><div class="rpMini">' + R[k].map(function (c) { return '<button data-c="' + c.i + '"' + wlA(c.n, c.nse, c.i, c.bse) + '>' + ring(c.score) + "<span><b>" + esc(c.n) + "</b><small>" + esc(c.ind) + "</small></span></button>"; }).join("") + "</div>"; }
  function rows() {
    var L = R.picks.filter(function (c) { return (!S.conf || c.conf === S.conf) && (!S.sec || c.s === S.sec); });
    var by = { rank: function (a, b) { return a.rank - b.rank; }, mcap: function (a, b) { return (a.k.mcap || 0) - (b.k.mcap || 0); }, pe: function (a, b) { return (a.k.pe || 1e9) - (b.k.pe || 1e9); }, growth: function (a, b) { return (b.k.sg3 || -1e9) - (a.k.sg3 || -1e9); } };
    L = L.slice().sort(by[S.sort]);
    $("#rpRows").innerHTML = '<div class="rpHead"><span>#</span><span>Company</span><span>Score</span><span class="rpPBh">Growth · Quality · Cash · Value · Owners</span><span>Market cap</span><span>P/E</span><span>ROCE / ROE</span><span>Sales 3Y</span><span>Sales 12M</span><span>Confidence</span></div>' +
      L.map(function (c) { var k = c.k; return '<button class="rpRow" data-c="' + c.i + '"' + wlA(c.n, c.nse, c.i, c.bse) + '><span class="rpRk">' + c.rank + '</span><span class="rpNm"><b>' + esc(c.n) + "</b><small>" + esc(c.ind) + " · " + esc(sec(c.s).name) + "</small></span>" + ring(c.score) + pillarBars(c) +
        '<span class="rpVals"><span data-l="Mcap">₹' + fmt(k.mcap, 0) + "<small> Cr</small></span><span data-l=\"P/E\">" + fmt(k.pe, 1) + '</span><span data-l="' + (c.fin ? "ROE" : "ROCE") + '">' + pct(c.fin ? k.roe : k.roce) + '</span><span data-l="Sales 3Y" class="' + cls(k.sg3) + '">' + sg(k.sg3) + '</span><span data-l="Sales 12M" class="' + cls(k.ttm_sg) + '">' + sg(k.ttm_sg) + '</span><span><span class="rpCf ' + c.conf + '">' + c.conf + "</span>" + (c.risks.length ? '<small class="rpRisk">' + c.risks.length + " to check</small>" : "") + "</span></span></button>"; }).join("") +
      (L.length ? "" : '<div class="card" style="margin-top:10px">No company matches these filters.</div>');
    $$("#rpRows [data-c]").forEach(function (b) { b.onclick = function () { tapSound(); company(b.dataset.c); }; });
  }
  function method() {
    function blk(t, M) { return '<div class="rpM"><h4>' + t + "</h4>" + M.map(function (p) { return '<div class="rpMP"><b>' + esc(p[0]) + " <em>" + p[1] + " points</em></b><ul>" + p[2].map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul></div>"; }).join("") + "</div>"; }
    return '<h2 class="rpH2">How this report was made</h2><div class="rpMeth"><ol class="rpSteps"><li><b>Remove the dirty ones.</b> Out if any of these is true: a loss in the latest year or last 12 months · promoters pledged over 25% · no operating cash over the last 3–5 years despite profits · debt over 1.5× equity · interest cover under 2× · over half of profit before tax from other income · sales shrinking · ROCE under 8%. Banks & finance: loss, pledge over 25%, ROE under 8%.</li>' +
      '<li><b>Set aside the too-new.</b> Under 3 years of annual results can’t show a track record.</li><li><b>Score the rest, 0–100.</b> Every measure is a percentile against all companies of the same type in this list — 80 means better than 80% of them. A missing number counts as below average, never a free pass. Banks & finance companies use their own measures.</li>' +
      "<li><b>Pick.</b> Every clean company with a total score of " + R.pass + "+ AND Growth and Quality both above the middle. No limit on the count or per sector.</li><li><b>Confidence.</b> High = 7+ years of history, steady sales growth, profit turning into cash, at most 1 point to check. Low = short history, 3+ points to check, weak cash, or very thin trading.</li></ol>" +
      '<div class="rpMs">' + blk("Most companies", R.method.nonfin) + blk("Banks & finance", R.method.fin) + "</div></div>";
  }
  /* ---------- Company summary ---------- */
  function company(isin) {
    var c = R.all[isin]; if (!c) { report(); return; }
    view = "co"; S.co = isin; var k = c.k, list = c.list === "picks" ? R.picks : R[c.list], pos = list.indexOf(c);
    var compId = R.companies, scr = "https://www.screener.in/company/" + encodeURIComponent(c.nse || c.bse) + "/consolidated/";
    var kp = [["Market cap", "₹" + fmt(k.mcap, 0) + " Cr"], ["Price", "₹" + fmt(k.price)], ["P/E", fmt(k.pe, 1), "Industry " + fmt(k.ipe, 1)], ["PEG", isN(k.peg) ? k.peg.toFixed(2) : "–", "P/E ÷ profit growth"],
      [c.fin ? "ROE" : "ROCE", pct(c.fin ? k.roe : k.roce, 1), c.fin ? "ROA " + pct(k.roa, 1) : "3Y avg " + pct(k.roce3, 0)], [c.fin ? "Profit growth 12M" : "Debt / equity", c.fin ? sg(k.ttm_pg) : fmt(k.de, 2)],
      ["Sales growth 3Y", sg(k.sg3), "CAGR"], ["Sales growth 12M", sg(k.ttm_sg), "last 4 qtrs vs 4 before"], ["Profit growth 12M", sg(k.ttm_pg)], [c.fin ? "Promoter" : "Cash ÷ profit, 5Y", c.fin ? pct(k.prom, 1) : (isN(k.conv) ? Math.round(100 * k.conv) + "%" : "–")],
      ["Promoter holding", pct(k.prom, 1), isN(k.pledge) && k.pledge > 0 ? pct(k.pledge, 1) + " pledged" : "No pledge"], ["FII + DII", pct(k.inst, 1), "lower = less discovered"]];
    var h = '<div class="scroll rpWrap"><div class="coHdr"><button class="btn" id="rpBk">' + icon("back") + 'Report</button>' + (c.list === "picks" ? '<span class="coPos">Rank ' + c.rank + " of " + R.picks.length + "</span>" : '<span class="coPos">' + (c.list === "near" ? "Close behind" : "Too new to judge") + "</span>") +
      '<button class="iconbtn" id="rpPrev" aria-label="Previous">' + icon("back") + '</button><button class="iconbtn coNext" id="rpNext" aria-label="Next">' + icon("back") + '</button><span style="flex:1"></span>' + WL.btn(c.n, c.nse, c.i, c.bse) + '<a class="btn" href="' + scr + '" target="_blank" rel="noopener">' + icon("share") + "Screener ↗</a>" +
      '<button class="btn acc" id="rpFull">' + icon("building") + "Full company page</button></div>";
    h += '<header class="rpCoHero">' + ring(c.score, 1) + '<div><span class="rpCf ' + c.conf + '">' + c.conf + " confidence</span><h1>" + esc(c.f) + '</h1><p class="muted">' + esc(c.n) + (c.nse ? " · NSE: " + esc(c.nse) : "") + (c.bse ? " · BSE: " + esc(c.bse) : "") + " · " + esc(sec(c.s).name) + "</p><p class=\"rpStory\">" + esc(c.story) + "</p></div></header>";
    h += '<div class="coKP rpKP">' + kp.map(function (x) { return '<div><span>' + x[0] + "</span><b>" + x[1] + "</b>" + (x[2] ? "<small>" + esc(x[2]) + "</small>" : "") + "</div>"; }).join("") + "</div>";
    h += '<div class="rpCols"><div class="rpCard good"><h3>' + icon("check") + "Why it made the list</h3><ul>" + c.why.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul></div>" +
      '<div class="rpCard warn"><h3>' + icon("warn") + "Risks to check</h3>" + (c.risks.length ? "<ul>" + c.risks.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>" : '<p class="muted">No warning signs in the numbers. Still read the annual report.</p>') + "</div></div>";
    h += '<div class="rpCard ask"><h3>' + icon("note") + "Ask in the annual report & concall transcripts</h3><ol>" + c.verify.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ol></div>";
    h += '<h2 class="rpH2">Score breakdown</h2><p class="muted small">Each bar = percentile vs all ' + (c.fin ? "banks & finance companies" : "non-finance companies") + ' in the list (100 = best). Grey = number not available (counted as below average).</p><div class="rpPil">' +
      c.pillars.map(function (p) { return '<div class="rpPi"><div class="rpPiH"><b>' + esc(p.n) + '</b><span>' + p.w + ' points · <em>' + p.s + "</em>/100</span></div>" + p.items.map(function (it) { return '<div class="rpIt"><span>' + esc(it.l) + '</span><span class="rpIb"><i class="' + (it.r == null ? "na" : it.r >= 70 ? "hi" : it.r >= 45 ? "mid" : "lo") + '" style="width:' + (it.r == null ? 35 : Math.max(3, it.r)) + '%"></i></span><em>' + (it.r == null ? "n/a" : it.r) + "</em></div>"; }).join("") + "</div>"; }).join("") + "</div>";
    h += '<p class="small muted coFoot">Generated from Screener.in numbers of ' + esc(R.date) + ". Not a recommendation to buy or sell — study the annual report and concalls first.</p></div>";
    body().innerHTML = h; body().firstChild.scrollTop = 0;
    DP.attach(body().firstChild, c.i);
    if (back) $("#rpBk").innerHTML = icon("back") + esc(back.label);
    $("#rpBk").onclick = function () { tapSound(); if (back) { var b = back; back = null; view = "off"; b.fn(); } else report(); };
    $("#rpPrev").onclick = function () { tapSound(); company(list[(pos - 1 + list.length) % list.length].i); };
    $("#rpNext").onclick = function () { tapSound(); company(list[(pos + 1) % list.length].i); };
    $("#rpFull").onclick = function () { tapSound(); view = "off"; CO.open(compId, c.i); };
  }
  function render() { if (view === "co" && R && S.co) company(S.co); else if (view === "report" && R) report(); else home(); }
  function data(id) { var m = reports().filter(function (x) { return x.id === id; })[0]; return m ? load(m) : Promise.reject(); }
  return { home: home, open: open, render: render, data: data, active: function () { return view !== "off"; }, off: function () { view = "off"; } };
})();
