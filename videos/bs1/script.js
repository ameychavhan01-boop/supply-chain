/* Balance Sheet School — the full video script (8 chapters + intro).
   Follows the 14 lessons in app-source/src/learnx/bs.js. EVERY number is calculated from the app's real Screener data (data.js);
   facts about events use the same sources as the app (bsdata.js src keys). Each string in `say` = one beat = one voice chunk + one caption. */
const { CO, last, yi, v, val } = require("./data.js");

/* number formats (captions show these; speak.js turns them into words for the voice) */
const F = n => Math.round(n).toLocaleString("en-IN");
const R = n => "₹" + F(n) + " crore";
const LK = (n, d = 2) => "₹" + (n / 1e5).toFixed(d) + " lakh crore";
const PC = (x, d = 0) => x.toFixed(d) + "%";
const X = (x, d = 2) => x.toFixed(d) + "×";

const mar = CO.mar, tcs = CO.tcs, ult = CO.ult, rel = CO.rel, hdfc = CO.hdfc, baj = CO.baj, sbil = CO.sbil;
const L = c => last(c); // latest March column
const mi = L(mar), ti = L(tcs), ui = L(ult), ri = L(rel), hi = L(hdfc), bi = L(baj), si = L(sbil);
const share = (c, r, i) => v(c, r, i) / v(c, "tot", i) * 100;
const nf = [mar, tcs, ult, rel]; // non-finance companies
const all = [hdfc, baj, sbil, mar, tcs, ult, rel];

const chapters = [
  { num: 0, title: "Welcome" },
  { num: 1, title: "What a balance sheet is" },
  { num: 2, title: "Screener, row by row" },
  { num: 3, title: "Owners' money" },
  { num: 4, title: "Borrowed money" },
  { num: 5, title: "What the company owns" },
  { num: 6, title: "Profit, cash & returns" },
  { num: 7, title: "Banks, NBFCs & insurers" },
  { num: 8, title: "Heavy assets & the pro routine" },
];

const quiz = (ch, q, opts, c, why, ans) => ({
  type: "quiz", ch, q, opts, c, why,
  say: [{ text: "Quiz time. " + q + " " + opts.map((o, j) => "ABCD"[j] + ": " + o + ".").join(" "), cap: "" }, { pause: 6 }, ans],
});
const recap = (ch, h, items, say) => ({ type: "recap", ch, h, items, say });

const S = [];
const add = (ch, sc) => S.push(Object.assign({ ch }, sc));

/* ============ INTRO ============ */
add(0, { type: "intro", min: 6, tags: ["What it is", "Every row", "Owners", "Debt", "Assets", "Ratios", "Banks & NBFCs", "Insurers", "Pro routine"], say: [
  "Welcome to Balance Sheet School.",
  "In the next half hour, you will learn to read any company's balance sheet, the way a professional investor reads it.",
  "We go step by step: what it is, every row, owners, debt, assets, ratios, banks, lenders, insurers, and the pro's routine.",
  "And we use only real numbers, from Screener.",
] });
add(0, { type: "grid", h: "Our 7 real companies", sub: "Screener.in balance sheets, ₹ crore — the same data as Balance sheet school in the app", cols: 2, cardH: 130, fs: 34, stag: 0.35, items: [
  { t: "HDFC Bank", sub: "A bank", icon: "bank" }, { t: "Bajaj Finance", sub: "An NBFC — a lender, not a bank", icon: "coin" },
  { t: "SBI Life Insurance", sub: "A life insurer", icon: "umbrella" }, { t: "Maruti Suzuki", sub: "A carmaker", icon: "car" },
  { t: "TCS", sub: "IT services", icon: "laptop" }, { t: "UltraTech Cement", sub: "Heavy assets", icon: "factory" },
  { t: "Reliance Industries", sub: "A conglomerate", icon: "building" },
], say: [
  "We will use seven real Indian companies. A bank: HDFC Bank. A lender that is not a bank: Bajaj Finance. A life insurer: SBI Life.",
  "A carmaker: Maruti Suzuki. An IT company: TCS. A cement maker: UltraTech. And a conglomerate: Reliance.",
] });
add(0, { type: "bullets", h: "How to learn best from this video", items: [
  { t: "Watch one chapter at a time", sub: "8 chapters, each about 4 minutes", icon: "clock" },
  { t: "Answer every quiz **before** the timer ends", sub: "Trying to remember is what makes memory strong", icon: "brain" },
  { t: "Then practise in **Drills** in the app", sub: "Learn → Balance sheet school → Drills", icon: "check" },
], say: [
  "Three tips, so you remember everything.",
  "One: watch one chapter at a time. Each one is about four minutes.",
  "Two: every chapter ends with a quick quiz. When the timer starts, answer in your head before it ends. Trying to remember is exactly what makes memory strong.",
  "Three: after the video, practise in Drills, inside Balance sheet school in the app.",
] });

/* ============ CHAPTER 1 — What a balance sheet is ============ */
add(1, { type: "title", num: 1, title: "What a balance sheet is", sub: "A photo of the company on one single day", icons: ["camera", "scale", "doc"], min: 4.5, say: ["Chapter one. What a balance sheet is."] });
add(1, { type: "photo", say: [
  "Imagine you take a photo of a company on one single day, usually 31 March. That photo is the balance sheet.",
  "The profit and loss statement is different. It is a movie of the whole year: sales coming in, costs going out, and the profit at the end.",
  "So remember this forever. The photo shows where things stand. The movie shows what happened.",
] });
add(1, { type: "twoSides", rAt: 4, eqAt: 8,
  left: [{ t: "Owners", s: "Equity capital + reserves = net worth", icon: "people", c: "#f5c542", at: 1 }, { t: "Lenders", s: "Borrowings (and deposits, for banks)", icon: "bank", c: "#f87171", at: 2 }, { t: "Others", s: "Other liabilities — e.g. unpaid suppliers", icon: "truck", c: "#f9a8d4", at: 3 }],
  right: [{ t: "Fixed assets + CWIP", s: "Factories, machines, plants being built", icon: "factory", c: "#2dd4bf", at: 5 }, { t: "Investments", s: "Shares, bonds, mutual funds", icon: "chart", c: "#60a5fa", at: 6 }, { t: "Other assets", s: "Receivables, stock, cash, loans given", icon: "box", c: "#a78bfa", at: 7 }],
  say: [
    "Every balance sheet has two sides. The first side answers one question: where did the money come from?",
    "Some money came from the owners, the shareholders. This is equity capital plus reserves. Together, we call it net worth.",
    "Some money came from lenders: banks and bond holders. These are borrowings. For a bank, your deposits are also here.",
    "And some came from others, without any loan. For example, suppliers who have not been paid yet. These are other liabilities.",
    "The second side answers: where is that money now?",
    "Some is in fixed assets: factories, machines and buildings. And some is in CWIP: plants that are still being built.",
    "Some is in investments: shares, bonds and mutual funds.",
    "And the rest is in other assets: money customers still owe, stock in the warehouse, cash, and loans given.",
    "Now the golden rule. Money that came in must be sitting somewhere. So the two sides are always exactly equal.",
  ] });
{
  const i = mi;
  add(1, { type: "scale", title: "Maruti Suzuki · " + mar.y[i] + " (₹ crore)", total: v(mar, "tot", i), max: v(mar, "tot", i),
    left: [{ label: "Net worth", v: v(mar, "nw", i), c: "#f5c542" }, { label: "Borrowings", v: v(mar, "bor", i), c: "#f87171" }, { label: "Other liabilities", v: v(mar, "oth", i), c: "#f9a8d4" }],
    right: [{ label: "Fixed assets + CWIP", v: v(mar, "fa", i) + v(mar, "cwip", i), c: "#2dd4bf" }, { label: "Investments", v: v(mar, "inv", i), c: "#60a5fa" }, { label: "Other assets", v: v(mar, "oa", i), c: "#a78bfa" }],
    note: "BOTH SIDES = " + R(v(mar, "tot", i)).toUpperCase(),
    say: [
      "Let us check this with a real company: Maruti Suzuki, on 31 March 2026. All numbers are in rupees crore.",
      "Money came from: owners, " + R(v(mar, "nw", i)) + ". Borrowings, just " + R(v(mar, "bor", i)) + ". And other liabilities, " + R(v(mar, "oth", i)) + ".",
      "Money is now in: factories and plants being built, " + R(v(mar, "fa", i) + v(mar, "cwip", i)) + ". Investments, " + R(v(mar, "inv", i)) + ". And other assets, " + R(v(mar, "oa", i)) + ".",
      "Both sides come to " + R(v(mar, "tot", i)) + ". The scale balances. It always does.",
    ] });
  add(1, { type: "bsheet", co: "mar", y: mar.y[i], lx: 330, rx: 760, steps: [
    {}, { hl: "nw", pct: true, note: "Owners' money = **" + PC(share(mar, "nw", i)) + "** of everything" }, { hl: "bor", note: "Borrowings: only **" + R(v(mar, "bor", i)) + "**" },
    { hl: "inv", pct: true, note: "Investments = **" + PC(share(mar, "inv", i)) + "** of all assets" }, { note: "Owner-funded · almost no debt · lots of spare money" }],
    say: [
      "Here is the same balance sheet, drawn as two columns. Left: where the money came from. Right: where it is now.",
      "Look at the gold part on the left. Owners' money is " + PC(share(mar, "nw", i)) + " of everything. Maruti is funded mainly by its owners.",
      "Borrowings are so small, you can hardly see them. Maruti has almost no debt.",
      "On the right, the biggest block is investments: " + PC(share(mar, "inv", i)) + " of all assets. Maruti has a lot of spare money parked in investments.",
      "One picture, and you already know the company's story: owner-funded, almost no debt, lots of spare money.",
    ] });
}
add(1, { type: "bullets", h: "One word trap on Screener", items: [
  { t: "Screener calls the whole left side **“Total Liabilities”**", sub: "…even though it includes the owners' money", icon: "warn", c: "#fb923c" },
  { t: "Read “liabilities” as **“where the money came from”**", sub: "The owners' part is the good part", icon: "check", c: "#4ade80" },
], say: [
  "One word trap on Screener.",
  "Screener calls the whole left side Total Liabilities, even though it includes the owners' money.",
  "Do not let the word scare you. Read it as: where the money came from. The owners' part is the good part.",
] });
add(1, recap(1, "Chapter 1 in 5 lines", [
  "Balance sheet = a **photo** on one day · P&L = a **movie** of the year",
  "Left side = where money **came from**: owners, lenders, others",
  "Right side = where money **is now**: fixed assets, CWIP, investments, other assets",
  "Golden rule: **both sides are always equal**",
  "Maruti: **" + PC(share(mar, "nw", mi)) + "** owners' money, almost **no debt**",
], [
  "Let us lock this in.",
  "A balance sheet is a photo on one day. The P and L is a movie of the whole year.",
  "The left side is where money came from: owners, lenders, and others.",
  "The right side is where money is now: fixed assets, CWIP, investments, and other assets.",
  "The golden rule: both sides are always equal.",
  "And Maruti is " + PC(share(mar, "nw", mi)) + " owners' money, with almost no debt.",
]));
S.push(quiz(1, "Maruti's left side adds up to " + R(v(mar, "tot", mi)) + ". What is the total of the right side?",
  [R(v(mar, "nw", mi)), R(v(mar, "tot", mi)) + " — always the same", R(v(mar, "oth", mi)), "It depends on the year's profit"], 1,
  "Both sides are **always equal**: money that came in must be sitting somewhere.",
  "The answer is B. Both sides are always equal, because money that came in must be sitting somewhere."));

