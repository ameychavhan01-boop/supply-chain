// node shot.js <tag> <W> <H> <list>   list = "0,0.35,0.7,1" (flight s) or JSON free cams '[[[x,y,z],[x,y,z],fov],...]'
const { execSync } = require('child_process'); const fs = require('fs'); const path = require('path'); const { chromium } = require('playwright');
const tag = process.argv[2] || 't', W = +(process.argv[3] || 1376), H = +(process.argv[4] || 1032), list = process.argv[5] || '0,0.35,0.7,1';
const dir = __dirname; execSync('npx esbuild power3d.src.js --bundle --format=iife --outfile=out/power3d.js --log-level=warning', { cwd: dir, stdio: 'inherit' });
fs.writeFileSync(path.join(dir, 'out/test.html'), `<!doctype html><meta charset=utf-8><style>html,body{margin:0;background:#000;overflow:hidden}canvas{position:fixed;inset:0;width:100vw;height:100vh}</style><canvas id=c></canvas><script src="power3d.js"></script><script>
const c=document.getElementById('c'); const P=POWER3D.create(c); P.size(innerWidth,innerHeight,innerWidth>=760&&innerWidth>innerHeight*.9); window.__P=P; let s=0; window.__s=v=>{s=v;}; window.__free=f=>P.__free(f);
function f(n){ P.frame(s,n); requestAnimationFrame(f);} requestAnimationFrame(f); window.__ready=true;</script>`);
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] }); const errs = [];
  const p = await (await b.newContext({ viewport: { width: W, height: H } })).newPage();
  p.on('pageerror', e => errs.push(e.stack.split('\n').slice(0,4).join(' | '))); p.on('console', m => { if (m.type() === 'error' || (m.type() === 'warning' && !/GPU stall|GL Driver|ReadPixels/.test(m.text()))) errs.push(m.type() + ': ' + m.text()); });
  await p.goto('file://' + path.join(dir, 'out/test.html')); await p.waitForFunction(() => window.__ready, null, { timeout: 120000 });
  const items = JSON.parse('[' + list + ']');
  for (let i = 0; i < items.length; i++) { const it = items[i];
    if (typeof it === 'number') { await p.evaluate(v => { window.__free(null); window.__s(v); }, it); } else { await p.evaluate(f => { window.__free(f); }, it); }
    await p.waitForTimeout(3500); const nm = typeof it === 'number' ? String(it) : 'f' + i; const f = path.join(dir, 'out', `${tag}_${nm}.png`); await p.screenshot({ path: f });
    console.log(nm, JSON.stringify(await p.evaluate(() => window.__P.__info())), f); }
  console.log('errors', errs.length, errs.slice(0, 6)); await b.close();
})();
