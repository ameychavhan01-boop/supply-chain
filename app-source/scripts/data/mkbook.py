"""Interview books for Learn > Market Wizards (locked, like all copyrighted material in the app).

Usage: python3 app-source/scripts/data/mkbook.py <book.pdf> --id book-market-wizards --date "3 Dec 2026"
Reads the PDF with font information (pdftohtml -xml, poppler):
  navy 21pt  = front matter / Part / back matter headings
  red 18pt   = chapter headings ("Trader Name-Chapter title" = interview; no dash = explainer)
  blue bold  = the author's questions; everything else = text.
Text is not changed: only line-wraps are joined back into paragraphs; page numbers are dropped.
In an interview, text before the first question is the author's introduction; after that each
question is followed by the trader's answer (until the next question).
"""
import argparse, gzip, html, json, os, re, subprocess, sys, tempfile
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
from dslist import update, lock_write
ap = argparse.ArgumentParser(); ap.add_argument("src"); ap.add_argument("--id", required=True); ap.add_argument("--date", required=True)
a = ap.parse_args()
APP = os.path.dirname(os.path.dirname(HERE))

d = tempfile.mkdtemp(); subprocess.run(["pdftohtml", "-xml", "-i", "-q", a.src, os.path.join(d, "b")], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
X = open(os.path.join(d, "b.xml"), encoding="utf-8", errors="replace").read()
FS = {m[0]: (int(m[1]), m[2].split("+")[-1], m[3].lower()) for m in re.findall(r'<fontspec id="(\d+)" size="(\d+)" family="([^"]+)" color="([^"]+)"', X)}
FSB = {m[0]: m[1].split("+")[0] for m in re.findall(r'<fontspec id="(\d+)" size="\d+" family="([^"]+)"', X)}

# ---- 1. lines with a type ----
L, pg = [], 0
for line in X.split("\n"):
    m = re.match(r'<page number="(\d+)"[^>]*height="(\d+)"', line)
    if m: pg = int(m.group(1)); ph = int(m.group(2)); continue
    m = re.match(r'<text top="(\d+)" left="(\d+)" width="\d+" height="(\d+)" font="(\d+)">(.*?)</text>', line)
    if not m: continue
    top, left, f, raw = int(m.group(1)), int(m.group(2)), m.group(4), m.group(5)
    t = html.unescape(re.sub(r"<[^>]+>", "", raw))
    size, fam, col = FS[f]
    if pg < 4: continue                                        # title page, quotes, contents
    if not t.strip(): kind = "blank"
    elif size >= 18 and col == "#000080": kind = "H"           # navy: Preface / Part / back matter
    elif size >= 18 and col == "#ff0000": kind = "C"           # red: chapter
    elif size <= 9: continue                                   # footnote markers / scan specks
    elif fam == "TimesNewRomanPSMT" and re.fullmatch(r"\s*\d{1,3}\s*", t): continue   # page number
    elif col == "#0000ff" and FSB[f] == "FAAAAA": kind = "q"   # blue bold = question
    elif fam == "TimesNewRomanPSMT" and re.fullmatch(r"\s*\d+\.\s*", t): kind = "num"  # numbered list marker
    else: kind = "t"
    L.append({"pg": pg, "top": top, "left": left, "k": kind, "x": t})

# ---- 2. sections ----
secs, cur, part = [], None, None
def new(title, kind):
    global cur
    cur = {"title": title, "kind": kind, "part": part, "lines": []}; secs.append(cur)
i = 0
while i < len(L):
    l = L[i]
    if l["k"] in ("H", "C"):
        j, words = i, []
        while j < len(L) and L[j]["k"] in ("H", "C", "blank") and L[j]["pg"] == l["pg"] and (L[j]["k"] == l["k"] or L[j]["k"] == "blank"):
            if L[j]["k"] != "blank": words.append(L[j]["x"].strip())
            j += 1
        title = re.sub(r"\s+", " ", " ".join(w for w in words if w)).replace("- ", "-").strip().rstrip("-").strip()
        if l["k"] == "H" and title.startswith("Part "):
            m = re.match(r"Part ([IVX]+)\s*-\s*(.+)", title); part = {"n": m.group(1), "title": m.group(2).strip()}; cur = None
        elif l["k"] == "H":
            new(title, "essay")
        else:
            m = re.match(r"^(.+?)\s*-\s*(.+)$", title)
            if m: new(title, "iv"); cur["name"], cur["sub"] = m.group(1).strip(), m.group(2).strip().rstrip("*").strip()
            elif cur and cur["kind"] == "essay" and cur["lines"] and cur["title"] != "Preface": cur["lines"].append({"k": "h", "x": title, "left": 97})
            else: new(title, "essay")
        i = j; continue
    if cur is not None and l["k"] != "blank": cur["lines"].append(l)
    i += 1
# back matter after Part V does not belong to Part V
for s in secs:
    if s["title"].startswith(("The Trade", "Postscript", "Final Word", "Appendix")): s["part"] = None

# ---- 3. paragraphs ----
def paras(lines):
    out, prev = [], None
    for l in lines:
        k = l["k"]
        if k == "h": out.append({"k": "h", "x": l["x"]}); prev = None; continue
        kk = "q" if k == "q" else "t"
        start = prev is None or kk != prev["k2"] or l["left"] >= 90 or k == "num" or prev.get("num") or (l["pg"] == prev["pg"] and l["top"] - prev["top"] > 22)
        if prev and prev["k2"] == kk and l["pg"] != prev["pg"] and l["left"] < 60: start = False   # wrapped across a page
        if start and out and out[-1]["k"] == kk and prev and l["pg"] != prev["pg"] and l["left"] >= 90 and not re.search(r"[.!?:\"”’)\]]\s*$", out[-1]["x"]):
            start = False   # sentence continues on the next page
        if start: out.append({"k": kk, "x": l["x"]})
        else: out[-1]["x"] += " " + l["x"]
        prev = {"k2": kk, "pg": l["pg"], "top": l["top"], "num": k == "num"}
    for p in out: p["x"] = re.sub(r"\s+", " ", p["x"]).replace(" ,", ",").strip()
    # a numbered marker joins the paragraph that follows it
    res = []
    for p in out:
        if res and re.fullmatch(r"\d+\.", res[-1]["x"]): res[-1] = {"k": p["k"], "x": res[-1]["x"] + " " + p["x"], "li": 1}; continue
        res.append(p)
    return [p for p in res if p["x"]]

book = {"v": 1, "title": "Market Wizards", "sub": "Interviews with Top Traders", "author": "Jack D. Schwager", "parts": [], "front": [], "back": []}
def words(ps): return sum(len(p["x"].split()) for p in ps)
for n, s in enumerate(secs):
    ps = paras(s["lines"])
    sid = re.sub(r"[^a-z0-9]+", "-", (s.get("name") or s["title"]).lower()).strip("-")
    if s["kind"] == "iv":
        intro, qa = [], []
        for p in ps:
            if p["k"] == "q":
                if qa and not qa[-1]["a"]: qa[-1]["q"] += " " + p["x"]       # question split by a page break
                else: qa.append({"q": p["x"], "a": []})
            elif qa: qa[-1]["a"].append({"x": p["x"], **({"h": 1} if p["k"] == "h" else {}), **({"li": 1} if p.get("li") else {})})
            else: intro.append({"x": p["x"], **({"h": 1} if p["k"] == "h" else {})})
        ch = {"id": sid, "kind": "iv", "name": s["name"], "sub": s["sub"], "intro": intro, "qa": qa,
              "words": words(ps)}
    else:
        ch = {"id": sid, "kind": "essay", "title": s["title"], "paras": [{"x": p["x"], **({"h": 1} if p["k"] == "h" else {}), **({"li": 1} if p.get("li") else {})} for p in ps], "words": words(ps)}
    if s["part"]:
        if not book["parts"] or book["parts"][-1]["n"] != s["part"]["n"]: book["parts"].append(dict(s["part"], ch=[]))
        book["parts"][-1]["ch"].append(ch)
    elif s["title"].startswith(("The Trade", "Postscript", "Final Word", "Appendix")): book["back"].append(ch)
    else: book["front"].append(ch)

ivs = [c for p in book["parts"] for c in p["ch"] if c["kind"] == "iv"]
if not ivs: sys.exit("no interviews found")
for c in ivs:
    if len(c["qa"]) < 10: sys.exit("too few questions in " + c["name"])
raw = gzip.compress(json.dumps(book, separators=(",", ":"), ensure_ascii=False).encode(), 9)
outp = os.path.join(APP, "datasets", a.id + ".bin"); lock_write(raw, outp)
update({"id": a.id, "kind": "book", "order": 97, "title": book["title"], "date": a.date, "file": "data/" + a.id + ".bin", "count": len(ivs)})
allc = book["front"] + [c for p in book["parts"] for c in p["ch"]] + book["back"]
print("%s: %d sections, %d interviews, %d questions, %d words, %d KB locked" % (a.id, len(allc), len(ivs), sum(len(c["qa"]) for c in ivs), sum(c["words"] for c in allc), os.path.getsize(outp) // 1024))
for p in book["parts"]: print("Part", p["n"], p["title"], [c.get("name") or c["title"] for c in p["ch"]])
for c in ivs: print("  %-26s intro %2d  questions %3d  words %6d" % (c["name"], len(c["intro"]), len(c["qa"]), c["words"]))
print("front:", [c["title"] for c in book["front"]], "back:", [c["title"] for c in book["back"]])
if os.environ.get("BOOK_DUMP"): json.dump(book, open(os.environ["BOOK_DUMP"], "w"), ensure_ascii=False, indent=0)
