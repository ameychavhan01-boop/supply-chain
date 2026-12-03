/* ================= LEARN › COMPANY CASE STUDIES (module CS) =================
   10 deep stories of Indian wealth creators (window.SC_STORIES, learnx/stories_data.js).
   Story, timeline, moat, tough times, lessons, what to watch, 3-question quiz and sources.
   "Today's numbers" are read LIVE from the locked Nifty 500 card (needs the password) — never typed by hand.
   Deep links: #learn=stories  and  #learn=stories&co=<id>. Quiz best scores in ST.learn.cs. */
var CS = (function () {
  var S = window.SC_STORIES || [], D = null;
  ST.learn = ST.learn || {}; ST.learn.cs = ST.learn.cs || {};
  function body() { return $("#learnBody"); }
  function isN(v) { return typeof v === "number" && isFinite(v); }
  function f(v, d) { if (!isN(v)) return "–"; return Math.abs(v) >= 1000 ? Math.round(v).toLocaleString("en-IN") : (+v.toFixed(d == null ? 1 : d)).toLocaleString("en-IN"); }
  function card() { return (window.SC_DATASETS || []).filter(function (x) { return x.id === "2026-09" || (x.kind === "table" && /nifty 500/i.test(x.title)); })[0]; }
  function load() { if (D) return Promise.resolve(D); var m = card(); if (!m) return Promise.reject(new Error("Nifty 500 data not found")); return DT.data(m.id).then(function (d) { D = d; D.meta = m; return D; }); }
  function row(c) { if (!D) return null; for (var i = 0; i < D.rows.length; i++) if (D.rows[i][2] === c.nse) return D.rows[i]; return null; }
  function g(r, col) { var i = D.ix[col]; return i == null ? null : r[D.off + i]; }
  var FIN = { Banks: 1, Finance: 1 };

  function home() {
    body().innerHTML = '<div class="scroll lnScroll csWrap"><button class="btn" id="csBk">' + icon("back") + 'Learn</button>' +
      '<h1 style="margin-top:14px">Company case studies</h1><div class="csGrid">' +
      S.map(function (c, i) { var b = ST.learn.cs[c.id]; return '<button class="csCard" data-i="' + i + '"><span class="lnTI">' + icon(c.ic) + '</span><span class="csCT"><b' + wlA(c.n, c.nse) + '>' + esc(c.n) + '</b><small>' + esc(c.sec) + " · " + esc(c.st || "since " + c.since) + "</small><em>" + esc(c.tag) + "</em></span>" + (b != null ? '<span class="rqBest">' + b + "/3</span>" : "") + "</button>"; }).join("") + "</div></div>";
    $("#csBk").onclick = function () { tapSound(); LN.home(); };
    $$("[data-i]", body()).forEach(function (b) { b.onclick = function () { tapSound(); open(S[+b.dataset.i].id); }; });
  }

  function srcLinks(c, keys, rep) {
    keys = keys || []; if (!keys.length) return "";
    return '<span class="csSrc">' + keys.map(function (k) { var s = c.src[k]; return s ? '<a href="' + esc(s[1]) + '" target="_blank" rel="noopener">' + esc(s[0].split(" — ")[0]) + "</a>" : ""; }).join(" · ") + (rep ? " · reported" : "") + "</span>";
  }

  function nums(c) {
    var box = $("#csNum"); if (!box) return;
    if (!LOCK.unlocked()) { box.innerHTML = '<button class="btn" id="csUnl">' + icon("eqc") + "Show today’s numbers (password)</button>"; $("#csUnl").onclick = function () { LOCK.askPass(function () { nums(c); }); }; return; }
    box.innerHTML = '<div class="dtLoad"><div class="spin"></div></div>';
    load().then(function () {
      var r = row(c); if (!r) { box.innerHTML = '<p class="muted small">This company is not in the Nifty 500 card.</p>'; return; }
      var fin = FIN[c.sec], mc = g(r, "Market Capitalization"), mc10 = g(r, "Market Capitalization 10years back"), out = [];
      function k(t, v, s) { out.push('<div class="csK"><small>' + esc(t) + "</small><b>" + v + "</b>" + (s ? "<em>" + s + "</em>" : "") + "</div>"); }
      if (isN(mc)) k("Market value", "₹" + f(mc, 0) + " Cr", isN(mc10) && mc10 > 0 ? (f(mc / mc10, 1) + "× in 10 yrs · about " + f((Math.pow(mc / mc10, 0.1) - 1) * 100, 0) + "% a year") : "");
      var pe = g(r, "Price to Earning"), pe10 = g(r, "Historical PE 10Years");
      if (fin) { var pb = g(r, "Price to book value"), pb10 = g(r, "Historical PBV 10Years"); if (isN(pb)) k("Price ÷ Book (P/B)", f(pb, 1), isN(pb10) ? "10-yr average " + f(pb10, 1) : ""); }
      if (isN(pe)) k("P/E", f(pe, 1), isN(pe10) ? "10-yr average " + f(pe10, 1) : "");
      var sg = g(r, "Sales growth 5Years"), pg = g(r, "Profit growth 5Years");
      if (isN(sg)) k(fin ? "Revenue growth (5 yrs)" : "Sales growth (5 yrs)", f(sg, 0) + "% a year");
      if (isN(pg)) k("Profit growth (5 yrs)", f(pg, 0) + "% a year");
      if (fin) { var roe = g(r, "Average return on equity 10Years"); if (isN(roe)) k("ROE (10-yr average)", f(roe, 0) + "%"); }
      else {
        var roce = g(r, "Average return on capital employed 10Years"); if (isN(roce)) k("ROCE (10-yr average)", f(roce, 0) + "%");
        var opm = g(r, "OPM"), opm10 = g(r, "OPM 10Year"); if (isN(opm)) k("Operating margin", f(opm, 0) + "%", isN(opm10) ? "10-yr average " + f(opm10, 0) + "%" : "");
        var de = g(r, "Debt to equity"); if (isN(de)) k("Debt ÷ equity", f(de, 2));
      }
      var ph = g(r, "Promoter holding"); if (isN(ph)) k("Promoter holding", f(ph, 1) + "%", ph < 1 ? "no promoter — owned by the public & funds" : "");
      box.innerHTML = '<div class="csKs">' + out.join("") + '</div><p class="muted small csNote">From your Screener data (' + esc(D.meta.quarter || D.meta.title || "Nifty 500 card") + "). Market value growth also includes new shares issued (for example in mergers).</p>";
    }).catch(function (e) { box.innerHTML = '<p class="muted small">' + esc(e.message) + "</p>"; });
  }

  function open(id) {
    var i = 0; S.forEach(function (c, k) { if (c.id === id) i = k; }); var c = S[i];
    var prev = S[(i + S.length - 1) % S.length], next = S[(i + 1) % S.length];
    function sec(t, h) { return '<section class="csSec"><h2>' + t + "</h2>" + h + "</section>"; }
    body().innerHTML = '<div class="scroll lnScroll csWrap"><button class="btn" id="csBk2">' + icon("back") + 'Case studies</button>' +
      '<div class="csHero"><span class="lnTI">' + icon(c.ic) + '</span><div><small>' + esc(c.sec) + " · " + esc(c.st || "since " + c.since) + " · NSE: " + esc(c.nse) + "</small><h1" + wlA(c.n, c.nse) + ">" + esc(c.n) + '</h1><p>' + esc(c.tag) + "</p></div></div>" +
      '<div class="csBody"><div class="csMain">' +
      sec("The story", c.story.map(function (p) { return "<p>" + esc(p) + "</p>"; }).join("")) +
      sec("Timeline", '<ol class="csTl">' + c.tl.map(function (t) { return "<li><b>" + esc(t[0]) + "</b><div><span>" + esc(t[1]) + "</span>" + srcLinks(c, t[2], t[3]) + "</div></li>"; }).join("") + "</ol>") +
      sec("What made it strong", '<div class="csMoat">' + c.moat.map(function (m) { return "<div><b>" + esc(m[0]) + "</b><p>" + esc(m[1]) + "</p></div>"; }).join("") + "</div>") +
      sec("Tough times", c.hard.map(function (h) { return '<div class="csHard"><b>' + esc(h[0]) + "</b><div><span>" + esc(h[1]) + "</span>" + srcLinks(c, h[2], h[3]) + "</div></div>"; }).join("")) +
      sec("Lessons for an investor", '<ul class="csList">' + c.lessons.map(function (l) { return "<li>" + esc(l) + "</li>"; }).join("") + "</ul>") +
      sec("Test yourself", '<div id="csQ"></div>') +
      "</div><aside class=\"csSide\">" +
      sec("Today’s numbers", '<div id="csNum"></div>') +
      sec("What to watch", '<ul class="csList">' + c.watch.map(function (w) { return "<li>" + esc(w) + "</li>"; }).join("") + "</ul>") +
      sec("Sources", '<ol class="csSrcL">' + Object.keys(c.src).map(function (k) { return '<li><a href="' + esc(c.src[k][1]) + '" target="_blank" rel="noopener">' + esc(c.src[k][0]) + "</a></li>"; }).join("") + "</ol>") +
      "</aside></div>" +
      '<div class="csNav"><button class="btn" id="csPrev">' + icon("back") + esc(prev.n) + '</button><button class="btn" id="csNext">' + esc(next.n) + ' <span class="csFlip">' + icon("back") + "</span></button></div>" +
      '<p class="muted small">Not a stock tip. History and facts with sources, so you can learn how great companies were built.</p></div>';
    $("#csBk2").onclick = function () { tapSound(); home(); };
    $("#csPrev").onclick = function () { tapSound(); open(prev.id); };
    $("#csNext").onclick = function () { tapSound(); open(next.id); };
    nums(c); quiz(c);
  }

  function quiz(c) {
    var box = $("#csQ"), k = 0, score = 0;
    function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
    function show() {
      if (k >= c.q.length) {
        var best = ST.learn.cs[c.id]; if (best == null || score > best) { ST.learn.cs[c.id] = score; save(); }
        box.innerHTML = '<div class="csQEnd"><b>' + score + " / " + c.q.length + '</b><button class="btn" id="csQA">Try again</button></div>';
        $("#csQA").onclick = function () { tapSound(); k = 0; score = 0; show(); }; return;
      }
      var q = c.q[k], right = q.o[q.a], opts = shuffle(q.o);
      box.innerHTML = '<div class="csQq"><small>Question ' + (k + 1) + " of " + c.q.length + "</small><b>" + esc(q.q) + '</b></div><div class="csQo">' + opts.map(function (o, j) { return '<button class="btn" data-j="' + j + '">' + esc(o) + "</button>"; }).join("") + '</div><div id="csQw"></div>';
      $$("[data-j]", box).forEach(function (b) { b.onclick = function () {
        var ok = opts[+b.dataset.j] === right; if (ok) score++;
        $$("[data-j]", box).forEach(function (x) { x.disabled = true; if (opts[+x.dataset.j] === right) x.classList.add("ok"); else if (x === b) x.classList.add("no"); });
        $("#csQw").innerHTML = '<p class="csWhy"><b>' + (ok ? "Right. " : "Not quite. ") + "</b>" + esc(q.why) + '</p><button class="btn acc" id="csQn">' + (k + 1 < c.q.length ? "Next" : "See score") + "</button>";
        $("#csQn").onclick = function () { tapSound(); k++; show(); };
      }; });
    }
    show();
  }

  function render(co) { if (co) open(co); else home(); }
  return { render: render, open: open, home: home };
})();
