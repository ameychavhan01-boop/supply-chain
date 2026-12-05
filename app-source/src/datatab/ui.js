/* ================= APP LOCK + DATA TAB =================
   Lock: the password never leaves this iPad. Password -> PBKDF2 -> private key (kept on this iPad after the first unlock).
   Data cards are locked files (data/<id>.bin) made by scripts/data/mkdata.py; only the private key opens them. */
var LOCK = (function () {
  var LK = window.SC_LOCK, KEYD = "sc_lock_d", pk = null;
  var te = new TextEncoder();
  function u8(s) { var b = atob(s.replace(/-/g, "+").replace(/_/g, "/")), u = new Uint8Array(b.length); for (var i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return u; }
  function b64u(u) { var s = ""; for (var i = 0; i < u.length; i++) s += String.fromCharCode(u[i]); return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, ""); }
  var subtle = window.crypto && window.crypto.subtle;
  function norm(p) { return p.normalize("NFKC").toLowerCase().replace(/[\s\u2010-\u2015\u2212_-]+/g, "-").replace(/^-+|-+$/g, ""); } // same rule as scripts/data/crypt.js
  function keyOf(d) { return subtle.importKey("jwk", { kty: "EC", crv: "P-256", d: d, x: LK.x, y: LK.y, ext: true }, { name: "ECDH", namedCurve: "P-256" }, false, ["deriveBits"]); }
  function openBytes(buf, key) {
    var u = new Uint8Array(buf);
    return subtle.importKey("raw", u.slice(0, 65), { name: "ECDH", namedCurve: "P-256" }, false, []).then(function (eph) {
      return subtle.deriveBits({ name: "ECDH", public: eph }, key, 256);
    }).then(function (sh) { sh = new Uint8Array(sh); var t = te.encode("jsr-data-v1"), c = new Uint8Array(sh.length + t.length); c.set(sh); c.set(t, sh.length); return subtle.digest("SHA-256", c); })
      .then(function (k) { return subtle.importKey("raw", k, "AES-GCM", false, ["decrypt"]); })
      .then(function (k) { return subtle.decrypt({ name: "AES-GCM", iv: u.slice(65, 77) }, k, u.slice(77)); });
  }
  function tryD(d) { return keyOf(d).then(function (k) { return openBytes(u8(LK.check), k).then(function (r) { if (new TextDecoder().decode(r) !== "JSR-OK") throw 0; pk = k; return true; }); }); }
  function fromPass(p) {
    return subtle.importKey("raw", te.encode(norm(p)), "PBKDF2", false, ["deriveBits"]).then(function (b) {
      return subtle.deriveBits({ name: "PBKDF2", salt: u8(LK.salt), iterations: LK.iter, hash: "SHA-256" }, b, 256);
    }).then(function (bits) { var d = b64u(new Uint8Array(bits)); return tryD(d).then(function () { try { localStorage.setItem(KEYD, d); } catch (e) {} }); });
  }
  var gate = $("#lock");
  function done() { gate.classList.add("off"); setTimeout(function () { gate.classList.add("hide"); }, 400); }
  function show() {
    gate.innerHTML = '<div class="lkBox"><div class="lkLogo">EQ</div><h1>Research Platform</h1><p class="muted">Private app. Type your password to open it.</p>' +
      '<form id="lkF" autocomplete="off"><div class="lkIn"><input id="lkP" type="password" inputmode="numeric" pattern="[0-9]*" placeholder="6-digit password" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="go"><button type="button" id="lkEye">Show</button></div><button class="btn acc" id="lkGo">Unlock</button></form><p class="lkErr" id="lkE"></p>' +
      '<p class="small muted">This iPad remembers it after the first time. Settings › Privacy › Lock locks it again.</p></div>';
    var f = $("#lkF"), p = $("#lkP"), e = $("#lkE");
    $("#lkEye").onclick = function () { var sh = p.type === "password"; p.type = sh ? "text" : "password"; this.textContent = sh ? "Hide" : "Show"; p.focus(); };
    setTimeout(function () { p.focus(); }, 200);
    f.onsubmit = function (ev) { ev.preventDefault(); if (!p.value) return; e.textContent = "Checking… (takes 1–2 seconds)"; $("#lkGo").disabled = true;
      fromPass(p.value).then(function () { tapSound(); done(); }).catch(function () { e.textContent = "Wrong password. Try again."; $("#lkGo").disabled = false; p.select(); f.classList.remove("shake"); void f.offsetWidth; f.classList.add("shake"); }); };
  }
  function start() {
    if (!LK || !subtle) { done(); return; }
    var d = null; try { d = localStorage.getItem(KEYD); } catch (e) {}
    var local = location.protocol === "file:" || location.hostname === "localhost"; // local test copies (app checks) skip the front door; Data cards still need the password
    pend = (d ? tryD(d) : Promise.reject()); pend.then(done).catch(function () { try { localStorage.removeItem(KEYD); } catch (e) {} if (local) done(); else show(); });
  }
  function lockNow() { try { localStorage.removeItem(KEYD); } catch (e) {} pk = null; location.reload(); }
  function open(buf) { if (!pk) return Promise.reject(new Error("locked")); return openBytes(buf, pk); }
  var pend = null;
  return { start: start, open: open, lockNow: lockNow, unlocked: function () { return !!pk; }, askPass: function (cb) {
    if (pend && !pk) { var w = pend; pend = null; w.then(function () { cb(); }, function () { LOCK.askPass(cb); }); return; } // saved key still being checked at app start
    openModal("Unlock data", '<form id="ulF"><p>Type your app password to open this data.</p><div class="row"><input id="ulP" type="password" inputmode="numeric" pattern="[0-9]*" class="dtIn" placeholder="6-digit password" autocapitalize="off" autocorrect="off" spellcheck="false"><button class="btn acc">Unlock</button></div><p class="lkErr" id="ulE"></p></form>');
    $("#ulF").onsubmit = function (ev) { ev.preventDefault(); fromPass($("#ulP").value).then(function () { closeModal(); cb(); }).catch(function () { $("#ulE").textContent = "Wrong password."; }); }; } };
})();

