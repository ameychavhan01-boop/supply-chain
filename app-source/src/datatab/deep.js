/* ================= DEEP REPORT (annual reports + concall transcripts) =================
   Locked file made by scripts/data/mkdeep.py from the per-company analyses (one JSON per ISIN).
   Shown at the bottom of the Companies page and the Reports page of a company; Watchlist tags it "Deep report". */
var DP = (function () {
  var cache = null, pending = null;
  function meta() { return (window.SC_DATASETS || []).filter(function (x) { return x.kind === "deep"; })[0]; }
  function load() {
    if (cache) return Promise.resolve(cache); var m = meta(); if (!m || !LOCK.unlocked()) return Promise.resolve({});
    if (pending) return pending;
    pending = fetch(m.file).then(function (r) { if (!r.ok) throw 0; return r.arrayBuffer(); }).then(LOCK.open)
      .then(function (z) { return new Response(new Blob([z]).stream().pipeThrough(new DecompressionStream("gzip"))).text(); })
      .then(function (t) { cache = JSON.parse(t).cos; return cache; }).catch(function () { pending = null; return {}; });
    return pending;
  }
  function li(xs) { return xs && xs.length ? "<ul>" + xs.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>" : ""; }
  function card(t, ic, body, cls) { return body ? '<div class="dpCard' + (cls ? " " + cls : "") + '"><h3>' + icon(ic) + esc(t) + "</h3>" + body + "</div>" : ""; }
  var RC = { Delivered: "ok", Partly: "mid", Missed: "bad", Pending: "pend" };
  function html(a) {
    var dots = ""; for (var i = 1; i <= 5; i++) dots += '<i class="' + (i <= (a.conviction || 0) ? "on" : "") + '"></i>';
    var h = '<section class="dpSec" id="co-dp"><div class="dpHead"><div><span class="dpKick">' + icon("note") + "Annual report & concall analysis</span><h2>What the company’s own documents say</h2>" +
      '<p class="muted small">Read from ' + a.docs.length + " documents · latest " + esc(a.asof || "") + "</p></div>" +
      '<div class="dpVer ' + esc((a.verdict || "").toLowerCase()) + '"><b>' + esc(a.verdict || "–") + '</b><span class="dpDots" title="How sure: ' + (a.conviction || 0) + ' of 5">' + dots + "</span><small>how sure</small></div></div>";
    h += '<p class="dpSum">' + esc(a.summary || "") + "</p>";
    h += '<div class="dpGrid">' + card("Business", "box", li(a.business)) + card("Growth drivers", "up", li(a.drivers), "good") +
      card("Management guidance", "sound", a.guidance && a.guidance.length ? "<ul>" + a.guidance.map(function (g) { return "<li><b>" + esc(g.what) + '</b><small>' + esc(g.src) + "</small></li>"; }).join("") + "</ul>" : "") +
      card("Capacity & capex", "factory", li(a.capacity)) + card("Orders & pipeline", "list", li(a.orders)) + card("Management quality", "star", li(a.management)) + "</div>";
    if (a.promises && a.promises.length) h += '<div class="dpCard wide"><h3>' + icon("check") + 'Promises vs delivery</h3><div class="dpProm">' + a.promises.map(function (p) {
      return '<div class="dpP ' + (RC[p.result] || "pend") + '"><span class="dpR">' + esc(p.result) + "</span><div><b>" + esc(p.promise) + "</b><small>Said in " + esc(p.made) + "</small><p>" + esc(p.evidence) + "</p></div></div>"; }).join("") + "</div></div>";
    h += '<div class="dpGrid two">' + card("Risks", "warn", li(a.risks), "warn") +
      card("Red-flag checks", "info", a.redflags && a.redflags.length ? '<div class="dpRF">' + a.redflags.map(function (r) { var st = r.ok === true ? "ok" : r.ok === false ? "bad" : "na"; return '<div class="' + st + '">' + icon(st === "ok" ? "check" : st === "bad" ? "warn" : "info") + "<span><b>" + esc(r.check) + (st === "na" ? ' <em class="dpNa">not checked</em>' : "") + "</b>" + esc(r.result) + "</span></div>"; }).join("") + "</div>" : "") + "</div>";
    h += card("What to watch next", "clock", li(a.watch), "wide ask");
    h += '<details class="dpDocs"><summary>Documents read (' + a.docs.length + ")" + (a.missing && a.missing.length ? " · " + a.missing.length + " not found" : "") + "</summary><ul>" +
      a.docs.map(function (d) { return "<li>" + esc(d.type) + " — " + esc(d.period) + (d.date ? " <small>(" + esc(d.date) + ")</small>" : "") + "</li>"; }).join("") + "</ul>" +
      (a.missing && a.missing.length ? '<p class="small muted">Not found in the uploaded files: ' + a.missing.map(esc).join("; ") + "</p>" : "") + "</details>";
    h += '<p class="small muted">Written from the company’s own annual reports, earnings-call transcripts and presentations. What management says is their claim, not a fact. Not advice.</p></section>';
    return h;
  }
  /* put the section into a page: host = element to append to, isin = company */
  function attach(host, isin, nav) {
    load().then(function (D) { var a = D[isin]; if (!a || !host || !document.body.contains(host)) return;
      var w = document.createElement("div"); w.innerHTML = html(a); var f = host.querySelector(".coFoot"); host.insertBefore(w.firstChild, f && f.parentNode === host ? f : null);
      if (nav) { var b = document.createElement("button"); b.dataset.go = "dp"; b.className = "dpNav"; b.textContent = "Deep report"; nav.appendChild(b);
        b.onclick = function () { var t = $("#co-dp"); var sc = t.closest(".coPage,.rpWrap,.scroll"); sc.scrollTo({ top: t.offsetTop - 64, behavior: "smooth" }); }; }
    });
  }
  return { load: load, attach: attach, has: function (isin) { return !!(cache && cache[isin]); } };
})();