/* ============ CHAPTER 2 — Screener row by row ============ */
{
  const ys = ["Mar 2024", "Mar 2025", "Mar 2026"];
  add(2, { type: "title", num: 2, title: "Screener, row by row", sub: "Learn 10 rows once — then read any Indian company", icons: ["doc", "search", "check"], min: 4.5, say: ["Chapter two. Screener's balance sheet, row by row."] });
  add(2, { type: "screener", co: "mar", years: ys,
    rows: [["eq", "Equity Capital"], ["res", "Reserves"], ["bor", "Borrowings"], ["oth", "Other Liabilities"], ["tota", "Total Liabilities"], ["fa", "Fixed Assets"], ["cwip", "CWIP"], ["inv", "Investments"], ["oa", "Other Assets"], ["tot", "Total Assets"]],
    steps: [
      { t: "Same 10 rows", lines: ["Screener shows every company in these same rows.", "Values in ₹ crore, at 31 March of each year."] },
      { hl: "eq", t: "Equity Capital", lines: ["= number of shares × face value", "Changes only with new shares, a bonus, or a buyback.", "A jump? Check **Corporate Actions**."] },
      { hl: "res", t: "Reserves", lines: ["All profits kept over the years (+ share premium).", "Should rise roughly with **profit − dividends**."] },
      { hl: "bor", t: "Borrowings +", c: "#f87171", lines: ["Loans, bonds, lease liabilities.", "Tap **+** to see the split.", "Fast rise without matching assets = **warning**."] },
      { hl: "oth", t: "Other Liabilities +", c: "#f9a8d4", lines: ["Owed, but not a loan: suppliers, customer advances, provisions.", "For insurers: mostly **policyholders' money**."] },
      { hl: "tota", t: "Total Liabilities", lines: ["The whole left side — **owners included**.", "Must equal Total Assets."] },
      { hl: "fa", t: "Fixed Assets +", c: "#2dd4bf", lines: ["Plants, machines, buildings — after depreciation.", "Growing = **more capacity**."] },
      { hl: "cwip", t: "CWIP", c: "#2dd4bf", lines: ["Capital work in progress: plants being built.", "High for years, never moving to fixed assets = **stuck project**."] },
      { hl: "inv", t: "Investments", c: "#60a5fa", lines: ["Shares, bonds, mutual funds, stakes in other companies.", "Ask: **spare cash or a group company?**"] },
      { hl: "oa", t: "Other Assets +", c: "#a78bfa", lines: ["Receivables, inventory, cash, loans given.", "For lenders: mostly **loans to customers**.", "Receivables growing faster than sales = **warning**."] },
      { hl: "tot", t: "Total Assets", c: "#2dd4bf", lines: ["Everything on the right side.", "Its growth should match the **growth of the business**."] },
    ],
    say: [
      "Screener squeezes every company's balance sheet into the same ten rows. Learn them once, and you can read any Indian company. Here is Maruti.",
      "Row one: Equity Capital. This is the number of shares times the face value. It changes only with new shares, a bonus, or a buyback.",
      "Row two: Reserves. All the profits the company has kept over the years, plus share premium. It should rise roughly with profit minus dividends.",
      "Row three: Borrowings. Loans, bonds, and lease liabilities. The plus sign means you can tap it to see the split. A fast rise without matching assets is a warning.",
      "Row four: Other Liabilities. Money owed that is not a loan: unpaid suppliers, advances from customers, and provisions. For insurers, it is mostly policyholders' money.",
      "Total Liabilities is the whole left side, owners included. It must equal Total Assets.",
      "Now the right side. Fixed Assets: plants, machines and buildings, after depreciation. Growing fixed assets usually means more capacity.",
      "CWIP, capital work in progress, is plants still being built. If it stays high for years and never moves into fixed assets, the project may be stuck.",
      "Investments: shares, bonds, mutual funds, and stakes in other companies. Always ask: is this spare cash, or a group company?",
      "Other Assets: money customers owe, inventory, cash, and loans given. For lenders, this is mostly their loans to customers. If receivables grow faster than sales, be careful.",
      "And Total Assets: everything on the right side. Its growth should match the growth of the business.",
    ] });
  add(2, { type: "bullets", h: "Professionals always open the + rows", items: [
    { t: "**Borrowings +**", sub: "Splits into long-term, short-term and lease liabilities", icon: "search", c: "#f87171" },
    { t: "**Other Liabilities +**", sub: "Shows what is owed: suppliers, customer advances, provisions", icon: "search", c: "#f9a8d4" },
    { t: "**Other Assets +**", sub: "Shows receivables, inventory, cash and loans given", icon: "search", c: "#a78bfa" },
  ], say: [
    "One habit separates professionals from beginners: they always open the plus rows.",
    "Borrowings plus splits the debt into long-term, short-term, and lease liabilities.",
    "Other Liabilities plus shows what exactly is owed.",
    "And Other Assets plus shows receivables, inventory, cash, and loans given. Never judge a big number before you open it.",
  ] });
  add(2, recap(2, "Chapter 2 in 5 lines", [
    "Every company on Screener uses the **same 10 rows**",
    "Left: **Equity capital, Reserves, Borrowings, Other liabilities**",
    "Right: **Fixed assets, CWIP, Investments, Other assets**",
    "Total liabilities = Total assets — **owners included**",
    "Always open the **+ rows** before judging",
  ], [
    "Quick recap.",
    "Every company on Screener uses the same ten rows.",
    "On the left: equity capital, reserves, borrowings, and other liabilities.",
    "On the right: fixed assets, CWIP, investments, and other assets.",
    "Total liabilities equals total assets, owners included.",
    "And always open the plus rows before you judge.",
  ]));
  S.push(quiz(2, "A debt-free IT company suddenly shows big Borrowings. Which row should you open first?",
    ["Borrowings +", "Reserves", "Investments", "CWIP"], 0,
    "Open **Borrowings +** — part of it may be lease liabilities, not real loans. The real TCS case is in chapter 4.",
    "The answer is A. Open Borrowings plus. Part of it may be lease liabilities, not real loans. You will see a real case with TCS in chapter four."));
}

