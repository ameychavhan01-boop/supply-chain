"""Multibagger Hunt report — scores every company of a Companies card and writes the locked "Reports" card.

Usage:
  python3 app-source/scripts/data/mkreport.py --csv <table CSVs> --xlsx <zip/folder of Screener Excel> \
      --id report-mbh-2026-12 --companies companies-2026-09 --date "2 Dec 2026"

Method (also shown inside the app):
 1. Remove "dirty" companies with hard rules (losses, pledge, no cash, heavy debt, weak interest cover,
    profit mostly from other income, shrinking business, poor ROCE). Banks/NBFCs have their own rules.
 2. Companies with < 3 years of annual results go to a separate "Too new to judge" list.
 3. Score the rest 0-100 on 5 pillars. Each measure is a percentile rank against ALL companies of the
    same type in this list (non-financial vs financial), so 80 = better than 80% of them.
 4. Pick every company with total >= PASS and Growth & Quality both above the middle. No count limit.
Every number in the text comes from Screener's table or Excel; growth over years is calculated (CAGR).
"""
import argparse, csv, glob, gzip, json, math, os, re, sys
HERE = os.path.dirname(os.path.abspath(__file__)); APP = os.path.dirname(os.path.dirname(HERE))
sys.path.insert(0, HERE)
from xlsread import iter_xlsx, read_data_sheet
from dslist import update, lock_write
from sectors import SECTORS, sector_of

ap = argparse.ArgumentParser()
ap.add_argument("--csv", required=True); ap.add_argument("--xlsx", required=True); ap.add_argument("--id", required=True)
ap.add_argument("--companies", required=True); ap.add_argument("--date", required=True)
ap.add_argument("--pass-score", type=float, default=None); ap.add_argument("--dump", default="")
a = ap.parse_args()

# ---------------- load ----------------
T = {}
for f in sorted(glob.glob(os.path.join(a.csv, "*.csv")), key=lambda f: len(open(f, encoding="utf-8-sig").readline().split(","))):
    for r in csv.DictReader(open(f, encoding="utf-8-sig")):
        if not (r.get("Name") or "").strip(): continue
        d = T.setdefault(r["ISIN Code"].strip(), {})
        for c, v in r.items():
            if not d.get(c): d[c] = (v or "").strip()
def key(s): return re.sub(r"[^a-z0-9]", "", s.lower())
def base(n): return re.sub(r"(\s+\d|\s*\(\d+\))$", "", re.sub(r"\.xlsx$", "", n, flags=re.I))
byname = {key(t["Name"]): i for i, t in T.items()}; X = {}
for n, b in iter_xlsx(a.xlsx):
    i = byname.get(key(base(n)))
    if not i: continue
    x = read_data_sheet(b)
    if i in X and (X[i]["q"]["dates"][-1:] or [""], len(X[i]["pl"]["dates"])) >= (x["q"]["dates"][-1:] or [""], len(x["pl"]["dates"])): continue
    X[i] = x
assert len(X) == len(T), "every company needs its Excel"

def num(v):
    try: return float(v)
    except (TypeError, ValueError): return None
def ok(v): return isinstance(v, (int, float)) and math.isfinite(v)
def cagr(arr, n):
    arr = [v for v in arr]; L = len(arr) - 1; s = L - n
    if s < 0 or not ok(arr[s]) or not ok(arr[L]) or arr[s] <= 0 or arr[L] <= 0: return None
    return (math.pow(arr[L] / arr[s], 1 / n) - 1) * 100
def ssum(xs): xs = [x for x in xs if ok(x)]; return sum(xs) if xs else None
def cr(v): return ("−₹" if v < 0 else "₹") + f"{abs(v):,.0f} Cr"
def p(v, d=0): return f"{v:.{d}f}%"

