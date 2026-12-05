"""Daily prices from the NSE tool (official NSE bhavcopy / index files) -> the app's price files.

Amey (5 Dec 2026): use NSE for everything NSE publishes; TradingView only as a backup and for non-NSE prices
(Sensex, Nasdaq, S&P 500, Gold, Brent, Rupee, 10-yr bond).

Steps for the 8:01 PM task (research/README.md step 2):
  1. python3 nseprices.py --batches                  -> prints the Nifty 500 symbols in groups of 50
  2. NSE tool get_index_snapshot(date "today", filter "")   -> save the JSON reply to <scratch>/snap.json
     NSE tool get_bulk_quote(symbols = each group)          -> save each JSON reply to <scratch>/q1.json, q2.json ...
  3. python3 nseprices.py --date YYYY-MM-DD --snapshot snap.json --quotes q*.json [--tv tv_screener.json]
Writes:
  research/home/pulse/<date>.json   Nifty, India VIX and the 9 sector indices (+ Nifty P/E, P/B, div. yield); keeps any
                                    TradingView keys already in the file (gold, sensex, nasdaq, spx); "by" says who gave each
  research/home/nifty/daily.txt     one new Nifty 50 row (only if NSE has that exact date and every number)
  research/prices/nse/<date>.json   every close (our own store; price trends are worked out from it)
  research/prices/<date>.json       Nifty 500 rows {nse, close, chg, p1m, p3m, p6m, vs200} for EQC + Home Watchlist
Rules: numbers copied exactly; a day NSE does not have is left out (never guessed). Prices are NOT adjusted for
splits/bonus: a stock that moved more than 20% since our last stored close gets no trend today and is printed as
"CHECK"; look it up with get_corporate_actions and, if it was a split/bonus, run
  python3 nseprices.py --adjust SYMBOL:FACTOR:EXDATE      (FACTOR = NSE adjustmentFactor, e.g. 0.5 for 1:1 bonus)
which multiplies our stored closes before EXDATE once (logged in research/prices/nse/adjust.json).
Trends: p1m/p3m/p6m from our store when it holds a close 1/3/6 months back (within 7 days); vs200 when it holds 200
trading days. Until then, the --tv file (TradingView screener, if it still works) fills only those fields."""
import argparse, bisect, datetime as dt, glob, json, os, sys
HERE = os.path.dirname(os.path.abspath(__file__)); APP = os.path.dirname(os.path.dirname(HERE)); RES = os.path.join(APP, "research")
STORE = os.path.join(RES, "prices", "nse")
IDX = {"Nifty 50": "NSE:NIFTY", "Nifty Bank": "NSE:BANKNIFTY", "Nifty IT": "NSE:CNXIT", "Nifty Auto": "NSE:CNXAUTO", "Nifty Pharma": "NSE:CNXPHARMA",
       "Nifty FMCG": "NSE:CNXFMCG", "Nifty Metal": "NSE:CNXMETAL", "Nifty Energy": "NSE:CNXENERGY", "Nifty Realty": "NSE:CNXREALTY"}
ap = argparse.ArgumentParser()
ap.add_argument("--batches", action="store_true"); ap.add_argument("--date"); ap.add_argument("--snapshot"); ap.add_argument("--quotes", nargs="*", default=[])
ap.add_argument("--tv"); ap.add_argument("--time", default="8:05 PM IST"); ap.add_argument("--adjust")
a = ap.parse_args()

def universe():
    L = json.load(open(os.path.join(APP, "scripts", "chaingen", "nifty500_25nov2026.json")))
    return [r["NSE Code"].strip() for r in L if r.get("NSE Code", "").strip()]

def num(x):
    return x if isinstance(x, (int, float)) and not isinstance(x, bool) else None

def load_json(f):
    t = open(f, encoding="utf-8").read().strip()
    return json.loads(t)

if a.batches:
    U = universe()
    for i in range(0, len(U), 50): print(json.dumps(U[i:i + 50]))
    sys.exit()

