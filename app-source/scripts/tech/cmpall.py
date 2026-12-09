"""Compare the app's results with the independent reference. Exact match required."""
import json, sys
A, B = json.load(open(sys.argv[1])), json.load(open(sys.argv[2]))
bad = 0; tot = {"div": 0, "lv": 0, "zones": 0}; kinds = {}; lvk = {}
for s in B:
    for tf in ("5", "15", "60"):
        a = sorted(tuple(x) for x in A[s][tf]); b = sorted(tuple(x) for x in B[s][tf])
        tot["div"] += len(b); tot["lv"] += sum(1 for x in b if x[3])
        for x in b:
            kinds[(tf, x[0])] = kinds.get((tf, x[0]), 0) + 1
            if x[3]: lvk[tf] = lvk.get(tf, 0) + 1
        if a != b:
            bad += 1
            if bad <= 5:
                print("DIFF", s, tf, "app-only:", sorted(set(a) - set(b))[:4], "ref-only:", sorted(set(b) - set(a))[:4])
    za, zb = A[s]["zones"], B[s]["zones"]
    tot["zones"] += len(zb)
    same = len(za) == len(zb) and all(x[0] == y[0] and x[3] == y[3] and abs(x[1] - y[1]) < 1e-6 and abs(x[2] - y[2]) < 1e-6 and abs(x[4] - y[4]) < 1e-6 for x, y in zip(za, zb))
    if not same:
        bad += 1
        if bad <= 8: print("ZONE DIFF", s, za, zb)
print("checked", len(B), "stocks:", tot, "| mismatches:", bad)
for tf in ("5", "15", "60"):
    n = sum(v for (t, k), v in kinds.items() if t == tf)
    print(" %sm: %d divergences (%s) · on a key level: %d (%.0f%%)" % (tf, n, ", ".join("%s %d" % (k, v) for (t, k), v in sorted(kinds.items()) if t == tf), lvk.get(tf, 0), 100 * lvk.get(tf, 0) / max(1, n)))
