"""Soft sound effects synthesised in code (no samples): whoosh on scene changes, pop when something appears,
tick for quiz countdown, ding for the right answer, riser for chapter titles.
Usage: python3 sfx.py <sfx.json> <seconds> <out.wav>
"""
import json, sys
import numpy as np
import soundfile as sf
from scipy.signal import butter, sosfilt

SR = 44100
rng = np.random.default_rng(3)

def env(n, a, d):
    t = np.arange(n) / SR
    e = np.minimum(1, t / max(a, 1e-4)) * np.exp(-np.maximum(0, t - a) / d)
    return e

def whoosh():
    n = int(0.7 * SR); t = np.arange(n) / SR
    x = rng.standard_normal(n)
    out = np.zeros(n)
    # sweep a band-pass by processing in short blocks
    blk = 1024
    for s in range(0, n, blk):
        f = 400 + 3200 * np.sin(np.pi * min(1, s / n)) ** 2
        sos = butter(2, [f * 0.6, min(f * 1.6, 20000)], btype="band", fs=SR, output="sos")
        out[s:s + blk] = sosfilt(sos, x[s:s + blk])
    e = np.sin(np.pi * np.clip(t / 0.7, 0, 1)) ** 1.5
    return out * e * 0.5

def pop():
    n = int(0.16 * SR); t = np.arange(n) / SR
    f = 900 * np.exp(-t / 0.05) + 520
    x = np.sin(2 * np.pi * np.cumsum(f) / SR) * env(n, 0.002, 0.035)
    return x * 0.35

def tick():
    n = int(0.08 * SR)
    x = rng.standard_normal(n)
    sos = butter(2, [1800, 4200], btype="band", fs=SR, output="sos")
    return sosfilt(sos, x) * env(n, 0.001, 0.012) * 0.9

def ding():
    n = int(1.6 * SR); t = np.arange(n) / SR
    x = sum(a * np.sin(2 * np.pi * f * t) * np.exp(-t / d) for f, a, d in ((1318.5, 0.5, 0.6), (1975.5, 0.3, 0.45), (2637, 0.15, 0.3), (659.25, 0.25, 0.9)))
    x2 = np.zeros(n); off = int(0.11 * SR)
    x2[off:] = sum(a * np.sin(2 * np.pi * f * t[: n - off]) * np.exp(-t[: n - off] / d) for f, a, d in ((1760, 0.45, 0.6), (2637, 0.2, 0.4)))
    return (x + x2) * np.minimum(1, t / 0.004) * 0.35

def riser():
    n = int(1.6 * SR); t = np.arange(n) / SR
    x = rng.standard_normal(n)
    sos = butter(2, [300, 5000], btype="band", fs=SR, output="sos")
    nz = sosfilt(sos, x) * (t / 1.6) ** 2 * 0.25
    tone = np.sin(2 * np.pi * (220 + 220 * t / 1.6) * t) * 0.08 * (t / 1.6)
    hit_t = t - 1.2
    hit = np.where(hit_t > 0, np.sin(2 * np.pi * 110 * hit_t) * np.exp(-np.maximum(hit_t, 0) / 0.25), 0) * 0.35
    e = np.where(t < 1.25, 1, np.exp(-(t - 1.25) / 0.08))
    return (nz + tone) * e + hit

LIB = {"whoosh": (whoosh(), 0.38), "pop": (pop(), 0.22), "tick": (tick(), 0.35), "ding": (ding(), 0.5), "riser": (riser(), 0.45)}

def main():
    ev = json.load(open(sys.argv[1])); secs = float(sys.argv[2]); out = sys.argv[3]
    buf = np.zeros(int(secs * SR) + SR * 2)
    for e in ev:
        sig, g = LIB[e["k"]]
        st = int(e["t"] * SR) - (int(1.2 * SR) if e["k"] == "riser" else 0)
        st = max(0, st)
        en = min(len(buf), st + len(sig))
        buf[st:en] += sig[: en - st] * g
    buf = buf[: int(secs * SR)]
    sf.write(out, np.stack([buf, buf], 1).astype(np.float32), SR, subtype="PCM_16")
    print("sfx", len(ev), "events")

if __name__ == "__main__":
    main()
