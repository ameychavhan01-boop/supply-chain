"""Make src/home.js (window.SC_HOME) for the Home screen. Run by build.py every build.
Reads (all under app-source/research/):
  home/sectors.json + home/<id>.txt  monthly index closes (TradingView, fetched once)
  home/pulse/<date>.json             daily 8:01 PM values: Nifty, Gold, India VIX (+ index closes to keep the chart fresh)
  prices/<date>.json                 daily Nifty 500 closes (+ day change) for the Watchlist ticker
Never invents a number: anything missing is left out and the app shows "not available"."""
import json, os, glob, re

APP = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..")
RES = os.path.join(APP, "research")

def latest(pat):
    fs = sorted(glob.glob(os.path.join(RES, pat)))
    return json.load(open(fs[-1])) if fs else None

def mon_add(ym, k):
    y, m = map(int, ym.split("-")); t = y * 12 + m - 1 + k
    return "%04d-%02d" % (t // 12, t % 12 + 1)

def build():
    S = json.load(open(os.path.join(RES, "home", "sectors.json")))
    pulse = latest("home/pulse/*.json")
    series = []
    for s in S["series"]:
        v = [float(x) for x in re.split(r"[,\s]+", open(os.path.join(RES, "home", s["file"])).read()) if x]
        last, asof = mon_add(s["start"], len(v) - 1), S["fetched"]
        # keep the last month fresh from the daily pulse file (same TradingView source)
        if pulse and s["sym"] in (pulse.get("idx") or {}):
            ym = pulse["date"][:7]
            if ym == last: v[-1] = pulse["idx"][s["sym"]]
            elif ym == mon_add(last, 1): v.append(pulse["idx"][s["sym"]]); last = ym
            asof = pulse["date"]
        series.append({"id": s["id"], "name": s["name"] + (" ≈" if s.get("ap") else ""), "ap": bool(s.get("ap")), "srcNote": s.get("src"), "sym": s["sym"], "start": s["start"], "color": s["color"], "asOf": asof,
                       "v": [round(x, 1) for x in v]})
    pr = latest("prices/*.json")
    px = {}
    if pr:
        for r in pr["rows"]:
            if r.get("close") is not None: px[r["nse"]] = [r["close"], r.get("chg")]
    # Nifty Intelligence: daily Nifty 50 bars (TradingView get-ohlcv, NSE:NIFTY 1D) — research/home/nifty/daily.txt "date,open,high,low,close"
    nifty = None
    fn = os.environ.get("NIFTY_CSV") or os.path.join(RES, "home", "nifty", "daily.txt")  # NIFTY_CSV = local test file only
    if os.path.exists(fn):
        import datetime as dt
        rows = [l.strip().split(",") for l in open(fn) if l.strip() and not l.startswith("date")]
        rows.sort(key=lambda r: r[0])
        D, O, Hh, L, C, prev = [], [], [], [], [], None
        for r in rows:
            d = dt.date.fromisoformat(r[0]); o, h, l, c = (float(x) for x in r[1:5])
            assert l <= min(o, c) + 0.01 and h >= max(o, c) - 0.01, "bad bar " + r[0]
            if prev and d <= prev: raise SystemExit("nifty/daily.txt: dates not increasing at " + r[0])
            D.append((d - prev).days if prev else 0); prev = d
            O.append(round(o, 2)); Hh.append(round(h, 2)); L.append(round(l, 2)); C.append(round(c, 2))
        nifty = {"start": rows[0][0], "end": rows[-1][0], "d": D, "o": O, "h": Hh, "l": L, "c": C,
                 "src": "TradingView NSE:NIFTY daily to 4 Dec 2026, then NSE official index data (Nifty 50 price index)", "url": "https://www.nseindia.com/reports-indices-historical-index-data"}
        meta = os.path.join(os.path.dirname(fn), "source.json")  # optional: {"src","url","ap":true,"note"} when the bars are approximate
        if not os.environ.get("NIFTY_CSV") and os.path.exists(meta):
            mt = json.load(open(meta)); nifty.update({k: mt[k] for k in ("src", "url", "ap", "note") if k in mt})
    def opt(name):
        f = os.path.join(RES, "home", name)
        return json.load(open(f)) if os.path.exists(f) else None
    flows, events, evdays, causes = opt("fiidii.json"), opt("events.json"), opt("eventdays.json"), opt("causes.json")
    flowsD = opt("fiidii_daily.json")  # FII/DII per trading day (cash market, NSE provisional); README step 2g
    if flowsD:
        prevd = ""
        for x in flowsD.get("days", []):
            assert x["d"] > prevd, "fiidii_daily.json: dates not increasing at " + x["d"]; prevd = x["d"]
            assert isinstance(x.get("fii"), (int, float)) and isinstance(x.get("dii"), (int, float)), "fiidii_daily.json: missing number on " + x["d"]
            assert (x.get("src") or flowsD.get("src")) and str(x.get("url") or flowsD.get("url", "")).startswith("https://"), "FII/DII day without source: " + x["d"]
    for e in (events or {}).get("items", []):
        assert e.get("src") and str(e.get("url", "")).startswith("https://"), "event without source: " + e.get("n", "?")
    for m in (flows or {}).get("months", []):
        assert m.get("src") and str(m.get("url", "")).startswith("https://"), "FII/DII month without source: " + m.get("m", "?")
    for c in (causes or {}).get("items", []):
        assert c.get("src") and str(c.get("url", "")).startswith("https://"), "cause without source: " + c.get("d", "?")
    out = {"series": series, "nifty": nifty, "flows": flows, "flowsD": flowsD, "events": events, "evdays": evdays, "causes": causes, "src": {"name": "TradingView (monthly closes)", "url": "https://www.tradingview.com/symbols/NSE-NIFTY/"},
           "px": px, "pxDate": pr and pr["date"], "pxSrc": pr and pr.get("source"), "niftyClose": pr and pr.get("nifty"), "pulse": pulse}
    with open(os.path.join(APP, "src", "home.js"), "w") as f:
        f.write("/* GENERATED by scripts/home/mkhome.py (run by build.py) — do not edit by hand */\nwindow.SC_HOME = " +
                json.dumps(out, separators=(",", ":"), ensure_ascii=False) + ";\n")
    return out

if __name__ == "__main__":
    o = build(); print("home.js:", len(o["series"]), "series,", len(o["px"]), "prices", "| pulse", o["pulse"] and o["pulse"]["date"], "| nifty days", o["nifty"] and len(o["nifty"]["c"]))
