"""Builds app-source/src/flows.js (window.SC_FLOWS) for the world flow map.
Run: python3 app-source/scripts/flowgen/mkflows.py"""
import json, os, sys
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
from geo import SEA, via, sea_d, lonlat_d, gc, pr, km
from src import SRC
from sea import LANES, PORTS
from land import AIRPORTS, AIRPORT_INFO, AIR_ROUTES, PIPES, RAILS, CABLES
from india import CATS, SITES, INFLOWS

OUT = os.path.join(HERE, "..", "..", "src", "flows.js")
def P(x, y): return [round(x, 2), round(y, 2)]
def srcobj(k):
    if not k: return None
    assert k in SRC, k
    return SRC[k]
def merge(parts):
    d = "".join(p[0] for p in parts); bbs = [p[1] for p in parts]
    return d, [min(b[0] for b in bbs), min(b[1] for b in bbs), max(b[2] for b in bbs), max(b[3] for b in bbs)]

CAT_SEA = {"oil": ["Crude oil tankers", "#F59E0B"], "lng": ["LNG gas carriers", "#22D3EE"], "box": ["Container ships", "#818CF8"],
           "bulk": ["Iron ore, coal & bauxite", "#F87171"], "grain": ["Grain, soy & food oils", "#A3E635"], "car": ["Car carriers", "#F0ABFC"]}

out = {"cats": CAT_SEA, "lanes": [], "ports": [], "airports": [], "air": [], "pipes": [], "rails": [], "cables": [], "india": {}}

# ---------------- ship lanes
IN_NODES = {"sikka", "mundra", "kandla", "pipavav", "hazira", "dahej", "jnpt", "dabhol", "goa", "mangalore", "kochi", "vizhinjam", "tuticorin",
            "chennai", "ennore", "krishnapatnam", "kakinada", "vizag", "paradip", "dhamra", "haldia"}
LANE_NODES = {}
for L in LANES:
    avoid = tuple(L.get("avoid", ()))
    main = via(*L["stops"], avoid=avoid)
    parts = [sea_d(main)]; ends = set(L["stops"]); allp = list(main)
    for ex in L.get("extra", []):
        q = via(*ex, avoid=avoid); parts.append(sea_d(q)); ends |= set(ex); allp += q
    LANE_NODES[L["id"]] = ends
    d, bb = merge(parts)
    out["lanes"].append({"id": L["id"], "cat": L["cat"], "n": L["name"], "d": d, "bb": bb, "w": L["w"], "what": L["what"],
                         "v": L.get("v"), "s": srcobj(L.get("src")), "co": L.get("co", []), "km": int(round(km(main), -2)),
                         "ind": bool(LANE_NODES[L["id"]] & IN_NODES), "via": [n for n in dict.fromkeys(allp) if n in ("hormuz", "malacca_m", "bab", "portsaid", "cape", "panama_p", "lombok", "taiwan_str", "gib", "bosporus")]})
for p in PORTS:
    x, y = pr(*SEA[p["at"]])
    out["ports"].append({"id": p["id"], "n": p["n"], "p": P(x, y), "c": p["c"], "big": p["big"], "d": p["d"], "v": p.get("v"), "s": srcobj(p.get("src")), "co": p.get("co", []),
                         "lanes": [l for l, ns in LANE_NODES.items() if p["at"] in ns]})

# ---------------- flights
info = {a["id"]: a for a in AIRPORT_INFO}
for code, (n, lo, la, c) in AIRPORTS.items():
    i = info.get(code, {}); x, y = pr(lo, la)
    out["airports"].append({"id": code, "n": n, "p": P(x, y), "c": c, "big": i.get("big", 1), "d": i.get("d", ""), "v": i.get("v"), "s": srcobj(i.get("src")), "co": i.get("co", [])})
for r in AIR_ROUTES:
    A, B = AIRPORTS[r["a"]], AIRPORTS[r["b"]]
    pts = gc((A[1], A[2]), (B[1], B[2]), 48)
    d, bb = lonlat_d(pts, smooth=False)
    out["air"].append({"id": r["a"] + "-" + r["b"], "a": r["a"], "b": r["b"], "cat": r["cat"], "n": r["n"] or (A[0] + " – " + B[0]), "d": d, "bb": bb, "w": r["w"],
                       "what": r["d"], "v": r["v"], "s": srcobj(r["src"])})

# ---------------- pipelines, rail, cables
def poly(item):
    parts = [lonlat_d(item["pts"])] + [lonlat_d(b) for b in item.get("branch", [])]
    return merge(parts)
