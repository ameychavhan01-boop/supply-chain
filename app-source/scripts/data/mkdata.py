"""Make one locked Data card (dataset) from Amey's Screener CSV exports.

Usage:
  python3 app-source/scripts/data/mkdata.py <folder with the CSVs> --id 2026-09 \
      --title "Nifty 500" --quarter "Sep 2026 quarter (Q2 FY27)" --date "1 Dec 2026"

- Joins every CSV in the folder by NSE Code (else BSE Code, else ISIN) into one table.
- Checks: every file has the same companies, no value disagrees between files, lists Screener columns still missing.
- Locks the table with the public key in lock.json -> app-source/datasets/<id>.bin
- Rewrites app-source/src/datasets.js (GENERATED: card list + public lock info, no company data).
The raw CSVs must NEVER be committed (the repository is public). Keep them only in Drive / on the iPad.
"""
import csv, glob, gzip, json, os, re, subprocess, sys, tempfile, argparse
HERE = os.path.dirname(os.path.abspath(__file__))
APP = os.path.dirname(os.path.dirname(HERE))
sys.path.insert(0, HERE)
from groups import TABS, ID_COLS, PCT_WORDS, NOT_PCT

ap = argparse.ArgumentParser()
ap.add_argument("folder"); ap.add_argument("--id", required=True); ap.add_argument("--title", default="Nifty 500")
ap.add_argument("--quarter", required=True); ap.add_argument("--date", required=True)
ap.add_argument("--order", type=int, default=20)
a = ap.parse_args()
if not re.fullmatch(r"[a-z0-9-]+", a.id): sys.exit("id: small letters, numbers and - only")

files = sorted(glob.glob(os.path.join(a.folder, "*.csv")))
if not files: sys.exit("no CSV files in " + a.folder)
rows, order, cols, keysets, clash = {}, [], [], [], []
def key(r):  # ISIN is on every Screener row (some companies have no NSE code)
    return (r.get("ISIN Code") or "").strip() or (r.get("NSE Code") or "").strip() or "BSE:" + (r.get("BSE Code") or "").strip()
# Price-based columns change during the day; parts downloaded hours apart may differ a little. Keep the first file's value.
PRICE_COLS = {"Current Price", "Market Capitalization", "Price to Earning", "Enterprise Value", "Price to Free Cash Flow", "EVEBITDA",
  "Price to book value", "Price to Sales", "PEG Ratio", "Dividend yield", "Earnings yield", "Price to Quarterly Earning", "Market Cap to Sales",
  "Market cap to quarterly profit", "Market Capt to Cash Flow", "Price to Cash Flow", "PB X PE", "Enterprise Value to EBIT", "Mkt Cap To Debt Cap",
  "Cash by market cap", "cash debt contingent liabilities by mcap", "52w Index", "Down from 52w high", "From 52w high", "Up from 52w low",
  "Return over 1day", "Return over 1week", "Volume", "High price", "Low price", "Debt Capacity"}
# put the file with the fewest columns first (the plain screen list) so price, P/E and market cap come from one moment
files.sort(key=lambda f: len(open(f, encoding="utf-8-sig").readline().split(",")))
price_diff = 0
for f in files:
    with open(f, encoding="utf-8-sig") as fh:
        rd = csv.DictReader(fh); ks = set()
        for c in rd.fieldnames:
            if c not in cols: cols.append(c)
        for r in rd:
            if not (r.get("Name") or "").strip(): continue
            k = key(r); ks.add(k)
            if k not in rows: rows[k] = {}; order.append(k)
            d = rows[k]
            for c, v in r.items():
                v = (v or "").strip()
                if c in d and d[c] != v and d[c] != "" and v != "":
                    if c in PRICE_COLS: price_diff += 1
                    else: clash.append((k, c, d[c], v, os.path.basename(f)))
                if c not in d or d[c] == "": d[c] = v
        keysets.append((os.path.basename(f), ks))
base = keysets[0][1]
allk = set().union(*[ks for _, ks in keysets])
for n, ks in keysets:
    if ks != allk: print("NOTE", n, "does not have:", [rows[k].get("Name") for k in sorted(allk - ks)])
if price_diff: print("NOTE %d price-based values differ slightly between parts (downloaded at different times); kept the first" % price_diff)
for c in clash[:20]: print("WARNING value differs:", c)
if clash: sys.exit("%d values disagree between files — download all parts at the same time" % len(clash))

low = {c.lower(): c for c in cols}
data_cols = [c for c in cols if c not in ID_COLS]
used, missing, groups = set(), [], []
for tab, parts in TABS:
    g = []
    for part, names in parts:
        idx = []
        for n in names:
            c = low.get(n.lower())
            if c is None: missing.append(n); continue
            idx.append(data_cols.index(c)); used.add(c)
        if idx: g.append([part, idx])
    if g: groups.append([tab, g])
other = [data_cols.index(c) for c in data_cols if c not in used]
if other: groups.append(["Other", [["All", other]]])
missing = sorted(set(missing))

def is_pct(c): return c not in NOT_PCT and any(w.lower() in c.lower() for w in PCT_WORDS)
def is_date(c): return "date" in c.lower()
MON = "Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec".split()
def val(c, v):
    if v == "": return None
    if is_date(c):
        m = re.fullmatch(r"(\d{4})(\d{2})(\.0+)?", v)
        return MON[int(m.group(2)) - 1] + " " + m.group(1) if m else v
    try:
        x = float(v); return int(x) if x == int(x) and abs(x) < 1e15 and "." not in v else x
    except ValueError: return v
out_rows = [[rows[k].get(c, "") for c in ID_COLS] + [val(c, rows[k].get(c, "")) for c in data_cols] for k in order]
empty = [c for i, c in enumerate(data_cols) if all(r[len(ID_COLS) + i] is None for r in out_rows)]
ds = {"v": 1, "id": a.id, "title": a.title, "quarter": a.quarter, "date": a.date, "id_cols": ID_COLS,
      "cols": [{"n": c, "u": ("%" if is_pct(c) else ""), "d": 1 if is_date(c) else 0} for c in data_cols],
      "groups": groups, "rows": out_rows, "empty": empty, "missing": missing}
raw = gzip.compress(json.dumps(ds, separators=(",", ":"), ensure_ascii=False).encode(), 9)
os.makedirs(os.path.join(APP, "datasets"), exist_ok=True)
outp = os.path.join(APP, "datasets", a.id + ".bin")
from dslist import lock_write
lock_write(raw, outp)

from dslist import update, lock_write
update({"id": a.id, "kind": "table", "order": a.order, "title": a.title, "quarter": a.quarter, "date": a.date, "file": "data/" + a.id + ".bin",
        "companies": len(out_rows), "columns": len(data_cols), "missing": len(missing)})
print("%s: %d companies, %d columns, %d Screener columns still missing, %d empty, %d KB locked" % (a.id, len(out_rows), len(data_cols), len(missing), len(empty), os.path.getsize(outp) // 1024))
if missing: print("Missing:", ", ".join(missing))
