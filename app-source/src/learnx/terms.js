/* ================= TERMS (Learn) — Business + Stock market dictionary =================
   Data: window.SC_TERMS_BIZ / SC_TERMS_MKT (src/learnx/terms_biz.js, terms_mkt.js).
   Home (2 section cards + term of the day) -> section (search, category chips, A–Z list) -> term card
   (meaning, example, formula, why it matters, related) + Flashcards ("I know it" / "Learn again").
   State in ST.learn.tm = {known:{term:1}, again:{term:1}}. */
var TM = (function () {
  ST.learn = ST.learn || {}; ST.learn.tm = ST.learn.tm || { known: {}, again: {} };
  var S = ST.learn.tm, SEC = { biz: { n: "Business", ic: "factory" }, mkt: { n: "Stock market", ic: "compare" } };
  function body() { return $("#learnBody"); }
  function list(k) { return k === "biz" ? window.SC_TERMS_BIZ || [] : window.SC_TERMS_MKT || []; }
  function find(t) { var a = list("biz").concat(list("mkt")); for (var i = 0; i < a.length; i++) if (a[i].t === t) return a[i]; return null; }
  function secOf(x) { return list("biz").indexOf(x) >= 0 ? "biz" : "mkt"; }
  function cats(k) { var c = []; list(k).forEach(function (x) { if (c.indexOf(x.c) < 0) c.push(x.c); }); return c; }
  function day() { var a = list("biz").concat(list("mkt")), d = new Date(), n = d.getFullYear() * 400 + d.getMonth() * 31 + d.getDate(); return a[(n * 7919) % a.length]; }
  function known(k) { return list(k).filter(function (x) { return S.known[x.t]; }).length; }
  /* ---------- home ---------- */
  function render() {
    var td = day();
    var h = '<div class="scroll lnScroll tmWrap"><button class="btn" id="tmBk">' + icon("back") + 'Learn</button><h1 class="ltH1">Terms</h1>' +
      '<button class="tmDay" data-t="' + esc(td.t) + '"><span class="tmDayK">Term of the day · ' + SEC[secOf(td)].n + "</span><b>" + esc(td.t) + "</b><p>" + esc(td.m) + "</p></button>" +
      '<div class="tmSecs">' + ["biz", "mkt"].map(function (k) { var L = list(k), kn = known(k);
        return '<button class="tmSec" data-sec="' + k + '"><span class="tmSecI">' + icon(SEC[k].ic) + "</span><b>" + SEC[k].n + "</b><small>" + L.length + " terms · " + cats(k).length + " topics" + (kn ? " · " + kn + " known" : "") + "</small></button>"; }).join("") + "</div>" +
      '<div class="tmFlashRow">' + ["biz", "mkt"].map(function (k) { return '<button class="tmFlashB" data-fl="' + k + '">' + icon("copy") + "Flashcards · " + SEC[k].n + "</button>"; }).join("") + "</div></div>";
    body().innerHTML = h;
    $("#tmBk").onclick = function () { tapSound(); LN.home(); };
    $$("[data-sec]", body()).forEach(function (b) { b.onclick = function () { tapSound(); section(b.dataset.sec); }; });
    $$("[data-fl]", body()).forEach(function (b) { b.onclick = function () { tapSound(); flash(b.dataset.fl); }; });
    $(".tmDay").onclick = function () { tapSound(); card(td.t, render); };
  }
  /* ---------- section ---------- */
  function section(k, st) {
    st = st || { q: "", c: "All" };
    var C = ["All"].concat(cats(k)).concat(["Unique gems ✦"]);
    body().innerHTML = '<div class="scroll lnScroll tmWrap" id="tmSc"><button class="btn" id="tmBk">' + icon("back") + 'Terms</button><div class="tmHead"><h1 class="ltH1">' + SEC[k].n + '</h1><button class="tmFlashB" id="tmFl">' + icon("copy") + 'Flashcards</button></div>' +
      '<input id="tmQ" class="tmQ" type="search" placeholder="Search ' + list(k).length + ' terms" value="' + esc(st.q) + '" autocomplete="off"><div class="tmChips">' + C.map(function (c) { return '<button data-c="' + esc(c) + '" class="' + (c === st.c ? "on" : "") + '">' + esc(c) + "</button>"; }).join("") + '</div><div id="tmList"></div></div>';
    function draw() {
      var q = st.q.trim().toLowerCase(), L = list(k).filter(function (x) {
        if (st.c === "Unique gems ✦" ? !x.u : st.c !== "All" && x.c !== st.c) return false;
        return !q || x.t.toLowerCase().indexOf(q) >= 0 || x.m.toLowerCase().indexOf(q) >= 0; });
      L = L.slice().sort(function (a, b) { return a.t.localeCompare(b.t); });
      var h = "", last = "";
      L.forEach(function (x) { var l = x.t[0].toUpperCase(); if (/[0-9]/.test(l)) l = "#"; if (l !== last) { h += '<div class="tmLet">' + l + "</div>"; last = l; }
        h += '<button class="tmRow" data-t="' + esc(x.t) + '"><span><b>' + esc(x.t) + (x.u ? ' <i class="tmGem">✦</i>' : "") + (S.known[x.t] ? ' <i class="tmOk">' + icon("check") + "</i>" : "") + "</b><small>" + esc(x.m) + "</small></span>" + icon("back") + "</button>"; });
      $("#tmList").innerHTML = '<div class="tmN">' + L.length + " terms</div>" + (h || '<div class="ltEmpty"><b>No term found</b></div>');
      $$("[data-t]", $("#tmList")).forEach(function (b) { b.onclick = function () { tapSound(); var y = $("#tmSc").scrollTop; card(b.dataset.t, function () { section(k, st); $("#tmSc").scrollTop = y; }); }; });
    }
    draw();
    $("#tmBk").onclick = function () { tapSound(); render(); };
    $("#tmFl").onclick = function () { tapSound(); flash(k); };
    var t; $("#tmQ").oninput = function () { clearTimeout(t); var v = this.value; t = setTimeout(function () { st.q = v; draw(); }, 150); };
    $$("[data-c]", body()).forEach(function (b) { b.onclick = function () { tapSound(); st.c = b.dataset.c; $$("[data-c]", body()).forEach(function (x) { x.classList.toggle("on", x === b); }); draw(); }; });
  }
  /* ---------- term card ---------- */
  function card(t, back) {
    var x = find(t); if (!x) return; var k = secOf(x);
    var rel = (x.r || []).filter(find);
    body().innerHTML = '<div class="scroll lnScroll tmWrap tmCardW"><button class="btn" id="tmBk">' + icon("back") + "Back</button>" +
      '<article class="tmCard"><div class="tmKick">' + SEC[k].n + " · " + esc(x.c) + (x.u ? " · ✦ Unique gem" : "") + "</div><h1>" + esc(x.t) + '</h1><p class="tmM">' + esc(x.m) + "</p>" +
      '<section class="tmBox ex"><h3>' + icon("info") + "Example</h3><p>" + esc(x.e) + "</p></section>" +
      (x.f ? '<section class="tmBox fx"><h3>' + icon("compare") + "Formula</h3><code>" + esc(x.f) + "</code></section>" : "") +
      '<section class="tmBox why"><h3>' + icon("star") + "Why it matters</h3><p>" + esc(x.w) + "</p></section>" +
      (rel.length ? '<section class="tmRel"><h3>Related terms</h3><div>' + rel.map(function (r) { return '<button data-r="' + esc(r) + '">' + esc(r) + "</button>"; }).join("") + "</div></section>" : "") +
      '<div class="tmMark"><button id="tmKnow" class="' + (S.known[x.t] ? "on" : "") + '">' + icon("check") + (S.known[x.t] ? "I know it" : "Mark as known") + "</button></div>" +
      '<p class="tmNote">Examples use simple made-up numbers to explain the idea.</p></article></div>';
    $("#tmBk").onclick = function () { tapSound(); back(); };
    $$("[data-r]", body()).forEach(function (b) { b.onclick = function () { tapSound(); card(b.dataset.r, function () { card(t, back); }); }; });
    $("#tmKnow").onclick = function () { tapSound(); if (S.known[x.t]) delete S.known[x.t]; else { S.known[x.t] = 1; delete S.again[x.t]; } save(); card(t, back); };
  }
  /* ---------- flashcards ---------- */
  function flash(k) {
    // order: "learn again" first, then not-yet-known (shuffled), known cards last
    var L = list(k).slice(), rnd = function () { return Math.random() - 0.5; };
    var deck = L.filter(function (x) { return S.again[x.t]; }).sort(rnd).concat(L.filter(function (x) { return !S.again[x.t] && !S.known[x.t]; }).sort(rnd)).concat(L.filter(function (x) { return S.known[x.t] && !S.again[x.t]; }).sort(rnd));
    var i = 0, done = 0;
    function show() {
      if (i >= deck.length) i = 0;
      var x = deck[i], kn = known(k);
      body().innerHTML = '<div class="scroll lnScroll tmWrap"><div class="tmHead"><button class="btn" id="tmBk">' + icon("back") + "Terms</button><span class=\"muted\">" + SEC[k].n + " flashcards</span></div>" +
        '<div class="tmProg"><i style="width:' + Math.round(100 * kn / L.length) + '%"></i></div><div class="tmPN">' + kn + " of " + L.length + " known · this session " + done + "</div>" +
        '<div class="tmFC" id="tmFC"><div class="tmFCi"><div class="tmF front"><small>' + esc(x.c) + (x.u ? " · ✦" : "") + "</small><b>" + esc(x.t) + '</b><span class="muted">Tap to see the meaning</span></div>' +
        '<div class="tmF back"><small>' + esc(x.t) + "</small><p>" + esc(x.m) + '</p><p class="muted"><b>Example:</b> ' + esc(x.e) + "</p>" + (x.f ? "<code>" + esc(x.f) + "</code>" : "") + "</div></div></div>" +
        '<div class="tmFB"><button id="tmAgain">' + icon("back") + 'Learn again</button><button id="tmGot" class="on">' + icon("check") + "I know it</button></div></div>";
      $("#tmBk").onclick = function () { tapSound(); render(); };
      $("#tmFC").onclick = function () { tapSound(); this.classList.toggle("flip"); };
      $("#tmAgain").onclick = function () { tapSound(); S.again[x.t] = 1; delete S.known[x.t]; save(); deck.splice(Math.min(deck.length, i + 4), 0, deck.splice(i, 1)[0]); done++; show(); };
      $("#tmGot").onclick = function () { tapSound(); S.known[x.t] = 1; delete S.again[x.t]; save(); i++; done++; show(); };
    }
    show();
  }
  return { render: render, open: card };
})();
