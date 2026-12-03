# News from Gmail — Bloomberg (every 12 hours) + Screener (every morning)

Runs at **7:40 AM and 7:40 PM India time** (scheduled task). Amey's Bloomberg membership and Screener watchlist alerts
send emails to his Gmail; this task turns them into the Home boxes and the Data › Bloomberg / Screener pages.

## Rules (very important)
- **Never copy Bloomberg's text.** Bloomberg is paid and copyrighted, and the repo is public. For each story write a
  SHORT headline and a 1–3 sentence summary **in your own simple words** (max 360 characters). Facts and numbers only:
  what happened, who, how much, when. No quotes, no long passages, no paraphrasing sentence-by-sentence.
- Not tips: never "buy / sell / recommend". When the email reports a broker's view, write "X says …" and keep it short.
- Never invent anything. If an email has no real content (e.g. only a title), skip it.
- Everything is saved LOCKED (`mknews.py` uses the public key). Never write the batch JSON inside the repo; use the scratchpad.
- Old files are never changed or deleted. Each run adds one new file per source.

## Steps
1. **Where we stopped:** `app-source/datasets/list.json` → entries `news-bloomberg` and `news-screener` → `last` (unix seconds).
   A new email counts only if its `internalDate / 1000 > last`.
2. **Bloomberg** (every run):
   - `search_threads` query `from:noreply@news.bloomberg.com newer_than:2d`, `pageSize` 50, view `THREAD_VIEW_METADATA_ONLY`
     (the `after:<unix>` form does not work in this tool). Page with `pageToken` if needed.
   - For each thread: `get_thread` with `messageFormat: MINIMAL` → `internalDate`, subject, snippet, sender name. Keep only new ones.
   - Read the full email (`PLAIN_TEXT`) for **at most 6** of the most useful ones, in this order: Markets Daily India,
     India Edition, Markets Daily, Supply Lines, Economics Daily, Evening/Morning Briefing Asia, Breaking News about India,
     Energy Daily. For the rest, use subject + snippet only (one item each). Skip non-English emails and ones with no facts.
   - From a full email make one item per story that matters (usually 2–6). Use the article link from the email
     (`https://www.bloomberg.com/news/articles/...` or `/news/newsletters/...`) — the script removes tracking.
   - `imp`: 3 = big for Indian markets (RBI, rupee, big Indian company/deal, FII flows, oil shock), 2 = useful (global
     markets, sector news, supply chains), 1 = background. `in: true` if it is about India.
   - `co`: Indian companies with their NSE code when you are sure (others: name only). `tags`: 1–4 short topics.
3. **Screener** (only the 7:40 AM run):
   - `search_threads` query `from:no-reply@screener.in newer_than:3d`, then `get_thread` (`PLAIN_TEXT`; these are small).
   - "Watchlist updates": one item per filing. `co` = the name as Screener writes it, `nse` when sure, `x` = the filing
     title as written (public exchange filing), `cat` from the list in `mknews.py`
     (Results, Order / contract, Fund raise, Deal / M&A, Management change, Dividend / buyback, Insider trade, Credit rating,
     Penalty / legal, Analyst / investor meet, Capacity / plant, Screen alert, Other), `kind` ann / insider.
     `imp` 3 = results, big orders, deals, fund raises; 2 = management change, penalties, insider trades; 1 = routine.
   - "<screen name> Alert": one item per company, `kind: "screen"`, `cat: "Screen alert"`,
     `x` = `New in your screen “<name>”: price ₹…, P/E …, market cap ₹… Cr, ROCE …%, …` (numbers from the email).
   - `day` = the India date (IST) of the email.
4. **Write the batch** to the scratchpad and save it (one command per source):
   `{"src": "bloomberg", "from": <last>, "to": <now unix>, "items": [...]}` →
   `python3 app-source/scripts/news/mknews.py <batch.json>` (it checks every field and stops on mistakes; fix and re-run).
   Every item needs `mid` (message id; add `-1`, `-2` … when one email gives several items), `t` (= internalDate/1000) and
   `mail` = `https://mail.google.com/mail/u/0/#all/<threadId>`.
   No new emails → still run it with `"items": []` so `last` moves forward.
5. **Build & check:** `python3 app-source/build.py`; open `index.html` with Playwright at 1376×1032, no console errors.
6. **Commit & push to `main`** (message `News <date> <AM/PM>`), also to the working branch if one is set.