# ---------------- metrics ----------------
M = {}
for i, t in T.items():
    x = X[i]; P = x["pl"]["rows"]; yd = x["pl"]["dates"]; n = len(yd)
    g = lambda k: P.get(k, [None] * n)
    sales, npf, pbt, intr, oi = g("Sales"), g("Net profit"), g("Profit before tax"), g("Interest"), g("Other Income")
    exp = [None if sales[k] is None else sum((g(c)[k] or 0) for c in ["Raw Material Cost", "Power and Fuel", "Other Mfr. Exp", "Employee Cost", "Selling and admin", "Other Expenses"]) - (g("Change in Inventory")[k] or 0) for k in range(n)]
    op = [None if sales[k] is None else sales[k] - exp[k] for k in range(n)]
    Q = x["q"]["rows"]; nq = len(x["q"]["dates"]); gq = lambda k: Q.get(k, [None] * nq)
    qs, qn, qo, qoi, qp = gq("Sales"), gq("Net profit"), gq("Operating Profit"), gq("Other Income"), gq("Profit before tax")
    B = x["bs"]["rows"]; bd = x["bs"]["dates"]; nb = len(bd); gb = lambda k: B.get(k, [None] * nb)
    C = x["cf"]["rows"]; cd = x["cf"]["dates"]; gc = lambda k: C.get(k, [None] * len(cd))
    m = {"i": i, "n": t["Name"], "f": x.get("name") or t["Name"], "nse": t.get("NSE Code", ""), "bse": t.get("BSE Code", ""),
         "ig": t.get("Industry Group", ""), "ind": t.get("Industry", ""), "s": sector_of(t.get("Industry Group", "")), "yd": yd}
    m["fin"] = m["s"] == "fin"
    m["yrs"] = sum(1 for v in sales if ok(v))
    for k, c in [("mcap", "Market Capitalization"), ("price", "Current Price"), ("pe", "Price to Earning"), ("ipe", "Industry PE"), ("hpe5", "Historical PE 5Years"),
                 ("pb", "Price to book value"), ("roce", "Return on capital employed"), ("roce3", "Average return on capital employed 3Years"),
                 ("roe", "Return on equity"), ("roe3", "Average return on equity 3Years"), ("roa", "Return on assets"), ("de", "Debt to equity"),
                 ("icov", "Interest Coverage Ratio"), ("prom", "Promoter holding"), ("pledge", "Pledged percentage"), ("dprom3", "Change in promoter holding 3Years"),
                 ("fii", "FII holding"), ("dii", "DII holding"), ("dfii3", "Change in FII holding 3Years"), ("down52", "Down from 52w high"),
                 ("ret1y", "Return over 1year"), ("tv", "Traded value 1month average"), ("qsg", "YOY Quarterly sales growth"), ("qpg", "YOY Quarterly profit growth"),
                 ("evebitda", "EVEBITDA"), ("sg3t", "Sales growth 3Years"), ("pg3t", "Profit growth 3Years"), ("ddays", "Debtor days")]:
        m[k] = num(t.get(c))
    m["sales"], m["np"], m["op"] = sales, npf, op
    m["sg3"], m["sg5"], m["pg3"], m["pg5"] = cagr(sales, 3), cagr(sales, 5), cagr(npf, 3), cagr(npf, 5)
    m["s_first"], m["s_last"] = (next((v for v in sales if ok(v)), None), sales[-1] if n else None)
    # last 12 months vs the 12 months before (needs 8 quarters)
    if nq >= 8 and all(ok(v) for v in qs[-8:]):
        a4, b4 = sum(qs[-4:]), sum(qs[-8:-4]); m["ttm_s"], m["ttm_s0"] = a4, b4; m["ttm_sg"] = 100 * (a4 / b4 - 1) if b4 > 0 else None
        an, bn = ssum(qn[-4:]), ssum(qn[-8:-4]); m["ttm_np"], m["ttm_np0"] = an, bn; m["ttm_pg"] = 100 * (an / bn - 1) if ok(an) and ok(bn) and bn > 0 else None
        ao = ssum(qo[-4:]); m["ttm_opm"] = 100 * ao / a4 if ok(ao) and a4 > 0 else None
        aoi, apbt = ssum(qoi[-4:]), ssum(qp[-4:]); m["oi_share"] = 100 * aoi / apbt if ok(aoi) and ok(apbt) and apbt > 0 else None; m["ttm_pbt"] = apbt
    else:
        for k in ["ttm_s", "ttm_s0", "ttm_sg", "ttm_np", "ttm_np0", "ttm_pg", "ttm_opm", "oi_share", "ttm_pbt"]: m[k] = None
        if nq >= 4: m["ttm_np"] = ssum(qn[-4:]); m["ttm_pbt"] = ssum(qp[-4:])
    m["nq"], m["qd"] = nq, x["q"]["dates"]
    # margins & ROCE history (formulas match Screener's sheet)
    opm = [100 * op[k] / sales[k] if ok(op[k]) and ok(sales[k]) and sales[k] > 0 else None for k in range(n)]
    m["opm_y"] = opm[-1] if n else None
    prev = [v for v in opm[max(0, n - 4):n - 1] if ok(v)]; m["opm_prev3"] = sum(prev) / len(prev) if prev else None
    cur_opm = m["ttm_opm"] if ok(m["ttm_opm"]) else m["opm_y"]
    m["opm_trend"] = cur_opm - m["opm_prev3"] if ok(cur_opm) and ok(m["opm_prev3"]) else None; m["opm_now"] = cur_opm
    bi = {d: k for k, d in enumerate(bd)}
    def ce(d):
        k = bi.get(d); return None if k is None or gb("Equity Share Capital")[k] is None else (gb("Equity Share Capital")[k] or 0) + (gb("Reserves")[k] or 0) + (gb("Borrowings")[k] or 0)
    roce = []
    for k in range(n):
        e = (pbt[k] + (intr[k] or 0)) if ok(pbt[k]) else None; c1, c0 = ce(yd[k]), ce(yd[k - 1]) if k else None
        roce.append(100 * e / ((c1 + c0) / 2) if ok(e) and ok(c1) and ok(c0) and c1 + c0 > 0 else None)
    m["roce_hist"] = roce
    rp = [v for v in roce[max(0, n - 4):n - 1] if ok(v)]; m["roce_trend"] = roce[-1] - sum(rp) / len(rp) if n and ok(roce[-1]) and rp else None
    m["roce_calc"] = roce[-1] if n else None; m["roce_calc_old"] = next((v for v in roce if ok(v)), None)
    # cash conversion over last 5 years
    cf, nn = 0, 0; npsum = 0
    for k, d in enumerate(cd):
        if d in yd[-5:]:
            j = yd.index(d)
            if ok(gc("Cash from Operating Activity")[k]) and ok(npf[j]): cf += gc("Cash from Operating Activity")[k]; npsum += npf[j]; nn += 1
    m["cfo5"], m["np5"], m["cfo_n"] = (cf, npsum, nn) if nn else (None, None, 0)
    m["conv"] = cf / npsum if nn >= 3 and npsum > 0 else None
    bor = gb("Borrowings"); m["bor_now"] = bor[-1] if nb else None; m["bor_3"] = bor[-4] if nb >= 4 else None
    m["cwip"] = gb("Capital Work in Progress")[-1] if nb else None; m["nblock"] = gb("Net Block")[-1] if nb else None
    rec = gb("Receivables")
    m["dd_now"] = 365 * rec[-1] / sales[-1] if nb and n and ok(rec[-1]) and ok(sales[-1]) and sales[-1] > 0 else None
    m["dd_3"] = 365 * rec[-4] / sales[-4] if nb >= 4 and n >= 4 and ok(rec[-4]) and ok(sales[-4]) and sales[-4] > 0 and bd[-4] == yd[-4] else None
    up = [k for k in range(max(1, n - 5), n) if ok(sales[k]) and ok(sales[k - 1])]
    m["up_years"], m["up_of"] = sum(1 for k in up if sales[k] > sales[k - 1]), len(up)
    m["loss_years5"] = sum(1 for v in npf[-5:] if ok(v) and v <= 0)
    early = [v for v in sales[:-4] if ok(v)]
    m["low_base"] = (sales[-4], yd[-4]) if n >= 5 and ok(sales[-4]) and early and sales[-4] < 0.5 * max(early) else None
    gr = [v for v in [m["pg3"], m["ttm_pg"]] if ok(v)]; growth = sum(gr) / len(gr) if gr else None
    m["peg"] = m["pe"] / min(growth, 80) if ok(m["pe"]) and m["pe"] > 0 and ok(growth) and growth > 0 else None; m["peg_g"] = growth
    m["pe_ind"] = m["pe"] / m["ipe"] if ok(m["pe"]) and m["pe"] > 0 and ok(m["ipe"]) and m["ipe"] > 0 else None
    m["pe_hist"] = m["pe"] / m["hpe5"] if ok(m["pe"]) and m["pe"] > 0 and ok(m["hpe5"]) and m["hpe5"] > 0 else None
    m["inst"] = (m["fii"] or 0) + (m["dii"] or 0) if ok(m["fii"]) or ok(m["dii"]) else None
    m["pb_roe"] = m["pb"] / m["roe"] if ok(m["pb"]) and ok(m["roe"]) and m["roe"] > 0 else None
    M[i] = m

