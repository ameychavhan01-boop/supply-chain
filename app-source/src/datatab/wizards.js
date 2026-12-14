/* ================= MARKET WIZARDS (Learn) — the book as conversations =================
   Locked file (kind "book") made by scripts/data/mkbook.py from Amey's PDF. Not shown as pages:
   Traders (Parts I–V) -> interview as a chat (question bubble, answer card), "Think first" mode hides each
   answer until tapped, question index drawer, search across all answers, saved highlights.
   State in ST.learn.mw = {fs, think, last:{c,q}, pos:{c:q}, hl:[{c,q,p}]}.
   Book 2 (Amey, 14 Dec 2026): "The New Market Wizards" (locked file book-new-market-wizards, scripts/data/mkbook_nmw.py,
   chapter ids start with "n-") is merged into the SAME screen: Traders show two groups (one per book), search and
   highlights cover both. Interviews may have "after" (Schwager's closing comments) and footnotes (fn).
   Book 3 (Amey, 15 Dec 2026): "Hedge Fund Market Wizards" (book-hedge-fund-market-wizards, scripts/data/mkbook_hfmw.py,
   ids "h-"; answer paragraphs may be note = the author's italic explanation, nar = the author's narration; text may hold
   ^{63} / _{W} = raised / lowered characters). BOOK PICKER: the pill above the tabs opens a list "All books" + each book;
   the choice (ST.learn.mw.book, "" = all) filters Traders, Ask, Highlights, Book notes, the hero numbers and "Next". */