var DT = (function () {
  var LIST = window.SC_DATASETS || [], cache = {}, cur = null, view = "home";
  ST.data = ST.data || {}; ST.data.mine = ST.data.mine || []; ST.data.rules = ST.data.rules || [];
  var S = { tab: 0, part: 0, q: "", ig: "", sort: null, desc: true, co: null };
  var body = function () { return $("#dataBody"); };
  function nf(v, c) {
    if (v == null || v === "") return '<span class="muted">–</span>';
    if (typeof v !== "number") return esc(v);
    var a = Math.abs(v), s = a >= 1000 ? Math.round(v).toLocaleString("en-IN") : a >= 100 ? v.toFixed(1).replace(/\.0$/, "") : String(Math.round(v * 100) / 100);
    if (c && c.u === "%") return /growth|change in|return over/i.test(c.n) ? '<span class="' + (v > 0 ? "pos" : v < 0 ? "neg" : "") + '">' + s + "%</span>" : s + "%";
    return s;
  }
  function load(meta) {
    if (cache[meta.id]) return Promise.resolve(cache[meta.id]);
    return fetch(meta.file).then(function (r) { if (!r.ok) throw new Error("Could not download the data file"); return r.arrayBuffer(); })
      .then(LOCK.open)
      .then(function (z) { return new Response(new Blob([z]).stream().pipeThrough(new DecompressionStream("gzip"))).text(); })
      .then(function (t) { var d = JSON.parse(t); d.meta = meta; d.ix = {}; d.cols.forEach(function (c, i) { d.ix[c.n] = i; }); var n = d.id_cols.length; d.off = n; cache[meta.id] = d; return d; });
  }
  /* ---------- Home: one card per quarter ---------- */
  function home() {
    view = "home"; cur = null; if (typeof CO !== "undefined") CO.off(); if (typeof RP !== "undefined") RP.off(); if (typeof AL !== "undefined") AL.off(); if (typeof TP !== "undefined") TP.off();
    function card(m) {
      if (m.kind === "news") return '<button class="lnTopic dtCard dtNw" data-ds="' + esc(m.id) + '"><span class="lnTI">' + icon(m.src === "bloomberg" ? "globe" : "note") + "</span><b>" + esc(m.title) + "</b></button>";
      if (m.kind === "top") return '<button class="lnTopic dtCard dtTop" data-ds="' + esc(m.id) + '"><span class="lnTI">' + icon("star") + "</span><b>" + esc(m.title) + "</b></button>";
      if (m.kind === "all") return '<button class="lnTopic dtCard dtAll" data-ds="' + esc(m.id) + '"><span class="lnTI">' + icon("list") + "</span><b>" + esc(m.title) + "</b></button>";
      if (m.kind === "companies") return '<button class="lnTopic dtCard dtCo1" data-ds="' + esc(m.id) + '"><span class="lnTI">' + icon("building") + "</span><b>" + esc(m.title) + "</b></button>";
      return '<button class="lnTopic dtCard" data-ds="' + esc(m.id) + '"><span class="lnTI">' + icon("table") + "</span><b>" + esc(m.title) + "</b></button>";
    }
    body().innerHTML = '<div class="scroll lnScroll lnV2">' + pgHero("data", "Data", "Read the", "numbers.") +
      (LIST.length ? '<div class="lnTopics">' + '<button class="lnTopic dtCard dtEqc" data-ds="eqc"><span class="lnTI">' + icon("eqc") + "</span><b>EQC</b></button>" + repCard() + LIST.filter(function (m) { return m.kind !== "report" && m.kind !== "deep" && m.kind !== "letters" && m.kind !== "book"; }).map(card).join("") + "</div>"
        : '<div class="card" style="margin-top:16px">No data yet.</div>') + "</div>";
    $$("[data-ds]", body()).forEach(function (b) { b.onclick = function () { tapSound(); var m = LIST.filter(function (x) { return x.id === b.dataset.ds; })[0]; if (b.dataset.ds === "eqc") { showTab("eqc"); location.hash = "eqc"; } else if (b.dataset.ds === "reports") RP.home(); else if (m && m.kind === "companies") CO.open(m.id); else if (m && m.kind === "all") AL.open(m.id); else if (m && m.kind === "top") TP.open(m.id); else openDs(b.dataset.ds); }; });
    pgHeroWire(body(), home);
    function repCard() { var R = LIST.filter(function (m) { return m.kind === "report"; }); if (!R.length) return "";
      return '<button class="lnTopic dtCard dtRep" data-ds="reports"><span class="lnTI">' + icon("star") + "</span><b>Reports</b></button>"; }
  }
  function openDs(id, co) {
    var m = LIST.filter(function (x) { return x.id === id; })[0]; if (!m) { home(); return; }
    if (m.kind === "news") { NW.open(m.src); return; }
    if (!LOCK.unlocked()) { LOCK.askPass(function () { openDs(id, co); }); return; }
    body().innerHTML = '<div class="dtLoad"><div class="spin"></div><p class="muted">Opening ' + esc(m.title) + "…</p></div>";
    if (typeof CO !== "undefined") CO.off();
    load(m).then(function (d) { if (cur !== d) { S.tab = 0; S.part = 0; S.sort = null; S.q = ""; S.ig = ""; } cur = d; if (co) company(co); else table(); }).catch(function (e) { body().innerHTML = '<div class="scroll lnScroll"><button class="btn" id="dtBk">' + icon("back") + 'Data</button><div class="card" style="margin-top:16px"><b>Could not open this card.</b><p class="muted">' + esc(e.message || "Check your internet the first time you open it.") + "</p></div></div>"; $("#dtBk").onclick = home; });
  }
  /* ---------- Table ---------- */
  function tabs() { var t = cur.groups.map(function (g) { return g[0]; }); return t.concat(["★ My columns"]); }
  function colsNow() {
    if (S.tab >= cur.groups.length) return ST.data.mine.map(function (n) { return cur.ix[n]; }).filter(function (i) { return i != null; });
    var g = cur.groups[S.tab][1]; if (S.part >= g.length) { var all = []; g.forEach(function (p) { all = all.concat(p[1]); }); return all; }
    return g[S.part][1];
  }
  function rowsNow() {
    var q = S.q.trim().toLowerCase(), off = cur.off;
    var rules = ST.data.rules.map(function (r) { return { i: cur.ix[r.c], op: r.op, v: r.v }; }).filter(function (r) { return r.i != null; });
    var out = cur.rows.filter(function (r) {
      if (q && (r[0] + " " + r[2] + " " + r[1] + " " + r[5]).toLowerCase().indexOf(q) < 0) return false;
      if (S.ig && r[4] !== S.ig) return false;
      return rules.every(function (x) { var v = r[off + x.i]; if (typeof v !== "number") return false; return x.op === ">" ? v > x.v : x.op === "<" ? v < x.v : x.op === ">=" ? v >= x.v : x.op === "<=" ? v <= x.v : v === x.v; });
    });
    if (S.sort != null) {
      var i = S.sort === "name" ? 0 : off + S.sort, d = S.desc ? -1 : 1;
      out.sort(function (a, b) { var x = a[i], y = b[i]; if (x == null && y == null) return 0; if (x == null) return 1; if (y == null) return -1; if (typeof x === "string") return d * x.localeCompare(y); return d * (x - y); });
    }
    return out;
  }
  function table() {
    view = "table";
    var igs = {}; cur.rows.forEach(function (r) { if (r[4]) igs[r[4]] = 1; });
    var T = tabs(), m = cur.meta;
    body().innerHTML = '<div class="dtWrap"><div class="dtBar"><button class="btn" id="dtBk">' + icon("back") + 'Data</button><div class="dtTitle"><b>' + esc(m.title) + "</b><small>" + esc(m.quarter) + " · " + esc(m.date) + '</small></div>' +
      '<input id="dtQ" class="dtIn" type="search" placeholder="Find company or NSE code" value="' + esc(S.q) + '"><select id="dtIg" class="dtIn"><option value="">All sectors</option>' + Object.keys(igs).sort().map(function (g) { return '<option' + (g === S.ig ? " selected" : "") + ">" + esc(g) + "</option>"; }).join("") + '</select>' +
      '<button class="btn" id="dtF">' + icon("plus") + 'Filter</button><span class="pill a" id="dtN"></span></div>' +
      '<div class="dtTabs" id="dtTabs">' + T.map(function (t, i) { return '<button data-tab="' + i + '" class="' + (i === S.tab ? "on" : "") + '">' + esc(t) + "</button>"; }).join("") + "</div>" +
      '<div class="dtSub" id="dtSub"></div><div class="dtRules" id="dtRules"></div><div class="dtTbl" id="dtTbl"></div></div>';
    $("#dtBk").onclick = function () { tapSound(); home(); };
    var qt; $("#dtQ").oninput = function () { var v = this.value; clearTimeout(qt); qt = setTimeout(function () { S.q = v; grid(); }, 150); };
    $("#dtIg").onchange = function () { S.ig = this.value; grid(); };
    $("#dtF").onclick = addRule;
    $$("[data-tab]", body()).forEach(function (b) { b.onclick = function () { tapSound(); S.tab = +b.dataset.tab; S.part = 0; $$("[data-tab]", body()).forEach(function (x) { x.classList.toggle("on", x === b); }); grid(); }; });
    grid();
  }
  function grid() {
    var sub = $("#dtSub"), parts = S.tab < cur.groups.length ? cur.groups[S.tab][1] : [];
    sub.innerHTML = parts.length > 1 ? parts.map(function (p, i) { return '<button data-part="' + i + '" class="' + (i === S.part ? "on" : "") + '">' + esc(p[0]) + " <small>" + p[1].length + "</small></button>"; }).join("") + '<button data-part="' + parts.length + '" class="' + (S.part >= parts.length ? "on" : "") + '">All</button>' : "";
    $$("[data-part]", sub).forEach(function (b) { b.onclick = function () { S.part = +b.dataset.part; grid(); }; });
    $("#dtRules").innerHTML = ST.data.rules.map(function (r, i) { return '<span class="pill a dtRule">' + esc(r.c) + " " + esc(r.op) + " " + esc(r.v) + '<button data-rx="' + i + '">' + icon("x") + "</button></span>"; }).join("") + (ST.data.rules.length ? '<button class="pill" id="dtRc">Clear filters</button>' : "");
    $$("[data-rx]").forEach(function (b) { b.onclick = function () { ST.data.rules.splice(+b.dataset.rx, 1); save(); grid(); }; });
    var rc = $("#dtRc"); if (rc) rc.onclick = function () { ST.data.rules = []; save(); grid(); };
    var cols = colsNow(), rows = rowsNow(), off = cur.off, mine = ST.data.mine;
    $("#dtN").textContent = rows.length + " of " + cur.rows.length;
    if (!cols.length) { $("#dtTbl").innerHTML = '<div class="card" style="margin:16px">' + (S.tab >= cur.groups.length ? "No columns here yet. Tap the ☆ on any column heading to add it to My columns." : "No columns.") + "</div>"; return; }
    var h = '<table><thead><tr><th class="dtNo">#</th><th class="dtNm" data-sort="name">Name' + arrow("name") + "</th>" + cols.map(function (i) { var c = cur.cols[i], on = mine.indexOf(c.n) >= 0;
      return '<th data-sort="' + i + '"><span>' + esc(c.n) + (c.u ? " %" : "") + arrow(i) + '</span><button class="dtStar' + (on ? " on" : "") + '" data-star="' + esc(c.n) + '" aria-label="My columns">' + (on ? "★" : "☆") + "</button></th>"; }).join("") + "</tr></thead><tbody>";
    h += rows.map(function (r, k) { return '<tr data-co="' + esc(r[3]) + '"' + wlA(r[0], r[2], r[3], r[1]) + '><td class="dtNo">' + (k + 1) + '</td><td class="dtNm"><b>' + esc(r[0]) + "</b><small>" + esc(r[2] || ("BSE " + r[1])) + "</small></td>" + cols.map(function (i) { return "<td>" + nf(r[off + i], cur.cols[i]) + "</td>"; }).join("") + "</tr>"; }).join("");
    $("#dtTbl").innerHTML = h + "</tbody></table>" + (rows.length ? "" : '<div class="card" style="margin:16px">No company matches. Change the search or filters.</div>');
    $$("[data-sort]", $("#dtTbl")).forEach(function (th) { th.onclick = function (e) { if (e.target.closest("[data-star]")) return; var k = th.dataset.sort === "name" ? "name" : +th.dataset.sort; if (S.sort === k) S.desc = !S.desc; else { S.sort = k; S.desc = k !== "name"; } grid(); }; });
    $$("[data-star]", $("#dtTbl")).forEach(function (b) { b.onclick = function () { var n = b.dataset.star, j = mine.indexOf(n); if (j >= 0) mine.splice(j, 1); else mine.push(n); save(); toast(j >= 0 ? "Removed from My columns" : "Added to My columns"); grid(); }; });
    $$("tbody tr", $("#dtTbl")).forEach(function (tr) { tr.onclick = function () { tapSound(); company(tr.dataset.co); }; });
  }
  function arrow(k) { return S.sort === k ? (S.desc ? " ↓" : " ↑") : ""; }
  function addRule() {
    var opts = cur.groups.map(function (g) { var seen = {}; var all = []; g[1].forEach(function (p) { p[1].forEach(function (i) { if (!seen[i]) { seen[i] = 1; all.push(i); } }); });
      return '<optgroup label="' + esc(g[0]) + '">' + all.filter(function (i) { return !cur.cols[i].d; }).map(function (i) { return "<option>" + esc(cur.cols[i].n) + "</option>"; }).join("") + "</optgroup>"; }).join("");
    openModal("Add a filter", '<p class="muted">Example: Return on capital employed &gt; 20. Companies with no value for that column are hidden while the filter is on.</p><div class="dtRuleF"><select id="frC" class="dtIn">' + opts + '</select><select id="frO" class="dtIn"><option>&gt;</option><option>&lt;</option><option>&gt;=</option><option>&lt;=</option><option>=</option></select><input id="frV" class="dtIn" type="number" inputmode="decimal" step="any" placeholder="Number"><button class="btn acc" id="frAdd">Add</button></div>');
    $("#frAdd").onclick = function () { var v = parseFloat($("#frV").value); if (isNaN(v)) { toast("Type a number"); return; } ST.data.rules.push({ c: $("#frC").value, op: $("#frO").value, v: v }); save(); closeModal(); grid(); };
  }
  /* ---------- Company page ---------- */
  function company(code) {
    view = "co"; S.co = code;
    var r = cur.rows.filter(function (x) { return x[3] === code || x[2] === code; })[0]; if (!r) { table(); return; } // ISIN (or old NSE links)
    var off = cur.off, nse = r[2];
    var chain = null; Object.keys(D).some(function (c) { var n = D[c].nodes.filter(function (x) { return nse && x.nse === nse; })[0]; if (n) { chain = [c, n.id]; return true; } });
    var scr = "https://www.screener.in/company/" + encodeURIComponent(nse || r[1]) + "/consolidated/";
    var h = '<div class="scroll dtCo"><div class="row" style="gap:10px;flex-wrap:wrap"><button class="btn" id="dtBk2">' + icon("back") + 'Table</button><a class="btn" href="' + scr + '" target="_blank" rel="noopener">' + icon("share") + "Open on Screener ↗</a>" + (chain ? '<button class="btn" id="dtCh">' + icon("link") + "See in its chain</button>" : "") + WL.btn(r[0], r[2], r[3], r[1]) + (coCard() ? '<button class="btn acc" id="dtFull">' + icon("building") + "Full company page</button>" : "") + "</div>" +
      "<h1>" + esc(r[0]) + '</h1><p class="muted">' + [nse && "NSE: " + nse, r[1] && "BSE: " + r[1], r[3] && "ISIN: " + r[3]].filter(Boolean).map(esc).join(" · ") + "<br>" + esc(r[4]) + (r[5] ? " › " + esc(r[5]) : "") + " · " + esc(cur.meta.quarter) + ", downloaded " + esc(cur.meta.date) + "</p>";
    cur.groups.forEach(function (g) {
      h += '<h2 class="dtH">' + esc(g[0]) + "</h2>";
      g[1].forEach(function (p) { h += (g[1].length > 1 ? '<h3 class="muted">' + esc(p[0]) + "</h3>" : "") + '<div class="dtKV">' + p[1].map(function (i) { var c = cur.cols[i]; return "<div><span>" + esc(c.n) + "</span><b>" + nf(r[off + i], c) + "</b></div>"; }).join("") + "</div>"; });
    });
    h += '<p class="small muted" style="margin:24px 0">Exactly as downloaded from Screener.in. Money values in ₹ crore. “–” means Screener had no value. Facts only — not advice.</p></div>';
    body().innerHTML = h;
    $("#dtBk2").onclick = function () { tapSound(); table(); };
    var fb = $("#dtFull"); if (fb) fb.onclick = function () { tapSound(); CO.open(coCard().id, r[3]); };
    var ch = $("#dtCh"); if (ch) ch.onclick = function () { openChain(chain[0], chain[1]); };
  }
  function coCard() { return cur && LIST.filter(function (x) { return x.kind === "companies" && x.table === cur.meta.id; })[0]; }
  function render() { if (typeof TP !== "undefined" && TP.active()) { TP.render(); return; } if (typeof AL !== "undefined" && AL.active()) { AL.render(); return; } if (typeof RP !== "undefined" && RP.active()) { RP.render(); return; } if (typeof CO !== "undefined" && CO.active()) { CO.render(); return; } if (view === "co" && cur) company(S.co); else if (view === "table" && cur) table(); else home(); }
  function data(id) { var m = LIST.filter(function (x) { return x.id === id; })[0]; return m ? load(m) : Promise.reject(new Error("no data")); }
  return { render: render, open: openDs, home: home, data: data };
})();
