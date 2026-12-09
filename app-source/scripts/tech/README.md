# Technicals data (private chart file)

Amey's Technicals tab shows 5-minute candles (15m and 1h are built in the app from the 5m candles, counted from 9:15 AM).
The candles come from Zerodha and live ONLY on Amey's iPad (IndexedDB `eqTech`). **Never commit candle data**
(`clean.json`, `*.eqt`). Only these scripts and `tokens.txt` (Zerodha instrument tokens, not secret) are in the repo.

## Make / update the file (when Amey says "update charts")
1. For every line in `tokens.txt` call the Zerodha tool `market` with `mode: historical`, `interval: 5minute`,
   `from_date` = the day after the last date in the app (Technicals > (i) shows it) `09:15:00`, `to_date` = last trading day `15:30:00`.
   (5minute allows about 100 days per call.) Big replies are saved as tool-result files; write `SYM <result-id>` per line
   in a map file IN THE CALL ORDER.
2. `python3 clean.py <map file> <tool-results folder> <scratchpad>/clean.json` — must show every symbol, no PROBLEMS
   (it also compares each day's last candle with our NSE closes in `research/prices/nse/`).
3. `python3 pack.py <scratchpad>/clean.json <scratchpad>/EQ-Charts-5min-<from>-<to>.eqt` (`--since YYYY-MM-DD`, `--only A,B`).
4. Send the .eqt with SendUserFile (from the scratchpad, never the repo). Amey: save to Files → Technicals → Import data.
   Importing merges by time (no duplicate candles; the same candle again = replaced).

Notes: Zerodha's F&O stock candles ended at 3:10–3:15 PM from 9 Sep to 4 Dec 2026 and run to 3:25 PM from 7 Dec
(indices always to 3:25 PM). 8 Nov 2026 = Diwali Muhurat session (2:20 PM onward). Prices are not adjusted for splits/bonus.
F&O list = 218 stocks as of 8 Dec 2026 + Nifty 50 (256265) + Nifty Bank (260105).

## Check the RSI switch lines (divergences, ◆ key levels, zones) — after ANY change to tech.js
The app's rules live in `src/tech/tech.js` (`divs`, `srm`, `lvl`). Independent Python versions: `divcheck.py`
(bar-by-bar copy of the standard TradingView RSI Divergence rule: RSI 14, pivots 5 left / 5 right, 5–60 candles
between swings, regular + hidden, first 120 candles skipped) and `srcheck.py` (zones + ◆ key-level count).
1. `python3 refall.py <scratchpad>/clean.json <scratchpad>/ref.json`
2. `node appall.js <scratchpad>/clean.json <scratchpad>/app.json`
3. `python3 cmpall.py <scratchpad>/app.json <scratchpad>/ref.json` → must say `mismatches: 0`
   (9 Dec 2026: 36,805 divergences, 9,641 ◆, 1,223 zones, 0 mismatches.)
Tie rule (chosen, documented): a pivot must be strictly beyond the 5 bars on its LEFT and beyond-or-equal the 5 on
its RIGHT (= the first of two exactly equal RSI values counts). About 1 in 100 swings has such an exact tie.