/* ============ CHAPTER 3 — Owners' money ============ */
{
  const i = mi, nw = v(mar, "nw", i), eq = v(mar, "eq", i), res = v(mar, "res", i);
  const sh = eq / mar.fv, bv = nw / sh;
  add(3, { type: "title", num: 3, title: "Owners' money", sub: "Equity capital, reserves, net worth — and the bonus trap", icons: ["people", "coin", "gift"], min: 4.5, say: ["Chapter three. Owners' money."] });
  add(3, { type: "formula", h: "Net worth — the owners' share", y0: 330,
    lines: [
      { at: 0, terms: [{ t: "Equity capital", s: "shares × face value", c: "#fde68a" }, { op: "+" }, { t: "Reserves", s: "profits kept", c: "#f5c542" }], r: null },
      { at: 1, terms: [{ t: "Equity capital", v: eq, c: "#fde68a" }, { op: "+" }, { t: "Reserves", v: res, c: "#f5c542" }], r: nw, rl: "Net worth" },
    ], foot: "Also called **book value** or **shareholders' equity**: what owners would get if everything were sold at book value and all dues were paid.", footAt: 2,
    say: [
      "Net worth is the owners' share of the company. Net worth equals equity capital plus reserves.",
      "For Maruti in March 2026: " + R(eq) + " of equity capital, plus " + R(res) + " of reserves, gives a net worth of " + R(nw) + ".",
      "Net worth is also called book value, or shareholders' equity. It is what the owners would get if everything were sold at book value, and all dues were paid.",
    ] });
  add(3, { type: "formula", h: "Shares and book value per share", y0: 320,
    lines: [
      { at: 0, terms: [{ t: "Equity capital", s: "₹ crore", c: "#fde68a" }, { op: "÷" }, { t: "Face value", s: "₹ per share", c: "#60a5fa" }], r: null, note: "= number of shares" },
      { at: 1, terms: [{ t: "Equity capital", v: eq, c: "#fde68a" }, { op: "÷" }, { t: "Face value", v: mar.fv, pre: "₹", c: "#60a5fa" }], r: sh, d: 1, u: " cr", rl: "Shares" },
      { at: 2, terms: [{ t: "Net worth", v: nw, c: "#f5c542" }, { op: "÷" }, { t: "Shares (crore)", v: sh, d: 1, c: "#60a5fa" }], r: bv, pre: "₹", rl: "Book value / share" },
    ],
    say: [
      "Equity capital is just the number of shares times the face value. So, number of shares equals equity capital divided by face value.",
      "Maruti's face value is ₹" + mar.fv + ". So " + R(eq) + " divided by ₹" + mar.fv + " gives about " + sh.toFixed(1) + " crore shares.",
      "Then, book value per share is net worth divided by the number of shares: about ₹" + F(bv) + " per share.",
    ] });
  add(3, { type: "table", h: "All 7 companies · " + mar.y[mi], sub: "₹ crore · shares in crore · from Screener", cw: [470, 250, 170, 220, 260, 260], fs: 30, rh: 70,
    cols: ["Company", "Equity capital", "Face value", "Shares (cr)", "Net worth", "Book value/sh"],
    rows: all.map(c => { const i = L(c); return [c.n, F(v(c, "eq", i)), "₹" + c.fv, (v(c, "eq", i) / c.fv).toFixed(1), F(v(c, "nw", i)), "₹" + F(v(c, "nw", i) / (v(c, "eq", i) / c.fv))]; }),
    hl: [{ row: 0, at: 1, until: 2 }, { row: 2, at: 2, until: 3 }],
    say: [
      "Here are all seven companies, from Screener, for March 2026.",
      "HDFC Bank: face value ₹1, so its " + R(v(hdfc, "eq", hi)) + " of capital means " + F(v(hdfc, "eq", hi)) + " crore shares.",
      "SBI Life: face value ₹10, and capital of " + R(v(sbil, "eq", si)) + ". So about " + (v(sbil, "eq", si) / 10).toFixed(1) + " crore shares. Same formula, every company.",
    ] });
  const rise = v(mar, "res", i) - v(mar, "res", i - 1), np = v(mar, "np", i), kept = val("ret", mar, i);
  add(3, { type: "formula", h: "Reserves grow when profit is kept", y0: 320,
    lines: [
      { at: 1, terms: [{ t: "Reserves " + mar.y[i], v: v(mar, "res", i), c: "#f5c542" }, { op: "−" }, { t: "Reserves " + mar.y[i - 1], v: v(mar, "res", i - 1), c: "#f5c542" }], r: rise, rl: "Rise in reserves" },
      { at: 2, terms: [{ t: "Rise in reserves", v: rise, c: "#f5c542" }, { op: "÷" }, { t: "Net profit", v: np, c: "#4ade80" }], r: kept, u: "%", rl: "Profit kept" },
    ], foot: "Simple check: **rise in reserves ≈ net profit − dividends** (other items can move it a little).", footAt: 0,
    say: [
      "Reserves grow when profit is kept in the business. A simple check: the rise in reserves is roughly net profit minus dividends.",
      "Maruti, March 2026: reserves rose by " + R(rise) + ".",
      "On a net profit of " + R(np) + ". So about " + PC(kept) + " of the profit was kept. Most of the rest went out as dividends.",
    ] });
  add(3, { type: "cards2", h: "The bonus & split trap",
    a: { t: "Bonus issue", tone: "info", icon: "gift", body: ["Money moves **from reserves into equity capital**.", "Equity capital **jumps** — but net worth does **not** change.", "No new money comes in."] },
    b: { t: "Stock split", tone: "info", icon: "split", body: ["Face value goes **down**, number of shares goes **up**.", "Equity capital does **not** change.", "Net worth does not change either."] },
    say: [
      "Now, the biggest trap for beginners.",
      "A bonus issue moves money from reserves into equity capital, and gives free shares. Equity capital jumps, but net worth does not change. No new money comes in.",
      "A stock split cuts the face value and increases the number of shares. Equity capital does not change at all.",
    ] });
  const he = [v(hdfc, "eq", yi(hdfc, "Mar 2025")), v(hdfc, "eq", yi(hdfc, "Mar 2026"))], re = [v(rel, "eq", yi(rel, "Mar 2024")), v(rel, "eq", yi(rel, "Mar 2025"))], be = [v(baj, "eq", yi(baj, "Mar 2025")), v(baj, "eq", yi(baj, "Mar 2026"))];
  add(3, { type: "table", h: "Real bonus cases", sub: "Equity capital, ₹ crore (Screener) · sources: company news, see app", cw: [380, 300, 300, 640], fs: 31, rh: 80, rowAt: [1, 2, 3],
    cols: ["Company", "Before", "After", "What happened"],
    rows: [["HDFC Bank", F(he[0]) + " (Mar 25)", F(he[1]) + " (Mar 26)", "1:1 bonus — first ever"], ["Reliance", F(re[0]) + " (Mar 24)", F(re[1]) + " (Mar 25)", "1:1 bonus (Oct 2024)"], ["Bajaj Finance", F(be[0]) + " (Mar 25)", F(be[1]) + " (Mar 26)", "4:1 bonus + 1:2 split (Jun 2025)"]],
    hl: [{ row: 0, col: 2, at: 1 }, { row: 1, col: 2, at: 2 }, { row: 2, col: 2, at: 3 }],
    foot: "Rule: never read a jump in equity capital as **new money** until you check **Corporate Actions**.", footAt: 4,
    say: [
      "Real cases, from our seven companies.",
      "HDFC Bank's equity capital roughly doubled, from " + R(he[0]) + " to " + R(he[1]) + ". That was its first-ever one-to-one bonus. No new money came in.",
      "Reliance: from " + R(re[0]) + " to " + R(re[1]) + ". Exactly double. Also a one-to-one bonus, in October 2024.",
      "Bajaj Finance: from " + R(be[0]) + " to " + R(be[1]) + ", about five times. Four bonus shares for every one share means five times the shares. The split at the same time changed the face value, not the capital.",
      "So the rule is: never read a jump in equity capital as new money, until you check Corporate Actions.",
    ] });
  add(3, recap(3, "Chapter 3 in 5 lines", [
    "**Net worth = equity capital + reserves** (book value)",
    "**Shares = equity capital ÷ face value**",
    "Book value per share = **net worth ÷ shares**",
    "Rise in reserves ≈ **profit − dividends**",
    "Bonus: capital **jumps**, net worth **same** · Split: capital **same**",
  ], [
    "Let us remember.",
    "Net worth equals equity capital plus reserves. It is also called book value.",
    "Number of shares equals equity capital divided by face value.",
    "Book value per share equals net worth divided by shares.",
    "The rise in reserves is roughly profit minus dividends.",
    "And in a bonus, capital jumps but net worth stays the same. In a split, capital stays the same.",
  ]));
  S.push(quiz(3, "A company's equity capital doubles in one year, but its net worth rises only a little. What most likely happened?",
    ["It raised huge new money", "A 1:1 bonus issue", "Its profit doubled", "It took a big loan"], 1,
    "A **bonus** moves money from reserves into capital: capital doubles, net worth barely moves. Real cases: HDFC Bank, Reliance.",
    "The answer is B, a one-to-one bonus. Money just moved from reserves into capital. We saw this with HDFC Bank and Reliance."));
}

