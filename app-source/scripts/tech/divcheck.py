"""INDEPENDENT checker for the app's RSI divergences.
Simulates the standard TradingView rule bar by bar (as Pine evaluates it):
  osc = RSI(close, 14) (Wilder); pivots on osc with 5 bars left / 5 bars right
  plFound/phFound at confirmation bar c (pivot bar p = c - 5)
  previous pivot via valuewhen(found, x[5], 1); range via barssince(found[1]) in [5, 60]
  regular bull: osc HL + price LL (low at the pivot bars) | hidden bull: osc LL + price HL
  regular bear: osc LH + price HH (high at the pivot bars) | hidden bear: osc HH + price LH
Tie rule chosen for the app: pivot value strictly beyond the LEFT bars, beyond-or-equal the RIGHT bars.
Warm-up: drop a divergence whose first pivot bar is < 120 (RSI not settled yet).
usage: python3 divcheck.py clean.json out.json"""
import json, sys, math

LB_L, LB_R, R_LO, R_HI, P, WARM, IST, OPEN = 5, 5, 5, 60, 14, 120, 330, 555

def series(rows, tf):
    T, O, H, L, C = [], [], [], [], []
    cur = None
    for u, o, h, l, c, v in rows:
        t = u // 60
        o, h, l, c = round(o * 100), round(h * 100), round(l * 100), round(c * 100)
        if tf == 5:
            T.append(t); O.append(o); H.append(h); L.append(l); C.append(c); continue
        loc = t + IST; day = loc // 1440; m = loc - day * 1440
        b = day * 1440 + OPEN + ((m - OPEN) // tf) * tf - IST
        if b != cur:
            cur = b; T.append(b); O.append(o); H.append(h); L.append(l); C.append(c)
        else:
            H[-1] = max(H[-1], h); L[-1] = min(L[-1], l); C[-1] = c
    return T, O, H, L, C

def rsi(c):
    n = len(c); out = [math.nan] * n
    if n <= P: return out
    g = l = 0.0
    for i in range(1, P + 1):
        d = c[i] - c[i - 1]
        if d > 0: g += d
        else: l -= d
    g /= P; l /= P
    def val(): return (50.0 if g == 0 else 100.0) if l == 0 else 100 - 100 / (1 + g / l)
    out[P] = val()
    for i in range(P + 1, n):
        d = c[i] - c[i - 1]
        g = (g * (P - 1) + (d if d > 0 else 0)) / P
        l = (l * (P - 1) + (-d if d < 0 else 0)) / P
        out[i] = val()
    return out

def pivot(osc, p, low, ties):
    if p - LB_L < 0 or p + LB_R >= len(osc): return False
    w = osc[p - LB_L:p + LB_R + 1]
    if any(math.isnan(x) for x in w): return False
    v = osc[p]
    left, right = osc[p - LB_L:p], osc[p + 1:p + LB_R + 1]
    if low:
        ok = all(v < x for x in left) and all(v <= x for x in right)
        tie = any(v == x for x in left + right) and all(v <= x for x in left + right)
    else:
        ok = all(v > x for x in left) and all(v >= x for x in right)
        tie = any(v == x for x in left + right) and all(v >= x for x in left + right)
    if tie: ties[0] += 1
    return ok

def divergences(T, O, H, L, C, ties):
    osc = rsi(C); n = len(C); out = []
    for low in (True, False):
        found = [False] * n
        for c in range(n):  # bar-by-bar, like Pine
            p = c - LB_R
            found[c] = p >= 0 and pivot(osc, p, low, ties)
            if not found[c]: continue
            prev = None  # valuewhen(found, x[LB_R], 1): the previous bar where found was true
            for k in range(c - 1, -1, -1):
                if found[k]: prev = k; break
            if prev is None: continue
            # barssince(found[1]) at bar c: last bar j <= c where found[j-1] is true
            bs = None
            for j in range(c, 0, -1):
                if found[j - 1]: bs = c - j; break
            if bs is None or not (R_LO <= bs <= R_HI): continue
            p0 = prev - LB_R
            if p0 < WARM: continue
            if low:
                if osc[p] > osc[p0] and L[p] < L[p0]: out.append(["bull", p0, p])
                if osc[p] < osc[p0] and L[p] > L[p0]: out.append(["hbull", p0, p])
            else:
                if osc[p] < osc[p0] and H[p] > H[p0]: out.append(["bear", p0, p])
                if osc[p] > osc[p0] and H[p] < H[p0]: out.append(["hbear", p0, p])
    out.sort(key=lambda d: (d[2], d[0]))
    return out

if __name__ == "__main__":
    data = json.load(open(sys.argv[1]))
    res, ties, tot = {}, [0], {"bull": 0, "bear": 0, "hbull": 0, "hbear": 0}
    for s, rows in data.items():
        if s.startswith("NIFTY"): continue
        res[s] = {}
        for tf in (5, 15, 60):
            d = divergences(*series(rows, tf), ties)
            res[s][str(tf)] = d
            for x in d: tot[x[0]] += 1
    json.dump(res, open(sys.argv[2], "w"))
    print("stocks", len(res), "divergences", tot, "pivot windows with an exact tie:", ties[0])