os.makedirs(STORE, exist_ok=True)
if a.adjust:
    sym, fac, ex = a.adjust.split(":"); fac = float(fac)
    if not (0 < fac < 1): sys.exit("FACTOR must be between 0 and 1 (NSE adjustmentFactor)")
    logf = os.path.join(STORE, "adjust.json"); log = json.load(open(logf)) if os.path.exists(logf) else []
    if any(x["sym"] == sym and x["ex"] == ex for x in log): sys.exit("already adjusted: %s %s" % (sym, ex))
    n = 0
    for f in sorted(glob.glob(os.path.join(STORE, "2*.json"))):
        d = json.load(open(f))
        if d["date"] < ex and sym in d["closes"]:
            d["closes"][sym] = round(d["closes"][sym] * fac, 4); json.dump(d, open(f, "w"), separators=(",", ":")); n += 1
    log.append({"sym": sym, "factor": fac, "ex": ex, "days": n}); json.dump(log, open(logf, "w"), indent=1)
    print("adjusted", sym, "x", fac, "before", ex, "in", n, "stored days"); sys.exit()

if not a.date: sys.exit("need --date (or --batches / --adjust)")
D = a.date; dt.date.fromisoformat(D)
written = []

# ---------- 1. index snapshot -> pulse + Nifty daily row ----------
if a.snapshot:
    S = load_json(a.snapshot); rows = {x.get("indexName"): x for x in S.get("indices", [])}
    if S.get("date") != D:
        print("NSE index data is for %s, not %s -> pulse and Nifty row NOT written (NSE closed or not published yet)" % (S.get("date"), D))
    else:
        pf = os.path.join(RES, "home", "pulse", D + ".json")
        P = json.load(open(pf)) if os.path.exists(pf) else {"date": D}
        by = P.get("by") or {k: "TradingView" for k in P if k in ("nifty", "sensex", "nasdaq", "spx", "gold", "vix")}
        P.update({"date": D, "time": a.time}); P.setdefault("idx", {})
        n50 = rows.get("Nifty 50")
        if n50 and num(n50.get("close")) is not None:
            P["nifty"] = {"close": n50["close"], "chg": n50.get("pctChange")}; by["nifty"] = "NSE"
            val = {k: n50[k] for k in ("pe", "pb", "divYield") if num(n50.get(k)) is not None}
            if val: P["niftyVal"] = val
        vx = rows.get("India VIX")
        if vx and num(vx.get("close")) is not None: P["vix"] = {"close": vx["close"], "chg": vx.get("pctChange")}; by["vix"] = "NSE"
        for nm, sym in IDX.items():
            r = rows.get(nm)
            if r and num(r.get("close")) is not None: P["idx"][sym] = r["close"]; by["idx"] = "NSE"
        P["by"] = by; P["source"] = "NSE" if all(v == "NSE" for v in by.values()) else "NSE + TradingView"
        json.dump(P, open(pf, "w"), indent=1, ensure_ascii=False); written.append(pf)
        # Nifty Intelligence row
        nf = os.path.join(RES, "home", "nifty", "daily.txt"); last = open(nf).read().strip().splitlines()[-1].split(",")[0]
        o = [n50.get(k) if n50 else None for k in ("open", "high", "low", "close")]
        if any(num(x) is None for x in o): print("nifty row missing (NSE gave no open/high/low/close)")
        elif D <= last: print("nifty row already there (last %s)" % last)
        else:
            body = open(nf).read(); line = "%s,%s" % (D, ",".join("%.2f" % x for x in o))
            with open(nf, "a") as f: f.write((line if body.endswith("\n") else "\n" + line) + "\n")
            written.append(nf); print("nifty row added", D, o)

