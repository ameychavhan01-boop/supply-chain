/* ================= NEWS FROM GMAIL (Bloomberg every 12 hours, Screener every day) =================
   Locked, append-only files made by scripts/news/mknews.py (one file per run; old files never change).
   Bloomberg: short headline + summary in our own words + link to the article (Amey's membership opens it).
   Screener: the watchlist "announcements / insider trades" email, one row per filing.
   Home shows only the newest window (Bloomberg: last 12 hours; Screener: latest day); Data › Bloomberg / Screener keep everything. */
var NW = (function () {
  var cache = {}, S = { q: "", f: "all", n: 60 };
  var IMPC = { 3: "big", 2: "mid", 1: "" };
  var PRI = ["Results", "Order / contract", "Deal / M&A", "Fund raise", "Management change", "Dividend / buyback", "Insider trade", "Credit rating", "Penalty / legal", "Capacity / plant", "Analyst / investor meet", "Screen alert", "Other"];
  function meta(src) { return (window.SC_DATASETS || []).filter(function (x) { return x.kind === "news" && x.src === src; })[0]; }
  function one(f) {
    if (cache[f]) return cache[f];
    return (cache[f] = fetch(f).then(function (r) { if (!r.ok) throw new Error("Could not download " + f); return r.arrayBuffer(); }).then(LOCK.open)
      .then(function (z) { return new Response(new Blob([z]).stream().pipeThrough(new DecompressionStream("gzip"))).text(); })
      .then(function (t) { return JSON.parse(t).items || []; })
      .catch(function (e) { delete cache[f]; throw e; }));
  }
  /* since = unix seconds: only open the files that cover it (Home); null = every file (Data page) */
  function load(src, since) {
    var m = meta(src); if (!m) return Promise.resolve([]);
    var C = (m.chunks || []).filter(function (c) { return since == null || c.b >= since; });
    return Promise.all(C.map(function (c) { return one(c.f); })).then(function (L) {
      var seen = {}, out = [];
      L.forEach(function (a) { a.forEach(function (x) { if (!seen[x.mid]) { seen[x.mid] = 1; out.push(x); } }); });
      return out.sort(function (a, b) { return b.t - a.t; });
    });
  }
  function tm(t) { return new Date(t * 1000).toLocaleTimeString("en-IN", { hour: "numeric", minute: "2-digit", hour12: true, timeZone: "Asia/Kolkata" }).replace(/am|pm/, function (x) { return x.toUpperCase(); }); }
  function dayKey(t) { return new Date(t * 1000).toLocaleDateString("en-CA", { timeZone: "Asia/Kolkata" }); }
  function dayName(k) { var p = k.split("-"), d = new Date(+p[0], +p[1] - 1, +p[2]), now = dayKey(Date.now() / 1000), y = dayKey(Date.now() / 1000 - 86400);
    return k === now ? "Today" : k === y ? "Yesterday" : d.toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long", year: "numeric" }); }
  function inWatch(x) { var W = ST.watch || []; var n = (x.co || "").toLowerCase().replace(/[^a-z0-9]/g, "");
    return W.some(function (w) { return (x.nse && w.nse && w.nse === x.nse) || (n && (w.n || "").toLowerCase().replace(/[^a-z0-9]/g, "").indexOf(n.slice(0, 8)) === 0); }); }

  /* ---------- one Bloomberg row / one Screener company group ---------- */
  function bRow(x, i) {
    return '<li><button data-bi="' + i + '"' + (x.imp === 3 ? ' class="big"' : "") + '><small>' + esc(x.nl) + " · " + tm(x.t) + (x.in ? ' · <i>India</i>' : "") + "</small><b>" + esc(x.h) + "</b><span>" + esc(x.s) + "</span></button></li>";
  }
  function bOpen(x) {
    openModal(esc(x.h), "<p>" + esc(x.s) + "</p>" +
      (x.co && x.co.length ? "<h4>Companies</h4><p>" + x.co.map(function (c) { return '<span class="nwCo"' + wlA(c.n, c.nse) + ">" + esc(c.n) + (c.nse ? " <small>" + esc(c.nse) + "</small>" : "") + "</span>"; }).join(" ") + "</p>" : "") +
      (x.tags && x.tags.length ? '<p class="nwTags">' + x.tags.map(function (t) { return "<span>" + esc(t) + "</span>"; }).join("") + "</p>" : "") +
      '<p class="small muted">From your Bloomberg email “' + esc(x.nl) + "”, " + tm(x.t) + ", " + esc(dayName(dayKey(x.t))) + ". Summary in simple words — open Bloomberg for the full story.</p>" +
      '<div class="row">' + (x.url ? '<a class="btn acc" href="' + esc(x.url) + '" target="_blank" rel="noopener">Open in Bloomberg</a>' : "") + (x.mail ? '<a class="btn" href="' + esc(x.mail) + '" target="_blank" rel="noopener">Open the email</a>' : "") + "</div>");
  }
  function group(items) { // Screener: one group per company, most important first
    var G = {}, order = [];
    items.forEach(function (x) { var k = x.co; if (!G[k]) { G[k] = { co: x.co, nse: x.nse, day: x.day, imp: 0, L: [] }; order.push(k); } var g = G[k]; g.L.push(x); g.imp = Math.max(g.imp, x.imp); if (!g.nse && x.nse) g.nse = x.nse; });
    var out = order.map(function (k) { var g = G[k]; g.w = inWatch(g); g.L.sort(function (a, b) { return b.imp - a.imp || PRI.indexOf(a.cat) - PRI.indexOf(b.cat); }); return g; });
    return out.sort(function (a, b) { return b.imp - a.imp || (b.w ? 1 : 0) - (a.w ? 1 : 0) || PRI.indexOf(a.L[0].cat) - PRI.indexOf(b.L[0].cat); });
  }
  function sRow(g, i) {
    var cats = []; g.L.forEach(function (x) { if (cats.indexOf(x.cat) < 0) cats.push(x.cat); });
    return '<li><button data-si="' + i + '"' + (g.imp === 3 ? ' class="big"' : "") + '><small>' + cats.map(esc).join(" · ") + (g.w ? ' · <i>★ Watchlist</i>' : "") + '</small><b' + wlA(g.co, g.nse) + ">" + esc(g.co) + "</b><span>" + esc(g.L[0].x) + (g.L.length > 1 ? " (+" + (g.L.length - 1) + " more)" : "") + "</span></button></li>";
  }
  function sOpen(g) {
    openModal(esc(g.co), g.L.map(function (x) { return '<div class="nwF"><span class="nwCat">' + esc(x.cat) + "</span><p>" + esc(x.x) + "</p></div>"; }).join("") +
      '<p class="small muted">From your Screener watchlist email of ' + esc(dayName(g.day)) + ". Company filings and screen alerts — facts, not tips.</p>" +
      '<div class="row">' + (g.nse ? '<a class="btn acc" href="https://www.screener.in/company/' + encodeURIComponent(g.nse) + '/" target="_blank" rel="noopener">Open on Screener</a>' : "") + (g.L[0].mail ? '<a class="btn" href="' + esc(g.L[0].mail) + '" target="_blank" rel="noopener">Open the email</a>' : "") + "</div>");
  }

  /* ---------- Home: two boxes at the bottom ---------- */
  function lockBox(el, title) {
    el.innerHTML = '<div class="hmBh"><h3>' + title + '</h3></div><button class="hmLock">' + icon("info") + "<b>Locked</b><span>Tap to unlock with your password</span></button>";
    $(".hmLock", el).onclick = function () { tapSound(); LOCK.askPass(function () { if (typeof HM !== "undefined") HM.unlocked(); }); };
  }
  function homeBoxes() {
    var bb = $("#hmBb"), sc = $("#hmSc"); if (!bb || !sc) return;
    var mb = meta("bloomberg"), ms = meta("screener");
    [[bb, mb, "Bloomberg — last 12 hours", "bloomberg"], [sc, ms, "Screener — company updates", "screener"]].forEach(function (a) {
      var el = a[0], m = a[1], title = a[2], src = a[3];
      var info = function (t) { if (typeof HM !== "undefined" && HM.nwInfo) HM.nwInfo(src, t); };
      if (!m || !m.count) { el.innerHTML = '<div class="hmBh"><h3>' + title + '</h3></div><p class="hmNA">First update comes with the next run (7:40 AM / 7:40 PM)</p>'; info("first update at 7:40"); return; }
      if (!LOCK.unlocked()) { lockBox(el, title); info("locked — tap to open"); return; }
      el.innerHTML = '<div class="hmBh"><h3>' + title + '</h3></div><div class="dtLoad"><div class="spin"></div></div>';
      var lastC = (m.chunks || [])[m.chunks.length - 1] || {}, since = src === "bloomberg" ? Math.min(m.last - 12 * 3600, lastC.a || m.last) : m.last - 3 * 86400; // newest 12 hours (the whole latest batch)
      load(src, since).then(function (L) {
        var head = '<div class="hmBh"><h3>' + title + '</h3><span class="hmSub">' + esc(m.date || "") + '</span><button class="nwAll" data-all="' + src + '">See all</button></div>';
        if (src === "bloomberg") {
          var N = L.filter(function (x) { return x.t >= since; }).sort(function (a, b) { return b.imp - a.imp || (b.in ? 1 : 0) - (a.in ? 1 : 0) || b.t - a.t; }).slice(0, 8);
          el.innerHTML = head + (N.length ? '<ol class="nwL">' + N.map(bRow).join("") + "</ol>" : '<p class="hmNA">No Bloomberg emails in the last 12 hours</p>');
          info(N.length ? N.length + (N.length === 1 ? " story" : " stories") + " · last 12 hours" : "nothing in the last 12 hours");
          $$("[data-bi]", el).forEach(function (b) { b.onclick = function () { if (WL.recent && WL.recent()) return; tapSound(); bOpen(N[+b.dataset.bi]); }; });
        } else {
          var day = L.length ? L.reduce(function (a, x) { return x.day > a ? x.day : a; }, "") : "";
          var G = group(L.filter(function (x) { return x.day === day; })), more = G.length - 8;
          el.innerHTML = head.replace(esc(m.date || ""), esc(day ? dayName(day) : "")) + (G.length ? '<ol class="nwL">' + G.slice(0, 8).map(sRow).join("") + "</ol>" + (more > 0 ? '<button class="nwMore" data-all="screener">+ ' + more + " more companies</button>" : "") : '<p class="hmNA">No Screener updates yet</p>');
          $$("[data-si]", el).forEach(function (b) { b.onclick = function () { if (WL.recent && WL.recent()) return; tapSound(); sOpen(G[+b.dataset.si]); }; });
          info(G.length ? G.length + (G.length === 1 ? " company" : " companies") + " · " + (day ? dayName(day) : "") : "no updates yet");
        }
        $$("[data-all]", el).forEach(function (b) { b.onclick = function () { tapSound(); showTab("data"); location.hash = "data=news-" + b.dataset.all; open(b.dataset.all); }; });
      }).catch(function () { el.innerHTML = '<div class="hmBh"><h3>' + title + '</h3></div><p class="hmNA">Could not open the news file — check the internet once, then it works offline</p>'; });
    });
  }

  /* ---------- Data › Bloomberg / Screener: full history ---------- */
  function open(src) {
    var m = meta(src), body = $("#dataBody"); if (!m) { DT.home(); return; }
    if (!LOCK.unlocked()) { LOCK.askPass(function () { open(src); }); return; }
    S = { q: "", f: "all", n: 60 };
    body.innerHTML = '<div class="dtLoad"><div class="spin"></div><p class="muted">Opening ' + esc(m.title) + "…</p></div>";
    load(src, null).then(function (L) { page(src, m, L); }).catch(function (e) {
      body.innerHTML = '<div class="scroll lnScroll"><button class="btn" id="nwBk">' + icon("back") + "Data</button><p>" + esc(e.message || "Could not open") + "</p></div>"; $("#nwBk").onclick = DT.home; });
  }
  function page(src, m, L) {
    var body = $("#dataBody"), isB = src === "bloomberg";
    var chips = [["all", "All"]];
    if (isB) { chips.push(["in", "India"], ["big", "Big news"]); var c = {}; L.forEach(function (x) { c[x.nl] = (c[x.nl] || 0) + 1; }); Object.keys(c).sort(function (a, b) { return c[b] - c[a]; }).slice(0, 10).forEach(function (k) { chips.push(["nl:" + k, k]); }); }
    else { chips.push(["w", "★ My Watchlist"]); PRI.forEach(function (k) { if (L.some(function (x) { return x.cat === k; })) chips.push(["cat:" + k, k]); }); }
    body.innerHTML = '<div class="scroll lnScroll nwPage"><button class="btn" id="nwBk">' + icon("back") + 'Data</button><h1>' + esc(m.title) + '</h1><p class="muted small">' +
      (isB ? "Summaries of your Bloomberg emails, added every 12 hours (7:40 AM and 7:40 PM). Nothing is ever deleted." : "Your Screener watchlist email (company filings), added every morning at 7:40 AM. Nothing is ever deleted.") +
      " Last update: " + esc(m.date || "") + " · " + m.count + " saved</p>" +
      '<input class="dtIn nwQ" id="nwQ" placeholder="Search ' + (isB ? "headlines, companies, topics" : "company or filing") + '" value="' + esc(S.q) + '"><div class="nwChips" id="nwChips">' +
      chips.map(function (c) { return '<button data-f="' + esc(c[0]) + '"' + (S.f === c[0] ? ' class="on"' : "") + ">" + esc(c[1]) + "</button>"; }).join("") + '</div><div id="nwList"></div></div>';
    $("#nwBk").onclick = function () { tapSound(); DT.home(); };
    $("#nwQ").oninput = function () { S.q = this.value; S.n = 60; list(); };
    $$("#nwChips button").forEach(function (b) { b.onclick = function () { tapSound(); S.f = b.dataset.f; S.n = 60; $$("#nwChips button").forEach(function (y) { y.classList.toggle("on", y === b); }); list(); }; });
    function list() {
      var q = S.q.trim().toLowerCase(), F = L.filter(function (x) {
        if (isB) { if (S.f === "in" && !x.in) return false; if (S.f === "big" && x.imp !== 3) return false; if (S.f.indexOf("nl:") === 0 && x.nl !== S.f.slice(3)) return false; }
        else { if (S.f === "w" && !inWatch(x)) return false; if (S.f.indexOf("cat:") === 0 && x.cat !== S.f.slice(4)) return false; }
        if (!q) return true;
        var hay = isB ? [x.h, x.s, x.nl, (x.tags || []).join(" "), (x.co || []).map(function (c) { return c.n + " " + (c.nse || ""); }).join(" ")].join(" ") : [x.co, x.nse, x.x, x.cat].join(" ");
        return hay.toLowerCase().indexOf(q) >= 0;
      });
      var out = "", shown = 0, D = {}, days = [];
      F.forEach(function (x) { var k = isB ? dayKey(x.t) : x.day; if (!D[k]) { D[k] = []; days.push(k); } D[k].push(x); });
      var map = [];
      days.forEach(function (k) {
        if (shown >= S.n) return;
        var rows = isB ? D[k] : group(D[k]); rows = rows.slice(0, S.n - shown); shown += rows.length;
        out += '<h3 class="nwDay">' + esc(dayName(k)) + " <small>" + rows.length + "</small></h3><ol class=\"nwL\">" + rows.map(function (r) { map.push(r); return isB ? bRow(r, map.length - 1) : sRow(r, map.length - 1); }).join("") + "</ol>";
      });
      $("#nwList").innerHTML = (out || '<p class="muted">Nothing found.</p>') + (F.length > shown ? '<button class="btn nwMore2" id="nwMore">Show more</button>' : "");
      $$("#nwList [data-bi]").forEach(function (b) { b.onclick = function () { if (WL.recent && WL.recent()) return; tapSound(); bOpen(map[+b.dataset.bi]); }; });
      $$("#nwList [data-si]").forEach(function (b) { b.onclick = function () { if (WL.recent && WL.recent()) return; tapSound(); sOpen(map[+b.dataset.si]); }; });
      if ($("#nwMore")) $("#nwMore").onclick = function () { tapSound(); S.n += 60; list(); };
    }
    list();
  }
  return { home: homeBoxes, open: open, meta: meta };
})();
