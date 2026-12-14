"""The New Market Wizards (Jack D. Schwager) -> locked file for Learn > Market Wizards (shown together with book 1).

Usage: python3 app-source/scripts/data/mkbook_nmw.py <book.pdf> --id book-new-market-wizards --date "14 Dec 2026"
Same output schema as mkbook.py (front / parts[ch] / back; interviews = intro + qa[{q, a[]}]); chapter ids start with "n-".
This PDF (HarperCollins e-book) marks things by font, read with pdftohtml -xml (poppler):
  blue 35pt bold = chapter title · blue 21pt bold = interview subtitle · blue 23/45pt = PART n / part title
  black 42pt bold = big first letter of a chapter (joined back to its word) · bold body text = the author's questions
  13pt = footnote text, 11pt "*" = footnote mark · page headers ("Name / 21") are dropped.
Text is not changed: line-wraps are joined, a line-end hyphen is kept only when the same word is written with a
hyphen elsewhere in the book. A few answers are printed in bold by mistake in the PDF itself: FIX below lists each
one (page + start of the line) and turns it back into answer text. Run with --check to list every place to review.
"""
import argparse, gzip, html, json, os, re, subprocess, sys, tempfile
from collections import Counter
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
ap = argparse.ArgumentParser(); ap.add_argument("src"); ap.add_argument("--id", default="book-new-market-wizards"); ap.add_argument("--date", default="")
ap.add_argument("--check", action="store_true"); ap.add_argument("--dump")
a = ap.parse_args()
APP = os.path.dirname(os.path.dirname(HERE))

# Answers that the PDF prints in bold (checked by reading each place). (pdf page, text the bold line starts with)
FX = json.load(open(os.path.join(HERE, "mkbook_nmw_fix.json")))
FIX = [tuple(x) for x in FX["bold_answer"]]