# ---------------- 1. hard rules ----------------
def removal(m):
    r = []
    last_np = next((v for v in reversed(m["np"]) if ok(v)), None)
    if not ok(last_np) or last_np <= 0: r.append("Loss in the latest year")
    if ok(m.get("ttm_np")) and m["ttm_np"] <= 0: r.append("Loss in the last 12 months")
    if ok(m["pledge"]) and m["pledge"] > 25: r.append("Promoters pledged %.0f%% of their shares" % m["pledge"])
    if m["fin"]:
        if ok(m["roe"]) and m["roe"] < 8: r.append("ROE only %.1f%%" % m["roe"])
        return r
    if m["cfo_n"] >= 3 and ok(m["cfo5"]) and m["cfo5"] <= 0: r.append("No operating cash in %d years (%s) despite profits" % (m["cfo_n"], cr(m["cfo5"])))
    if ok(m["de"]) and m["de"] > 1.5: r.append("High debt: %.2f× equity" % m["de"])
    if ok(m["icov"]) and m["icov"] < 2: r.append("Weak interest cover: %.1f×" % m["icov"])
    if ok(m["oi_share"]) and m["oi_share"] > 50: r.append("%.0f%% of profit before tax is other income" % m["oi_share"])
    if ok(m["ttm_sg"]) and m["ttm_sg"] < 0 and (not ok(m["sg3"]) or m["sg3"] < 5): r.append("Sales shrinking")
    if ok(m["roce"]) and m["roce"] < 8 and (not ok(m["roce3"]) or m["roce3"] < 8): r.append("ROCE only %.1f%%" % m["roce"])
    return r

