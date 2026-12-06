const { execSync } = require('child_process'); const path = require('path'); const fs = require('fs'); const { chromium } = require('playwright');
const dir = __dirname; const mode = process.argv[2] || 'parts', which = +(process.argv[3] || 0);
(async () => { const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  const p = await (await b.newContext({ viewport: { width: 1376, height: 1032 } })).newPage();
  await p.goto('file://' + path.join(dir, 'out/test.html')); await p.waitForFunction(() => window.__ready);
  await p.evaluate(() => window.__free([[-4,3,14],[8,3,-2],40]));
  const n = await p.evaluate(([mode, which]) => { window.__K = []; if (mode === 'parts') window.__K = window.__P.__parts.map(x => x.group); else window.__P.__parts[which].group.traverse(o => { if (o.isMesh) window.__K.push(o); }); return window.__K.length; }, [mode, which]);
  fs.mkdirSync(path.join(dir, 'out/dbg'), { recursive: true });
  await p.waitForTimeout(1500); await p.screenshot({ path: path.join(dir, 'out/dbg/all.png'), clip: { x: 1080, y: 690, width: 40, height: 40 } });
  for (let i = 0; i < n; i++) { await p.evaluate(i => { window.__K[i].visible = false; }, i); await p.waitForTimeout(900);
    await p.screenshot({ path: path.join(dir, 'out/dbg/' + i + '.png'), clip: { x: 1080, y: 690, width: 40, height: 40 } }); await p.evaluate(i => { window.__K[i].visible = true; }, i); }
  const info = await p.evaluate(() => window.__K.map((k, i) => i + ':' + k.type + ':' + (k.material ? k.material.type : '') + ':' + (k.geometry ? k.geometry.type : '') + ':' + k.position.toArray().map(v => v.toFixed(1))));
  console.log(info.join('\n')); await b.close(); })();
