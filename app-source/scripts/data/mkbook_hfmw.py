"""Hedge Fund Market Wizards (Jack D. Schwager, 2012) -> locked file for Learn > Market Wizards (same screen as the others).

Usage: python3 app-source/scripts/data/mkbook_hfmw.py <book.pdf> --date "15 Dec 2026" [--check] [--dump out.json]
Same schema as mkbook.py / mkbook_nmw.py; chapter ids start with "h-". This e-book (Wiley) marks things by font + position
(pdftohtml -xml, poppler):
  Arial bold 31pt = "Part One" / part title / "Chapter N" / trader name (each on its own page) · Arial bold 29pt = chapter
  subtitle · Arial regular 29pt = Foreword, Preface, Conclusion ... titles · Arial bold 33pt = headings inside a chapter
  (the Dalio addendum, the 40 lessons) · Arial bold 17pt at the left margin = the author's questions · text indented to
  ~34px = the trader's answer · regular text at the left margin = the author's own narration · italic 17pt at ~34px =
  the author's explanatory notes · blue 14pt numbers = footnote marks (footnote text sits at the bottom of the page).
Text is not changed: lines are joined into paragraphs; empty spacer lines mark paragraph ends.
"""
import argparse, gzip, html, json, os, re, subprocess, sys, tempfile
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
ap = argparse.ArgumentParser(); ap.add_argument("src"); ap.add_argument("--id", default="book-hedge-fund-market-wizards"); ap.add_argument("--date", default="")
ap.add_argument("--check", action="store_true"); ap.add_argument("--dump")
a = ap.parse_args()
APP = os.path.dirname(os.path.dirname(HERE))
SUP = str.maketrans("0123456789", "⁰¹²³⁴⁵⁶⁷⁸⁹")