# ---------------- 2/3. scoring ----------------
def pct_rank(vals, v, higher=True):
    xs = sorted(x for x in vals if ok(x))
    if not ok(v) or not xs: return None
    import bisect
    lo, hi = bisect.bisect_left(xs, v), bisect.bisect_right(xs, v)
    r = (lo + hi) / 2 / len(xs)
    return r if higher else 1 - r
NONFIN = [
 ("Growth", 35, [("sg3", 8, True, "Sales growth, 3-yr CAGR"), ("ttm_sg", 8, True, "Sales growth, last 12 months"), ("qsg", 5, True, "Sales growth, latest quarter (YoY)"),
                 ("pg3", 6, True, "Profit growth, 3-yr CAGR"), ("ttm_pg", 8, True, "Profit growth, last 12 months")]),
 ("Quality", 25, [("roce", 10, True, "ROCE (Screener, latest)"), ("roce3", 5, True, "ROCE, 3-yr average"), ("roce_trend", 5, True, "ROCE trend vs 3 yrs before"), ("opm_trend", 5, True, "Margin trend vs 3 yrs before")]),
 ("Cash & safety", 15, [("conv", 8, True, "Operating cash ÷ net profit, 5 yrs"), ("de", 4, False, "Debt ÷ equity (lower is better)"), ("icov", 3, True, "Interest cover")]),
 ("Value", 15, [("peg", 7, False, "P/E ÷ growth (PEG, lower is better)"), ("pe_ind", 4, False, "P/E vs industry P/E (lower is better)"), ("pe_hist", 4, False, "P/E vs own 5-yr average (lower is better)")]),
 ("Ownership & price", 10, [("prom", 3, True, "Promoter holding"), ("inst", 3, False, "FII + DII holding (lower = undiscovered)"), ("down52", 2, False, "Distance below 52-week high"), ("dprom3", 2, True, "Promoter holding change, 3 yrs")]),
]
FIN = [
 ("Growth", 35, [("sg3", 8, True, "Revenue growth, 3-yr CAGR"), ("ttm_sg", 8, True, "Revenue growth, last 12 months"), ("pg3", 8, True, "Profit growth, 3-yr CAGR"),
                 ("ttm_pg", 8, True, "Profit growth, last 12 months"), ("qpg", 3, True, "Profit growth, latest quarter (YoY)")]),
 ("Quality", 30, [("roe", 12, True, "ROE (Screener, latest)"), ("roe3", 10, True, "ROE, 3-yr average"), ("roa", 8, True, "ROA (Screener)")]),
 ("Value", 20, [("pb_roe", 10, False, "Price/book ÷ ROE (lower is better)"), ("peg", 6, False, "PEG (lower is better)"), ("pe_ind", 4, False, "P/E vs industry (lower is better)")]),
 ("Ownership & price", 15, [("prom", 5, True, "Promoter holding"), ("inst", 5, False, "FII + DII holding (lower = undiscovered)"), ("down52", 5, False, "Distance below 52-week high")]),
]
MISSING = 0.35  # a missing measure counts below the middle — never a free pass
for fin, SCH in [(False, NONFIN), (True, FIN)]:
    grp = [m for m in M.values() if m["fin"] == fin]
    for m in grp:
        tot, pil = 0, []
        for name, w, items in SCH:
            s, its = 0, []
            for k, wt, hi, lab in items:
                r = pct_rank([o[k] for o in grp], m[k], hi); used = MISSING if r is None else r
                s += used * wt; its.append({"k": k, "l": lab, "r": None if r is None else round(r * 100), "w": wt})
            sc = s / w; pil.append({"n": name, "w": w, "s": round(sc * 100), "items": its}); tot += s
        m["score"] = round(tot, 1); m["pillars"] = pil

