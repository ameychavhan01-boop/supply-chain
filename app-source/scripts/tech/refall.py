"""Reference results (Python) for every stock: divergences (bar-by-bar TradingView simulation),
◆ key-level counts and support/resistance zones. Compared with the app's JS by cmpall.py."""
import json, sys
from divcheck import series, divergences, IST
from srcheck import build, LV_ATR, LV_N

data = json.load(open(sys.argv[1]))
out = {}
for s, rows in data.items():
    if s.startswith("NIFTY"): continue
    M = build(rows)
    days = sorted(d for d in M["A"])
    rec = {"zones": [[z["lab"], z["lo"], z["hi"], z["n"], z["sc"]] for z in M["zones"]]}
    for tf in (5, 15, 60):
        T, O, H, L, C = series(rows, tf)
        dv = divergences(T, O, H, L, C, [0])
        res = []
        for k, a, b in dv:
            P = L[b] if k in ("bull", "hbull") else H[b]
            t0, db = T[a], (T[b] + IST) // 1440
            atr = None
            for d in reversed(days):
                if d < db: atr = M["A"][d]; break
            n = 0
            if atr:
                n = sum(1 for sw in M["S"] if sw["ct"] <= t0 and abs(sw["p"] - P) <= LV_ATR * atr)
            res.append([k, a, b, n if n >= LV_N else 0])
        rec[str(tf)] = res
    out[s] = rec
json.dump(out, open(sys.argv[2], "w"))
print("reference done:", len(out), "stocks")
