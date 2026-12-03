/* ================= BOOKS (Learn) — shelf + "Living Book" reader =================
   Shelf with covers: The Intelligent Investor (this module) and Market Wizards (MW, chat reader).
   Intelligent Investor home = Knowledge Sky (a star for every chapter; levels glow; kept ideas orbit as small stars).
   Level = Scene (story cards) -> Play (mini-game) -> Proof (Graham 1973 + Zweig 2003 side by side, from the LOCKED file)
   -> Keep (idea stars + notes + links to Terms and Market Wizards). Every chapter can also be read side by side.
   Level content: window.SC_II (src/books/ii_levels.js, original writing). Book text: locked file book-intelligent-investor.
   State in ST.learn.ii = {lv:{n:{s,p,r,k}}, ideas:{id:1}, notes:{id:text}, hl:[{c,s,i,n}], fs, last:{c,s}, best:{}}. */
var BK = (function () {
  var B = null, ID = "book-intelligent-investor", D = window.SC_II;
  ST.learn = ST.learn || {}; ST.learn.ii = ST.learn.ii || {};
  var S = ST.learn.ii; S.lv = S.lv || {}; S.ideas = S.ideas || {}; S.notes = S.notes || {}; S.hl = S.hl || []; S.fs = S.fs || 18; S.best = S.best || {};
  var STEPS = [["s", "Scene"], ["p", "Play"], ["r", "Proof"], ["k", "Keep"]];
  function body() { return $("#learnBody"); }
  function meta() { return (window.SC_DATASETS || []).filter(function (x) { return x.kind === "book" && x.id === ID; })[0]; }
  function load() {
    if (B) return Promise.resolve(B); var m = meta(); if (!m) return Promise.resolve(null);
    return fetch(m.file).then(function (r) { if (!r.ok) throw new Error("Could not download the book"); return r.arrayBuffer(); }).then(LOCK.open)
      .then(function (z) { return new Response(new Blob([z]).stream().pipeThrough(new DecompressionStream("gzip"))).text(); })
      .then(function (t) { B = JSON.parse(t); return B; });
  }
  function need(fn) {
    if (!LOCK.unlocked()) { LOCK.askPass(function () { need(fn); }); return; }
    if (B) { fn(); return; }
    body().innerHTML = '<div class="dtLoad"><div class="spin"></div></div>';
    load().then(function (b) { if (!b) { body().innerHTML = '<div class="scroll lnScroll"><button class="btn" id="bkBk">' + icon("back") + 'Books</button><div class="ltEmpty">' + icon("note") + "<b>Book not added yet</b></div></div>"; $("#bkBk").onclick = function () { shelf(); }; return; } fn(); })
      .catch(function (e) { body().innerHTML = '<div class="scroll lnScroll"><p class="muted">' + esc(e.message) + "</p></div>"; });
  }
  function prog(n) { var p = S.lv[n] || {}; return STEPS.filter(function (s) { return p[s[0]]; }).length; }
  function done(n, k) { S.lv[n] = S.lv[n] || {}; if (!S.lv[n][k]) { S.lv[n][k] = 1; save(); } }
  function levelsDone() { return D.order.filter(function (n) { return prog(n) === 4; }).length; }
  function kept() { return Object.keys(S.ideas).length; }
  /* ---------- shelf ---------- */
  function shelf() {
    var mwOk = (window.SC_DATASETS || []).some(function (x) { return x.id === "book-market-wizards"; });
    var books = [
      { id: "ii", t: "The Intelligent Investor", a: "Benjamin Graham", s: "with Jason Zweig", cls: "ii", note: levelsDone() + " of " + D.order.length + " levels · " + kept() + " ideas kept", tag: "Living Book" },
      { id: "mw", t: "Market Wizards", a: "Jack D. Schwager", s: "Interviews with top traders", cls: "mw", note: mwOk ? "Read as conversations" : "Not added yet", tag: "Conversations" }
    ];
    body().innerHTML = '<div class="scroll lnScroll bkWrap"><button class="btn" id="bkBk">' + icon("back") + 'Learn</button><h1 class="ltH1">Books</h1>' +
      '<div class="bkShelf">' + books.map(function (b) {
        return '<button class="bkBook" data-b="' + b.id + '"><div class="bkCover ' + b.cls + '"><i class="bkSpine"></i><span class="bkTag">' + b.tag + '</span><b>' + esc(b.t) + '</b><em>' + esc(b.a) + '</em><small>' + esc(b.s) + '</small><span class="bkOrn"></span></div><div class="bkMeta"><b>' + esc(b.t) + "</b><small>" + esc(b.note) + "</small></div></button>"; }).join("") +
      '</div><div class="bkLedge"></div></div>';
    $("#bkBk").onclick = function () { tapSound(); LN.home(); };
    $$("[data-b]", body()).forEach(function (b) { b.onclick = function () { tapSound(); if (b.dataset.b === "mw") MW.render(); else ii(); }; });
  }
  /* ---------- book home: Knowledge Sky ---------- */
  function sky() {
    var P = D.pos, h = '<svg class="bkSky" viewBox="0 0 1000 570" role="img" aria-label="Knowledge Sky"><defs><radialGradient id="bkGl"><stop offset="0" stop-color="#FFE9A8" stop-opacity=".9"/><stop offset=".35" stop-color="#F5C451" stop-opacity=".35"/><stop offset="1" stop-color="#F5C451" stop-opacity="0"/></radialGradient></defs>';
    for (var i = 0; i < 70; i++) { var x = (i * 379) % 1000, y = (i * 211 + 37) % 560, r = (i % 3) * 0.5 + 0.6; h += '<circle class="bkDust" cx="' + x + '" cy="' + y + '" r="' + r + '" style="animation-delay:' + (i % 7) * 0.6 + 's"/>'; }
    D.links.forEach(function (l) { var a = P[l[0] - 1], b = P[l[1] - 1], on = prog(l[0]) && prog(l[1]);
      h += '<line x1="' + a[0] + '" y1="' + a[1] + '" x2="' + b[0] + '" y2="' + b[1] + '" class="bkLn' + (on ? " on" : "") + '"/>'; });
    P.forEach(function (p, k) {
      var n = k + 1, lv = D.lv[n], g = prog(n), r = lv ? 9 + g * 2 : 4.5;
      h += '<g class="bkSt' + (lv ? " lv" : "") + (g ? " lit" : "") + (g === 4 ? " full" : "") + '" data-c="' + n + '" transform="translate(' + p[0] + "," + p[1] + ')">' +
        (lv ? '<circle r="' + (r * 3.2) + '" fill="url(#bkGl)" opacity="' + (0.25 + g * 0.18) + '"/>' : "") + '<circle r="22" fill="transparent"/><circle class="bkCore" r="' + r + '"/>';
      if (lv) lv.ideas.forEach(function (d, j) { if (!S.ideas[d.id]) return; var an = (j * 120 - 90) * Math.PI / 180, R = r + 13; h += '<circle class="bkSat" cx="' + (R * Math.cos(an)).toFixed(1) + '" cy="' + (R * Math.sin(an)).toFixed(1) + '" r="3"/>'; });
      var ly = p[1] > 500 ? -18 - r : r + 20, anchor = p[0] > 900 ? "end" : p[0] < 140 ? "start" : "middle";
      h += '<text y="' + ly + '" text-anchor="' + anchor + '"><tspan class="bkN">' + n + "</tspan> " + esc(D.short[k]) + "</text></g>";
    });
    return h + "</svg>";
  }
  function ii() { need(iiHome); }
  function iiHome() {
    var tot = D.order.length * 4, got = D.order.reduce(function (s, n) { return s + prog(n); }, 0);
    var h = '<div class="scroll lnScroll bkWrap" id="bkHome"><button class="btn" id="bkBk">' + icon("back") + "Books</button>" +
      '<header class="bkHero"><div class="bkHK">' + esc(B.author) + " · " + esc(B.with) + "</div><h1>" + esc(B.title) + '</h1><p>A living book: every chapter is a star. Play a level to light it up — each idea you keep becomes a small star around it.</p></header>' +
      '<div class="bkSkyW">' + sky() + '<div class="bkSkyK"><span><b>' + got + "/" + tot + "</b> steps</span><span><b>" + levelsDone() + "</b> levels done</span><span><b>" + kept() + "</b> ideas kept</span><span><b>" + S.hl.length + "</b> highlights</span></div></div>";
    if (S.last && B.ch[S.last.c - 1]) h += '<button class="ltCont" id="bkCont"><span class="ltContK">Continue reading</span><b>Chapter ' + S.last.c + " · " + esc(D.short[S.last.c - 1]) + "</b><small>Graham and Zweig side by side</small>" + icon("back") + "</button>";
    h += '<h2 class="bkH2">Levels</h2><div class="bkLevels">' + D.order.map(function (n, i) { var L = D.lv[n], g = prog(n);
      return '<button class="bkLv' + (g === 4 ? " full" : "") + '" data-lv="' + n + '"><span class="bkLvN">' + (i + 1) + '</span><span class="bkLvT"><small>Chapter ' + n + "</small><b>" + esc(L.title) + "</b><em>" + esc(L.tag) + '</em></span><span class="bkDots">' + STEPS.map(function (s) { return '<i class="' + ((S.lv[n] || {})[s[0]] ? "on" : "") + '" title="' + s[1] + '"></i>'; }).join("") + "</span></button>"; }).join("") + "</div>" +
      '<div class="bkTabs"><button data-t="ch" class="on">All 20 chapters</button><button data-t="hl">My highlights & notes</button><button data-t="ex">Before & after</button></div><div id="bkPane"></div></div>';
    body().innerHTML = h;
    $("#bkBk").onclick = function () { tapSound(); shelf(); };
    if ($("#bkCont")) $("#bkCont").onclick = function () { tapSound(); reader(S.last.c, S.last.s || "g"); };
    $$("[data-lv]", body()).forEach(function (b) { b.onclick = function () { tapSound(); level(+b.dataset.lv); }; });
    $$(".bkSt", body()).forEach(function (g) { g.onclick = function () { tapSound(); var n = +g.dataset.c; if (D.lv[n]) level(n); else reader(n, "g"); }; });
    var tab = "ch";
    function pane() {
      var p = $("#bkPane"), x = "";
      if (tab === "ch") x = B.ch.map(function (c) { return '<button class="ltRow" data-rd="' + c.n + '"><span class="ltT"><b>' + c.n + ". " + esc(c.title) + "</b><small>Graham " + mins(c.gw) + " · Zweig " + mins(c.zw) + (D.lv[c.n] ? " · ★ level" : "") + "</small></span>" + icon("back") + "</button>"; }).join("");
      else if (tab === "ex") x = B.front.concat(B.back).map(function (s) { return '<button class="ltRow" data-ex="' + s.id + '"><span class="ltT"><b>' + esc(s.title) + "</b><small>" + esc(s.by) + " · " + mins(s.w) + "</small></span>" + icon("back") + "</button>"; }).join("");
      else x = hlList();
      p.innerHTML = '<div class="bkList">' + x + "</div>";
      $$("[data-rd]", p).forEach(function (b) { b.onclick = function () { tapSound(); reader(+b.dataset.rd, "g"); }; });
      $$("[data-ex]", p).forEach(function (b) { b.onclick = function () { tapSound(); extra(b.dataset.ex); }; });
      hlWire(p, pane);
    }
    $$("[data-t]", $(".bkTabs")).forEach(function (b) { b.onclick = function () { tapSound(); tab = b.dataset.t; $$("[data-t]", $(".bkTabs")).forEach(function (y) { y.classList.toggle("on", y === b); }); pane(); }; });
    pane();
  }
  function mins(w) { return Math.max(1, Math.round(w / 230)) + " min"; }
  function para(c, s, i) { var ch = B.ch[c - 1]; return ch && ch[s] && ch[s][i] ? ch[s][i].x : ""; }
  function hlList() {
    var ideas = D.order.map(function (n) { return D.lv[n].ideas.filter(function (d) { return S.ideas[d.id]; }).map(function (d) { return '<div class="bkHl idea"><span class="bkHlK">★ Idea · Chapter ' + n + "</span><b>" + esc(d.t) + "</b><p>" + esc(d.d) + "</p>" + (S.notes[d.id] ? '<p class="bkHlN">' + esc(S.notes[d.id]) + "</p>" : "") + "</div>"; }).join(""); }).join("");
    var hs = S.hl.slice().reverse().map(function (x) { var t = para(x.c, x.s, x.i); if (!t) return "";
      return '<div class="bkHl"><button class="bkHlK" data-go="' + x.c + "|" + x.s + "|" + x.i + '">Chapter ' + x.c + " · " + (x.s === "g" ? "Graham" : "Zweig") + " ›</button><p>" + esc(t.length > 420 ? t.slice(0, 420).replace(/\s+\S*$/, "") + "…" : t) + "</p>" + (x.n ? '<p class="bkHlN">' + esc(x.n) + "</p>" : "") + '<button class="mwHlX" data-del="' + x.c + "|" + x.s + "|" + x.i + '">Remove</button></div>'; }).join("");
    return (ideas + hs) || '<div class="ltEmpty">' + starIcon(false) + "<b>Nothing kept yet</b><p>Keep ideas at the end of a level, or tap any paragraph in the reader to highlight it.</p></div>";
  }
  function hlWire(p, again) {
    $$("[data-go]", p).forEach(function (b) { b.onclick = function () { tapSound(); var a = b.dataset.go.split("|"); reader(+a[0], a[1], +a[2]); }; });
    $$("[data-del]", p).forEach(function (b) { b.onclick = function () { tapSound(); var a = b.dataset.del.split("|"); S.hl = S.hl.filter(function (x) { return !(x.c == a[0] && x.s === a[1] && x.i == a[2]); }); save(); again(); }; });
  }
  /* ---------- level ---------- */
  function level(n, step) {
    need(function () {
      var L = D.lv[n]; step = step || (function () { for (var i = 0; i < 4; i++) if (!(S.lv[n] || {})[STEPS[i][0]]) return STEPS[i][0]; return "s"; })();
      body().innerHTML = '<div class="scroll lnScroll bkWrap bkLvl" id="bkLv"><div class="bkLvTop"><button class="btn" id="bkBk">' + icon("back") + 'Sky</button><div class="bkStep">' + STEPS.map(function (s, i) {
        return '<button data-st="' + s[0] + '" class="' + (s[0] === step ? "on" : "") + ((S.lv[n] || {})[s[0]] ? " ok" : "") + '"><i>' + ((S.lv[n] || {})[s[0]] ? "✓" : i + 1) + "</i>" + s[1] + "</button>"; }).join("") + '</div></div>' +
        '<div class="bkLvH"><small>Chapter ' + n + " · Level " + (D.order.indexOf(n) + 1) + "</small><h1>" + esc(L.title) + '</h1></div><div id="bkStage"></div></div>';
      $("#bkBk").onclick = function () { tapSound(); iiHome(); };
      $$("[data-st]", body()).forEach(function (b) { b.onclick = function () { tapSound(); level(n, b.dataset.st); }; });
      ({ s: scene, p: play, r: proof, k: keep })[step](n, $("#bkStage"));
      $("#bkLv").scrollTop = 0;
    });
  }
  function nextStep(n, k) { var i = STEPS.map(function (s) { return s[0]; }).indexOf(k); return i < 3 ? STEPS[i + 1][0] : null; }
  function nextBtn(n, k, label) { var nx = nextStep(n, k); return '<button class="bkNext" id="bkNx">' + (nx ? label || "Next: " + STEPS[STEPS.map(function (s) { return s[0]; }).indexOf(nx)][1] : "Back to the sky") + " →</button>"; }
  function wireNext(n, k) { $("#bkNx").onclick = function () { tapSound(); done(n, k); var nx = nextStep(n, k); if (nx) level(n, nx); else iiHome(); }; }
  /* Scene: story cards */
  function scene(n, el) {
    var C = D.lv[n].scene, i = 0;
    function draw() {
      var c = C[i];
      el.innerHTML = '<div class="bkScene"><div class="bkCard" style="--i:' + i + '"><span class="bkCK">' + esc(c.k) + "</span><p>" + esc(c.t) + '</p><span class="bkCN">' + (i + 1) + " / " + C.length + '</span></div><div class="bkSceneB"><button class="btn" id="bkPv"' + (i ? "" : " disabled") + ">" + icon("back") + "</button>" +
        '<div class="bkPips">' + C.map(function (_, j) { return '<i class="' + (j <= i ? "on" : "") + '"></i>'; }).join("") + "</div>" + (i < C.length - 1 ? '<button class="bkNext" id="bkSn">Next →</button>' : nextBtn(n, "s")) + "</div></div>";
      $("#bkPv").onclick = function () { tapSound(); if (i) { i--; draw(); } };
      if ($("#bkSn")) $("#bkSn").onclick = function () { tapSound(); i++; draw(); }; else wireNext(n, "s");
    }
    draw();
  }
  /* Play: one mini-game per level */
  function play(n, el) { ({ swipe: gSwipe, dial: gDial, rules: gRules, market: gMarket, bridge: gBridge })[D.lv[n].game](n, el); }
  function finish(n, el, msg) { el.insertAdjacentHTML("beforeend", '<div class="bkDone"><p>' + msg + "</p>" + nextBtn(n, "p") + "</div>"); wireNext(n, "p"); }
  function gSwipe(n, el) {
    var C = D.lv[n].cards, i = 0, score = 0;
    function draw() {
      if (i >= C.length) { el.innerHTML = '<div class="bkGame"><div class="bkScore"><b>' + score + "/" + C.length + "</b><span>" + (score >= 9 ? "You think like Graham." : score >= 6 ? "Good — re-read the three checks." : "Tricky! Try again after the Proof step.") + '</span></div><button class="btn" id="bkAg">Play again</button></div>'; $("#bkAg").onclick = function () { i = 0; score = 0; draw(); }; S.best[n] = Math.max(S.best[n] || 0, score); save(); finish(n, el, "Best score: " + S.best[n] + "/" + C.length); return; }
      var c = C[i];
      el.innerHTML = '<div class="bkGame"><div class="bkGK">Investor or speculator? · ' + (i + 1) + " of " + C.length + '</div><div class="bkSw" id="bkSw"><p>' + esc(c.t) + '</p></div><div class="bkSwB"><button data-a="spec" class="sp">🎲 Speculator</button><button data-a="inv" class="iv">🏛 Investor</button></div><div id="bkFb"></div></div>';
      $$("[data-a]", el).forEach(function (b) { b.onclick = function () {
        tapSound(); var ok = b.dataset.a === c.a; if (ok) score++;
        $("#bkSw").classList.add(b.dataset.a === "inv" ? "goR" : "goL"); $$("[data-a]", el).forEach(function (x) { x.disabled = true; });
        $("#bkFb").innerHTML = '<div class="bkFb ' + (ok ? "ok" : "no") + '"><b>' + (ok ? "Right" : "Not quite") + " — " + (c.a === "inv" ? "investor" : "speculator") + "</b><p>" + esc(c.w) + '</p><button class="bkNext" id="bkGo">Next →</button></div>';
        $("#bkGo").onclick = function () { tapSound(); i++; draw(); };
      }; });
    }
    draw();
  }
  function rs(x) { return "₹" + Math.round(x).toLocaleString("en-IN"); }
  function gDial(n, el) {
    var st = 50, W = 1000000; // ₹10 lakh, practice numbers
    var SC = [["Crash year", -40, 7], ["Normal year", 12, 7], ["Boom year", 35, 7]];
    function draw() {
      var rows = SC.map(function (s) { var v = W * st / 100 * (1 + s[1] / 100) + W * (100 - st) / 100 * (1 + s[2] / 100), ch = v / W - 1;
        return '<div class="bkSc"><span>' + s[0] + "<small>stocks " + (s[1] > 0 ? "+" : "") + s[1] + "%, bonds +" + s[2] + '%</small></span><b class="' + (ch < 0 ? "dn" : "up") + '">' + (ch > 0 ? "+" : "") + (ch * 100).toFixed(1) + "%</b><em>" + rs(v) + "</em></div>"; }).join("");
      var bad = st < 25 || st > 75;
      el.innerHTML = '<div class="bkGame"><div class="bkGK">Set your mix · ₹10 lakh (practice numbers)</div><div class="bkDial"><div class="bkBar"><i style="width:' + st + '%"></i><span class="bkBand"></span></div><input type="range" id="bkR" min="0" max="100" step="5" value="' + st + '"><div class="bkMix"><span>Stocks <b>' + st + "%</b></span><span>Bonds <b>" + (100 - st) + "%</b></span></div></div>" +
        '<div class="bkWarn ' + (bad ? "on" : "") + '">' + (bad ? "Outside Graham's band! He says never below 25% or above 75% in stocks." : "Inside Graham's 25–75 band.") + "</div><div class=\"bkScs\">" + rows + '</div><div class="bkQ" id="bkQ"></div></div>';
      $("#bkR").oninput = function () { st = +this.value; draw(); $("#bkR").focus(); };
      quiz();
    }
    var qd = false;
    function quiz() {
      $("#bkQ").innerHTML = '<b>After a boom year your 50–50 mix became 62% stocks, 38% bonds. What does Graham\'s plan say?</b><div class="bkQo">' +
        [["a", "Buy more stocks — they are winning"], ["b", "Sell some stocks, buy bonds, back to 50–50"], ["c", "Move everything to bonds before the crash"]].map(function (o) { return '<button data-o="' + o[0] + '">' + o[1] + "</button>"; }).join("") + '</div><div id="bkQf"></div>';
      $$("[data-o]", $("#bkQ")).forEach(function (b) { b.onclick = function () { tapSound(); var ok = b.dataset.o === "b"; b.classList.add(ok ? "ok" : "no");
        $("#bkQf").innerHTML = '<p class="bkFbT">' + (ok ? "Yes. Rebalancing sells a bit of what rose and buys what fell — no predicting needed." : "Not Graham's way. He rebalances back to plan instead of chasing or predicting.") + "</p>";
        if (ok && !qd) { qd = true; finish(n, el.querySelector(".bkGame"), "You can try any mix above to see how it behaves."); } }; });
    }
    draw();
  }
  function gRules(n, el) {
    var F = D.lv[n].firms, i = 0, score = 0;
    function draw() {
      if (i >= F.length) { el.innerHTML = '<div class="bkGame"><div class="bkScore"><b>' + score + "/" + F.length + "</b><span>Only 2 of these 6 pass all four rules — strict rules leave out many famous names.</span></div></div>"; finish(n, el, "Graham's rules are a filter, not a promise. Passing them means 'safe enough to study'."); return; }
      var f = F[i];
      el.innerHTML = '<div class="bkGame"><div class="bkGK">Would Graham let a defensive investor buy it? · ' + (i + 1) + " of " + F.length + ' · made-up companies</div><div class="bkFirm"><h3>' + esc(f.n) + "</h3><dl>" +
        "<dt>Size</dt><dd>" + f.sz + "</dd><dt>Debt to equity</dt><dd>" + f.de + "</dd><dt>Years of unbroken dividends</dt><dd>" + f.div + "</dd><dt>Price ÷ 7-year average profit</dt><dd>" + (f.pe7 || "—") + "×</dd><dt>Price ÷ last year's profit</dt><dd>" + f.pe1 + "×</dd></dl></div>" +
        '<div class="bkRules"><span>Rules: large & low debt · ~20 yrs dividends · ≤25× 7-yr profit · ≤20× last year</span></div><div class="bkSwB"><button data-a="0" class="sp">✕ Fails</button><button data-a="1" class="iv">✓ Passes</button></div><div id="bkFb"></div></div>';
      $$("[data-a]", el).forEach(function (b) { b.onclick = function () { tapSound(); var ok = (b.dataset.a === "1") === f.ok; if (ok) score++; $$("[data-a]", el).forEach(function (x) { x.disabled = true; });
        $("#bkFb").innerHTML = '<div class="bkFb ' + (ok ? "ok" : "no") + '"><b>' + (ok ? "Right" : "Not quite") + " — it " + (f.ok ? "passes" : "fails") + "</b><p>" + esc(f.why) + '</p><button class="bkNext" id="bkGo">Next →</button></div>';
        $("#bkGo").onclick = function () { tapSound(); i++; draw(); }; }; });
    }
    draw();
  }
  function rnd(seed) { return function () { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }; }
  function gMarket(n, el) {
    var R = rnd(Date.now() % 100000 + 7), V = [100], M = [1], P = [];
    for (var d = 1; d < 30; d++) { V.push(V[d - 1] * (1 + (R() - 0.45) * 0.012)); var m = M[d - 1] + (R() - 0.5) * 0.22 + (1 - M[d - 1]) * 0.08; M.push(Math.max(0.55, Math.min(1.6, m))); }
    M[6] = 1.48; M[7] = 1.55; M[17] = 0.62; M[18] = 0.58; // make sure he gets very happy and very sad at least once
    for (d = 0; d < 30; d++) P.push(V[d] * M[d]);
    var day = 0, sh = 10, cash = 1000, log = [];
    function mood(m) { return m > 1.35 ? ["🤩", "Euphoric"] : m > 1.12 ? ["😀", "Cheerful"] : m > 0.9 ? ["😐", "Calm"] : m > 0.7 ? ["😟", "Worried"] : ["😱", "Panicking"]; }
    function draw() {
      if (day >= 30) return end();
      var p = P[day], md = mood(M[day]);
      el.innerHTML = '<div class="bkGame"><div class="bkGK">Day ' + (day + 1) + " of 30 · practice numbers</div>" +
        '<div class="bkMM"><div class="bkFace">' + md[0] + '</div><div><small>Mr. Market is ' + md[1].toLowerCase() + '. He says:</small><b>"I\'ll buy or sell one share at ' + rs(p) + '"</b><em>Your own estimate of the business: about ' + rs(V[day]) + " a share</em></div></div>" +
        '<div class="bkHold"><span>You own <b>' + sh + "</b> shares</span><span>Cash <b>" + rs(cash) + '</b></span></div><div class="bkMMb"><button data-x="buy"' + (cash < p ? " disabled" : "") + '>Buy 1</button><button data-x="no" class="on">Ignore him</button><button data-x="sell"' + (sh < 1 ? " disabled" : "") + ">Sell 1</button></div></div>";
      $$("[data-x]", el).forEach(function (b) { b.onclick = function () { tapSound(); var x = b.dataset.x; if (x === "buy") { cash -= p; sh++; } if (x === "sell") { cash += p; sh--; } log.push(x); day++; draw(); }; });
    }
    function end() {
      var fair = V[29], you = sh * fair + cash, hold = 10 * fair + 1000, d = you - hold;
      var w = 600, hgt = 160, mx = Math.max.apply(null, P) * 1.05, mn = Math.min.apply(null, P) * 0.95, X = function (i) { return 10 + i * (w - 20) / 29; }, Y = function (v) { return hgt - 10 - (v - mn) / (mx - mn) * (hgt - 20); };
      var line = function (A) { return A.map(function (v, i) { return (i ? "L" : "M") + X(i).toFixed(1) + "," + Y(v).toFixed(1); }).join(""); };
      var dots = log.map(function (x, i) { return x === "no" ? "" : '<circle cx="' + X(i) + '" cy="' + Y(P[i]) + '" r="5" class="' + x + '"/>'; }).join("");
      el.innerHTML = '<div class="bkGame"><div class="bkScore"><b class="' + (d >= 0 ? "up" : "dn") + '">' + (d >= 0 ? "+" : "−") + rs(Math.abs(d)) + "</b><span>" + (d > 0 ? "You used his moods well — bought low, sold high." : d === 0 ? "You ignored him completely. That is also a fine choice." : "His moods pulled you in. Notice where you bought and sold.") + "</span></div>" +
        '<svg class="bkMMc" viewBox="0 0 ' + w + " " + hgt + '"><path d="' + line(V) + '" class="v"/><path d="' + line(P) + '" class="p"/>' + dots + '</svg><div class="bkLeg"><span class="v">Business value</span><span class="p">Mr. Market\'s price</span><span class="buy">You bought</span><span class="sell">You sold</span></div>' +
        '<p class="bkFbT">Compared with simply holding your 10 shares, at the business value on day 30. The value line barely moved — only his mood did.</p><button class="btn" id="bkAg">Play again (new moods)</button></div>';
      $("#bkAg").onclick = function () { gMarket(n, el); };
      finish(n, el, "Lesson: the price is his opinion. The value is your job.");
    }
    draw();
  }
  function gBridge(n, el) {
    var buy = 90, OUT = []; for (var k = 0; k < 40; k++) OUT.push(100 * (0.6 + 0.8 * ((k * 0.618034) % 1))); // 40 possible "true values" between ₹60 and ₹140
    var ran = false;
    function draw() {
      var mos = Math.round((1 - buy / 100) * 100), lose = OUT.filter(function (v) { return v < buy; }).length;
      el.innerHTML = '<div class="bkGame"><div class="bkGK">Your estimate: the business is worth about ₹100 a share · practice numbers</div>' +
        '<div class="bkBridge"><div class="bkTruck" style="left:' + (buy - 40) * 1.1 + '%">🚚</div><div class="bkDeck"><i style="width:' + Math.max(0, mos) + '%"></i></div><div class="bkPil"></div></div>' +
        '<input type="range" id="bkR" min="40" max="120" step="5" value="' + buy + '"><div class="bkMix"><span>You pay <b>' + rs(buy) + '</b></span><span>Margin of safety <b class="' + (mos > 0 ? "up" : "dn") + '">' + mos + "%</b></span></div>" +
        '<button class="bkNext" id="bkRun">Show 40 possible futures</button><div id="bkFut"></div></div>';
      $("#bkR").oninput = function () { buy = +this.value; ran = false; draw(); $("#bkR").focus(); };
      $("#bkRun").onclick = function () { tapSound(); ran = true; fut(); };
      if (ran) fut();
      function fut() {
        $("#bkFut").innerHTML = '<div class="bkDots40">' + OUT.map(function (v, i) { return '<i class="' + (v < buy ? "dn" : "up") + '" style="animation-delay:' + i * 25 + 'ms" title="' + rs(v) + '"></i>'; }).join("") + '</div><p class="bkFbT">Your estimate of ₹100 could be wrong: the real value turns out anywhere from ₹60 to ₹140. Paying ' + rs(buy) + ", you lose money in <b>" + lose + " of 40</b> futures." + (lose === 0 ? " That is a real margin of safety." : buy >= 100 ? " Paying full price leaves no room for mistakes." : " Try a lower price.") + "</p>";
        if (!$("#bkNx") && (lose <= 4 || (S.lv[n] || {}).p)) finish(n, el.querySelector(".bkGame"), lose <= 4 ? "A lower price is the cushion that protects you from your own mistakes." : "Done before — try other prices if you like.");
      }
    }
    draw();
  }
  /* Proof: Graham + Zweig side by side */
  function proof(n, el) {
    var L = D.lv[n];
    el.innerHTML = '<div class="bkProof">' + L.proof.map(function (p, i) {
      return '<section class="bkPf"><div class="bkPfW"><span>' + (i + 1) + "</span>" + esc(p.why) + '</div><div class="bkDuo"><div class="bkCol g"><div class="bkColK">Graham · 1973</div><p>' + esc(para(n, "g", p.g)) + '</p><button class="bkCtx" data-ctx="g|' + p.g + '">Read in context ›</button></div>' +
        '<div class="bkCol z"><div class="bkColK">Zweig · 2003</div><p>' + esc(para(n, "z", p.z)) + '</p><button class="bkCtx" data-ctx="z|' + p.z + '">Read in context ›</button></div></div></section>'; }).join("") +
      '<button class="bkFull" id="bkFull">' + icon("note") + "Read the whole chapter side by side</button>" + nextBtn(n, "r") + "</div>";
    $$("[data-ctx]", el).forEach(function (b) { b.onclick = function () { tapSound(); done(n, "r"); var a = b.dataset.ctx.split("|"); reader(n, a[0], +a[1], function () { level(n, "r"); }); }; });
    $("#bkFull").onclick = function () { tapSound(); done(n, "r"); reader(n, "g", null, function () { level(n, "r"); }); };
    wireNext(n, "r");
  }
  /* Keep: idea stars + notes + connected books */
  function keep(n, el) {
    var L = D.lv[n], terms = (window.SC_TERMS_BIZ || []).concat(window.SC_TERMS_MKT || []).map(function (x) { return x.t; });
    el.innerHTML = '<div class="bkKeep"><p class="bkKeepI">Tap the star to keep an idea. Kept ideas orbit this chapter in your sky.</p>' + L.ideas.map(function (d) {
      var on = !!S.ideas[d.id], T = d.terms.filter(function (t) { return terms.indexOf(t) >= 0; });
      return '<section class="bkIdea' + (on ? " on" : "") + '"><button class="bkStar" data-k="' + d.id + '">' + starIcon(on) + '</button><div class="bkIdT"><b>' + esc(d.t) + "</b><p>" + esc(d.d) + '</p><textarea data-n="' + d.id + '" placeholder="My note — in my own words…" rows="2">' + esc(S.notes[d.id] || "") + "</textarea>" +
        '<div class="bkLinks"><span>Connected:</span>' + T.map(function (t) { return '<button data-term="' + esc(t) + '">' + icon("list") + esc(t) + "</button>"; }).join("") + (d.mw ? '<button data-mw="' + esc(d.mw) + '">' + icon("star") + "Market Wizards on “" + esc(d.mw) + "”</button>" : "") + "</div></div></section>"; }).join("") + nextBtn(n, "k") + "</div>";
    $$("[data-k]", el).forEach(function (b) { b.onclick = function () { tapSound(); var id = b.dataset.k; if (S.ideas[id]) delete S.ideas[id]; else S.ideas[id] = 1; save(); var on = !!S.ideas[id]; b.innerHTML = starIcon(on); b.parentNode.classList.toggle("on", on); }; });
    $$("[data-n]", el).forEach(function (t) { t.oninput = function () { var v = t.value.trim(); if (v) S.notes[t.dataset.n] = v; else delete S.notes[t.dataset.n]; save(); }; });
    $$("[data-term]", el).forEach(function (b) { b.onclick = function () { tapSound(); TM.open(b.dataset.term, function () { level(n, "k"); }); }; });
    $$("[data-mw]", el).forEach(function (b) { b.onclick = function () { tapSound(); MW.ask(b.dataset.mw); }; });
    wireNext(n, "k");
  }
  /* ---------- reader: Graham | Zweig side by side ---------- */
  function reader(c, side, at, back) {
    need(function () {
      var ch = B.ch[c - 1]; S.last = { c: c, s: side }; save();
      var wide = window.innerWidth >= 900, one = !wide;
      function col(s) {
        return '<div class="bkRc ' + s + '" data-side="' + s + '"><div class="bkColK">' + (s === "g" ? "Benjamin Graham · 1973" : "Jason Zweig · Commentary 2003") + "</div>" + ch[s].map(function (p, i) {
          var h = S.hl.filter(function (x) { return x.c === c && x.s === s && x.i === i; })[0];
          var tag = p.h ? "h3" : "p";
          return "<" + tag + ' data-i="' + i + '" class="' + (p.q ? "q " : "") + (p.li ? "li " : "") + (h ? "hl" : "") + '">' + esc(p.x) + (h && h.n ? '<span class="bkRn">' + esc(h.n) + "</span>" : "") + "</" + tag + ">"; }).join("") + "</div>";
      }
      body().innerHTML = '<div class="bkRd' + (one ? " one" : "") + '" id="bkRd" style="--fs:' + S.fs + 'px"><div class="bkRdTop"><button class="btn" id="bkBk">' + icon("back") + '</button><div class="bkRdT"><small>Chapter ' + c + "</small><b>" + esc(ch.title) + '</b></div><div class="bkRdTools">' +
        (one ? '<div class="bkSeg"><button data-sd="g" class="' + (side === "g" ? "on" : "") + '">Graham</button><button data-sd="z" class="' + (side === "z" ? "on" : "") + '">Zweig</button></div>' : "") +
        '<button class="btn" id="bkFm">A−</button><button class="btn" id="bkFp">A+</button></div></div><div class="bkRdBody' + (one ? " s-" + side : "") + '">' + col("g") + col("z") + "</div>" +
        '<div class="bkRdNav">' + (c > 1 ? '<button class="btn" data-ch="' + (c - 1) + '">' + icon("back") + "Chapter " + (c - 1) + "</button>" : "<span></span>") + (c < 20 ? '<button class="btn" data-ch="' + (c + 1) + '">Chapter ' + (c + 1) + " ›</button>" : "") + '</div><div class="bkPop" id="bkPop"></div></div>';
      $("#bkBk").onclick = function () { tapSound(); if (back) back(); else iiHome(); };
      function fs(d) { S.fs = Math.max(14, Math.min(26, S.fs + d)); save(); $("#bkRd").style.setProperty("--fs", S.fs + "px"); }
      $("#bkFm").onclick = function () { fs(-1); }; $("#bkFp").onclick = function () { fs(1); };
      $$("[data-sd]", body()).forEach(function (b) { b.onclick = function () { tapSound(); side = b.dataset.sd; S.last.s = side; save(); $$("[data-sd]", body()).forEach(function (y) { y.classList.toggle("on", y === b); }); var rb = $(".bkRdBody"); rb.classList.remove("s-g", "s-z"); rb.classList.add("s-" + side); }; });
      $$("[data-ch]", body()).forEach(function (b) { b.onclick = function () { tapSound(); reader(+b.dataset.ch, "g", null, back); }; });
      $$(".bkRc [data-i]", body()).forEach(function (p) { p.onclick = function (e) { e.stopPropagation(); pop(p); }; });
      body().querySelector(".bkRdBody").addEventListener("click", function () { $("#bkPop").classList.remove("on"); });
      function pop(p) {
        var s = p.parentNode.dataset.side, i = +p.dataset.i, h = S.hl.filter(function (x) { return x.c === c && x.s === s && x.i === i; })[0], P = $("#bkPop");
        P.innerHTML = h ? '<button data-pa="note">' + icon("note") + (h.n ? "Edit note" : "Add note") + '</button><button data-pa="rm">' + icon("x") + "Remove highlight</button>" : '<button data-pa="hl">' + icon("star") + 'Highlight</button><button data-pa="note">' + icon("note") + "Highlight + note</button>";
        P.classList.add("on");
        $$("[data-pa]", P).forEach(function (b) { b.onclick = function () { tapSound(); var a = b.dataset.pa;
          if (a === "rm") { S.hl = S.hl.filter(function (x) { return x !== h; }); p.classList.remove("hl"); var rn = p.querySelector(".bkRn"); if (rn) rn.remove(); }
          else { if (!h) { h = { c: c, s: s, i: i }; S.hl.push(h); p.classList.add("hl"); }
            if (a === "note") { var t = prompt("Your note", h.n || ""); if (t !== null) { t = t.trim(); if (t) h.n = t; else delete h.n; var old = p.querySelector(".bkRn"); if (old) old.remove(); if (h.n) p.insertAdjacentHTML("beforeend", '<span class="bkRn">' + esc(h.n) + "</span>"); } } }
          save(); P.classList.remove("on"); }; });
      }
      if (at != null) { var t = body().querySelector('.bkRc.' + side + ' [data-i="' + at + '"]'); if (t) { t.classList.add("flash"); setTimeout(function () { t.scrollIntoView({ block: "center" }); }, 60); } }
    });
  }
  function extra(id) {
    var s = B.front.concat(B.back).filter(function (x) { return x.id === id; })[0]; if (!s) return;
    body().innerHTML = '<div class="bkRd one" id="bkRd" style="--fs:' + S.fs + 'px"><div class="bkRdTop"><button class="btn" id="bkBk">' + icon("back") + '</button><div class="bkRdT"><small>' + esc(s.by) + "</small><b>" + esc(s.title) + '</b></div><div class="bkRdTools"></div></div><div class="bkRdBody s-g"><div class="bkRc g">' +
      s.p.map(function (p) { var tag = p.h ? "h3" : "p"; return "<" + tag + ' class="' + (p.q ? "q " : "") + (p.li ? "li" : "") + '">' + esc(p.x) + "</" + tag + ">"; }).join("") + "</div></div></div>";
    $("#bkBk").onclick = function () { tapSound(); iiHome(); };
  }
  return { render: shelf, ii: ii, level: level };
})();