for m in M.values():
    m["out"] = removal(m)
    m["new"] = m["yrs"] < 3
    pg = {x["n"]: x["s"] for x in m["pillars"]}
    m["pg"] = pg

# ---------------- 4. pick ----------------
clean = [m for m in M.values() if not m["out"] and not m["new"]]
PASS = a.pass_score
if PASS is None:
    for t in range(80, 40, -1):  # report the natural cut: every clean company that is clearly above the pack
        if sum(1 for m in clean if m["score"] >= t and m["pg"]["Growth"] >= 50 and m["pg"]["Quality"] >= 50) >= 50: PASS = t; break
picks = sorted([m for m in clean if m["score"] >= PASS and m["pg"]["Growth"] >= 50 and m["pg"]["Quality"] >= 50], key=lambda m: -m["score"])
print("PASS", PASS, "picks", len(picks))

# ---------------- words (all from numbers) ----------------
def flags(m):
    f = []
    if ok(m["pledge"]) and m["pledge"] > 0: f.append("Promoters have pledged %.1f%% of their shares." % m["pledge"])
    if ok(m["dprom3"]) and m["dprom3"] <= -5: f.append("Promoter holding fell %.1f points in 3 years." % -m["dprom3"])
    if not m["fin"] and ok(m["conv"]) and m["conv"] < 0.6: f.append("Only %.0f%% of 5-year profit came in as operating cash (%s vs %s)." % (100 * m["conv"], cr(m["cfo5"]), cr(m["np5"])))
    if not m["fin"] and ok(m["dd_now"]) and ok(m["dd_3"]) and m["dd_now"] > m["dd_3"] * 1.3 and m["dd_now"] > 60: f.append("Customers are paying slower: %.0f debtor days vs %.0f three years ago." % (m["dd_now"], m["dd_3"]))
    if not m["fin"] and ok(m["bor_now"]) and ok(m["bor_3"]) and m["bor_now"] > max(2 * m["bor_3"], m["bor_3"] + 50): f.append("Borrowings rose from %s to %s in 3 years." % (cr(m["bor_3"]), cr(m["bor_now"])))
    if ok(m["oi_share"]) and m["oi_share"] > 25: f.append("%.0f%% of last-12-month profit before tax is other income (not core business)." % m["oi_share"])
    if ok(m["pe_ind"]) and m["pe_ind"] > 1.5: f.append("P/E %.1f is %.1f× the industry P/E of %.1f — the price already expects a lot." % (m["pe"], m["pe_ind"], m["ipe"]))
    if ok(m["pe_hist"]) and m["pe_hist"] > 1.5: f.append("P/E is %.1f× its own 5-year average." % m["pe_hist"])
    if ok(m["tv"]) and m["tv"] < 1: f.append("Low trading: about ₹%.2f Cr traded per day (1-month average) — harder to buy and sell." % m["tv"])
    if ok(m["qpg"]) and m["qpg"] < -20: f.append("Latest quarter profit fell %.0f%% vs the same quarter last year." % -m["qpg"])
    if ok(m["opm_trend"]) and m["opm_trend"] < -3: f.append("Operating margin is %.1f points below its 3-year average." % -m["opm_trend"])
    if ok(m["down52"]) and m["down52"] > 40: f.append("Price is %.0f%% below its 52-week high — find out why." % m["down52"])
    if m["yrs"] < 5: f.append("Only %d years of annual results — short track record." % m["yrs"])
    if m["low_base"]: f.append("The 3-year growth starts from an unusually low year (sales %s in %s), so the %% looks bigger than the real trend." % (cr(m["low_base"][0]), m["low_base"][1]))
    if m["nq"] < 8: f.append("Only %d quarterly results available (may report half-yearly) — last-12-month growth could not be checked." % m["nq"])
    if m["loss_years5"]: f.append("Had %d loss year(s) in the last 5." % m["loss_years5"])
    return f
