/* Renders the video frames with headless Chromium (Playwright) and encodes them with ffmpeg.
   Usage: node render.js <outdir> [fps=30] [workers=4] [from_s] [to_s]
   -> <outdir>/video.mp4 (no audio). Also: node render.js <outdir> still <t1,t2,...> -> PNG stills for checking. */
const { chromium } = require("playwright");
const { spawn } = require("child_process");
const fs = require("fs"), path = require("path");
const { B } = require("./data.js");

const out = process.argv[2];
const TL = JSON.parse(fs.readFileSync(path.join(out, "timeline.json"), "utf8"));
const HTML = `<!doctype html><html><head><meta charset="utf-8"><style>html,body{margin:0;background:#000}canvas{display:block}</style></head>
<body><canvas id="c" width="1920" height="1080"></canvas><script>${fs.readFileSync(path.join(__dirname, "engine.js"), "utf8")}</script>
<script>BSV.init(${JSON.stringify(TL)}, ${JSON.stringify(B)}); window.ctx = document.getElementById("c").getContext("2d");
window.shot = (ts, q) => ts.map(t => { BSV.frame(ctx, t); return document.getElementById("c").toDataURL(q ? "image/jpeg" : "image/png", q || undefined); });</script></body></html>`;

async function page(browser) {
  const p = await browser.newPage({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 1 });
  const errs = [];
  p.on("pageerror", e => errs.push(String(e)));
  p.on("console", m => { if (m.type() === "error") errs.push(m.text()); });
  await p.setContent(HTML);
  await p.evaluate(async () => { await Promise.all(["400", "500", "600", "700", "800"].map(w => document.fonts.load(w + " 40px Inter"))); });
  p._errs = errs;
  return p;
}

async function stills(ts) {
  const browser = await chromium.launch();
  const p = await page(browser);
  const urls = await p.evaluate(ts => window.shot(ts), ts);
  urls.forEach((u, i) => fs.writeFileSync(path.join(out, "still_" + ts[i].toFixed(1) + ".png"), Buffer.from(u.split(",")[1], "base64")));
  if (p._errs.length) console.log("PAGE ERRORS:", p._errs);
  await browser.close();
}

async function worker(browser, f0, f1, fps, file) {
  const p = await page(browser);
  const ff = spawn("ffmpeg", ["-loglevel", "error", "-y", "-f", "image2pipe", "-framerate", String(fps), "-c:v", "mjpeg", "-i", "-",
    "-c:v", "libx264", "-preset", "slow", "-tune", "animation", "-crf", "27", "-pix_fmt", "yuv420p", "-r", String(fps), file], { stdio: ["pipe", "inherit", "inherit"] });
  const BATCH = 12;
  for (let f = f0; f < f1; f += BATCH) {
    const ts = []; for (let k = f; k < Math.min(f1, f + BATCH); k++) ts.push(k / fps);
    const urls = await p.evaluate(ts => window.shot(ts, 0.93), ts);
    for (const u of urls) { if (!ff.stdin.write(Buffer.from(u.split(",")[1], "base64"))) await new Promise(r => ff.stdin.once("drain", r)); }
    if (p._errs.length) throw new Error(p._errs.join("\n"));
  }
  ff.stdin.end();
  await new Promise(r => ff.on("close", r));
}

(async () => {
  if (process.argv[3] === "still") return stills(process.argv[4].split(",").map(Number));
  if (process.argv[3] === "check") { // draw every frame at 10 fps (no encoding) to catch errors fast
    const browser = await chromium.launch(), p = await page(browser);
    const n = await p.evaluate(total => { let k = 0; for (let t = 0; t < total; t += 0.1) { BSV.frame(ctx, t); k++; } return k; }, TL.total);
    console.log("checked", n, "frames, errors:", p._errs.length ? p._errs : "none"); await browser.close(); return;
  }
  const fps = +(process.argv[3] || 30), N = +(process.argv[4] || 4);
  const from = +(process.argv[5] || 0), to = +(process.argv[6] || TL.total);
  const F0 = Math.round(from * fps), F1 = Math.floor(to * fps);
  const browser = await chromium.launch();
  const per = Math.ceil((F1 - F0) / N), files = [];
  const t0 = Date.now();
  await Promise.all(Array.from({ length: N }, (_, i) => {
    const a = F0 + i * per, b = Math.min(F1, a + per), file = path.join(out, "seg" + i + ".mp4");
    files.push(file);
    return worker(browser, a, b, fps, file);
  }));
  await browser.close();
  fs.writeFileSync(path.join(out, "segs.txt"), files.map(f => "file '" + f + "'").join("\n"));
  await new Promise(r => spawn("ffmpeg", ["-loglevel", "error", "-y", "-f", "concat", "-safe", "0", "-i", path.join(out, "segs.txt"), "-c", "copy", path.join(out, "video.mp4")], { stdio: "inherit" }).on("close", r));
  console.log("rendered", F1 - F0, "frames in", ((Date.now() - t0) / 1000).toFixed(0), "s");
})();
