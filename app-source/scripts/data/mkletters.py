"""Shareholder letters for Learn > Shareholder letters (locked, like all copyrighted material in the app).

Usage: python3 app-source/scripts/data/mkletters.py <letters.pdf or .txt> --author bezos --id letters-bezos --date "3 Dec 2026"
Bezos PDF ("Jeff bezos annual letter [1997-2020]"): every letter starts with a line "YYYY. Title" followed by
"To our shareholders". Duplicate years (the PDF repeats 2013) keep the first copy. Text is not changed —
only line-wraps are joined back into paragraphs and short title lines are marked as sub-headings.
"""
import argparse, gzip, json, os, re, subprocess, sys, tempfile
HERE = os.path.dirname(os.path.abspath(__file__)); APP = os.path.dirname(os.path.dirname(HERE))
sys.path.insert(0, HERE)
from dslist import update, lock_write
ap = argparse.ArgumentParser(); ap.add_argument("src"); ap.add_argument("--author", required=True); ap.add_argument("--id", required=True); ap.add_argument("--date", required=True)
a = ap.parse_args()
AUTHORS = {"bezos": {"name": "Jeff Bezos", "org": "Amazon", "role": "Founder & CEO, Amazon"},
           "buffett": {"name": "Warren Buffett", "org": "Berkshire Hathaway", "role": "Chairman & CEO, Berkshire Hathaway"},
           "munger": {"name": "Charlie Munger", "org": "Berkshire Hathaway / Daily Journal", "role": "Vice Chairman, Berkshire Hathaway"},
           "marks": {"name": "Howard Marks", "org": "Oaktree Capital", "role": "Co-founder, Oaktree Capital"},
           "leonard": {"name": "Mark Leonard", "org": "Constellation Software", "role": "Founder, Constellation Software"}}
if a.src.lower().endswith(".pdf"):
    t = tempfile.NamedTemporaryFile(suffix=".txt", delete=False).name
    subprocess.run(["pdftotext", a.src, t], check=True, stderr=subprocess.DEVNULL); text = open(t, encoding="utf-8").read(); os.unlink(t)
else:
    text = open(a.src, encoding="utf-8").read()
lines = [l.replace("\f", "").rstrip() for l in text.split("\n")]
HEAD = re.compile(r"^((?:19|20)\d{2})\. (.{3,80})$")
starts = []
for i, l in enumerate(lines):
    m = HEAD.match(l.strip())
    # a real heading is followed (within 3 lines) by the salutation "To our shareholders"
    after_signoff = any(re.search(r"(Bezos|Chief Executive Officer|Amazon\.com, Inc)", lines[j]) for j in range(max(0, i - 4), i))
    if m and (after_signoff or any(re.match(r"^(To our share(holders|owners)|Dear share(holders|owners)|To the share(holders|owners))", (lines[j] if j < len(lines) else "").strip(), re.I) for j in range(i + 1, i + 4))):
        starts.append((i, int(m.group(1)), m.group(2).strip()))
letters, seen = [], set()
BULLET = re.compile(r"^[●•▪◦·-]\s*$")
for k, (i, y, title) in enumerate(starts):
    end = starts[k + 1][0] if k + 1 < len(starts) else len(lines)
    if y in seen: continue
    seen.add(y)
    body = lines[i + 1:end]
    paras, buf, bullet_next = [], [], False
    def flush(kind="p"):
        global buf
        if buf: paras.append({"t": kind, "x": re.sub(r"\s+", " ", " ".join(buf)).strip()}); buf = []
    for j, l in enumerate(body):
        s = l.strip()
        if not s: flush(); continue
        if BULLET.match(s): flush(); bullet_next = True; continue
        nxt = next((x.strip() for x in body[j + 1:j + 3] if x.strip()), "")
        is_head = (len(s) < 70 and not re.search(r"[.,:;!?”\"’)]$", s) and s[:1].isupper() and not buf and (not nxt or nxt[:1].isupper()) and len(s.split()) <= 10)
        if is_head and not s.lower().startswith(("to our", "jeffrey", "founder", "sincerely")):
            flush(); paras.append({"t": "h", "x": s}); continue
        if bullet_next and not buf: kind_b = True
        buf.append(s)
        ends = re.search(r"[.:!?”\"’)]$", s) and len(s) < 64
        if ends: flush("li" if bullet_next else "p"); bullet_next = False
    flush("li" if bullet_next else "p")
    merged = []  # join paragraphs split by a page break (previous one has no ending punctuation, next starts lower-case)
    for q in paras:
        if merged and q["t"] in ("p", "li") and merged[-1]["t"] in ("p", "li") and not re.search(r"[.:!?”\"’)]$", merged[-1]["x"]) and q["x"][:1].islower():
            merged[-1]["x"] += " " + q["x"]
        else: merged.append(q)
    paras = merged
    letters.append({"y": y, "title": title, "paras": paras, "words": sum(len(p["x"].split()) for p in paras)})
letters.sort(key=lambda l: l["y"])
if not letters: sys.exit("no letters found")
au = dict(AUTHORS.get(a.author, {"name": a.author}), id=a.author)
raw = gzip.compress(json.dumps({"v": 1, "author": au, "letters": letters}, separators=(",", ":"), ensure_ascii=False).encode(), 9)
outp = os.path.join(APP, "datasets", a.id + ".bin"); lock_write(raw, outp)
update({"id": a.id, "kind": "letters", "order": 98, "title": au["name"], "author": a.author, "date": a.date, "file": "data/" + a.id + ".bin",
        "years": [l["y"] for l in letters], "count": len(letters)})
print("%s: %d letters %d–%d, %d words, %d KB locked" % (a.id, len(letters), letters[0]["y"], letters[-1]["y"], sum(l["words"] for l in letters), os.path.getsize(outp) // 1024))
for l in letters: print("  %d  %-55s %5d words  %3d paragraphs" % (l["y"], l["title"][:55], l["words"], len(l["paras"])))