/* ============ CHAPTER 4 — Borrowed money ============ */
{
  const ub = v(ult, "bor", ui), unw = v(ult, "nw", ui);
  add(4, { type: "title", num: 4, title: "Borrowed money", sub: "Debt, the lease trap, and owing without a loan", icons: ["bank", "warn", "truck"], min: 4.5, say: ["Chapter four. Borrowed money."] });
  add(4, { type: "formula", h: "Debt / Equity", y0: 330,
    lines: [
      { at: 0, terms: [{ t: "Borrowings", s: "loans + bonds", c: "#f87171" }, { op: "÷" }, { t: "Net worth", s: "owners' money", c: "#f5c542" }], r: null, note: "= Debt / Equity: how much is borrowed for every rupee of owners' money" },
      { at: 1, terms: [{ t: "UltraTech borrowings", v: ub, c: "#f87171" }, { op: "÷" }, { t: "Net worth", v: unw, c: "#f5c542" }], r: ub / unw, d: 2, u: "×", rl: "Debt / Equity" },
    ],
    say: [
      "Borrowings are loans and bonds that the company must repay, with interest. The key ratio is debt to equity: borrowings divided by net worth.",
      "UltraTech Cement, March 2026: " + R(ub) + " of borrowings, divided by " + R(unw) + " of net worth, gives " + X(ub / unw) + ".",
    ] });
  add(4, { type: "hbars", h: "Debt / Equity · " + mar.y[mi], sub: "Non-finance companies · Borrowings ÷ Net worth", max: 1.15, y0: 330, rh: 100, d: 2, u: "×", allAt: 0,
    items: nf.map(c => ({ n: c.n, v: val("de", c, L(c)), c: "#f87171" })),
    refs: [{ v: 0.5, t: "0.5 — comfortable", c: "#4ade80", at: 1 }, { v: 1, t: "1 — needs strong cash flows", c: "#fb923c", at: 2 }],
    foot: "Heavy-asset businesses (cement, power, telecom) usually carry **more debt** than IT or FMCG.", footAt: 3,
    say: [
      "Here are our four non-finance companies. Maruti " + X(val("de", mar, mi)) + ", TCS " + X(val("de", tcs, ti)) + ", UltraTech " + X(val("de", ult, ui)) + ", and Reliance " + X(val("de", rel, ri)) + ".",
      "The rule of thumb for normal companies: below 0.5 is comfortable.",
      "Above 1, the company needs strong and steady cash flows to stay safe.",
      "And heavy-asset businesses, like cement, power and telecom, usually carry more debt than IT or FMCG companies.",
    ] });
  const a = yi(tcs, "Mar 2019"), b = yi(tcs, "Mar 2020");
  add(4, { type: "years", co: "tcs", h: "The lease trap — TCS", sub: "Borrowings, ₹ crore (Screener)", keys: [{ k: "bor", n: "Borrowings", c: "#f87171" }], labels: "all",
    marks: [{ y: "Mar 2020", at: 2, t: "**Ind AS 116** from 1 Apr 2019: rented offices now shown as **lease liabilities**", ty: 290, dx: -540 }],
    say: [
      "Now, a real trap. TCS has almost no bank loans. Yet look at its borrowings on Screener.",
      "In March 2019, borrowings were just " + R(v(tcs, "bor", a)) + ". One year later: " + R(v(tcs, "bor", b)) + ". Did TCS suddenly borrow?",
      "No. A new accounting rule, Ind AS 116, started on 1 April 2019. It put rented offices on the balance sheet, as lease liabilities.",
      "TCS's lease liabilities on 31 March 2020 were ₹6,906 crore plus ₹1,268 crore. That is " + R(v(tcs, "bor", b)) + ", exactly the Borrowings figure.",
      "The lesson: always open Borrowings plus, before you call a company indebted.",
    ] });
  add(4, { type: "bullets", h: "Three more debt checks", items: [
    { t: "**Interest coverage**", sub: "Can profits easily pay the interest?", icon: "shield", c: "#4ade80" },
    { t: "**Debt due within a year**", sub: "In the annual report's borrowings note", icon: "clock", c: "#fb923c" },
    { t: "**Debt vs assets**", sub: "Debt rising faster than assets is a warning", icon: "warn", c: "#f87171" },
  ], say: [
    "Three more checks on debt.",
    "Interest coverage: can the profits easily pay the interest?",
    "Debt due within a year: you find it in the annual report's borrowings note.",
    "And debt versus assets: if debt keeps rising faster than assets, that is a warning.",
  ] });
  add(4, { type: "bsheet", co: "mar", y: mar.y[mi], lx: 330, rx: 760, h: "Other liabilities: owing without a loan", sub: "Maruti Suzuki · " + mar.y[mi] + " · ₹ crore (Screener)",
    steps: [{ hl: "oth", note: "Trade payables, customer advances, provisions, taxes due" }, { hl: ["oth", "bor"], note: "Other liabilities **" + R(v(mar, "oth", mi)) + "** vs Borrowings **" + R(v(mar, "bor", mi)) + "**" }, { hl: "oth", note: "Open **Other Liabilities +** on Screener before deciding" }],
    say: [
      "Now the other kind of owing. Other liabilities is money owed that is not a loan: unpaid bills to suppliers, advances from customers, provisions, and taxes due.",
      "Maruti: other liabilities " + R(v(mar, "oth", mi)) + ", but borrowings only " + R(v(mar, "bor", mi)) + ". For a strong company, this usually means suppliers and customers give it credit. That is free funding.",
      "But always open Other Liabilities plus on Screener, to see the exact split before you decide.",
    ] });
  add(4, { type: "cards2", h: "Payables: good sign or warning?",
    a: { t: "Good sign", tone: "good", body: ["Payables and customer advances grow **with sales**.", "The company has bargaining power (negative working capital)."] },
    b: { t: "Warning sign", tone: "bad", body: ["Payables grow **much faster** than sales.", "The company may be **delaying payments** because it is short of cash."] },
    say: [
      "So how do you read it?",
      "Good sign: payables and customer advances grow along with sales. The company has bargaining power.",
      "Warning sign: payables grow much faster than sales. The company may be delaying payments because it is short of cash.",
    ] });
  add(4, recap(4, "Chapter 4 in 5 lines", [
    "**Debt / Equity = Borrowings ÷ Net worth**",
    "Normal companies: **below 0.5 comfortable**, above 1 needs strong cash flow",
    "**Lease trap**: TCS borrowings 62 → 8,174 = leases, not loans",
    "Check **interest coverage**, debt due in a year, debt vs assets",
    "Other liabilities = owing **without a loan** — free funding if growing with sales",
  ], [
    "Recap.",
    "Debt to equity equals borrowings divided by net worth.",
    "For normal companies, below 0.5 is comfortable. Above 1 needs strong cash flow.",
    "The lease trap: TCS's borrowings jumped because of leases, not loans.",
    "Check interest coverage, debt due within a year, and debt versus assets.",
    "And other liabilities is owing without a loan. It is free funding, if it grows with sales.",
  ]));
  S.push(quiz(4, "TCS has almost no bank debt, but Screener shows " + R(v(tcs, "bor", b)) + " of Borrowings in March 2020. Why?",
    ["It took a big bank loan", "Lease liabilities from a new accounting rule", "A bonus issue", "Advances from customers"], 1,
    "**Ind AS 116** (from 1 April 2019) put rented offices on the balance sheet as lease liabilities.",
    "The answer is B. Ind AS 116 put TCS's rented offices on the balance sheet as lease liabilities."));
}

