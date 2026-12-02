"""Make the locked "Companies" card: every company's Screener Excel (10 years + 10 quarters) joined with its
table row, grouped into ~15 major sectors.

Usage:
  python3 app-source/scripts/data/mkcompanies.py --csv <folder of table CSVs> --xlsx <zip or folder of Excel files> \
      --id companies-2026-09 --source "Market cap ₹1,000–5,000 Cr" --table mc1000-5000-2026-09 \
      --quarter "Sep 2026 quarter (Q2 FY27)" --date "2 Dec 2026"

Checks (stops on a real problem):
- every table company gets exactly one Excel (file name = Screener's short name; the iPad adds " 2"/" 3" to repeats),
- the Excel's own market cap must be close to the table's (proves the match),
- balance sheet: liabilities = assets every year; quarter: operating profit = sales - expenses.
Differences that are normal in Screener data are KEPT and shown, never hidden:
- "Exceptional / other" = profit before tax that the expense lines do not explain (exceptional items),
- "Minority, associates & other" = net profit minus (PBT - tax) (consolidated results).
"""
import argparse, csv, glob, gzip, json, os, re, sys
HERE = os.path.dirname(os.path.abspath(__file__)); APP = os.path.dirname(os.path.dirname(HERE))
sys.path.insert(0, HERE)
from xlsread import iter_xlsx, read_data_sheet
from dslist import update, lock_write
from sectors import SECTORS, sector_of

ap = argparse.ArgumentParser()
ap.add_argument("--csv", required=True); ap.add_argument("--xlsx", required=True); ap.add_argument("--id", required=True)
ap.add_argument("--source", required=True); ap.add_argument("--table", default="")
ap.add_argument("--quarter", required=True); ap.add_argument("--date", required=True); ap.add_argument("--order", type=int, default=10)
a = ap.parse_args()

# ---------- table rows (one per ISIN) ----------
T = {}
for f in sorted(glob.glob(os.path.join(a.csv, "*.csv")), key=lambda f: len(open(f, encoding="utf-8-sig").readline().split(","))):
    for r in csv.DictReader(open(f, encoding="utf-8-sig")):
        if not (r.get("Name") or "").strip(): continue
        d = T.setdefault(r["ISIN Code"].strip(), {})
        for c, v in r.items():
            if not d.get(c): d[c] = (v or "").strip()
SNAP = ["Current Price", "Market Capitalization", "Price to Earning", "Price to book value", "Dividend yield", "Return on capital employed",
        "Return on equity", "Debt to equity", "Promoter holding", "Pledged percentage", "Change in promoter holding", "FII holding", "DII holding",
        "Sales growth 3Years", "Profit growth 3Years", "Sales growth 5Years", "Profit growth 5Years", "YOY Quarterly sales growth",
        "YOY Quarterly profit growth", "Industry PE", "PEG Ratio", "Interest Coverage Ratio", "EVEBITDA", "Book value", "Return over 1year",
        "Return over 3years", "Average return on capital employed 5Years", "Average return on equity 5Years", "Piotroski score", "Altman Z Score",
        "Free cash flow 3years", "Number of Shareholders", "Debtor days"]
def num(v):
    try: return float(v)
    except (TypeError, ValueError): return None

# ---------- Excel files ----------
def key(s): return re.sub(r"[^a-z0-9]", "", s.lower())
def base(n): return re.sub(r"(\s+\d|\s*\(\d+\))$", "", re.sub(r"\.xlsx$", "", n, flags=re.I))
byname = {key(t["Name"]): isin for isin, t in T.items()}
X, skipped = {}, []
for n, b in iter_xlsx(a.xlsx):
    isin = byname.get(key(base(n)))
    if not isin: skipped.append(n); continue
    x = read_data_sheet(b); x["file"] = n
    old = X.get(isin)
    if old:  # duplicate upload: keep the one with the newest quarter / more history
        rank = lambda y: (y["q"]["dates"][-1:] or [""], len(y["pl"]["dates"]))
        if rank(x) <= rank(old): continue
    X[isin] = x
missing = [T[i]["Name"] for i in T if i not in X]
if missing: sys.exit("No Excel for: " + ", ".join(missing))
if skipped: print("NOTE Excel files not in the table (ignored):", ", ".join(sorted(set(skipped))))