def strengths(m):
    s = []
    if ok(m["s_first"]) and ok(m["s_last"]) and m["s_first"] > 0 and m["yrs"] >= 4:
        s.append("Sales grew %.1f× in %d years: %s (%s) → %s (%s)." % (m["s_last"] / m["s_first"], m["yrs"] - 1, cr(m["s_first"]), m["yd"][-m["yrs"]], cr(m["s_last"]), m["yd"][-1]))
    g = [("3-yr sales CAGR %s" % p(m["sg3"])) if ok(m["sg3"]) else None, ("3-yr profit CAGR %s" % p(m["pg3"])) if ok(m["pg3"]) else None]
    if any(g): s.append("Growth: " + ", ".join(x for x in g if x) + ".")
    if ok(m["ttm_sg"]):
        s.append("Last 12 months: sales %s (%s → %s)%s." % (("+" if m["ttm_sg"] >= 0 else "") + p(m["ttm_sg"]), cr(m["ttm_s0"]), cr(m["ttm_s"]), (", net profit " + ("+" if m["ttm_pg"] >= 0 else "") + p(m["ttm_pg"])) if ok(m["ttm_pg"]) else ""))
    if m["fin"]:
        if ok(m["roe"]): s.append("ROE %s (3-yr average %s)%s." % (p(m["roe"], 1), p(m["roe3"], 1) if ok(m["roe3"]) else "–", (", ROA " + p(m["roa"], 1)) if ok(m["roa"]) else ""))
    else:
        if ok(m["roce"]): s.append("ROCE %s (3-yr average %s)%s." % (p(m["roce"], 1), p(m["roce3"], 1) if ok(m["roce3"]) else "–", ("; up from %s in %s" % (p(m["roce_calc_old"], 0), m["yd"][next(k for k, v in enumerate(m["roce_hist"]) if ok(v))])) if ok(m["roce_calc_old"]) and ok(m["roce_calc"]) and m["roce_calc"] > m["roce_calc_old"] + 5 else ""))
        if ok(m["opm_trend"]) and m["opm_trend"] >= 2: s.append("Operating margin widened to %s from a %s average in the 3 years before." % (p(m["opm_now"], 1), p(m["opm_prev3"], 1)))
        if ok(m["conv"]) and m["conv"] >= 0.8: s.append("Profit is real cash: operating cash %s vs net profit %s over the last %d years (%.0f%%)." % (cr(m["cfo5"]), cr(m["np5"]), m["cfo_n"], 100 * m["conv"]))
        if ok(m["de"]) and m["de"] <= 0.3: s.append("Low debt: %.2f× equity." % m["de"])
    if ok(m["peg"]) and m["peg"] <= 1 and (not ok(m["pe_ind"]) or m["pe_ind"] <= 1.5): s.append("Price looks reasonable for its growth: P/E %.1f vs ~%.0f%% profit growth (PEG %.2f)." % (m["pe"], m["peg_g"], m["peg"]))
    elif ok(m["pe_ind"]) and m["pe_ind"] < 0.9: s.append("P/E %.1f is below the industry's %.1f." % (m["pe"], m["ipe"]))
    if ok(m["inst"]) and m["inst"] < 5: s.append("Little-known: FIIs + DIIs own only %s." % p(m["inst"], 1))
    if ok(m["prom"]) and m["prom"] >= 50 and (not ok(m["pledge"]) or m["pledge"] == 0): s.append("Promoters own %s with no pledge." % p(m["prom"], 1))
    return s
