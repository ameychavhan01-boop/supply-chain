"""Top Companies — the best businesses among EVERY listed company in India (Amey, 5 Dec 2026).

Usage:
  python3 app-source/scripts/data/mktop.py <folder of the All-listed CSV parts> --id top-2026-12 \
      --all all-2026-12 --date "5 Dec 2026" --quarter "Sep 2026 quarter (Q2 FY27)" [--dump top.json] [--dry]

Input = the same Screener export as the "All listed companies" card (every company, every column).
Method (also shown inside the app; every sentence about a company is generated from its numbers):
 1. GATES — a company must pass EVERY rule to be judged at all (track record, profit, quality, growth,
    debt, cash, pledge, distress, other income, trading, price sanity). Banks & finance have their own rules.
 2. SCORE 0-100 on 6 pillars (Quality 30, Growth 22, Cash & strength 18, Value 14, Right now 10, Owners 6).
    Each measure = percentile among the companies that passed, half vs ALL of them and half vs the
    same sector (when the sector has 8+), so a cement maker is not judged by IT-company margins.
 3. TOP LIST = every company at or above the highest whole-number score that still gives 100+ names,
    and Quality and Growth pillars both 40+. Tiers: A = top 25, B = next 35, C = the rest.
 4. LENSES ("worth studying for" a time frame) are drawn from the Top list. They describe what the
    numbers show NOW (momentum, acceleration, value, long record) — they are not price predictions.
Numbers are Screener's own (exact). Ratios we work out (cash conversion etc.) show their formula.
"""
import argparse, bisect, csv, glob, gzip, json, math, os, re, sys
HERE = os.path.dirname(os.path.abspath(__file__)); APP = os.path.dirname(os.path.dirname(HERE))
sys.path.insert(0, HERE)
from sectors import SECTORS, sector_of
from dslist import update, lock_write

ap = argparse.ArgumentParser()
ap.add_argument("folder"); ap.add_argument("--id", required=True); ap.add_argument("--all", required=True)
ap.add_argument("--date", required=True); ap.add_argument("--quarter", required=True)
ap.add_argument("--dump", default=""); ap.add_argument("--dry", action="store_true")
a = ap.parse_args()

# ---------------- load (same checks as mkall.py: one download moment) ----------------
T, clash = {}, 0
for f in sorted(glob.glob(os.path.join(a.folder, "*.csv"))):
    for r in csv.DictReader(open(f, encoding="utf-8-sig")):
        if not (r.get("Name") or "").strip(): continue
        d = T.setdefault(r["ISIN Code"].strip(), {})
        for c, v in r.items():
            v = (v or "").strip()
            if c in d and d[c] != v: clash += 1
            d[c] = v
if clash: sys.exit("%d values disagree between CSV parts" % clash)
if len(T) < 1000: sys.exit("expected the full all-listed export")

def num(v):
    try:
        x = float(v); return x if math.isfinite(x) else None
    except (TypeError, ValueError): return None
def ok(v): return isinstance(v, (int, float)) and math.isfinite(v)
def cr(v):
    if not ok(v): return "–"
    s = "−" if v < 0 else ""; v = abs(v)
    if v >= 100000: return s + "₹%s lakh Cr" % format(round(v / 100000, 2), ",")
    return s + "₹" + (format(round(v), ",") if v >= 100 else ("%.1f" % v)) + " Cr"
def p(v, d=0): return ("%." + str(d) + "f%%") % v
def sp(v, d=0): return ("+" if v > 0 else "") + p(v, d)
def x(v, d=1): return ("%." + str(d) + "f") % v

