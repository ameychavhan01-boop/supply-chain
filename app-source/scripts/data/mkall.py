"""Make the "All listed companies" Data card from Amey's full Screener export (every listed company, every column).

Usage:
  python3 app-source/scripts/data/mkall.py <folder with the CSVs> --id all-2026-12 \
      --quarter "Sep 2026 quarter (Q2 FY27)" --date "5 Dec 2026"

Makes TWO locked files (the repo is public — CSVs are NEVER committed):
  datasets/<id>.bin       light: name/codes/sector + the ~40 columns the calm list, Control centre and company page use
  datasets/<id>-full.bin  every Screener column (opened only when "All numbers" is tapped)
Checks (stops on any problem):
  - every CSV has exactly the same companies (by ISIN), no ISIN twice
  - no value disagrees between two files (price columns too: all parts must be one download moment)
  - every column on Screener's "Edit columns" page (groups.TABS) is present
  - every light value is the very same value as in the full file
Numbers are copied exactly as Screener gives them; nothing is calculated here.
"""
import csv, glob, gzip, json, os, re, sys, argparse
HERE = os.path.dirname(os.path.abspath(__file__)); APP = os.path.dirname(os.path.dirname(HERE))
sys.path.insert(0, HERE)
from groups import TABS, ID_COLS, PCT_WORDS, NOT_PCT
from sectors import SECTORS, _IG
from dslist import update, lock_write

ap = argparse.ArgumentParser()
ap.add_argument("folder"); ap.add_argument("--id", required=True)
ap.add_argument("--title", default="All listed companies")
ap.add_argument("--quarter", required=True); ap.add_argument("--date", required=True)
ap.add_argument("--order", type=int, default=1)
a = ap.parse_args()
if not re.fullmatch(r"[a-z0-9-]+", a.id): sys.exit("id: small letters, numbers and - only")

files = sorted(glob.glob(os.path.join(a.folder, "*.csv")))
if not files: sys.exit("no CSV files in " + a.folder)
rows, order, cols, sets, clash = {}, [], [], [], []
for f in files:
    with open(f, encoding="utf-8-sig") as fh:
        rd = csv.DictReader(fh); ks = []
        for c in rd.fieldnames:
            if c not in cols: cols.append(c)
        for r in rd:
            if not (r.get("Name") or "").strip(): continue
            k = (r.get("ISIN Code") or "").strip()
            if not k: sys.exit("a row has no ISIN in " + os.path.basename(f))
            ks.append(k)
            if k not in rows: rows[k] = {}; order.append(k)
            d = rows[k]
            for c, v in r.items():
                v = (v or "").strip()
                if c in d and d[c] != v: clash.append((d.get("Name"), c, d[c], v, os.path.basename(f)))
                d[c] = v
        if len(ks) != len(set(ks)): sys.exit("same ISIN twice in " + os.path.basename(f))
        sets.append((os.path.basename(f), set(ks)))
allk = set(order)
for n, ks in sets:
    if ks != allk: sys.exit("%s does not have the same companies (%d missing, %d extra)" % (n, len(allk - ks), len(ks - allk)))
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
missing = sorted(set(missing))
if missing: sys.exit("Screener columns missing: " + ", ".join(missing))
other = [data_cols.index(c) for c in data_cols if c not in used]
if other: groups.append(["Other", [["All", other]]])

def is_pct(c): return c not in NOT_PCT and any(w.lower() in c.lower() for w in PCT_WORDS)
def is_date(c): return "date" in c.lower()
MON = "Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec".split()
def val(c, v):
    if v == "": return None
    if is_date(c):
        m = re.fullmatch(r"(\d{4})(\d{2})(\.0+)?", v)
        return MON[int(m.group(2)) - 1] + " " + m.group(1) if m else v
    try:
        x = float(v)
    except ValueError:
        return v
    return int(x) if x == int(x) and abs(x) < 1e15 else x

order.sort(key=lambda k: rows[k].get("Name", "").lower())
SEC_NAME = {s["id"]: s["name"] for s in SECTORS}
def sector(ig):
    ig = (ig or "").strip()
    return "none" if not ig else _IG.get(ig.lower(), "other")

