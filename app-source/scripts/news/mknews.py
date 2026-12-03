"""Save one batch of Gmail news (Bloomberg newsletters or Screener watchlist updates) as a LOCKED, append-only file.

usage: python3 app-source/scripts/news/mknews.py <batch.json>
       python3 app-source/scripts/news/mknews.py --checked bloomberg|screener <to_unix>   (a run that found no new email)

The batch JSON (written by the 12-hour news task, never committed) is:
  { "src": "bloomberg" | "screener", "from": <unix>, "to": <unix>, "items": [ ... ] }
Every item: mid (Gmail message id), t (unix seconds of the email), mail = https://mail.google.com/mail/u/0/#all/<threadId> (opens the original email).
Bloomberg item: { mid, t, mail, nl, h, s, url?, tags[], co[{n, nse?}], imp 1-3, in true/false }
   h = short headline IN OUR OWN WORDS, s = summary IN OUR OWN WORDS (max 360 chars; never copy Bloomberg's text),
   url = the bloomberg.com article/newsletter link if the email has one (tracking removed), imp 3 = big for Indian markets.
   One email can give several items (one per story); mid is then "<message id>-1", "-2", ...
Screener item:  { mid, t, mail, day "YYYY-MM-DD" (India date of the email), co, nse?, kind "ann"|"insider"|"screen"|"other", cat, x, imp 1-3 }
   co = company name as Screener writes it, x = the exchange filing title as given (a public filing title).

Rules: old files are NEVER changed or deleted (each run adds a new file). Nothing is written in plain text:
the batch is gzipped and locked with the PUBLIC key (no password needed here; only Amey's iPad can open it).
Public info kept in datasets/list.json: run times and counts only.
"""
import gzip, json, os, re, sys, time
from datetime import datetime, timezone, timedelta
HERE = os.path.dirname(os.path.abspath(__file__)); APP = os.path.dirname(os.path.dirname(HERE))
sys.path.insert(0, os.path.join(APP, "scripts", "data"))
import dslist  # noqa: E402

IST = timezone(timedelta(hours=5, minutes=30))
META = {"bloomberg": {"title": "Bloomberg", "order": 2}, "screener": {"title": "Screener", "order": 3}}
CATS = ["Results", "Order / contract", "Fund raise", "Deal / M&A", "Management change", "Dividend / buyback", "Insider trade",
        "Credit rating", "Penalty / legal", "Analyst / investor meet", "Capacity / plant", "Screen alert", "Other"]


def fail(msg):
    sys.exit("mknews: " + msg)


def check(b):
    src = b.get("src")
    if src not in META: fail("src must be bloomberg or screener")
    if not isinstance(b.get("from"), int) or not isinstance(b.get("to"), int) or b["to"] < b["from"]: fail("from/to must be unix seconds, to >= from")
    seen = set()
    for i, x in enumerate(b.get("items") or []):
        w = "item %d: " % i
        for k in ("mid", "t", "mail"):
            if k not in x: fail(w + "missing " + k)
        if not re.match(r"^https://mail\.google\.com/mail/u/0/#all/[0-9a-f]+$", x["mail"]): fail(w + "mail must be https://mail.google.com/mail/u/0/#all/<threadId>")
        if x["mid"] in seen: fail(w + "duplicate mid")
        seen.add(x["mid"])
        if x.get("imp") not in (1, 2, 3): fail(w + "imp must be 1, 2 or 3")
        if src == "bloomberg":
            for k in ("nl", "h", "s"):
                if not x.get(k): fail(w + "missing " + k)
            if len(x["s"]) > 360: fail(w + "summary longer than 360 characters (write it shorter, in your own words)")
            if len(x["h"]) > 160: fail(w + "headline too long")
            if x.get("url"):
                if not re.match(r"^https://(www\.)?bloomberg\.com/", x["url"]): fail(w + "url must be a https://www.bloomberg.com/ link")
                x["url"] = re.sub(r"\?.*$", "", x["url"])  # tracking removed
            x.setdefault("tags", []); x.setdefault("co", []); x["in"] = bool(x.get("in"))
        else:
            for k in ("day", "co", "kind", "cat", "x"):
                if not x.get(k): fail(w + "missing " + k)
            if x["cat"] not in CATS: fail(w + "cat must be one of " + ", ".join(CATS))
            if x["kind"] not in ("ann", "insider", "screen", "other"): fail(w + "kind must be ann, insider, screen or other")
            if not re.match(r"^\d{4}-\d{2}-\d{2}$", x["day"]): fail(w + "day must be YYYY-MM-DD")
    return src


def entry(src):
    L = json.load(open(dslist.LISTP)) if os.path.exists(dslist.LISTP) else []
    e = [x for x in L if x["id"] == "news-" + src]
    return e[0] if e else {"id": "news-" + src, "kind": "news", "src": src, "title": META[src]["title"], "order": META[src]["order"], "count": 0, "last": 0, "chunks": []}


def stamp(t):
    d = datetime.fromtimestamp(t, IST)
    return d.strftime("%-d %b %Y, %-I:%M %p")


def main():
    a = sys.argv[1:]
    if len(a) == 3 and a[0] == "--checked":
        src, to = a[1], int(a[2])
        if src not in META: fail("src must be bloomberg or screener")
        e = entry(src); e["checked"] = to; e["last"] = max(e.get("last", 0), to); e["date"] = stamp(to)
        dslist.update(e); print("checked", src, stamp(to)); return
    if len(a) != 1: fail(__doc__)
    b = json.load(open(a[0])); src = check(b)
    items = sorted(b.get("items") or [], key=lambda x: -x["t"])
    e = entry(src)
    if not items:
        e["checked"] = b["to"]; e["last"] = max(e.get("last", 0), b["to"]); e["date"] = stamp(b["to"]); dslist.update(e); print("no new items;", src, "checked", stamp(b["to"])); return
    run = datetime.fromtimestamp(b["to"], IST).strftime("%Y%m%d-%H%M")
    fid = "news-%s-%s" % (src, run); out = os.path.join(APP, "datasets", fid + ".bin")
    if os.path.exists(out): fail(out + " already exists (old files are never replaced)")
    raw = gzip.compress(json.dumps({"src": src, "from": b["from"], "to": b["to"], "items": items}, ensure_ascii=False, separators=(",", ":")).encode())
    dslist.lock_write(raw, out)
    e["chunks"] = e.get("chunks", []) + [{"f": "data/" + fid + ".bin", "a": b["from"], "b": b["to"], "n": len(items)}]
    e["count"] = sum(c["n"] for c in e["chunks"]); e["last"] = max(e.get("last", 0), b["to"]); e["checked"] = b["to"]; e["date"] = stamp(b["to"])
    dslist.update(e)
    print("saved %d %s items -> %s (total %d)" % (len(items), src, os.path.relpath(out, APP), e["count"]))


if __name__ == "__main__":
    main()