# exact Screener column -> short key
C = {"mcap": "Market Capitalization", "price": "Current Price", "pe": "Price to Earning", "ipe": "Industry PE", "pb": "Price to book value", "ipb": "Industry PBV",
 "hpe3": "Historical PE 3Years", "hpe5": "Historical PE 5Years", "hpe10": "Historical PE 10Years", "hpb5": "Historical PBV 5Years", "hpb10": "Historical PBV 10Years",
 "peg": "PEG Ratio", "ey": "Earnings yield", "evebitda": "EVEBITDA", "dy": "Dividend yield",
 "sales": "Sales", "pat": "Profit after tax", "np": "Net profit", "np_ly": "Net Profit last year", "np_py": "Net Profit preceding year", "s_ly": "Sales last year",
 "opp": "Operating profit", "dep": "Depreciation", "intr": "Interest", "oi_ly": "Other income last year", "pbt_ly": "Profit before tax last year",
 "s_p12": "Sales preceding 12months", "np_p12": "Net profit preceding 12months", "tax": "Tax", "oi": "Other income",
 "opm": "OPM", "opm_ly": "OPM last year", "opm5": "OPM 5Year", "opm10": "OPM 10Year",
 "roce": "Return on capital employed", "roce_py": "Return on capital employed preceding year", "roce3": "Average return on capital employed 3Years",
 "roce5": "Average return on capital employed 5Years", "roce10": "Average return on capital employed 10Years", "roce10m": "Median return on capital employed 10Years",
 "roe": "Return on equity", "roe_py": "Return on equity preceding year", "roe3": "Average return on equity 3Years", "roe5": "Average return on equity 5Years", "roe10": "Average return on equity 10Years",
 "roa": "Return on assets", "roa5": "Return on assets 5years", "roic5": "Average return on invested capital 5Years",
 "sg3": "Sales growth 3Years", "sg5": "Sales growth 5Years", "sg7": "Sales growth 7Years", "sg10": "Sales growth 10Years", "sgm10": "Sales growth 10years median", "sgm5": "Sales growth 5years median",
 "pg3": "Profit growth 3Years", "pg5": "Profit growth 5Years", "pg7": "Profit growth 7Years", "pg10": "Profit growth 10Years",
 "eg3": "EPS growth 3Years", "eg5": "EPS growth 5Years", "eg10": "EPS growth 10Years", "bvg": "Return on equity 5years growth",
 "qsg": "YOY Quarterly sales growth", "qpg": "YOY Quarterly profit growth", "qoqs": "QoQ Sales", "qoqp": "QoQ Profits",
 "sq": "Sales latest quarter", "npq": "Net Profit latest quarter", "sq_py": "Sales preceding year quarter", "npq_py": "Net Profit preceding year quarter",
 "sq_pq": "Sales preceding quarter", "npq_pq": "Net Profit preceding quarter", "sq2": "Sales 2quarters back", "sq3": "Sales 3quarters back",
 "opmq": "OPM latest quarter", "opmq_py": "OPM preceding year quarter", "lrd": "Last result date",
 "ocf3": "Operating cash flow 3years", "ocf5": "Operating cash flow 5years", "ocf10": "Operating cash flow 10years", "fcf3": "Free cash flow 3years", "fcf5": "Free cash flow 5years", "fcf10": "Free cash flow 10years",
 "avgE5": "Average Earnings 5Year", "avgE10": "Average Earnings 10Year", "cfo_ly": "Cash from operations last year",
 "debt": "Debt", "debt3": "Debt 3Years back", "debt5": "Debt 5Years back", "de": "Debt to equity", "icov": "Interest Coverage Ratio", "cash": "Cash Equivalents",
 "cur": "Current ratio", "altz": "Altman Z Score", "pio": "Piotroski score", "wcd": "Working Capital Days", "ddays": "Debtor days", "ccc": "Cash Conversion Cycle",
 "prom": "Promoter holding", "dprom": "Change in promoter holding", "dprom3": "Change in promoter holding 3Years", "pledge": "Pledged percentage",
 "fii": "FII holding", "dii": "DII holding", "dfii3": "Change in FII holding 3Years", "ddii3": "Change in DII holding 3Years", "pub": "Public holding",
 "nsh": "Number of Shareholders", "nsh1": "Number of Shareholders 1year back",
 "r1m": "Return over 1month", "r3m": "Return over 3months", "r6m": "Return over 6months", "r1y": "Return over 1year", "r3y": "Return over 3years", "r5y": "Return over 5years", "r10y": "Return over 10years",
 "dma50": "DMA 50", "dma200": "DMA 200", "rsi": "RSI", "rs": "Relative Strength", "down52": "Down from 52w high", "vol": "Volatility", "beta": "Beta",
 "tv1y": "Traded value 1year average", "tv1m": "Traded value 1month average", "sme": "Is SME",
 "mc5": "Market Capitalization 5years back", "mc10": "Market Capitalization 10years back", "capex_cwip": "Capital work in progress", "nblock": "Net block", "nblock3": "Net block 3Years back"}
miss = [c for c in C.values() if c not in next(iter(T.values()))]
if miss: sys.exit("columns missing: " + ", ".join(miss))