/* ============ CHAPTER 5 — What the company owns ============ */
{
  const r24 = yi(rel, "Mar 2024");
  const cwR = val("cw", rel, r24), cwU = val("cw", ult, ui);
  add(5, { type: "title", num: 5, title: "What the company owns", sub: "Factories, projects, investments and other assets", icons: ["factory", "crane", "chart", "box"], min: 4.5, say: ["Chapter five. What the company owns."] });
  add(5, { type: "formula", h: "Fixed assets and CWIP", y0: 300,
    lines: [
      { at: 1, gap: 220, terms: [{ t: "CWIP", s: "being built", c: "#99f6e4" }, { op: "÷" }, { t: "Fixed assets + CWIP", s: "all plants", c: "#2dd4bf" }], r: null, note: "= CWIP share: how much is still under construction" },
      { at: 2, gap: 220, terms: [{ t: "Reliance CWIP · Mar 24", v: v(rel, "cwip", r24), c: "#99f6e4" }, { op: "÷" }, { t: "FA + CWIP", v: v(rel, "fa", r24) + v(rel, "cwip", r24), c: "#2dd4bf" }], r: cwR, d: 0, u: "%", rl: "CWIP share" },
      { at: 3, gap: 220, terms: [{ t: "UltraTech CWIP · Mar 26", v: v(ult, "cwip", ui), c: "#99f6e4" }, { op: "÷" }, { t: "FA + CWIP", v: v(ult, "fa", ui) + v(ult, "cwip", ui), c: "#2dd4bf" }], r: cwU, d: 0, u: "%", rl: "CWIP share" },
    ],
    say: [
      "Fixed assets are plants, machines, buildings and land, shown after depreciation. CWIP is what is still being built. When a plant starts working, its CWIP moves into fixed assets.",
      "A useful number is the CWIP share: CWIP divided by fixed assets plus CWIP. It tells you how much is still under construction.",
      "Reliance, March 2024: " + LK(v(rel, "cwip", r24)) + " of CWIP, against " + LK(v(rel, "fa", r24)) + " of fixed assets. So about " + PC(cwR) + " was still being built.",
      "UltraTech, March 2026: about " + PC(cwU) + ".",
    ] });
  const r25 = yi(rel, "Mar 2025");
  add(5, { type: "years", co: "rel", h: "Reliance: CWIP turning into fixed assets", sub: "₹ crore (Screener, consolidated)", keys: [{ k: "fa", n: "Fixed assets", c: "#2dd4bf" }, { k: "cwip", n: "CWIP", c: "#99f6e4" }], labels: false,
    marks: [{ y: "Mar 2025", at: 1, t: "CWIP **falls**, fixed assets **jump**", ty: 300, dx: -540 }],
    say: [
      "Here is Reliance over the years. Dark teal is fixed assets. Light teal is CWIP.",
      "In March 2025, CWIP fell from " + LK(v(rel, "cwip", r24)) + " to " + LK(v(rel, "cwip", r25)) + ", while fixed assets jumped from " + LK(v(rel, "fa", r24)) + " to " + LK(v(rel, "fa", r25)) + ". That is the pattern you see when projects are finished and start working.",
      "Remember: profit from a new plant comes later. But interest and depreciation start as soon as it is commissioned.",
    ] });
  add(5, { type: "cards2", h: "Reading CWIP",
    a: { t: "What it tells you", tone: "info", icon: "crane", body: ["Large CWIP = a **big expansion** is under way.", "Profit from it comes **later**."] },
    b: { t: "Red flag", tone: "bad", body: ["CWIP stays high for **many years**…", "…and never moves into fixed assets.", "= delayed or **stuck projects**: money spent, nothing earning."] },
    say: [
      "So how do you read CWIP?",
      "Large CWIP means a big expansion is under way. The profit from it comes later.",
      "The red flag: CWIP stays high for many years and never moves into fixed assets. That means delayed or stuck projects. Money spent, nothing earning.",
    ] });
  add(5, { type: "hbars", h: "Asset turnover · " + mar.y[mi], sub: "Sales ÷ Total assets — how much business each rupee of assets brings", max: 1.7, y0: 330, rh: 100, d: 2, u: "×", allAt: 1,
    items: [tcs, mar, ult, rel].map(c => ({ n: c.n, v: val("at", c, L(c)), c: "#2dd4bf" })),
    foot: "Heavy-asset companies have **low turnover** — they need **high margins** to earn good returns.", footAt: 2,
    say: [
      "Asset turnover: sales divided by total assets. How much business does each rupee of assets bring?",
      "TCS: " + X(val("at", tcs, ti)) + ". Maruti: " + X(val("at", mar, mi)) + ". UltraTech: " + X(val("at", ult, ui)) + ". Reliance: " + X(val("at", rel, ri)) + ".",
      "Heavy-asset companies have low turnover. So they need high margins to earn good returns.",
    ] });
  add(5, { type: "bullets", h: "Investments: spare cash or strategy?", y0: 260, size: 33, gap: 18, items: [
    { t: "**Spare cash parked** — Maruti " + R(v(mar, "inv", mi)) + " = " + PC(share(mar, "inv", mi)) + " of assets", sub: "Safe, but idle cash lowers ROE", icon: "coin", c: "#60a5fa" },
    { t: "**Treasury of a cash-rich company** — TCS " + R(v(tcs, "inv", ti)), icon: "laptop", c: "#2dd4bf" },
    { t: "**Policyholders' money** — SBI Life " + R(v(sbil, "inv", si)) + " = " + PC(share(sbil, "inv", si)), sub: "For an insurer, this IS the business", icon: "umbrella", c: "#a78bfa" },
    { t: "**Strategic stakes** in group or partner companies", sub: "Read the notes — these can be hard to sell", icon: "link", c: "#f5c542" },
    { t: "**Red flag:** big investments in unknown or promoter-linked companies", sub: "…or investments that keep growing while the company borrows", icon: "warn", c: "#f87171" },
  ], say: [
    "Investments can mean very different things. Always ask: what are they?",
    "Spare cash parked. Maruti: " + R(v(mar, "inv", mi)) + ", which is " + PC(share(mar, "inv", mi)) + " of its total assets. Safe, but idle cash lowers ROE.",
    "The treasury of a cash-rich company. TCS: " + R(v(tcs, "inv", ti)) + ".",
    "Policyholders' money. SBI Life: " + LK(v(sbil, "inv", si)) + ", which is " + PC(share(sbil, "inv", si)) + " of its total assets. For an insurer, this is the business itself.",
    "Strategic stakes in group or partner companies. Read the notes. These can be hard to sell.",
    "And the red flag: large investments in unknown or promoter-linked companies, or investments that keep growing while the company borrows.",
  ] });
  add(5, { type: "donut", h: "Other assets: the big bag", sub: "Bajaj Finance · " + baj.y[bi] + " · where the money is now", hl: 0, hlAt: 1,
    segs: [{ n: "Other assets (mostly loans)", v: v(baj, "oa", bi), c: "#a78bfa" }, { n: "Investments", v: v(baj, "inv", bi), c: "#60a5fa" }, { n: "Fixed assets", v: v(baj, "fa", bi), c: "#2dd4bf" }, { n: "CWIP", v: v(baj, "cwip", bi), c: "#99f6e4" }],
    center: PC(share(baj, "oa", bi)), centerSub: "other assets",
    foot: "Other assets = receivables, inventory, cash, loans given. Open the **+** on Screener to see the split.", footAt: 0,
    say: [
      "Other assets is a big bag: money customers have not paid yet, called receivables, plus inventory, cash, and loans given.",
      "For a lender, this row is mostly its loans to customers. Bajaj Finance: " + PC(share(baj, "oa", bi)) + " of its total assets are other assets.",
    ] });
  add(5, { type: "cards2", h: "Receivables & inventory",
    a: { t: "Check", tone: "info", body: ["Receivables and inventory should grow **roughly with sales**.", "Use **debtor days** and **inventory days** in Screener's Ratios tab."] },
    b: { t: "Red flag", tone: "bad", body: ["Receivables rising **much faster than sales**.", "A large “loans and advances” figure given to **related parties**."] },
    say: [
      "For normal companies, check this.",
      "Receivables and inventory should grow roughly with sales. Use debtor days and inventory days, in Screener's Ratios tab.",
      "Red flag: receivables rising much faster than sales, or a large loans and advances figure given to related parties.",
    ] });
  add(5, recap(5, "Chapter 5 in 5 lines", [
    "**CWIP share = CWIP ÷ (fixed assets + CWIP)**",
    "CWIP should **move into fixed assets** on time",
    "**Asset turnover = sales ÷ total assets** — heavy assets = low",
    "Investments: **spare cash, treasury, policyholders' money, or group?**",
    "Receivables & inventory should grow **with sales**",
  ], [
    "Recap.",
    "CWIP share equals CWIP divided by fixed assets plus CWIP.",
    "CWIP should move into fixed assets on time.",
    "Asset turnover equals sales divided by total assets. Heavy-asset companies have low turnover.",
    "For investments, ask: spare cash, treasury, policyholders' money, or a group company?",
    "And receivables and inventory should grow with sales.",
  ]));
  S.push(quiz(5, "A company's CWIP has stayed huge for 6 years and never moved into fixed assets. What does it suggest?",
    ["Very strong growth", "Delayed or stuck projects", "A bonus issue", "More cash"], 1,
    "CWIP that never becomes fixed assets = **money spent, nothing earning**.",
    "The answer is B. Delayed or stuck projects: money spent, nothing earning yet."));
}