for p in PIPES:
    d, bb = poly(p)
    out["pipes"].append({"id": p["id"], "cat": p["cat"], "n": p["n"], "d": d, "bb": bb, "w": p["w"], "what": p["d"], "v": p.get("v"), "s": srcobj(p.get("src")), "co": p.get("co", [])})
for r in RAILS:
    d, bb = poly(r)
    out["rails"].append({"id": r["id"], "n": r["n"], "d": d, "bb": bb, "w": r["w"], "what": r["d"], "v": r.get("v"), "s": srcobj(r.get("src"))})
for c in CABLES:
    parts = []
    if "stops" in c: parts.append(sea_d(via(*c["stops"])))
    for m in c.get("more", []): parts.append(sea_d(via(*m)))
    if "pts" in c: parts.append(lonlat_d(c["pts"]))
    for m in c.get("more_pts", []): parts.append(lonlat_d(m))
    d, bb = merge(parts)
    out["cables"].append({"id": c["id"], "n": c["n"], "d": d, "bb": bb, "w": c["w"], "what": c["d"], "v": c.get("v"), "s": srcobj(c.get("src")), "co": c.get("co", [])})

# ---------------- India detail
geo = json.load(open(os.path.join(HERE, "india_geo.json")))
def dp(pts, tol):
    if len(pts) < 3: return pts
    (x1, y1), (x2, y2) = pts[0], pts[-1]; dx, dy = x2 - x1, y2 - y1; L = (dx * dx + dy * dy) ** 0.5 or 1e-9
    i, m = 0, -1
    for k in range(1, len(pts) - 1):
        dd = abs(dy * pts[k][0] - dx * pts[k][1] + x2 * y1 - y2 * x1) / L
        if dd > m: i, m = k, dd
    return dp(pts[:i + 1], tol)[:-1] + dp(pts[i:], tol) if m > tol else [pts[0], pts[-1]]
lines = ""
for ln in geo["lines"]:
    q = dp([pr(*c) for c in ln], 0.04)
    if len(q) > 1: lines += "M%.2f %.2f" % q[0] + "".join("L%.2f %.2f" % t for t in q[1:])
FIX = {"Haora": None, "Amaravati": None, "Kalyan": None, "Jullundur": "Jalandhar", "Allahabad": "Prayagraj", "Nasik": "Nashik", "Sholapur": "Solapur",
       "Vishakhapatnam": "Visakhapatnam", "Dehra Dun": "Dehradun", "Hubballi": "Hubballi-Dharwad", "Malegaon": None, "Bhiwandi": None, "Amravati": None}
cities = []
for c in geo["cities"]:
    n = FIX.get(c["n"], c["n"])
    if n is None: continue
    x, y = pr(c["lon"], c["lat"]); cities.append({"n": n, "p": P(x, y), "r": 1 if (c["pop"] or 0) > 4e6 else 2 if (c["pop"] or 0) > 1.5e6 else 3})
STATE_SHORT = {"Dadra and Nagar Haveli and Daman and Diu": None, "Andaman and Nicobar": "Andaman & Nicobar", "Lakshadweep": None, "Chandigarh": None, "Puducherry": None, "Delhi": None}
states = []
for s in geo["states"]:
    n = STATE_SHORT.get(s["n"], s["n"])
    if n is None: continue
    x, y = pr(s["lon"], s["lat"]); states.append({"n": n, "p": P(x, y)})
sites = []
for s in SITES:
    assert s["cat"] in CATS, s["n"]
    x, y = pr(s["lon"], s["lat"]); sites.append({"n": s["n"], "p": P(x, y), "cat": s["cat"], "d": s["d"], "co": s["co"]})
inflows = []
for f in INFLOWS:
    if "sea" in f:
        parts = [sea_d(via(*f["sea"]))] + [sea_d(via(*m)) for m in f.get("more", [])]
        d, bb = merge(parts)
    else:
        d, bb = poly(f)
    inflows.append({"id": f["id"], "cat": f["cat"], "n": f["n"], "d": d, "bb": bb, "what": f["d"], "co": f.get("co", [])})
out["india"] = {"lines": lines, "states": states, "cities": cities, "cats": CATS, "sites": sites, "flows": inflows}

js = "/* World flow map data — GENERATED by scripts/flowgen/mkflows.py. Edit the .py files there, not this file. */\nwindow.SC_FLOWS = " + json.dumps(out, ensure_ascii=False, separators=(",", ":")) + ";\n"
open(OUT, "w", encoding="utf-8").write(js)
print("flows.js", len(js) // 1024, "KB |", len(out["lanes"]), "lanes,", len(out["ports"]), "ports,", len(out["air"]), "air routes,", len(out["airports"]), "airports,",
      len(out["pipes"]), "pipes,", len(out["cables"]), "cables,", len(sites), "India sites,", len(inflows), "India flows")
