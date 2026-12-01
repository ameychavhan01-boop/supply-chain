"""Voice for the Balance Sheet School video.
Kokoro TTS (kokoro-onnx v1.0), voice am_michael, speed 0.97, US English.
Each beat (one caption chunk) is made separately, silences trimmed, and the animation timeline is built from the real
length of every chunk. Chunks are cached by text, so re-running only makes changed lines.
Usage: python3 tts.py <script.json> <outdir>   ->  outdir/timeline.json, outdir/voice.wav, outdir/sfx.json
"""
import hashlib, json, os, sys
import numpy as np
import soundfile as sf

VOICES = os.environ.get("KOKORO_DIR", "/tmp/claude-0/vid/voices")
VOICE, SPEED, LANG = "am_michael", 0.97, "en-us"
SR = 24000
GAP = 0.32        # silence after each beat
SCENE_TAIL = 0.55  # extra silence at the end of each scene
LEAD = 0.25        # silence before the first word of a scene

def trim(a, thr=0.012, pad=0.04):
    idx = np.where(np.abs(a) > thr)[0]
    if len(idx) == 0:
        return a[:0]
    s = max(0, idx[0] - int(pad * SR)); e = min(len(a), idx[-1] + int(pad * SR))
    out = a[s:e].copy()
    f = int(0.008 * SR)
    out[:f] *= np.linspace(0, 1, f); out[-f:] *= np.linspace(1, 0, f)
    return out

def main():
    script = json.load(open(sys.argv[1]))
    out = sys.argv[2]
    cache = os.path.join(out, "tts_cache"); os.makedirs(cache, exist_ok=True)
    kok = None
    voice = []
    t = 0.0
    sfx = []
    tl_scenes = []
    for si, sc in enumerate(script["scenes"]):
        start = t
        beats = []
        lt = LEAD
        voice.append(np.zeros(int(LEAD * SR), np.float32))
        for b in sc["beats"]:
            if b.get("pause"):
                d = float(b["pause"])
                voice.append(np.zeros(int(d * SR), np.float32))
                beats.append({"t": round(lt, 3), "d": d, "text": b.get("text", "")})
                if sc["type"] == "quiz":
                    for k in range(int(d)):
                        sfx.append({"t": start + lt + k, "k": "tick"})
                lt += d
                continue
            key = hashlib.sha1((VOICE + str(SPEED) + b["tts"]).encode()).hexdigest()[:16]
            fn = os.path.join(cache, key + ".wav")
            if not os.path.exists(fn):
                if kok is None:
                    from kokoro_onnx import Kokoro
                    kok = Kokoro(os.path.join(VOICES, "kokoro-v1.0.onnx"), os.path.join(VOICES, "voices.bin"))
                a, sr = kok.create(b["tts"], voice=VOICE, speed=SPEED, lang=LANG)
                assert sr == SR
                sf.write(fn, trim(np.asarray(a, np.float32)), SR)
            a, _ = sf.read(fn, dtype="float32")
            d = len(a) / SR + GAP
            voice.append(a); voice.append(np.zeros(int(GAP * SR), np.float32))
            beats.append({"t": round(lt, 3), "d": round(d, 3), "text": b["text"]})
            lt += d
        extra = max(SCENE_TAIL, float(sc.get("min", 0)) - lt)
        voice.append(np.zeros(int(extra * SR), np.float32))
        lt += extra
        dur = lt
        # sound design cues
        if sc["type"] in ("title", "intro"):
            sfx.append({"t": start, "k": "riser"})
        elif si > 0:
            sfx.append({"t": start, "k": "whoosh"})
        for j, b in enumerate(beats):
            if j and b["text"] and sc["type"] not in ("quiz",):
                sfx.append({"t": start + b["t"], "k": "pop"})
        if sc["type"] == "quiz" and len(beats) > 2:
            sfx.append({"t": start + beats[2]["t"], "k": "ding"})
        if sc["type"] == "recap":
            pass
        rec = {k: v for k, v in sc.items() if k != "beats"}
        rec.update({"start": round(start, 3), "dur": round(dur, 3), "beats": beats})
        tl_scenes.append(rec)
        t += dur
        print(f"scene {si:3d} {sc['type']:9s} {dur:6.1f}s  total {t/60:5.1f} min", flush=True)
    chapters = script["chapters"]
    for ci, ch in enumerate(chapters):
        ch["start"] = next(s["start"] for s in tl_scenes if s["ch"] == ci)
    wav = np.concatenate(voice)
    sf.write(os.path.join(out, "voice.wav"), wav, SR, subtype="PCM_16")
    total = len(wav) / SR
    json.dump({"total": round(total, 3), "chapters": chapters, "scenes": tl_scenes}, open(os.path.join(out, "timeline.json"), "w"))
    json.dump(sfx, open(os.path.join(out, "sfx.json"), "w"))
    print("voice", round(total / 60, 2), "min")

if __name__ == "__main__":
    main()