/* ============ CHAPTER 6 — Profit, cash & returns ============ */
{
  const i = mi, np = v(mar, "np", i), n0 = v(mar, "nw", i - 1), n1 = v(mar, "nw", i), avg = (n0 + n1) / 2;
  const roe = val("roe", mar, i), roa = val("roa", mar, i), lev = val("lev", mar, i);
  add(6, { type: "title", num: 6, title: "Profit, cash & returns", sub: "Linking the photo to the movie", icons: ["link", "chart", "coin"], min: 4.5, say: ["Chapter six. Profit, cash, and returns."] });
  add(6, { type: "formula", h: "ROE — return on owners' money", y0: 320,
    lines: [
      { at: 0, terms: [{ t: "Net profit", s: "the year (movie)", c: "#4ade80" }, { op: "÷" }, { t: "Average net worth", s: "(start + end) ÷ 2", c: "#f5c542" }], r: null, note: "= ROE (return on equity)" },
      { at: 1, terms: [{ t: "Maruti net profit", v: np, c: "#4ade80" }, { op: "÷" }, { t: "Average net worth", v: avg, c: "#f5c542" }], r: roe, d: 1, u: "%", rl: "ROE" },
    ], foot: "Why the **average**? Profit is earned over the whole year, but net worth is a photo on one day — so we average the start and end photos.", footAt: 2,
    say: [
      "Now we connect the photo to the movie. ROE, return on equity, is net profit divided by average net worth. It is the return on the owners' money.",
      "Maruti, March 2026: a profit of " + R(np) + ", on an average net worth of " + R(avg) + ". ROE: " + PC(roe, 1) + ".",
      "Why the average? Because profit is earned over the whole year, but net worth is a photo on one day. So we average the start and the end photos.",
    ] });
  add(6, { type: "formula", h: "ROA, leverage — and how they link", y0: 300,
    lines: [
      { at: 0, gap: 220, terms: [{ t: "Net profit", v: np, c: "#4ade80" }, { op: "÷" }, { t: "Avg total assets", v: (v(mar, "tot", i) + v(mar, "tot", i - 1)) / 2, c: "#2dd4bf" }], r: roa, d: 2, u: "%", rl: "ROA · Maruti" },
      { at: 1, gap: 220, terms: [{ t: "Total assets", v: v(mar, "tot", i), c: "#2dd4bf" }, { op: "÷" }, { t: "Net worth", v: n1, c: "#f5c542" }], r: lev, d: 2, u: "×", rl: "Leverage · Maruti" },
      { at: 2, gap: 220, terms: [{ t: "ROA", v: roa, d: 2, u: "%", c: "#2dd4bf" }, { op: "×" }, { t: "Leverage", v: lev, d: 2, u: "×", c: "#f5c542" }], r: roa * lev, d: 1, u: "%", rl: "≈ ROE" },
    ],
    say: [
      "ROA, return on assets, is net profit divided by average total assets. The return on everything the company has. Maruti: " + PC(roa, 1) + ".",
      "Leverage is total assets divided by net worth. How many rupees of assets for every rupee of owners' money. Maruti: " + X(lev) + ".",
      "And here is a beautiful link. ROE is roughly ROA times leverage. " + PC(roa, 1) + " times " + lev.toFixed(2) + " gives about " + PC(roa * lev, 1) + ", close to Maruti's real ROE of " + PC(roe, 1) + ".",
    ] });
  const ord = [hdfc, baj, sbil, mar, tcs, ult, rel];
  add(6, { type: "table", h: "Returns & leverage · " + mar.y[mi], sub: "Calculated from Screener numbers", cw: [480, 220, 220, 240, 330], fs: 31, rh: 70,
    cols: ["Company", "ROE", "ROA", "Leverage", "CFO ÷ Profit"],
    rows: ord.map(c => { const i = L(c); const cf = val("cfonp", c, i); return [c.n, PC(val("roe", c, i), 1), PC(val("roa", c, i), 2), X(val("lev", c, i), 1), cf == null ? "n/a (lender/insurer)" : X(cf)]; }),
    hl: [{ row: 0, at: 1, until: 2 }, { row: 2, at: 2, until: 3 }],
    foot: "Banks & NBFCs: **low ROA, good ROE** — because of **high leverage**. So a small rise in bad loans hurts them a lot.", footAt: 3,
    say: [
      "Here are all seven companies, for March 2026.",
      "Look at HDFC Bank: ROA only " + PC(val("roa", hdfc, hi), 1) + ", but leverage of " + X(val("lev", hdfc, hi), 1) + ". So its ROE is " + PC(val("roe", hdfc, hi), 1) + ".",
      "SBI Life is even more extreme: ROA " + PC(val("roa", sbil, si), 2) + ", and leverage of about " + Math.round(val("lev", sbil, si)) + " times.",
      "Banks and lenders earn a low ROA, but a good ROE, because of high leverage. That is why a small rise in bad loans hurts them a lot.",
    ] });
  add(6, { type: "hbars", h: "Is profit turning into cash?", sub: "Cash from operations ÷ Net profit · " + mar.y[mi], max: 2.4, y0: 330, rh: 100, d: 2, u: "×", allAt: 0,
    items: nf.map(c => ({ n: c.n, v: val("cfonp", c, L(c)), c: "#4ade80" })),
    refs: [{ v: 1, t: "1× — profit fully in cash", c: "#f5c542", at: 1 }],
    foot: "Look at **5 years**, not one. If profit keeps running ahead of cash year after year, **dig deeper**.", footAt: 2,
    say: [
      "One more link: cash from operations divided by net profit. Is the profit actually turning into cash?",
      "Over five years, it should be around 1 or more for normal companies. All four of ours are above 1 in March 2026.",
      "Always look at five years, not one. If profit keeps running ahead of cash, year after year, dig deeper.",
    ] });
  add(6, recap(6, "Chapter 6 in 5 lines", [
    "**ROE = net profit ÷ average net worth**",
    "**ROA = net profit ÷ average total assets**",
    "**Leverage = total assets ÷ net worth**",
    "**ROE ≈ ROA × leverage**",
    "**CFO ÷ profit** around 1 or more over 5 years",
  ], [
    "Recap.",
    "ROE equals net profit divided by average net worth.",
    "ROA equals net profit divided by average total assets.",
    "Leverage equals total assets divided by net worth.",
    "ROE is roughly ROA times leverage.",
    "And cash from operations divided by profit should be around 1 or more, over five years.",
  ]));
  const hroa = val("roa", hdfc, hi), hlev = val("lev", hdfc, hi);
  S.push(quiz(6, "A bank has ROA of " + PC(hroa, 1) + " and leverage of " + X(hlev, 1) + ". Roughly what is its ROE?",
    [PC(hroa, 1), PC(hlev, 1), "About " + PC(hroa * hlev, 0), "About 50%"], 2,
    "ROE ≈ ROA × leverage = " + PC(hroa, 1) + " × " + hlev.toFixed(1) + " ≈ **" + PC(hroa * hlev, 0) + "**. HDFC Bank's real ROE: " + PC(val("roe", hdfc, hi), 1) + ".",
    "The answer is C. ROE is roughly ROA times leverage, which is about " + PC(hroa * hlev, 0) + ". That is HDFC Bank, and its real ROE was " + PC(val("roe", hdfc, hi), 1) + "."));
}

