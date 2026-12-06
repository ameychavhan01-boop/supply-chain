// Usage (from the c3 folder):  node parts/shot.js <name>   e.g.  node parts/shot.js rig
// 1) bundles parts/test_<name>.js  2) opens it in Chromium (software WebGL)  3) saves parts/out/<name>_<view>.png for every view
//    and prints draw calls / triangles per view + any console errors.  Optional: node parts/shot.js rig 1376 1032
const { execSync } = require('child_process'); const fs = require('fs'); const path = require('path');
const { chromium } = require('playwright');
const name = process.argv[2], W = +(process.argv[3] || 1376), H = +(process.argv[4] || 1032), only = process.argv[5];
const dir = __dirname, c3 = path.join(dir, '..');
execSync(`npx esbuild parts/test_${name}.js --bundle --format=iife --outfile=parts/out/test_${name}.bundle.js --log-level=warning`, { cwd: c3, stdio: 'inherit' });
fs.mkdirSync(path.join(dir, 'out'), { recursive: true });
fs.writeFileSync(path.join(dir, 'out', `test_${name}.html`), `<!doctype html><meta charset=utf-8><title>${name}</title><body><script src="test_${name}.bundle.js"></script></body>`);
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] }); const errs = [];
  const p = await (await b.newContext({ viewport: { width: W, height: H } })).newPage();
  p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error' || (m.type() === 'warning' && !/GPU stall|GL Driver/.test(m.text()))) errs.push(m.type() + ': ' + m.text()); });
  await p.goto('file://' + path.join(dir, 'out', `test_${name}.html`)); await p.waitForFunction(() => window.__ready, null, { timeout: 60000 });
  const n = await p.evaluate(() => window.__info().views);
  for (let i = 0; i < n; i++) {
    if (only !== undefined && String(i) !== only) continue;
    await p.evaluate(i => window.__view(i), i); await p.waitForTimeout(2500);
    const f = path.join(dir, 'out', `${name}_${i}.png`); await p.screenshot({ path: f });
    console.log('view', i, JSON.stringify(await p.evaluate(() => window.__info())), '->', f);
  }
  console.log('errors', errs.length, errs.slice(0, 8)); await b.close();
})();