var MW = (function () {
  var B = null, IDS = ["book-market-wizards", "book-new-market-wizards", "book-hedge-fund-market-wizards"];
  var YEAR = { "Market Wizards": 1989, "The New Market Wizards": 1992, "Hedge Fund Market Wizards": 2012 };
  ST.learn = ST.learn || {}; ST.learn.mw = ST.learn.mw || { fs: 18, think: false, pos: {}, hl: [] };
  var S = ST.learn.mw, tab = "traders";
  function body() { return $("#learnBody"); }
  function metas() { return IDS.map(function (id) { return (window.SC_DATASETS || []).filter(function (x) { return x.kind === "book" && x.id === id; })[0]; }).filter(Boolean); }
  function one(m) {
    return fetch(m.file).then(function (r) { if (!r.ok) throw new Error("Could not download the book"); return r.arrayBuffer(); }).then(LOCK.open)
      .then(function (z) { return new Response(new Blob([z]).stream().pipeThrough(new DecompressionStream("gzip"))).text(); }).then(JSON.parse);
  }
  function load() {
    if (B) return Promise.resolve(B); var M = metas(); if (!M.length) return Promise.resolve(null);
    return Promise.all(M.map(one)).then(function (bs) { // both books on one screen
      var b0 = bs[0]; B = { title: b0.title, sub: b0.sub, author: b0.author, books: bs.map(function (b) { return b.title; }), meta: bs.map(function (b) { return { title: b.title, sub: b.sub, year: YEAR[b.title] }; }), parts: [], front: [], back: [] };
      bs.forEach(function (b, k) {
        function tag(c) { c.bk = b.title; return c; }
        b.parts.forEach(function (p) { p.ch.forEach(tag); B.parts.push(Object.assign({}, p, { bk: b.title, first: p === b.parts[0] })); });
        B.front = B.front.concat(b.front.map(tag)); B.back = B.back.concat(b.back.map(tag));
      });
      return B;
    });
  }
  function sel() { return S.book && B.books.indexOf(S.book) >= 0 ? S.book : ""; }          // "" = all books
  function inSel(c) { return !sel() || c.bk === sel(); }
  function parts() { return B.parts.filter(function (p) { return !sel() || p.bk === sel(); }); }
  function everything() { return B.front.concat([].concat.apply([], B.parts.map(function (p) { return p.ch; }))).concat(B.back); }
  function all() { return everything().filter(inSel).sort(function (a, b) { return B.books.indexOf(a.bk) - B.books.indexOf(b.bk); }); }
  function byId(id) { return everything().filter(function (c) { return c.id === id; })[0]; }
  function ivs() { return [].concat.apply([], parts().map(function (p) { return p.ch.filter(function (c) { return c.kind === "iv"; }); })); }
  function fmt(t) { return esc(t).replace(/\^\{([^}]{1,8})\}/g, "<sup>$1</sup>").replace(/_\{([^}]{1,8})\}/g, "<sub>$1</sub>"); }   // 10^{63}, P_{W}
  function cls(a) { return [a.li ? "li" : "", a.fn ? "fn" : "", a.note ? "note" : "", a.nar ? "nar" : ""].join(" ").trim(); }
  function mono(n) { var w = n.replace(/^Dr\.\s*/, "").replace(/,?\s*Jr\.?$/, "").split(/\s+/); return (w[0][0] + w[w.length - 1][0]).toUpperCase(); }
  function sur(n) { var w = n.replace(/,?\s*Jr\.?$/, "").split(/\s+/); return w[w.length - 1]; }
  function mins(w) { return Math.max(1, Math.round(w / 230)) + " min"; }
  function nm(c) { return c.kind === "iv" ? c.name : c.title.replace(/\*$/, "").replace(/\s*-\s*/, " — "); }
  function render() {
    if (!LOCK.unlocked()) { LOCK.askPass(render); return; }
    body().innerHTML = '<div class="dtLoad"><div class="spin"></div></div>';
    load().then(function (b) { if (!b) { body().innerHTML = '<div class="scroll lnScroll"><button class="btn" id="mwBk">' + icon("back") + 'Learn</button><div class="ltEmpty">' + icon("note") + "<b>Book not added yet</b></div></div>"; $("#mwBk").onclick = function () { LN.home(); }; return; } home(); })
      .catch(function (e) { body().innerHTML = '<div class="scroll lnScroll"><p class="muted">' + esc(e.message) + "</p></div>"; });
  }
  /* ---------- home ---------- */
  function home() {
    var I = ivs(), nq = I.reduce(function (s, c) { return s + c.qa.length; }, 0);
    var h = '<div class="scroll lnScroll mwWrap" id="mwHome"><button class="btn" id="mwBk">' + icon("back") + "Learn</button>" +
      '<header class="mwHero"><div class="mwHK">' + esc(B.author) + "</div><h1>" + esc(sel() || B.title) + "</h1><p>" + esc(sel() ? (B.meta.filter(function (m) { return m.title === sel(); })[0].sub + " · " + YEAR[sel()]) : B.books.length > 1 ? B.books.length + " books in one place" : B.sub) + '</p><div class="mwStats"><span><b>' + I.length + "</b>traders</span><span><b>" + nq.toLocaleString("en-IN") + "</b>questions</span><span><b>" + (sel() ? parts().length + "</b>parts" : B.books.length + "</b>" + (B.books.length > 1 ? "books" : "book")) + "</span><span><b>" + S.hl.filter(function (x) { var c = byId(x.c); return c && inSel(c); }).length + "</b>highlights</span></div></header>" +
      (B.books.length > 1 ? '<div class="mwPick"><button class="mwPickB" id="mwPickB" aria-expanded="false">' + icon("list") + "<span><small>Showing</small><b>" + esc(sel() || "All books") + '</b></span><i class="mwChev"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg></i></button><div class="mwPickL" id="mwPickL" role="listbox">' +
        [{ title: "", label: "All books", line: B.books.length + " books · " + everything().filter(function (c) { return c.kind === "iv"; }).length + " traders" }].concat(B.meta.map(function (m) {
          var I2 = B.parts.filter(function (p) { return p.bk === m.title; }).reduce(function (a, p) { return a.concat(p.ch.filter(function (c) { return c.kind === "iv"; })); }, []);
          return { title: m.title, label: m.title, line: (m.year ? m.year + " · " : "") + I2.length + " traders · " + I2.reduce(function (a, c) { return a + c.qa.length; }, 0).toLocaleString("en-IN") + " questions" }; }))
        .map(function (o, k) { return '<button class="mwPickI' + (o.title === sel() ? " on" : "") + '" data-book="' + esc(o.title) + '" role="option" aria-selected="' + (o.title === sel()) + '"><span class="mwPickN">' + (k ? k : icon("star")) + "</span><span><b>" + esc(o.label) + "</b><small>" + esc(o.line) + "</small></span>" + (o.title === sel() ? icon("check") : "") + "</button>"; }).join("") + "</div></div>" : "");
    var lc = S.last && byId(S.last.c); if (lc && !inSel(lc)) lc = null;
    if (lc) h += '<button class="ltCont" id="mwCont"><span class="ltContK">Continue the conversation</span><b>' + esc(nm(lc)) + "</b><small>" + (lc.kind === "iv" ? "Question " + (Math.min(S.last.q || 0, lc.qa.length - 1) + 1) + " of " + lc.qa.length : "Reading") + "</small>" + icon("back") + "</button>";
    h += '<div class="mwTabs">' + [["traders", "Traders"], ["ask", "Ask the wizards"], ["hl", "My highlights"], ["notes", "Book notes"]].map(function (t) { return '<button data-tab="' + t[0] + '" class="' + (tab === t[0] ? "on" : "") + '">' + t[1] + "</button>"; }).join("") + '</div><div id="mwPane"></div></div>';
    body().innerHTML = h;
    $("#mwBk").onclick = function () { tapSound(); if (typeof BK !== "undefined") BK.render(); else LN.home(); };
    var pb = $("#mwPickB"), pl = $("#mwPickL");
    if (pb) {
      pb.onclick = function (e) { e.stopPropagation(); tapSound(); var on = !pl.classList.contains("open"); pl.classList.toggle("open", on); pb.setAttribute("aria-expanded", on); };
      $$("[data-book]", pl).forEach(function (b) { b.onclick = function () { tapSound(); S.book = b.dataset.book; save(); home(); }; });
      document.addEventListener("click", function cl(e) { if (!document.body.contains(pl)) { document.removeEventListener("click", cl); return; } if (!pl.contains(e.target) && e.target !== pb) { pl.classList.remove("open"); pb.setAttribute("aria-expanded", "false"); } });
    }
    if (lc) $("#mwCont").onclick = function () { tapSound(); open(lc.id, S.last.q); };
    $$("[data-tab]", body()).forEach(function (b) { b.onclick = function () { tapSound(); tab = b.dataset.tab; $$("[data-tab]", body()).forEach(function (x) { x.classList.toggle("on", x === b); }); pane(); }; });
    pane();
  }
  function pane() {
    var p = $("#mwPane"), h = "";
    if (tab === "traders") {
      h = parts().map(function (pt) {
        return (pt.first && B.books.length > 1 && !sel() ? '<div class="mwBkH"><span>' + esc(pt.bk) + "</span></div>" : "") + '<section class="mwPart"><div class="mwPN"><span>Part ' + pt.n + "</span><h2>" + esc(pt.title) + '</h2></div><div class="mwGrid">' + pt.ch.map(card).join("") + "</div></section>"; }).join("");
    } else if (tab === "notes") {
      var lastBk = null;
      h = '<div class="mwNotes">' + B.front.concat(B.back).filter(inSel).sort(function (a, b) { return B.books.indexOf(a.bk) - B.books.indexOf(b.bk); }).map(function (c) { var hd = B.books.length > 1 && !sel() && c.bk !== lastBk ? '<div class="mwBkH sm"><span>' + esc(c.bk) + "</span></div>" : ""; lastBk = c.bk; return hd + '<button class="ltRow" data-open="' + c.id + '"><span class="ltT"><b>' + esc(nm(c)) + "</b><small>" + mins(c.words) + " read</small></span>" + icon("back") + "</button>"; }).join("") + "</div>";
    } else if (tab === "hl") {
      var H = S.hl.slice().reverse().map(function (x) { var c = byId(x.c); if (!c || !c.qa || !c.qa[x.q] || !inSel(c)) return ""; var a = c.qa[x.q].a[x.p] || c.qa[x.q].a[0];
        return '<div class="mwHl"><button class="mwHlT" data-open="' + c.id + '" data-q="' + x.q + '"><span class="mwAv sm">' + mono(c.name) + "</span><b>" + esc(c.name) + "</b><small>" + esc(c.qa[x.q].q) + '</small></button><p>' + esc(a.x) + '</p><button class="mwHlX" data-del="' + x.c + "|" + x.q + "|" + x.p + '">Remove</button></div>'; }).join("");
      h = H || '<div class="ltEmpty">' + starIcon(false) + "<b>No highlights yet</b><p>Tap the star on any answer to keep it here.</p></div>";
    } else {
      h = '<div class="mwAsk"><input id="mwQ" type="search" placeholder="Search every answer — risk, losing, discipline, stops…" autocomplete="off"><div class="mwChips">' +
        ["risk", "losing", "discipline", "patience", "stop", "fear", "size", "trend", "mistake", "fundamental"].map(function (w) { return '<button data-w="' + w + '">' + w + "</button>"; }).join("") + '</div><div id="mwRes"></div></div>';
    }
    p.innerHTML = h;
    $$("[data-open]", p).forEach(function (b) { b.onclick = function () { tapSound(); open(b.dataset.open, b.dataset.q != null ? +b.dataset.q : null); }; });
    $$("[data-del]", p).forEach(function (b) { b.onclick = function () { var k = b.dataset.del.split("|"); S.hl = S.hl.filter(function (x) { return !(x.c === k[0] && x.q === +k[1] && x.p === +k[2]); }); save(); pane(); }; });
    var q = $("#mwQ");
    if (q) { var t; q.oninput = function () { clearTimeout(t); t = setTimeout(function () { search(q.value); }, 200); };
      $$("[data-w]", p).forEach(function (b) { b.onclick = function () { tapSound(); q.value = b.dataset.w; search(b.dataset.w); }; }); if (pendQ) { q.value = pendQ; search(pendQ); pendQ = null; } }
  }
  function card(c) {
    if (c.kind !== "iv") return '<button class="mwCard ess" data-open="' + c.id + '"><span class="mwAv">' + icon("note") + "</span><b>" + esc(nm(c)) + "</b><small>" + mins(c.words) + " read</small></button>";
    var at = S.pos[c.id] || 0, done = at > 0 ? Math.min(100, Math.round(100 * (at + 1) / c.qa.length)) : 0;
    return '<button class="mwCard" data-open="' + c.id + '"><span class="mwAv">' + mono(c.name) + "</span><b>" + esc(c.name) + "</b><i>" + esc(c.sub) + "</i><small>" + c.qa.length + " questions · " + mins(c.words) + (done ? " · at question " + (at + 1) : "") + "</small></button>";
  }
  function search(w) {
    var r = $("#mwRes"); w = (w || "").trim(); if (w.length < 3) { r.innerHTML = ""; return; }
    var re = new RegExp("\\b" + w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i"), out = [], n = 0;
    ivs().forEach(function (c) { c.qa.forEach(function (x, qi) { x.a.forEach(function (a) { if (re.test(a.x) || re.test(x.q)) { n++; if (out.length < 60 && !out.some(function (o) { return o.c === c && o.qi === qi; })) out.push({ c: c, qi: qi, a: a.x }); } }); }); });
    function snip(s) { var m = s.search(re); if (m < 0) return esc(s.slice(0, 200)) + (s.length > 200 ? "…" : ""); var st = Math.max(0, m - 90), en = Math.min(s.length, m + 160); if (st) st = s.indexOf(" ", st) + 1; if (en < s.length) en = Math.max(m + w.length, s.lastIndexOf(" ", en)); var x = s.slice(st, en);
      return (st ? "…" : "") + esc(x).replace(new RegExp("(" + w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "\\w*)", "ig"), "<mark>$1</mark>") + (en < s.length ? "…" : ""); }
    r.innerHTML = '<div class="mwRN">' + (n ? n + " places in " + out.reduce(function (s, o) { return s.indexOf(o.c) < 0 ? s.concat([o.c]) : s; }, []).length + " interviews" + (out.length >= 60 ? " · first 60 shown" : "") : "Nothing found") + "</div>" +
      out.map(function (o) { return '<button class="mwHit" data-open="' + o.c.id + '" data-q="' + o.qi + '"><span class="mwAv sm">' + mono(o.c.name) + "</span><span><b>" + esc(o.c.name) + "</b><small>" + esc(o.c.qa[o.qi].q) + "</small><p>" + snip(o.a) + "</p></span></button>"; }).join("");
    $$("[data-open]", r).forEach(function (b) { b.onclick = function () { tapSound(); open(b.dataset.open, +b.dataset.q); }; });
  }
  /* ---------- reader ---------- */
  function isHl(c, q, p) { return S.hl.some(function (x) { return x.c === c && x.q === q && x.p === p; }); }
  function open(id, q) {
    var c = byId(id); if (!c) return; var L = all(), i = L.indexOf(c);
    S.last = { c: id, q: q != null ? q : (S.pos[id] || 0) }; save();
    var bar = '<div class="ltProg"><i id="mwPi"></i></div><div class="ltBar mwBar"><button class="btn" id="mwBk">' + icon("back") + "Market Wizards</button>" +
      (c.kind === "iv" ? '<span class="mwAv sm">' + mono(c.name) + '</span><span class="ltAu">' + esc(c.name) + "</span>" : '<span class="ltAu">' + esc(nm(c)) + "</span>") + '<span style="flex:1"></span>' +
      (c.kind === "iv" ? '<button class="mwTog' + (S.think ? " on" : "") + '" id="mwThink" title="Hide each answer until you tap it">Think first</button><button class="iconbtn" id="mwIdx" aria-label="All questions">' + icon("list") + "</button>" : "") +
      '<button class="iconbtn" id="mwSm" aria-label="Smaller text">A−</button><button class="iconbtn" id="mwLg" aria-label="Bigger text">A+</button></div>';
    var h;
    if (c.kind === "iv") {
      h = '<div class="mwChat" id="mwArt" style="--fs:' + S.fs + 'px"><header class="mwTop"><span class="mwAv big">' + mono(c.name) + '</span><div class="ltKick">In conversation with</div><h1>' + esc(c.name) + "</h1><p>" + esc(c.sub) + '</p><div class="ltMeta">' + c.qa.length + " questions · " + mins(c.words) + " read</div></header>" +
        (c.intro.length ? '<details class="mwIntro"' + (S.pos[id] ? "" : " open") + '><summary><b>Before the interview</b><small>' + esc(B.author) + " sets the scene</small></summary>" + c.intro.map(function (p) { return p.h ? "<h3>" + fmt(p.x) + "</h3>" : '<p class="' + cls(p) + '">' + fmt(p.x) + "</p>"; }).join("") + "</details>" : "") +
        c.qa.map(function (x, qi) {
          return '<div class="mwQA' + (S.think ? " thk" : "") + '" id="mwq' + qi + '" data-qi="' + qi + '"><div class="mwQ"><span class="mwAv sm jw">JS</span><p>' + fmt(x.q) + '</p></div><div class="mwA"><span class="mwAv sm">' + mono(c.name) + '</span><div class="mwAB">' +
            x.a.map(function (a, pi) { return a.h ? "<h3>" + fmt(a.x) + "</h3>" : '<p class="' + cls(a) + (isHl(id, qi, pi) ? " hl" : "") + '" data-p="' + pi + '">' + fmt(a.x) + "</p>"; }).join("") +
            '<button class="mwStar' + (x.a.some(function (a, pi) { return isHl(id, qi, pi); }) ? " on" : "") + '" aria-label="Highlight">' + starIcon(x.a.some(function (a, pi) { return isHl(id, qi, pi); })) + "</button></div>" +
            '<button class="mwReveal">Tap to see ' + esc(sur(c.name)) + "'s answer</button></div></div>"; }).join("") +
        (c.after && c.after.length ? '<section class="mwAfter"><div class="mwAfK">After the interview</div><small>' + esc(B.author) + "'s closing thoughts</small>" + c.after.map(function (p) { return p.h ? "<h3>" + fmt(p.x) + "</h3>" : '<p class="' + cls(p) + '">' + fmt(p.x) + "</p>"; }).join("") + "</section>" : "");
    } else {
      h = '<article class="ltArt mwEss" id="mwArt" style="--fs:' + (S.fs + 1) + 'px"><div class="ltKick">' + esc(c.bk || "Market Wizards") + ' · Book notes</div><h1>' + esc(nm(c)) + '</h1><div class="ltMeta">' + mins(c.words) + " read</div>" +
        c.paras.map(function (p) { return p.h ? "<h2>" + fmt(p.x) + "</h2>" : '<p class="' + cls(p) + '">' + fmt(p.x) + "</p>"; }).join("");
    }
    var nx = L[i + 1];
    h += nx ? '<button class="ltNextC" id="mwNextC"><small>Next · ' + (nx.kind === "iv" ? "interview" : "chapter") + "</small><b>" + esc(nm(nx)) + "</b>" + (nx.kind === "iv" ? "<span class=\"muted\">" + esc(nx.sub) + "</span>" : "") + "</button>" : '<div class="ltEnd">You have reached the end of the book.</div>';
    h += c.kind === "iv" ? "</div>" : "</article>";
    body().innerHTML = '<div class="ltRead" id="mwRead">' + bar + '<div class="mwBody">' + h + "</div>" + (c.kind === "iv" ? '<aside class="mwDrawer" id="mwDr"><div class="mwDrH"><b>All questions</b><button class="iconbtn" id="mwDrX">' + icon("x") + '</button></div><div class="mwDrL">' + c.qa.map(function (x, qi) { return '<button data-jq="' + qi + '"><span>' + (qi + 1) + "</span>" + esc(x.q) + "</button>"; }).join("") + "</div></aside>" : "") + "</div>";
    var sc = $("#mwRead"), pi = $("#mwPi"), t;
    $("#mwBk").onclick = function () { tapSound(); home(); };
    $("#mwSm").onclick = function () { S.fs = Math.max(14, S.fs - 1); save(); $("#mwArt").style.setProperty("--fs", (S.fs + (c.kind === "iv" ? 0 : 1)) + "px"); };
    $("#mwLg").onclick = function () { S.fs = Math.min(26, S.fs + 1); save(); $("#mwArt").style.setProperty("--fs", (S.fs + (c.kind === "iv" ? 0 : 1)) + "px"); };
    var nc = $("#mwNextC"); if (nc) nc.onclick = function () { tapSound(); open(nx.id, 0); sc.scrollTop = 0; };
    if (c.kind === "iv") {
      var QA = $$(".mwQA", sc);
      function cur() { var top = sc.getBoundingClientRect().top + 90, k = 0; for (var n = 0; n < QA.length; n++) { if (QA[n].getBoundingClientRect().top <= top) k = n; else break; } return k; }
      sc.addEventListener("scroll", function () { var max = sc.scrollHeight - sc.clientHeight; pi.style.width = (max > 0 ? 100 * sc.scrollTop / max : 100) + "%";
        clearTimeout(t); t = setTimeout(function () { var k = cur(); S.pos[id] = Math.max(S.pos[id] || 0, k); S.last = { c: id, q: k }; save(); }, 500); }, { passive: true });
      QA.forEach(function (el) { var qi = +el.dataset.qi;
        $(".mwReveal", el).onclick = function () { tapSound(); el.classList.remove("thk"); };
        $(".mwStar", el).onclick = function (e) { e.stopPropagation(); tapSound(); var on = isHl(id, qi, 0) || S.hl.some(function (x) { return x.c === id && x.q === qi; });
          if (on) S.hl = S.hl.filter(function (x) { return !(x.c === id && x.q === qi); }); else S.hl.push({ c: id, q: qi, p: 0 });
          save(); this.classList.toggle("on", !on); this.innerHTML = starIcon(!on); $$("p[data-p]", el).forEach(function (p) { p.classList.toggle("hl", !on && p.dataset.p === "0"); }); };
        $$("p[data-p]", el).forEach(function (p) { p.ondblclick = function () { var pi2 = +p.dataset.p; if (isHl(id, qi, pi2)) S.hl = S.hl.filter(function (x) { return !(x.c === id && x.q === qi && x.p === pi2); }); else S.hl.push({ c: id, q: qi, p: pi2 }); save(); p.classList.toggle("hl"); var any = S.hl.some(function (x) { return x.c === id && x.q === qi; }); var st = $(".mwStar", el); st.classList.toggle("on", any); st.innerHTML = starIcon(any); }; });
      });
      $("#mwThink").onclick = function () { tapSound(); S.think = !S.think; save(); this.classList.toggle("on", S.think); QA.forEach(function (el) { el.classList.toggle("thk", S.think); }); };
      var dr = $("#mwDr");
      $("#mwIdx").onclick = function () { tapSound(); dr.classList.toggle("open"); var k = cur(); $$("[data-jq]", dr).forEach(function (b) { b.classList.toggle("on", +b.dataset.jq === k); }); var o = $("[data-jq].on", dr); if (o) o.scrollIntoView({ block: "center" }); };
      $("#mwDrX").onclick = function () { dr.classList.remove("open"); };
      $$("[data-jq]", dr).forEach(function (b) { b.onclick = function () { tapSound(); dr.classList.remove("open"); jump(+b.dataset.jq); }; });
      function jump(k) { var el = $("#mwq" + k); if (!el) return; el.classList.remove("thk"); sc.scrollTop += el.getBoundingClientRect().top - sc.getBoundingClientRect().top - 70; el.classList.add("flash"); setTimeout(function () { el.classList.remove("flash"); }, 1600); }
      if (q != null && q > 0) setTimeout(function () { jump(q); }, 40); else sc.scrollTop = 0;
    } else {
      sc.addEventListener("scroll", function () { var max = sc.scrollHeight - sc.clientHeight; pi.style.width = (max > 0 ? 100 * sc.scrollTop / max : 100) + "%"; }, { passive: true });
    }
  }
  var pendQ = null;
  function ask(q) { tab = "ask"; pendQ = q; render(); }
  return { render: render, ask: ask, pend: function () { var q = pendQ; pendQ = null; return q; } };
})();
