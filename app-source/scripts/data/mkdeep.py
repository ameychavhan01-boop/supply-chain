"""Lock the deep company analyses (annual reports + concall transcripts) into the app.

Usage: python3 app-source/scripts/data/mkdeep.py <folder with <ISIN>.json files> --id deep-2026-12 --date "3 Dec 2026"
Each JSON follows the schema in the analysis brief (verdict, summary, business, drivers, guidance, capacity, orders,
promises, management, risks, redflags, watch, docs, missing; optional concalls[{q,gist,points}], peers[] + peerIsin[],
peerNote, links[], src). The script checks the shape and refuses bad files. Several "deep" files can exist (e.g.
--id deep-ss-2026-12 --title "StockScans research" --order 100); the app shows every analysis a company has.
"""
import argparse, glob, gzip, json, os, sys
HERE = os.path.dirname(os.path.abspath(__file__)); APP = os.path.dirname(os.path.dirname(HERE))
sys.path.insert(0, HERE)
from dslist import update, lock_write
ap = argparse.ArgumentParser(); ap.add_argument("folder"); ap.add_argument("--id", required=True); ap.add_argument("--date", required=True)
ap.add_argument("--title", default="Deep reports"); ap.add_argument("--order", type=int, default=99)
a = ap.parse_args()
LISTS = ["business", "drivers", "capacity", "orders", "management", "risks", "watch", "missing"]
cos, bad = {}, []
for f in sorted(glob.glob(os.path.join(a.folder, "*.json"))):
    try: d = json.load(open(f))
    except Exception as e: bad.append((f, "not JSON: %s" % e)); continue
    isin = d.get("isin", "").strip()
    if not isin.startswith("IN") or len(isin) != 12: bad.append((f, "bad ISIN")); continue
    if d.get("verdict") not in ("Strong", "Good", "Mixed", "Weak"): bad.append((f, "verdict must be Strong/Good/Mixed/Weak")); continue
    if not d.get("docs"): bad.append((f, "no documents listed")); continue
    if not d.get("summary"): bad.append((f, "no summary")); continue
    for k in LISTS: d[k] = [str(x).strip() for x in (d.get(k) or []) if str(x).strip()]
    d["guidance"] = [g for g in (d.get("guidance") or []) if isinstance(g, dict) and g.get("what")]
    d["promises"] = [p for p in (d.get("promises") or []) if isinstance(p, dict) and p.get("promise") and p.get("result") in ("Delivered", "Partly", "Missed", "Pending")]
    d["redflags"] = [r for r in (d.get("redflags") or []) if isinstance(r, dict) and r.get("check")]
    try: d["conviction"] = max(1, min(5, int(d.get("conviction") or 3)))
    except ValueError: d["conviction"] = 3
    if d.get("peers"):  # peerIsin = Screener ISIN of each peer, same order ("" = not in the Screener list)
        pi = d.get("peerIsin") or []
        if len(pi) != len(d["peers"]): bad.append((f, "peerIsin must match peers")); continue
    cos[isin] = d
for b in bad: print("SKIPPED", b)
if not cos: sys.exit("nothing to publish")
raw = gzip.compress(json.dumps({"v": 1, "id": a.id, "date": a.date, "cos": cos}, separators=(",", ":"), ensure_ascii=False).encode(), 9)
outp = os.path.join(APP, "datasets", a.id + ".bin"); lock_write(raw, outp)
update({"id": a.id, "kind": "deep", "order": a.order, "title": a.title, "date": a.date, "file": "data/" + a.id + ".bin", "companies": len(cos)})
print("%s: %d companies, %d KB locked" % (a.id, len(cos), os.path.getsize(outp) // 1024))
for i, d in cos.items(): print("  %-14s %-40s %-7s %d docs" % (i, d.get("name", "")[:40], d["verdict"], len(d["docs"])))