LENDERS = {"Non Banking Financial Company (NBFC)", "Housing Finance Company", "Private Sector Bank", "Public Sector Bank", "Other Bank", "Financial Institution", "Microfinance Institutions"}
M = {}
for i, t in T.items():
    m = {k: num(t.get(c)) for k, c in C.items()}
    m.update({"i": i, "n": t["Name"], "nse": t.get("NSE Code", ""), "bse": t.get("BSE Code", ""), "ig": t.get("Industry Group", ""), "ind": t.get("Industry", "") or t.get("Industry Group", ""),
              "lrd": t.get("Last result date", "")})
    m["s"] = sector_of(m["ig"]) if m["ig"] else "other"
    m["fin"] = m["s"] == "fin"
    m["sme"] = m["sme"] == 1
    # worked-out ratios (formula shown in the app)
    m["conv"] = m["ocf5"] / (5 * m["avgE5"]) if ok(m["ocf5"]) and ok(m["avgE5"]) and m["avgE5"] > 0 else None      # operating cash ÷ net profit, 5 yrs
    m["fconv"] = m["fcf5"] / (5 * m["avgE5"]) if ok(m["fcf5"]) and ok(m["avgE5"]) and m["avgE5"] > 0 else None     # free cash ÷ net profit, 5 yrs
    pbt_ = m["opp"] + m["oi"] - (m["dep"] or 0) - (m["intr"] or 0) if ok(m["opp"]) and ok(m["oi"]) else None
    m["oish"] = 100 * m["oi"] / pbt_ if ok(pbt_) and pbt_ > 0 else None          # other income % of profit before tax, last 12 months
    m["oish_ly"] = 100 * m["oi_ly"] / m["pbt_ly"] if ok(m["oi_ly"]) and ok(m["pbt_ly"]) and m["pbt_ly"] > 0 else None   # same, last financial year
    m["lender"] = m["ind"] in LENDERS
    m["ttm_sg"] = 100 * (m["sales"] / m["s_p12"] - 1) if ok(m["sales"]) and ok(m["s_p12"]) and m["s_p12"] > 0 else None
    m["ttm_pg"] = 100 * (m["np"] / m["np_p12"] - 1) if ok(m["np"]) and ok(m["np_p12"]) and m["np_p12"] > 0 else None
    m["pe_h10"] = m["pe"] / m["hpe10"] if ok(m["pe"]) and m["pe"] > 0 and ok(m["hpe10"]) and m["hpe10"] > 0 else (m["pe"] / m["hpe5"] if ok(m["pe"]) and m["pe"] > 0 and ok(m["hpe5"]) and m["hpe5"] > 0 else None)
    m["pe_ind"] = m["pe"] / m["ipe"] if ok(m["pe"]) and m["pe"] > 0 and ok(m["ipe"]) and m["ipe"] > 0 else None
    m["pb_h"] = m["pb"] / m["hpb10"] if ok(m["pb"]) and ok(m["hpb10"]) and m["hpb10"] > 0 else (m["pb"] / m["hpb5"] if ok(m["pb"]) and ok(m["hpb5"]) and m["hpb5"] > 0 else None)
    g = [v for v in (m["pg5"], m["eg5"], m["ttm_pg"]) if ok(v)]
    m["grw"] = min(sorted(g)[len(g) // 2], 60) if g else None       # middle of 5-yr profit, 5-yr EPS and 12-month profit growth
    m["peg2"] = m["pe"] / m["grw"] if ok(m["pe"]) and m["pe"] > 0 and ok(m["grw"]) and m["grw"] > 0 else None
    m["opm_tr"] = m["opm"] - m["opm10"] if ok(m["opm"]) and ok(m["opm10"]) else (m["opm"] - m["opm5"] if ok(m["opm"]) and ok(m["opm5"]) else None)
    m["qopm_tr"] = m["opmq"] - m["opmq_py"] if ok(m["opmq"]) and ok(m["opmq_py"]) else None
    m["dma"] = 100 * (m["price"] / m["dma200"] - 1) if ok(m["price"]) and ok(m["dma200"]) and m["dma200"] > 0 else None
    m["dinst3"] = (m["dfii3"] or 0) + (m["ddii3"] or 0) if ok(m["dfii3"]) or ok(m["ddii3"]) else None
    m["inst"] = (m["fii"] or 0) + (m["dii"] or 0) if ok(m["fii"]) or ok(m["dii"]) else None
    m["nshg"] = 100 * (m["nsh"] / m["nsh1"] - 1) if ok(m["nsh"]) and ok(m["nsh1"]) and m["nsh1"] > 0 else None
    m["roce_up"] = m["roce"] - m["roce_py"] if ok(m["roce"]) and ok(m["roce_py"]) else None
    m["roe_up"] = m["roe"] - m["roe_py"] if ok(m["roe"]) and ok(m["roe_py"]) else None
    m["mcx5"] = m["mcap"] / m["mc5"] if ok(m["mcap"]) and ok(m["mc5"]) and m["mc5"] > 0 else None
    m["debt_ch"] = (m["debt"] - m["debt5"]) if ok(m["debt"]) and ok(m["debt5"]) else None
    m["acc"] = (m["qsg"] - m["sg3"]) if ok(m["qsg"]) and ok(m["sg3"]) else None     # sales growth now vs 3-yr pace
    m["scale"] = m["sales"]
    a_, b_ = (m["roe5"], m["roe10"]) if m["fin"] else (m["roce5"], m["roce10m"])
    m["steady"] = min(a_, b_) / max(a_, b_) if ok(a_) and ok(b_) and a_ > 0 and b_ > 0 else None   # recent returns vs 10-yr: near 1 = lasting, low = a recent spike
    m["rec10"] = 1 if ok(m["sg10"]) else 0
    for k in ("sg3", "sg5", "sg10", "pg3", "pg5", "pg10", "eg5", "ttm_pg", "qsg", "qpg"):
        m["c_" + k] = min(m[k], 50) if ok(m[k]) else None   # growth above 50% a year counts the same: stops tiny bases from winning
    M[i] = m

# ---------------- 1. gates ----------------
def gates(m):
    r = []
    if not (ok(m["sg5"]) and (ok(m["roce5"]) or ok(m["roe5"]))): r.append(("track", "Under 5 years of results"))
    if not (ok(m["pat"]) and m["pat"] > 0): r.append(("loss", "Loss in the last 12 months"))
    elif not (ok(m["np_ly"]) and m["np_ly"] > 0 and ok(m["np_py"]) and m["np_py"] > 0): r.append(("loss", "Loss in one of the last 2 years"))
    if ok(m["pledge"]) and m["pledge"] > 5: r.append(("pledge", "Promoters pledged %.0f%% of their shares" % m["pledge"]))
    if not (ok(m["tv1y"]) and m["tv1y"] >= 0.25): r.append(("trade", "Hardly traded (under ₹25 lakh a day)"))
    if not (ok(m["sales"]) and m["sales"] >= 100 and ok(m["pat"]) and m["pat"] >= 10): r.append(("small", "Too small to judge reliably (sales under ₹100 Cr or profit under ₹10 Cr a year)"))
    if m["ind"] in ("Investment Company", "Holding Company", "Real Estate Investment Trusts (REITs)"): r.append(("hold", "Holding / investment company — profit is mostly gains on investments"))
    if ok(m["pe"]) and 0 < m["pe"] < 5: r.append(("oneoff", "P/E under 5 — profit may be a one-off"))
    if ok(m["pe"]) and m["pe"] > 150: r.append(("price", "P/E over 150 — price far ahead of profit"))
    if m["fin"]:
        if not (ok(m["roe"]) and m["roe"] >= 12 and ok(m["roe5"]) and m["roe5"] >= 11): r.append(("quality", "ROE under 12% (or 5-yr average under 11%)"))
        if not (ok(m["pg5"]) and m["pg5"] >= 10): r.append(("growth", "Profit grew under 10% a year over 5 years"))
        if not (ok(m["sg5"]) and m["sg5"] >= 8): r.append(("growth", "Revenue grew under 8% a year over 5 years"))
        if m["lender"] and ok(m["pb"]) and m["pb"] > 8: r.append(("price", "Lender priced over 8× book value"))
        if m["lender"] and not (ok(m["mcap"]) and m["mcap"] >= 1000): r.append(("small", "Lender under ₹1,000 Cr market cap — funding risk"))
        return r
    if not (ok(m["roce5"]) and m["roce5"] >= 15 and ok(m["roce"]) and m["roce"] >= 15): r.append(("quality", "ROCE under 15% (now or 5-yr average)"))
    if not (ok(m["sg5"]) and m["sg5"] >= 8): r.append(("growth", "Sales grew under 8% a year over 5 years"))
    if not (ok(m["pg5"]) and m["pg5"] >= 8): r.append(("growth", "Profit grew under 8% a year over 5 years"))
    if ok(m["de"]) and m["de"] > 1: r.append(("debt", "Debt over 1× equity"))
    if ok(m["debt"]) and m["debt"] > 0 and ok(m["icov"]) and m["icov"] < 4 and not (ok(m["de"]) and m["de"] < 0.1): r.append(("debt", "Interest cover under 4×"))
    if not (ok(m["conv"]) and m["conv"] >= 0.6): r.append(("cash", "Under 60% of 5-yr profit came in as cash"))
    if ok(m["altz"]) and m["altz"] < 1.8: r.append(("distress", "Altman Z-score in the danger zone"))
    if ok(m["oish"]) and m["oish"] > 40 and ok(m["oish_ly"]) and m["oish_ly"] > 40: r.append(("oi", "Over 40% of profit before tax is other income (both last year and last 12 months)"))
    return r
for m in M.values(): m["out"] = gates(m)
clean = [m for m in M.values() if not m["out"]]

# ---------------- 2. score ----------------
# (key, weight, higher-is-better, label)
NONFIN = [
 ("Quality", 30, [("roce5", 6, True, "ROCE, 5-yr average"), ("roce10m", 6, True, "ROCE, 10-yr median (how lasting)"), ("roce", 3, True, "ROCE, latest"),
                  ("roic5", 3, True, "Return on invested capital, 5-yr avg"), ("roe5", 2, True, "ROE, 5-yr average"), ("steady", 3, True, "Steadiness: 5-yr ROCE vs 10-yr (no sudden spike)"),
                  ("rec10", 2, True, "Has a 10-year record"), ("scale", 3, True, "Size of the business (sales) — proven at scale"), ("pio", 2, True, "Piotroski score (0–9)")]),
 ("Growth", 22, [("c_sg5", 5, True, "Sales growth, 5 yrs"), ("c_pg5", 4, True, "Profit growth, 5 yrs"), ("c_sg10", 3, True, "Sales growth, 10 yrs"),
                 ("sgm10", 3, True, "Median yearly sales growth, 10 yrs (steadiness)"), ("c_eg5", 3, True, "EPS growth, 5 yrs"), ("c_sg3", 2, True, "Sales growth, 3 yrs"), ("c_pg3", 2, True, "Profit growth, 3 yrs")]),
 ("Cash & strength", 18, [("conv", 6, True, "Operating cash ÷ net profit, 5 yrs"), ("fconv", 4, True, "Free cash ÷ net profit, 5 yrs"), ("de", 4, False, "Debt ÷ equity (lower is better)"),
                          ("altz", 2, True, "Altman Z-score (financial strength)"), ("icov", 2, True, "Interest cover")]),
 ("Value", 14, [("peg2", 5, False, "P/E ÷ profit growth (lower is better)"), ("pe_h10", 4, False, "P/E vs own 10-yr average (lower is better)"), ("ey", 3, True, "Earnings yield"),
                ("pe_ind", 2, False, "P/E vs industry P/E (lower is better)")]),
 ("Right now", 10, [("c_qsg", 2, True, "Sales growth, latest quarter vs a year ago"), ("c_qpg", 2, True, "Profit growth, latest quarter vs a year ago"), ("c_ttm_pg", 2, True, "Profit, last 12 months vs 12 before"),
                    ("rs", 2, True, "Relative strength of the share price"), ("dma", 2, True, "Price vs its 200-day average")]),
 ("Owners", 6, [("prom", 2, True, "Promoter holding"), ("dprom3", 2, True, "Promoter holding change, 3 yrs"), ("dinst3", 2, True, "FII + DII holding change, 3 yrs")]),
]
FIN = [
 ("Quality", 30, [("roe5", 7, True, "ROE, 5-yr average"), ("roe", 5, True, "ROE, latest"), ("roe10", 4, True, "ROE, 10-yr average (how lasting)"), ("roa", 4, True, "Return on assets"),
                  ("steady", 3, True, "Steadiness: 5-yr ROE vs 10-yr (no sudden spike)"), ("rec10", 2, True, "Has a 10-year record"), ("scale", 3, True, "Size of the business (revenue) — proven at scale"), ("roe_up", 2, True, "ROE vs a year before")]),
 ("Growth", 22, [("c_pg5", 6, True, "Profit growth, 5 yrs"), ("c_sg5", 4, True, "Revenue growth, 5 yrs"), ("c_pg10", 3, True, "Profit growth, 10 yrs"), ("c_sg10", 3, True, "Revenue growth, 10 yrs"),
                 ("c_eg5", 3, True, "EPS growth, 5 yrs"), ("c_pg3", 3, True, "Profit growth, 3 yrs")]),
 ("Cash & strength", 18, [("roa5", 8, True, "Return on assets, 5-yr average"), ("de", 4, False, "Borrowing ÷ equity (lower is safer)"), ("pio", 6, True, "Piotroski score (0–9)")]),
 ("Value", 14, [("pb_h", 5, False, "P/B vs own 10-yr average (lower is better)"), ("peg2", 5, False, "P/E ÷ profit growth (lower is better)"), ("pe_ind", 4, False, "P/E vs industry P/E (lower is better)")]),
 ("Right now", 10, [("c_qsg", 2, True, "Revenue growth, latest quarter vs a year ago"), ("c_qpg", 3, True, "Profit growth, latest quarter vs a year ago"), ("c_ttm_pg", 2, True, "Profit, last 12 months vs 12 before"),
                    ("rs", 1.5, True, "Relative strength of the share price"), ("dma", 1.5, True, "Price vs its 200-day average")]),
 ("Owners", 6, [("prom", 2, True, "Promoter holding"), ("dprom3", 2, True, "Promoter holding change, 3 yrs"), ("dinst3", 2, True, "FII + DII holding change, 3 yrs")]),
]
MISSING = 0.35
def rank(xs, v, hi):
    if not ok(v) or not xs: return None
    lo_, hi_ = bisect.bisect_left(xs, v), bisect.bisect_right(xs, v)
    r = (lo_ + hi_) / 2 / len(xs); return r if hi else 1 - r
for fin, SCH in ((False, NONFIN), (True, FIN)):
    grp = [m for m in clean if m["fin"] == fin]
    keys = {it[0] for _, _, its in SCH for it in its}
    allv = {k: sorted(o[k] for o in grp if ok(o[k])) for k in keys}
    secv = {}
    for m in grp:
        for k in keys:
            secv.setdefault((m["s"], k), []).append(m[k])
    secv = {kk: sorted(v for v in vv if ok(v)) for kk, vv in secv.items()}
    nsec = {}
    for m in grp: nsec[m["s"]] = nsec.get(m["s"], 0) + 1
    for m in grp:
        tot, pil = 0, []
        for name, w, items in SCH:
            s, its = 0, []
            for k, wt, hi, lab in items:
                r = rank(allv[k], m[k], hi)
                if r is not None and nsec[m["s"]] >= 8 and not fin:
                    rs_ = rank(secv[(m["s"], k)], m[k], hi); r = (r + rs_) / 2
                s += (MISSING if r is None else r) * wt
                its.append({"l": lab, "r": None if r is None else round(r * 100), "w": wt})
            pil.append({"n": name, "w": w, "s": round(100 * s / w), "items": its}); tot += s
        m["score"] = round(tot, 1); m["pillars"] = pil; m["pg"] = {q["n"]: q["s"] for q in pil}

# ---------------- 3. top list ----------------
def eligible(m): return m["pg"]["Quality"] >= 40 and m["pg"]["Growth"] >= 40
CUT = None
for t in range(90, 30, -1):
    if sum(1 for m in clean if m["score"] >= t and eligible(m)) >= 100: CUT = t; break
top = sorted([m for m in clean if m["score"] >= CUT and eligible(m)], key=lambda m: (-m["score"], m["n"]))
for k, m in enumerate(top): m["rank"] = k + 1; m["tier"] = "A" if k < 25 else "B" if k < 60 else "C"
# rank inside its sector among all clean companies
for s in {m["s"] for m in clean}:
    L = sorted([m for m in clean if m["s"] == s], key=lambda m: -m["score"])
    for k, m in enumerate(L): m["srank"], m["sn"] = k + 1, len(L)

# ---------------- 4. lenses (from the Top list) ----------------
def lscore(m, parts):
    s, w = 0, 0
    for v, lo, hi, wt in parts:
        if not ok(v): s += 0.2 * wt; w += wt; continue
        s += max(0, min(1, (v - lo) / (hi - lo))) * wt; w += wt
    return s / w
LENS = [
 ("q", "Next quarter", "Business picking up right now",
  "Latest quarter sales and profit up strongly from a year ago, margin up, and the share price above its 200-day average.",
  lambda m: ok(m["qsg"]) and m["qsg"] >= 12 and ok(m["qpg"]) and m["qpg"] >= 15 and ok(m["dma"]) and m["dma"] > 0,
  lambda m: lscore(m, [(m["qsg"], 10, 40, 3), (m["qpg"], 10, 60, 3), (m["qopm_tr"], -2, 4, 2), (m["qoqs"], -5, 15, 1), (m["dma"], 0, 25, 1)])),
 ("h", "Next 6 months", "Growth speeding up",
  "Last-12-month profit up 15%+ and at least as fast as its 3-year pace (or the latest quarter's sales growing faster than the 3-year pace), price trend not falling, not overheated (RSI under 75).",
  lambda m: ok(m["ttm_pg"]) and m["ttm_pg"] >= 15 and ((ok(m["pg3"]) and m["ttm_pg"] >= m["pg3"] - 3) or (ok(m["acc"]) and m["acc"] > 0)) and ok(m["r6m"]) and m["r6m"] > -5 and (not ok(m["rsi"]) or m["rsi"] < 75),
  lambda m: lscore(m, [(m["ttm_pg"] - m["pg3"] if ok(m["ttm_pg"]) and ok(m["pg3"]) else None, 0, 30, 3), (m["ttm_sg"], 5, 35, 2), (m["acc"], -5, 20, 2), (m["rs"], 50, 95, 2), (m["roce_up"], -2, 6, 1)])),
 ("y", "Next 1 year", "Strong results at a fair price",
  "Last-12-month profit up 12%+, P/E at most 1.2× its own long-term average, and P/E ÷ growth (PEG) under 1.8.",
  lambda m: ok(m["ttm_pg"]) and m["ttm_pg"] >= 12 and ok(m["peg2"]) and m["peg2"] <= 1.8 and ok(m["pe_h10"]) and m["pe_h10"] <= 1.2,
  lambda m: lscore(m, [(m["ttm_pg"], 10, 45, 3), (-m["peg2"] if ok(m["peg2"]) else None, -1.5, -0.4, 3), (-m["pe_h10"] if ok(m["pe_h10"]) else None, -1.1, -0.5, 2), (m["roce_up"] if not m["fin"] else m["roe_up"], -3, 5, 2)])),
 ("f", "Next 5 years", "Long-term compounders",
  "A long record: high returns on capital for 10 years, steady growth year after year, little debt, profit turning into cash — at a price not far above its 10-year average.",
  lambda m: ((ok(m["roce10m"]) and m["roce10m"] >= 18) or (m["fin"] and ok(m["roe10"]) and m["roe10"] >= 15)) and ok(m["sg10"]) and m["sg10"] >= 10 and (not ok(m["pe_h10"]) or m["pe_h10"] <= 1.3),
  lambda m: lscore(m, [(m["roce10m"] if not m["fin"] else m["roe10"], 15, 40, 3), (m["sg10"], 8, 25, 2), (m["sgm10"], 5, 20, 2), (m["eg10"], 8, 30, 2), (m["conv"] if not m["fin"] else 1, 0.6, 1.1, 1), (-m["pe_h10"] if ok(m["pe_h10"]) else None, -1.3, -0.6, 2)])),
]
lenses = []
for key, title, sub, rule, test, sc in LENS:
    L = sorted([m for m in top if test(m)], key=lambda m: -sc(m))[:20]
    for m in L: m.setdefault("lens", []).append(key)
    lenses.append({"k": key, "t": title, "sub": sub, "rule": rule, "list": [m["i"] for m in L]})

# ---------------- words: every sentence from the numbers ----------------
def why(m):
    s = []
    if m["fin"]:
        if ok(m["roe5"]): s.append("Earns well on shareholders' money: ROE %s now, %s on average over 5 years%s." % (p(m["roe"], 1), p(m["roe5"], 1), (" and %s over 10" % p(m["roe10"], 1)) if ok(m["roe10"]) else ""))
        if ok(m["roa"]) and m["roa"] >= 1.5: s.append("Return on assets of %s — high for a finance business." % p(m["roa"], 1))
    else:
        if ok(m["roce10m"]) and m["roce10m"] >= 20: s.append("High returns that have lasted: ROCE %s now, %s on average over 5 years, %s median over 10 years." % (p(m["roce"], 1), p(m["roce5"], 1), p(m["roce10m"], 1)))
        elif ok(m["roce5"]): s.append("ROCE %s now and %s on average over 5 years." % (p(m["roce"], 1), p(m["roce5"], 1)))
    if ok(m["sg10"]) and ok(m["pg10"]) and m["sg10"] >= 10: s.append("A 10-year growth record: sales %s a year, profit %s a year." % (p(m["sg10"]), p(m["pg10"])))
    elif ok(m["sg5"]) and ok(m["pg5"]): s.append("Over 5 years sales grew %s a year and profit %s a year." % (p(m["sg5"]), p(m["pg5"])))
    if ok(m["sgm10"]) and m["sgm10"] >= 10: s.append("Steady, not lumpy: in a typical year of the last 10, sales grew %s." % p(m["sgm10"]))
    if not m["fin"] and ok(m["conv"]) and m["conv"] >= 0.85: s.append("Profit is real cash: over 5 years operating cash was %s vs net profit of about %s (%.0f%%)." % (cr(m["ocf5"]), cr(5 * m["avgE5"]), 100 * m["conv"]))
    if not m["fin"] and ok(m["de"]) and m["de"] <= 0.1: s.append("Almost no debt (debt %s, %.2f× equity)." % (cr(m["debt"]), m["de"]))
    if ok(m["ttm_pg"]) and m["ttm_pg"] >= 20: s.append("Still growing fast: last-12-month profit %s vs the 12 months before." % sp(m["ttm_pg"]))
    if ok(m["peg2"]) and m["peg2"] <= 1: s.append("Price looks reasonable for the growth: P/E %s vs ~%s profit growth (P/E ÷ growth %.2f)." % (x(m["pe"]), p(m["grw"]), m["peg2"]))
    elif ok(m["pe_h10"]) and m["pe_h10"] <= 0.85: s.append("P/E %s is below its own 10-year average of %s." % (x(m["pe"]), x(m["hpe10"] or m["hpe5"])))
    if ok(m["prom"]) and m["prom"] >= 50 and not (ok(m["pledge"]) and m["pledge"] > 0): s.append("Promoters own %s with no shares pledged." % p(m["prom"], 1))
    if ok(m["dinst3"]) and m["dinst3"] >= 5: s.append("Big investors are buying: FII + DII holding up %.1f points in 3 years." % m["dinst3"])
    return s
def risks(m):
    f = []
    if ok(m["pe_h10"]) and m["pe_h10"] > 1.4: f.append("P/E %s is %.1f× its own 10-year average — the price already expects a lot." % (x(m["pe"]), m["pe_h10"]))
    if ok(m["pe"]) and m["pe"] > 60: f.append("High P/E of %s: even good results may not lift the price much." % x(m["pe"]))
    if ok(m["qpg"]) and m["qpg"] < -10: f.append("Latest quarter profit fell %.0f%% vs the same quarter last year." % -m["qpg"])
    if ok(m["qsg"]) and m["qsg"] < 0: f.append("Latest quarter sales fell %.0f%% vs a year ago." % -m["qsg"])
    if ok(m["ttm_pg"]) and ok(m["pg5"]) and m["ttm_pg"] < m["pg5"] - 15: f.append("Profit growth is slowing: %s in the last 12 months vs %s a year over 5 years." % (sp(m["ttm_pg"]), p(m["pg5"])))
    if ok(m["opm_tr"]) and m["opm_tr"] < -4 and not m["fin"]: f.append("Operating margin %s is %.1f points below its 10-year average." % (p(m["opm"], 1), -m["opm_tr"]))
    if ok(m["dprom3"]) and m["dprom3"] <= -5: f.append("Promoters sold: holding down %.1f points in 3 years." % -m["dprom3"])
    if ok(m["pledge"]) and m["pledge"] > 0: f.append("%.1f%% of promoter shares are pledged." % m["pledge"])
    if not m["fin"] and ok(m["conv"]) and m["conv"] < 0.75: f.append("Only %.0f%% of 5-year profit came in as operating cash." % (100 * m["conv"]))
    if not m["fin"] and ok(m["fconv"]) and m["fconv"] < 0: f.append("Free cash flow over 5 years is negative (%s): heavy spending on expansion." % cr(m["fcf5"]))
    if not m["fin"] and ok(m["debt_ch"]) and ok(m["debt5"]) and m["debt_ch"] > max(100, m["debt5"]) : f.append("Debt rose from %s to %s in 5 years." % (cr(m["debt5"]), cr(m["debt"])))
    if ok(m["oish"]) and m["oish"] > 20: f.append("%.0f%% of profit before tax is other income (not the core business)." % m["oish"])
    if ok(m["tv1y"]) and m["tv1y"] < 2: f.append("Thinly traded: about %s a day — harder to buy and sell." % ("₹%.1f Cr" % m["tv1y"]))
    if ok(m["down52"]) and m["down52"] > 35: f.append("Price is %.0f%% below its 52-week high — find out why." % m["down52"])
    if ok(m["rsi"]) and m["rsi"] > 75: f.append("Price ran up fast (RSI %.0f) — may cool off." % m["rsi"])
    if m["sme"]: f.append("SME-platform company: smaller, less disclosure, bigger price swings.")
    if m["s"] == "metal" or any(w in m["ind"] for w in ("Refineries", "Commodity Chemicals", "Petrochemicals", "Sugar", "Iron & Steel", "Aluminium", "Copper", "Zinc")):
        f.append("Commodity business — profit moves with world prices; judge it over a full up-and-down cycle, not one good year.")
    if not ok(m["sg10"]): f.append("Under 10 years of history — the record is shorter.")
    return f
def ask(m):
    q = []
    if m["fin"]:
        q += ["Bad loans (gross & net NPA), credit cost and how they changed over 3 years.", "Loan-book growth target and cost of funds.", "Capital adequacy — will it need to raise money (dilution)?"]
    else:
        q += ["What makes it hard to copy (brand, cost, licence, technology, network)? Is that getting stronger?", "Management's growth plan and capacity for the next 2–3 years."]
        if ok(m["capex_cwip"]) and ok(m["nblock"]) and m["nblock"] > 0 and m["capex_cwip"] > 0.25 * m["nblock"]: q.append("Capital work in progress is %s vs %s of running assets — what starts, when, and how much sales it adds." % (cr(m["capex_cwip"]), cr(m["nblock"])))
        if ok(m["qopm_tr"]) and abs(m["qopm_tr"]) >= 3: q.append("Why the latest quarter's margin moved %s points vs a year ago — lasting or one-off?" % ("%+.1f" % m["qopm_tr"]))
    if ok(m["pe_h10"]) and m["pe_h10"] > 1.3: q.append("What would make today's high P/E fair — what growth is the price assuming?")
    q.append("Related-party deals, auditor's remarks and contingent liabilities in the annual report.")
    return q
def conf(m, fl):
    long_ = ok(m["sg10"]) and ok(m["roce10m"] if not m["fin"] else m["roe10"])
    if long_ and len(fl) <= 1 and not m["sme"] and (not ok(m["tv1y"]) or m["tv1y"] >= 2): return "High"
    if len(fl) >= 4 or m["sme"] or not ok(m["sg10"]): return "Low"
    return "Medium"
def story(m):
    b = []
    if m["fin"] and ok(m["roe5"]): b.append("ROE %s (5-yr avg)" % p(m["roe5"]))
    elif ok(m["roce5"]): b.append("ROCE %s (5-yr avg)" % p(m["roce5"]))
    if ok(m["sg5"]): b.append("sales %s a year" % p(m["sg5"]))
    if ok(m["pg5"]): b.append("profit %s a year" % p(m["pg5"]))
    if ok(m["pe"]): b.append("P/E %s" % x(m["pe"]))
    return m["ind"] + " — " + ", ".join(b) + "."

KEYS = ["mcap", "price", "pe", "ipe", "hpe3", "hpe5", "hpe10", "pb", "ipb", "hpb5", "hpb10", "peg2", "grw", "ey", "evebitda", "dy",
        "sales", "pat", "np_ly", "opm", "opm5", "opm10", "opmq", "opmq_py",
        "roce", "roce_py", "roce3", "roce5", "roce10", "roce10m", "roic5", "roe", "roe3", "roe5", "roe10", "roa", "roa5",
        "sg3", "sg5", "sg7", "sg10", "sgm10", "pg3", "pg5", "pg7", "pg10", "eg3", "eg5", "eg10",
        "ttm_sg", "ttm_pg", "qsg", "qpg", "qoqs", "qoqp", "sq", "sq_py", "sq_pq", "npq", "npq_py", "npq_pq",
        "ocf3", "ocf5", "ocf10", "fcf3", "fcf5", "fcf10", "avgE5", "conv", "fconv", "debt", "debt3", "debt5", "de", "icov", "cash", "cur", "altz", "pio", "wcd", "ddays", "oish",
        "prom", "dprom", "dprom3", "pledge", "fii", "dii", "dfii3", "ddii3", "pub", "nsh", "nshg",
        "r1m", "r3m", "r6m", "r1y", "r3y", "r5y", "r10y", "dma", "rsi", "rs", "down52", "tv1y", "mcx5"]
def rnd(v): return None if not ok(v) else (round(v, 4) if abs(v) < 1000 else round(v, 1))
def card(m):
    fl = risks(m)
    return {"rank": m.get("rank"), "tier": m.get("tier"), "i": m["i"], "n": m["n"], "nse": m["nse"], "bse": m["bse"], "s": m["s"], "ind": m["ind"], "fin": m["fin"], "sme": m["sme"],
            "lrd": m["lrd"], "score": m["score"], "pillars": m["pillars"], "conf": conf(m, fl), "story": story(m), "why": why(m), "risks": fl, "ask": ask(m),
            "srank": m["srank"], "sn": m["sn"], "lens": m.get("lens", []), "k": {k: rnd(m[k]) for k in KEYS}}

# funnel of the gates, in order (first rule each removed company failed)
ORDER = [("track", "Under 5 years of results"), ("loss", "Made a loss recently"), ("trade", "Hardly traded"), ("small", "Too small to judge reliably"), ("hold", "Holding / investment company"), ("oneoff", "Profit may be one-off"), ("quality", "Returns on capital too low"),
         ("growth", "Growing too slowly"), ("debt", "Too much debt"), ("cash", "Profit not turning into cash"), ("pledge", "Promoter shares pledged"),
         ("distress", "Financial-strength warning"), ("oi", "Profit mostly other income"), ("price", "Price far ahead of profit")]
left, funnel = list(M.values()), []
for k, lab in ORDER:
    out = [m for m in left if any(g[0] == k for g in m["out"])]
    left = [m for m in left if m not in out]; funnel.append([lab, len(out)])
near = sorted([m for m in clean if m not in top], key=lambda m: -m["score"])[:25]
secc = {}
for m in top: secc[m["s"]] = secc.get(m["s"], 0) + 1
rep = {"v": 1, "id": a.id, "title": "Top Companies", "date": a.date, "quarter": a.quarter, "all": a.all, "universe": len(M), "clean": len(clean), "cut": CUT,
       "fin_n": sum(1 for m in clean if m["fin"]), "funnel": funnel,
       "sectors": [{"id": s["id"], "name": s["name"], "icon": s["icon"], "n": secc.get(s["id"], 0)} for s in SECTORS],
       "method": {"nonfin": [[q[0], q[1], [it[3] for it in q[2]]] for q in NONFIN], "fin": [[q[0], q[1], [it[3] for it in q[2]]] for q in FIN]},
       "lenses": lenses, "top": [card(m) for m in top], "near": [card(m) for m in near]}
print("universe", len(M), "clean", len(clean), "(fin %d)" % rep["fin_n"], "cut", CUT, "top", len(top))
print("funnel", funnel)
print("sectors", sorted([(s["name"], s["n"]) for s in rep["sectors"] if s["n"]], key=lambda z: -z[1]))
for l in lenses: print(l["t"], len(l["list"]), [M[i]["n"][:18] for i in l["list"][:8]])
if a.dump: json.dump(rep, open(a.dump, "w"), indent=1, ensure_ascii=False)
if a.dry:
    for c in rep["top"]: print("%3d %s %5.1f %-6s %-26s %-24s mcap %8.0f pe %6s roce5 %5s sg5 %5s pg5 %5s %s" % (c["rank"], c["tier"], c["score"], c["conf"], c["n"][:26], c["ind"][:24], c["k"]["mcap"] or 0, c["k"]["pe"], c["k"]["roe5"] if c["fin"] else c["k"]["roce5"], c["k"]["sg5"], c["k"]["pg5"], "".join(c["lens"])))
    sys.exit()
raw = gzip.compress(json.dumps(rep, separators=(",", ":"), ensure_ascii=False).encode(), 9)
outp = os.path.join(APP, "datasets", a.id + ".bin"); lock_write(raw, outp)
update({"id": a.id, "kind": "top", "order": 0, "title": "Top Companies", "date": a.date, "quarter": a.quarter, "file": "data/" + a.id + ".bin",
        "picked": len(top), "universe": len(M), "all": a.all})
print("wrote", outp, os.path.getsize(outp) // 1024, "KB")
