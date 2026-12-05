/* ================= WATCHLIST =================
   Long-press (or right-click) any company name anywhere in the app -> "Add to Watchlist".
   Any element with data-wl="name|nse|isin|bse" is a company (see wlA() in app.js).
   Saved in ST.watch on this device. Tapping a watched company opens its research report page
   (Reports) when one exists; otherwise a "No report yet" page. */
var WL = (function () {
  ST.watch = ST.watch || [];
  function keyOf(e) { return e.isin || (e.nse ? "NSE:" + e.nse : "N:" + e.n.toLowerCase()); }
  function parse(s) { var p = String(s || "").split("|"); return { n: p[0] || "", nse: p[1] || "", isin: p[2] || "", bse: p[3] || "" }; }
  function idx(e) { var k = keyOf(e); for (var i = 0; i < ST.watch.length; i++) { var w = ST.watch[i]; if (keyOf(w) === k || (e.isin && w.isin === e.isin) || (e.nse && w.nse === e.nse)) return i; } return -1; }
  function has(e) { return idx(e) >= 0; }
  function add(e) { if (has(e)) return; e.t = Date.now(); ST.watch.unshift(e); save(); toast("★ Added to Watchlist"); beep(880, 0.06, "sine", 0.04); paint(); }
  function remove(e) { var i = idx(e); if (i < 0) return; ST.watch.splice(i, 1); save(); toast("Removed from Watchlist"); paint(); }
  function toggle(e) { if (has(e)) remove(e); else add(e); }
  function paint() { $$("[data-wlbtn]").forEach(function (b) { var on = has(parse(b.dataset.wlbtn)); b.classList.toggle("on", on); b.innerHTML = icon("star") + (on ? "In Watchlist" : "Watchlist"); }); if (!$("#watch").classList.contains("hide")) render(); }
  function btn(n, nse, isin, bse) { var d = [n || "", nse || "", isin || "", bse || ""].join("|"); return '<button class="btn wlBtn" data-wlbtn="' + esc(d) + '">' + icon("star") + "Watchlist</button>"; }
  document.addEventListener("click", function (ev) { var b = ev.target.closest && ev.target.closest("[data-wlbtn]"); if (b) { ev.stopPropagation(); tapSound(); toggle(parse(b.dataset.wlbtn)); } }, true);
  /* ---------- long-press menu ---------- */
  var timer = null, sx = 0, sy = 0, blockClick = 0, menu = null;
  function close() { if (menu) { menu.remove(); menu = null; } }
  function openMenu(target, x, y) {
    var e = parse(target.dataset.wl); if (!e.n) return; close(); blockClick = Date.now();
    if (navigator.vibrate) try { navigator.vibrate(12); } catch (er) {}
    var on = has(e); menu = document.createElement("div"); menu.className = "wlMenu";
    menu.innerHTML = '<div class="wlMh"><b>' + esc(e.n) + "</b><small>" + esc(e.nse || (e.bse ? "BSE " + e.bse : "")) + '</small></div><button class="wlMb">' + icon("star") + (on ? "Remove from Watchlist" : "Add to Watchlist") + "</button>";
    document.body.appendChild(menu);
    var w = menu.offsetWidth, h = menu.offsetHeight; menu.style.left = Math.max(10, Math.min(innerWidth - w - 10, x - w / 2)) + "px"; menu.style.top = Math.max(10, Math.min(innerHeight - h - 10, y - h - 14)) + "px";
    $(".wlMb", menu).onclick = function (ev) { ev.stopPropagation(); toggle(e); close(); };
  }
  document.addEventListener("pointerdown", function (ev) {
    if (menu && !menu.contains(ev.target)) close();
    var t = ev.target.closest && ev.target.closest("[data-wl]"); if (!t) return;
    sx = ev.clientX; sy = ev.clientY; clearTimeout(timer);
    timer = setTimeout(function () { openMenu(t, sx, sy); }, 520);
  }, true);
  document.addEventListener("pointermove", function (ev) { if (timer && (Math.abs(ev.clientX - sx) > 10 || Math.abs(ev.clientY - sy) > 10)) { clearTimeout(timer); timer = null; } }, true);
  ["pointerup", "pointercancel"].forEach(function (k) { document.addEventListener(k, function () { clearTimeout(timer); timer = null; }, true); });
  document.addEventListener("click", function (ev) { if (menu && menu.contains(ev.target)) return; if (Date.now() - blockClick < 700) { blockClick = 0; ev.stopPropagation(); ev.preventDefault(); } }, true);
  document.addEventListener("contextmenu", function (ev) { var t = ev.target.closest && ev.target.closest("[data-wl]"); if (t) { ev.preventDefault(); clearTimeout(timer); openMenu(t, ev.clientX, ev.clientY); } }, true);
  /* ---------- find a report / company data for an entry ---------- */
  function reports() { return (window.SC_DATASETS || []).filter(function (x) { return x.kind === "report"; }); }
  function lookup() {
    if (!LOCK.unlocked()) return Promise.resolve({ rep: {}, co: {}, top: {} });
    var R = reports(), C = (window.SC_DATASETS || []).filter(function (x) { return x.kind === "companies"; }), TT = (window.SC_DATASETS || []).filter(function (x) { return x.kind === "top"; });
    return Promise.all(R.map(function (m) { return RP.data(m.id).then(function (d) { return [m, d]; }, function () { return null; }); }).concat(C.map(function (m) { return CO.data(m.id).then(function (d) { return [m, d]; }, function () { return null; }); })).concat(TT.map(function (m) { return TP.data(m.id).then(function (d) { return [m, d]; }, function () { return null; }); })))
      .then(function (all) {
        var rep = {}, co = {}, top = {};
        all.forEach(function (x) { if (!x) return; var m = x[0], d = x[1];
          if (m.kind === "top") { d.top.forEach(function (c) { var v = { id: m.id, i: c.i, rank: c.rank }; top[c.i] = v; if (c.nse) top["NSE:" + c.nse] = v; }); return; }
          if (m.kind === "report") Object.keys(d.all).forEach(function (i) { var c = d.all[i]; var v = { id: m.id, i: c.i, deep: !!c.deep, list: c.list }; rep[c.i] = rep[c.i] || v; if (c.nse) rep["NSE:" + c.nse] = rep["NSE:" + c.nse] || v; });
          else d.cos.forEach(function (c) { var v = { id: m.id, c: c, d: d }; co[c.i] = v; if (c.nse) co["NSE:" + c.nse] = v; }); });
        return DP.load().then(function (D) { Object.keys(rep).forEach(function (k) { if (D[rep[k].i]) rep[k].deep = true; }); return { rep: rep, co: co, top: top }; });
      });
  }
  function find(map, e) { return (e.isin && map[e.isin]) || (e.nse && map["NSE:" + e.nse]) || null; }
  /* ---------- Watchlist screen ---------- */
  var sub = null;
  function render() {
    var b = $("#watchBody"); sub = null;
    if (!ST.watch.length) { b.innerHTML = '<div class="scroll lnScroll"><h1>Watchlist</h1><div class="wlEmpty">' + icon("star") + "<b>No companies yet</b><p>Long-press any company name — in chains, EQC, Data, Companies or Reports — and tap “Add to Watchlist”.</p></div></div>"; return; }
    b.innerHTML = '<div class="scroll lnScroll"><h1>Watchlist <span class="wlN">' + ST.watch.length + '</span></h1><div class="wlList" id="wlList">' + ST.watch.map(row).join("") + "</div></div>";
    wire();
    lookup().then(function (L) {
      ST.watch.forEach(function (e, i) { var r = find(L.rep, e), c = find(L.co, e), tp = find(L.top, e), el = $('[data-wi="' + i + '"]', b); if (!el) return;
        if (c && !e.isin) { e.isin = c.c.i; e.bse = e.bse || c.c.bse; }
        var T = function (n) { var k = c && c.d.snap.indexOf(n); return c && k >= 0 ? c.c.t[k] : null; };
        $(".wlS", el).innerHTML = (tp ? '<span class="wlTag rep">' + icon("star") + "Top #" + tp.rank + "</span>" : "") + (r ? '<span class="wlTag rep">' + icon("check") + (r.deep ? "Deep report" : "Report") + "</span>" : tp ? "" : '<span class="wlTag">No report yet</span>');
        if (c) $(".wlK", el).innerHTML = [["Mcap", T("Market Capitalization") != null ? "₹" + Math.round(T("Market Capitalization")).toLocaleString("en-IN") + " Cr" : "–"], ["P/E", T("Price to Earning") != null ? T("Price to Earning").toFixed(1) : "–"], ["ROCE", T("Return on capital employed") != null ? T("Return on capital employed").toFixed(0) + "%" : "–"]].map(function (k) { return "<span><i>" + k[0] + "</i>" + k[1] + "</span>"; }).join("") + '<span class="wlSec">' + esc(c.c.ind || c.c.ig) + "</span>";
        el.dataset.rep = r ? r.id + "|" + r.i : ""; el.dataset.top = tp ? tp.id + "|" + tp.i : ""; el.dataset.co = c ? c.id + "|" + c.c.i : "";
      });
      save();
    });
  }
  function row(e, i) { return '<div class="wlRow" data-wi="' + i + '"><button class="wlOpen"><span class="wlNm"><b>' + esc(e.n) + "</b><small>" + esc([e.nse, e.bse && "BSE " + e.bse].filter(Boolean).join(" · ")) + '</small></span><span class="wlK"></span><span class="wlS"><span class="wlTag">…</span></span></button><button class="iconbtn wlX" aria-label="Remove">' + icon("x") + "</button></div>"; }
  function wire() {
    $$(".wlRow", $("#watchBody")).forEach(function (r) { var e = ST.watch[+r.dataset.wi];
      $(".wlX", r).onclick = function () { tapSound(); remove(e); };
      $(".wlOpen", r).onclick = function () { tapSound(); open(e, r.dataset.rep, r.dataset.co, r.dataset.top); }; });
  }
  function open(e, rep, co, top) {
    var back = { label: "Watchlist", fn: function () { showTab("watch"); } };
    if (top && !rep) { var t = top.split("|"); back.co = t[1]; showTab("data"); TP.open(t[0], t[1], back); return; }
    if (rep) { var p = rep.split("|"); showTab("data"); RP.open(p[0], p[1], back); return; }
    var c = co ? co.split("|") : null, scr = "https://www.screener.in/company/" + encodeURIComponent(e.nse || e.bse || e.n) + "/consolidated/";
    $("#watchBody").innerHTML = '<div class="scroll lnScroll"><button class="btn" id="wlBk">' + icon("back") + 'Watchlist</button><div class="wlNo"><h1>' + esc(e.n) + '</h1><p class="muted">' + esc([e.nse && "NSE: " + e.nse, e.bse && "BSE: " + e.bse].filter(Boolean).join(" · ")) + '</p><div class="wlNoR">' + icon("note") + '<b>No report yet</b><p>This company has not been researched yet.</p></div><div class="row" style="gap:10px;flex-wrap:wrap;justify-content:center">' +
      (c ? '<button class="btn acc" id="wlFull">' + icon("building") + "Full company page</button>" : "") + '<a class="btn" href="' + scr + '" target="_blank" rel="noopener">' + icon("share") + 'Screener ↗</a><button class="btn" id="wlRm">' + icon("x") + "Remove</button></div></div></div>";
    $("#wlBk").onclick = function () { tapSound(); render(); };
    $("#wlRm").onclick = function () { remove(e); render(); };
    var f = $("#wlFull"); if (f) f.onclick = function () { tapSound(); showTab("data"); CO.open(c[0], c[1], back); };
  }
  return { render: render, btn: btn, has: has, paint: paint, recent: function () { return !!menu || Date.now() - blockClick < 700; } };
})();