/* ============ CHAPTER 7 — Banks, NBFCs & insurers ============ */
{
  const i = hi, lev = val("lev", hdfc, i);
  add(7, { type: "title", num: 7, title: "Banks, NBFCs & insurers", sub: "Completely different balance sheets — different rules", icons: ["bank", "coin", "umbrella"], min: 4.5, say: ["Chapter seven. Banks, NBFCs, and insurers."] });
  add(7, { type: "bsheet", co: "hdfc", y: hdfc.y[i], lx: 330, rx: 760, steps: [
    {}, { hl: "dep", pct: true, note: "Deposits (your savings) = **" + PC(share(hdfc, "dep", i)) + "** of the total" }, { hl: "nw", pct: true, note: "Net worth = only **" + PC(share(hdfc, "nw", i), 1) + "**" },
    { hl: ["oa", "inv"], note: "Loans → inside **Other assets** · Investments → mostly **government bonds**" }],
    say: [
      "A bank's raw material is money. Here is HDFC Bank's balance sheet, for March 2026.",
      "Its biggest liability is deposits, which is your savings: about " + LK(v(hdfc, "dep", i), 1) + ", or " + PC(share(hdfc, "dep", i)) + " of the total.",
      "Net worth is about " + LK(v(hdfc, "nw", i)) + ". That is just " + PC(share(hdfc, "nw", i), 1) + " of the total.",
      "On the right side, the loans it gives sit inside other assets. And investments are mostly government bonds.",
    ] });
  add(7, { type: "formula", h: "Why bank leverage matters", y0: 330,
    lines: [
      { at: 0, terms: [{ t: "Total assets", v: v(hdfc, "tot", i), c: "#2dd4bf" }, { op: "÷" }, { t: "Net worth", v: v(hdfc, "nw", i), c: "#f5c542" }], r: lev, d: 1, u: "×", rl: "Leverage" },
      { at: 1, terms: [{ t: "100%", s: "all assets", c: "#a78bfa" }, { op: "÷" }, { t: "Leverage", v: lev, d: 1, u: "×", c: "#f5c542" }], r: 100 / lev, d: 0, u: "%", rl: "Loss that wipes out net worth" },
    ], foot: "So for banks, read **asset quality** (GNPA, NNPA, provision cover) and **capital adequacy** — not debt/equity.", footAt: 2,
    say: [
      "HDFC Bank's leverage: total assets divided by net worth gives " + X(lev, 1) + ".",
      "So if loans worth about " + PC(100 / lev) + " of its assets went bad, and were never repaid, the whole net worth would be gone.",
      "That is why, for banks, you read asset quality: gross NPA, net NPA, and provision cover. And capital adequacy. Not debt to equity.",
    ] });
  const j = yi(hdfc, "Mar 2023"), k = yi(hdfc, "Mar 2024");
  add(7, { type: "years", co: "hdfc", from: "Mar 2019", h: "A real event: HDFC Bank", sub: "₹ crore (Screener, consolidated)", keys: [{ k: "tot", n: "Total assets", c: "#2dd4bf" }, { k: "bor", n: "Borrowings", c: "#f87171" }], labels: false,
    marks: [{ y: "Mar 2024", at: 2, t: "**HDFC Ltd merged into HDFC Bank** on 1 July 2023", ty: 290, dx: -560 }],
    say: [
      "Now, a real event. Watch HDFC Bank's total assets, and its borrowings.",
      "From March 2023 to March 2024, total assets jumped from " + LK(v(hdfc, "tot", j), 1) + " to " + LK(v(hdfc, "tot", k), 1) + ".",
      "Because HDFC Limited merged into HDFC Bank on 1 July 2023. Borrowings jumped too, from " + LK(v(hdfc, "bor", j)) + " to " + LK(v(hdfc, "bor", k)) + ", because HDFC Limited was funded mostly by bonds and loans, rather than deposits.",
      "The lesson: when everything jumps in one year, look for a merger or an acquisition.",
    ] });
  add(7, { type: "cards2", h: "Reading a bank",
    a: { t: "Ignore", tone: "bad", icon: "cross", body: ["**Debt / Equity** — Screener's includes deposits, so it always looks huge.", "**Cash from operations** — swings wildly as deposits come in and loans go out."] },
    b: { t: "Read instead", tone: "good", body: ["**GNPA & NNPA** — bad loans", "**Provision cover** — bad loans already set aside", "**Capital adequacy** — the safety cushion"] },
    say: [
      "So, reading a bank.",
      "Ignore debt to equity. Screener's figure for banks includes deposits, so it always looks huge. And do not judge a bank by its cash from operations. It swings wildly as deposits come in and loans go out.",
      "Read instead: gross and net NPA, which are the bad loans. Provision cover. And capital adequacy, the safety cushion.",
    ] });
  add(7, { type: "bsheet", co: "baj", y: baj.y[bi], lx: 330, rx: 760, steps: [
    {}, { hl: "bor", pct: true, note: "Borrowings = **" + PC(share(baj, "bor", bi)) + "** of the total" }, { hl: "oa", pct: true, note: "Leverage **" + X(val("lev", baj, bi), 1) + "** (HDFC Bank: " + X(lev, 1) + ")" }],
    say: [
      "Now an NBFC: a lender that is not a bank. Bajaj Finance borrows money, from banks and bond markets, and lends it at a higher rate.",
      "Its borrowings are " + LK(v(baj, "bor", bi)) + ", which is " + PC(share(baj, "bor", bi)) + " of the total.",
      "The loans it gives sit in other assets: " + PC(share(baj, "oa", bi)) + " of the total. Its leverage is " + X(val("lev", baj, bi), 1) + ", lower than a bank, because NBFCs must hold more capital for every rupee they lend.",
    ] });
  const neg = baj.pl.cfo.filter(x => x != null && x < 0).length, totc = baj.pl.cfo.filter(x => x != null).length;
  add(7, { type: "years", co: "baj", h: "Bajaj Finance: negative cash flow is normal here", sub: "Cash from operations vs net profit, ₹ crore (Screener)", keys: [{ k: "cfo", n: "Cash from operations", c: "#f87171" }, { k: "np", n: "Net profit", c: "#4ade80" }], labels: false,
    say: [
      "Here is something that scares beginners. Bajaj Finance's cash from operations was negative in " + (neg === totc ? "all " + totc : neg + " of " + totc) + " years shown.",
      "For a lender, new loans given are counted as an operating cash outflow. So a fast-growing lender always shows negative cash from operations, funded by new borrowing.",
      "For a factory company, the same pattern would be a red flag. For a lender, it is normal.",
    ] });
  add(7, { type: "bullets", h: "NBFCs: what to read instead", items: [
    { t: "**Borrowing mix**", sub: "Short-term vs long-term, and the cost of funds", icon: "bank", c: "#f87171" },
    { t: "**GNPA trend** and **capital adequacy**", sub: "Bad loans, and the safety cushion", icon: "shield", c: "#4ade80" },
    { t: "**Asset-liability match**", sub: "Borrowing short to lend long is what broke IL&FS (see Fraud school)", icon: "warn", c: "#fb923c" },
  ], say: [
    "For NBFCs, read these instead.",
    "The borrowing mix: short term versus long term, and the cost of funds.",
    "The gross NPA trend, and capital adequacy.",
    "And the asset-liability match. Borrowing short to lend long is what broke IL&FS. You can read that case in Fraud school.",
  ] });
  add(7, { type: "bsheet", co: "sbil", y: sbil.y[si], lx: 330, rx: 760, steps: [
    {}, { hl: "oth", pct: true, note: "Mostly what it **owes policyholders**" }, { hl: "inv", pct: true, note: "Borrowings **" + F(v(sbil, "bor", si)) + "** · Net worth only **" + PC(share(sbil, "nw", si), 1) + "**" }],
    say: [
      "Last, a life insurer: SBI Life. It collects premiums today, and pays claims years later. Until then, the money is invested.",
      "So on the left: huge other liabilities, mostly what it owes policyholders. " + PC(share(sbil, "oth", si)) + " of the total.",
      "And on the right: huge investments, " + PC(share(sbil, "inv", si)) + " of the total. Borrowings: zero. Net worth: only " + PC(share(sbil, "nw", si), 1) + ".",
    ] });
  add(7, { type: "cards2", h: "Reading an insurer",
    a: { t: "Ignore", tone: "bad", icon: "cross", body: ["Debt / Equity, asset turnover, CFO vs profit.", "They do not mean much for insurers."] },
    b: { t: "Read instead", tone: "good", body: ["**Solvency ratio** (regulator minimum), **embedded value**, **persistency**, quality of investments.", "In the annual report and investor presentation — not in Screener's balance sheet."] },
    say: [
      "So, reading an insurer.",
      "Ignore debt to equity, asset turnover, and cash flow versus profit. They do not mean much here.",
      "Read instead: the solvency ratio against the regulator's minimum, embedded value, persistency, and the quality of investments. You find these in the annual report and investor presentation.",
    ] });
  add(7, recap(7, "Chapter 7 in 5 lines", [
    "Bank: **deposits** on the left, **loans** in other assets · leverage ~" + Math.round(lev) + "×",
    "Banks: read **NPAs, provision cover, capital adequacy** — not D/E",
    "**Everything jumps in one year** = merger or acquisition (HDFC)",
    "NBFC: **negative CFO is normal** for a growing lender",
    "Insurer: **policyholders' money** ↔ investments · read **solvency**",
  ], [
    "Recap.",
    "A bank has deposits on the left and loans inside other assets, with leverage of about " + Math.round(lev) + " times.",
    "For banks, read NPAs, provision cover, and capital adequacy. Not debt to equity.",
    "When everything jumps in one year, look for a merger or an acquisition.",
    "For an NBFC, negative cash from operations is normal while it grows.",
    "And for an insurer, policyholders' money sits against investments. Read the solvency ratio.",
  ]));
  S.push(quiz(7, "Bajaj Finance shows negative cash from operations year after year. What does it most likely mean?",
    ["It is losing money", "It is a growing lender — new loans count as operating outflows", "It is a fraud", "It pays very big dividends"], 1,
    "For lenders, **new loans given are operating cash outflows** — growth is funded by new borrowing.",
    "The answer is B. It is a growing lender. New loans given count as operating cash outflows."));
  S.push(quiz(7, "For a bank, which numbers matter more than Debt / Equity?",
    ["Asset turnover", "GNPA, NNPA and capital adequacy", "Inventory days", "CWIP share"], 1,
    "Banks are read by **asset quality** and **capital adequacy**.",
    "The answer is B: gross and net NPA, and capital adequacy."));
}

