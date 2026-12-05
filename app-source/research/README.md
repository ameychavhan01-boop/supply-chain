# EQC research — daily playbook (8:01 PM India time)

EQC = Equity Capital. It links real events to the app's 23 chains and shows which **Indian (NSE) companies may be helped or hurt**, why (domino path), how sure we are, and an **EQ Score** (formerly "JSR Score").
It is an intelligence tool, **not stock tips**. Never write "buy", "sell", "target" or "recommend".

## Golden rules (Amey: "do not add anything wrong")
1. **Facts need sources.** Every news point needs ≥1 source with name, https URL and date. Prefer official sources (PIB, RBI, NSE/BSE filings, ministries), then Reuters, Business Standard, Economic Times, Mint, Bloomberg.
2. **Numbers must be confirmed.** Use a number only if two independent sources agree, or it comes from an official source (NSE data counts), TradingView data, or Amey's Drive files. If sources disagree, write the fact without the number (and say they differ). If you cannot confirm a story at all, **leave it out.** (Example 29 Nov 2026: a "₹54,000 cr urea projects" story appeared in one search only → left out.)
3. **Facts vs possibilities.** `fact` = only what happened. `short`/`long` = possibilities, always with "may". Short term = 1–4 weeks, long term = 3–6 months.
4. **Confidence:** `high` = official + clear, direct effect; `medium` = solid reporting, well-known effect; `low` = early/unsigned/unclear. The engine lowers confidence one step for each domino hop.
5. **Dates matter.** Search results mix years. Check every source is from the right date (current year!).
6. Simple English, short sentences. Times in 12-hour AM/PM.
7. Companies outside the Nifty 500 do not appear in the lists. If one matters a lot, note it for Amey in the final message and ask him for its data.

## Steps
1. **Drive files** (folder "EQC Daily Data", id `1uAQJmfH63LaT3W7GlNispZjfG35zcjqx`). List files changed in the last 3 days. Read them and save as JSON in `app-source/research/drive/`:
   - FII/DII → `<date>-fii-dii.json` `{ "date":"YYYY-MM-DD", "fii": <net ₹ cr, + buy / − sell>, "dii": <net ₹ cr>, "source":"NSE provisional (Amey's Drive)", "url":"<Drive file link>" }`
   - Bulk/block deals → `<date>-deals.json` `{ "date":..., "rows":[{"nse":"TICKER","side":"BUY|SELL","value_cr":12.3,"client":"..."}] }` (value_cr = qty × price / 1e7)
   - Screener export → `<date>-screener.json` `{ "date":..., "rows":[{ "NSE Code":..., "YOY Quarterly profit growth":..., "YOY Quarterly sales growth":..., "Return on capital employed":..., "Change in FII holding":..., "Change in DII holding":... }] }`
   Only copy numbers exactly as in the file. If no new file, skip (the app shows "data file missing").
