import json, os, shutil

ROOT = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.join(ROOT, "src")
OUT = os.path.dirname(ROOT) if os.path.basename(ROOT) == "app-source" else os.path.join(ROOT, "dist")
os.makedirs(OUT, exist_ok=True)

def rd(n):
    with open(os.path.join(SRC, n), encoding="utf-8") as f:
        return f.read()

html = rd("index.template.html")
html = html.replace("/*CSS*/", rd("style.css") + "\n" + rd(os.path.join("film2", "film2.css")))
html = html.replace("/*DATA*/", rd("data.js"))
# EQC research data (made by scripts/eqc/engine.js)
html = html.replace("/*LEARN*/", rd("learn.js") if os.path.exists(os.path.join(SRC, "learn.js")) else "")
# Data tab: card list + public lock info (made by scripts/data/mkdata.py). The data itself stays in locked files.
html = html.replace("/*DATASETS*/", rd("datasets.js") if os.path.exists(os.path.join(SRC, "datasets.js")) else "")
# Home data (sector history, prices, pulse) is made fresh on every build
import runpy; runpy.run_path(os.path.join(ROOT, "scripts", "home", "mkhome.py"), run_name="__main__")
html = html.replace("/*EQC*/", (rd("eqc.js") if os.path.exists(os.path.join(SRC, "eqc.js")) else "") + "\n" + rd("home.js"))
# extra chains live in src/chains/*.js (one file per chain)
CH = sorted(f for f in os.listdir(os.path.join(SRC, "chains")) if f.endswith(".js")) if os.path.isdir(os.path.join(SRC, "chains")) else []
READY = "(window.SC_CHAIN_LIST || []).forEach(function (c) { if (window.SC_CHAINS[c.id]) c.ready = true; });"
html = html.replace("/*GEO*/", rd("energy.js") + "\n" + "\n".join(rd(os.path.join("chains", f)) for f in CH) + "\n" + READY + "\n" + rd("world.js") + "\n" + rd("flows.js"))
SCRD = os.path.join(SRC, "screener")
html = html.replace("/*SCR*/", "\n".join(rd(os.path.join("screener", f)) for f in ["terms1.js", "terms2.js", "terms3.js", "data.js"]) + "\n" + rd(os.path.join("learnx", "content.js")) + "\n" + rd(os.path.join("learnx", "bsdata.js")) + "\n" + (rd(os.path.join("learnx", "bsvideo.js")) if os.path.exists(os.path.join(SRC, "learnx", "bsvideo.js")) else ""))
html = html.replace("/*APP*/", rd("app.js").replace("/*SCREENER_UI*/", rd(os.path.join("screener", "ui.js"))).replace("/*LEARNX_UI*/", rd(os.path.join("learnx", "ui.js"))).replace("/*BS_UI*/", rd(os.path.join("learnx", "bs.js"))).replace("/*COMPARISON_UI*/", rd("learnx/comparison.js")).replace("/*DATA_UI*/", rd(os.path.join("datatab", "ui.js")) + "\n" + rd(os.path.join("datatab", "alllisted.js")) + "\n" + rd(os.path.join("datatab", "companies.js")) + "\n" + rd(os.path.join("datatab", "reports.js")) + "\n" + rd(os.path.join("datatab", "top.js")) + "\n" + rd(os.path.join("datatab", "deep.js")) + "\n" + rd(os.path.join("datatab", "realq.js")) + "\n" + rd(os.path.join("learnx", "stories_data.js")) + "\n" + rd(os.path.join("learnx", "stories.js")) + "\n" + rd(os.path.join("datatab", "letters.js")) + "\n" + rd(os.path.join("datatab", "wizards.js")) + "\n" + rd(os.path.join("learnx", "terms_biz.js")) + "\n" + rd(os.path.join("learnx", "terms_mkt.js")) + "\n" + rd(os.path.join("learnx", "terms_more.js")) + "\n" + rd(os.path.join("learnx", "terms.js")) + "\n" + rd(os.path.join("books", "ii_levels.js")) + "\n" + rd(os.path.join("books", "books.js")) + "\n" + rd(os.path.join("datatab", "watchlist.js")) + "\n" + rd(os.path.join("tech", "tech.js")) + "\n" + rd(os.path.join("datatab", "news.js")) + "\n" + rd(os.path.join("hometab", "nifty.js")) + "\n" + rd(os.path.join("hometab", "tools.js")) + "\n" + rd(os.path.join("hometab", "home.js"))))
with open(os.path.join(OUT, "index.html"), "w", encoding="utf-8") as f:
    f.write(html)

