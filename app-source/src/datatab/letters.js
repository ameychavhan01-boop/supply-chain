/* ================= SHAREHOLDER LETTERS (Learn) =================
   Library (one column per author) -> reader. Letters are locked files made by scripts/data/mkletters.py
   (kind "letters"). Buffett column waits until his letters are added. Reading position saved in ST.learn.lt. */
var LT = (function () {
  var cache = {}, AUTH = [{ id: "bezos", n: "Jeff Bezos", role: "Founder, Amazon", mono: "JB" }, { id: "buffett", n: "Warren Buffett", role: "Chairman, Berkshire Hathaway", mono: "WB" }];
  ST.learn = ST.learn || {}; ST.learn.lt = ST.learn.lt || { fs: 19, pos: {} };
  var S = ST.learn.lt;
  function body() { return $("#learnBody"); }
  function metaFor(a) { return (window.SC_DATASETS || []).filter(function (x) { return x.kind === "letters" && x.author === a; })[0]; }
  function load(a) {
    var m = metaFor(a); if (!m) return Promise.resolve(null); if (cache[a]) return Promise.resolve(cache[a]);
    return fetch(m.file).then(function (r) { if (!r.ok) throw new Error("Could not download the letters"); return r.arrayBuffer(); }).then(LOCK.open)
      .then(function (z) { return new Response(new Blob([z]).stream().pipeThrough(new DecompressionStream("gzip"))).text(); })
      .then(function (t) { cache[a] = JSON.parse(t); return cache[a]; });
  }
  function mins(w) { return Math.max(1, Math.round(w / 220)) + " min"; }
  function render() {
    if (!LOCK.unlocked()) { LOCK.askPass(render); return; }
    body().innerHTML = '<div class="dtLoad"><div class="spin"></div></div>';
    Promise.all(AUTH.map(function (a) { return load(a.id).catch(function () { return null; }); })).then(library);
  }
  function library(D) {
    var last = S.last && cache[S.last.a] ? cache[S.last.a].letters.filter(function (l) { return l.y === S.last.y; })[0] : null;
    var h = '<div class="scroll lnScroll ltWrap"><button class="btn" id="ltBk">' + icon("back") + 'Learn</button><h1 class="ltH1">Shareholder letters</h1>';
    if (last) h += '<button class="ltCont" id="ltCont"><span class="ltContK">Continue reading</span><b>' + esc(last.title) + "</b><small>" + esc(AUTH.filter(function (a) { return a.id === S.last.a; })[0].n) + " · " + last.y + "</small>" + icon("back") + "</button>";
    h += '<div class="ltCols">' + AUTH.map(function (a, k) { var d = D[k];
      var head = '<header class="ltAuth"><span class="ltMono">' + a.mono + "</span><div><h2>" + esc(a.n) + "</h2><p>" + esc(a.role) + "</p>" +
        (d ? "<small>" + d.letters.length + " letters · " + d.letters[0].y + "–" + d.letters[d.letters.length - 1].y + " · " + d.letters.reduce(function (s, l) { return s + l.words; }, 0).toLocaleString("en-IN") + " words</small>" : "") + "</div></header>";
      if (!d) return '<section class="ltCol">' + head + '<div class="ltEmpty">' + icon("note") + "<b>Letters coming soon</b><p>Send the Berkshire Hathaway letters PDF and they will appear here.</p></div></section>";
      return '<section class="ltCol">' + head + '<div class="ltList">' + d.letters.slice().reverse().map(function (l) {
        return '<button class="ltRow" data-a="' + a.id + '" data-y="' + l.y + '"><span class="ltY">' + l.y + '</span><span class="ltT"><b>' + esc(l.title) + "</b><small>" + mins(l.words) + " read" + (S.pos[a.id + l.y] > 0.05 ? " · " + Math.round(100 * Math.min(1, S.pos[a.id + l.y])) + "% read" : "") + "</small></span>" + icon("back") + "</button>"; }).join("") + "</div></section>"; }).join("") + "</div></div>";
    body().innerHTML = h;
    $("#ltBk").onclick = function () { tapSound(); LN.home(); };
    var c = $("#ltCont"); if (c) c.onclick = function () { tapSound(); read(S.last.a, S.last.y, true); };
    $$("[data-y]", body()).forEach(function (b) { b.onclick = function () { tapSound(); read(b.dataset.a, +b.dataset.y); }; });
  }
  function read(a, y, resume) {
    var d = cache[a]; if (!d) { render(); return; } var L = d.letters, i = L.map(function (l) { return l.y; }).indexOf(y); if (i < 0) return; var l = L[i], au = AUTH.filter(function (x) { return x.id === a; })[0];
    S.last = { a: a, y: y }; save();
    var first = true;
    var art = l.paras.map(function (p) {
      if (p.t === "h") return "<h2>" + esc(p.x) + "</h2>";
      if (p.t === "li") return '<p class="li">' + esc(p.x) + "</p>";
      var cls = first && !/^(to our|dear)/i.test(p.x) ? ' class="drop"' : ""; if (cls) first = false;
      return "<p" + cls + ">" + esc(p.x) + "</p>"; }).join("");
    body().innerHTML = '<div class="ltRead"><div class="ltProg"><i id="ltPi"></i></div><div class="ltBar"><button class="btn" id="ltBk">' + icon("back") + 'Letters</button><span class="ltAu">' + esc(au.n) + '</span><span style="flex:1"></span>' +
      '<button class="iconbtn" id="ltSm" aria-label="Smaller text">A−</button><button class="iconbtn" id="ltLg" aria-label="Bigger text">A+</button><button class="iconbtn" id="ltPrev" aria-label="Previous letter">' + icon("back") + '</button><button class="iconbtn coNext" id="ltNext" aria-label="Next letter">' + icon("back") + "</button></div>" +
      '<div class="ltGrid"><nav class="ltRail">' + L.map(function (x) { return '<button data-ry="' + x.y + '" class="' + (x.y === y ? "on" : "") + '">' + x.y + "</button>"; }).join("") + "</nav>" +
      '<article class="ltArt" id="ltArt" style="--fs:' + S.fs + 'px"><div class="ltKick">' + esc(au.n) + " · " + y + " shareholder letter</div><h1>" + esc(l.title) + '</h1><div class="ltMeta">' + mins(l.words) + " read · " + l.words.toLocaleString("en-IN") + " words</div>" + art +
      (i + 1 < L.length ? '<button class="ltNextC" id="ltNextC"><small>Next letter · ' + L[i + 1].y + "</small><b>" + esc(L[i + 1].title) + "</b></button>" : '<div class="ltEnd">You have reached the last letter.</div>') + "</article></div></div>";
    var sc = $("#ltArt").parentNode.parentNode, pi = $("#ltPi"), t;
    function prog() { var max = sc.scrollHeight - sc.clientHeight, f = max > 0 ? sc.scrollTop / max : 1; pi.style.width = (100 * f) + "%"; clearTimeout(t); t = setTimeout(function () { S.pos[a + y] = Math.max(S.pos[a + y] || 0, f); save(); }, 600); }
    sc.addEventListener("scroll", prog, { passive: true });
    if (resume && S.pos[a + y]) setTimeout(function () { sc.scrollTop = S.pos[a + y] * (sc.scrollHeight - sc.clientHeight) - 40; }, 30);
    var ry = $('.ltRail .on'); if (ry) ry.scrollIntoView({ block: "center" });
    $("#ltBk").onclick = function () { tapSound(); library(AUTH.map(function (x) { return cache[x.id] || null; })); };
    $("#ltPrev").onclick = function () { if (i > 0) { tapSound(); read(a, L[i - 1].y); } };
    $("#ltNext").onclick = function () { if (i + 1 < L.length) { tapSound(); read(a, L[i + 1].y); } };
    var nc = $("#ltNextC"); if (nc) nc.onclick = function () { tapSound(); read(a, L[i + 1].y); };
    $("#ltSm").onclick = function () { S.fs = Math.max(15, S.fs - 1); save(); $("#ltArt").style.setProperty("--fs", S.fs + "px"); };
    $("#ltLg").onclick = function () { S.fs = Math.min(26, S.fs + 1); save(); $("#ltArt").style.setProperty("--fs", S.fs + "px"); };
    $$("[data-ry]", body()).forEach(function (b) { b.onclick = function () { tapSound(); read(a, +b.dataset.ry); }; });
  }
  return { render: render };
})();
