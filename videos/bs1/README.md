# Balance Sheet School — animated video course

Makes `video/balance-sheet-school.mp4` (about 37 min, 1080p, 8 chapters + intro) and the voice-only track.
Every number comes from the app's real Screener data (`app-source/src/learnx/bsdata.js`) via `data.js`, using the same formulas as the lessons.

## Files
- `script.js` — the whole script: scenes, captions (`say`), what each scene shows. Edit this to change the video.
- `data.js` — loads the real data + formulas. `speak.js` — turns numbers/acronyms into words for the voice.
- `engine.js` — canvas animation engine (scene types: intro, title, bullets, grid, photo, twoSides, scale, bsheet, screener, formula, table, years, hbars, cards2, donut, quiz, recap, end).
- `tts.py` — voice: Kokoro TTS (kokoro-onnx v1.0), voice `am_michael`, speed 0.97, US English; one chunk per caption, silences trimmed, timeline built from real chunk lengths.
- `music.py` — original lo-fi music (76 BPM, electric piano Fmaj9 Em7 Dm9 Cmaj7 | Bbmaj7 Am7 Gm7 C9sus, bass, soft kick/snare, swung hats, vinyl crackle, piano ducks on kicks).
- `sfx.py` — soft whoosh / pop / tick / ding / riser, made in code.
- `mix.py` — voice −16 LUFS, music 11 dB under it, SFX; final −15 LUFS, peak about −2 dBTP; adds chapter markers; voice-only track.
- `render.js` — renders frames with Playwright Chromium and encodes with ffmpeg (4 workers).
- `publish.py` — copies the video into `video/` and writes `app-source/src/learnx/bsvideo.js` (chapter times for the app's "Video course" tab).

## Make it
Needs: `pip install kokoro-onnx soundfile scipy`, the Kokoro files `kokoro-v1.0.onnx` + `voices-v1.0.bin` in `$KOKORO_DIR` (default `/tmp/claude-0/vid/voices`), ffmpeg, Playwright.
```
O=/tmp/claude-0/vid/full
node videos/bs1/build.js $O            # script -> script.json (checks captions)
python3 videos/bs1/tts.py $O/script.json $O
node videos/bs1/render.js $O still 12,80,300   # quick PNG checks
node videos/bs1/render.js $O 30 4      # ~25 min
python3 videos/bs1/mix.py $O
python3 videos/bs1/publish.py $O
python3 app-source/build.py
```
Keep the MP4 under 100 MB (GitHub limit): x264 CRF 27 + AAC 112k ≈ 85–95 MB for 37 min.
