"""Read Screener.in "Export to Excel" files (the 'Data Sheet' tab) into plain numbers.

Works on a folder of .xlsx files or a .zip of them — even a zip whose end got cut off
during upload (it reads each file's own header, then checks its CRC).
"""
import io, os, re, struct, zlib, zipfile, glob
import openpyxl

def iter_xlsx(path):
    """Yield (file name, bytes) for every .xlsx in a folder or zip."""
    if os.path.isdir(path):
        for f in sorted(glob.glob(os.path.join(path, "*.xlsx"))):
            yield os.path.basename(f), open(f, "rb").read()
        return
    b = open(path, "rb").read(); p = 0
    while True:
        p = b.find(b"PK\x03\x04", p)
        if p < 0: break
        _, flag, meth, _, _, crc, cs, us, nl, el = struct.unpack("<HHHHHIIIHH", b[p + 4:p + 30])
        name = b[p + 30:p + 30 + nl].decode("utf-8", "replace"); start = p + 30 + nl + el
        if meth == 8:
            d = zlib.decompressobj(-15); data = d.decompress(b[start:]); used = len(b) - start - len(d.unused_data)
        else:
            data = b[start:start + cs]; used = cs
        if not (flag & 8) and (zlib.crc32(data) & 0xFFFFFFFF) != crc:
            raise ValueError("damaged file in zip: " + name)
        p = start + max(used, 1)
        if name.lower().endswith(".xlsx") and not os.path.basename(name).startswith("."):
            yield os.path.basename(name), data

MON = "Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec".split()
def _date(v):
    if v is None or v == "": return None
    if hasattr(v, "year"): return MON[v.month - 1] + " " + str(v.year)
    return str(v)
def _num(v):
    if v is None or v == "": return None
    if isinstance(v, (int, float)): return round(float(v), 4)
    try: return round(float(str(v).replace(",", "")), 4)
    except ValueError: return None

SECTIONS = {"PROFIT & LOSS": "pl", "QUARTERS": "q", "BALANCE SHEET": "bs", "CASH FLOW:": "cf", "CASH FLOW": "cf", "PRICE:": "price", "DERIVED:": "derived"}

def read_data_sheet(data):
    wb = openpyxl.load_workbook(io.BytesIO(data), data_only=True, read_only=True)
    ws = wb["Data Sheet"]
    out = {"meta": {}, "pl": {}, "q": {}, "bs": {}, "cf": {}, "price": {}, "derived": {}}
    sec = "meta"; dates = {}
    for row in ws.iter_rows(values_only=True):
        if not row or row[0] is None: continue
        label = str(row[0]).strip(); vals = list(row[1:11]) + [None] * (10 - len(row[1:11]))
        if label == "COMPANY NAME": out["name"] = str(row[1] or "").strip(); continue
        if label.upper() in SECTIONS:
            sec = SECTIONS[label.upper()]
            if sec == "price": out["price"]["Price"] = [_num(v) for v in vals]
            continue
        if label == "Quarters": sec = "q"; continue
        if label == "Report Date": dates[sec] = [_date(v) for v in vals]; continue
        if sec == "meta":
            if label != "META" and not label.endswith("VERSION"): out["meta"][label] = _num(row[1])
            continue
        out[sec][label] = [_num(v) for v in vals]
    # keep only the columns that have a date; price row follows the P&L dates
    res = {"name": out.get("name", ""), "meta": out["meta"]}
    for sec, dk in (("pl", "pl"), ("q", "q"), ("bs", "bs"), ("cf", "cf"), ("price", "pl"), ("derived", "pl")):
        ds = dates.get(dk, [None] * 10); keep = [i for i, d in enumerate(ds) if d]
        res[sec] = {"dates": [ds[i] for i in keep], "rows": {k: [v[i] for i in keep] for k, v in out[sec].items()}}
    return res