manifest = {
    "name": "Research Platform", "short_name": "Research Platform", "start_url": "./index.html", "scope": "./",
    "display": "standalone", "orientation": "landscape", "background_color": "#0B1020", "theme_color": "#0B1020",
    "icons": [{"src": "icon-180.png", "sizes": "180x180", "type": "image/png"},
              {"src": "icon-512.png", "sizes": "512x512", "type": "image/png", "purpose": "any maskable"}]
}
with open(os.path.join(OUT, "manifest.json"), "w") as f:
    json.dump(manifest, f, indent=1)

# Locked Data cards -> data/<id>.bin (cached for offline use; big *-full.bin files are cached the first time they are opened)
DS = os.path.join(ROOT, "datasets")
BINS = sorted(f for f in os.listdir(DS) if f.endswith(".bin")) if os.path.isdir(DS) else []
os.makedirs(os.path.join(OUT, "data"), exist_ok=True)
for f in os.listdir(os.path.join(OUT, "data")):
    if f.endswith(".bin") and f not in BINS: os.remove(os.path.join(OUT, "data", f))
for f in BINS: shutil.copyfile(os.path.join(DS, f), os.path.join(OUT, "data", f))
sw = """const C='supply-chain-v100';
const FILES=['./','./index.html','./manifest.json','./icon-180.png','./icon-512.png','./chip3d.js','./oil3d.js','./power3d.js','./film2.js','./oswald-500.woff2','./oswald-600.woff2'""" + "".join(",'./data/" + f + "'" for f in BINS if not f.endswith("-full.bin")) + """];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)));self.skipWaiting();});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))));self.clients.claim();});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;if(e.request.headers.has('range')||/[.](mp4|m4a|mp3)$/i.test(new URL(e.request.url).pathname))return;const cached=()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('./index.html'));const net=fetch(e.request).then(r=>{if(r&&r.ok){const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp));}return r;});e.waitUntil(net.catch(()=>{}));e.respondWith(new Promise(res=>{let done=false;const t=setTimeout(()=>cached().then(r=>{if(r&&!done){done=true;res(r);}}),3000);net.then(r=>{if(!done){done=true;clearTimeout(t);res(r);}}).catch(()=>cached().then(r=>{if(!done){done=true;clearTimeout(t);res(r||Response.error());}}));}));});
"""
with open(os.path.join(OUT, "sw.js"), "w") as f:
    f.write(sw)

# 3D chip for the Chips scene of the Futuristic All chains film (loaded only when needed)
shutil.copyfile(os.path.join(SRC, "chip3d", "chip3d.min.js"), os.path.join(OUT, "chip3d.js"))
shutil.copyfile(os.path.join(SRC, "oil3d", "oil3d.min.js"), os.path.join(OUT, "oil3d.js"))
shutil.copyfile(os.path.join(SRC, "power3d", "power3d.min.js"), os.path.join(OUT, "power3d.js"))
# Futuristic 2 dot film for All chains (loaded only when that look opens) + its Oswald font (SIL Open Font License, assets/fonts/OFL-Oswald.txt)
shutil.copyfile(os.path.join(SRC, "film2", "film2.min.js"), os.path.join(OUT, "film2.js"))
for n in ("oswald-500.woff2", "oswald-600.woff2"):
    shutil.copyfile(os.path.join(ROOT, "assets", "fonts", n), os.path.join(OUT, n))

# App icons: made once by scripts/mkicon.py and kept in app-source/assets/
for n in ("icon-180.png", "icon-512.png"):
    shutil.copyfile(os.path.join(ROOT, "assets", n), os.path.join(OUT, n))
print("built", os.path.getsize(os.path.join(OUT, "index.html")), "bytes")