def verify(m):
    if m["fin"]:
        v = ["How the money is made: lending, broking, fund management, or gains on selling investments? Income from investment gains swings with the market.",
             "For lenders: loan-book growth, bad loans (gross & net NPA), cost of funds and capital adequacy.", "Management's growth guidance for the next 2 years."]
        if ok(m["ttm_sg"]) and ok(m["sg3"]) and m["ttm_sg"] > m["sg3"] + 15: v.append("Is the jump in the last 12 months (revenue %s) repeatable?" % ("+" + p(m["ttm_sg"])))
        v.append("Related-party deals, auditor's remarks and contingent liabilities in the annual report.")
        return v
    v = ["Order book / demand outlook and management's growth guidance for the next 2 years.", "Who the main customers are and how much of sales the top 5 make up."]
    if ok(m["cwip"]) and ok(m["nblock"]) and m["nblock"] > 0 and m["cwip"] > 0.3 * m["nblock"]: v.append("Capital work in progress is %s (vs %s of running fixed assets): what is being built, when it starts, and how much sales it adds." % (cr(m["cwip"]), cr(m["nblock"])))
    if ok(m["ttm_sg"]) and ok(m["sg3"]) and m["ttm_sg"] > m["sg3"] + 15: v.append("Is the jump in the last 12 months (sales %s) repeatable, or a one-off order?" % ("+" + p(m["ttm_sg"])))
    if ok(m["opm_trend"]) and m["opm_trend"] >= 4: v.append("Why margins rose — price hikes, product mix, cheaper raw material? Can they last?")
    if not m["fin"] and ok(m["conv"]) and m["conv"] < 0.8: v.append("Why operating cash is below profit — inventory or customer dues building up?")
    if ok(m["oi_share"]) and m["oi_share"] > 15: v.append("What the other income is (treasury, one-off gains)?")
    v.append("Related-party deals, auditor's remarks and contingent liabilities in the annual report.")
    return v
def conf(m, fl):
    if ok(m["tv"]) and m["tv"] < 0.25: return "Low"
    if m["low_base"] and m["yrs"] >= 7 and len(fl) <= 2: return "Medium"
    if m["yrs"] >= 7 and m["up_of"] and m["up_years"] >= m["up_of"] - 1 and (m["fin"] or (ok(m["conv"]) and m["conv"] >= 0.7)) and len(fl) <= 1: return "High"
    if m["yrs"] < 5 or len(fl) >= 3 or (not m["fin"] and ok(m["conv"]) and m["conv"] < 0.5): return "Low"
    return "Medium"
def story(m):
    bits = []
    if ok(m["sg3"]): bits.append("sales compounding %s a year" % p(m["sg3"]))
    if m["fin"] and ok(m["roe"]): bits.append("ROE %s" % p(m["roe"]))
    elif ok(m["roce"]): bits.append("ROCE %s" % p(m["roce"]))
    if ok(m["ttm_pg"]): bits.append("profit %s in the last 12 months" % (("+" if m["ttm_pg"] >= 0 else "") + p(m["ttm_pg"])))
    if ok(m["pe"]): bits.append("P/E %.1f" % m["pe"])
    return (m["ind"] or m["ig"]) + ": " + ", ".join(bits) + "."

