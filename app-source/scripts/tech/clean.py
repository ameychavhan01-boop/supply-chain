"""Technicals step 2: check every pulled Zerodha 5-minute file (right stock, counts, dates, times, duplicates)
and write clean.json = {SYM: [[unix, o, h, l, c, v], ...]} (9:15 AM - 3:25 PM candles only).
usage: python3 clean.py <map.txt: "SYM <saved-result-id>" per line> <folder of saved results> <out clean.json>
Never put clean.json or the .eqt file in the repo (Amey: chart data stays private)."""
import json, os, sys, datetime as dt, collections

T = os.path.dirname(os.path.abspath(__file__))
MAP, RES, OUTF = sys.argv[1], sys.argv[2].rstrip("/") + "/", sys.argv[3]
NSE = os.path.join(T, "..", "..", "research", "prices", "nse") + "/"

toks = {}
for ln in open(os.path.join(T, "tokens.txt")):
    p = ln.split()
    if len(p) == 2:
        toks[p[0]] = int(p[1])
mp = {}
for ln in open(MAP):
    p = ln.split()
    if len(p) == 2:
        if p[0] in mp:
            print("DUP MAP", p[0])
        mp[p[0]] = RES + "mcp-Zerodha-market-" + p[1] + ".txt"

print("tokens", len(toks), "mapped", len(mp))
miss = [s for s in toks if s not in mp]
extra = [s for s in mp if s not in toks]
print("missing:", miss, "extra:", extra)

closes = {}
for f in sorted(os.listdir(NSE)):
    d = json.load(open(NSE + f))
    closes[d["date"]] = d["closes"]

IST = dt.timezone(dt.timedelta(hours=5, minutes=30))
out = {}
days_all = collections.Counter()
bad = []
for s, path in sorted(mp.items()):
    if not os.path.exists(path):
        bad.append((s, "file missing"))
        continue
    j = json.load(open(path))
    rows = j["data"] if isinstance(j, dict) else j
    seen = {}
    drop_t = 0
    for r in rows:
        t = dt.datetime.fromisoformat(r["date"])
        t = t.astimezone(IST)
        m = t.hour * 60 + t.minute
        if m < 9 * 60 + 15 or m > 15 * 60 + 25 or t.minute % 5:
            drop_t += 1
            continue
        u = int(t.timestamp())
        seen[u] = [u, r["open"], r["high"], r["low"], r["close"], int(r.get("volume") or 0)]
    cs = [seen[k] for k in sorted(seen)]
    dupes = len(rows) - drop_t - len(cs)
    days = collections.OrderedDict()
    for c in cs:
        d = dt.datetime.fromtimestamp(c[0], IST).date().isoformat()
        days.setdefault(d, []).append(c)
    for d in days:
        days_all[d] += 1
    # sanity: high >= max(o,c) etc
    insane = sum(1 for c in cs if not (c[2] >= max(c[1], c[4]) - 1e-9 and c[3] <= min(c[1], c[4]) + 1e-9 and c[3] > 0))
    # cross-check against official NSE closes (last 5-min close vs day close)
    chk = []
    nse_sym = {"NIFTY50": None, "NIFTYBANK": None}.get(s, s)
    for d, cl in closes.items():
        if d in days and nse_sym and nse_sym in cl:
            last = days[d][-1][4]
            diff = abs(last - cl[nse_sym]) / cl[nse_sym] * 100
            chk.append(round(diff, 2))
    flag = ""
    if chk and max(chk) > 1.5:
        flag = "PRICE MISMATCH"
    if insane:
        flag += " INSANE%d" % insane
    out[s] = cs
    print("%-12s n=%5d days=%2d %s..%s dropT=%d dup=%d nseDiff%%=%s %s" % (
        s, len(cs), len(days), cs[0] and dt.datetime.fromtimestamp(cs[0][0], IST).strftime("%d%b %H:%M"),
        dt.datetime.fromtimestamp(cs[-1][0], IST).strftime("%d%b %H:%M"), drop_t, dupes, chk, flag))
    if flag:
        bad.append((s, flag))

print("\nDays seen (date: how many stocks):")
for d in sorted(days_all):
    print(" ", d, days_all[d])
print("\nPROBLEMS:", bad)
json.dump(out, open(OUTF, "w"), separators=(",", ":"))
print("total candles", sum(len(v) for v in out.values()))
