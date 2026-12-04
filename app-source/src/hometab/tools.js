/* ================= HOME TOOLS (Amey, 3 Dec 2026) =================
   HX.calc   — compounding calculator (monthly amount, return, years, yearly step-up; finger sliders; animated final number)
   HX.weak   — every chain's weak points (from SC_CHAINS[].weak, so it updates when the chains update); red dot = in today's EQC news
   HX.flows  — FII vs DII month by month (research/home/fiidii.json, each month with its source)
   HX.events — coming market events (research/home/events.json, official dates only, each with its source) */
var HX = (function () {
  var H = window.SC_HOME || {}, E = window.EQC || null;
  ST.home = ST.home || {}; var S = ST.home;
  var MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  function isN(v) { return typeof v === "number" && isFinite(v); }
  function f0(v) { return Math.round(v).toLocaleString("en-IN"); }
  function rs(v, short) { var a = Math.abs(v), s = v < 0 ? "−" : ""; if (a >= 1e7) return s + "₹" + (a / 1e7).toLocaleString("en-IN", { maximumFractionDigits: a >= 1e9 ? 0 : 2 }) + " Cr"; if (a >= 1e5) return s + "₹" + (a / 1e5).toFixed(2) + " L"; return s + "₹" + f0(a); }
  function reduce() { return matchMedia("(prefers-reduced-motion: reduce)").matches; }

  /* ================= compounding calculator ================= */
  var CD = { m: 10000, r: 12, y: 15, su: 10, inf: 6, real: false };
  var shown = null;
  var SL = [
    { k: "m", l: "Every month", min: 500, max: 500000, log: true, f: function (v) { return rs(v); } },
    { k: "r", l: "Return a year", min: 1, max: 30, step: 0.5, f: function (v) { return (+v).toFixed(v % 1 ? 1 : 0) + "%"; } },
    { k: "y", l: "Years", min: 1, max: 40, step: 1, f: function (v) { return v + (v === 1 ? " year" : " years"); } },
    { k: "su", l: "Raise it every year", min: 0, max: 25, step: 1, f: function (v) { return v ? v + "% step-up" : "no step-up"; } }
  ];
  function roundM(v) { return v < 10000 ? Math.round(v / 500) * 500 : v < 100000 ? Math.round(v / 1000) * 1000 : Math.round(v / 5000) * 5000; }
  function toPos(s, v) { return s.log ? (Math.log(v) - Math.log(s.min)) / (Math.log(s.max) - Math.log(s.min)) * 1000 : v; }
  function fromPos(s, p) { return s.log ? Math.max(s.min, Math.min(s.max, roundM(Math.exp(Math.log(s.min) + p / 1000 * (Math.log(s.max) - Math.log(s.min)))))) : +p; }
  function sim(c) {
    var bal = 0, inv = 0, Y = [{ y: 0, v: 0, i: 0 }], i = c.r / 100 / 12;
    for (var y = 0; y < c.y; y++) { var amt = c.m * Math.pow(1 + c.su / 100, y); for (var m = 0; m < 12; m++) { bal = (bal + amt) * (1 + i); inv += amt; } Y.push({ y: y + 1, v: bal, i: inv }); }
    return { v: bal, i: inv, Y: Y };
  }
  function calc(el) {
    if (!el) return; S.calc = Object.assign({}, CD, S.calc || {}); var c = S.calc;
    el.innerHTML = '<div class="hmBh"><h3>Compounding</h3><button class="hxReal' + (c.real ? " on" : "") + '" id="hxReal">In today\'s money</button></div>' +
      '<div class="hxTop"><div class="hxBig"><b id="hxFin">₹0</b><small id="hxFinS"></small></div><div class="hxMini" id="hxMini"></div></div>' +
      '<div class="hxCh" id="hxChW"><svg id="hxCh"></svg><div class="hxTip hidden" id="hxTip"></div></div>' +
      '<div class="hxSl">' + SL.map(function (s) { return '<div class="hxS"><label><span>' + s.l + '</span><button class="hxV" data-k="' + s.k + '">' + s.f(c[s.k]) + '</button></label><input type="range" data-k="' + s.k + '" min="' + (s.log ? 0 : s.min) + '" max="' + (s.log ? 1000 : s.max) + '" step="' + (s.log ? 1 : s.step) + '" value="' + toPos(s, c[s.k]) + '"></div>'; }).join("") + "</div>" +
      '<div class="hxInf' + (c.real ? "" : " hidden") + '" id="hxInf"><label><span>Prices rise (inflation)</span><b id="hxInfV">' + c.inf + '% a year</b></label><input type="range" id="hxInfR" min="0" max="12" step="0.5" value="' + c.inf + '"></div>' +
      '<p class="hxNote" id="hxNote"></p>';
    $$(".hxSl input", el).forEach(function (r) { r.oninput = function () { var s = SL.filter(function (x) { return x.k === r.dataset.k; })[0]; c[s.k] = fromPos(s, r.value); $('.hxV[data-k="' + s.k + '"]', el).textContent = s.f(c[s.k]); fill(r); upd(); };
      r.onchange = function () { save(); }; fill(r); });
    $$(".hxV", el).forEach(function (b) { b.onclick = function () { tapSound(); var s = SL.filter(function (x) { return x.k === b.dataset.k; })[0];
      var inp = document.createElement("input"); inp.type = "number"; inp.inputMode = "decimal"; inp.className = "hxEd"; inp.value = c[s.k]; b.replaceWith(inp); inp.focus(); inp.select();
      function done() { var v = parseFloat(inp.value); if (isN(v)) { v = Math.max(s.min, Math.min(s.max, v)); if (s.k === "y") v = Math.round(v); c[s.k] = v; save(); } calc(el); }
      inp.onblur = done; inp.onkeydown = function (e) { if (e.key === "Enter") inp.blur(); }; }; });
    $("#hxReal").onclick = function () { tapSound(); c.real = !c.real; save(); this.classList.toggle("on", c.real); $("#hxInf").classList.toggle("hidden", !c.real); upd(); };
    $("#hxInfR").oninput = function () { c.inf = +this.value; $("#hxInfV").textContent = c.inf + "% a year"; fill(this); upd(); }; $("#hxInfR").onchange = function () { save(); }; fill($("#hxInfR"));
    chartTouch(); upd(true);
  }
  function fill(r) { var p = (r.value - r.min) / (r.max - r.min) * 100; r.style.setProperty("--p", p + "%"); }
  var tw = 0, last = null;
  function upd(first) {
    var c = S.calc, R = sim(c), k = c.real ? Math.pow(1 + c.inf / 100, c.y) : 1, fin = R.v / k, inv = R.i, gain = R.v - R.i;
    last = { R: R, k: k };
    var from = shown == null || first ? (reduce() ? fin : 0) : shown, t0 = performance.now(), fe = $("#hxFin"); cancelAnimationFrame(tw);
    (function f(t) { var p = Math.min(1, (t - t0) / (first ? 900 : 380)), e = 1 - Math.pow(1 - p, 3); shown = from + (fin - from) * e; if (fe) fe.textContent = rs(shown); if (p < 1) tw = requestAnimationFrame(f); })(t0);
    $("#hxFinS").textContent = c.real ? "worth in today's money after " + c.y + " years (" + rs(R.v) + " in future rupees)" : "after " + c.y + " years";
    var eff = Math.pow(1 + c.r / 1200, 12) - 1, dbl = Math.log(2) / Math.log(1 + eff);
    $("#hxMini").innerHTML = '<div><span>You put in</span><b>' + rs(inv) + '</b></div><div><span>Growth</span><b class="pos">' + rs(gain) + '</b></div><div><span>Money ×</span><b>' + (R.v / Math.max(1, inv)).toFixed(1) + "×</b></div>";
    $("#hxNote").textContent = "Money doubles about every " + dbl.toFixed(1) + " years at " + c.r + "%. Monthly compounding, paid at the start of each month — returns in real life go up and down.";
    draw(first); accSub();
  }
  function draw(first) {
    var svg = $("#hxCh"), w = $("#hxChW"); if (!svg || !w || !last) return; var W = w.clientWidth, Hh = w.clientHeight; if (W < 40) { requestAnimationFrame(function () { draw(first); }); return; }
    var Y = last.R.Y, k = S.calc.real, n = Y.length - 1, infl = S.calc.inf / 100;
    var val = function (p) { return k ? p.v / Math.pow(1 + infl, p.y) : p.v; }, inv = function (p) { return k ? p.i / Math.pow(1 + infl, p.y) : p.i; };
    var mx = Math.max.apply(null, Y.map(val).concat(Y.map(inv)).concat([1])), m = { l: 4, r: 4, t: 8, b: 16 }, iw = W - m.l - m.r, ih = Hh - m.t - m.b;
    var X = function (y) { return m.l + y / Math.max(1, n) * iw; }, Yp = function (v) { return m.t + (1 - v / mx) * ih; };
    var area = function (f) { return "M" + X(0) + " " + Yp(0) + Y.map(function (p) { return "L" + X(p.y).toFixed(1) + " " + Yp(f(p)).toFixed(1); }).join("") + "L" + X(n) + " " + Yp(0) + "Z"; };
    var line = function (f) { return Y.map(function (p, i) { return (i ? "L" : "M") + X(p.y).toFixed(1) + " " + Yp(f(p)).toFixed(1); }).join(""); };
    var ticks = ""; var every = n <= 10 ? 1 : n <= 20 ? 5 : 10; for (var y = every; y <= n; y += every) ticks += '<text x="' + X(y) + '" y="' + (Hh - 3) + '" text-anchor="middle">' + y + "y</text>";
    svg.setAttribute("viewBox", "0 0 " + W + " " + Hh);
    svg.innerHTML = '<defs><linearGradient id="hxG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--accent)" stop-opacity=".55"/><stop offset="1" stop-color="var(--accent)" stop-opacity=".05"/></linearGradient></defs>' +
      '<path class="hxA" d="' + area(val) + '" fill="url(#hxG)"/><path class="hxI" d="' + area(inv) + '"/><path class="hxL" d="' + line(val) + '" pathLength="1"/>' + ticks + '<line class="hxCur hidden" id="hxCur" y1="' + m.t + '" y2="' + (m.t + ih) + '"/>';
    if (first && !reduce()) { var L = $(".hxL", svg); L.style.strokeDasharray = 1; L.style.strokeDashoffset = 1; L.getBoundingClientRect(); L.style.transition = "stroke-dashoffset 1s cubic-bezier(.3,.7,.2,1)"; L.style.strokeDashoffset = 0; }
    draw.geo = { X: X, n: n, m: m, iw: iw, val: val, inv: inv };
  }
  function chartTouch() {
    var w = $("#hxChW"); if (!w) return;
    function at(e) { var g = draw.geo; if (!g || !last) return; var r = w.getBoundingClientRect(), y = Math.round((e.clientX - r.left - g.m.l) / g.iw * g.n); y = Math.max(0, Math.min(g.n, y));
      var p = last.R.Y[y], t = $("#hxTip"), cur = $("#hxCur"); cur.setAttribute("x1", g.X(y)); cur.setAttribute("x2", g.X(y)); cur.classList.remove("hidden");
      t.innerHTML = "<b>Year " + y + "</b><div>Worth <em>" + rs(g.val(p)) + "</em></div><div>Put in <em>" + rs(g.inv(p)) + "</em></div>" + (y ? "<div>Monthly then <em>" + rs(S.calc.m * Math.pow(1 + S.calc.su / 100, y - 1)) + "</em></div>" : "");
      t.classList.remove("hidden"); var x = g.X(y); t.style.left = (x > w.clientWidth / 2 ? x - t.offsetWidth - 10 : x + 10) + "px"; }
    w.onpointerdown = w.onpointermove = function (e) { if (e.pointerType === "mouse" || e.buttons || e.type === "pointerdown") at(e); };
    w.onpointerleave = w.onpointerup = function (e) { if (e.pointerType === "mouse" || e.type === "pointerup") setTimeout(function () { var t = $("#hxTip"), c = $("#hxCur"); if (t) t.classList.add("hidden"); if (c) c.classList.add("hidden"); }, e.type === "pointerup" ? 1600 : 0); };
  }

  /* ================= chain weak points ================= */
  function weak(el) {
    if (!el) return; var CH = window.SC_CHAINS || {}, L = window.SC_CHAIN_LIST || [], hitN = {}, hitC = {};
    if (E) { (E.up || []).concat(E.down || []).forEach(function (x) { (x.why || []).forEach(function (w) { if (w.chain && w.node) hitN[w.chain + ":" + w.node] = w.title || 1; }); });
      (E.news || []).forEach(function (n) { (n.chains || []).forEach(function (c) { hitC[c] = n.title; }); }); }
    var order = L.length ? L.map(function (x) { return x.id; }).filter(function (id) { return CH[id]; }) : Object.keys(CH), tot = 0, hits = 0;
    var html = order.map(function (cid) { var c = CH[cid], W = (c.weak || []).map(function (id) { return c.nodes.filter(function (n) { return n.id === id; })[0]; }).filter(Boolean); if (!W.length) return "";
      tot += W.length;
      return '<div class="hxWc"><h4>' + (hitC[cid] ? '<i class="hxHit" title="' + esc(hitC[cid]) + '"></i>' : "") + esc(c.short || c.name) + "<small>" + W.length + "</small></h4>" + W.map(function (n) { var h = hitN[cid + ":" + n.id]; if (h) hits++;
        return '<button class="hxWn' + (h ? " hit" : "") + '" data-c="' + cid + '" data-n="' + esc(n.id) + '"><b' + (n.l ? wlA(n.n, n.nse) : "") + ">" + (h ? '<i class="hxHit"></i>' : "") + esc(n.n) + (n.c ? "<em>" + esc(n.c) + "</em>" : "") + "</b><span>" + esc(n.w || n.d || "") + "</span></button>"; }).join("") + "</div>"; }).join("");
    weak.info = { tot: tot, ch: order.length, hits: hits };
    el.innerHTML = '<div class="hmBh"><h3>Chain weak points</h3><span class="hmSub">' + tot + " in " + order.length + " chains</span></div>" +
      (hits || Object.keys(hitC).length ? '<p class="hxLeg"><i class="hxHit"></i>in today\'s EQC news</p>' : "") + '<div class="hxWl">' + html + "</div>";
    $$(".hxWn", el).forEach(function (b) { b.onclick = function () { if (WL.recent && WL.recent()) return; tapSound(); openChain(b.dataset.c, b.dataset.n); }; });
  }

  /* ================= FII vs DII ================= */
  function flows(el) {
    var F = H.flows, M = F && F.months ? F.months.slice(-12) : [];
    if (!el) return; if (!M.length) { el.classList.add("hidden"); return; } el.classList.remove("hidden");
    var mx = Math.max.apply(null, M.map(function (x) { return Math.max(Math.max(0, x.fii) + Math.max(0, x.dii), -Math.min(0, x.fii) - Math.min(0, x.dii)); }));
    var tf = M.reduce(function (s, x) { return s + x.fii; }, 0), td = M.reduce(function (s, x) { return s + x.dii; }, 0), lk = function (v) { return (v >= 0 ? "+" : "−") + "₹" + (Math.abs(v) / 1e5).toFixed(2) + " L cr"; };
    el.innerHTML = '<div class="hmBh"><h3>FII vs DII</h3><span class="hmSub">net buying, ₹ crore · cash market</span></div>' +
      '<div class="hxFl"><span><i class="f"></i>FII (foreign) <b class="' + (tf >= 0 ? "pos" : "neg") + '">' + lk(tf) + '</b></span><span><i class="d"></i>DII (Indian funds) <b class="' + (td >= 0 ? "pos" : "neg") + '">' + lk(td) + "</b></span><small>last " + M.length + " months</small></div>" +
      '<div class="hxFw" id="hxFw"><svg id="hxFs"></svg><div class="hxTip hidden" id="hxFt"></div></div>';
    var w = $("#hxFw", el), svg = $("#hxFs", el);
    function drawF() {
      var W = w.clientWidth, Hh = w.clientHeight; if (W < 40) { requestAnimationFrame(drawF); return; }
      var m = { l: 4, r: 4, t: 10, b: 30 }, iw = W - m.l - m.r, ih = Hh - m.t - m.b, bw = iw / M.length, z = m.t + ih / 2, sc = (ih / 2 - 4) / mx;
      var g = '<line class="hxZ" x1="' + m.l + '" x2="' + (W - m.r) + '" y1="' + z + '" y2="' + z + '"/>';
      M.forEach(function (x, i) { var cx = m.l + bw * i + bw * 0.18, ww = bw * 0.64, up = z, dn = z;
        [["f", x.fii], ["d", x.dii]].forEach(function (p) { var h = Math.abs(p[1]) * sc, y; if (p[1] >= 0) { up -= h; y = up; } else { y = dn; dn += h; }
          g += '<rect class="hxB ' + p[0] + '" x="' + cx.toFixed(1) + '" y="' + y.toFixed(1) + '" width="' + ww.toFixed(1) + '" height="' + Math.max(0.8, h).toFixed(1) + '" rx="2" style="--i:' + i + '"/>'; });
        var net = x.fii + x.dii; g += '<circle class="hxN" cx="' + (cx + ww / 2).toFixed(1) + '" cy="' + (z - net * sc).toFixed(1) + '" r="2.6" style="--i:' + i + '"/>';
        var p = x.m.split("-"); g += '<text x="' + (cx + ww / 2).toFixed(1) + '" y="' + (Hh - 16) + '" text-anchor="middle">' + MON[+p[1] - 1] + "</text>" + (p[1] === "01" || i === 0 ? '<text class="y" x="' + (cx + ww / 2).toFixed(1) + '" y="' + (Hh - 4) + '" text-anchor="middle">' + p[0] + "</text>" : "");
        g += '<rect class="hxHot" data-i="' + i + '" x="' + (m.l + bw * i) + '" y="0" width="' + bw + '" height="' + Hh + '"/>'; });
      svg.setAttribute("viewBox", "0 0 " + W + " " + Hh); svg.innerHTML = g;
      $$(".hxHot", svg).forEach(function (r) { r.onclick = r.onpointerenter = function (e) { var x = M[+r.dataset.i], t = $("#hxFt", el), p = x.m.split("-");
        t.innerHTML = "<b>" + MON[+p[1] - 1] + " " + p[0] + (x.ap ? " ≈" : "") + "</b><div>FII <em class=\"" + (x.fii >= 0 ? "pos" : "neg") + "\">" + (x.fii >= 0 ? "+" : "−") + "₹" + f0(Math.abs(x.fii)) + " cr</em></div><div>DII <em class=\"" + (x.dii >= 0 ? "pos" : "neg") + "\">" + (x.dii >= 0 ? "+" : "−") + "₹" + f0(Math.abs(x.dii)) + " cr</em></div><div>Total <em>" + (x.fii + x.dii >= 0 ? "+" : "−") + "₹" + f0(Math.abs(x.fii + x.dii)) + " cr</em></div><small>tap again for the source</small>";
        t.classList.remove("hidden"); var bx = +r.getAttribute("x") + bw / 2; t.style.left = Math.max(0, Math.min(W - 170, bx - 85)) + "px";
        if (e.type === "click") { if (t.dataset.i === r.dataset.i) { tapSound(); openModal("FII / DII — " + MON[+p[1] - 1] + " " + p[0], "<p>Foreign investors (FII): <b>" + (x.fii >= 0 ? "+" : "−") + "₹" + f0(Math.abs(x.fii)) + " cr</b><br>Indian institutions (DII): <b>" + (x.dii >= 0 ? "+" : "−") + "₹" + f0(Math.abs(x.dii)) + " cr</b></p>" + (x.ap ? '<p class="muted small">≈ = the source gave a rounded number.</p>' : "") + '<p class="muted small">Net buying (+) or selling (−) in the cash market, sum of NSE provisional daily figures.</p><a class="srcLink" href="' + esc(x.url) + '" target="_blank" rel="noopener">' + esc(x.src) + "</a>"); }
          t.dataset.i = r.dataset.i; } }; });
    }
    drawF(); flows.redraw = drawF;
  }

  /* ================= coming events ================= */
  var REG = { IN: "India", US: "US", EU: "Europe", GL: "World" }, KC = { bank: "#4C8DF6", data: "#B67CF4", hol: "#7D8597", exp: "#F5A524" };
  function today() { return new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Kolkata" }); }
  function events(el) {
    if (!el) return; var I = (H.events && H.events.items) || [], td = today(), lim = new Date(Date.parse(td + "T00:00:00Z") + 14 * 864e5).toISOString().slice(0, 10);
    var up = I.filter(function (e) { return e.d >= td; }).sort(function (a, b) { return a.d < b.d ? -1 : a.d > b.d ? 1 : 0; }), L = up.filter(function (e) { return e.d <= lim; });
    if (L.length < 4) L = up.slice(0, 5);
    if (!L.length) { events.next = null; el.classList.add("hidden"); return; } el.classList.remove("hidden");
    function dl(d) { var n = Math.round((Date.parse(d + "T00:00:00Z") - Date.parse(td + "T00:00:00Z")) / 864e5); return n === 0 ? "Today" : n === 1 ? "Tomorrow" : "in " + n + " days"; }
    events.next = { n: L[0].n, when: dl(L[0].d) };
    el.innerHTML = '<div class="hmBh"><h3>Coming up</h3><span class="hmSub">official dates</span></div><ol class="hxEv">' + L.map(function (e, i) { var p = e.d.split("-"), wd = new Date(Date.parse(e.d + "T00:00:00Z")).toLocaleDateString("en-IN", { weekday: "short", timeZone: "UTC" });
      return '<li><button data-e="' + i + '" style="--c:' + (KC[e.k] || "var(--accent)") + '"><span class="hxD"><b>' + +p[2] + "</b><small>" + MON[+p[1] - 1] + "</small></span><span class=\"hxE\"><b>" + esc(e.n) + "</b><small>" + wd + (e.t ? " · " + esc(e.t) + " IST" : "") + " · " + (REG[e.r] || e.r) + '</small></span><em class="' + (dl(e.d) === "Today" ? "now" : "") + '">' + dl(e.d) + "</em></button></li>"; }).join("") + "</ol>";
    $$("[data-e]", el).forEach(function (b) { b.onclick = function () { tapSound(); var e = L[+b.dataset.e], p = e.d.split("-");
      openModal(esc(e.n), '<p class="hmMv"><b>' + +p[2] + " " + MON[+p[1] - 1] + " " + p[0] + "</b>" + (e.t ? " · " + esc(e.t) + " IST" : "") + "</p><p>" + esc(e.why || "") + '</p><a class="srcLink" href="' + esc(e.url) + '" target="_blank" rel="noopener">' + esc(e.src) + "</a>"); }; });
  }

  /* ================= FII vs DII — every trading day (research/home/fiidii_daily.json; Amey, 4 Dec 2026) =================
     Each day: blue FII bar + orange DII bar side by side (buying above the line, selling below) and a white line = FII + DII.
     Touch a day = numbers + that day's Nifty move; tap again = source. 1M / 3M window (saved in ST.home.fdr). */
  function flowsD(el) {
    var F = H.flowsD, ALL = F && F.days ? F.days : [];
    if (!el) return; if (!ALL.length) { el.classList.add("hidden"); return; } el.classList.remove("hidden");
    var NX = {}, N = H.nifty;
    if (N && N.d) { var t = Date.parse(N.start + "T00:00:00Z"), pc = null; for (var q = 0; q < N.d.length; q++) { t += N.d[q] * 864e5; NX[new Date(t).toISOString().slice(0, 10)] = { c: N.c[q], ch: pc ? (N.c[q] / pc - 1) * 100 : null }; pc = N.c[q]; } }
    S.fdr = S.fdr === "1M" ? "1M" : "3M";
    var cr = function (v) { return (v >= 0 ? "+" : "−") + "₹" + f0(Math.abs(v)) + " cr"; }, cl = function (v) { return v >= 0 ? "pos" : "neg"; };
    var lk = function (v) { var a = Math.abs(v); return (v >= 0 ? "+" : "−") + "₹" + (a >= 1e5 ? (a / 1e5).toFixed(2) + " L cr" : f0(a) + " cr"); };
    function dd(iso, wd) { var p = iso.split("-"), d = new Date(Date.parse(iso + "T00:00:00Z")); return (wd ? d.toLocaleDateString("en-IN", { weekday: "short", timeZone: "UTC" }) + " " : "") + +p[2] + " " + MON[+p[1] - 1] + (wd ? " " + p[0] : ""); }
    function paint() {
      var A = ALL.slice(S.fdr === "1M" ? -22 : -66), n = A.length;
      var sf = 0, sd = 0, bf = 0, bd = 0, big = A[0];
      A.forEach(function (x) { sf += x.fii; sd += x.dii; if (x.fii > 0) bf++; if (x.dii > 0) bd++; if (Math.abs(x.fii) > Math.abs(big.fii)) big = x; });
      var L = A[n - 1];
      el.innerHTML = '<div class="hmBh"><h3>FII vs DII · every day</h3><span class="hmSub">net buying, ₹ crore · cash market</span><div class="hxDr" id="hxDr">' +
        ["1M", "3M"].map(function (r) { return '<button data-r="' + r + '"' + (S.fdr === r ? ' class="on"' : "") + ">" + r + "</button>"; }).join("") + "</div></div>" +
        '<div class="hxFl"><span><i class="f"></i>FII <b class="' + cl(sf) + '">' + lk(sf) + '</b></span><span><i class="d"></i>DII <b class="' + cl(sd) + '">' + lk(sd) + '</b></span><span><i class="t"></i>Total (line)</span><small>' + dd(A[0].d) + " – " + dd(L.d) + " · " + n + " days</small></div>" +
        '<div class="hxDw" id="hxDw"><svg id="hxDs"></svg><div class="hxTip hidden" id="hxDt"></div></div>' +
        '<p class="hxDi"><span><b>' + dd(L.d) + '</b> FII <em class="' + cl(L.fii) + '">' + cr(L.fii) + '</em> · DII <em class="' + cl(L.dii) + '">' + cr(L.dii) + "</em></span>" +
        "<span>FII bought on <b>" + bf + "</b> of " + n + " days · DII on <b>" + bd + "</b> · biggest FII day <b>" + dd(big.d) + ' <em class="' + cl(big.fii) + '">' + cr(big.fii) + "</em></b></span></p>";
      $$("#hxDr button", el).forEach(function (b) { b.onclick = function () { if (S.fdr === b.dataset.r) return; tapSound(); S.fdr = b.dataset.r; save(); paint(); }; });
      draw(A);
    }
    function draw(A) {
      var w = $("#hxDw", el), svg = $("#hxDs", el); if (!w) return; var W = w.clientWidth, Hh = w.clientHeight; if (W < 40) { requestAnimationFrame(function () { draw(A); }); return; }
      var n = A.length, hi = 0, lo = 0; A.forEach(function (x) { hi = Math.max(hi, x.fii, x.dii, x.fii + x.dii); lo = Math.min(lo, x.fii, x.dii, x.fii + x.dii); });
      var rg = Math.max(hi - lo, 1), st = [1000, 2000, 2500, 5000, 10000, 20000, 25000, 50000].filter(function (v) { return rg / v <= 6; })[0] || 100000;
      hi = Math.ceil(hi / st) * st; lo = Math.floor(lo / st) * st; if (hi === lo) hi = lo + st;
      var m = { l: 38, r: 6, t: 10, b: 32 }, iw = W - m.l - m.r, ih = Hh - m.t - m.b, bw = iw / n, Y = function (v) { return m.t + (hi - v) / (hi - lo) * ih; }, z = Y(0);
      var g = "", k = function (v) { return v === 0 ? "0" : (v > 0 ? "+" : "−") + (Math.abs(v) >= 1000 ? Math.abs(v) / 1000 + "k" : Math.abs(v)); };
      for (var v = lo; v <= hi + 1e-6; v += st) g += '<line class="hxG' + (v === 0 ? " z" : "") + '" x1="' + m.l + '" x2="' + (W - m.r) + '" y1="' + Y(v).toFixed(1) + '" y2="' + Y(v).toFixed(1) + '"/><text class="yl" x="' + (m.l - 6) + '" y="' + (Y(v) + 3.5).toFixed(1) + '" text-anchor="end">' + k(v) + "</text>";
      var every = Math.max(1, Math.ceil(n / 14)), pts = [];
      A.forEach(function (x, i) {
        var sx = m.l + bw * i, p = x.d.split("-"), cx = sx + bw / 2, ww = Math.max(1.5, bw * 0.34), gap = Math.min(2, bw * 0.06);
        if (i && p[1] !== A[i - 1].d.split("-")[1]) g += '<line class="hxMs" x1="' + sx.toFixed(1) + '" x2="' + sx.toFixed(1) + '" y1="' + m.t + '" y2="' + (Hh - 4) + '"/>';
        if (i === 0 || p[1] !== A[i - 1].d.split("-")[1]) g += '<text class="mo" x="' + (sx + 3).toFixed(1) + '" y="' + (Hh - 3) + '">' + MON[+p[1] - 1] + "</text>";
        if (i % every === 0 || i === n - 1) g += '<text x="' + cx.toFixed(1) + '" y="' + (Hh - 18) + '" text-anchor="middle">' + +p[2] + "</text>";
        if (i === n - 1) g += '<rect class="hxLast" x="' + sx.toFixed(1) + '" y="' + m.t + '" width="' + bw.toFixed(1) + '" height="' + ih + '" rx="4"/>';
        [["f", x.fii, cx - gap / 2 - ww], ["d", x.dii, cx + gap / 2]].forEach(function (b) { var y1 = Y(Math.max(0, b[1])), y2 = Y(Math.min(0, b[1]));
          g += '<rect class="hxDb ' + b[0] + (b[1] >= 0 ? " u" : " dn") + '" x="' + b[2].toFixed(1) + '" y="' + y1.toFixed(1) + '" width="' + ww.toFixed(1) + '" height="' + Math.max(0.8, y2 - y1).toFixed(1) + '" rx="' + Math.min(2.5, ww / 3).toFixed(1) + '" style="--i:' + i + '"/>'; });
        pts.push([cx, Y(x.fii + x.dii)]);
      });
      g += '<path class="hxNl" pathLength="1" d="' + pts.map(function (q, i) { return (i ? "L" : "M") + q[0].toFixed(1) + " " + q[1].toFixed(1); }).join("") + '"/>';
      g += pts.map(function (q, i) { return '<circle class="hxNd" cx="' + q[0].toFixed(1) + '" cy="' + q[1].toFixed(1) + '" r="' + (bw > 14 ? 2.6 : 1.8) + '" style="--i:' + i + '"/>'; }).join("");
      g += '<line class="hxCur hidden" id="hxDc" y1="' + m.t + '" y2="' + (m.t + ih) + '"/>';
      A.forEach(function (x, i) { g += '<rect class="hxHot" data-i="' + i + '" x="' + (m.l + bw * i).toFixed(1) + '" y="0" width="' + bw.toFixed(1) + '" height="' + Hh + '"/>'; });
      svg.setAttribute("viewBox", "0 0 " + W + " " + Hh); svg.innerHTML = g;
      if (!reduce()) { var Ln = $(".hxNl", svg); Ln.style.strokeDasharray = 1; Ln.style.strokeDashoffset = 1; Ln.getBoundingClientRect(); Ln.style.transition = "stroke-dashoffset 1.1s cubic-bezier(.3,.7,.2,1) .35s"; Ln.style.strokeDashoffset = 0; }
      var tip = $("#hxDt", el), cur = $("#hxDc", el);
      $$(".hxHot", svg).forEach(function (r) { r.onclick = r.onpointerenter = function (e) { var i = +r.dataset.i, x = A[i], nx = NX[x.d], tot = x.fii + x.dii;
        tip.innerHTML = "<b>" + dd(x.d, true) + "</b><div>FII <em class=\"" + cl(x.fii) + "\">" + cr(x.fii) + "</em></div><div>DII <em class=\"" + cl(x.dii) + "\">" + cr(x.dii) + "</em></div><div>Total <em>" + cr(tot) + "</em></div>" +
          (nx ? "<div>Nifty <em>" + nx.c.toLocaleString("en-IN", { minimumFractionDigits: 2 }) + (nx.ch != null ? ' <span class="' + cl(nx.ch) + '">' + (nx.ch >= 0 ? "+" : "−") + Math.abs(nx.ch).toFixed(2) + "%</span>" : "") + "</em></div>" : "") + "<small>tap again for the source</small>";
        tip.classList.remove("hidden"); var bx = m.l + bw * i + bw / 2; cur.setAttribute("x1", bx); cur.setAttribute("x2", bx); cur.classList.remove("hidden");
        tip.style.left = (bx > W / 2 ? bx - tip.offsetWidth - 12 : bx + 12) + "px";
        if (e.type === "click") { if (tip.dataset.i === String(i)) { tapSound(); openModal("FII / DII — " + dd(x.d, true), "<p>Foreign investors (FII): <b>" + cr(x.fii) + "</b><br>Indian institutions (DII): <b>" + cr(x.dii) + "</b><br>Together: <b>" + cr(tot) + "</b></p>" +
            '<p class="muted small">Net buying (+) or selling (−) in the cash market, NSE provisional figures (NSE + BSE + MSEI). Provisional numbers can change a little later.</p><a class="srcLink" href="' + esc(x.url || F.url) + '" target="_blank" rel="noopener">' + esc(x.src || F.src) + "</a>"); }
          tip.dataset.i = String(i); } }; });
      w.onpointerleave = function () { tip.classList.add("hidden"); cur.classList.add("hidden"); tip.dataset.i = ""; };
      flowsD.redraw = function () { draw(A); };
    }
    paint();
  }

  /* ================= 3 buttons beside the FII charts: Coming up · Compounding · Chain weak points =================
     Tap = its panel slides open below the button (height + fade/slide of the content); only one open at a time. */
  var ACC = [
    { k: "ev", t: "Coming up", ic: "clock", c: "#8B7CF6", box: '<div class="hmBox hmEvents" id="hmEvents"></div>' },
    { k: "calc", t: "Compounding calculator", ic: "up", c: "#2FBF71", box: '<div class="hmBox hxCalc" id="hmCalc"></div>' },
    { k: "weak", t: "Chain weak points", ic: "warn", c: "#F05252", box: '<div class="hmBox hxWeak" id="hmWeak"></div>' }
  ], accOpen = null;
  function acc(el) {
    if (!el) return; accOpen = null;
    el.innerHTML = ACC.map(function (a) { return '<div class="hxAi" data-k="' + a.k + '" style="--c:' + a.c + '"><button class="hxAb" aria-expanded="false"><i class="hxAic">' + icon(a.ic) + '</i><span><b>' + a.t + '</b><small id="hxAs-' + a.k + '"></small></span><u class="hmChev"></u></button>' +
      '<div class="hxAp"><div class="hxApIn">' + a.box + "</div></div></div>"; }).join("");
    events($("#hmEvents")); calc($("#hmCalc")); weak($("#hmWeak")); accSub();
    $$(".hxAi", el).forEach(function (it) { $(".hxAb", it).onclick = function () { tapSound(); var k = it.dataset.k; accSet(el, accOpen === k ? null : k); }; });
  }
  function accSub() {
    var e = $("#hxAs-ev"); if (e) e.innerHTML = events.next ? esc(events.next.n) + ' <em class="' + (events.next.when === "Today" ? "now" : "") + '">' + events.next.when + "</em>" : "official dates";
    var w = $("#hxAs-weak"); if (w && weak.info) w.innerHTML = weak.info.tot + " weak links in " + weak.info.ch + " chains" + (weak.info.hits ? ' · <em class="hit"><i class="hxHit"></i>' + weak.info.hits + " in today's news</em>" : "");
    var c = $("#hxAs-calc"); if (c && last) { var cc = S.calc; c.textContent = rs(cc.m) + " a month · " + cc.r + "% · " + cc.y + " yrs → " + rs(last.R.v / last.k); }
  }
  function accSet(el, k) {
    accOpen = k;
    $$(".hxAi", el).forEach(function (it) {
      var on = it.dataset.k === k, p = $(".hxAp", it), b = $(".hxAb", it); if (on === it.classList.contains("on")) return;
      it.classList.toggle("on", on); b.classList.toggle("on", on); b.setAttribute("aria-expanded", on ? "true" : "false");
      if (reduce()) { p.style.transition = "none"; p.style.height = on ? "auto" : "0px"; return; }
      var from = p.getBoundingClientRect().height, to = on ? p.scrollHeight : 0;
      p.style.transition = "none"; p.style.height = from + "px"; p.getBoundingClientRect();
      p.style.transition = "height " + (on ? ".6s cubic-bezier(.2,.9,.25,1)" : ".42s cubic-bezier(.4,0,.2,1)"); p.style.height = to + "px";
      clearTimeout(p._t); p._t = setTimeout(function () { if (it.classList.contains("on")) p.style.height = "auto"; }, on ? 640 : 460);
      if (on && it.dataset.k === "calc") upd(true);
      if (on) setTimeout(function () { var r = it.getBoundingClientRect(); if (r.bottom > innerHeight - 40) it.scrollIntoView({ behavior: "smooth", block: "nearest" }); }, 420);
    });
    el.classList.toggle("any", !!k);
  }

  return { calc: calc, weak: weak, flows: flows, flowsD: flowsD, events: events, acc: acc, redraw: function () { if (last) draw(); if (flows.redraw) flows.redraw(); if (flowsD.redraw) flowsD.redraw(); } };
})();
