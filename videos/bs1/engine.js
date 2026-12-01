/* Balance Sheet School — animation engine. Draws any moment of the video on a 1920x1080 canvas: frame(ctx, t).
   Fully deterministic (same t = same picture), so frames can be captured one by one. */
(function () {
  "use strict";
  const W = 1920, H = 1080;
  const C = {
    bg0: "#070d1a", bg1: "#0f1930", ink: "#eef2f8", mute: "#8b98b0", dim: "#56637a", line: "rgba(255,255,255,0.10)",
    card: "rgba(255,255,255,0.055)", card2: "rgba(255,255,255,0.09)",
    gold: "#f5c542", teal: "#2dd4bf", red: "#f87171", green: "#4ade80", blue: "#60a5fa", violet: "#a78bfa", pink: "#f9a8d4", orange: "#fb923c",
  };
  // row colours: left side (where money CAME FROM) warm, right side (where it IS NOW) cool
  const ROW = {
    eq: { n: "Equity capital", c: "#fde68a" }, res: { n: "Reserves", c: C.gold }, nw: { n: "Net worth", c: C.gold },
    dep: { n: "Deposits", c: C.orange }, bor: { n: "Borrowings", c: C.red }, oth: { n: "Other liabilities", c: C.pink },
    fa: { n: "Fixed assets", c: C.teal }, cwip: { n: "CWIP", c: "#99f6e4" }, inv: { n: "Investments", c: C.blue }, oa: { n: "Other assets", c: C.violet },
  };
  const FONT = '"Inter", "Inter Display", "DejaVu Sans", sans-serif';
  let TL = null, DATA = null;

  /* ---------- maths ---------- */
  const cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
  const eo = x => 1 - Math.pow(1 - cl(x), 3);
  const eio = x => { x = cl(x); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
  const back = x => { x = cl(x); const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2); };
  const lerp = (a, b, p) => a + (b - a) * p;
  function F(n, d) {
    if (n == null || isNaN(n)) return "–";
    const a = Math.abs(n);
    return (n < 0 ? "−" : "") + (d ? a.toLocaleString("en-IN", { minimumFractionDigits: d, maximumFractionDigits: d }) : Math.round(a).toLocaleString("en-IN"));
  }
  const P = (n, d = 0) => F(n, d) + "%";

  /* ---------- drawing helpers ---------- */
  function font(ctx, size, weight = 500) { ctx.font = weight + " " + size + "px " + FONT; }
  function txt(ctx, s, x, y, o = {}) {
    ctx.save();
    font(ctx, o.size || 36, o.w || 500);
    ctx.fillStyle = o.c || C.ink;
    ctx.globalAlpha *= o.a == null ? 1 : o.a;
    ctx.textAlign = o.al || "left";
    ctx.textBaseline = o.bl || "alphabetic";
    if (o.ls) ctx.letterSpacing = o.ls + "px";
    ctx.fillText(s, x, y);
    ctx.restore();
  }
  function tw(ctx, s, size, w = 500) { font(ctx, size, w); return ctx.measureText(s).width; }
  function wrap(ctx, s, maxW, size, w = 500) {
    font(ctx, size, w);
    const out = [];
    s = String(s).replace(/\*\*(.+?)\*\*/g, m => m.replace(/ /g, "\u00A0"));
    s.split("\n").forEach(par => {
      let line = "";
      par.split(" ").forEach(word => {
        const tst = line ? line + " " + word : word;
        if (ctx.measureText(tst.replace(/\*\*/g, "")).width > maxW && line) { out.push(line); line = word; } else line = tst;
      });
      out.push(line);
    });
    return out;
  }
  function para(ctx, s, x, y, maxW, o = {}) {
    const size = o.size || 34, lh = o.lh || size * 1.35;
    const lines = wrap(ctx, s, maxW, size, o.w || 400);
    lines.forEach((l, i) => rich(ctx, l, x, y + i * lh, { ...o, size }));
    return lines.length * lh;
  }
  /* rich text: **bold gold** segments */
  function rich(ctx, s, x, y, o = {}) {
    const size = o.size || 34, parts = String(s).split("**");
    let cx = x;
    if (o.al === "center") { let total = 0; parts.forEach((p, i) => total += tw(ctx, p, size, i % 2 ? 700 : (o.w || 400))); cx = x - total / 2; }
    parts.forEach((p, i) => {
      if (!p) return;
      const bold = i % 2 === 1;
      txt(ctx, p, cx, y, { size, w: bold ? 700 : (o.w || 400), c: bold ? (o.hc || C.gold) : (o.c || C.ink), a: o.a });
      cx += tw(ctx, p, size, bold ? 700 : (o.w || 400));
    });
  }
  function rr(ctx, x, y, w, h, r) { r = Math.min(r, w / 2, h / 2); ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); }
  function card(ctx, x, y, w, h, o = {}) {
    ctx.save();
    ctx.globalAlpha *= o.a == null ? 1 : o.a;
    if (o.glow) { ctx.shadowColor = o.glow; ctx.shadowBlur = 40; }
    rr(ctx, x, y, w, h, o.r || 22);
    ctx.fillStyle = o.fill || C.card; ctx.fill();
    ctx.shadowBlur = 0;
    ctx.lineWidth = o.lw || 2; ctx.strokeStyle = o.stroke || C.line; ctx.stroke();
    ctx.restore();
  }
  function hex2rgba(h, a) { const n = parseInt(h.slice(1), 16); return "rgba(" + (n >> 16 & 255) + "," + (n >> 8 & 255) + "," + (n & 255) + "," + a + ")"; }
  function chip(ctx, s, x, y, col, o = {}) {
    const size = o.size || 26, w = tw(ctx, s, size, 700) + size * 1.2, h = size * 1.7;
    const xx = o.al === "center" ? x - w / 2 : o.al === "right" ? x - w : x;
    ctx.save(); ctx.globalAlpha *= o.a == null ? 1 : o.a;
    rr(ctx, xx, y - h / 2, w, h, h / 2); ctx.fillStyle = hex2rgba(col, 0.16); ctx.fill(); ctx.strokeStyle = hex2rgba(col, 0.55); ctx.lineWidth = 2; ctx.stroke();
    txt(ctx, s, xx + w / 2, y + size * 0.36, { size, w: 700, c: col, al: "center" });
    ctx.restore();
    return w;
  }

  /* ---------- icons (drawn with lines, centred at x,y, size s) ---------- */
  function icon(ctx, name, x, y, s, col, a = 1) {
    ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(s / 100, s / 100);
    ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = 6; ctx.lineJoin = "round"; ctx.lineCap = "round";
    const P = (pts, close) => { ctx.beginPath(); pts.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); if (close) ctx.closePath(); };
    const R = (x, y, w, h, r = 6) => { rr(ctx, x, y, w, h, r); };
    switch (name) {
      case "camera": R(-44, -24, 88, 60, 10); ctx.stroke(); P([[-18, -24], [-10, -38], [10, -38], [18, -24]]); ctx.stroke(); ctx.beginPath(); ctx.arc(0, 6, 18, 0, 7); ctx.stroke(); ctx.beginPath(); ctx.arc(30, -12, 4, 0, 7); ctx.fill(); break;
      case "film": R(-46, -34, 92, 68, 6); ctx.stroke(); for (let i = -3; i <= 3; i++) { ctx.fillRect(i * 12 - 4, -30, 8, 8); ctx.fillRect(i * 12 - 4, 22, 8, 8); } P([[-8, -12], [14, 0], [-8, 12]], 1); ctx.fill(); break;
      case "factory": P([[-46, 40], [-46, -6], [-22, 8], [-22, -6], [2, 8], [2, -6], [26, 8], [26, -40], [40, -40], [40, 40]], 1); ctx.stroke(); ctx.fillRect(-36, 18, 10, 10); ctx.fillRect(-14, 18, 10, 10); ctx.fillRect(8, 18, 10, 10); break;
      case "bank": P([[-46, -14], [0, -42], [46, -14]], 1); ctx.stroke(); P([[-44, 40], [44, 40]]); ctx.stroke(); for (let i = -2; i <= 2; i++) { P([[i * 18, -6], [i * 18, 30]]); ctx.stroke(); } break;
      case "coin": ctx.beginPath(); ctx.ellipse(0, 18, 38, 14, 0, 0, 7); ctx.stroke(); ctx.beginPath(); ctx.ellipse(0, 0, 38, 14, 0, 0, 7); ctx.stroke(); ctx.beginPath(); ctx.ellipse(0, -18, 38, 14, 0, 0, 7); ctx.stroke(); break;
      case "rupee": font(ctx, 96, 800); ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText("₹", 0, 4); break;
      case "doc": P([[-30, -44], [14, -44], [32, -26], [32, 44], [-30, 44]], 1); ctx.stroke(); for (let i = 0; i < 4; i++) { P([[-18, -16 + i * 16], [20, -16 + i * 16]]); ctx.stroke(); } break;
      case "warn": P([[0, -42], [44, 38], [-44, 38]], 1); ctx.stroke(); P([[0, -12], [0, 12]]); ctx.stroke(); ctx.beginPath(); ctx.arc(0, 26, 4, 0, 7); ctx.fill(); break;
      case "check": ctx.lineWidth = 10; P([[-30, 2], [-8, 24], [32, -22]]); ctx.stroke(); break;
      case "cross": ctx.lineWidth = 10; P([[-24, -24], [24, 24]]); ctx.stroke(); P([[24, -24], [-24, 24]]); ctx.stroke(); break;
      case "search": ctx.beginPath(); ctx.arc(-8, -8, 26, 0, 7); ctx.stroke(); ctx.lineWidth = 10; P([[12, 12], [38, 38]]); ctx.stroke(); break;
      case "umbrella": ctx.beginPath(); ctx.arc(0, 0, 44, Math.PI, 0); ctx.closePath(); ctx.stroke(); P([[0, 0], [0, 34]]); ctx.stroke(); ctx.beginPath(); ctx.arc(-9, 34, 9, 0, Math.PI); ctx.stroke(); break;
      case "car": P([[-46, 18], [-46, 0], [-30, -4], [-16, -26], [18, -26], [32, -4], [46, 2], [46, 18]], 1); ctx.stroke(); ctx.beginPath(); ctx.arc(-24, 20, 10, 0, 7); ctx.fillStyle = "#0b1220"; ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.arc(26, 20, 10, 0, 7); ctx.fill(); ctx.stroke(); break;
      case "laptop": R(-34, -34, 68, 46, 6); ctx.stroke(); P([[-46, 24], [46, 24], [38, 34], [-38, 34]], 1); ctx.stroke(); break;
      case "people": ctx.beginPath(); ctx.arc(-18, -16, 14, 0, 7); ctx.stroke(); ctx.beginPath(); ctx.arc(20, -16, 14, 0, 7); ctx.stroke(); ctx.beginPath(); ctx.arc(-18, 30, 26, Math.PI, 0); ctx.stroke(); ctx.beginPath(); ctx.arc(20, 30, 26, Math.PI, 0); ctx.stroke(); break;
      case "truck": R(-46, -22, 56, 44, 4); ctx.stroke(); P([[10, -8], [32, -8], [46, 8], [46, 22], [10, 22]], 1); ctx.stroke(); ctx.beginPath(); ctx.arc(-26, 28, 9, 0, 7); ctx.fillStyle = "#0b1220"; ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.arc(28, 28, 9, 0, 7); ctx.fill(); ctx.stroke(); break;
      case "box": P([[0, -40], [40, -20], [40, 24], [0, 44], [-40, 24], [-40, -20]], 1); ctx.stroke(); P([[-40, -20], [0, 0], [40, -20]]); ctx.stroke(); P([[0, 0], [0, 44]]); ctx.stroke(); break;
      case "crane": P([[-30, 44], [-30, -40], [44, -40]]); ctx.stroke(); P([[-46, -40], [-30, -40]]); ctx.stroke(); P([[30, -40], [30, -6]]); ctx.stroke(); R(20, -6, 20, 16, 2); ctx.stroke(); P([[-44, 44], [-16, 44]]); ctx.stroke(); P([[-30, -40], [0, -40], [-30, -10]]); ctx.stroke(); break;
      case "chart": P([[-44, 40], [44, 40]]); ctx.stroke(); R(-34, 6, 16, 34, 3); ctx.fill(); R(-8, -14, 16, 54, 3); ctx.fill(); R(18, -36, 16, 76, 3); ctx.fill(); break;
      case "scale": P([[0, -40], [0, 40]]); ctx.stroke(); P([[-26, 40], [26, 40]]); ctx.stroke(); P([[-42, -24], [42, -24]]); ctx.stroke(); ctx.beginPath(); ctx.arc(-32, 0, 16, 0, Math.PI); ctx.stroke(); ctx.beginPath(); ctx.arc(32, 0, 16, 0, Math.PI); ctx.stroke(); P([[-42, -24], [-48, 0], [-16, 0], [-22, -24]]); ctx.stroke(); P([[42, -24], [48, 0], [16, 0], [22, -24]]); ctx.stroke(); break;
      case "clock": ctx.beginPath(); ctx.arc(0, 0, 42, 0, 7); ctx.stroke(); P([[0, 0], [0, -26]]); ctx.stroke(); P([[0, 0], [20, 10]]); ctx.stroke(); break;
      case "link": ctx.lineWidth = 8; R(-46, -14, 50, 28, 14); ctx.stroke(); R(-4, -14, 50, 28, 14); ctx.stroke(); break;
      case "shield": P([[0, -44], [38, -30], [34, 12], [0, 44], [-34, 12], [-38, -30]], 1); ctx.stroke(); ctx.lineWidth = 8; P([[-14, 0], [-2, 12], [18, -12]]); ctx.stroke(); break;
      case "cart": P([[-46, -30], [-30, -30], [-18, 18], [32, 18], [42, -16], [-26, -16]]); ctx.stroke(); ctx.beginPath(); ctx.arc(-12, 34, 7, 0, 7); ctx.fill(); ctx.beginPath(); ctx.arc(26, 34, 7, 0, 7); ctx.fill(); break;
      case "hand": P([[-40, 10], [-10, 10], [14, -4], [40, -4]]); ctx.stroke(); P([[-40, 30], [20, 30], [44, 12]]); ctx.stroke(); ctx.beginPath(); ctx.arc(10, -30, 14, 0, 7); ctx.stroke(); break;
      case "lock": R(-30, -6, 60, 48, 8); ctx.stroke(); ctx.beginPath(); ctx.arc(0, -6, 20, Math.PI, 0); ctx.stroke(); break;
      case "flag": P([[-30, 44], [-30, -42]]); ctx.stroke(); P([[-30, -40], [34, -28], [-30, -8]], 1); ctx.fill(); break;
      case "split": ctx.beginPath(); ctx.arc(-20, 0, 22, 0, 7); ctx.stroke(); P([[10, -30], [44, -30]]); ctx.stroke(); P([[10, 30], [44, 30]]); ctx.stroke(); P([[2, 0], [10, -30]]); ctx.stroke(); P([[2, 0], [10, 30]]); ctx.stroke(); break;
      case "gift": R(-36, -10, 72, 50, 4); ctx.stroke(); R(-42, -26, 84, 18, 4); ctx.stroke(); P([[0, -26], [0, 40]]); ctx.stroke(); ctx.beginPath(); ctx.ellipse(-12, -36, 12, 8, 0.4, 0, 7); ctx.stroke(); ctx.beginPath(); ctx.ellipse(12, -36, 12, 8, -0.4, 0, 7); ctx.stroke(); break;
      case "building": R(-34, -42, 68, 86, 4); ctx.stroke(); for (let r = 0; r < 4; r++) for (let q = 0; q < 3; q++) ctx.fillRect(-22 + q * 18, -30 + r * 18, 8, 8); break;
      case "pie": ctx.beginPath(); ctx.arc(0, 0, 42, 0, 7); ctx.stroke(); ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, 42, -Math.PI / 2, 0.4); ctx.closePath(); ctx.fill(); break;
      case "brain": ctx.beginPath(); ctx.arc(-14, -10, 22, Math.PI * 0.6, Math.PI * 2.1); ctx.stroke(); ctx.beginPath(); ctx.arc(14, -10, 22, Math.PI * 0.9, Math.PI * 2.4); ctx.stroke(); ctx.beginPath(); ctx.arc(0, 14, 26, 0, Math.PI); ctx.stroke(); P([[0, -32], [0, 38]]); ctx.stroke(); break;
      default: ctx.beginPath(); ctx.arc(0, 0, 30, 0, 7); ctx.stroke();
    }
    ctx.restore();
  }

  /* ---------- background & chrome ---------- */
  function background(ctx, t, tint) {
    const g = ctx.createLinearGradient(0, 0, W, H);
    g.addColorStop(0, C.bg0); g.addColorStop(1, C.bg1);
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    const blobs = [[0.18, 0.25, 520, tint || C.gold, 0.07, 0.031], [0.82, 0.7, 620, C.teal, 0.06, 0.023], [0.6, 0.15, 420, C.violet, 0.05, 0.017]];
    blobs.forEach(([bx, by, r, col, a, sp], i) => {
      const x = W * bx + Math.sin(t * sp * 6.28 + i) * 140, y = H * by + Math.cos(t * sp * 5 + i * 2) * 90;
      const rg = ctx.createRadialGradient(x, y, 0, x, y, r);
      rg.addColorStop(0, hex2rgba(col, a)); rg.addColorStop(1, hex2rgba(col, 0));
      ctx.fillStyle = rg; ctx.fillRect(0, 0, W, H);
    });
    // faint drifting dot grid
    ctx.save(); ctx.fillStyle = "rgba(255,255,255,0.045)";
    const off = (t * 6) % 60;
    for (let x = -60; x < W + 60; x += 60) for (let y = -60; y < H + 60; y += 60) { ctx.fillRect(x + off, y + off * 0.5, 2, 2); }
    ctx.restore();
  }
  function badge(ctx, x, y, r, a = 1) {
    ctx.save(); ctx.globalAlpha *= a;
    ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fillStyle = "#050505"; ctx.fill();
    ctx.lineWidth = r * 0.12; ctx.strokeStyle = "#d4a537"; ctx.stroke();
    ctx.beginPath(); ctx.arc(x, y, r * 0.8, 0, 7); ctx.lineWidth = 1.5; ctx.strokeStyle = "rgba(212,165,55,0.5)"; ctx.stroke();
    txt(ctx, "JSR", x, y + r * 0.2, { size: r * 0.62, w: 800, c: "#f3cf6b", al: "center" });
    ctx.restore();
  }
  function chrome(ctx, sc, t, lt) {
    if (sc.type === "title" || sc.type === "intro" || sc.type === "end") return;
    const a = cl(lt / 0.6);
    const chs = TL.chapters, ch = chs[sc.ch];
    if (ch) {
      const label = (ch.num ? "CHAPTER " + ch.num + "  ·  " : "") + ch.title.toUpperCase();
      chip(ctx, label, 60, 62, C.gold, { size: 22, a: 0.9 * a });
    }
    badge(ctx, W - 76, 64, 34, 0.95);
  }
  function caption(ctx, sc, lt) {
    const k = beatAt(sc, lt); if (k < 0) return;
    const b = sc.beats[k]; if (!b.text) return;
    const since = lt - b.t, until = b.t + b.d - lt;
    const a = Math.min(cl(since / 0.25), cl((until + 0.25) / 0.25));
    const lines = wrap(ctx, b.text.replace(/\*\*/g, ""), 1500, 33, 500).slice(0, 3);
    const h = lines.length * 44 + 28, y0 = H - 36 - h;
    ctx.save(); ctx.globalAlpha = a * 0.92;
    rr(ctx, W / 2 - 800, y0, 1600, h, 18); ctx.fillStyle = "rgba(4,8,18,0.72)"; ctx.fill();
    ctx.restore();
    lines.forEach((l, i) => txt(ctx, l, W / 2, y0 + 46 + i * 44, { size: 33, w: 500, c: "#f8fafc", al: "center", a: a }));
  }
  function progress(ctx, t) {
    const p = t / TL.total;
    ctx.fillStyle = "rgba(255,255,255,0.08)"; ctx.fillRect(0, H - 6, W, 6);
    ctx.fillStyle = C.gold; ctx.fillRect(0, H - 6, W * p, 6);
    // chapter ticks
    TL.chapters.forEach(ch => { if (ch.start > 0) { ctx.fillStyle = "rgba(0,0,0,0.6)"; ctx.fillRect(W * ch.start / TL.total - 1, H - 6, 3, 6); } });
  }

  /* ---------- timing ---------- */
  function beatAt(sc, lt) { let k = -1; for (let i = 0; i < sc.beats.length; i++) if (lt >= sc.beats[i].t - 0.001) k = i; return k; }
  function timer(sc, lt) {
    const bt = i => (i < 0 ? 0 : i < sc.beats.length ? sc.beats[i].t : (i === 1e9 ? sc.dur : sc.dur + 99));
    return {
      lt, dur: sc.dur, k: beatAt(sc, lt),
      at: i => lt - bt(i),                       // seconds since beat i began (negative before)
      p: (i, d = 0.7, delay = 0) => eo((lt - bt(i) - delay) / d), // eased 0..1 appearance at beat i
      pb: (i, d = 0.7, delay = 0) => back((lt - bt(i) - delay) / d),
      on: i => lt >= bt(i),
      bd: i => (i < sc.beats.length ? sc.beats[i].d : 0),
    };
  }

  /* ---------- company data helpers ---------- */
  function co(id) { return DATA.co.find(c => c.id === id); }
  function val(c, r, i) { const b = c.bs; if (r === "nw") return b.eq[i] + b.res[i]; if (r === "dep") return b.dep ? b.dep[i] : 0; if (b[r]) return b[r][i]; return c.pl[r] ? c.pl[r][i] : null; }

  /* ================= SCENE TYPES ================= */
  const S = {};

  S.intro = (ctx, s, T) => {
    const p0 = T.p(0, 1.4), p1 = T.p(1, 1), p2 = T.p(2, 1);
    // badge spins in
    ctx.save(); ctx.translate(W / 2, 330); ctx.rotate((1 - p0) * -2.4); ctx.scale(lerp(0.2, 1, back(cl(T.lt / 1.3))), lerp(0.2, 1, back(cl(T.lt / 1.3)))); badge(ctx, 0, 0, 110, p0); ctx.restore();
    txt(ctx, "BALANCE SHEET SCHOOL", W / 2, 560, { size: 92, w: 800, al: "center", a: p0, ls: 6 });
    txt(ctx, "The complete animated course", W / 2, 630, { size: 40, w: 500, c: C.gold, al: "center", a: p1 });
    const tags = s.tags || [];
    let tot = tags.reduce((a, x) => a + tw(ctx, x, 26, 700) + 31 + 24, -24), x = W / 2 - tot / 2;
    tags.forEach((g, i) => { const pp = T.p(2, 0.6, i * 0.15); const w = chip(ctx, g, x, 730 - (1 - pp) * 20, [C.gold, C.teal, C.blue, C.violet, C.pink, C.orange, C.green][i % 7], { size: 26, a: pp }); x += w + 24; });
    txt(ctx, "Real numbers from Screener.in  ·  Research Platform", W / 2, 840, { size: 28, c: C.mute, al: "center", a: T.p(3, 1) });
  };

  S.title = (ctx, s, T) => {
    const p = T.p(0, 1.1), q = T.p(0, 1.1, 0.35);
    // big chapter number ring
    const cx = 560, cy = 470;
    ctx.save(); ctx.lineWidth = 10; ctx.strokeStyle = hex2rgba(C.gold, 0.25); ctx.beginPath(); ctx.arc(cx, cy, 170, 0, 7); ctx.stroke();
    ctx.strokeStyle = C.gold; ctx.beginPath(); ctx.arc(cx, cy, 170, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * eio(cl(T.lt / 1.6))); ctx.stroke(); ctx.restore();
    txt(ctx, "CHAPTER", cx, cy - 78, { size: 30, w: 700, c: C.gold, al: "center", a: p, ls: 6 });
    txt(ctx, String(s.num), cx, cy + 92, { size: 150, w: 800, al: "center", a: p });
    const x0 = 820;
    let tfs = 76; while (tfs > 48 && tw(ctx, s.title, tfs, 800) > W - x0 - 80) tfs -= 2;
    txt(ctx, s.title, x0 + (1 - q) * 60, 430, { size: tfs, w: 800, a: q });
    para(ctx, s.sub || "", x0 + (1 - q) * 60, 500, 960, { size: 36, c: C.mute, a: q });
    (s.icons || []).forEach((ic, i) => { const pp = T.pb(0, 0.8, 0.6 + i * 0.18); icon(ctx, ic, x0 + 50 + i * 130, 690, 90 * pp, [C.gold, C.teal, C.blue, C.pink][i % 4], cl(pp)); });
  };

  S.bullets = (ctx, s, T) => {
    const x0 = s.x || 160, w = s.w || 1600;
    if (s.h) txt(ctx, s.h, x0, 200, { size: 60, w: 800, a: T.p(0) });
    if (s.sub) para(ctx, s.sub, x0, 255, w, { size: 32, c: C.mute, a: T.p(0, 0.9, 0.2) });
    let y = s.y0 || (s.sub ? 340 : 300);
    const gap = s.gap || 26;
    s.items.forEach((it, j) => {
      const at = it.at != null ? it.at : j + (s.first == null ? 1 : s.first);
      const dl = s.stag ? s.items.slice(0, j).filter(o => (o.at != null ? o.at : -1) === at).length * s.stag : 0;
      const pp = T.p(at, 0.7, dl), on = T.on(at) && T.at(at) >= dl;
      const sz = it.size || s.size || 38;
      const lines = wrap(ctx, (it.t || "").replace(/\*\*/g, ""), w - 160, sz, 500);
      const sublines = it.sub ? wrap(ctx, it.sub.replace(/\*\*/g, ""), w - 160, sz * 0.74, 400) : [];
      const h = Math.max(96, lines.length * sz * 1.3 + sublines.length * sz * 0.74 * 1.35 + 44);
      if (on) {
        const xo = (1 - pp) * 80;
        const col = it.c || [C.gold, C.teal, C.blue, C.violet, C.pink, C.orange][j % 6];
        const cur = T.k === at && s.focus !== false;
        card(ctx, x0 + xo, y, w, h, { a: pp, fill: cur ? hex2rgba(col, 0.10) : C.card, stroke: cur ? hex2rgba(col, 0.6) : C.line });
        if (it.icon) icon(ctx, it.icon, x0 + xo + 66, y + h / 2, 60, col, pp);
        else if (s.num) { txt(ctx, String(j + 1 + (s.n0 || 0)), x0 + xo + 66, y + h / 2 + 18, { size: 50, w: 800, c: col, al: "center", a: pp }); }
        else { ctx.save(); ctx.globalAlpha = pp; ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x0 + xo + 66, y + h / 2, 12, 0, 7); ctx.fill(); ctx.restore(); }
        let ty = y + 22 + sz;
        wrap(ctx, it.t || "", w - 160, sz, 500).forEach(l => { rich(ctx, l, x0 + xo + 128, ty, { size: sz, w: 500, a: pp, hc: col }); ty += sz * 1.3; });
        if (it.sub) wrap(ctx, it.sub, w - 160, sz * 0.74, 400).forEach(l => { rich(ctx, l, x0 + xo + 128, ty - 4, { size: sz * 0.74, c: C.mute, a: pp, hc: col }); ty += sz * 0.74 * 1.35; });
      }
      y += h + gap;
    });
  };

  S.grid = (ctx, s, T) => {
    if (s.h) txt(ctx, s.h, W / 2, 175, { size: 56, w: 800, al: "center", a: T.p(0) });
    if (s.sub) txt(ctx, s.sub, W / 2, 222, { size: 29, c: C.mute, al: "center", a: T.p(0) });
    const cols = s.cols || 2, gx = 28, x0 = 130, w = (W - 2 * x0 - gx * (cols - 1)) / cols, ch = s.cardH || 140, y0 = s.y0 || 270;
    s.items.forEach((it, j) => {
      const at = it.at != null ? it.at : (s.allAt || 0);
      const dl = it.at != null ? 0 : j * (s.stag || 0.18);
      if (!T.on(at) || T.at(at) < dl) return;
      const pp = T.pb(at, 0.7, dl), q = cl(pp);
      const x = x0 + (j % cols) * (w + gx), y = y0 + Math.floor(j / cols) * (ch + 22);
      const col = it.c || [C.gold, C.teal, C.blue, C.violet, C.pink, C.orange, C.green][j % 7];
      const cur = it.at != null && T.k === at;
      ctx.save(); ctx.translate(x + w / 2, y + ch / 2); ctx.scale(lerp(0.85, 1, pp), lerp(0.85, 1, pp)); ctx.translate(-(x + w / 2), -(y + ch / 2));
      card(ctx, x, y, w, ch, { a: q, fill: cur ? hex2rgba(col, 0.12) : C.card, stroke: cur ? col : hex2rgba(col, 0.35) });
      if (it.icon) icon(ctx, it.icon, x + 72, y + ch / 2, 64, col, q);
      const tx = x + (it.icon ? 140 : 40);
      const lines = wrap(ctx, it.t.replace(/\*\*/g, ""), w - (it.icon ? 170 : 70), s.fs || 34, 700);
      const subl = it.sub ? wrap(ctx, it.sub, w - (it.icon ? 170 : 70), (s.fs || 34) * 0.78, 400) : [];
      const th = lines.length * (s.fs || 34) * 1.25 + subl.length * (s.fs || 34) * 0.78 * 1.3;
      let ty = y + ch / 2 - th / 2 + (s.fs || 34) * 0.9;
      lines.forEach(l => { rich(ctx, l, tx, ty, { size: s.fs || 34, w: 700, a: q, hc: col }); ty += (s.fs || 34) * 1.25; });
      subl.forEach(l => { txt(ctx, l, tx, ty - 4, { size: (s.fs || 34) * 0.78, c: C.mute, a: q }); ty += (s.fs || 34) * 0.78 * 1.3; });
      ctx.restore();
    });
  };

  S.photo = (ctx, s, T) => {
    // photo (balance sheet) vs movie (profit & loss)
    const pa = T.p(0, 0.9), pb = T.p(1, 0.9), pc = T.p(2, 0.9);
    // left: camera + snapshot frame
    const lx = 520, rx = 1400, y = 470;
    card(ctx, lx - 330, 200, 660, 560, { a: pa, glow: T.k === 0 ? hex2rgba(C.gold, 0.4) : null });
    const flash = T.at(0) > 0.6 && T.at(0) < 1.1 ? 1 - Math.abs((T.at(0) - 0.85) / 0.25) : 0;
    icon(ctx, "camera", lx, y - 90, 150, C.gold, pa);
    if (flash > 0) { ctx.save(); ctx.globalAlpha = cl(flash) * 0.6; ctx.fillStyle = "#fff"; rr(ctx, lx - 330, 200, 660, 560, 22); ctx.fill(); ctx.restore(); }
    txt(ctx, "BALANCE SHEET", lx, y + 60, { size: 46, w: 800, al: "center", a: pa });
    txt(ctx, "= a PHOTO", lx, y + 120, { size: 40, w: 700, c: C.gold, al: "center", a: pa });
    txt(ctx, "One single day (31 March)", lx, y + 180, { size: 32, c: C.mute, al: "center", a: pa });
    card(ctx, rx - 330, 200, 660, 560, { a: pb, glow: T.k === 1 ? hex2rgba(C.teal, 0.4) : null });
    // moving film strip
    ctx.save(); ctx.globalAlpha = pb; ctx.beginPath(); rr(ctx, rx - 300, y - 170, 600, 150, 10); ctx.clip();
    const off = (T.lt * 90) % 130;
    for (let i = -1; i < 6; i++) { const fx = rx - 300 + i * 130 + off; ctx.fillStyle = "rgba(45,212,191,0.18)"; rr(ctx, fx + 8, y - 150, 112, 110, 8); ctx.fill(); ctx.fillStyle = C.teal; for (let j = 0; j < 4; j++) { ctx.fillRect(fx + 14 + j * 28, y - 168, 14, 10); ctx.fillRect(fx + 14 + j * 28, y - 32, 14, 10); } }
    ctx.restore();
    icon(ctx, "film", rx, y - 95, 70, C.ink, pb);
    txt(ctx, "PROFIT & LOSS", rx, y + 60, { size: 46, w: 800, al: "center", a: pb });
    txt(ctx, "= a MOVIE", rx, y + 120, { size: 40, w: 700, c: C.teal, al: "center", a: pb });
    txt(ctx, "The whole year (1 Apr → 31 Mar)", rx, y + 180, { size: 32, c: C.mute, al: "center", a: pb });
    if (T.on(2)) { chip(ctx, "Photo shows WHERE THINGS STAND.  Movie shows WHAT HAPPENED.", W / 2, 830, C.gold, { size: 30, al: "center", a: pc }); }
  };

  S.twoSides = (ctx, s, T) => {
    const pL = T.p(0), pR = T.p(s.rAt || 1);
    const lx = 140, rx = 1000, w = 780, top = 170;
    card(ctx, lx, top, w, 640, { a: pL, stroke: hex2rgba(C.gold, 0.5) });
    card(ctx, rx, top, w, 640, { a: pR, stroke: hex2rgba(C.teal, 0.5) });
    txt(ctx, s.lh || "WHERE THE MONEY CAME FROM", lx + w / 2, top + 64, { size: 34, w: 800, c: C.gold, al: "center", a: pL });
    txt(ctx, s.rh || "WHERE THE MONEY IS NOW", rx + w / 2, top + 64, { size: 34, w: 800, c: C.teal, al: "center", a: pR });
    txt(ctx, s.ls || "Liabilities side", lx + w / 2, top + 104, { size: 26, c: C.mute, al: "center", a: pL });
    txt(ctx, s.rs || "Assets side", rx + w / 2, top + 104, { size: 26, c: C.mute, al: "center", a: pR });
    const row = (it, x, y, at) => {
      const pp = T.p(at); if (!T.on(at)) return;
      const cur = T.k === at;
      card(ctx, x + 30 + (1 - pp) * 40, y, w - 60, 108, { a: pp, fill: cur ? hex2rgba(it.c, 0.14) : C.card, stroke: cur ? it.c : C.line });
      icon(ctx, it.icon, x + 100 + (1 - pp) * 40, y + 54, 54, it.c, pp);
      txt(ctx, it.t, x + 160 + (1 - pp) * 40, y + 50, { size: 36, w: 700, a: pp });
      txt(ctx, it.s, x + 160 + (1 - pp) * 40, y + 88, { size: 26, c: C.mute, a: pp });
    };
    s.left.forEach((it, j) => row(it, lx, top + 140 + j * 124, it.at));
    s.right.forEach((it, j) => row(it, rx, top + 140 + j * 124, it.at));
    if (s.eqAt != null && T.on(s.eqAt)) { const pp = T.pb(s.eqAt, 0.6); ctx.save(); ctx.translate(W / 2 - 30, top + 320); ctx.scale(pp, pp); ctx.beginPath(); ctx.arc(0, 0, 54, 0, 7); ctx.fillStyle = C.gold; ctx.fill(); txt(ctx, "=", 0, 26, { size: 80, w: 800, c: "#111", al: "center" }); ctx.restore(); }
  };

  S.scale = (ctx, s, T) => {
    // balance scale: tilts, then settles level when both sides are filled
    const cx = W / 2, cy = 250, arm = 560, hang = 300, bh = 250;
    const lOn = T.p(1, 1.0), rOn = T.p(2, 1.0);
    const a = T.on(2) ? -0.12 * (1 - rOn) + Math.sin(T.at(2) * 6) * 0.035 * Math.exp(-T.at(2) * 1.4) : -0.12 * lOn;
    // post
    ctx.save(); ctx.strokeStyle = "#9aa6bb"; ctx.lineWidth = 14; ctx.lineCap = "round";
    ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx, 860); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(cx - 160, 870); ctx.lineTo(cx + 160, 870); ctx.stroke();
    ctx.translate(cx, cy); ctx.rotate(a);
    ctx.beginPath(); ctx.moveTo(-arm, 0); ctx.lineTo(arm, 0); ctx.stroke();
    ctx.restore();
    ctx.beginPath(); ctx.arc(cx, cy, 20, 0, 7); ctx.fillStyle = C.gold; ctx.fill();
    const pan = (side, items, p, col, label) => {
      const px = cx + side * arm * Math.cos(a), py = cy + side * arm * Math.sin(a);
      ctx.save(); ctx.strokeStyle = "#9aa6bb"; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px - 210, py + hang); ctx.moveTo(px, py); ctx.lineTo(px + 210, py + hang); ctx.stroke(); ctx.restore();
      ctx.beginPath(); ctx.ellipse(px, py + hang + 5, 230, 26, 0, 0, Math.PI); ctx.fillStyle = "#9aa6bb"; ctx.fill();
      // stacked blocks
      let by = py + hang;
      const tot = items.reduce((x, it) => x + it.v, 0);
      items.forEach((it, j) => {
        const pp = eo(p * items.length - j);
        const h = bh * it.v / s.max * pp;
        if (h < 1) return;
        ctx.fillStyle = it.c; rr(ctx, px - 170, by - h, 340, h - 3, 6); ctx.fill();
        let fs = 26; const lab = it.label + "  " + F(it.v); while (fs > 16 && tw(ctx, lab, fs, 700) > 320) fs--;
        if (h > 30) txt(ctx, lab, px, by - h / 2 + fs * 0.4, { size: fs, w: 700, c: "#111827", al: "center" });
        by -= h;
      });
      txt(ctx, label, px, py + hang + 75, { size: 32, w: 800, c: col, al: "center", a: p });
      if (p > 0.95) txt(ctx, "₹" + F(s.total || tot) + " cr", px, py + hang + 120, { size: 36, w: 800, al: "center", a: cl((p - 0.95) * 20) });
    };
    pan(-1, s.left, lOn, C.gold, s.lh || "CAME FROM");
    pan(1, s.right, rOn, C.teal, s.rh || "IS NOW IN");
    if (T.on(3)) chip(ctx, s.note || "ALWAYS EQUAL", cx, 165, C.green, { size: 34, al: "center", a: T.p(3) });
    if (s.title) txt(ctx, s.title, cx, 120, { size: 44, w: 800, al: "center", a: T.p(0) });
  };

  /* the signature visual: a company's balance sheet as two stacked columns */
  S.bsheet = (ctx, s, T) => {
    const c = co(s.co), i = c.y.indexOf(s.y), b = c.bs;
    const L = [["eq", b.eq[i]], ["res", b.res[i]]].concat(b.dep ? [["dep", b.dep[i]]] : []).concat([["bor", b.bor[i]], ["oth", b.oth[i]]]);
    const R = [["fa", b.fa[i]], ["cwip", b.cwip[i]], ["inv", b.inv[i]], ["oa", b.oa[i]]];
    const tot = b.tot[i];
    const top = 262, bot = 840, Hh = bot - top, colW = 250;
    const lx = s.lx || 560, rx = s.rx || 1110;
    txt(ctx, s.h || (c.n + "  ·  " + s.y), W / 2, 128, { size: 50, w: 800, al: "center", a: T.p(0) });
    txt(ctx, (s.sub || "Balance sheet, ₹ crore  ·  Source: Screener.in (" + c.basis.toLowerCase() + ")"), W / 2, 172, { size: 26, c: C.mute, al: "center", a: T.p(0, 1, 0.2) });
    const grow = eio(cl((T.lt - 0.3) / (s.growT || 2.2)));
    const step = s.steps ? s.steps[Math.max(0, Math.min(T.k, s.steps.length - 1))] || {} : {};
    const hl = step.hl ? [].concat(step.hl) : null;
    const showPct = !!(step.pct || s.pct);
    const col = (arr, x, side) => {
      let y = bot;
      arr.forEach(([k, v], j) => {
        const h = Hh * v / tot * grow;
        const on = !hl || hl.includes(k) || (hl.includes("nw") && (k === "eq" || k === "res"));
        if (h > 0.5) {
          ctx.save(); ctx.globalAlpha = on ? 1 : 0.18;
          ctx.fillStyle = ROW[k].c; rr(ctx, x, y - h + 1.5, colW, Math.max(1, h - 3), 6); ctx.fill();
          ctx.restore();
        }
        // label
        const lab = ROW[k].n, mid = y - h / 2;
        const lp = cl((grow - 0.6) / 0.4);
        if (lp > 0 && (v > 0 || s.zeros)) {
          const lxp = side < 0 ? x - 30 : x + colW + 30;
          const yy = labelY(side, j, mid);
          ctx.save(); ctx.globalAlpha = lp * (on ? 1 : 0.3);
          ctx.strokeStyle = ROW[k].c; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(side < 0 ? x - 6 : x + colW + 6, mid); ctx.lineTo(lxp + (side < 0 ? 10 : -10), yy - 10); ctx.stroke(); ctx.restore();
          txt(ctx, lab, lxp, yy - 16, { size: 30, w: 700, al: side < 0 ? "right" : "left", a: lp * (on ? 1 : 0.3), c: ROW[k].c });
          txt(ctx, showPct ? P(v / tot * 100, v / tot < 0.1 ? 1 : 0) : F(v), lxp, yy + 20, { size: 30, w: 600, al: side < 0 ? "right" : "left", a: lp * (on ? 1 : 0.3) });
        }
        y -= h;
      });
    };
    // labels spaced so they never overlap
    const lab = {};
    const place = (arr, side) => {
      let y = bot, mids = [];
      arr.forEach(([k, v]) => { const h = Hh * v / tot; mids.push(y - h / 2); y -= h; });
      const out = mids.slice();
      for (let j = 1; j < out.length; j++) if (out[j] > out[j - 1] - 78) out[j] = out[j - 1] - 78;
      // keep inside top
      const minY = top + 10; if (out[out.length - 1] < minY) { const sh = minY - out[out.length - 1]; for (let j = 0; j < out.length; j++) out[j] += sh; for (let j = out.length - 2; j >= 0; j--) if (out[j] < out[j + 1] + 78) out[j] = out[j + 1] + 78; }
      lab[side] = out;
    };
    place(L, -1); place(R, 1);
    function labelY(side, j) { return lab[side][j] + 10; }
    col(L, lx, -1); col(R, rx, 1);
    // headers + totals
    txt(ctx, "CAME FROM", lx + colW / 2, bot + 44, { size: 26, w: 800, c: C.gold, al: "center", a: T.p(0) });
    txt(ctx, "IS NOW IN", rx + colW / 2, bot + 44, { size: 26, w: 800, c: C.teal, al: "center", a: T.p(0) });
    const tp = cl((grow - 0.85) / 0.15);
    txt(ctx, F(tot * grow), lx + colW / 2, top - 8 - 4, { size: 30, w: 800, al: "center", a: tp });
    txt(ctx, F(tot * grow), rx + colW / 2, top - 8 - 4, { size: 30, w: 800, al: "center", a: tp });
    if (tp > 0) { ctx.save(); ctx.globalAlpha = tp; ctx.beginPath(); ctx.arc((lx + colW + rx) / 2, (top + bot) / 2, 40, 0, 7); ctx.fillStyle = C.gold; ctx.fill(); txt(ctx, "=", (lx + colW + rx) / 2, (top + bot) / 2 + 22, { size: 60, w: 800, c: "#111", al: "center" }); ctx.restore(); }
    // callout for this step
    if (step.note) {
      const pp = T.p(T.k, 0.6);
      const lines = wrap(ctx, step.note, 396, 30, 500);
      const bx = step.side === "l" ? 60 : W - 500, by = step.ny || 300;
      card(ctx, bx, by, 440, lines.length * 42 + 40, { a: pp, fill: "rgba(10,16,30,0.92)", stroke: C.gold });
      lines.forEach((l, j) => rich(ctx, l, bx + 22, by + 50 + j * 42, { size: 30, w: 500, a: pp }));
    }
  };

  /* a Screener-style table of rows (white card like the website) */
  S.screener = (ctx, s, T) => {
    const c = co(s.co), ys = s.years.map(y => c.y.indexOf(y));
    const rows = s.rows; // [key,label]
    const x0 = 120, y0 = 150, w = 980, rh = 62;
    const pa = T.p(0);
    card(ctx, x0, y0, w, 120 + rows.length * rh, { a: pa, fill: "rgba(250,251,253,0.97)", stroke: "rgba(0,0,0,0.1)", r: 14 });
    txt(ctx, c.n + " — Balance Sheet", x0 + 34, y0 + 56, { size: 32, w: 800, c: "#1f2937", a: pa });
    txt(ctx, "Rs. Crores", x0 + 34, y0 + 92, { size: 22, c: "#6b7280", a: pa });
    s.years.forEach((y, j) => txt(ctx, y, x0 + 560 + j * 150, y0 + 92, { size: 24, w: 700, c: "#374151", al: "right", a: pa }));
    const step = s.steps[Math.max(0, Math.min(T.k, s.steps.length - 1))] || {};
    rows.forEach(([k, lab], r) => {
      const yy = y0 + 120 + r * rh, pr = T.p(0, 0.5, 0.15 + r * 0.06);
      const hl = step.hl === k;
      if (hl) { ctx.save(); ctx.globalAlpha = pa; ctx.fillStyle = "rgba(245,197,66,0.30)"; ctx.fillRect(x0 + 8, yy - 2, w - 16, rh); ctx.restore(); }
      ctx.save(); ctx.globalAlpha = pa * 0.6; ctx.fillStyle = "#e5e7eb"; ctx.fillRect(x0 + 20, yy + rh - 2, w - 40, 1.5); ctx.restore();
      const bold = k === "tot" || k === "tota";
      txt(ctx, lab + (["bor", "oth", "fa", "oa"].includes(k) ? " +" : ""), x0 + 34, yy + 40, { size: 28, w: bold ? 800 : 600, c: hl ? "#000" : "#1f2937", a: pr });
      ys.forEach((i, j) => { const vv = k === "tota" ? c.bs.tot[i] : val(c, k, i); txt(ctx, F(vv), x0 + 560 + j * 150, yy + 40, { size: 28, w: bold ? 800 : 500, c: "#111827", al: "right", a: pr }); });
    });
    // explanation panel
    if (step.t) {
      const pp = T.p(T.k, 0.55), px = 1160, py = 180, pw = 660;
      const col = step.c || C.gold;
      card(ctx, px + (1 - pp) * 40, py, pw, 640, { a: pp, stroke: col });
      txt(ctx, step.t, px + 40 + (1 - pp) * 40, py + 76, { size: 46, w: 800, c: col, a: pp });
      let yy = py + 140;
      (step.lines || []).forEach((l, j) => { const lp = T.p(T.k, 0.5, 0.25 + j * 0.25); yy += para(ctx, l, px + 40, yy, pw - 80, { size: 31, a: lp }) + 22; });
    }
  };

  S.formula = (ctx, s, T) => {
    if (s.h) txt(ctx, s.h, W / 2, 170, { size: 54, w: 800, al: "center", a: T.p(0) });
    let y = s.y0 || 330;
    s.lines.forEach((ln, j) => {
      const at = ln.at != null ? ln.at : j;
      if (!T.on(at)) { y += ln.gap || 210; return; }
      const pp = T.p(at, 0.6);
      // terms layout: [label/value boxes] op ... = result
      const parts = [];
      ln.terms.forEach(tm => parts.push(tm));
      const boxW = tm => tm.op ? 70 : Math.max(250, tw(ctx, tm.t, 28, 700) + 60, tm.s ? tw(ctx, tm.s, 34, 600) + 60 : 0, tm.v != null ? tw(ctx, (tm.pre || "") + F(tm.v, tm.d) + (tm.u || ""), 44, 800) + 60 : 0);
      const resW = ln.r != null ? Math.max(260, tw(ctx, ln.rl || "", 28, 700) + 60) : 0;
      const total = parts.reduce((a, tm) => a + boxW(tm) + 16, 0) + (ln.r != null ? 86 + resW : 0);
      let x = W / 2 - total / 2;
      parts.forEach((tm, q) => {
        const tp = T.p(at, 0.5, 0.15 * q);
        if (tm.op) { txt(ctx, tm.op, x + 35, y + 52, { size: 60, w: 800, c: C.mute, al: "center", a: tp }); x += 70 + 16; return; }
        const bw = boxW(tm), col = tm.c || C.blue;
        card(ctx, x, y - 40 + (1 - tp) * 30, bw, 150, { a: tp, fill: hex2rgba(col, 0.12), stroke: hex2rgba(col, 0.6) });
        txt(ctx, tm.t, x + bw / 2, y + (1 - tp) * 30, { size: 28, w: 700, c: col, al: "center", a: tp });
        if (tm.v != null) txt(ctx, (tm.pre || "") + F(tm.v, tm.d) + (tm.u || ""), x + bw / 2, y + 70 + (1 - tp) * 30, { size: 44, w: 800, al: "center", a: tp });
        else if (tm.s) txt(ctx, tm.s, x + bw / 2, y + 66 + (1 - tp) * 30, { size: 34, w: 600, c: C.ink, al: "center", a: tp });
        x += bw + 16;
      });
      if (ln.r != null) {
        const rp = T.p(at, 0.8, 0.25 * parts.length);
        txt(ctx, "=", x + 35, y + 52, { size: 64, w: 800, c: C.gold, al: "center", a: rp }); x += 86;
        card(ctx, x, y - 40, resW, 150, { a: rp, fill: hex2rgba(C.gold, 0.16), stroke: C.gold, glow: hex2rgba(C.gold, 0.35 * rp) });
        txt(ctx, ln.rl || "", x + resW / 2, y, { size: 28, w: 700, c: C.gold, al: "center", a: rp });
        txt(ctx, (ln.pre || "") + F(ln.r * rp, ln.d) + (ln.u || ""), x + resW / 2, y + 70, { size: 48, w: 800, al: "center", a: rp });
      }
      if (ln.note) para(ctx, ln.note, W / 2, y + 160, 1500, { size: 30, c: C.mute, al: "center", a: T.p(at, 0.6, 0.8) });
      y += ln.gap || 260;
    });
    if (s.foot && T.on(s.footAt || 0)) { const pp = T.p(s.footAt || 0); const lines = wrap(ctx, s.foot.replace(/\*\*/g, ""), 1500, 32); card(ctx, 210, 790, 1500, lines.length * 44 + 36, { a: pp, stroke: hex2rgba(C.gold, 0.6) }); wrap(ctx, s.foot, 1440, 32).forEach((l, j) => rich(ctx, l, W / 2, 836 + j * 44, { size: 32, al: "center", a: pp })); }
  };

  S.table = (ctx, s, T) => {
    if (s.h) txt(ctx, s.h, W / 2, 165, { size: 52, w: 800, al: "center", a: T.p(0) });
    if (s.sub) txt(ctx, s.sub, W / 2, 212, { size: 28, c: C.mute, al: "center", a: T.p(0) });
    const cw = s.cw, tw0 = cw.reduce((a, b) => a + b, 0), x0 = W / 2 - tw0 / 2, y0 = s.y0 || 260, rh = s.rh || 74;
    card(ctx, x0 - 20, y0, tw0 + 40, rh * (s.rows.length + 1) + 20, { a: T.p(0) });
    let x = x0;
    s.cols.forEach((c, j) => { txt(ctx, c, j ? x + cw[j] - 20 : x + 20, y0 + 52, { size: 26, w: 700, c: C.mute, al: j ? "right" : "left", a: T.p(0) }); x += cw[j]; });
    s.rows.forEach((r, i) => {
      const at = s.rowAt ? s.rowAt[i] : 0, pr = T.p(at, 0.5, s.rowAt ? 0 : 0.1 * i);
      if (!T.on(at)) return;
      const yy = y0 + rh * (i + 1) + 10;
      const hlRow = s.hl && s.hl.some(h => h.row === i && T.on(h.at) && (h.until == null || !T.on(h.until)));
      if (hlRow) { ctx.save(); ctx.globalAlpha = pr; ctx.fillStyle = hex2rgba(C.gold, 0.13); rr(ctx, x0 - 10, yy, tw0 + 20, rh - 6, 10); ctx.fill(); ctx.restore(); }
      let x = x0;
      r.forEach((cell, j) => {
        const hc = s.hl && s.hl.some(h => h.row === i && h.col === j && T.on(h.at) && (h.until == null || !T.on(h.until)));
        const colr = (s.colC && s.colC[j]) || (j ? C.ink : C.ink);
        txt(ctx, String(cell), j ? x + cw[j] - 20 : x + 20, yy + rh / 2 + 10, { size: s.fs || 32, w: j ? (hc ? 800 : 600) : 700, c: hc ? C.gold : colr, al: j ? "right" : "left", a: pr });
        x += cw[j];
      });
    });
    if (s.foot && T.on(s.footAt)) { const pp = T.p(s.footAt); const lines = wrap(ctx, s.foot.replace(/\*\*/g, ""), 1500, 31); const by = y0 + rh * (s.rows.length + 1) + 50; card(ctx, 210, by, 1500, lines.length * 44 + 34, { a: pp, stroke: hex2rgba(C.gold, 0.6) }); wrap(ctx, s.foot, 1440, 31).forEach((l, j) => rich(ctx, l, W / 2, by + 46 + j * 44, { size: 31, al: "center", a: pp })); }
  };

  /* bars over the years for one company */
  S.years = (ctx, s, T) => {
    const c = co(s.co);
    const idx = c.y.map((y, i) => i).filter(i => (!s.from || i >= c.y.indexOf(s.from)) && (!s.to || i <= c.y.indexOf(s.to)) && (s.half || !/^Sep/.test(c.y[i])));
    const keys = s.keys;
    txt(ctx, s.h, W / 2, 160, { size: 50, w: 800, al: "center", a: T.p(0) });
    if (s.sub) txt(ctx, s.sub, W / 2, 206, { size: 27, c: C.mute, al: "center", a: T.p(0) });
    const x0 = 230, x1 = W - 170, y0 = 270, y1 = 800;
    const vals = idx.map(i => keys.map(k => val(c, k.k, i)));
    let mx = Math.max(...vals.flat().filter(v => v != null), 1), mn = Math.min(0, ...vals.flat().filter(v => v != null));
    const yOf = v => y1 - (v - mn) / (mx - mn) * (y1 - y0);
    // axis
    ctx.strokeStyle = C.line; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x0, yOf(0)); ctx.lineTo(x1, yOf(0)); ctx.stroke();
    const slot = (x1 - x0) / idx.length, bw = Math.min(70, slot * 0.7 / keys.length);
    const grow = eio(cl((T.lt - 0.3) / 2.0));
    idx.forEach((i, n) => {
      const cx = x0 + slot * (n + 0.5);
      const tp = cl(grow * idx.length - n * 0.6);
      txt(ctx, c.y[i].replace("Mar ", "'").replace("20", ""), cx, y1 + 44, { size: 24, c: C.mute, al: "center", a: T.p(0) });
      keys.forEach((k, q) => {
        const v = vals[n][q]; if (v == null) return;
        const bx = cx - (keys.length * bw) / 2 + q * bw;
        const mark = s.marks && s.marks.find(m => m.y === c.y[i] && T.on(m.at) && (!m.k || m.k === k.k));
        const yv = yOf(v * eo(tp)), yz = yOf(0);
        ctx.save(); ctx.globalAlpha = mark || !s.marks || !s.marks.some(m => T.on(m.at)) ? 1 : 0.55;
        ctx.fillStyle = k.c; rr(ctx, bx + 3, Math.min(yv, yz), bw - 6, Math.max(2, Math.abs(yz - yv)), 5); ctx.fill(); ctx.restore();
        if (s.labels !== false && tp > 0.9 && (s.labels === "all" || mark || n === idx.length - 1 || n === 0)) txt(ctx, F(v), bx + bw / 2, v >= 0 ? yv - 12 : yv + 34, { size: 22, w: 700, al: "center", a: cl((tp - 0.9) * 10) });
      });
    });
    // legend
    let lx = x0;
    keys.forEach(k => { ctx.fillStyle = k.c; rr(ctx, lx, 232, 26, 26, 6); ctx.fill(); txt(ctx, k.n, lx + 38, 254, { size: 26, w: 600, a: T.p(0) }); lx += tw(ctx, k.n, 26, 600) + 80; });
    // marks (annotations)
    (s.marks || []).forEach(m => {
      if (!T.on(m.at)) return;
      const n = idx.indexOf(c.y.indexOf(m.y)); if (n < 0) return;
      const pp = T.pb(m.at, 0.6), cx = x0 + slot * (n + 0.5);
      const lines = wrap(ctx, m.t.replace(/\*\*/g, ""), 460, 28, 600);
      const bw2 = 500, bh = lines.length * 38 + 30;
      const bx = Math.max(60, Math.min(W - bw2 - 60, cx + (m.dx || -bw2 / 2))), by = m.ty || 300;
      ctx.save(); ctx.globalAlpha = cl(pp); ctx.strokeStyle = C.gold; ctx.setLineDash([8, 8]); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(cx, by + bh); ctx.lineTo(cx, y1); ctx.stroke(); ctx.restore();
      card(ctx, bx, by, bw2, bh, { a: cl(pp), fill: "rgba(10,16,30,0.94)", stroke: C.gold });
      wrap(ctx, m.t, 460, 28, 600).forEach((l, j) => rich(ctx, l, bx + 20, by + 44 + j * 38, { size: 28, w: 600, a: cl(pp) }));
    });
  };

  /* horizontal bars comparing companies on one number */
  S.hbars = (ctx, s, T) => {
    txt(ctx, s.h, W / 2, 165, { size: 52, w: 800, al: "center", a: T.p(0) });
    if (s.sub) txt(ctx, s.sub, W / 2, 212, { size: 28, c: C.mute, al: "center", a: T.p(0) });
    const x0 = 560, x1 = 1650, y0 = s.y0 || 290, rh = s.rh || 88;
    const mx = s.max || Math.max(...s.items.map(i => Math.abs(i.v)));
    (s.refs || []).forEach(r => { if (!T.on(r.at || 0)) return; const x = x0 + (x1 - x0) * r.v / mx, pp = T.p(r.at || 0); ctx.save(); ctx.globalAlpha = pp; ctx.strokeStyle = r.c || C.mute; ctx.setLineDash([10, 10]); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x, y0 - 30); ctx.lineTo(x, y0 + rh * s.items.length); ctx.stroke(); ctx.restore(); txt(ctx, r.t, x, y0 - 42, { size: 24, w: 700, c: r.c || C.mute, al: "center", a: pp }); });
    s.items.forEach((it, j) => {
      const at = it.at != null ? it.at : (s.allAt || 0), on = T.on(at);
      if (!on) return;
      const pp = T.p(at, 1.0, s.allAt != null || it.at == null ? j * 0.12 : 0), y = y0 + j * rh;
      const hl = s.hl && s.hl.some(h => h.i === j && T.on(h.at));
      txt(ctx, it.n, x0 - 30, y + 44, { size: 32, w: 700, al: "right", a: pp, c: hl ? C.gold : C.ink });
      const w = (x1 - x0) * Math.abs(it.v) / mx * pp;
      ctx.fillStyle = it.c || C.teal; ctx.globalAlpha = hl || !s.hl || !s.hl.some(h => T.on(h.at)) ? 1 : 0.45; rr(ctx, x0, y + 12, Math.max(4, w), rh - 30, 10); ctx.fill(); ctx.globalAlpha = 1;
      txt(ctx, it.txt != null ? it.txt : F(it.v * pp, s.d) + (s.u || ""), x0 + w + 18, y + 46, { size: 32, w: 800, a: cl(pp * 1.5 - 0.5) });
    });
    if (s.foot && T.on(s.footAt)) { const pp = T.p(s.footAt); const lines = wrap(ctx, s.foot.replace(/\*\*/g, ""), 1500, 31); const by = 820 - lines.length * 44; card(ctx, 210, by, 1500, lines.length * 44 + 34, { a: pp, stroke: hex2rgba(C.gold, 0.6) }); wrap(ctx, s.foot, 1440, 31).forEach((l, j) => rich(ctx, l, W / 2, by + 46 + j * 44, { size: 31, al: "center", a: pp })); }
  };

  S.cards2 = (ctx, s, T) => {
    if (s.h) txt(ctx, s.h, W / 2, 175, { size: 54, w: 800, al: "center", a: T.p(0) });
    const box = (b, x, at) => {
      if (!T.on(at)) return;
      const pp = T.p(at), col = b.tone === "bad" ? C.red : b.tone === "good" ? C.green : b.tone === "info" ? C.blue : C.gold;
      card(ctx, x, 250 + (1 - pp) * 40, 780, 560, { a: pp, fill: hex2rgba(col, 0.08), stroke: hex2rgba(col, 0.7) });
      icon(ctx, b.icon || (b.tone === "bad" ? "warn" : b.tone === "good" ? "check" : "search"), x + 80, 330 + (1 - pp) * 40, 70, col, pp);
      txt(ctx, b.t, x + 140, 345 + (1 - pp) * 40, { size: 42, w: 800, c: col, a: pp });
      let y = 440 + (1 - pp) * 40;
      [].concat(b.body).forEach((l, j) => { const lp = T.p(at, 0.6, 0.3 + j * 0.3); y += para(ctx, l, x + 50, y, 690, { size: 33, a: lp }) + 18; });
    };
    box(s.a, 140, s.aAt != null ? s.aAt : 1);
    box(s.b, 1000, s.bAt != null ? s.bAt : 2);
  };

  S.donut = (ctx, s, T) => {
    txt(ctx, s.h, W / 2, 165, { size: 52, w: 800, al: "center", a: T.p(0) });
    if (s.sub) txt(ctx, s.sub, W / 2, 212, { size: 28, c: C.mute, al: "center", a: T.p(0) });
    const cx = 640, cy = 560, r = 260;
    const tot = s.segs.reduce((a, x) => a + x.v, 0);
    const grow = eio(cl((T.lt - 0.2) / 1.8));
    let a0 = -Math.PI / 2;
    s.segs.forEach((g, j) => {
      const da = Math.PI * 2 * g.v / tot * grow;
      const hl = s.hl != null && T.on(s.hlAt || 0) && s.hl === j;
      ctx.beginPath(); ctx.arc(cx, cy, hl ? r + 18 : r, a0, a0 + da); ctx.arc(cx, cy, r * 0.58, a0 + da, a0, true); ctx.closePath();
      ctx.fillStyle = g.c; ctx.globalAlpha = s.hl != null && T.on(s.hlAt || 0) && !hl ? 0.35 : 1; ctx.fill(); ctx.globalAlpha = 1;
      a0 += da;
    });
    txt(ctx, s.center || "", cx, cy - 6, { size: 52, w: 800, al: "center", a: cl(grow) });
    txt(ctx, s.centerSub || "", cx, cy + 40, { size: 26, c: C.mute, al: "center", a: cl(grow) });
    s.segs.forEach((g, j) => {
      const pp = T.p(0, 0.6, 1 + j * 0.2), y = 330 + j * 92;
      ctx.globalAlpha = pp; ctx.fillStyle = g.c; rr(ctx, 1060, y, 36, 36, 8); ctx.fill(); ctx.globalAlpha = 1;
      txt(ctx, g.n, 1120, y + 30, { size: 34, w: 700, a: pp });
      txt(ctx, P(g.v / tot * 100, g.v / tot < 0.1 ? 1 : 0), 1760, y + 30, { size: 34, w: 800, al: "right", a: pp, c: g.c });
    });
    if (s.foot && T.on(s.footAt)) { const pp = T.p(s.footAt); para(ctx, s.foot, 1060, 330 + s.segs.length * 92 + 40, 720, { size: 30, c: C.ink, a: pp }); }
  };

  S.quiz = (ctx, s, T) => {
    // beats: 0 question, 1 think (countdown), 2 answer
    const pq = T.p(0);
    chip(ctx, "QUICK QUIZ", W / 2, 140, C.gold, { size: 28, al: "center", a: pq });
    const qlines = wrap(ctx, s.q, 1500, 46, 700);
    qlines.forEach((l, j) => txt(ctx, l, W / 2, 230 + j * 60, { size: 46, w: 700, al: "center", a: pq }));
    const oy = 230 + qlines.length * 60 + 30;
    const reveal = T.on(2), rp = T.p(2, 0.5);
    s.opts.forEach((o, j) => {
      const x = j % 2 ? 990 : 150, y = oy + Math.floor(j / 2) * 150, pp = T.p(0, 0.5, 0.6 + j * 0.25);
      const ok = j === s.c;
      const col = reveal ? (ok ? C.green : C.dim) : C.ink;
      card(ctx, x, y, 780, 124, { a: pp * (reveal && !ok ? lerp(1, 0.45, rp) : 1), fill: reveal && ok ? hex2rgba(C.green, 0.15 * rp) : C.card, stroke: reveal && ok ? C.green : C.line, glow: reveal && ok ? hex2rgba(C.green, 0.5 * rp) : null });
      txt(ctx, "ABCD"[j], x + 56, y + 78, { size: 42, w: 800, c: reveal && ok ? C.green : C.gold, al: "center", a: pp });
      const ls = wrap(ctx, o, 640, 31, 600);
      ls.slice(0, 2).forEach((l, q) => txt(ctx, l, x + 110, y + (ls.length > 1 ? 52 : 74) + q * 40, { size: 31, w: 600, c: col, a: pp }));
      if (reveal && ok) icon(ctx, "check", x + 730, y + 62, 56 * back(rp), C.green, rp);
    });
    // countdown ring
    if (T.on(1) && !reveal) {
      const d = T.bd(1), e = T.at(1), left = Math.ceil(d - e);
      const cx = W / 2, cy = oy + 2 * 150 + 90;
      ctx.save(); ctx.lineWidth = 10; ctx.strokeStyle = hex2rgba(C.gold, 0.25); ctx.beginPath(); ctx.arc(cx, cy, 62, 0, 7); ctx.stroke();
      ctx.strokeStyle = C.gold; ctx.beginPath(); ctx.arc(cx, cy, 62, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * (1 - e / d)); ctx.stroke(); ctx.restore();
      txt(ctx, String(Math.max(1, left)), cx, cy + 22, { size: 64, w: 800, al: "center" });
      txt(ctx, "Pause & think", cx + 100, cy + 10, { size: 28, w: 600, c: C.mute });
    }
    if (reveal && s.why) {
      const ly = oy + 2 * 150 + 10;
      const lines = wrap(ctx, s.why.replace(/\*\*/g, ""), 1500, 30, 500);
      card(ctx, 150, ly, 1620, Math.min(3, lines.length) * 42 + 30, { a: T.p(2, 0.6, 0.4), stroke: hex2rgba(C.green, 0.5) });
      wrap(ctx, s.why, 1540, 30, 500).slice(0, 3).forEach((l, j) => rich(ctx, l, 190, ly + 46 + j * 42, { size: 30, a: T.p(2, 0.6, 0.4), hc: C.green }));
    }
  };

  S.recap = (ctx, s, T) => {
    chip(ctx, "REMEMBER THIS", W / 2, 140, C.green, { size: 28, al: "center", a: T.p(0) });
    txt(ctx, s.h, W / 2, 230, { size: 56, w: 800, al: "center", a: T.p(0) });
    const n = s.items.length, gap = n > 5 ? 96 : 112;
    s.items.forEach((it, j) => {
      const at = j + 1;
      const y = 300 + j * gap, pp = T.p(at, 0.5);
      const on = T.on(at);
      card(ctx, 260, y, 1400, gap - 18, { a: on ? pp : 0.25, fill: T.k === at ? hex2rgba(C.green, 0.1) : C.card, stroke: T.k === at ? hex2rgba(C.green, 0.6) : C.line });
      ctx.save(); ctx.globalAlpha = on ? 1 : 0.25; ctx.beginPath(); ctx.arc(320, y + (gap - 18) / 2, 26, 0, 7); ctx.fillStyle = on ? C.green : "rgba(255,255,255,0.15)"; ctx.fill(); ctx.restore();
      if (on) icon(ctx, "check", 320, y + (gap - 18) / 2, 34 * back(pp), "#052e16", 1);
      let fs = n > 5 ? 32 : 35; while (fs > 22 && tw(ctx, it.replace(/\*\*/g, ""), fs, 600) > 1240) fs--;
      rich(ctx, it, 380, y + (gap - 18) / 2 + fs * 0.35, { size: fs, w: 500, a: on ? pp : 0.25, hc: C.gold });
    });
  };

  S.end = (ctx, s, T) => {
    const p = T.p(0, 1.2);
    badge(ctx, W / 2, 330, 100 * back(cl(T.lt / 1.2)), p);
    txt(ctx, s.h || "You can now read a balance sheet.", W / 2, 540, { size: 66, w: 800, al: "center", a: p });
    (s.lines || []).forEach((l, j) => txt(ctx, l, W / 2, 620 + j * 56, { size: 36, c: j ? C.mute : C.gold, w: j ? 400 : 700, al: "center", a: T.p(0, 1, 0.5 + j * 0.3) }));
  };

  /* ================= frame ================= */
  function sceneAt(t) { let i = 0; for (let j = 0; j < TL.scenes.length; j++) if (t >= TL.scenes[j].start) i = j; return i; }
  function drawScene(ctx, sc, lt, alpha, dy) {
    ctx.save(); ctx.globalAlpha = alpha; ctx.translate(0, dy || 0);
    const fn = S[sc.type]; if (!fn) throw new Error("unknown scene " + sc.type);
    fn(ctx, sc, timer(sc, lt));
    ctx.restore();
  }
  function frame(ctx, t) {
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.globalAlpha = 1;
    t = Math.max(0, Math.min(TL.total - 0.001, t));
    const i = sceneAt(t), sc = TL.scenes[i], lt = t - sc.start;
    background(ctx, t);
    const fade = 0.55;
    if (lt < fade && i > 0) {
      const pv = TL.scenes[i - 1], p = eio(lt / fade);
      drawScene(ctx, pv, pv.dur - 0.001, 1 - p, -30 * p);
      drawScene(ctx, sc, lt, p, 30 * (1 - p));
    } else {
      // gentle fade out at the very end of the video
      drawScene(ctx, sc, lt, i === TL.scenes.length - 1 ? 1 - cl((lt - sc.dur + 1.2) / 1.2) : 1, 0);
    }
    chrome(ctx, sc, t, lt);
    caption(ctx, sc, lt);
    progress(ctx, t);
  }
  window.BSV = { init: (tl, data) => { TL = tl; DATA = data; }, frame, W, H };
})();
