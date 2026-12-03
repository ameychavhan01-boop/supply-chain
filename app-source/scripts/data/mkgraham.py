"""The Intelligent Investor (Revised Edition, Graham + Zweig) for Learn > Books (LOCKED, like all books).

Usage: python3 app-source/scripts/data/mkgraham.py <book.pdf> --id book-intelligent-investor --date "3 Dec 2026"
Reads word boxes (pdftotext -bbox-layout) so it can drop page headers, page numbers, footnote blocks
(smaller text at the bottom of a page), superscript note marks and the website watermark.
Text is not changed: only line-wraps and hyphen splits are joined back into paragraphs.
Page ranges below are for Amey's PDF (641 pages). If another copy is used, check the START table.
"""
import argparse, gzip, html, json, os, re, statistics, subprocess, sys, tempfile
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
from dslist import update, lock_write
ap = argparse.ArgumentParser(); ap.add_argument("src"); ap.add_argument("--id", required=True); ap.add_argument("--date", required=True)
a = ap.parse_args(); APP = os.path.dirname(os.path.dirname(HERE))

TITLES = ["Investment versus Speculation: Results to Be Expected by the Intelligent Investor", "The Investor and Inflation",
  "A Century of Stock-Market History: The Level of Stock Prices in Early 1972", "General Portfolio Policy: The Defensive Investor",
  "The Defensive Investor and Common Stocks", "Portfolio Policy for the Enterprising Investor: Negative Approach",
  "Portfolio Policy for the Enterprising Investor: The Positive Side", "The Investor and Market Fluctuations", "Investing in Investment Funds",
  "The Investor and His Advisers", "Security Analysis for the Lay Investor: General Approach", "Things to Consider About Per-Share Earnings",
  "A Comparison of Four Listed Companies", "Stock Selection for the Defensive Investor", "Stock Selection for the Enterprising Investor",
  "Convertible Issues and Warrants", "Four Extremely Instructive Case Histories", "A Comparison of Eight Pairs of Companies",
  "Shareholders and Managements: Dividend Policy", "“Margin of Safety” as the Central Concept of Investment"]
# (graham start page, commentary start page) for chapters 1..20 — pages are 1-based PDF pages
START = [(32, 49), (61, 72), (79, 94), (102, 115), (126, 138), (147, 159), (169, 193), (202, 227), (240, 256), (271, 286), (294, 316),
         (324, 336), (344, 353), (361, 381), (390, 410), (417, 432), (436, 452), (460, 487), (501, 511), (526, 539)]
FRONT = [("buffett", "Preface to the Fourth Edition", "Warren E. Buffett", 9, 11), ("note", "A Note About Benjamin Graham", "Jason Zweig", 11, 15),
         ("intro", "Introduction: What This Book Expects to Accomplish", "Benjamin Graham", 15, 26), ("intro-c", "Commentary on the Introduction", "Jason Zweig", 26, 32)]
BACK = [("post", "Postscript", "Benjamin Graham", 546, 549), ("post-c", "Commentary on the Postscript", "Jason Zweig", 549, 551), ("appx", "Appendixes", "Graham, Buffett & others", 551, 593)]

tmp = tempfile.mkdtemp(); out = os.path.join(tmp, "bb.html")
subprocess.run(["pdftotext", "-bbox-layout", a.src, out], check=True, stderr=subprocess.DEVNULL)
X = open(out, encoding="utf-8", errors="replace").read()
PAGES = re.findall(r"<page [^>]*>(.*?)</page>", X, re.S)

def page_lines(n):
    """Lines of page n (1-based) as dicts: x, y, h, text. Headers, numbers, watermark, footnotes removed."""
    L = []
    for m in re.finditer(r'<line xMin="([\d.]+)" yMin="([\d.]+)" xMax="[\d.]+" yMax="([\d.]+)">(.*?)</line>', PAGES[n - 1], re.S):
        x, y0, y1 = float(m.group(1)), float(m.group(2)), float(m.group(3)); h = y1 - y0
        ws = re.findall(r'<word xMin="[\d.]+" yMin="([\d.]+)" xMax="[\d.]+" yMax="([\d.]+)">([^<]*)</word>', m.group(4))
        words = []
        for wy0, wy1, w in ws:
            w = html.unescape(w); wh = float(wy1) - float(wy0)
            if re.fullmatch(r"[\d*†‡§]+", w) and wh < 0.85 * h and words: continue   # superscript note mark
            words.append(w)
        t = " ".join(words).strip()
        if not t or "fx1618" in t or y0 < 45: continue
        L.append({"x": x, "y": y0, "h": h, "t": t})
    if not L: return L
    body = statistics.mode([round(l["h"], 1) for l in L])
    last_body = max((i for i, l in enumerate(L) if l["h"] >= body - 0.3), default=len(L) - 1)
    L = L[:last_body + 1]                                     # footnote block = small lines after the last body line
    for l in L: l["q"] = l["h"] < body - 0.8 and len(l["t"]) > 1
    if re.fullmatch(r"\d{1,3}", L[-1]["t"]): L.pop()          # page number at the bottom (postscript/commentary first pages)
    return L

