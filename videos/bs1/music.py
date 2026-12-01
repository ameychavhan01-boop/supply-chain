"""Original lo-fi background music for the Balance Sheet School video (composed by code, no samples).
76 BPM. Soft electric piano (FM synthesis) looping Fmaj9 Em7 Dm9 Cmaj7 | Bbmaj7 Am7 Gm7 C9sus,
gentle bass, soft kick, light snare, lightly swung hi-hats, faint vinyl crackle, piano ducks on each kick.
Usage: python3 music.py <seconds> <out.wav>
"""
import sys
import numpy as np
from scipy.signal import butter, sosfilt

SR = 44100
BPM = 76
BEAT = 60.0 / BPM
BAR = 4 * BEAT
SWING = 0.58  # share of a beat taken by the first 8th note
rng = np.random.default_rng(7)

CHORDS = [  # (bass midi, voicing midi)
    (41, [57, 60, 64, 67]),  # Fmaj9 (rootless: A C E G)
    (40, [55, 59, 62, 64]),  # Em7   (G B D E)
    (38, [53, 57, 60, 64]),  # Dm9   (F A C E)
    (36, [55, 59, 60, 64]),  # Cmaj7 (G B C E)
    (46, [53, 57, 58, 62]),  # Bbmaj7 (F A Bb D)
    (45, [55, 57, 60, 64]),  # Am7   (G A C E)
    (43, [53, 58, 62, 65]),  # Gm7   (F Bb D F)
    (48, [55, 58, 62, 65]),  # C9sus (G Bb D F over C)
]


def hz(m):
    return 440.0 * 2 ** ((m - 69) / 12.0)


def env_adsr(n, a=0.005, d=0.3, s=0.6, r=0.25, hold=None):
    t = np.arange(n) / SR
    e = np.ones(n)
    a_n = max(1, int(a * SR))
    e[:a_n] = np.linspace(0, 1, a_n)
    dec = np.exp(-(t - a) / d) * (1 - s) + s
    e[a_n:] = dec[a_n:]
    if hold is not None:
        h = int(hold * SR)
        if h < n:
            rel = np.exp(-(t[h:] - hold) / r)
            e[h:] *= rel
    return e


def epiano(freq, dur, vel=1.0):
    """Rhodes-like FM tone with bell attack and slow tremolo."""
    n = int((dur + 1.2) * SR)
    t = np.arange(n) / SR
    idx = 1.6 * np.exp(-t / 0.35) + 0.25
    mod = np.sin(2 * np.pi * freq * t) * idx
    tone = np.sin(2 * np.pi * freq * t + mod)
    tone += 0.18 * np.sin(2 * np.pi * freq * 14 * t) * np.exp(-t / 0.03)  # tine click
    tone += 0.25 * np.sin(2 * np.pi * freq * 2 * t + 0.5 * mod) * np.exp(-t / 0.6)
    trem = 1 + 0.12 * np.sin(2 * np.pi * 4.2 * t)
    e = env_adsr(n, a=0.004, d=1.4, s=0.0, r=0.35, hold=dur)
    e = e * 0.85 + 0.15 * np.exp(-t / 3.0) * (t < dur)
    return tone * trem * e * vel


def bass(freq, dur, vel=1.0):
    n = int((dur + 0.3) * SR)
    t = np.arange(n) / SR
    x = np.sin(2 * np.pi * freq * t) + 0.3 * np.sin(2 * np.pi * freq * 2 * t) + 0.1 * np.sin(2 * np.pi * freq * 3 * t)
    x = np.tanh(1.4 * x)
    e = env_adsr(n, a=0.01, d=0.5, s=0.55, r=0.12, hold=dur)
    return x * e * vel


def kick():
    n = int(0.45 * SR)
    t = np.arange(n) / SR
    f = 45 + 75 * np.exp(-t / 0.045)
    ph = 2 * np.pi * np.cumsum(f) / SR
    x = np.sin(ph) * np.exp(-t / 0.16)
    x += 0.15 * rng.standard_normal(n) * np.exp(-t / 0.004)
    return np.tanh(1.5 * x)


def snare():
    n = int(0.35 * SR)
    t = np.arange(n) / SR
    noise = rng.standard_normal(n)
    sos = butter(2, [900, 6000], btype="band", fs=SR, output="sos")
    nz = sosfilt(sos, noise) * np.exp(-t / 0.09)
    body = np.sin(2 * np.pi * 185 * t) * np.exp(-t / 0.05)
    return 0.7 * nz + 0.5 * body


def hat(open_=False):
    n = int((0.25 if open_ else 0.08) * SR)
    t = np.arange(n) / SR
    sos = butter(4, 7000, btype="high", fs=SR, output="sos")
    return sosfilt(sos, rng.standard_normal(n)) * np.exp(-t / (0.09 if open_ else 0.022))