# ---------- full file: every column ----------
full_rows = [[rows[k].get(c, "") for c in ID_COLS] + [val(c, rows[k].get(c, "")) for c in data_cols] for k in order]
empty = [c for i, c in enumerate(data_cols) if all(r[len(ID_COLS) + i] is None for r in full_rows)]
full = {"v": 1, "id": a.id + "-full", "title": a.title, "quarter": a.quarter, "date": a.date, "id_cols": ID_COLS,
        "cols": [{"n": c, "u": ("%" if is_pct(c) else ""), "d": 1 if is_date(c) else 0} for c in data_cols],
        "groups": groups, "rows": full_rows, "empty": empty}

# ---------- light file: the columns the calm screens use (exact Screener names) ----------
LIGHT = ["Market Capitalization", "Current Price", "Sales", "Profit after tax", "OPM",
  "Return on capital employed", "Return on equity", "Average return on capital employed 5Years", "Average return on equity 5Years",
  "Sales growth 3Years", "Sales growth 5Years", "Profit growth 3Years", "Profit growth 5Years",
  "YOY Quarterly sales growth", "YOY Quarterly profit growth", "Sales latest quarter", "Net Profit latest quarter", "Last result date",
  "Price to Earning", "Industry PE", "Price to book value", "Dividend yield", "EVEBITDA", "Historical PE 5Years",
  "Debt", "Debt to equity", "Interest Coverage Ratio", "Current ratio", "Pledged percentage", "Piotroski score",
  "Promoter holding", "Change in promoter holding", "FII holding", "DII holding", "Public holding", "Number of Shareholders",
  "Return over 1year", "Return over 3years", "Return over 5years", "Is SME"]
for c in LIGHT:
    if c not in data_cols: sys.exit("light column not found: " + c)
li = [data_cols.index(c) for c in LIGHT]
off = len(ID_COLS)
light_rows = []
for r in full_rows:
    light_rows.append(r[:off] + [sector(r[4])] + [r[off + i] for i in li])
# check: light = full, value by value
for lr, fr in zip(light_rows, full_rows):
    assert lr[:off] == fr[:off]
    for j, i in enumerate(li): assert lr[off + 1 + j] == fr[off + i]
secs = [{"id": s["id"], "name": s["name"], "icon": s["icon"]} for s in SECTORS] + [{"id": "none", "name": "Not classified by Screener", "icon": "info"}]
light = {"v": 1, "id": a.id, "title": a.title, "quarter": a.quarter, "date": a.date, "id_cols": ID_COLS + ["sector"],
         "cols": [{"n": c, "u": ("%" if is_pct(c) else ""), "d": 1 if is_date(c) else 0} for c in LIGHT],
         "sectors": secs, "rows": light_rows, "ncols": len(data_cols)}

os.makedirs(os.path.join(APP, "datasets"), exist_ok=True)
outs = []
for obj, name in ((light, a.id), (full, a.id + "-full")):
    raw = gzip.compress(json.dumps(obj, separators=(",", ":"), ensure_ascii=False).encode(), 9)
    p = os.path.join(APP, "datasets", name + ".bin"); lock_write(raw, p); outs.append(os.path.getsize(p) // 1024)

nse = sum(1 for r in full_rows if r[2]); sme = sum(1 for r in light_rows if r[-1] == 1)
update({"id": a.id, "kind": "all", "order": a.order, "title": a.title, "quarter": a.quarter, "date": a.date,
        "file": "data/" + a.id + ".bin", "full": "data/" + a.id + "-full.bin",
        "companies": len(full_rows), "columns": len(data_cols), "nse": nse, "sme": sme})
print("%s: %d companies (%d on NSE, %d SME), %d columns (%d empty), light %d KB, full %d KB locked" %
      (a.id, len(full_rows), nse, sme, len(data_cols), len(empty), outs[0], outs[1]))
from collections import Counter
print("sectors:", Counter(SEC_NAME.get(r[off], r[off]) for r in light_rows).most_common())