def paras(p0, p1, skip_title=None):
    out, prev, left = [], None, None
    for n in range(p0, p1):
        L = page_lines(n)
        if not L: continue
        lx = min(l["x"] for l in L)
        for i, l in enumerate(L):
            t = l["t"]
            if n == p0 and skip_title is not None and i < 8:
                low = re.sub(r"\W", "", t.lower())
                if re.fullmatch(r"(chapter\d+|commentaryon(chapter\d+|the(introduction|postscript)|postscript)|introduction|appendixes|postscript)", low) or (low and low in skip_title): continue
            if len(t) == 1 and t.isupper() and l["h"] > 14:   # drop cap: glue to the next line
                l2 = L[i + 1] if i + 1 < len(L) else None
                if l2: l2["t"] = t + l2["t"]
                continue
            kind = "q" if l["q"] else "p"
            new = prev is None or kind != prev["k"] or l["x"] > lx + 6 or (prev["n"] == n and l["y"] - prev["y"] > 1.7 * l["h"])
            if prev and prev["n"] != n and kind == prev["k"] and l["x"] <= lx + 6: new = False   # continues from last page
            if new: out.append({"k": kind, "x": t})
            else:
                if out[-1]["x"].endswith("-") and t[:1].islower(): out[-1]["x"] = out[-1]["x"][:-1] + t
                else: out[-1]["x"] += " " + t
            prev = {"k": kind, "n": n, "y": l["y"]}
    res, bullet = [], False
    for p in out:
        x = re.sub(r"\s+", " ", p["x"]).strip()
        if re.fullmatch(r"[\u2022\s]+", x): bullet = True; continue          # bullet marks: next paragraph is a list item
        if not x or len(x) <= 3 or (p["k"] == "q" and len(x) < 12) or not re.search(r"[A-Za-z]{3}", x): continue   # chart labels / scan specks
        d = {"x": x}
        if bullet: d["li"] = 1; bullet = False
        if p["k"] == "q": d["q"] = 1
        elif len(x) < 70 and not re.search(r"[.,:;!?”\")]$", x) and x[:1].isupper(): d["h"] = 1
        res.append(d)
    return res

def words(ps): return sum(len(p["x"].split()) for p in ps)
book = {"v": 1, "title": "The Intelligent Investor", "sub": "The Definitive Book on Value Investing · Revised Edition", "author": "Benjamin Graham", "with": "Commentary by Jason Zweig", "front": [], "ch": [], "back": []}
key = lambda s: re.sub(r"\W", "", s.lower())
for k, (g0, z0) in enumerate(START):
    nxt = START[k + 1][0] if k + 1 < len(START) else BACK[0][3]
    g = paras(g0, z0, key(TITLES[k])); z = paras(z0, nxt, "")
    book["ch"].append({"n": k + 1, "title": TITLES[k], "g": g, "z": z, "gw": words(g), "zw": words(z)})
for lst, src in (("front", FRONT), ("back", BACK)):
    for sid, title, by, p0, p1 in src:
        ps = paras(p0, p1, key(title) + key(by))
        book[lst].append({"id": sid, "title": title, "by": by, "p": ps, "w": words(ps)})
for c in book["ch"]:
    if c["gw"] < 1500 or c["zw"] < 700: sys.exit("chapter %d looks too short (%d / %d words)" % (c["n"], c["gw"], c["zw"]))
raw = gzip.compress(json.dumps(book, separators=(",", ":"), ensure_ascii=False).encode(), 9)
outp = os.path.join(APP, "datasets", a.id + ".bin"); lock_write(raw, outp)
update({"id": a.id, "kind": "book", "order": 96, "title": book["title"], "date": a.date, "file": "data/" + a.id + ".bin", "count": len(book["ch"])})
tw = sum(c["gw"] + c["zw"] for c in book["ch"]) + sum(s["w"] for s in book["front"] + book["back"])
print("%s: %d chapters, %d words, %d KB locked" % (a.id, len(book["ch"]), tw, os.path.getsize(outp) // 1024))
for c in book["ch"]: print("  Ch %2d  Graham %5d words %3d paras | Zweig %5d words %3d paras  %s" % (c["n"], c["gw"], len(c["g"]), c["zw"], len(c["z"]), c["title"][:40]))
for s in book["front"] + book["back"]: print("  %-8s %5d words  %s" % (s["id"], s["w"], s["title"]))
if os.environ.get("BOOK_DUMP"): json.dump(book, open(os.environ["BOOK_DUMP"], "w"), ensure_ascii=False, indent=0)
