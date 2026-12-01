"""Final audio mix + mux.
Voice normalised to -16 LUFS, music to -27 LUFS (11 dB under the voice), soft SFX on top,
then the whole track normalised to -15 LUFS with true peak about -2 dB (two-pass loudnorm, linear).
Also writes a voice-only track normalised the same way.
Usage: python3 mix.py <outdir>   (needs outdir/voice.wav, music.wav, sfx.wav, video.mp4, timeline.json)
"""
import json, os, re, subprocess, sys

def run(args):
    r = subprocess.run(args, capture_output=True, text=True)
    if r.returncode:
        print(r.stderr[-3000:]); raise SystemExit(1)
    return r.stderr

def measure(src, I, TP=-2.0, pre=""):
    af = (pre + "," if pre else "") + f"loudnorm=I={I}:TP={TP}:LRA=11:print_format=json"
    err = run(["ffmpeg", "-hide_banner", "-i", src, "-af", af, "-f", "null", "-"])
    return json.loads(err[err.rindex("{"):err.rindex("}") + 1])

def norm(src, dst, I, TP=-2.0, pre="", extra=()):
    m = measure(src, I, TP, pre)
    af = (pre + "," if pre else "") + (f"loudnorm=I={I}:TP={TP}:LRA=11:measured_I={m['input_i']}:measured_TP={m['input_tp']}:"
                                       f"measured_LRA={m['input_lra']}:measured_thresh={m['input_thresh']}:offset={m['target_offset']}:linear=true")
    run(["ffmpeg", "-y", "-hide_banner", "-i", src, "-af", af, "-ar", "44100", "-ac", "2", *extra, dst])

def main():
    d = sys.argv[1]
    tl = json.load(open(os.path.join(d, "timeline.json")))
    total = tl["total"]
    here = os.path.dirname(os.path.abspath(__file__))
    if not os.path.exists(os.path.join(d, "music.wav")):
        subprocess.run([sys.executable, os.path.join(here, "music.py"), str(total + 1), os.path.join(d, "music.wav")], check=True)
    subprocess.run([sys.executable, os.path.join(here, "sfx.py"), os.path.join(d, "sfx.json"), str(total + 1), os.path.join(d, "sfx.wav")], check=True)
    # voice: gentle clean-up (high-pass, light compression) then -16 LUFS
    norm(os.path.join(d, "voice.wav"), os.path.join(d, "voice_n.wav"), -16, -3, pre="aresample=44100,highpass=f=70,acompressor=threshold=-20dB:ratio=2.5:attack=8:release=120:makeup=2")
    norm(os.path.join(d, "music.wav"), os.path.join(d, "music_n.wav"), -27, -8)
    run(["ffmpeg", "-y", "-hide_banner", "-i", os.path.join(d, "voice_n.wav"), "-i", os.path.join(d, "music_n.wav"), "-i", os.path.join(d, "sfx.wav"),
         "-filter_complex", "[2:a]volume=0.55[s];[0:a][1:a][s]amix=inputs=3:normalize=0:duration=first[m]", "-map", "[m]", "-ar", "44100", os.path.join(d, "mix_raw.wav")])
    norm(os.path.join(d, "mix_raw.wav"), os.path.join(d, "mix.wav"), -15, -2.7)
    norm(os.path.join(d, "voice_n.wav"), os.path.join(d, "voice_only.m4a"), -15, -2.7, extra=("-c:a", "aac", "-b:a", "96k"))
    # chapters metadata
    meta = [";FFMETADATA1", "title=Balance Sheet School — the complete animated course", "artist=Research Platform (JSR)"]
    chs = tl["chapters"]
    for i, ch in enumerate(chs):
        st = int(ch["start"] * 1000); en = int((chs[i + 1]["start"] if i + 1 < len(chs) else total) * 1000)
        name = ("Chapter %d · " % ch["num"] if ch["num"] else "") + ch["title"]
        meta += ["[CHAPTER]", "TIMEBASE=1/1000", f"START={st}", f"END={en}", "title=" + name]
    open(os.path.join(d, "chapters.txt"), "w").write("\n".join(meta) + "\n")
    run(["ffmpeg", "-y", "-hide_banner", "-i", os.path.join(d, "video.mp4"), "-i", os.path.join(d, "mix.wav"), "-i", os.path.join(d, "chapters.txt"),
         "-map", "0:v", "-map", "1:a", "-map_metadata", "2", "-map_chapters", "2", "-c:v", "copy", "-c:a", "aac", "-b:a", "112k", "-movflags", "+faststart", "-shortest",
         os.path.join(d, "final.mp4")])
    m = measure(os.path.join(d, "final.mp4"), -15)
    print("final loudness", m["input_i"], "LUFS, true peak", m["input_tp"], "dBTP")

if __name__ == "__main__":
    main()