/* ============ CHAPTER 8 — Heavy assets & pro routine ============ */
{
  const a = yi(ult, "Mar 2024"), b = yi(ult, "Mar 2025");
  add(8, { type: "title", num: 8, title: "Heavy assets & the pro routine", sub: "Cement, conglomerates — and the 10-minute check", icons: ["factory", "building", "check"], min: 4.5, say: ["Chapter eight. Heavy assets, and the pro's routine."] });
  add(8, { type: "years", co: "ult", h: "UltraTech: plants and debt jump together", sub: "₹ crore (Screener, consolidated)", keys: [{ k: "fa", n: "Fixed assets", c: "#2dd4bf" }, { k: "bor", n: "Borrowings", c: "#f87171" }], labels: false,
    marks: [{ y: "Mar 2025", at: 2, t: "**India Cements** became UltraTech's subsidiary on 24 Dec 2024", ty: 290, dx: -540 }],
    say: [
      "Cement, steel, power, telecom and oil-to-chemicals need big plants. Fixed assets dominate, asset turnover is low, and debt rises in expansion phases.",
      "UltraTech: fixed assets went from " + R(v(ult, "fa", a)) + " in March 2024, to " + R(v(ult, "fa", b)) + " in March 2025. Borrowings went from " + R(v(ult, "bor", a)) + " to " + R(v(ult, "bor", b)) + ".",
      "Why? India Cements became UltraTech's subsidiary on 24 December 2024. So its plants, and its debt, were added.",
      "Fixed assets and borrowings jumping together usually means an acquisition, or a big expansion. Read the notes to know which.",
    ] });
  add(8, { type: "bsheet", co: "rel", y: rel.y[ri], lx: 330, rx: 760, steps: [
    {}, { hl: ["fa", "cwip"], note: "Fixed assets **" + LK(v(rel, "fa", ri)) + "** + CWIP **" + LK(v(rel, "cwip", ri)) + "**" }, { hl: "bor", note: "Debt / Equity **" + X(val("de", rel, ri)) + "**" }, { note: "Mixes very different businesses — use **segment data** and subsidiary results" }],
    say: [
      "Reliance, March 2026: a conglomerate.",
      "Fixed assets of " + LK(v(rel, "fa", ri)) + ", plus CWIP of " + LK(v(rel, "cwip", ri)) + ".",
      "Borrowings of " + LK(v(rel, "bor", ri)) + ". Debt to equity: " + val("de", rel, ri).toFixed(2) + ".",
      "A conglomerate's consolidated balance sheet mixes very different businesses. Use segment data and subsidiary results to see which part uses the capital.",
    ] });
  add(8, { type: "cards2", h: "Heavy-asset companies",
    a: { t: "Good", tone: "good", body: ["Debt rises during expansion, then **falls** as new plants make cash.", "CWIP moves into fixed assets **on time**."] },
    b: { t: "Danger", tone: "bad", body: ["Debt keeps rising while **profit falls**.", "CWIP **stuck**.", "Interest cover dropping toward **1–2×**."] },
    say: [
      "For heavy-asset companies, here is good versus danger.",
      "Good: debt rises during expansion, then falls as the new plants make cash. And CWIP moves into fixed assets on time.",
      "Danger: debt keeps rising while profit falls. CWIP gets stuck. And interest cover drops toward one or two times.",
    ] });
  const steps = [
    { t: "Check the **basis**: consolidated or standalone?", sub: "Use consolidated for groups" },
    { t: "Read the **totals over 5–10 years**", sub: "Find the reason for every jump" },
    { t: "**Net worth** trend", sub: "Rising every year with profit? Any falls?" },
    { t: "**Equity capital** changes", sub: "Bonus, split, new shares, buyback — check Corporate Actions" },
    { t: "**Borrowings**: level, trend, Debt / Equity", sub: "Open + to separate leases from real debt" },
    { t: "**Fixed assets + CWIP**", sub: "Expansion phase? Is CWIP moving into fixed assets?" },
    { t: "**Investments**", sub: "Spare cash, treasury, policyholders' money, or group companies?" },
    { t: "**Other assets**", sub: "Receivables and inventory vs sales growth" },
    { t: "**Link to P&L and cash**", sub: "ROE, ROA, CFO ÷ profit over 5 years" },
    { t: "Write **3 questions** you still have", sub: "Find the answers in the annual report notes" },
  ];
  add(8, { type: "bullets", h: "The pro's 10-minute routine (1–5)", num: 1, size: 34, gap: 16, y0: 270, items: steps.slice(0, 5), say: [
    "Now, the professional's ten-minute routine. Do this for every company.",
    "Step one: check the basis. Consolidated or standalone? Use consolidated for groups.",
    "Step two: read the totals over five to ten years. Find the reason for every jump.",
    "Step three: the net worth trend. Is it rising every year with profit? Any falls?",
    "Step four: equity capital changes. Bonus, split, new shares, or buyback? Check Corporate Actions.",
    "Step five: borrowings. The level, the trend, and debt to equity. Open the plus to separate leases from real debt.",
  ] });
  add(8, { type: "bullets", h: "The pro's 10-minute routine (6–10)", num: 1, n0: 5, size: 34, gap: 16, y0: 270, items: steps.slice(5), say: [
    "And the second half.",
    "Step six: fixed assets plus CWIP. Is it an expansion phase? Is CWIP moving into fixed assets?",
    "Step seven: investments. Spare cash, treasury, policyholders' money, or group companies?",
    "Step eight: other assets. Are receivables and inventory growing in line with sales?",
    "Step nine: link to the P and L and cash. ROE, ROA, and cash from operations versus profit, over five years.",
    "Step ten: write down three questions you still have, and find the answers in the annual report notes.",
  ] });
  add(8, { type: "grid", h: "Biggest red flags on a balance sheet", cols: 2, cardH: 118, fs: 32, y0: 250, items: [
    { t: "Borrowings rising **faster than assets**", icon: "warn", c: "#f87171", at: 1 },
    { t: "Receivables growing **faster than sales**", icon: "warn", c: "#f87171", at: 1 },
    { t: "CWIP **stuck** for years", icon: "warn", c: "#fb923c", at: 2 },
    { t: "Big loans or investments in **group companies**", icon: "warn", c: "#fb923c", at: 2 },
    { t: "High cash shown, but **still borrowing heavily**", icon: "warn", c: "#f87171", at: 3 },
    { t: "**Net worth shrinking**", icon: "warn", c: "#f87171", at: 3 },
    { t: "**Auditor notes** on any of these", icon: "doc", c: "#f5c542", at: 4 },
  ], say: [
    "And finally, the biggest red flags on a balance sheet.",
    "Borrowings rising faster than assets. Receivables growing faster than sales.",
    "CWIP stuck for years. Big loans or investments in group companies.",
    "High cash shown, but the company still borrows heavily. And net worth shrinking.",
    "And auditor notes on any of these. Real stories are in Learn, Fraud and red-flag school.",
  ] });
  add(8, recap(8, "The whole course in 6 lines", [
    "Photo of one day · **came from = is now** · always equal",
    "Net worth = **capital + reserves** · bonus adds no money",
    "D/E below **0.5** comfortable · open **Borrowings +** for leases",
    "CWIP → fixed assets on time · receivables grow **with sales**",
    "**ROE ≈ ROA × leverage** · CFO ÷ profit **≈ 1+** over 5 years",
    "Banks, NBFCs, insurers: **different rules** — NPAs, capital, solvency",
  ], [
    "Here is the whole course, in six lines.",
    "A balance sheet is a photo of one day. Where money came from equals where it is now. Always.",
    "Net worth is capital plus reserves. A bonus adds no money.",
    "Debt to equity below 0.5 is comfortable. Open borrowings plus to find leases.",
    "CWIP should move into fixed assets on time, and receivables should grow with sales.",
    "ROE is roughly ROA times leverage. And cash from operations should roughly match profit over five years.",
    "And banks, NBFCs and insurers follow different rules: NPAs, capital, and solvency.",
  ]));
  S.push(quiz(8, "A company's fixed assets AND borrowings both jump a lot in one year. What should you check first?",
    ["Whether it made an acquisition or a big expansion", "Its face value", "Its dividend", "Nothing — this is normal"], 0,
    "Read the **notes**: acquisition (like UltraTech + India Cements) or a big capex push?",
    "The answer is A. Read the notes. Was it an acquisition, like UltraTech buying India Cements, or a big expansion?"));
  S.push(quiz(8, "Which ratio would you IGNORE for a life insurer?",
    ["Solvency ratio", "Debt / Equity", "Persistency", "Embedded value"], 1,
    "For insurers, **Debt / Equity** means little — read solvency, embedded value, persistency.",
    "The answer is B. Debt to equity means little for an insurer."));
  add(8, { type: "end", h: "You can now read a balance sheet.", lines: ["Next: practise in Drills until you get a streak of 10", "Learn → Balance sheet school · For learning only — not a buy or sell tip"], min: 7, say: [
    "That is the complete course. You can now read a balance sheet, like a professional.",
    "Next, go to Drills in Balance sheet school, and practise until you get a streak of ten. That is when reading balance sheets becomes automatic.",
    "Remember, this is for learning only. It is not a buy or sell tip. See you in the next lesson.",
  ] });
}

module.exports = { chapters, scenes: S };