d = tempfile.mkdtemp(); subprocess.run(["pdftohtml", "-xml", "-i", "-q", a.src, os.path.join(d, "b")], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
X = open(os.path.join(d, "b.xml"), encoding="utf-8", errors="replace").read()
FS = {m[0]: (int(m[1]), m[2], m[3].lower()) for m in re.findall(r'<fontspec id="(\d+)" size="(\d+)" family="([^"]+)" color="([^"]+)"', X)}
def clean(raw): return html.unescape(re.sub(r"<[^>]+>", "", raw))

# ---- 1. lines ----
LINES = []
for pg, body in re.findall(r'<page number="(\d+)"[^>]*>(.*?)</page>', X, re.S):
    pg = int(pg)
    if pg < 9 or pg > 264: continue                                 # cover, contents, title, copyright / index
    P = []
    for top, left, w, f, raw in re.findall(r'<text top="(\d+)" left="(\d+)" width="(\d+)" height="\d+" font="(\d+)">(.*?)</text>', body):
        size, fam, col = FS[f]
        P.append({"top": int(top), "left": int(left), "right": int(left) + int(w), "f": f, "size": size, "fam": fam, "col": col, "t": clean(raw)})
    P.sort(key=lambda p: (p["top"], p["left"]))
    rows = []
    for p in P:
        if rows and abs(p["top"] - rows[-1][0]["top"]) <= 6: rows[-1].append(p)
        else: rows.append([p])
    for r in rows:
        r.sort(key=lambda p: p["left"])
        mk = lambda p: p["col"] == "#0000ff" and p["size"] == 14             # footnote mark
        body = [p for p in r if not mk(p) and p["t"].strip()]
        if not body:
            if any(mk(p) for p in r): LINES.append({"pg": pg, "top": r[0]["top"], "k": "mark", "x": "".join(p["t"].strip() for p in r), "left": r[0]["left"]})
            else: LINES.append({"pg": pg, "top": r[0]["top"], "k": "blank", "x": "", "left": 0})
            continue
        r = [p for p in r if p["t"].strip()]                                         # drop empty spacer pieces
        fnote = mk(r[0]) and r[0]["left"] < 60                                      # "1 note text": footnote / chapter-end note
        txt = ""
        for i, p in enumerate(r):
            t = p["t"]
            if mk(p): t = p["t"].strip().translate(SUP) + (" " if fnote and i == 0 else "")
            elif p["size"] == 14 and p["col"] == "#000000":                          # small raised / lowered text: 10^{63}, P_{W}
                main_top = max(body, key=lambda q: len(q["t"]))["top"]
                t = ("^{" if p["top"] <= main_top + 1 else "_{") + p["t"].strip() + "}"; txt += t; continue
            elif i and txt and not txt.endswith(" ") and not t.startswith(" ") and p["left"] - r[i - 1]["right"] > 2: txt += " "
            txt += t
        m = max(body, key=lambda p: len(p["t"].strip()))
        x = re.sub(r"\s+", " ", txt).strip()
        ind = len(txt) - len(txt.lstrip(" ")) >= 2                                   # paragraph indent written as spaces
        L = {"pg": pg, "top": r[0]["top"], "x": x, "left": body[0]["left"], "ind": ind, "size": m["size"], "fam": m["fam"], "col": m["col"], "fn": fnote}
        f, s = m["fam"], m["size"]
        if fnote: L["k"] = "fn"
        elif s == 31 and "Bold" in f: L["k"] = "B"                                  # part / chapter / trader name pages
        elif s == 29 and "Bold" in f: L["k"] = "S"                                  # chapter subtitle
        elif s == 29: L["k"] = "T"                                                  # Foreword, Preface, Conclusion ...
        elif s == 33: L["k"] = "h"
        elif "Bold" in f and "Italic" not in f and L["left"] < 20: L["k"] = "q"
        elif "Italic" in f and L["left"] >= 25: L["k"] = "note"
        elif L["left"] >= 25: L["k"] = "a"
        else: L["k"] = "t"
        LINES.append(L)
# a footnote continues on the next lines at the page bottom
for i, L in enumerate(LINES):
    if i and L["k"] in ("a", "note", "t") and LINES[i - 1]["k"] == "fn" and L["pg"] == LINES[i - 1]["pg"] and L["top"] - LINES[i - 1]["top"] < 24: L["k"] = "fn"; L["cont"] = True

# ---- 2. chapters ----
secs, cur, part, i = [], None, None, 0
pend = []                                     # "Part One" / "MACRO MEN" / "Chapter 1" / "Colm O'Shea"
while i < len(LINES):
    L = LINES[i]
    if L["k"] == "B":
        pend.append(L["x"]); i += 1; continue
    if L["k"] in ("S", "T") or (L["k"] == "h" and L["x"].startswith("Addendum")):
        if pend:
            j = 0
            while j < len(pend):
                if re.match(r"Part (One|Two|Three)$", pend[j]):
                    part = {"n": {"One": "I", "Two": "II", "Three": "III"}[pend[j].split()[1]], "title": pend[j + 1].title()}; j += 2
                else: j += 1
        if L["k"] == "S":
            name = [p for p in pend if not re.match(r"(Part (One|Two|Three)|Chapter \d+)$", p) and p.upper() != p][-1]
            cur = {"title": name, "name": name, "sub": L["x"], "kind": "iv", "part": part, "lines": []}
        elif L["k"] == "h":
            cur = {"title": L["x"], "kind": "essay", "part": part, "lines": []}
        else:
            t = L["x"]
            if cur is not None and cur["kind"] == "essay" and not [x for x in cur["lines"] if x["k"] != "blank"] and L["k"] == "T":
                cur["title"] += ": " + t; i += 1; continue            # "Conclusion" + "40 Market Wizard Lessons" = one title
            if t in ("Conclusion", "Epilogue") or t.startswith("Appendix"): part = None
            cur = {"title": t, "kind": "essay", "part": None, "lines": []}
        secs.append(cur); pend = []; i += 1; continue
    if cur is not None: cur["lines"].append(L)
    i += 1

# ---- 3. paragraphs (empty spacer lines end a paragraph) ----
def join(a, b):
    if not a: return b
    if a.endswith("—") or b.startswith("—"): return a + b
    return a + " " + b
def paras(lines):
    out, prev, fns = [], None, []
    for L in lines:
        k = L["k"]
        if k == "blank": prev = None; continue
        if k == "mark":
            if out: out[-1]["x"] += L["x"].translate(SUP)
            continue
        if k == "fn":
            if L.get("cont") and fns: fns[-1] = join(fns[-1], L["x"])
            else: fns.append(L["x"])
            continue
        start = prev is None or k != prev["k"] or L["ind"] or k == "h"
        if not start and L["pg"] != prev["pg"]: start = False
        if start:
            if fns: out.extend({"k": "fn", "x": f} for f in fns); fns = []
            out.append({"k": k, "x": L["x"]})
        else: out[-1]["x"] = join(out[-1]["x"], L["x"])
        prev = L
    out.extend({"k": "fn", "x": f} for f in fns)
    return [p for p in out if p["x"]]

def item(p): return {"x": p["x"], **({"h": 1} if p["k"] == "h" else {}), **({"fn": 1} if p["k"] == "fn" else {}), **({"note": 1} if p["k"] == "note" else {}), **({"nar": 1} if p["k"] == "t" else {})}
book = {"v": 1, "title": "Hedge Fund Market Wizards", "sub": "How Winning Traders Win", "author": "Jack D. Schwager", "parts": [], "front": [], "back": []}
def words(ps): return sum(len(p["x"].split()) for p in ps)
for s in secs:
    ps = paras(s["lines"])
    sid = "h-" + re.sub(r"[^a-z0-9]+", "-", (s.get("name") or s["title"]).lower().replace("’", "")).strip("-")
    if s["kind"] == "iv":
        intro, qa = [], []
        for p in ps:
            if p["k"] == "q":
                if qa and not qa[-1]["a"]: qa[-1]["q"] += " " + p["x"]
                else: qa.append({"q": p["x"], "a": []})
            elif qa: qa[-1]["a"].append(item(p))
            else: intro.append({k: v for k, v in item(p).items() if k != "nar"})
        after = []
        if qa:   # the author's closing comments: from the first narration paragraph after the last question (lists included)
            A = qa[-1]["a"]
            # a line that follows the chapter-end notes is the last note running over a page
            while len(A) >= 2 and not A[-1].get("fn") and A[-2].get("fn"): A[-2]["x"] += " " + A[-1]["x"]; A.pop()
            first = next((j for j, x in enumerate(A) if x.get("nar")), None)
            if first is None: first = next((j for j, x in enumerate(A) if x.get("fn")), None)
            if first is not None: after = [{kk: v for kk, v in x.items() if kk != "nar"} for x in A[first:]]; qa[-1]["a"] = A[:first]
        ch = {"id": sid, "kind": "iv", "name": s["name"], "sub": s["sub"], "intro": intro, "qa": qa, "after": after, "words": words(ps)}
    else:
        ch = {"id": sid, "kind": "essay", "title": s["title"], "paras": [{k: v for k, v in item(p).items() if k != "nar"} for p in ps], "words": words(ps)}
    if s["part"]:
        if not book["parts"] or book["parts"][-1]["n"] != s["part"]["n"]: book["parts"].append(dict(s["part"], ch=[]))
        book["parts"][-1]["ch"].append(ch)
    elif s["title"].startswith(("Conclusion", "Epilogue", "Appendix", "About")): book["back"].append(ch)
    else: book["front"].append(ch)
book["back"] = [c for c in book["back"] if not c["title"].startswith("About")]

ivs = [c for p in book["parts"] for c in p["ch"] if c["kind"] == "iv"]
allc = book["front"] + [c for p in book["parts"] for c in p["ch"]] + book["back"]
print("%d sections, %d interviews, %d questions, %d words" % (len(allc), len(ivs), sum(len(c["qa"]) for c in ivs), sum(c["words"] for c in allc)))
for p in book["parts"]: print("Part", p["n"], p["title"], [c.get("name") or c["title"] for c in p["ch"]])
for c in ivs:
    nar = sum(1 for x in c["qa"] for an in x["a"] if an.get("nar")); notes = sum(1 for x in c["qa"] for an in x["a"] if an.get("note"))
    print("  %-20s %-34s intro %2d  q %3d  after %2d  narration-in-answers %2d  notes %2d  words %6d" % (c["name"], c["sub"][:34], len(c["intro"]), len(c["qa"]), len(c["after"]), nar, notes, c["words"]))
print("front:", [c["title"] for c in book["front"]], "back:", [c["title"] for c in book["back"]])
if a.dump: json.dump(book, open(a.dump, "w"), ensure_ascii=False, indent=0)
if not a.check and not a.dump:
    from dslist import update, lock_write
    if len(ivs) != 15: sys.exit("expected 15 interviews")
    raw = gzip.compress(json.dumps(book, separators=(",", ":"), ensure_ascii=False).encode(), 9)
    outp = os.path.join(APP, "datasets", a.id + ".bin"); lock_write(raw, outp)
    update({"id": a.id, "kind": "book", "order": 99, "title": book["title"], "date": a.date, "file": "data/" + a.id + ".bin", "count": len(ivs)})
    print("locked file:", outp, os.path.getsize(outp) // 1024, "KB")
