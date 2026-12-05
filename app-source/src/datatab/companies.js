/* ================= COMPANIES (Data tab card) =================
   Sector tiles -> sector list -> professional company page, built from each company's Screener Excel
   (10 years P&L / balance sheet / cash flow + 10 quarters) joined with its Screener table row.
   Data: locked file made by scripts/data/mkcompanies.py. Every number shown is either Screener's own
   or calculated here with the formula written next to it. */
var CO = (function () {
  var cache = {}, ds = null, meta = null, view = "sectors", S = { sec: null, ind: "", sort: "mc", desc: true, q: "", co: null };
  var body = function () { return $("#dataBody"); };
  /* ---------- number helpers ---------- */
  function isN(v) { return typeof v === "number" && isFinite(v); }
  function f0(v) { return Math.round(v).toLocaleString("en-IN"); }
  function fmt(v, dp) { if (!isN(v)) return "–"; var a = Math.abs(v); if (dp == null) dp = a >= 1000 ? 0 : a >= 100 ? 1 : 2; return a >= 1000 ? f0(v) : (+v.toFixed(dp)).toLocaleString("en-IN", { maximumFractionDigits: dp }); }
  function pct(v, dp) { return isN(v) ? fmt(v, dp == null ? 1 : dp) + "%" : "–"; }
  function cls(v) { return isN(v) ? (v > 0 ? "pos" : v < 0 ? "neg" : "") : ""; }
  function cr(v) { return isN(v) ? (v < 0 ? "−₹" : "₹") + fmt(Math.abs(v)) + " Cr" : "–"; }
  function rs(v) { return isN(v) ? (v < 0 ? "−₹" : "₹") + fmt(Math.abs(v), 0) : "–"; }
  function money(v) { if (!isN(v)) return "–"; var a = Math.abs(v), t = a >= 100 ? f0(a) : a.toLocaleString("en-IN", { minimumFractionDigits: 1, maximumFractionDigits: 1 }); return (v < 0 ? "−" : "") + t; }
  function div(a, b) { return isN(a) && isN(b) && b !== 0 ? a / b : null; }
  function cagr(arr, n) { var L = arr.length - 1, s = L - n; if (s < 0) return null; var a = arr[s], b = arr[L]; if (!isN(a) || !isN(b) || a <= 0 || b <= 0) return null; return (Math.pow(b / a, 1 / n) - 1) * 100; }
  function median(xs) { xs = xs.filter(isN).sort(function (a, b) { return a - b; }); if (!xs.length) return null; var m = xs.length >> 1; return xs.length % 2 ? xs[m] : (xs[m - 1] + xs[m]) / 2; }
  function sum(xs) { var s = 0, n = 0; xs.forEach(function (v) { if (isN(v)) { s += v; n++; } }); return n ? s : null; }
  function T(c, name) { var i = ds.snap.indexOf(name); return i < 0 ? null : c.t[i]; }
  function secOf(id) { return ds.sectors.filter(function (s) { return s.id === id; })[0]; }
  function isFin(c) { return c.s === "fin"; }
  /* ---------- load ---------- */
  function load(m) {
    if (cache[m.id]) return Promise.resolve(cache[m.id]);
    return fetch(m.file).then(function (r) { if (!r.ok) throw new Error("Could not download the data file"); return r.arrayBuffer(); })
      .then(LOCK.open).then(function (z) { return new Response(new Blob([z]).stream().pipeThrough(new DecompressionStream("gzip"))).text(); })
      .then(function (t) { var d = JSON.parse(t); d.by = {}; d.cos.forEach(function (c) { d.by[c.i] = c; calc(c); }); cache[m.id] = d; return d; });
  }
  var back = null;
  function open(id, isin, bk) {
    back = bk || null;
    if (typeof RP !== "undefined") RP.off(); if (typeof AL !== "undefined") AL.off(); if (typeof TP !== "undefined") TP.off();
    var m = (window.SC_DATASETS || []).filter(function (x) { return x.id === id; })[0]; if (!m) { DT.home(); return; }
    if (!LOCK.unlocked()) { LOCK.askPass(function () { open(id, isin); }); return; }
    body().innerHTML = '<div class="dtLoad"><div class="spin"></div><p class="muted">Opening ' + esc(m.title) + "…</p></div>";
    load(m).then(function (d) { ds = d; meta = m; if (isin && d.by[isin]) company(isin); else sectors(); })
      .catch(function (e) { body().innerHTML = '<div class="scroll lnScroll"><button class="btn" id="coBk">' + icon("back") + 'Data</button><div class="card" style="margin-top:16px"><b>Could not open.</b><p class="muted">' + esc(e.message) + "</p></div></div>"; $("#coBk").onclick = DT.home; });
  }
  /* ---------- per-company calculations (done once) ---------- */
  function calc(c) {
    var y = c.y, b = c.b, n = y.d.length, bi = {}; b.d.forEach(function (d, i) { bi[d] = i; });
    var B = function (k, i) { var j = bi[y.d[i]]; return j == null ? null : b[k][j]; };
    var K = c.k = { opm: [], npm: [], roce: [], roe: [], de: [], dd: [], it: [], at: [], ic: [], eps: [], pe: [], dp: [], sg: [], pg: [], rm: [], emp: [], taxr: [] };
    for (var i = 0; i < n; i++) {
      var s = y.sales[i], eq = (B("eq", i) || 0) + (B("res", i) || 0), ebit = isN(y.pbt[i]) ? y.pbt[i] + (y.int[i] || 0) : null;
      var ce = B("eq", i) == null ? null : eq + (B("bor", i) || 0), cePrev = i > 0 && B("eq", i - 1) != null ? (B("eq", i - 1) || 0) + (B("res", i - 1) || 0) + (B("bor", i - 1) || 0) : null;
      K.opm.push(div(y.op[i], s) == null ? null : 100 * y.op[i] / s);
      K.npm.push(div(y.np[i], s) == null ? null : 100 * y.np[i] / s);
      K.roce.push(isN(ebit) && isN(ce) && isN(cePrev) && ce + cePrev > 0 ? 100 * ebit / ((ce + cePrev) / 2) : null);
      K.roe.push(isN(y.np[i]) && eq > 0 && B("eq", i) != null ? 100 * y.np[i] / eq : null);
      K.de.push(B("eq", i) != null && eq > 0 ? (B("bor", i) || 0) / eq : null);
      K.dd.push(isN(B("rec", i)) && s > 0 ? 365 * B("rec", i) / s : null);
      K.it.push(isN(B("invn", i)) && B("invn", i) > 0 && s > 0 ? s / B("invn", i) : null);
      K.at.push(isN(B("tot", i)) && B("tot", i) > 0 && isN(s) ? s / B("tot", i) : null);
      K.ic.push(isN(ebit) && y.int[i] > 0 ? ebit / y.int[i] : null);
      var sh = B("sh", i), eps = isN(y.np[i]) && sh > 0 ? y.np[i] * 1e7 / sh : null; K.eps.push(eps);
      K.pe.push(isN(y.price[i]) && eps > 0 ? y.price[i] / eps : null);
      K.dp.push(isN(y.div[i]) && y.np[i] > 0 ? 100 * y.div[i] / y.np[i] : null);
      K.sg.push(i > 0 && y.sales[i - 1] > 0 && isN(s) ? 100 * (s / y.sales[i - 1] - 1) : null);
      K.pg.push(i > 0 && y.np[i - 1] > 0 && isN(y.np[i]) ? 100 * (y.np[i] / y.np[i - 1] - 1) : null);
      K.rm.push(isN(y.rm[i]) && s > 0 ? 100 * y.rm[i] / s : null);
      K.emp.push(isN(y.emp[i]) && s > 0 ? 100 * y.emp[i] / s : null);
      K.taxr.push(isN(y.tax[i]) && y.pbt[i] > 0 ? 100 * y.tax[i] / y.pbt[i] : null);
    }
    var q = c.q; c.kq = { opm: q.d.map(function (_, i) { return div(q.op[i], q.sales[i]) == null ? null : 100 * q.op[i] / q.sales[i]; }),
      yoy: q.d.map(function (_, i) { return i >= 4 && q.sales[i - 4] > 0 && isN(q.sales[i]) ? 100 * (q.sales[i] / q.sales[i - 4] - 1) : null; }),
      pyoy: q.d.map(function (_, i) { return i >= 4 && q.np[i - 4] > 0 && isN(q.np[i]) ? 100 * (q.np[i] / q.np[i - 4] - 1) : null; }) };
    var cf = c.c; c.kc = { conv: cf.d.map(function (d, i) { var j = y.d.indexOf(d); return j >= 0 && y.np[j] > 0 && isN(cf.cfo[i]) ? cf.cfo[i] / y.np[j] : null; }) };
  }
  /* ---------- tiny SVG charts (one series each, one axis) ---------- */
  function bars(vals, labels, o) {
    o = o || {}; var W = 520, H = 170, P = { l: 6, r: 6, t: 22, b: 22 }, n = vals.length; if (!n) return '<p class="muted small">No data</p>';
    var nums = vals.filter(isN), mx = Math.max(0, Math.max.apply(null, nums.concat([0]))), mn = Math.min(0, Math.min.apply(null, nums.concat([0])));
    if (mx === mn) mx = mn + 1; var ih = H - P.t - P.b, y = function (v) { return P.t + ih * (mx - v) / (mx - mn); }, bw = (W - P.l - P.r) / n, g = Math.max(2, bw * 0.28);
    var h = '<svg class="coChart" viewBox="0 0 ' + W + " " + H + '" preserveAspectRatio="none" role="img">';
    h += '<line x1="0" x2="' + W + '" y1="' + y(0) + '" y2="' + y(0) + '" class="coAxis"/>';
    vals.forEach(function (v, i) {
      var x = P.l + i * bw + g / 2, w = bw - g; if (!isN(v)) return;
      var y0 = y(0), y1 = y(v), top = Math.min(y0, y1), hh = Math.max(1, Math.abs(y1 - y0)), r = Math.min(4, w / 2, hh);
      var neg = v < 0, path = neg ? "M" + x + "," + top + "h" + w + "v" + (hh - r) + "q0," + r + " -" + r + "," + r + "h-" + (w - 2 * r) + "q-" + r + ",0 -" + r + ",-" + r + "z"
        : "M" + x + "," + (top + hh) + "v-" + (hh - r) + "q0,-" + r + " " + r + ",-" + r + "h" + (w - 2 * r) + "q" + r + ",0 " + r + "," + r + "v" + (hh - r) + "z";
      h += '<path d="' + path + '" class="' + (neg ? "coNeg" : i === n - 1 ? "coBarL" : "coBar") + '"><title>' + esc(labels[i]) + ": " + (o.pct ? pct(v) : fmt(v)) + "</title></path>";
      h += '<rect x="' + (P.l + i * bw) + '" y="0" width="' + bw + '" height="' + H + '" fill="transparent" data-tip="' + esc(labels[i] + ": " + (o.pct ? pct(v) : (o.cr ? cr(v) : fmt(v)))) + '"/>';
    });
    var last = vals[n - 1]; if (isN(last)) h += '<text x="' + (P.l + (n - 0.5) * bw) + '" y="' + Math.max(12, Math.min(y(last), y(0)) - 6) + '" class="coLbl" text-anchor="middle">' + (o.pct ? pct(last, 0) : fmt(last, 0)) + "</text>";
    [0, n - 1].forEach(function (i) { h += '<text x="' + (P.l + (i + 0.5) * bw) + '" y="' + (H - 6) + '" class="coTick" text-anchor="middle">' + esc(labels[i]) + "</text>"; });
    return h + "</svg>";
  }
  function line(vals, labels) {
    var W = 520, H = 170, P = { l: 10, r: 10, t: 22, b: 22 }, n = vals.length, nums = vals.filter(isN); if (nums.length < 2) return '<p class="muted small">Not enough data</p>';
    var mx = Math.max.apply(null, nums), mn = Math.min.apply(null, nums.concat([0])); if (mx === mn) mx = mn + 1; mx += (mx - mn) * 0.1;
    var ih = H - P.t - P.b, X = function (i) { return P.l + (W - P.l - P.r) * (n === 1 ? 0.5 : i / (n - 1)); }, Y = function (v) { return P.t + ih * (mx - v) / (mx - mn); };
    var d = "", h = '<svg class="coChart" viewBox="0 0 ' + W + " " + H + '" preserveAspectRatio="none" role="img"><line x1="0" x2="' + W + '" y1="' + Y(0) + '" y2="' + Y(0) + '" class="coAxis"/>';
    vals.forEach(function (v, i) { if (isN(v)) d += (d ? "L" : "M") + X(i).toFixed(1) + "," + Y(v).toFixed(1); });
    h += '<path d="' + d + '" class="coLine" vector-effect="non-scaling-stroke"/>';
    vals.forEach(function (v, i) { if (isN(v)) h += '<circle cx="' + X(i) + '" cy="' + Y(v) + '" r="' + (i === n - 1 ? 5 : 3) + '" class="coDot"/><rect x="' + (X(i) - (W / n) / 2) + '" y="0" width="' + W / n + '" height="' + H + '" fill="transparent" data-tip="' + esc(labels[i] + ": " + pct(v)) + '"/>'; });
    var last = vals[n - 1]; if (isN(last)) h += '<text x="' + (X(n - 1) - 4) + '" y="' + (Y(last) - 10) + '" class="coLbl" text-anchor="end">' + pct(last, 1) + "</text>";
    [0, n - 1].forEach(function (i) { h += '<text x="' + X(i) + '" y="' + (H - 6) + '" class="coTick" text-anchor="' + (i ? "end" : "start") + '">' + esc(labels[i]) + "</text>"; });
    return h + "</svg>";
  }
  function spark(vals) {
    var nums = vals.filter(isN); if (nums.length < 2) return '<span class="coSpk"></span>';
    var mx = Math.max.apply(null, nums), mn = Math.min.apply(null, nums), W = 84, H = 26, n = vals.length, d = "";
    vals.forEach(function (v, i) { if (isN(v)) d += (d ? "L" : "M") + (2 + (W - 4) * i / (n - 1)).toFixed(1) + "," + (3 + (H - 6) * (mx === mn ? 0.5 : (mx - v) / (mx - mn))).toFixed(1); });
    var up = vals[n - 1] >= nums[0];
    return '<svg class="coSpk ' + (up ? "up" : "dn") + '" viewBox="0 0 ' + W + " " + H + '"><path d="' + d + '"/></svg>';
  }
  function tips(root) {
    var tip = document.createElement("div"); tip.className = "coTip hide"; root.appendChild(tip);
    $$("[data-tip]", root).forEach(function (r) {
      function show(e) { var b = root.getBoundingClientRect(); tip.textContent = r.dataset.tip; tip.classList.remove("hide"); var x = (e.clientX || (e.touches && e.touches[0].clientX) || b.left) - b.left; tip.style.left = Math.max(8, Math.min(b.width - tip.offsetWidth - 8, x - tip.offsetWidth / 2)) + "px"; }
      r.addEventListener("pointerenter", show); r.addEventListener("pointerdown", show); r.addEventListener("pointerleave", function () { tip.classList.add("hide"); });
    });
  }
  /* ---------- Screen 1: sector tiles ---------- */
  function sectors() {
    view = "sectors"; S.sec = null;
    var cos = ds.cos, all = cos.length;
    var h = '<div class="scroll coWrap"><div class="coTop"><button class="btn" id="coBk">' + icon("back") + 'Data</button><div class="coTT"><h1>Companies</h1><p class="muted">' + esc(ds.source) + " · " + all + " companies · " + esc(ds.quarter) + " · downloaded " + esc(ds.date) + '</p></div>' +
      '<div class="coFind"><input id="coQ" class="dtIn" type="search" placeholder="Find any company…" autocomplete="off"><div id="coQR" class="coQR hide"></div></div></div>';
    h += '<div class="coSecs">' + ds.sectors.filter(function (s) { return s.count; }).map(function (s) {
      var list = cos.filter(function (c) { return c.s === s.id; }), r = median(list.map(function (c) { return T(c, isFin(c) ? "Return on equity" : "Return on capital employed"); })),
        g = median(list.map(function (c) { return T(c, "Sales growth 3Years"); })), mc = sum(list.map(function (c) { return T(c, "Market Capitalization"); }));
      return '<button class="coSec" data-sec="' + s.id + '"><span class="coSI">' + icon(s.icon) + '</span><span class="coSN"><b>' + esc(s.name) + "</b><small>" + s.count + " companies · " + cr(mc) + '</small></span>' +
        '<span class="coSK"><span><i>' + (s.id === "fin" ? "Median ROE" : "Median ROCE") + "</i><b>" + pct(r, 0) + '</b></span><span><i>Median sales growth 3Y</i><b>' + pct(g, 0) + "</b></span></span>" +
        '<span class="coSB"><i style="width:' + Math.max(3, 100 * s.count / Math.max.apply(null, ds.sectors.map(function (x) { return x.count; }))) + '%"></i></span></button>';
    }).join("") + "</div>";
    h += '<p class="small muted coFoot">Sectors group Screener’s industry groups into 16 big families. Medians use Screener’s latest ROCE/ROE and 3-year sales growth. Facts only — not advice.</p></div>';
    body().innerHTML = h;
    $("#coBk").onclick = function () { tapSound(); DT.home(); };
    $$("[data-sec]", body()).forEach(function (b) { b.onclick = function () { tapSound(); S.ind = ""; sector(b.dataset.sec); }; });
    finder($("#coQ"), $("#coQR"));
  }
  function finder(inp, out) {
    inp.oninput = function () { var q = inp.value.trim().toLowerCase(); if (!q) { out.classList.add("hide"); return; }
      var r = ds.cos.filter(function (c) { return (c.n + " " + c.f + " " + c.nse + " " + c.bse).toLowerCase().indexOf(q) >= 0; }).slice(0, 12);
      out.innerHTML = r.length ? r.map(function (c) { return '<button data-c="' + c.i + '"' + wlA(c.n, c.nse, c.i, c.bse) + '><b>' + esc(c.n) + "</b><small>" + esc(c.nse || "BSE " + c.bse) + " · " + esc(secOf(c.s).name) + "</small></button>"; }).join("") : '<p class="muted small" style="padding:10px">No match</p>';
      out.classList.remove("hide"); $$("[data-c]", out).forEach(function (b) { b.onclick = function () { tapSound(); company(b.dataset.c); }; }); };
  }
  /* ---------- Screen 2: one sector ---------- */
  var COLS = [["mc", "Market cap", "Market Capitalization", "cr"], ["pe", "P/E", "Price to Earning", ""], ["roce", "ROCE", "Return on capital employed", "%"], ["roe", "ROE", "Return on equity", "%"],
    ["sg", "Sales growth 3Y", "Sales growth 3Years", "%c"], ["pg", "Profit growth 3Y", "Profit growth 3Years", "%c"], ["qs", "Latest qtr sales YoY", "YOY Quarterly sales growth", "%c"], ["de", "Debt / equity", "Debt to equity", ""], ["pr", "Promoter", "Promoter holding", "%"]];
  function sector(id) {
    view = "sector"; S.sec = id; var sc = secOf(id), list = ds.cos.filter(function (c) { return c.s === id; });
    var inds = {}; list.forEach(function (c) { inds[c.ind || c.ig || "Other"] = (inds[c.ind || c.ig || "Other"] || 0) + 1; });
    var kp = [["Companies", list.length], ["Total market cap", cr(sum(list.map(function (c) { return T(c, "Market Capitalization"); })))],
      [id === "fin" ? "Median ROE" : "Median ROCE", pct(median(list.map(function (c) { return T(c, id === "fin" ? "Return on equity" : "Return on capital employed"); })), 1)],
      ["Median sales growth 3Y", pct(median(list.map(function (c) { return T(c, "Sales growth 3Years"); })), 1)], ["Median P/E", fmt(median(list.map(function (c) { return T(c, "Price to Earning"); })), 1)]];
    body().innerHTML = '<div class="coWrap2"><div class="coTop"><button class="btn" id="coBk">' + icon("back") + 'Sectors</button><span class="coSI sm">' + icon(sc.icon) + '</span><div class="coTT"><h1>' + esc(sc.name) + '</h1><p class="muted">' + esc(ds.source) + " · " + esc(ds.quarter) + '</p></div>' +
      '<div class="coFind"><input id="coQ" class="dtIn" type="search" placeholder="Find in this sector…" autocomplete="off" value="' + esc(S.q) + '"></div></div>' +
      '<div class="coKpis">' + kp.map(function (k) { return '<div><span>' + k[0] + "</span><b>" + k[1] + "</b></div>"; }).join("") + "</div>" +
      '<div class="dtSub coInd"><button data-ind="" class="' + (!S.ind ? "on" : "") + '">All <small>' + list.length + "</small></button>" + Object.keys(inds).sort(function (a, b) { return inds[b] - inds[a]; }).map(function (k) { return '<button data-ind="' + esc(k) + '" class="' + (S.ind === k ? "on" : "") + '">' + esc(k) + " <small>" + inds[k] + "</small></button>"; }).join("") + "</div>" +
      '<div class="dtTbl coList" id="coList"></div></div>';
    $("#coBk").onclick = function () { tapSound(); S.q = ""; sectors(); };
    $$("[data-ind]", body()).forEach(function (b) { b.onclick = function () { S.ind = b.dataset.ind; $$("[data-ind]", body()).forEach(function (x) { x.classList.toggle("on", x === b); }); rows(list); }; });
    var qt; $("#coQ").oninput = function () { var v = this.value; clearTimeout(qt); qt = setTimeout(function () { S.q = v; rows(list); }, 120); };
    rows(list);
  }
  function rows(list) {
    var q = S.q.trim().toLowerCase();
    var L = list.filter(function (c) { return (!S.ind || (c.ind || c.ig || "Other") === S.ind) && (!q || (c.n + " " + c.f + " " + c.nse).toLowerCase().indexOf(q) >= 0); });
    var col = COLS.filter(function (x) { return x[0] === S.sort; })[0], d = S.desc ? -1 : 1;
    L.sort(function (a, b) { if (S.sort === "name") return d * a.n.localeCompare(b.n); var x = T(a, col[2]), y = T(b, col[2]); if (!isN(x) && !isN(y)) return 0; if (!isN(x)) return 1; if (!isN(y)) return -1; return d * (x - y); });
    var ar = function (k) { return S.sort === k ? (S.desc ? " ↓" : " ↑") : ""; };
    var h = '<table><thead><tr><th class="dtNo">#</th><th class="dtNm" data-s="name">Company' + ar("name") + '</th><th class="coSpH">Sales, 10 yrs</th>' + COLS.map(function (x) { return '<th data-s="' + x[0] + '">' + x[1] + (x[3] === "cr" ? " ₹ Cr" : "") + ar(x[0]) + "</th>"; }).join("") + "</tr></thead><tbody>";
    h += L.map(function (c, i) { return '<tr data-c="' + c.i + '"' + wlA(c.n, c.nse, c.i, c.bse) + '><td class="dtNo">' + (i + 1) + '</td><td class="dtNm"><b>' + esc(c.n) + "</b><small>" + esc(c.ind || c.ig) + '</small></td><td class="coSpC">' + spark(c.y.sales) + "</td>" +
      COLS.map(function (x) { var v = T(c, x[2]); return "<td" + (x[3] === "%c" ? ' class="' + cls(v) + '"' : "") + ">" + (x[3] === "cr" ? fmt(v, 0) : x[3].charAt(0) === "%" ? pct(v) : fmt(v)) + "</td>"; }).join("") + "</tr>"; }).join("");
    $("#coList").innerHTML = h + "</tbody></table>" + (L.length ? "" : '<div class="card" style="margin:16px">No company matches.</div>');
    $$("[data-s]", $("#coList")).forEach(function (th) { th.onclick = function () { var k = th.dataset.s; if (S.sort === k) S.desc = !S.desc; else { S.sort = k; S.desc = k !== "name"; } rows(list); }; });
    $$("tbody tr", $("#coList")).forEach(function (tr) { tr.onclick = function () { tapSound(); company(tr.dataset.c); }; });
  }
  /* ---------- Screen 3: company page ---------- */
  function checks(c) {
    var y = c.y, K = c.k, n = y.d.length, out = [], fin = isFin(c);
    function add(st, h, v, why) { out.push({ st: st, h: h, v: v, why: why }); }
    if (!fin) {
      var m = Math.min(5, n), cfo = 0, np = 0, ok = 0; for (var i = 0; i < c.c.d.length; i++) { var j = y.d.indexOf(c.c.d[i]); if (j >= n - m && isN(c.c.cfo[i]) && isN(y.np[j])) { cfo += c.c.cfo[i]; np += y.np[j]; ok++; } }
      if (ok >= 3 && np > 0) { var r = cfo / np; add(r >= 0.8 ? "g" : r >= 0.5 ? "w" : "b", "Profit turning into cash", (r * 100).toFixed(0) + "%", "Operating cash " + rs(cfo) + " Cr vs net profit " + rs(np) + " Cr over the last " + ok + " years. Our rule of thumb: 80%+ is healthy."); }
      else if (ok >= 3) add("b", "Profit turning into cash", "–", "Total net profit over the last " + ok + " years was not positive.");
      var de = K.de[n - 1], de3 = K.de[n - 4];
      if (isN(de)) add(de <= 0.3 ? "g" : de <= 1 ? "w" : "b", "Debt", de.toFixed(2) + "× equity", "Borrowings ÷ (equity + reserves) at " + y.d[n - 1] + (isN(de3) ? "; it was " + de3.toFixed(2) + "× three years earlier." : ".") + " Rule of thumb: under 0.3× is low.");
      var dd = K.dd[n - 1], dd3 = K.dd[n - 4];
      if (isN(dd)) add(dd <= 90 && (!isN(dd3) || dd <= dd3 * 1.2) ? "g" : dd > 120 && isN(dd3) && dd > dd3 * 1.2 ? "b" : "w", "Customers paying on time", fmt(dd, 0) + " days", "Money owed by customers = " + fmt(dd, 0) + " days of sales" + (isN(dd3) ? " (" + fmt(dd3, 0) + " days three years earlier)." : ".") + " Rising days can mean sales on easy credit.");
    }
    var rv = fin ? K.roe : K.roce, now = rv[n - 1], prev = rv.slice(Math.max(0, n - 6), n - 1).filter(isN), avg = prev.length ? prev.reduce(function (a, b) { return a + b; }, 0) / prev.length : null;
    if (isN(now)) add(now >= 20 ? "g" : now >= 12 ? "w" : "b", (fin ? "ROE" : "ROCE") + " level & trend", pct(now, 1), "Latest year " + pct(now, 1) + (isN(avg) ? " vs " + pct(avg, 1) + " average of the " + prev.length + " years before — " + (now > avg + 2 ? "improving." : now < avg - 2 ? "falling." : "steady.") : ".") + " Rule of thumb: 20%+ is excellent, 12–20% good.");
    var q = c.q, nq = q.d.length;
    if (nq >= 8) { var a4 = sum(q.sales.slice(nq - 4)), b4 = sum(q.sales.slice(nq - 8, nq - 4)); if (b4 > 0) { var gr = 100 * (a4 / b4 - 1); add(gr >= 20 ? "g" : gr >= 8 ? "w" : "b", "Sales momentum (last 12 months)", pct(gr, 1), "Sales of the last 4 quarters " + rs(a4) + " Cr vs " + rs(b4) + " Cr in the 4 quarters before."); } }
    var o = K.opm[n - 1], op5 = K.opm.slice(Math.max(0, n - 6), n - 1).filter(isN);
    if (!fin && isN(o) && op5.length >= 2) { var oa = op5.reduce(function (a, b) { return a + b; }, 0) / op5.length; add(o >= oa + 1 ? "g" : o >= oa - 2 ? "w" : "b", "Operating margin", pct(o, 1), "Latest year " + pct(o, 1) + " vs " + pct(oa, 1) + " average of the " + op5.length + " years before."); }
    var pr = T(c, "Promoter holding"), pl = T(c, "Pledged percentage");
    if (isN(pr)) add(isN(pl) && pl > 10 ? "b" : (isN(pl) && pl > 0) || pr < 35 ? "w" : "g", "Promoter holding & pledge", pct(pr, 1), "Promoters own " + pct(pr, 1) + (isN(pl) ? "; " + pct(pl, 1) + " of their shares are pledged." : ".") + (isN(T(c, "Change in promoter holding")) ? " Change in holding (Screener): " + pct(T(c, "Change in promoter holding"), 2) + "." : ""));
    return out;
  }
  function tbl(id, dates, rowsDef, o) {
    o = o || {}; var n = dates.length; if (!n) return '<p class="muted">No data in the Excel.</p>';
    var h = '<div class="coTW"><table class="coT"><thead><tr><th></th>' + dates.map(function (d, i) { return '<th class="' + (i === n - 1 ? "last" : "") + '">' + esc(d) + "</th>"; }).join("") + "</tr></thead><tbody>";
    rowsDef.forEach(function (r) {
      if (!r) return; if (r.sep) { h += '<tr class="sep"><td colspan="' + (n + 1) + '">' + esc(r.sep) + "</td></tr>"; return; }
      var v = r.v; if (!v.some(isN) || (r.hideZero && !v.some(function (x) { return isN(x) && Math.abs(x) >= 0.5; }))) return; // empty rows are hidden
      h += '<tr class="' + (r.b ? "bold" : "") + (r.k ? " kpi" : "") + '"><td>' + esc(r.n) + (r.f ? '<small>' + esc(r.f) + "</small>" : "") + "</td>" + v.map(function (x, i) { var t = r.p ? pct(x, r.dp) : r.x ? (isN(x) ? x.toFixed(2) + "×" : "–") : r.dp != null ? fmt(x, r.dp) : money(x); return '<td class="' + (i === n - 1 ? "last " : "") + (r.c ? cls(x) : isN(x) && x < 0 ? "neg" : "") + '">' + t + "</td>"; }).join("") + "</tr>";
    });
    return h + "</tbody></table></div>" + (o.note ? '<p class="small muted coNote">' + o.note + "</p>" : "");
  }
  function company(isin) {
    var c = ds.by[isin]; if (!c) { sectors(); return; }
    view = "co"; S.co = isin; var y = c.y, K = c.k, q = c.q, b = c.b, cf = c.c, n = y.d.length, sc = secOf(c.s), fin = isFin(c);
    var sib = ds.cos.filter(function (x) { return x.s === c.s; }).sort(function (a, b) { return (T(b, "Market Capitalization") || 0) - (T(a, "Market Capitalization") || 0); }), pos = sib.indexOf(c);
    var chain = null; if (c.nse) Object.keys(D).some(function (k) { var nd = D[k].nodes.filter(function (x) { return x.nse === c.nse; })[0]; if (nd) { chain = [k, nd.id]; return true; } });
    var scr = "https://www.screener.in/company/" + encodeURIComponent(c.nse || c.bse) + "/consolidated/";
    var kp = [["Market cap", cr(T(c, "Market Capitalization"))], ["Current price", isN(T(c, "Current Price")) ? "₹" + fmt(T(c, "Current Price")) : "–"],
      ["P/E", fmt(T(c, "Price to Earning"), 1), isN(T(c, "Industry PE")) ? "Industry " + fmt(T(c, "Industry PE"), 1) : ""], ["Price / book", fmt(T(c, "Price to book value"), 2)],
      ["ROCE", pct(T(c, "Return on capital employed")), isN(T(c, "Average return on capital employed 5Years")) ? "5Y avg " + pct(T(c, "Average return on capital employed 5Years"), 0) : ""],
      ["ROE", pct(T(c, "Return on equity")), isN(T(c, "Average return on equity 5Years")) ? "5Y avg " + pct(T(c, "Average return on equity 5Years"), 0) : ""],
      ["Debt / equity", fmt(T(c, "Debt to equity"), 2)], ["Promoter holding", pct(T(c, "Promoter holding")), isN(T(c, "Pledged percentage")) && T(c, "Pledged percentage") > 0 ? pct(T(c, "Pledged percentage")) + " pledged" : "No pledge"],
      ["Sales growth 3Y", pct(T(c, "Sales growth 3Years")), "5Y " + pct(T(c, "Sales growth 5Years"), 0)], ["Profit growth 3Y", pct(T(c, "Profit growth 3Years")), "5Y " + pct(T(c, "Profit growth 5Years"), 0)],
      ["Latest qtr sales", pct(T(c, "YOY Quarterly sales growth")), "vs same qtr last year"], ["Dividend yield", pct(T(c, "Dividend yield"), 2)]];
    var NAV = [["ov", "Overview"], ["ch", "Charts"], ["qt", "Quarters"], ["pl", "Profit & Loss"], ["bs", "Balance sheet"], ["cf", "Cash flow"], ["ra", "Ratios"], ["gr", "Growth"], ["pe", "Peers"]];
    var h = '<div class="coPage" id="coPage"><div class="coHdr"><button class="btn" id="coBk">' + icon("back") + esc(sc.name) + '</button><span class="coPos">' + (pos + 1) + " of " + sib.length + ' by size</span><button class="iconbtn" id="coPrev" aria-label="Previous">' + icon("back") + '</button><button class="iconbtn coNext" id="coNext" aria-label="Next">' + icon("back") + "</button>" +
      '<span style="flex:1"></span>' + WL.btn(c.n, c.nse, c.i, c.bse) + '<a class="btn" href="' + scr + '" target="_blank" rel="noopener">' + icon("share") + 'Screener ↗</a>' + (ds.table ? '<button class="btn" id="coAll">' + icon("table") + "All ratios</button>" : "") + (chain ? '<button class="btn" id="coCh">' + icon("link") + "In its chain</button>" : "") + "</div>";
    h += '<header class="coHero"><div><h1>' + esc(c.f) + '</h1><p class="muted">' + esc(c.n) + (c.nse ? " · NSE: " + esc(c.nse) : "") + (c.bse ? " · BSE: " + esc(c.bse) : "") + "<br>" + esc(sc.name) + " › " + esc(c.ind || c.ig) + "</p></div>" +
      '<div class="coPx"><b>' + (isN(T(c, "Current Price")) ? "₹" + fmt(T(c, "Current Price")) : "–") + '</b><span class="' + cls(T(c, "Return over 1year")) + '">' + (isN(T(c, "Return over 1year")) ? (T(c, "Return over 1year") > 0 ? "+" : "") + pct(T(c, "Return over 1year")) + " in 1 year" : "") + '</span><small class="muted">Price on ' + esc(ds.date) + "</small></div></header>";
    h += '<nav class="coNav" id="coNav">' + NAV.map(function (x) { return '<button data-go="' + x[0] + '">' + x[1] + "</button>"; }).join("") + "</nav>";
    h += '<section id="co-ov"><div class="coKP">' + kp.map(function (k) { return '<div><span>' + k[0] + "</span><b>" + k[1] + "</b>" + (k[2] ? "<small>" + esc(k[2]) + "</small>" : "") + "</div>"; }).join("") + "</div>";
    var ck = checks(c);
    h += '<div class="coCk"><h3>Quick checks <small class="muted">calculated from the numbers below — facts, not advice</small></h3>' + (fin ? '<p class="small muted">Banks & finance companies work differently: borrowing is their raw material, so the debt, cash-flow and customer-payment checks are skipped.</p>' : "") +
      '<div class="coCkG">' + ck.map(function (k) { return '<div class="coCkI ' + k.st + '"><span class="coDotS">' + icon(k.st === "g" ? "check" : k.st === "w" ? "info" : "warn") + '</span><div><b>' + esc(k.h) + "<em>" + esc(k.v) + "</em></b><p>" + esc(k.why) + "</p></div></div>"; }).join("") + "</div>" +
      '<p class="small muted">Green = strong · Amber = watch · Red = weak, by the simple rule of thumb written in each box.</p></div></section>';
    h += '<section id="co-ch"><h2>Charts</h2><div class="coCharts">' +
      card("Sales, yearly (₹ Cr)", bars(y.sales, y.d, { cr: 1 })) + card("Net profit, yearly (₹ Cr)", bars(y.np, y.d, { cr: 1 })) + card("Operating margin (OPM %)", line(K.opm, y.d)) +
      card((fin ? "ROE" : "ROCE") + " % (calculated)", line(fin ? K.roe : K.roce, y.d)) + card("Sales, quarterly (₹ Cr)", bars(q.sales, q.d, { cr: 1 })) + card("Net profit, quarterly (₹ Cr)", bars(q.np, q.d, { cr: 1 })) + "</div></section>";
    h += '<section id="co-qt"><h2>Quarterly results <small class="muted">₹ Cr</small></h2>' + tbl("q", q.d, [{ n: "Sales", v: q.sales, b: 1 }, { n: "Expenses", v: q.exp }, { n: "Operating profit", v: q.op, b: 1 }, { n: "OPM %", v: c.kq.opm, p: 1, k: 1 },
      { n: "Other income", v: q.oi }, { n: "Depreciation", v: q.dep }, { n: "Interest", v: q.int }, { n: "Profit before tax", v: q.pbt }, { n: "Tax", v: q.tax }, { n: "Net profit", v: q.np, b: 1 },
      { n: "Sales growth vs same quarter last year", v: c.kq.yoy, p: 1, c: 1, k: 1 }, { n: "Profit growth vs same quarter last year", v: c.kq.pyoy, p: 1, c: 1, k: 1 }]) + "</section>";
    h += '<section id="co-pl"><h2>Profit & Loss <small class="muted">₹ Cr, yearly</small></h2>' + tbl("pl", y.d, [{ n: "Sales", v: y.sales, b: 1 }, { n: "Expenses", v: y.exp }, { n: "Operating profit", v: y.op, b: 1 }, { n: "OPM %", v: K.opm, p: 1, k: 1 },
      { n: "Other income", v: y.oi }, { n: "Depreciation", v: y.dep }, { n: "Interest", v: y.int }, { n: "Exceptional / other", f: "PBT not explained by the lines above", v: y.exc, hideZero: 1 }, { n: "Profit before tax", v: y.pbt }, { n: "Tax", v: y.tax }, { n: "Tax %", v: K.taxr, p: 1, k: 1 },
      { n: "Minority, associates & other", f: "net profit − (PBT − tax)", v: y.mino, hideZero: 1 }, { n: "Net profit", v: y.np, b: 1 }, { n: "EPS (₹)", f: "net profit ÷ shares that year", v: K.eps, dp: 2 }, { n: "Dividend payout %", v: K.dp, p: 1, k: 1 },
      { sep: "Growth & cost mix" }, { n: "Sales growth %", v: K.sg, p: 1, c: 1, k: 1 }, { n: "Profit growth %", v: K.pg, p: 1, c: 1, k: 1 }, { n: "Raw material, % of sales", v: K.rm, p: 1, k: 1 }, { n: "Employee cost, % of sales", v: K.emp, p: 1, k: 1 }],
      { note: "Operating profit = sales − expenses, exactly as in Screener’s sheet. Rows marked “f” show how they are calculated." }) + "</section>";
    h += '<section id="co-bs"><h2>Balance sheet <small class="muted">₹ Cr, at year end</small></h2>' + tbl("bs", b.d, [{ sep: "Where the money came from" }, { n: "Equity capital", v: b.eq }, { n: "Reserves", v: b.res }, { n: "Borrowings", v: b.bor, b: 1 }, { n: "Other liabilities", v: b.ol }, { n: "Total", v: b.tot, b: 1 },
      { sep: "What the company owns" }, { n: "Net block (fixed assets)", v: b.nb }, { n: "Capital work in progress", v: b.cwip }, { n: "Investments", v: b.inv }, { n: "Other assets", v: b.oa }, { n: "Total", v: b.tot, b: 1 },
      { sep: "Inside other assets" }, { n: "Receivables (money owed by customers)", v: b.rec }, { n: "Inventory", v: b.invn }, { n: "Cash & bank", v: b.cash }]) + "</section>";
    h += '<section id="co-cf"><h2>Cash flow <small class="muted">₹ Cr, yearly</small></h2>' + tbl("cf", cf.d, [{ n: "Cash from operations", v: cf.cfo, b: 1 }, { n: "Cash from investing", v: cf.cfi }, { n: "Cash from financing", v: cf.cff }, { n: "Net cash flow", v: cf.net, b: 1 },
      { n: "Operating cash ÷ net profit", f: "1.00× = every rupee of profit came in as cash", v: c.kc.conv, x: 1, k: 1 }]) + "</section>";
    h += '<section id="co-ra"><h2>Ratios <small class="muted">calculated from the Excel</small></h2>' + tbl("ra", y.d, [{ n: "ROCE %", f: "(PBT + interest) ÷ average of this and last year’s (equity + reserves + borrowings)", v: K.roce, p: 1, k: 1 },
      { n: "ROE %", f: "net profit ÷ (equity + reserves) at year end", v: K.roe, p: 1, k: 1 }, { n: "Net profit margin %", v: K.npm, p: 1, k: 1 }, { n: "Debt ÷ equity", f: "borrowings ÷ (equity + reserves)", v: K.de, x: 1 },
      { n: "Interest cover", f: "(PBT + interest) ÷ interest", v: K.ic, x: 1 }, { n: "Debtor days", f: "receivables ÷ sales × 365", v: K.dd, dp: 0 }, { n: "Inventory turnover", f: "sales ÷ inventory", v: K.it, x: 1 },
      { n: "Asset turnover", f: "sales ÷ total assets", v: K.at, x: 1 }, { n: "P/E at year end", f: "year-end price ÷ EPS", v: K.pe, x: 1 }],
      { note: "These formulas match Screener’s own Excel sheet (checked on ROCE, ROE, debtor days and inventory turnover). The first year has no ROCE because it needs the year before." }) + "</section>";
    var gr = [3, 5, 10].map(function (k) { return [k, cagr(y.sales, k), cagr(y.np, k), cagr(K.eps, k)]; });
    var a4 = q.d.length >= 8 ? [sum(q.sales.slice(-4)), sum(q.sales.slice(-8, -4)), sum(q.np.slice(-4)), sum(q.np.slice(-8, -4))] : null;
    h += '<section id="co-gr"><h2>Growth <small class="muted">compound yearly growth, calculated</small></h2><div class="coTW"><table class="coT coG"><thead><tr><th></th><th>3 years</th><th>5 years</th><th>10 years</th><th>Last 12 months</th></tr></thead><tbody>' +
      [["Sales", 1, a4 ? div(a4[0], a4[1]) : null], ["Net profit", 2, a4 && a4[3] > 0 ? div(a4[2], a4[3]) : null], ["EPS", 3, null]].map(function (r) { return "<tr><td>" + r[0] + "</td>" + gr.map(function (g) { return '<td class="' + cls(g[r[1]]) + '">' + pct(g[r[1]]) + "</td>"; }).join("") + '<td class="' + cls(isN(r[2]) ? r[2] - 1 : null) + '">' + (isN(r[2]) ? pct(100 * (r[2] - 1)) : "–") + "</td></tr>"; }).join("") +
      '</tbody></table></div><p class="small muted coNote">Compound growth from ' + y.d[0] + " to " + y.d[n - 1] + " (only where both years are positive). Last 12 months = last 4 quarters vs the 4 before. “–” = not enough years or a loss year.</p></section>";
    var peers = ds.cos.filter(function (x) { return x.ind && x.ind === c.ind; }).sort(function (a, b) { return (T(b, "Market Capitalization") || 0) - (T(a, "Market Capitalization") || 0); });
    if (peers.length < 3) peers = sib;
    h += '<section id="co-pe"><h2>Peers <small class="muted">' + esc(peers === sib ? sc.name : c.ind) + " · " + peers.length + ' companies in this list</small></h2><div class="dtTbl coPeers"><table><thead><tr><th class="dtNm">Company</th>' + COLS.map(function (x) { return "<th>" + x[1] + "</th>"; }).join("") + "</tr></thead><tbody>" +
      peers.slice(0, 25).map(function (p) { return '<tr data-c="' + p.i + '"' + wlA(p.n, p.nse, p.i, p.bse) + ' class="' + (p === c ? "me" : "") + '"><td class="dtNm"><b>' + esc(p.n) + "</b><small>" + esc(p.nse || "BSE " + p.bse) + "</small></td>" + COLS.map(function (x) { var v = T(p, x[2]); return "<td" + (x[3] === "%c" ? ' class="' + cls(v) + '"' : "") + ">" + (x[3] === "cr" ? fmt(v, 0) : x[3].charAt(0) === "%" ? pct(v) : fmt(v)) + "</td>"; }).join("") + "</tr>"; }).join("") + "</tbody></table></div>" + (peers.length > 25 ? '<p class="small muted">Showing the 25 largest.</p>' : "") + "</section>";
    h += '<p class="small muted coFoot">Source: Screener.in table + “Export to Excel” for ' + esc(c.n) + ", downloaded " + esc(ds.date) + ". All money in ₹ crore. Every calculated number shows its formula. Facts only — not advice.</p></div>";
    body().innerHTML = h;
    var pg = $("#coPage"); pg.scrollTop = 0;
    if (back) { $("#coBk").innerHTML = icon("back") + esc(back.label); }
    $("#coBk").onclick = function () { tapSound(); if (back) { var b = back; back = null; b.fn(); } else sector(c.s); };
    $("#coPrev").onclick = function () { tapSound(); company(sib[(pos - 1 + sib.length) % sib.length].i); };
    $("#coNext").onclick = function () { tapSound(); company(sib[(pos + 1) % sib.length].i); };
    var all = $("#coAll"); if (all) all.onclick = function () { tapSound(); DT.open(ds.table, c.i); };
    var chb = $("#coCh"); if (chb) chb.onclick = function () { openChain(chain[0], chain[1]); };
    $$("[data-go]", pg).forEach(function (bt) { bt.onclick = function () { var t = $("#co-" + bt.dataset.go); pg.scrollTo({ top: t.offsetTop - 64, behavior: "smooth" }); }; });
    $$(".coPeers tbody tr", pg).forEach(function (tr) { tr.onclick = function () { if (tr.dataset.c !== c.i) { tapSound(); company(tr.dataset.c); } }; });
    $$(".coCard", pg).forEach(tips);
    DP.attach(pg, c.i, $("#coNav"));
    var act = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) $$("[data-go]", pg).forEach(function (bt) { bt.classList.toggle("on", "co-" + bt.dataset.go === e.target.id); }); }); }, { root: pg, rootMargin: "-15% 0px -75% 0px" });
    $$("section[id^=co-]", pg).forEach(function (s) { act.observe(s); });
  }
  function card(t, svg) { return '<div class="coCard"><h4>' + esc(t) + "</h4>" + svg + "</div>"; }
  function render() { if (!ds) { DT.home(); return; } if (view === "co" && S.co) company(S.co); else if (view === "sector" && S.sec) sector(S.sec); else sectors(); }
  function data(id) { var m = (window.SC_DATASETS || []).filter(function (x) { return x.id === id; })[0]; return m ? load(m) : Promise.reject(); }
  return { open: open, render: render, data: data, active: function () { return !!ds && view !== "off"; }, off: function () { view = "off"; } };
})();
