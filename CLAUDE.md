# Research Platform (Supply Chain app) — notes for Claude Code

Owner: Amey (JSR Enterprises). He has no coding background. Explain things in very simple English, short answers, and use 12-hour AM/PM times.

## What this is
An offline iPad web app (PWA) that shows supply chains (who makes what, who depends on whom), a world map and "What if?" domino effects for stocks (India NSE + world).
Live at: https://ameychavhan01-boop.github.io/supply-chain/
Deep links: `#chain=chips`, `#chain=oil`, `#chain=power`, `#chain=wires`, and `&node=<id>`.
Home-screen name: "Research Platform". Icon: round black "EQ" badge, white letters, gold ring (was "JSR" until 2 Dec 2026; Amey asked for EQ everywhere in the app) (made by `scripts/mkicon.py`, stored in `app-source/assets/`).

## Screen layout (keep it clean)
- Top row: Liquid Glass search bar in the middle; round globe "Clean view" button + round "EQ" logo in the top-right corner (always visible).
- Everything else sits in corners with 16px gaps. Clean view (`body.clean`) hides all overlays (Did you know, legend, tools, bottom menu, search, chain bar, mini map, zoom buttons) on the World map and in chains.
- World map cannot zoom out past the whole world or be dragged off the map grid (`clampV` in app.js). Chains cannot zoom out past the whole chain or be dragged off the boxes (`clampT`).
- Chains use only the Top-down view (Spider web was removed). Tapping empty space closes a What-if result.
- Clean-up rules (Amey, 2 Dec 2026): NO filler/description text on cards or screens (Learn and Data cards show icon + title only; no subtitles like "Your Screener downloads…"). Bottom menu = EQC · World map · All chains · Learn · Data · Watchlist · Settings (Saved lives at the top of Settings; `#saved` opens Settings).
- World map starts clean: the World trade legend and the map buttons (Layers, Top 10 powers, Full world) appear only after tapping the round globe button (`body.wshow`). No +/− buttons, no "Mark risk spot", no "Did you know" on the map. In chains the globe still does Clean view (`body.clean`).
- **Watchlist** (bottom menu, between Data and Settings; `src/datatab/watchlist.js`, module `WL`, saved in `ST.watch`): long-press (or right-click) ANY company name → "Add to Watchlist". Every company name in the app carries `data-wl="name|nse|isin|bse"` via `wlA()` in app.js (chain boxes, search results, EQC lists, Learn company tables, Data tables, Companies lists/peers/search, Reports rows). Company pages (Data, Companies, Reports) also have a ☆ Watchlist button (`WL.btn`). Watchlist rows show Mcap/P/E/ROCE (from the Companies card) and "Report" / "No report yet". Tap → the company's Reports page (back returns to Watchlist) or a "No report yet" page. When adding a new company name anywhere, give it `wlA(...)`.
- Themes (Settings › Colour theme): Midnight Gold, Ocean, Sunrise, Forest, Royal, Custom + two WHOLE-LOOK themes (3 Dec 2026, from Amey's reference images): **Noir Gold** (`skin-noir`: black + warm amber glow, serif headings, gold hairlines, warm glass bar; always dark) and **Swiss Editorial** (`skin-swiss`: cream paper, black rules, square corners, red #E8432E accent, serif headlines with red underline, uppercase labels; always light). THEMES entries with `skin` + `fixed`; CSS under `html.skin-noir` / `html.skin-swiss` at the end of style.css. System serif fonts only (offline).
- Learn > **Real company practice** (`src/datatab/realq.js`, module `RQ`; replaced the old "Case quizzes" card on Learn home; deep link `#learn=realq`): 5 topics (price = EPS × P/E, valuation, quality & safety, cash vs profit, growth & margins). Each = short lesson (with a live example) + 5 questions = 25. Questions are GENERATED from the real numbers of the 50 biggest companies in the locked Nifty 500 card (Amey: top 50 = Nifty 50), so they refresh every quarter; no numbers are typed by hand. Needs the password (data is locked). Scores in `ST.learn.rq`.
- Learn > **Shareholder letters** (`src/datatab/letters.js`, module `LT`; deep link `#learn=letters`): library with 5 author cards (Jeff Bezos, Warren Buffett, Charlie Munger, Howard Marks, Mark Leonard) → elegant serif reader (year rail, A−/A+, progress bar, drop cap, next-letter card, "Continue reading"; position in `ST.learn.lt`). Letters are LOCKED files (kind "letters") made by `scripts/data/mkletters.py <pdf> --author bezos|buffett --id letters-<author>` (splits on "YYYY. Title" headings; text unchanged). Bezos: 24 letters 1997–2020 from Amey's PDF. Others show "coming soon" until Amey sends their PDFs (mkletters --author buffett|munger|marks|leonard; their PDF layouts may need the heading rule adjusted).
- Sector pages (Learn › Sectors): index only — NO auto "read" circles, progress bars or "% read" (Amey, 3 Dec 2026).
- Learn > "Did you know?" card: 25 of the checked SC_FACTS (list `DYK` in app.js LN) + fact of the day. Deep link `#learn=dyk`.

## Folder layout
- Repo root: the published files — `index.html`, `manifest.json`, `sw.js`, `icon-180.png`, `icon-512.png`. **Never edit `index.html` by hand.** It is generated.
- `app-source/` — the real source:
  - `src/data.js` — chips chain, top-10 country info, place notes, sea chokepoints (SC_SPOTS), trade routes, the top-100 GDP list (IMF), "Did you know" facts, chain list (SC_CHAIN_LIST with `ready` flags), data version (SC_DATA_VERSION).
  - `src/energy.js` — Oil & Gas, Power, Wires & Cables chains.
  - `src/chains/*.js` — the other 19 chains (all 23 are ready; all 500 Nifty 500 companies are in the app). These files are GENERATED: edit the matching `scripts/chaingen/<id>.py`, then run `python3 app-source/scripts/chaingen/<id>.py app-source/src/chains/<id>.js` (it checks ids/needs/alt). `common.py` holds `N()/SH()/SR()` and reads the Nifty 500 list (size bands) from `nifty500_25nov2026.json`.
  - `src/flows.js` — GENERATED world trade flow map (ship lanes, ports, flights, airports, pipelines, rail, cables, India factories/plants and India pipelines/freight). Edit the data in `scripts/flowgen/` (`sea.py` ship routes & ports, `land.py` flights/pipelines/rail/cables, `india.py` India sites & internal flows, `src.py` sources, `geo.py` sea-lane network), then run `python3 app-source/scripts/flowgen/mkflows.py`. Ship routes follow a hand-made sea-lane network (`geo.py`) so they never cross land; check new nodes visually. Map layers are toggled in the app's "Layers" panel (saved in `ST.layers`). Every number needs a source key from `src.py`.
  - `src/world.js` — generated world map shapes (Natural Earth, India's official borders). Do not edit by hand; rebuild with `scripts/mkmap.py` only if the map itself must change (needs the Natural Earth repo cloned).
  - `src/app.js` — all app logic (EQC dashboard `EQ`, world map module `W`, chain view `CV`, what-if, saved, settings).
  - `src/eqc.js` — GENERATED EQC data. Made by `node app-source/scripts/eqc/engine.js` from `app-source/research/` (daily news + chain impacts, TradingView prices, Amey's Drive files). Never edit by hand.
  - `research/README.md` — the daily EQC playbook (rules, file formats, steps). Read it before any EQC work.
  - `learn/<id>.js` — Learn > Sectors pages (one file per sector: sources, sections, blocks). `node app-source/scripts/learn/mklearn.js` checks them (every number needs a `{source}`; tickers must be in the Nifty 500) and writes the GENERATED `src/learn.js`. The 22-sector list lives in `mklearn.js`.
  - `src/style.css`, `src/index.template.html`.
  - `build.py` — joins everything into the root `index.html` (+ manifest, service worker) and copies the icons from `assets/`.
  - `assets/` — app icons. `scripts/mkicon.py` remakes them (needs Pillow) only if the icon design changes.

## How to make any update
1. Edit files in `app-source/src/`.
2. Run `python3 app-source/build.py` (needs Python only). It writes the files to the repo root.
3. If anything cached changes, bump the cache name in `build.py` (`supply-chain-vN`) so iPads get the new version.
4. Update `SC_DATA_VERSION` in `data.js` to today's date.
5. Commit and push to `main`. GitHub Pages updates in about 1 minute.

## Data rules (very important — Amey said "do not add anything wrong")
- Research before adding facts. Every number (market share, % stock move, output) needs a real source: use `SH(value, text, SR(sourceName, url, date), approx)` for shares and `moves` + `src`/`url` in history events.
- If a number is not exact or not certain, mark it approx (`ap: true` / 4th argument `true`).
- Never invent companies, links, numbers or events. If unsure, leave it out.
- Links between companies (`needs`) mean typical supply relationships, not confirmed contracts.

## Chain format (see energy.js for full examples)
Chain: `id, name, short, summary, linkNote, roles {key:{name,color}}, hub, weak [ids], levels [{id,name,icon}], nodes [...], history [...], keyPoints [...]`.
Node: `id, lv (level id), n (name), c (2-letter country code), l (listed true/false), x (exchange: ticker), nse (NSE ticker), r (role key), d (what it does), w (why it gets affected), s (market share via SH), mc (size band: Mega/Large/Mid/Small), cu (customers), su (suppliers), needs [ids it depends on, same chain], alt [ids that gain if it fails]`.
- Node ids must be unique inside a chain; the same company can appear in several chains with the same id.
- Every id in `needs`, `alt`, `weak`, `hub` must exist in that chain.
- To add a new chain: add it to `window.SC_CHAINS` (new file or energy.js), make sure its id is in `SC_CHAIN_LIST` in data.js, and it becomes ready automatically. Add the new file to `build.py` if you create one.
- Icons available: globe link star gear search back tree spider bolt clock list share compare plus minus x copy fit chip drop cable factory gem pill car battery leaf cart thread cube flask rock box phone pin folder trash down up sound routes note check info warn.

## Before pushing — check
- Run a quick Node check that all `needs`/`alt`/`weak` ids exist.
- Open the built `index.html` in a browser (Playwright if available) at 1376×1032 and confirm no console errors.
- Tell Amey in simple words what changed, then give him "Key points" to copy into Apple Notes.

## EQC (Equity Capital) — research dashboard (first tab in the bottom menu)
- Clean dashboard: left top "Likely helped", left bottom "Likely hurt" (Indian NSE stocks only, top 5 + More), right "Today's news" (4–5 points, short term 1–4 weeks, long term 3–6 months, sources). Tap a name = why (domino path + sources + Screener link). Tap the EQ badge = animated EQ Score breakdown (formerly "JSR Score").
- Amey said: NOT stock tips — never "buy/sell/recommend". Facts with sources; effects are "may" possibilities with confidence.
- Updated automatically every day at 8:01 PM India time by a scheduled task that follows `app-source/research/README.md` and pushes to `main`.
- Amey adds FII/DII, bulk/block deals and Screener exports to Google Drive folder "EQC Daily Data" (id 1uAQJmfH63LaT3W7GlNispZjfG35zcjqx). Keep it manual — he does not want extra websites allowed in the environment.
- TradingView connector: daily call limit is small; EQC uses 2 calls, the 9:20 AM market task uses up to 3.

## Learn (bottom menu) — self-education
- Learn > Sectors: all 22 investor sectors are built. Each page has 15 parts: big picture, types of business, who is involved, money flow, numbers that matter (incl. "usual rule vs this sector"), how to value it, what moves it (+ timeline), rules & regulators, real case studies (with lessons), red/green flags, pro checklist, real Nifty 500 companies (Screener export + TradingView 6-month), where to track it, words, quiz. Progress and quiz scores are saved in `ST.learn`.
- Block types: p, note, list, kpis, players, flow, rules, metrics, timeline, flags, checklist, cases, track, terms, companies, quiz. mklearn.js fails the build if a number in text has no `{source}`.
- Amey wants "top 0.1%" depth and 100% correct facts: research before adding; leave out anything unconfirmed.
- Deep link: `#learn=<id>`.
- Learn > Screener: a practice company page laid out like Screener.in (Company box, chart, pros/cons, peers with sector Key Insights, quarters, P&L, balance sheet, cash flow, ratios, insights, shareholding, documents). 7 types: auto (normal), bank, nbfc, insurance, cement, it, cong (conglomerate) — each with Screener's own row/column differences. Every word and number is tappable (`data-t` = term key) and opens a slide-in panel: simple meaning, how it works + live formula with the page's numbers, how to read it, sector differences, pro tips, red flags, related terms. Files: `src/screener/terms1-3.js` (explanations), `data.js` (made-up but internally consistent numbers), `ui.js` (injected into app.js at `/*SCREENER_UI*/` by build.py). All numbers are PRACTICE DATA (clearly labelled); no Screener logo. Deep link `#learn=screener&type=bank`.

- Learn extras (cards on Learn home): Economy dashboard, Annual report reader, Concall reader, Valuation lab (DCF, P/E, P/B for banks, Reverse DCF), Fraud & red-flag school, Case quizzes, My research checklist. Deep links `#learn=economy|annual|concall|valuation|cases|checklist`, `#learn=fraud`.
  - Code: `src/learnx/ui.js` (module `LX`, injected into app.js at `/*LEARNX_UI*/` by build.py) and `src/learnx/content.js` (window.SC_LX + SC_LX_T term explanations; text markup `[[key|words|g/t/r/j]]`, `{{num}}` filled from SC_SCR_DATA so practice docs match the Screener practice page). Tap-to-learn reuses the Screener side panel (`SCR.term`).
  - Economy values live in `research/macro.json` (every value needs src + https url + asOf; `ap` if approx). `engine.js` checks it and writes `window.SC_MACRO` into `src/eqc.js`. The 8:01 PM task updates it (README step 2b). DII comes from Amey's FII/DII Drive file.
  - Fraud school is a normal Learn page `learn/fraud.js` (listed in TOPICS in mklearn.js, not a sector). Real cases only, with sources; allegations called allegations.
  - Checklist is saved in `ST.rc`; case-quiz answers in `ST.learn.cq`.
- Learn > Balance sheet school (`#learn=balancesheet`): 14 lessons, real balance-sheet explorer (values / % of total / change, calculated ratios), unlimited drills (calculate, year-to-year events, compare, which company type, spot the year, concepts). Code `src/learnx/bs.js` (module `BSS`, injected at `/*BS_UI*/`). Data `src/learnx/bsdata.js` = REAL Screener.in numbers for HDFC Bank, Bajaj Finance, SBI Life, Maruti, TCS, UltraTech, Reliance (from Amey's screenshots, 1 Dec 2026; every column checked to add up). All lesson/drill numbers are calculated from that data — never type numbers by hand. Year-to-year events each have a source. Progress in `ST.learn.bs`.
  - Video course (first tab, "▶ Video course"): a 37-min fully animated MP4 with 8 chapters, recaps and quizzes, made by `videos/bs1/` (see its README). Voice Kokoro am_michael 0.97; original lo-fi music; −15 LUFS. Files in `video/` (MP4 must stay under 100 MB). Chapter times in GENERATED `src/learnx/bsvideo.js` (by `videos/bs1/publish.py`). The service worker does not cache .mp4/.m4a (too big; needs internet). Resume point saved in `ST.learn.bs.vt`.

## Data tab (bottom menu) + app lock
- Data = Amey's Screener.in exports (all columns, downloaded in parts) joined into one table per card, full table with Screener's tabs (Most Used, Annual P&L, Quarter P&L, Balance Sheet, Cash Flow, Ratios, Price, User Ratios + "My columns"), search, sector, filters, sort, company page. Code `src/datatab/ui.js` (modules `LOCK`, `DT`, injected at `/*DATA_UI*/`). Deep link `#data=<id>`.
- The data is LOCKED with Amey's password (repo is public). Make cards with `scripts/data/mkdata.py` — read `scripts/data/README.md`. NEVER commit CSVs; never write the password into any file.
- Whole app has a lock screen on the real website; local test copies (file://, localhost) skip it, so Playwright checks still work.
- Cards (Data home, in this order): **Companies** (`companies-2026-09`, kind "companies"), **Nifty 500** (`2026-09`), **Market cap ₹1,000–5,000 Cr** (`mc1000-5000-2026-09`, 772 companies, 295 columns, downloaded 2 Dec 2026; 90 Screener columns still to add — parts 3 and 6 of the export).
- Companies card = `src/datatab/companies.js` (module `CO`): 16 major sectors (`scripts/data/sectors.py` maps Screener Industry Group → sector) → sector list (KPIs, sub-industry chips, sortable, 10-yr sales sparkline) → company page (snapshot, quick checks with written rules of thumb, 6 charts, quarters, P&L, balance sheet, cash flow, calculated ratios with formulas, growth CAGR, peers, prev/next). Made by `scripts/data/mkcompanies.py --csv <table CSVs> --xlsx <zip or folder of Screener "Export to Excel" files>` (reads the "Data Sheet" tab via `xlsread.py`; handles cut-off zips and iPad " 2" file names; stops if a company has no Excel or a balance sheet does not balance). Calculated ROCE/ROE/debtor days/inventory turnover match Screener's own sheet. Deep link `#data=<id>&co=<ISIN>`.
- **Reports** card (kind "report", shown first as one "Reports" card → list of rounded report boxes → report → company summary): `src/datatab/reports.js` (module `RP`), made by `scripts/data/mkreport.py` (same `--csv/--xlsx` inputs + `--companies <id> --date`). Report 1 = "Multibagger Hunt" (`report-mbh-2026-12`, 2 Dec 2026): 772 screened → 369 removed by hard safety rules → 16 too new → 387 clean → 52 picked (score ≥ 64 = natural cut giving ≥ 50, Growth & Quality pillars ≥ 50; NO cap on count or per sector — Amey's choice). Score = weighted percentile ranks on 5 pillars (Growth 35, Quality 25, Cash & safety 15, Value 15, Ownership & price 10; finance companies have their own 4 pillars). Every sentence is generated from numbers. Next step (Amey): annual reports + last 4 concall transcripts of the picks → deeper Top 10–25 report.
- **Deep reports** (kind "deep", not shown as a card): `src/datatab/deep.js` (module `DP`) adds an "Annual report & concall analysis" section at the bottom of the Companies page and the Reports page of a company (+ "Deep report" chip in the page nav; Watchlist tag "Deep report"). Made by `scripts/data/mkdeep.py <folder of <ISIN>.json> --id deep-2026-12 --date`. Schema/brief for analysts: verdict Strong/Good/Mixed/Weak, conviction 1–5, summary, business, drivers, guidance[{what,src}], capacity, orders, promises[{promise,made,result Delivered/Partly/Missed/Pending,evidence}], management, risks, redflags[{check,result,ok true/false/null=not checked}], watch, docs, missing. Every claim cites its document. Round 1 (3 Dec 2026): the 14 High-confidence Multibagger Hunt companies, from Amey's Drive folder "High confidence company section" (id 1SQkjGGhaTLWt3_dC4FjXN4MTGpWbg_Fw; ~298 PDFs, random names, one flat folder). Verdicts: Good ×11, Mixed ×3 (Canara Robeco, Bharat Seats, Anand Rathi Share). Krishna Defence FY26 profit: AR says ₹41.3 Cr vs Screener ₹38.1 Cr (both shown).
- Companies are keyed by ISIN everywhere (49 small companies have no NSE code).
- Card 2026-09: Sep 2026 quarter, downloaded 1 Dec 2026, 501 companies, 322 columns; 63 Screener columns still to add (mostly Balance Sheet "Recent", Quarter P&L "Historical", Annual P&L growth history).
- (DONE as Reports › Multibagger Hunt for the ₹1,000–5,000 Cr list; the plan below still applies to other lists) "find good companies" = a scorecard in the Data tab. Amey's goal: long-term quality + growth, all sizes, 5+ years, and early multibaggers (₹500–10,000 Cr, numbers just turning good). Plan: score every company (quality/ROCE trend, sales acceleration, operating leverage, cash vs profit, debt, promoter holding/pledge, FII/DII low, capex, sector tailwind, PEG) within its sector + red flags -> shortlist 20–30 -> read annual reports + 4–8 concalls of the shortlist from Drive (`EQC Daily Data/Research/<NSE>/`). Not tips: "companies worth studying", facts with numbers. Amey will send: Screener per-company Excel exports (Data Sheet has 10 yrs P&L/BS/CF + 10 quarters; fills most of the 63 missing columns) for all 501, plus a new small/mid-cap screen export (query given in chat: Mcap 500–10000, YOY qtr sales growth > 20, sales growth 3Y > 15, ROCE > 15, D/E < 0.7, pledge < 5).

## Linked things
- Notion database "🌐 Supply Chain Daily News" (Amey OS) — its 6:36 AM scheduled task was turned OFF on 30 Nov 2026 (Amey's choice; EQC replaces it).
