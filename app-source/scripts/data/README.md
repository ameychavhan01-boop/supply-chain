# Data tab — locked Screener tables

Amey downloads the Nifty 500 watchlist from Screener.in in parts (Screener limits columns per export).
`mkdata.py` joins the parts into one table and LOCKS it. The repo is public, so:

- **Never commit the CSV files** (`.gitignore` blocks `*.csv`). Keep them in Drive.
- Only the locked file `app-source/datasets/<id>.bin` and the public card list are committed.

## Add a new quarter card (every quarter)
1. Put all CSV parts of the quarter in one folder outside the repo (e.g. the scratchpad).
2. `python3 app-source/scripts/data/mkdata.py <folder> --id 2026-12 --quarter "Dec 2026 quarter (Q3 FY27)" --date "5 Feb 2027"`
   - It stops if two files disagree on a value (parts downloaded at different times) and lists Screener columns still missing.
   - Same `--id` again = replace that card (e.g. after adding missing columns).
3. `python3 app-source/build.py`, check, commit, push.

No password is needed to make a card: `lock.json` holds only the public key.

## How the lock works
- Password → PBKDF2-SHA256 (2,000,000 rounds — the password is 6 digits, so each guess must be slow, salt in lock.json) → P-256 private key. Only the public key is stored.
- Each card: one-time ECDH key + AES-256-GCM over the gzipped JSON (`crypt.js`). The app does the same with WebCrypto (`src/datatab/ui.js`).
- The app front door (lock screen) checks the password by opening `check` in lock.json. The iPad keeps the private key in localStorage after the first unlock; Settings › Lock app forgets it.
- Local test copies (file:// or localhost) skip the front door so app checks work; Data cards still need the password.
- Change password: `SC_PASS='new password' node app-source/scripts/data/mklock.js`, then re-make every card from its CSVs (old cards will not open).

## Companies card (sector pages from Screener Excel files)
`python3 app-source/scripts/data/mkcompanies.py --csv <folder of table CSVs> --xlsx <zip or folder of Excel files> --id companies-2026-09 --source "Market cap ₹1,000–5,000 Cr" --table mc1000-5000-2026-09 --quarter "Sep 2026 quarter (Q2 FY27)" --date "2 Dec 2026"`
- File names must stay as Screener gives them (short name). The iPad's " 2"/" 3" endings are fine. Duplicates: the one with the newest quarter wins.
- Sectors: edit `sectors.py` (Screener Industry Group → one of 16 sectors).
- Normal Screener differences are shown, not hidden: "Exceptional / other" (PBT not explained by expense lines) and "Minority, associates & other" (net profit − (PBT − tax)).

## Reports (research)
`python3 app-source/scripts/data/mkreport.py --csv <table CSVs> --xlsx <Excel zip/folder> --id report-mbh-2026-12 --companies companies-2026-09 --date "2 Dec 2026" [--pass-score N] [--dump report.json]`
- Method is written at the top of mkreport.py and shown inside the report. All text about a company is generated from its numbers.

## All listed companies (every company on NSE + BSE)
`python3 app-source/scripts/data/mkall.py <folder of the CSV parts> --id all-2026-12 --quarter "Sep 2026 quarter (Q2 FY27)" --date "5 Dec 2026"`
- Input: Amey's Screener screen of ALL listed companies, exported in parts so that every column on Screener's "Edit columns" page is covered (11 parts on 5 Dec 2026: 5,572 companies, 385 columns).
- Stops if: a part has different companies, an ISIN repeats, two parts disagree on ANY value (download all parts in one go), or a Screener column is missing.
- Makes `datasets/<id>.bin` (light, ~40 columns for the calm screens) and `datasets/<id>-full.bin` (every column; opened only by "All numbers"; not pre-cached by the service worker).
- Every value is copied exactly (5 Dec 2026: all 2,145,220 values re-checked against the CSVs after unlocking — 0 differences).

## Top Companies (best businesses among all listed companies)
`python3 app-source/scripts/data/mktop.py <folder of the CSV parts> --id top-2026-12 --all all-2026-12 --date "5 Dec 2026" --quarter "Sep 2026 quarter (Q2 FY27)" [--dump top.json] [--dry]`
- Uses the same CSV parts as mkall.py (all parts must agree on every value). Gates, pillars, weights and the four time lists are written at the top of mktop.py and shown in the app.
- `--dry` prints the funnel, cut and top names without writing. Never commit the CSVs or `--dump` output.

## Deep reports (kind "deep")
`mkdeep.py <folder of <ISIN>.json> --id <id> --date "<date>" [--title "<name>"] [--order <n>]` locks per-company analyses. Several deep files can exist (round 1 `deep-2026-12` from Drive PDFs; `deep-ss-2026-12` "StockScans research", order 100); the app shows every analysis a company has. Optional fields: `concalls`, `peers` + `peerIsin` (same length; Screener ISIN or ""), `peerNote`, `links`, `src`. Peer numbers in the app always come from the All listed companies card (Screener).
