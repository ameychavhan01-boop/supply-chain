"""Shared helpers to generate chain JS files from Python definitions.
Indian listed companies get exchange code + size band straight from the Nifty 500 spreadsheet."""
import json, os
SCR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
_N5 = {x['NSE Code']: x for x in json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'nifty500_25nov2026.json')))}

def SR(src, url, date):
    return {"src": src, "url": url, "date": date}

def SH(v, t, s, ap=False):
    return {"v": v, "t": t, "src": s["src"], "url": s["url"], "date": s["date"], "ap": bool(ap)}

def N(id, lv, n, d, w, cu="", su="", needs=(), alt=(), c="IN", nse=None, x=None, mc=None, s=None, listed=None, r=None):
    o = {"id": id, "lv": lv, "n": n, "c": c}
    if nse:
        assert nse in _N5 or mc, "NSE code not in Nifty 500 and no size band given: " + nse
        o["l"] = True; o["x"] = "NSE: " + nse; o["nse"] = nse
        if not mc: mc = _N5[nse]['band']
    else:
        o["l"] = bool(listed if listed is not None else bool(x))
        if x: o["x"] = x
    o["r"] = r or lv
    o["d"] = d; o["w"] = w
    if s: o["s"] = s
    o["mc"] = mc or ("Unlisted" if not o["l"] else "Large")
    o["cu"] = cu; o["su"] = su
    o["needs"] = list(needs); o["alt"] = list(alt)
    return o

def write_chain(path, var, chain):
    ids = [n["id"] for n in chain["nodes"]]
    assert len(ids) == len(set(ids)), "duplicate ids: " + str([i for i in ids if ids.count(i) > 1])
    S = set(ids)
    for n in chain["nodes"]:
        for k in ("needs", "alt"):
            for t in n[k]:
                assert t in S, f"{n['id']}.{k} -> {t} missing"
        assert n["lv"] in {l["id"] for l in chain["levels"]}, n["id"]
    for t in chain["weak"] + [chain["hub"]]:
        assert t in S, "weak/hub missing " + t
    head = {k: v for k, v in chain.items() if k not in ("nodes", "history", "keyPoints")}
    out = ["/* " + chain["name"] + " chain — researched with sources (see s / history). Edit values here directly. */",
           "window.SC_CHAINS." + var + " = " + json.dumps(head, ensure_ascii=False)[:-1] + ',\n  "nodes": [']
    out.append(",\n".join("    " + json.dumps(n, ensure_ascii=False) for n in chain["nodes"]))
    out.append('  ],\n  "history": [')
    out.append(",\n".join("    " + json.dumps(h, ensure_ascii=False) for h in chain["history"]))
    out.append('  ],\n  "keyPoints": ' + json.dumps(chain["keyPoints"], ensure_ascii=False, indent=2) + "\n};\n")
    open(path, "w", encoding="utf-8").write("\n".join(out))
    return len(chain["nodes"])
