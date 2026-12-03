"""Turn a TradingView screener result (saved JSON) into research/prices/<date>.json.
Usage: python3 tvprices.py <screener_result.json> <YYYY-MM-DD> [nifty_close]"""
import json, sys, os
src, date = sys.argv[1], sys.argv[2]
nifty = float(sys.argv[3]) if len(sys.argv) > 3 else None
d = json.load(open(src))
rows = []
for r in d["data"]["rows"]:
    t = r["name"].replace("M_M", "M&M").replace("BAJAJ_AUTO", "BAJAJ-AUTO").replace("NAM_INDIA", "NAM-INDIA").replace("M_MFIN", "M&MFIN").replace("GVT_D", "GVT&D").replace("J_KBANK", "J&KBANK").replace("ARE_M", "ARE&M")
    c, s200 = r.get("close"), r.get("SMA200")
    rows.append({"nse": t, "close": c, "p1m": r.get("Perf.1M"), "p3m": r.get("Perf.3M"), "p6m": r.get("Perf.6M"),
                 "vs200": round((c / s200 - 1) * 100, 2) if c and s200 else None, "chg": r.get("change")})
out = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "research", "prices", date + ".json")
json.dump({"date": date, "source": "TradingView screener (NSE)", "nifty": nifty, "rows": rows}, open(out, "w"), indent=0)
print("prices", len(rows), "->", os.path.normpath(out))
