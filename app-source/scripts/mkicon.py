# Makes the app icons (assets/icon-180.png, assets/icon-512.png): round black "EQ" badge (white letters) with a gold ring
# on the app's dark navy background. Run once when the icon design changes:  python3 app-source/scripts/mkicon.py
# Needs Pillow and the Inter font (any bold font works; edit FONT below).
import os
from PIL import Image, ImageDraw, ImageFont

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "assets")
FONT = "/usr/share/fonts/opentype/inter/Inter-ExtraBold.otf"
os.makedirs(OUT, exist_ok=True)

def make(size):
    S = size * 4
    im = Image.new("RGB", (S, S), (11, 16, 32))
    d = ImageDraw.Draw(im)
    c, R = S / 2, S * 0.40
    gold = (245, 184, 61)
    d.ellipse([c - R, c - R, c + R, c + R], fill=(10, 10, 10), outline=gold, width=int(S * 0.022))
    f = ImageFont.truetype(FONT, int(S * 0.27))
    text, track = "EQ", S * 0.02
    ws = [d.textbbox((0, 0), ch, font=f) for ch in text]
    total = sum(b[2] - b[0] for b in ws) + track * (len(text) - 1)
    x = c - total / 2
    top = min(b[1] for b in ws); bot = max(b[3] for b in ws)
    y = c - (top + bot) / 2
    for ch, b in zip(text, ws):
        d.text((x - b[0], y), ch, font=f, fill=(255, 255, 255))
        x += (b[2] - b[0]) + track
    return im.resize((size, size), Image.LANCZOS)

for n in (180, 512):
    make(n).save(os.path.join(OUT, "icon-%d.png" % n))
print("icons saved in", OUT)