KEYS = ["mcap", "price", "pe", "ipe", "peg", "roce", "roce3", "roe", "roa", "de", "conv", "sg3", "pg3", "ttm_sg", "ttm_pg", "qsg", "qpg", "opm_now", "prom", "pledge", "inst", "down52", "ret1y", "tv"]
def card(m, rank=None):
    fl = flags(m)
    return {"rank": rank, "i": m["i"], "n": m["n"], "f": m["f"], "nse": m["nse"], "bse": m["bse"], "s": m["s"], "ind": m["ind"] or m["ig"], "fin": m["fin"],
            "score": m["score"], "pillars": m["pillars"], "conf": conf(m, fl), "story": story(m), "why": strengths(m), "risks": fl, "verify": verify(m),
            "k": {k: (round(m[k], 4) if ok(m[k]) else None) for k in KEYS}, "yrs": m["yrs"], "sales": m["sales"][-10:], "yd": m["yd"][-10:]}
out_counts = {}
for m in M.values():
    for r in m["out"]: kk = re.sub(r"[\d.,₹×%−-]+", "#", r).split(":")[0].split("(")[0].strip(); out_counts[kk] = out_counts.get(kk, 0) + 1
reasons = {"loss": sum(1 for m in M.values() if any("Loss" in r for r in m["out"]))}
removed = [m for m in M.values() if m["out"]]
# strong growth but removed (top 20 by growth pillar)
left = sorted([m for m in removed if m["pg"]["Growth"] >= 70], key=lambda m: -m["pg"]["Growth"])[:20]
newl = sorted([m for m in M.values() if m["new"] and not m["out"]], key=lambda m: -m["score"])
newl = [m for m in newl if m["pg"]["Growth"] >= 60 and m["pg"]["Quality"] >= 50][:20]
nearmiss = sorted([m for m in clean if m not in picks and m["score"] >= PASS - 5 and m["pg"]["Growth"] >= 50], key=lambda m: -m["score"])[:15]
secc = {}
for m in picks: secc[m["s"]] = secc.get(m["s"], 0) + 1
rep = {"v": 1, "id": a.id, "title": "Multibagger Hunt", "sub": "Next multibagger candidates from ₹1,000–5,000 Cr companies · 1–2 year view",
       "date": a.date, "companies": a.companies, "universe": len(M), "pass": PASS,
       "stats": {"removed": len(removed), "new": sum(1 for m in M.values() if m["new"] and not m["out"]), "clean": len(clean), "picked": len(picks),
                 "reasons": sorted(out_counts.items(), key=lambda x: -x[1])},
       "sectors": [{"id": s["id"], "name": s["name"], "icon": s["icon"], "n": secc.get(s["id"], 0)} for s in SECTORS],
       "method": {"nonfin": [[p_[0], p_[1], [it[3] for it in p_[2]]] for p_ in NONFIN], "fin": [[p_[0], p_[1], [it[3] for it in p_[2]]] for p_ in FIN]},
       "picks": [card(m, k + 1) for k, m in enumerate(picks)],
       "near": [card(m) for m in nearmiss], "new": [card(m) for m in newl],
       "left": [{"i": m["i"], "n": m["n"], "s": m["s"], "ind": m["ind"] or m["ig"], "g": m["pg"]["Growth"], "why": m["out"]} for m in left]}
if a.dump: json.dump(rep, open(a.dump, "w"), indent=1, ensure_ascii=False)
raw = gzip.compress(json.dumps(rep, separators=(",", ":"), ensure_ascii=False).encode(), 9)
outp = os.path.join(APP, "datasets", a.id + ".bin"); lock_write(raw, outp)
update({"id": a.id, "kind": "report", "order": 5, "title": "Reports", "date": a.date, "file": "data/" + a.id + ".bin", "count": 1,
        "head": "Multibagger Hunt", "picked": len(picks), "companies": a.companies})
print("removed", len(removed), "new", rep["stats"]["new"], "clean", len(clean), "picked", len(picks))
print(rep["stats"]["reasons"])
for c in rep["picks"]: print("%3d %5.1f %-6s %-22s %-28s mcap %6.0f pe %5s roce %5s sg3 %5s ttm_sg %6s ttm_pg %6s" % (c["rank"], c["score"], c["conf"], c["n"][:22], c["ind"][:28], c["k"]["mcap"] or 0, c["k"]["pe"], c["k"]["roce"] if not c["fin"] else c["k"]["roe"], None if c["k"]["sg3"] is None else round(c["k"]["sg3"]), None if c["k"]["ttm_sg"] is None else round(c["k"]["ttm_sg"]), None if c["k"]["ttm_pg"] is None else round(c["k"]["ttm_pg"])))
