"""Support/resistance zones — reference version (Python) of the app's algorithm.
Same steps as the app (tech.js SR): used to tune and then to CHECK the app's numbers.
python3 srcheck.py clean.json SYM [SYM...]       (prints zones)
python3 srcheck.py clean.json --all out.json     (all stocks)"""
import json, sys, math
from divcheck import series, IST

SW = 4          # 1h swing = highest / lowest of 4 bars on each side
H_ATR = 0.20    # zone half-width while grouping = 0.2 x daily ATR
PAD_ATR = 0.06  # small edge added around the grouped swing prices
FAR_ATR = 6.0   # zones more than 6 x ATR away from the price are not shown
LV_ATR = 0.20   # "on a key level": 3+ earlier turns within 0.2 x ATR of the divergence price
LV_N = 3

def daily(rows):
    D = []
    for u, o, h, l, c, v in rows:
        d = (u // 60 + IST) // 1440
        o, h, l, c = round(o * 100), round(h * 100), round(l * 100), round(c * 100)
        if D and D[-1][0] == d:
            x = D[-1]; x[2] = max(x[2], h); x[3] = min(x[3], l); x[4] = c; x[5] += v
        else:
            D.append([d, o, h, l, c, v])
    return D

def atr_by_day(D, n=14):
    """ATR known at the END of each day (Wilder). Needs 5+ days; first n days = plain average."""
    tr, out, a = [], {}, None
    for i, x in enumerate(D):
        t = x[2] - x[3] if i == 0 else max(x[2] - x[3], abs(x[2] - D[i - 1][4]), abs(x[3] - D[i - 1][4]))
        tr.append(t)
        if len(tr) < n: out[x[0]] = sum(tr) / len(tr) if len(tr) >= 5 else None
        elif len(tr) == n: a = sum(tr) / n; out[x[0]] = a
        else: a = (a * (n - 1) + t) / n; out[x[0]] = a
    return out

def swings(T, H, L):
    S, n = [], len(T)
    for i in range(SW, n - SW):
        if all(H[i] > H[j] for j in range(i - SW, i)) and all(H[i] >= H[j] for j in range(i + 1, i + SW + 1)):
            S.append({"i": i, "k": "H", "p": H[i], "t": T[i], "ct": T[i + SW] + 60})
        if all(L[i] < L[j] for j in range(i - SW, i)) and all(L[i] <= L[j] for j in range(i + 1, i + SW + 1)):
            S.append({"i": i, "k": "L", "p": L[i], "t": T[i], "ct": T[i + SW] + 60})
    return S

def build(rows):
    T, O, H, L, C = series(rows, 60)
    D = daily(rows); A = atr_by_day(D); atr = A[D[-1][0]]
    S = swings(T, H, L)
    t0, t1 = T[0], T[-1]
    for s in S:
        j = s["i"]
        b = s["p"] - min(L[j + 1:j + 9]) if s["k"] == "H" else max(H[j + 1:j + 9]) - s["p"]
        s["w"] = (1 + min(b / atr, 3) / 3) * (0.6 + 0.4 * (s["t"] - t0) / max(1, t1 - t0))
    hi, lo = max(H), min(L)
    h = H_ATR * atr
    # volume at price from 5m candles (typical price), bins of h/2
    bw = max(1.0, h / 2); nb = int((hi - lo) / bw) + 1; vp = [0] * nb; tv = 0
    for u, o, hh, ll, c, v in rows:
        tp = (round(hh * 100) + round(ll * 100) + round(c * 100)) / 3; k = min(nb - 1, max(0, math.floor((tp - lo) / bw))); vp[k] += v; tv += v
    rem = sorted(S, key=lambda s: (s["p"], s["t"]))
    Z = []
    while rem:
        best = None
        for s in rem:  # strongest level first
            m = [x for x in rem if abs(x["p"] - s["p"]) <= h]
            sc = sum(x["w"] for x in m)
            if best is None or sc > best[0] + 1e-9 or (abs(sc - best[0]) <= 1e-9 and s["t"] > best[1]["t"]):
                best = (sc, s)
        c = sum(x["p"] * x["w"] for x in rem if abs(x["p"] - best[1]["p"]) <= h) / max(1e-9, sum(x["w"] for x in rem if abs(x["p"] - best[1]["p"]) <= h))
        m = [x for x in rem if abs(x["p"] - c) <= h]
        if not m: m = [best[1]]
        zl, zh = min(x["p"] for x in m) - PAD_ATR * atr, max(x["p"] for x in m) + PAD_ATR * atr
        if any(not (zh < z["lo"] or zl > z["hi"]) for z in Z):   # would overlap a stronger zone: absorb, no new zone
            rem = [x for x in rem if x not in m]; continue
        rem = [x for x in rem if x not in m]
        ps = [x["p"] for x in m]
        a, b = max(0, math.floor((zl - lo) / bw)), min(nb - 1, math.floor((zh - lo) / bw))
        share = sum(vp[a:b + 1]) / max(1, tv); expect = (b - a + 1) / nb
        vb = max(0.0, min(1.0, (share / max(1e-9, expect) - 1) / 2))
        flip = len({x["k"] for x in m}) == 2
        ext = hi in ps or lo in ps
        Z.append({"lo": zl, "hi": zh, "m": sum(x["p"] * x["w"] for x in m) / sum(x["w"] for x in m), "n": len(m), "flip": flip, "ext": ext,
                  "sc": sum(x["w"] for x in m) + vb + (0.5 if flip else 0) + (1.0 if ext else 0)})
    last = C[-1]
    ok = [z for z in Z if (z["n"] >= 2 or z["ext"]) and min(abs(z["lo"] - last), abs(z["hi"] - last), 0 if z["lo"] <= last <= z["hi"] else 1e18) <= FAR_ATR * atr]
    inside = [z for z in ok if z["lo"] <= last <= z["hi"]]
    up = sorted([z for z in ok if z["lo"] > last], key=lambda z: -z["sc"])[:3]
    dn = sorted([z for z in ok if z["hi"] < last], key=lambda z: -z["sc"])[:3]
    up.sort(key=lambda z: z["m"]); dn.sort(key=lambda z: -z["m"])
    for i, z in enumerate(up): z["lab"] = "R%d" % (i + 1)
    for i, z in enumerate(dn): z["lab"] = "S%d" % (i + 1)
    for z in inside: z["lab"] = "S/R"
    return {"atr": atr, "last": last, "S": S, "A": A, "zones": dn[::-1] + inside + up}

if __name__ == "__main__":
    data = json.load(open(sys.argv[1]))
    if sys.argv[2] == "--all":
        out = {}
        for s, rows in data.items():
            if s.startswith("NIFTY"): continue
            r = build(rows)
            out[s] = [[z["lab"], round(z["lo"], 4), round(z["hi"], 4), z["n"], round(z["sc"], 6)] for z in r["zones"]]
        json.dump(out, open(sys.argv[3], "w")); print("zones for", len(out), "stocks")
        sys.exit()
    for s in sys.argv[2:]:
        r = build(data[s])
        print("\n%s last %.2f  ATR %.2f (%.2f%%)  swings %d" % (s, r["last"] / 100, r["atr"] / 100, r["atr"] / r["last"] * 100, len(r["S"])))
        for z in sorted(r["zones"], key=lambda z: -z["m"]):
            print("  %-4s %10.2f - %-10.2f width %.2f ATR  turns %d%s%s  score %.2f" % (z["lab"], z["lo"] / 100, z["hi"] / 100, (z["hi"] - z["lo"]) / r["atr"], z["n"], " flip" if z["flip"] else "", " 3m-extreme" if z["ext"] else "", z["sc"]))
