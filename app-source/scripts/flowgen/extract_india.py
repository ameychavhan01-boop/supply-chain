"""One-time: extract India state lines, state label points and big cities from Natural Earth into india_geo.json."""
import json, sys
NE = sys.argv[1]
lines = json.load(open(NE + "/ne_10m_admin_1_states_provinces_lines.geojson"))
out = {"lines": [], "states": [], "cities": []}
def rnd(c): return [round(c[0], 3), round(c[1], 3)]
for f in lines["features"]:
    if f["properties"].get("ADM0_A3") != "IND": continue
    g = f["geometry"]; parts = g["coordinates"] if g["type"] == "MultiLineString" else [g["coordinates"]]
    for p in parts: out["lines"].append([rnd(c) for c in p])
polys = json.load(open(NE + "/ne_10m_admin_1_states_provinces.geojson"))
for f in polys["features"]:
    p = f["properties"]
    if p.get("adm0_a3") != "IND": continue
    out["states"].append({"n": p["name"], "lon": round(p.get("longitude") or 0, 2), "lat": round(p.get("latitude") or 0, 2)})
pp = json.load(open(NE + "/ne_10m_populated_places_simple.geojson"))
cs = [f["properties"] for f in pp["features"] if f["properties"].get("adm0_a3") == "IND" or f["properties"].get("sov_a3") == "IND"]
cs.sort(key=lambda p: -(p.get("pop_max") or 0))
for p in cs[:70]:
    out["cities"].append({"n": p["name"], "lon": round(p["longitude"], 3), "lat": round(p["latitude"], 3), "pop": p.get("pop_max"), "cap": 1 if p.get("adm0cap") else 0})
json.dump(out, open("india_geo.json", "w"), separators=(",", ":"))
print(len(out["lines"]), "lines", len(out["states"]), "states", len(out["cities"]), "cities")
print([c["n"] for c in out["cities"]])