d = tempfile.mkdtemp(); subprocess.run(["pdftohtml", "-xml", "-i", "-q", a.src, os.path.join(d, "b")], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
X = open(os.path.join(d, "b.xml"), encoding="utf-8", errors="replace").read()
FS = {m[0]: (int(m[1]), m[2].lower()) for m in re.findall(r'<fontspec id="(\d+)" size="(\d+)" family="[^"]+" color="([^"]+)"', X)}

def clean(raw): return html.unescape(re.sub(r"<[^>]+>", "", raw))

# ---- 1. pieces -> lines (pieces within 5px height = one line; small caps / superscripts sit a little lower/higher) ----
LINES = []
for pg, body in re.findall(r'<page number="(\d+)"[^>]*>(.*?)</page>', X, re.S):
    pg = int(pg)
    if pg < 10 or pg > 508: continue                               # cover, title, quotes, contents / about the author, copyright
    P = []
    for top, left, w, f, raw in re.findall(r'<text top="(\d+)" left="(\d+)" width="(\d+)" height="\d+" font="(\d+)">(.*?)</text>', body):
        t = clean(raw)
        if not t.strip(): continue
        top, left, w = int(top), int(left), int(w)
        if top < 75 and re.search(r"^\s*\d{1,3}\s*/|/\s*\d{1,3}\s*$", t): continue   # running page header
        size, col = FS[f]
        P.append({"top": top, "left": left, "right": left + w, "f": f, "size": size, "col": col, "b": bool(re.match(r"\s*(<i>)?<b>", raw)), "t": t})
    P.sort(key=lambda p: (p["top"], p["left"]))
    for p in P:
        L = LINES[-1] if LINES and LINES[-1]["pg"] == pg else None
        if L and abs(p["top"] - L["top"]) <= 5 and p["size"] < 30 and L["main"]["size"] < 30 or (L and L["main"]["f"] == "13" and abs(p["top"] - L["top"]) <= 5):
            L["pieces"].append(p)
        else:
            LINES.append({"pg": pg, "top": p["top"], "pieces": [p], "main": p})
for L in LINES:
    ps = sorted(L["pieces"], key=lambda p: p["left"]); txt = ""
    for i, p in enumerate(ps):
        t = p["t"]
        if i and ps[i - 1]["f"] == "13":                            # big first letter + rest of the word
            cap, rest = ps[i - 1]["t"].strip(), t.lstrip()
            txt = cap + ("" if not (cap == "I" and not rest.startswith(("n ", "t ", "f "))) else " ") + rest; continue
        if i and txt and not txt.endswith(" ") and not t.startswith(" ") and p["left"] - ps[i - 1]["right"] > 2 and p["f"] != "21": txt += " "
        txt += ("*" if p["f"] == "21" else t)
    L["x"] = re.sub(r"\s+", " ", txt).strip()
    main = [p for p in ps if p["f"] not in ("13", "21")] or ps
    m = max(main, key=lambda p: len(p["t"]))
    L["left"] = ps[0]["left"]; L["size"] = m["size"]; L["col"] = m["col"]; L["f"] = m["f"]
    L["b"] = sum(len(p["t"]) for p in main if p["b"]) > sum(len(p["t"]) for p in main if not p["b"])

# ---- 2. line kinds ----
def kind(L):
    f, s, c = L["f"], L["size"], L["col"]
    if c == "#0000ff" and s in (23, 45): return "P"               # PART n / part title
    if c == "#0000ff" and s == 35 or f == "34": return "C"       # chapter title (+ "Options— Understanding the Basics")
    if c == "#0000ff" and s == 21: return "S"                     # interview subtitle
    if f in ("22", "23") or (f == "21" and L["x"].startswith("*")): return "fn"
    if f in ("17", "29", "33"): return "h"                         # headings inside essays / the 42 lessons
    if L["b"] and f in ("25", "26", "28", "30", "5", "16", "14"): return "q"
    return "t"
for L in LINES: L["k"] = kind(L)
for (pg, start) in FIX:
    hit = [L for L in LINES if L["pg"] == pg and L["x"].startswith(start)]
    if len(hit) != 1: sys.exit("FIX not found once: %s %r" % (pg, start))
    # the bold answer may run over several lines: turn this line and the bold lines right after it into answer text
    i = LINES.index(hit[0]); hit[0]["k"] = "t"; j = i + 1
    while j < len(LINES) and LINES[j]["k"] == "q" and LINES[j]["pg"] == LINES[j - 1]["pg"] and LINES[j]["top"] - LINES[j - 1]["top"] < 22: LINES[j]["k"] = "t"; j += 1

for (pg, start) in FX["question"]:                              # questions the PDF prints as plain text
    hit = [L for L in LINES if L["pg"] == pg and L["x"].startswith(start)]
    if len(hit) != 1: sys.exit("question fix not found once: %s %r" % (pg, start))
    i = LINES.index(hit[0]); hit[0]["k"] = "q"; j = i + 1
    while j < len(LINES) and LINES[j]["k"] == "t" and LINES[j]["pg"] == LINES[j - 1]["pg"] and LINES[j]["top"] - LINES[j - 1]["top"] < 22 and LINES[j]["left"] <= 60: LINES[j]["k"] = "q"; j += 1
for (pg, ans, q) in FX["split"]:                                # an answer and the next question printed as one line
    hit = [L for L in LINES if L["pg"] == pg and L["x"] == ans + " " + q]
    if len(hit) != 1: sys.exit("split fix not found once: %s %r" % (pg, ans))
    L = hit[0]; i = LINES.index(L); L["x"] = ans; L["k"] = "t"
    LINES.insert(i + 1, dict(L, x=q, k="q", top=L["top"] + 1)); LINES.insert(i + 2, dict(L, x="", k="gap", top=L["top"] + 30))

for (pg, start) in FX["after_start"]:                          # Schwager's closing comments that begin at the top of a page
    hit = [L for L in LINES if (pg == 0 or L["pg"] == pg) and L["x"].startswith(start)]
    if len(hit) != 1: sys.exit("after fix not found once: %s %r" % (pg, start))
    hit[0]["brk"] = True

# ---- 3. hyphen rule: words seen with / without a hyphen inside lines ----
W = Counter(re.findall(r"[A-Za-z]+(?:-[A-Za-z]+)*", " ".join(L["x"] for L in LINES)))
def join(a, b):
    if not a: return b
    if a.endswith("—") or b.startswith("—"): return a + b
    m = re.search(r"([A-Za-z]+)-$", a)
    if m and re.match(r"[a-z]", b):
        w2 = re.match(r"[A-Za-z]+", b).group(0)
        return a + b if W[m.group(1) + "-" + w2] > W[m.group(1) + w2] else a[:-1] + b
    return a + " " + b

# ---- 4. chapters ----
secs, cur, part, i = [], None, None, 0
while i < len(LINES):
    L = LINES[i]
    if L["k"] == "P":
        j, w = i, []
        while j < len(LINES) and LINES[j]["k"] == "P" and LINES[j]["pg"] == L["pg"]: w.append(LINES[j]["x"]); j += 1
        m = re.match(r"PART ([IVX]+)\s+(.+)", " ".join(w))
        if not m: sys.exit("bad part heading: %r" % w)
        part = {"n": m.group(1), "title": m.group(2).strip()}; cur = None
        if part["n"] == "VII":                                     # the short opening page of Part VII is its own note
            cur = {"title": "The Psychology of Trading", "kind": "essay", "part": part, "lines": []}; secs.append(cur)
        i = j; continue
    if L["k"] == "C":
        j, w = i, []
        while j < len(LINES) and LINES[j]["k"] == "C" and LINES[j]["pg"] == L["pg"]: w.append(LINES[j]["x"]); j += 1
        title = re.sub(r"\s+", " ", " ".join(w)).strip()
        sub = None
        if j < len(LINES) and LINES[j]["k"] == "S" and LINES[j]["pg"] == L["pg"]: sub = LINES[j]["x"]; j += 1
        if title in ("Preface", "Acknowledgments", "Prologue", "Appendix: Options— Understanding the Basics", "Glossary"): p = None
        else: p = part
        if title.startswith("Appendix"): title = "Appendix: Options—Understanding the Basics"
        cur = {"title": title, "kind": "iv" if sub else "essay", "part": p, "lines": []}
        if sub: cur["name"], cur["sub"] = title, sub.title().replace("'S", "'s").replace("’S", "’s")
        secs.append(cur); i = j; continue
    if cur is not None: cur["lines"].append(L)
    i += 1

# ---- 5. paragraphs ----
def paras(lines):
    out, prev, fns = [], None, []
    for L in lines:
        k = L["k"]
        if k == "gap": prev = None; continue
        if k == "fn":
            if L["x"].startswith("*") or not fns: fns.append(L["x"])
            else: fns[-1] = join(fns[-1], L["x"])
            continue
        kk = {"q": "q", "h": "h"}.get(k, "t")
        if L.get("brk"): start = True
        elif prev is not None and kk == prev["k"] and kk != "h" and out and re.match(r"[a-z]", L["x"]) and not out[-1]["x"].rstrip().endswith((".", "?", "!", ":", "”", "]")): start = False   # a line starting lower-case continues the sentence
        elif prev is None or kk != prev["k"] or kk == "h": start = True
        elif L["pg"] == prev["pg"]: start = L["top"] - prev["top"] > 24 or L["left"] > prev["left"] + 8
        else: start = L["left"] > prev["left"] + 8 or (L["left"] > 60 and prev["left"] <= 60)
        if kk == "h" and out and out[-1]["k"] == "h" and prev and L["pg"] == prev["pg"] and L["top"] - prev["top"] < 30:
            out[-1]["x"] = join(out[-1]["x"], L["x"]); prev = {"k": kk, "pg": L["pg"], "top": L["top"], "left": L["left"]}; continue
        if start:
            for fn in fns: out.append({"k": "fn", "x": fn})
            fns = []
            blk = L.get("brk") or kk == "t" and prev is not None and prev["k"] == "t" and L["pg"] == prev["pg"] and L["top"] - prev["top"] > 24 and L["left"] <= 60
            out.append({"k": kk, "x": L["x"], **({"blk": 1} if blk else {})})
        else: out[-1]["x"] = join(out[-1]["x"], L["x"])
        prev = {"k": kk, "pg": L["pg"], "top": L["top"], "left": L["left"]}
    for fn in fns: out.append({"k": "fn", "x": fn})
    for p in out: p["x"] = re.sub(r"\s+", " ", p["x"]).strip()
    return [p for p in out if p["x"]]

book = {"v": 1, "title": "The New Market Wizards", "sub": "Conversations with America's Top Traders", "author": "Jack D. Schwager", "parts": [], "front": [], "back": []}
def words(ps): return sum(len(p["x"].split()) for p in ps)
def item(p): return {"x": p["x"], **({"h": 1} if p["k"] == "h" else {}), **({"fn": 1} if p["k"] == "fn" else {}), **({"blk": 1} if p.get("blk") else {})}
review = []
for s in secs:
    ps = paras(s["lines"])
    sid = "n-" + re.sub(r"[^a-z0-9]+", "-", (s.get("name") or s["title"]).lower()).strip("-")
    if s["kind"] == "iv":
        intro, qa = [], []
        for p in ps:
            if p["k"] == "q":
                if qa and not qa[-1]["a"]:
                    review.append((s["name"], qa[-1]["q"][:70], p["x"][:70])); qa[-1]["q"] += " " + p["x"]   # two bold paragraphs in a row
                else: qa.append({"q": p["x"], "a": []})
            elif qa: qa[-1]["a"].append(item(p))
            else: intro.append(item(p))
        after = []
        if qa:   # Schwager's closing comments: a new plain block (not a continued answer) after which no question follows
            A = qa[-1]["a"]; cut = next((k for k, an in enumerate(A) if an.get("blk")), None)
            if cut is not None: after = A[cut:]; qa[-1]["a"] = A[:cut]
        for x in qa:
            for an in x["a"]: an.pop("blk", None)
        for an in intro + after: an.pop("blk", None)
        ch = {"id": sid, "kind": "iv", "name": s["name"], "sub": s["sub"], "intro": intro, "qa": qa, "after": after, "words": words(ps)}
        if not qa: ch = {"id": sid, "kind": "essay", "title": s["name"] + ": " + s["sub"], "paras": intro, "words": words(ps)}
    else:
        ch = {"id": sid, "kind": "essay", "title": s["title"], "paras": [{k: v for k, v in item(p).items() if k != "blk"} for p in ps], "words": words(ps)}
    if s["part"]:
        if not book["parts"] or book["parts"][-1]["n"] != s["part"]["n"]: book["parts"].append(dict(s["part"], ch=[]))
        book["parts"][-1]["ch"].append(ch)
    elif s["title"].startswith(("Appendix", "Glossary")): book["back"].append(ch)
    else: book["front"].append(ch)

ivs = [c for p in book["parts"] for c in p["ch"] if c["kind"] == "iv"]
allc = book["front"] + [c for p in book["parts"] for c in p["ch"]] + book["back"]
print("%d sections, %d interviews, %d questions, %d words" % (len(allc), len(ivs), sum(len(c["qa"]) for c in ivs), sum(c["words"] for c in allc)))
for p in book["parts"]: print("Part", p["n"], p["title"], [c.get("name") or c["title"] for c in p["ch"]])
for c in ivs: print("  %-24s intro %2d  questions %3d  after %2d  words %6d" % (c["name"], len(c["intro"]), len(c["qa"]), len(c["after"]), c["words"]))
print("front:", [c["title"] for c in book["front"]], "back:", [c["title"] for c in book["back"]])
if a.check:
    print("\nREVIEW — two bold paragraphs in a row (is the 2nd an answer printed bold?):")
    for r in review: print("  ", r)
    print("\nREVIEW — plain paragraph ending with ? inside answers (a question not printed bold?):")
    for c in ivs:
        for qi, x in enumerate(c["qa"]):
            for an in x["a"]:
                if an["x"].rstrip('”"’ ').endswith("?") and len(an["x"]) < 160 and not an.get("fn"): print("   %s q%d: %s" % (c["name"], qi, an["x"][:110]))
if a.dump: json.dump(book, open(a.dump, "w"), ensure_ascii=False, indent=0)
if not a.check and not a.dump:
    from dslist import update, lock_write
    if len(ivs) < 15: sys.exit("too few interviews")
    raw = gzip.compress(json.dumps(book, separators=(",", ":"), ensure_ascii=False).encode(), 9)
    outp = os.path.join(APP, "datasets", a.id + ".bin"); lock_write(raw, outp)
    update({"id": a.id, "kind": "book", "order": 98, "title": book["title"], "date": a.date, "file": "data/" + a.id + ".bin", "count": len(ivs)})
    print("locked file:", outp, os.path.getsize(outp) // 1024, "KB")