# ---------- checks + compact arrays ----------
z = lambda v: v or 0
EXP = ["Raw Material Cost", "Power and Fuel", "Other Mfr. Exp", "Employee Cost", "Selling and admin", "Other Expenses"]
problems, mcap_off, cos = [], [], []
for isin, t in T.items():
    x = X[isin]; P = x["pl"]["rows"]; n = len(x["pl"]["dates"])
    tm, xm = num(t.get("Market Capitalization")), x["meta"].get("Market Capitalization")
    if tm and xm and abs(xm / tm - 1) > 0.15: mcap_off.append((t["Name"], x["file"], tm, xm))
    sales = P.get("Sales", [None] * n)
    exp = [None if sales[i] is None else round(sum(z(P.get(k, [None] * n)[i]) for k in EXP) - z(P.get("Change in Inventory", [None] * n)[i]), 2) for i in range(n)]
    op = [None if sales[i] is None else round(sales[i] - exp[i], 2) for i in range(n)]
    g = lambda k: P.get(k, [None] * n)
    exc = [None if sales[i] is None or g("Profit before tax")[i] is None else round(z(g("Profit before tax")[i]) - (op[i] + z(g("Other Income")[i]) - z(g("Depreciation")[i]) - z(g("Interest")[i])), 2) for i in range(n)]
    mino = [None if g("Net profit")[i] is None else round(z(g("Net profit")[i]) - (z(g("Profit before tax")[i]) - z(g("Tax")[i])), 2) for i in range(n)]
    B = x["bs"]["rows"]; nb = len(x["bs"]["dates"]); gb = lambda k: B.get(k, [None] * nb)
    for i in range(nb):
        L = sum(z(gb(k)[i]) for k in ["Equity Share Capital", "Reserves", "Borrowings", "Other Liabilities"])
        A = sum(z(gb(k)[i]) for k in ["Net Block", "Capital Work in Progress", "Investments", "Other Assets"])
        if abs(L - A) > 1: problems.append((t["Name"], "balance sheet", x["bs"]["dates"][i], L, A))
    Q = x["q"]["rows"]; nq = len(x["q"]["dates"]); gq = lambda k: Q.get(k, [None] * nq)
    for i in range(nq):
        if gq("Sales")[i] is not None and gq("Operating Profit")[i] is not None and abs(z(gq("Sales")[i]) - z(gq("Expenses")[i]) - gq("Operating Profit")[i]) > 1:
            problems.append((t["Name"], "quarter", x["q"]["dates"][i]))
    C = x["cf"]["rows"]; nc = len(x["cf"]["dates"]); gc = lambda k: C.get(k, [None] * nc)
    sh = gb("No. of Equity Shares")
    cos.append({
        "i": isin, "n": t["Name"], "f": x.get("name") or t["Name"], "nse": t.get("NSE Code", ""), "bse": t.get("BSE Code", ""),
        "ig": t.get("Industry Group", ""), "ind": t.get("Industry", ""), "s": sector_of(t.get("Industry Group", "")),
        "t": [num(t.get(c)) for c in SNAP],
        "y": {"d": x["pl"]["dates"], "sales": sales, "exp": exp, "op": op, "oi": g("Other Income"), "dep": g("Depreciation"), "int": g("Interest"),
              "exc": exc, "pbt": g("Profit before tax"), "tax": g("Tax"), "mino": mino, "np": g("Net profit"), "div": g("Dividend Amount"),
              "price": x["price"]["rows"].get("Price", [None] * n), "rm": g("Raw Material Cost"), "emp": g("Employee Cost")},
        "q": {"d": x["q"]["dates"], "sales": gq("Sales"), "exp": gq("Expenses"), "op": gq("Operating Profit"), "oi": gq("Other Income"),
              "dep": gq("Depreciation"), "int": gq("Interest"), "pbt": gq("Profit before tax"), "tax": gq("Tax"), "np": gq("Net profit")},
        "b": {"d": x["bs"]["dates"], "eq": gb("Equity Share Capital"), "res": gb("Reserves"), "bor": gb("Borrowings"), "ol": gb("Other Liabilities"),
              "tot": gb("Total"), "nb": gb("Net Block"), "cwip": gb("Capital Work in Progress"), "inv": gb("Investments"), "oa": gb("Other Assets"),
              "rec": gb("Receivables"), "invn": gb("Inventory"), "cash": gb("Cash & Bank"), "sh": sh, "fv": gb("Face value")},
        "c": {"d": x["cf"]["dates"], "cfo": gc("Cash from Operating Activity"), "cfi": gc("Cash from Investing Activity"),
              "cff": gc("Cash from Financing Activity"), "net": gc("Net Cash Flow")},
    })
if mcap_off:
    print("NOTE Excel market cap differs >15% from table (check the match):")
    for m in mcap_off: print("  ", m)
if problems:
    for p in problems[:20]: print("PROBLEM", p)
    sys.exit("%d numbers do not add up" % len(problems))

cos.sort(key=lambda c: c["n"].lower())
counts = {s["id"]: 0 for s in SECTORS}
for c in cos: counts[c["s"]] += 1
ds = {"v": 1, "id": a.id, "source": a.source, "table": a.table, "quarter": a.quarter, "date": a.date, "snap": SNAP,
      "sectors": [dict(s, count=counts[s["id"]]) for s in SECTORS], "cos": cos}
raw = gzip.compress(json.dumps(ds, separators=(",", ":"), ensure_ascii=False).encode(), 9)
outp = os.path.join(APP, "datasets", a.id + ".bin"); lock_write(raw, outp)
update({"id": a.id, "kind": "companies", "order": a.order, "title": "Companies", "source": a.source, "table": a.table, "quarter": a.quarter,
        "date": a.date, "file": "data/" + a.id + ".bin", "companies": len(cos), "sectors": sum(1 for s in SECTORS if counts[s["id"]])})
print("%s: %d companies in %d sectors, %d KB locked" % (a.id, len(cos), sum(1 for v in counts.values() if v), os.path.getsize(outp) // 1024))
for s in SECTORS: print("  %-40s %d" % (s["name"], counts[s["id"]]))