# ---------- 2. stock quotes -> our store + prices file ----------
if a.quotes:
    Q = {}
    for f in a.quotes:
        for q in load_json(f).get("quotes", []):
            if q.get("date") == D and num(q.get("close")) is not None: Q[q["symbol"]] = q
    stale = len(a.quotes) and not Q
    if stale: sys.exit("NSE gave no quotes dated %s -> nothing written (holiday, or data not out yet)" % D)
    files = sorted(f for f in glob.glob(os.path.join(STORE, "2*.json")) if os.path.basename(f)[:10] < D)
    hist = [json.load(open(f)) for f in files]  # oldest first
    json.dump({"date": D, "closes": {s: q["close"] for s, q in Q.items()}}, open(os.path.join(STORE, D + ".json"), "w"), separators=(",", ":"))
    written.append(os.path.join(STORE, D + ".json"))
    dates = [h["date"] for h in hist]
    def back(months):
        t = dt.date.fromisoformat(D); m = t.month - months; y = t.year + (m - 1) // 12; m = (m - 1) % 12 + 1
        tgt = dt.date(y, m, min(t.day, 28 if m == 2 else 30)).isoformat()
        i = bisect.bisect_right(dates, tgt) - 1
        if i < 0 or (dt.date.fromisoformat(tgt) - dt.date.fromisoformat(dates[i])).days > 7: return None
        return hist[i]["closes"]
    B = {m: back(m) for m in (1, 3, 6)}
    TV = {}
    if a.tv and os.path.exists(a.tv):
        for r in load_json(a.tv)["data"]["rows"]:
            t = r["name"].replace("M_M", "M&M").replace("BAJAJ_AUTO", "BAJAJ-AUTO").replace("NAM_INDIA", "NAM-INDIA").replace("M_MFIN", "M&MFIN").replace("GVT_D", "GVT&D").replace("J_KBANK", "J&KBANK").replace("ARE_M", "ARE&M")
            c, s2 = r.get("close"), r.get("SMA200")
            TV[t] = {"p1m": r.get("Perf.1M"), "p3m": r.get("Perf.3M"), "p6m": r.get("Perf.6M"), "vs200": round((c / s2 - 1) * 100, 2) if c and s2 else None}
    rows, check, own = [], [], 0
    for s in universe():
        q = Q.get(s)
        if not q: continue
        c = q["close"]; prev = hist[-1]["closes"].get(s) if hist else None
        jump = prev and abs(c / prev - 1) > 0.20
        if jump: check.append("%s %s -> %s" % (s, prev, c))
        r = {"nse": s, "close": c, "chg": q.get("pct_change"), "p1m": None, "p3m": None, "p6m": None, "vs200": None}
        if not jump:
            for m in (1, 3, 6):
                b = B[m] and B[m].get(s)
                if b: r["p%dm" % m] = round((c / b - 1) * 100, 2); own += 1
            last200 = [h["closes"].get(s) for h in hist[-199:]] + [c]
            if len(hist) >= 199 and all(x for x in last200): r["vs200"] = round((c / (sum(last200) / 200) - 1) * 100, 2)
            t = TV.get(s, {})
            for k in ("p1m", "p3m", "p6m", "vs200"):
                if r[k] is None and t.get(k) is not None: r[k] = t[k]
        rows.append(r)
    nifty = None
    if a.snapshot:
        S = load_json(a.snapshot); n50 = [x for x in S.get("indices", []) if x.get("indexName") == "Nifty 50"]
        if n50 and S.get("date") == D: nifty = n50[0]["close"]
    src = "NSE (official bhavcopy)" + (" + TradingView trend" if TV else "")
    pf = os.path.join(RES, "prices", D + ".json")
    json.dump({"date": D, "source": src, "nifty": nifty, "rows": rows}, open(pf, "w"), indent=0); written.append(pf)
    miss = [s for s in universe() if s not in Q]
    print("prices: %d stocks (missing %d%s), trend from our NSE store: %d values, from TradingView: %s" % (len(rows), len(miss), (": " + " ".join(miss[:15])) if miss else "", own, "yes" if TV else "no"))
    for c in check: print("CHECK (moved >20%, maybe split/bonus):", c)

for w in written: print("wrote", os.path.relpath(w, APP))