2. **Prices — NSE tool FIRST (Amey, 5 Dec 2026: TradingView keeps asking to upgrade; NSE = official exchange data).**
   - **2-NSE.** Connector "NSE" (tools `mcp__NSE__*`, official NSE bhavcopy + index files):
     a. `python3 app-source/scripts/eqc/nseprices.py --batches` → 10 lines, each a list of 50 Nifty 500 symbols (exact NSE codes, `M&M`, `BAJAJ-AUTO` etc. as they are).
     b. `get_index_snapshot` (date `"today"`, filter `""`) → save the reply (the JSON exactly as returned) to `<scratchpad>/snap.json`.
     c. `get_bulk_quote` for each of the 10 lists → save each reply exactly to `<scratchpad>/q1.json` … `q10.json`.
     d. `python3 app-source/scripts/eqc/nseprices.py --date <today> --snapshot <scratchpad>/snap.json --quotes <scratchpad>/q*.json [--tv <scratchpad>/tv.json]`
        It writes the pulse file (step 2c), the Nifty row (2d), our NSE close store `research/prices/nse/<date>.json` and `research/prices/<date>.json`.
        If NSE's data is not for today (holiday, weekend, or not published yet) it writes nothing for that part — never fill in.
     e. Every line `CHECK (moved >20%…)` = maybe a split/bonus: call `get_corporate_actions(SYMBOL, <30 days ago>, <today>)`. If a SPLIT/BONUS ex-date is there, run `nseprices.py --adjust SYMBOL:<adjustmentFactor>:<exDate>` and then step d again. If not, it was a real move — leave it.
     f. Price trend (1/3/6-month change, 200-day average) comes from our NSE store once it has enough days (1 month ≈ Jan 2027, 6 months ≈ Jun 2027, 200 days ≈ Sep 2027). Until then, if TradingView still works, ONE `mcp-tv-run-screener` call (market `india`, filters `{"exchange":"NSE","name":{"in":[Nifty 500 tickers with & and - replaced by _]}}`, symbol_types `["stock"]`, columns `["name","close","change","Perf.1M","Perf.3M","Perf.6M","SMA200"]`, limit 600) saved to `<scratchpad>/tv.json` and passed as `--tv` fills ONLY the trend fields. If TradingView refuses, skip it — the trend part is just left empty.
   - **2-TV (world prices NSE does not have).** ONE `mcp-tv-get-symbol-data-batch` for `BSE:SENSEX, NASDAQ:IXIC, SP:SPX, TVC:GOLD, FX_IDC:USDINR, ICEEUR:BRN1!, TVC:IN10Y` (+ any commodity in today's news), columns `name, close, change, Perf.1M`. Add `sensex`, `nasdaq`, `spx`, `gold` `{close, chg}` into today's pulse file and set `"by": {...,"sensex":"TradingView",...}` for each. If TradingView refuses or a symbol is missing, leave that key out (Home then hides the tile — never "not available").
   - **Backup:** if the NSE connector is not in this session, do the old TradingView way: screener call above (→ `python3 app-source/scripts/eqc/tvprices.py <file> <date> <nifty_close>`) + batch call with `NSE:NIFTY, NSE:INDIAVIX` and the sector syms in `research/home/sectors.json`, written by hand as in 2c/2d. Say "NSE connector missing" in the summary.
   - NSE missed the Diwali Muhurat session (8 Nov 2026). On a Muhurat day, add that Nifty row from TradingView `mcp-tv-get-ohlcv NSE:NIFTY 1D` if it works; otherwise leave the day out.
2c. **Home screen pulse** — `app-source/research/home/pulse/<date>.json` is written by `nseprices.py` (Nifty, India VIX, sector indices, Nifty P/E-P/B-yield, from NSE) + the 2-TV keys (copy numbers exactly; leave a key out if not returned). Shape:
   `{ "date":"YYYY-MM-DD", "time":"8:05 PM IST", "source":"NSE + TradingView", "by":{"nifty":"NSE","vix":"NSE","idx":"NSE","gold":"TradingView",...}, "niftyVal":{"pe","pb","divYield"}, "nifty":{"close":Nifty 50 close,"chg":its change %}, "sensex":{...BSE:SENSEX}, "nasdaq":{...NASDAQ:IXIC}, "spx":{...SP:SPX}, "gold":{"close":TVC:GOLD close,"chg":%}, "vix":{"close":NSE:INDIAVIX close,"chg":%}, "idx":{"NSE:NIFTY":close, "NSE:BANKNIFTY":close, "NSE:CNXIT":close, ...every sector sym in sectors.json} }`
   `build.py` turns it into Home's data (`scripts/home/mkhome.py`): Nifty 50 + change, Gold, India VIX tiles, and it keeps the last month of the sector chart fresh.
2d. **Nifty Intelligence (Home, big Nifty 50 chart + 14 studies)** — `nseprices.py` appends ONE line (from NSE's Nifty 50 open/high/low/close) to `app-source/research/home/nifty/daily.txt`: `YYYY-MM-DD,open,high,low,close` (numbers exactly as NSE gives them; the date = today's trading day in India). Only on a trading day, never twice for the same date (dates must keep increasing — `mkhome.py` stops the build otherwise). If open/high/low/close is missing, do NOT add the line (never fill with guesses); write "nifty row missing" in the summary. If the file's last date is more than one trading day old, fill the gap from NSE `get_index_history` (`Nifty 50`, months 1) — copy each missing day's open/high/low/close exactly, in date order. The file started from TradingView `NSE:NIFTY` 1D from 1 Jan 2015 (later Amey wants it back to 1980).
   - **Big-day labels** (`app-source/research/home/causes.json`, `{ "items":[{"d":"YYYY-MM-DD","s":"2–3 word chart label","n":"short cause in our own words","src":"...","url":"https://..."}] }`; already has every ±3% day from 2015 to 8 Apr 2026): when today's Nifty move is 3% or more (up or down), add one item with the main reason from a reliable news source. Leave it out if the reason is not clear.
2e. **Coming events (Home, "Coming up" button beside the FII charts)** — `app-source/research/home/events.json`. Once a week (Mondays) check the next 3 weeks: RBI policy, US Fed, US jobs + CPI, India CPI, ECB, NSE holidays, Nifty monthly expiry (+ Budget only after the government announces the date). ONLY official dates (RBI/Fed/BLS/MoSPI/ECB/NSE pages, or a major newspaper quoting them); every item needs `src` + https `url`. If sources disagree, leave it out. Remove nothing — past items are just not shown. Update `"checked"`. After an RBI policy, Fed decision, Budget or election result day has happened, also add it to `research/home/eventdays.json` (the "Event days" study) with its official source.
2f. **FII vs DII monthly chart (Home, left of the daily chart)** — `app-source/research/home/fiidii.json`. In the first run of each month add last month's totals `{ "m":"YYYY-MM", "fii": <net ₹ cr cash market>, "dii": <net ₹ cr>, "src":"...", "url":"https://..." }` from NSE/NSDL or a site that copies NSE's monthly total (Moneycontrol, Tapetide, NiftyTrader). If the total is added from daily numbers or rounded, set `"ap": true`. When an exact total appears later, replace the approx one and remove `ap`.
2g. **FII vs DII every day (Home, long chart in the middle of the FII row)** — `app-source/research/home/fiidii_daily.json`. Every run on a trading day, add ONE row for today: `{ "d":"YYYY-MM-DD", "fii": <FII/FPI net ₹ cr>, "dii": <DII net ₹ cr> }` = NSE provisional cash-market NET VALUE for **NSE, BSE and MSEI combined** (the SECOND table on NSE's "FII/FPI & DII trading activity" page — the same "FII CM*" / "DII CM*" numbers Moneycontrol shows). Find them with WebSearch (NSE, Moneycontrol, Business Standard, Economic Times, Ventura…); put the page you used in the row's own `"src"` + `"url"` (https). Two decimals, exactly as published; dates must stay in order; skip holidays. If two sources disagree or nothing is published yet, leave today out (the next run adds it) — never guess. Amey's FII/DII Drive file, when present, is the first choice.
2b. **Economy (Learn > Economy dashboard)** — update `app-source/research/macro.json`:
   - Every day from the 2-TV call: `inr` (USDINR close), `brent` (BRN1! close), `g10` (IN10Y close) — set `v`, `num`, `prev` (1-month change), `dir` (up/down), `asOf` "TradingView, <d Mon YYYY>".
   - Only when a new official number is out (check with WebSearch): `gdp` (MoSPI, quarterly, end of Feb/May/Aug/Nov), `cpi` (MoSPI, ~12th of each month), `repo` (RBI policy days), `fpi` (NSDL; month total at month end), `pmi` (S&P Global/HSBC, 1st working day). Use the official release or a major newspaper quoting it; put its link in `url`. If sources differ or the number is month-to-date, set `"ap": true`.
   - DII comes automatically from Amey's FII/DII Drive file. Never guess a number — leave the old value with its old date if nothing new is confirmed.
3a. **Amey's emails (Gmail connector; Amey said yes, 3 Dec 2026).** Read them BEFORE the web search — they are leads:
   - Bloomberg: `search_threads` `from:noreply@news.bloomberg.com newer_than:1d` (`THREAD_VIEW_METADATA_ONLY`), then `get_thread`
     (`PLAIN_TEXT`) for up to 4 of the most useful (Markets Daily India, India Edition, Markets Daily, Supply Lines, Economics Daily, Energy Daily).
   - Screener: `search_threads` `from:no-reply@screener.in newer_than:1d`, `get_thread` (`PLAIN_TEXT`) — company filings (results, orders,
     fund raises, deals) for Amey's watchlist + screen alerts.
   - Use them to choose the 4–5 stories and the companies. A story from them still needs a public source link: a Bloomberg article link
     from the email is fine; for a filing use the NSE/BSE filing link or the company's Screener page. **Never copy Bloomberg text** —
     write facts in your own short words (paid content, public repo). A single filing can be a news point with a `direct_up`/`direct_down`
     impact on that company only when it is big (results with a big change, a large order, a deal).
   - Count what you read: `"mail": {"bloomberg": <emails read>, "screener": <emails read>}` in the day file. The EQC screen then shows
     "Bloomberg" and "Screener alerts" in its source boxes (a box only appears when it really fed the update).
3. **Research (WebSearch).** News is **GLOBAL** (Amey, 3 Dec 2026): it is shown on the Home screen ("Latest news") and in EQC. Find the 4–5 most important things in the world for Indian stocks for the next 1–6 months — at least 2 of them from outside India (US Fed, China, wars, tariffs, oil, big tech, global rates): government policy, RBI, FII/DII flows, commodity prices (oil, gas, metals, grains, fertiliser), wars & tariffs, big company results/orders, global events (US Fed, China, big tech). Prefer new events; skip pure day-trading noise.
4. **Link to chains.** For each event find the affected companies: `node app-source/scripts/eqc/find.js <chain> <words>` (no args = list chains). Add `impacts`:
   - `price_up` / `price_down` — the company's product got dearer/cheaper (company ±, its buyers ∓). Use `skip` to block buyers of a *different* product (e.g. crude oil ≠ gas → `"skip":["gail"]`).
   - `supply_cut` — company can't supply (it −, buyers −, rivals in `alt` +).
   - `demand_up` / `demand_down` — more/less demand for the company (it ±, its suppliers ±).
   - `direct_up` / `direct_down` — effect only on that company (policy, results, currency…).
   - `size`: small / medium / big. `why`: one short sentence, true for that company.
   Market-wide news (e.g. FII flows) may have no impacts.
5. **Write** `app-source/research/days/<date>.json` (copy the format of the latest day file: date, updated (ISO, +05:30), market {}, next [{d,t}], nextSrc, news[{id,type,title,fact,short,long,conf,sources[],impacts[]}]), mail {bloomberg, screener}, sum).
5b. **The two summaries (`sum`)** — the EQC screen shows a GREEN "May go up" box and a RED "May go down" box (names only), and under
   each a column "Why they may go up / down". Write one point per news story that has names in that box:
   `"sum": {"up": [{"news": "<news id>", "p": "<1–2 short sentences>"}], "down": [...]}`.
   Very simple English, facts + "may", name the kind of companies (e.g. "Refiners like IOC and BPCL may pay less for crude").
   No tips (never "buy/sell the stock", "recommend", "target price"); the engine checks this. A missing point gets a plain automatic sentence.

6. **Run** `node app-source/scripts/eqc/engine.js` — it refuses to write anything if a rule is broken (missing source, unknown id…). Fix and rerun. Look at the helped/hurt lists: does every name make sense? If a domino link is wrong, add `skip` or change the kind.
7. **Build & check:** update `SC_DATA_VERSION` date in `src/data.js` only if chain data changed; run `python3 app-source/build.py`; open `index.html#eqc` with Playwright at 1376×1032, confirm no console errors.
8. **Commit & push to `main`** (message: `EQC research <date>`). GitHub Pages updates in ~1 minute.
8a. **EQC screen check:** the engine picks the BEST names only (`pick`): strongest effect first, a name is dropped when its EQ Score
   clearly disagrees (helped but score < 45, hurt but score > 65); about 10 per side, more than 10 only for extra HIGH-confidence names.
   Read both boxes: every name must make clear sense with its summary point. If one does not, fix the impact (kind/skip) and rerun.
8b. Home's "May be helped by this news" box shows the top 3 of the helped list (no scores) — check those 3 make clear sense.
9. **Tell Amey** in simple words: the 4–5 news points (one line each), top 5 helped/hurt names, any data file missing, anything that needs him.

## Files
- `research/days/*.json` — one file per day (kept; the last 30 days feed the score).
- `research/prices/*.json` — Nifty 500 prices + trend (NSE via `scripts/eqc/nseprices.py`; files before 5 Dec 2026 = TradingView). `research/prices/nse/` = our own store of NSE daily closes (never edit by hand; `--adjust` for splits/bonus).
- `research/drive/*.json` — Amey's Drive data, converted.
- `research/calls.json` — report card: each day's top 5 with price; checked vs Nifty 50 after 4 weeks.
- `src/eqc.js` — GENERATED by the engine. Never edit by hand.

## EQ Score (0–100, 50 = neutral; average of parts that have data)
1. News & domino — sum of event effects in the last 30 days (older news counts less, half every 10 days).
2. Money flow — change in FII + DII holding (Screener export) and net bulk/block deals (Drive). "No data yet" until files exist.
3. Results — profit growth, sales growth, ROCE, ranked inside the Nifty 500 (Screener export).
4. Price trend — 3 and 6 month change ranked inside the Nifty 500, ±5 for above/below the 200-day average (NSE store; TradingView until the store has enough days).
5. Risk (higher = safer) — from the chains: weak point (−20), China suppliers (−5 each, max −20), easy to replace (−10), profit fell >25% (−10).
