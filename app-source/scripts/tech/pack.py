"""Technicals step 3: pack clean 5-minute candles into Amey's PRIVATE chart file (never goes in the repo).

File  = b"EQT1" + gzip(payload)
payload = uint32 LE header length + header JSON (utf-8) + zero pad to 4 bytes
          + for each symbol (header order), 6 Int32 LE columns of length n:
            t  = unix MINUTES, first value absolute, then differences
            c  = close in paise, first absolute, then differences
            o, h, l = (open|high|low) - close, in paise
            v  = volume
usage: python3 pack.py clean.json out.eqt [--only SYM,SYM] [--since YYYY-MM-DD]
"""
import json, sys, gzip, struct, os, datetime as dt
from array import array

IST = dt.timezone(dt.timedelta(hours=5, minutes=30))
src, out = sys.argv[1], sys.argv[2]
only = since = None
if "--only" in sys.argv:
    only = set(sys.argv[sys.argv.index("--only") + 1].split(","))
if "--since" in sys.argv:
    since = sys.argv[sys.argv.index("--since") + 1]

data = json.load(open(src))
here = os.path.dirname(os.path.abspath(__file__))
names = {}
isin = {}
n5 = os.path.join(here, "..", "chaingen", "nifty500_25nov2026.json")
for r in json.load(open(n5)):
    names[r["NSE Code"]] = r["Nifty 500 Name"].split('" ')[-1].strip()  # a few names carry a stray note before the real name
    isin[r["NSE Code"]] = r.get("ISIN Code") or ""
names["NIFTY50"] = "Nifty 50"
names["NIFTYBANK"] = "Nifty Bank"
names.setdefault("UJJIVANSFB", "Ujjivan Small Finance Bank")

def p(x):
    v = round(x * 100)
    assert abs(v - x * 100) < 1e-6, x
    return int(v)

order = sorted(data, key=lambda s: (0 if s.startswith("NIFTY") else 1, s))
syms, cols = [], []
lo_d, hi_d = "9999", "0000"
for s in order:
    if only and s not in only:
        continue
    rows = data[s]
    if since:
        cut = int(dt.datetime.fromisoformat(since + "T00:00:00+05:30").timestamp())
        rows = [r for r in rows if r[0] >= cut]
    if not rows:
        continue
    t = array("i"); o = array("i"); h = array("i"); l = array("i"); c = array("i"); v = array("i")
    pt = pc = 0
    for i, (u, O, H, L, C, V) in enumerate(rows):
        m = u // 60
        assert u % 60 == 0
        cc = p(C)
        t.append(m - pt if i else m); pt = m
        c.append(cc - pc if i else cc); pc = cc
        o.append(p(O) - cc); h.append(p(H) - cc); l.append(p(L) - cc)
        assert 0 <= V < 2**31, (s, V)
        v.append(V)
    d0 = dt.datetime.fromtimestamp(rows[0][0], IST).date().isoformat()
    d1 = dt.datetime.fromtimestamp(rows[-1][0], IST).date().isoformat()
    lo_d, hi_d = min(lo_d, d0), max(hi_d, d1)
    syms.append({"s": s, "n": names.get(s, s), "k": "i" if s.startswith("NIFTY") else "s", "i": isin.get(s, ""), "c": len(rows)})
    cols.append((t, c, o, h, l, v))

head = {"v": 1, "tf": 5, "made": dt.date.today().isoformat(), "from": lo_d, "to": hi_d,
        "src": "Zerodha Kite historical 5-minute candles", "syms": syms}
hb = json.dumps(head, separators=(",", ":")).encode()
buf = bytearray(struct.pack("<I", len(hb)) + hb)
while len(buf) % 4:
    buf += b"\0"
for cs in cols:
    for a in cs:
        if sys.byteorder != "little":
            a.byteswap()
        buf += a.tobytes()
blob = b"EQT1" + gzip.compress(bytes(buf), 9, mtime=0)
open(out, "wb").write(blob)
print("symbols", len(syms), "candles", sum(x["c"] for x in syms), "range", lo_d, hi_d,
      "raw MB %.1f" % (len(buf) / 1e6), "file MB %.2f" % (len(blob) / 1e6))
