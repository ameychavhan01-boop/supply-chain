/* ================= DEEP REPORT (annual reports + concall transcripts, StockScans research) =================
   Locked files of kind "deep" made by scripts/data/mkdeep.py (one JSON per ISIN). There can be several files
   (round 1 = Amey's Drive PDFs, "StockScans research" = Top Companies Tier A); a company shows every analysis it has.
   Shown at the bottom of the Companies, Reports and Top Companies pages; Watchlist tags it "Deep report".
   Peer numbers are Screener's (All listed companies card, via AL.nums) — never StockScans numbers. */
var DP = (function () {
  var cache = null, pending = null;
  function metas() { return (window.SC_DATASETS || []).filter(function (x) { return x.kind === "deep"; }).sort(function (a, b) { return (a.order || 0) - (b.order || 0); }); }
  function one(m) {
    return fetch(m.file).then(function (r) { if (!r.ok) throw 0; return r.arrayBuffer(); }).then(LOCK.open)
      .then(function (z) { return new Response(new Blob([z]).stream().pipeThrough(new DecompressionStream("gzip"))).text(); })
      .then(function (t) { return JSON.parse(t).cos; }).catch(function () { return null; });
  }
  /* -> {isin: [analysis, ...]} (oldest file first) */
  function load() {
    if (cache) return Promise.resolve(cache); var M = metas(); if (!M.length || !LOCK.unlocked()) return Promise.resolve({});
    if (pending) return pending;
    pending = Promise.all(M.map(one)).then(function (L) {
      if (L.some(function (x) { return !x; })) { pending = null; }
      var o = {}; L.forEach(function (cos, j) { if (!cos) return; Object.keys(cos).forEach(function (i) { var a = cos[i]; a._t = M[j].title; a._d = M[j].date; (o[i] = o[i] || []).push(a); }); });
      if (pending) cache = o; return o;
    });
    return pending;
  }
  function latest(D, isin) { var L = D && D[isin]; return L && L.length ? L[L.length - 1] : null; }
  function li(xs) { return xs && xs.length ? "<ul>" + xs.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>" : ""; }
  function card(t, ic, body, cls) { return body ? '<div class="dpCard' + (cls ? " " + cls : "") + '"><h3>' + icon(ic) + esc(t) + "</h3>" + body + "</div>" : ""; }
  var RC = { Delivered: "ok", Partly: "mid", Missed: "bad", Pending: "pend" };
  function safeUrl(u) { return /^https:\/\/[^\s"'<>]+$/.test(String(u || "")) ? u : ""; }
  function calls(a) {
    if (!a.concalls || !a.concalls.length) return "";
    return '<div class="dpCard wide"><h3>' + icon("sound") + "Last " + a.concalls.length + " earnings calls</h3><div class=\"dpCalls\">" + a.concalls.map(function (c) {
      return '<div class="dpCall"><span class="dpQ">' + esc(c.q) + "</span><div><b>" + esc(c.gist) + "</b>" + li(c.points) + "</div></div>"; }).join("") + "</div></div>";
  }
  function peers(a, n) {
    if (!(a.peers && a.peers.length) && !a.peerNote) return "";
    return '<div class="dpCard wide"><h3>' + icon("compare") + "Peers — Screener numbers</h3>" + (a.peers && a.peers.length ? '<div class="dpPeers" id="dpPeers' + n + '"><p class="muted small">Loading numbers…</p></div>' : "") +
      (a.peerNote ? '<p class="small muted dpPN">' + esc(a.peerNote) + "</p>" : "") + "</div>";
  }
  var PK = ["mc", "pe", "roce", "roe", "roce5", "sg3", "pg3"], PH = ["Market cap", "P/E", "ROCE", "ROE", "ROCE 5-yr avg", "Sales growth 3 yrs", "Profit growth 3 yrs"];
  function fillPeers(a, isin, n) {
    var box = $("#dpPeers" + n); if (!box || typeof AL === "undefined" || !AL.nums) return;
    var ids = [isin].concat((a.peerIsin || []).filter(Boolean));
    AL.nums(ids, PK).then(function (N) {
      if (!document.body.contains(box)) return;
      function row(nm, i, me) {
        var e = i && N[i];
        if (!e) return "<tr><th>" + esc(nm) + '</th><td colspan="' + PK.length + '" class="muted">' + (i ? "Not in our Screener data" : "Not listed in India") + "</td></tr>";
        return "<tr" + (me ? ' class="me"' : "") + "><th" + wlA(e.n, e.nse, i, e.bse) + ">" + esc(me ? e.n : nm) + (me ? " <small>(this company)</small>" : nm !== e.n ? " <small>" + esc(e.n) + "</small>" : "") + "</th>" +
          PK.map(function (k) { return "<td>" + AL.fmt(e[k], k) + "</td>"; }).join("") + "</tr>";
      }
      if (!N[isin] && !(a.peerIsin || []).some(function (i) { return i && N[i]; })) { box.innerHTML = '<p class="muted small">Unlock the data to see Screener numbers.</p>' + li(a.peers); return; }
      box.innerHTML = '<div class="tpTblW"><table class="tpTbl dpPT"><thead><tr><th></th>' + PH.map(function (h) { return "<th>" + h + "</th>"; }).join("") + "</tr></thead><tbody>" +
        row(a.name, isin, true) + a.peers.map(function (p, j) { return row(p, (a.peerIsin || [])[j] || "", false); }).join("") + "</tbody></table></div>" +
        '<p class="small muted">Peers named by StockScans; every number is from Screener (latest 12 months). Long-press a name = Watchlist.</p>';
    });
  }
  function html(a, n) {
    var ss = a.src === "StockScans", link = ss && (a.links || []).map(safeUrl).filter(Boolean)[0];
    var dots = ""; for (var i = 1; i <= 5; i++) dots += '<i class="' + (i <= (a.conviction || 0) ? "on" : "") + '"></i>';
    var h = '<section class="dpSec' + (ss ? " ss" : "") + '" id="co-dp' + (n ? n : "") + '"><div class="dpHead"><div><span class="dpKick">' + icon("note") + (ss ? "StockScans research" : "Annual report & concall analysis") + "</span><h2>" + (ss ? "What the company said — and what it delivered" : "What the company’s own documents say") + "</h2>" +
      '<p class="muted small">' + (ss ? "From " + a.docs.length + " StockScans reports and call summaries · up to " + esc(a.asof || "") : "Read from " + a.docs.length + " documents · latest " + esc(a.asof || "")) +
      (link ? ' · <a href="' + esc(link) + '" target="_blank" rel="noopener">StockScans ↗</a>' : "") + "</p></div>" +
      '<div class="dpVer ' + esc((a.verdict || "").toLowerCase()) + '"><b>' + esc(a.verdict || "–") + '</b><span class="dpDots" title="How sure: ' + (a.conviction || 0) + ' of 5">' + dots + "</span><small>how sure</small></div></div>";
    h += '<p class="dpSum">' + esc(a.summary || "") + "</p>";
    h += '<div class="dpGrid">' + card("Business", "box", li(a.business)) + card("Growth drivers", "up", li(a.drivers), "good") +
      card("Management guidance", "sound", a.guidance && a.guidance.length ? "<ul>" + a.guidance.map(function (g) { return "<li><b>" + esc(g.what) + '</b><small>' + esc(g.src) + "</small></li>"; }).join("") + "</ul>" : "") +
      card("Capacity & capex", "factory", li(a.capacity)) + card("Orders & pipeline", "list", li(a.orders)) + card("Management quality", "star", li(a.management)) + "</div>";
    if (a.promises && a.promises.length) h += '<div class="dpCard wide"><h3>' + icon("check") + 'Promises vs delivery</h3><div class="dpProm">' + a.promises.map(function (p) {
      return '<div class="dpP ' + (RC[p.result] || "pend") + '"><span class="dpR">' + esc(p.result) + "</span><div><b>" + esc(p.promise) + "</b><small>Said in " + esc(p.made) + "</small><p>" + esc(p.evidence) + "</p></div></div>"; }).join("") + "</div></div>";
    h += '<div class="dpGrid two">' + card("Risks", "warn", li(a.risks), "warn") +
      card("Red-flag checks", "info", a.redflags && a.redflags.length ? '<div class="dpRF">' + a.redflags.map(function (r) { var st = r.ok === true ? "ok" : r.ok === false ? "bad" : "na"; return '<div class="' + st + '">' + icon(st === "ok" ? "check" : st === "bad" ? "warn" : "info") + "<span><b>" + esc(r.check) + (st === "na" ? ' <em class="dpNa">not checked</em>' : "") + "</b>" + esc(r.result) + "</span></div>"; }).join("") + "</div>" : "") + "</div>";
    h += calls(a) + peers(a, n);
    h += card("What to watch next", "clock", li(a.watch), "wide ask");
    h += '<details class="dpDocs"><summary>' + (ss ? "Sources used" : "Documents read") + " (" + a.docs.length + ")" + (a.missing && a.missing.length ? " · " + a.missing.length + (ss ? " notes" : " not found") : "") + "</summary><ul>" +
      a.docs.map(function (d) { return "<li>" + esc(d.type) + " — " + esc(d.period) + (d.date ? " <small>(" + esc(d.date) + ")</small>" : "") + "</li>"; }).join("") + "</ul>" +
      (a.missing && a.missing.length ? '<p class="small muted">' + (ss ? "Left out or unclear (checked, not used): " : "Not found in the uploaded files: ") + a.missing.map(esc).join("; ") + "</p>" : "") + "</details>";
    h += '<p class="small muted">' + (ss ? "Summarised in our own words from StockScans research reports (management guidance, forensic check of annual reports, growth catalysts) and earnings-call summaries. Numbers that did not agree between reports were left out. Peer numbers are Screener’s. What management says is their claim, not a fact. Not advice."
      : "Written from the company’s own annual reports, earnings-call transcripts and presentations. What management says is their claim, not a fact. Not advice.") + "</p></section>";
    return h;
  }
  /* put the section(s) into a page: host = element to append to, isin = company */
  function attach(host, isin, nav) {
    load().then(function (D) { var L = D[isin]; if (!L || !L.length || !host || !document.body.contains(host) || host.querySelector(".dpSec")) return;
      var f = host.querySelector(".coFoot"); f = f && f.parentNode === host ? f : null;
      L.slice().reverse().forEach(function (a, j) { var w = document.createElement("div"); w.innerHTML = html(a, j); host.insertBefore(w.firstChild, f); fillPeers(a, isin, j); });
      if (nav) { var b = document.createElement("button"); b.dataset.go = "dp"; b.className = "dpNav"; b.textContent = "Deep report"; nav.appendChild(b);
        b.onclick = function () { var t = $("#co-dp"); var sc = t.closest(".coPage,.rpWrap,.scroll"); sc.scrollTo({ top: t.offsetTop - 64, behavior: "smooth" }); }; }
    });
  }
  /* small verdict tag for list rows: "" when no analysis */
  function badge(D, isin) { var a = latest(D, isin); return a ? '<em class="dpBadge ' + esc((a.verdict || "").toLowerCase()) + '" title="Deep research verdict">' + icon("note") + esc(a.verdict) + "</em>" : ""; }
  return { load: load, attach: attach, badge: badge, has: function (isin) { return !!(cache && cache[isin]); } };
})();