def add(buf, sig, start, gain=1.0):
    s = int(start * SR)
    if s >= len(buf):
        return
    e = min(len(buf), s + len(sig))
    buf[s:e] += sig[: e - s] * gain


def make_loop():
    """One 8-bar loop (~25.3 s) as separate stems."""
    L = int(8 * BAR * SR) + SR * 2
    keys, bas, kik, drum = (np.zeros(L) for _ in range(4))
    kick_times = []
    for b, (root, voicing) in enumerate(CHORDS):
        t0 = b * BAR
        # piano: chord on beat 1, soft re-hit pushed on the "and" of 2 (swung)
        for k, m in enumerate(voicing):
            strum = k * 0.012
            add(keys, epiano(hz(m), BEAT * 1.4, 0.55 + 0.1 * rng.random()), t0 + strum)
            add(keys, epiano(hz(m), BEAT * 2.0, 0.32 + 0.08 * rng.random()), t0 + BEAT + SWING * BEAT + strum)
        # bass: beat 1 and the "and" of 2, little pickup on 4
        add(bas, bass(hz(root), BEAT * 1.3, 0.9), t0)
        add(bas, bass(hz(root), BEAT * 1.2, 0.7), t0 + BEAT + SWING * BEAT)
        add(bas, bass(hz(root + 7), BEAT * 0.5, 0.5), t0 + 3 * BEAT + SWING * BEAT)
        # drums
        for kt in (0, BEAT + SWING * BEAT, 2 * BEAT):
            add(kik, kick(), t0 + kt, 0.85 if kt != BEAT + SWING * BEAT else 0.55)
            kick_times.append(t0 + kt)
        for st in (BEAT, 3 * BEAT):
            add(drum, snare(), t0 + st + 0.012, 0.42)
        for i in range(8):
            ht = (i // 2) * BEAT + (SWING * BEAT if i % 2 else 0)
            v = (0.22 if i % 2 == 0 else 0.13) * (0.8 + 0.4 * rng.random())
            add(drum, hat(open_=(i == 7 and b % 2 == 1)), t0 + ht, v)
    # sidechain: piano dips slightly on each kick
    duck = np.ones(L)
    for kt in kick_times:
        s = int(kt * SR)
        n = int(0.32 * SR)
        e = min(L, s + n)
        curve = 1 - 0.32 * np.exp(-np.arange(e - s) / SR / 0.11)
        duck[s:e] = np.minimum(duck[s:e], curve)
    keys *= duck
    return keys, bas, kik, drum


def lofi(x, cutoff):
    sos = butter(2, cutoff, btype="low", fs=SR, output="sos")
    return sosfilt(sos, x)


def main():
    secs = float(sys.argv[1])
    out = sys.argv[2]
    keys, bas, kik, drum = make_loop()
    loop_len = int(8 * BAR * SR)
    # tails of the loop wrap around so the loop is seamless
    def fold(x):
        y = x[:loop_len].copy()
        tail = x[loop_len:]
        y[: len(tail)] += tail
        return y
    keys, bas, kik, drum = (fold(s) for s in (keys, bas, kik, drum))
    mix = 0.55 * lofi(keys, 3800) + 0.42 * lofi(bas, 900) + 0.5 * kik + 0.38 * lofi(drum, 9000)
    n = int(secs * SR)
    reps = n // loop_len + 1
    full = np.tile(mix, reps)[:n]
    # every other 8 bars: drop the drums for the first 2 bars of the cycle? keep steady (calm) — only gentle level drift
    t = np.arange(n) / SR
    full *= 1 + 0.04 * np.sin(2 * np.pi * t / 97.0)
    # vinyl texture: faint hiss + random crackles
    hiss = lofi(rng.standard_normal(n), 5000) * 0.006
    crack = np.zeros(n)
    pos = rng.integers(0, n, size=int(secs * 6))
    crack[pos] = rng.uniform(-1, 1, size=len(pos)) * rng.uniform(0.05, 0.35, size=len(pos))
    sos = butter(2, [1500, 9000], btype="band", fs=SR, output="sos")
    crack = sosfilt(sos, crack) * 0.5
    full += hiss + crack
    # fade in / out
    fi, fo = int(2.5 * SR), int(4.0 * SR)
    full[:fi] *= np.linspace(0, 1, fi)
    full[-fo:] *= np.linspace(1, 0, fo)
    full = full / (np.max(np.abs(full)) + 1e-9) * 0.7
    st = np.stack([full, full], axis=1)
    # slight stereo width: delay right channel 9 ms
    d = int(0.009 * SR)
    st[d:, 1] = full[:-d]
    import soundfile as sf
    sf.write(out, st.astype(np.float32), SR, subtype="PCM_16")
    print("music", out, secs, "s")


if __name__ == "__main__":
    main()
