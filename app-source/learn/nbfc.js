/* Learn > Sectors > NBFCs. {key} = source chip. */
module.exports = {
  id: "nbfc", name: "NBFCs (lenders that are not banks)", icon: "box", chain: "banks",
  tagline: "NBFCs lend money like banks but cannot take savings deposits from the public (most of them). They borrow from banks and bond markets, so their cost of money is higher — they win by reaching customers banks ignore, and lose when funding dries up.",
  sources: {
    sp26: { n: "S&P Global — NBFC credit above ₹55 trillion (RBI data)", u: "https://www.spglobal.com/market-intelligence/en/news-insights/articles/2026/9/higher-margins-wider-reach-drive-growth-of-shadow-banks-in-india-105797835", d: "15 Sep 2026" },
    rbiul: { n: "RBI Bulletin — upper-layer NBFCs' share of assets", u: "https://rbi.org.in/scripts/BS_ViewBulletin.aspx?Id=24518", d: "2026", ap: true },
    ilfs: { n: "Business Standard — how IL&FS tripped", u: "https://www.business-standard.com/amp/article/companies/how-il-fs-tripped-118092501323_1.html", d: "Sep 2018" },
    ilfsd: { n: "Zee Business — IL&FS debt ₹91,091 crore (March 2018)", u: "https://www.zeebiz.com/india/news-indias-own-lehman-crisis-the-hard-lesson-from-ilfs-and-road-ahead-65557", d: "2018" },
    dhfl: { n: "Scroll — what happened to DHFL", u: "https://scroll.in/article/926444/scroll-explainer-what-happened-to-finance-firm-dhfl-and-what-that-means-for-the-indian-economy", d: "2019" },
    mfi: { n: "Business Standard — MFI stress, RBI Deputy Governor", u: "https://www.business-standard.com/amp/finance/news/mfi-stress-to-remain-steady-in-coming-quarters-rbi-s-dg-swaminathan-125060601156_1.html", d: "Jun 2025" },
    mfiicra: { n: "ICRA — microfinance institutions FY25", u: "https://www.icra.in/Research/ViewResearchReport/6502", d: "2025", ap: true },
    rw23: { n: "Business Standard — RBI raises risk weights (incl. bank loans to NBFCs)", u: "https://business-standard.com/industry/banking/rbi-tightens-norms-increases-risk-weights-for-personal-loan-credit-cards-123111601200_1.html", d: "16 Nov 2023" },
    bfaum: { n: "Bajaj Finance — FY2026 annual report highlights", u: "https://www.bajajfinserv.in/finance-digital-annual-report-fy26/fy2026-highlights.html", d: "2026" },
    bflift: { n: "Business Standard — RBI lifts ban on Bajaj Finance eCOM & Insta EMI card", u: "https://www.business-standard.com/markets/news/bajaj-finance-stock-jumps-8-after-rbi-lifts-ban-on-ecom-insta-emi-card-124050300173_1.html", d: "May 2024" }
  },
  sections: [
    { id: "big", title: "The big picture", blocks: [
      { t: "p", x: "A **Non-Banking Financial Company (NBFC)** gives loans — for vehicles, homes, gold, small businesses, consumer gadgets, microloans, infrastructure — but it is not a bank. Most NBFCs **cannot take savings or current account deposits**, so they borrow money from banks, bond investors and mutual funds." },
      { t: "p", x: "Because their money costs more, NBFCs must **charge more or run cheaper** than banks. They win by being faster, more local and more specialised — the truck driver buying a used truck, the shopkeeper needing a small working-capital loan, the family pledging gold for a hospital bill." },
      { t: "kpis", items: [
        { v: "₹55 lakh cr+", l: "NBFC credit, March 2026 — about double five years earlier", s: "sp26" },
        { v: "30.2%", l: "Share of NBFC assets held by the biggest ('upper layer') NBFCs, March 2025", s: "rbiul" },
        { v: "₹5.1 lakh cr", l: "Bajaj Finance assets under management, FY26 — India's largest retail NBFC", s: "bfaum" }
      ] },
      { t: "note", x: "One-line summary: **an NBFC is a lending business that rents its money.** Judge it by how cheaply and safely it borrows, and how well it picks borrowers that banks don't serve." }
    ] },
    { id: "types", title: "Types of NBFCs", blocks: [
      { t: "players", groups: [
        { g: "By what they lend", items: [
          { n: "Consumer & personal loans", d: "Gadgets on EMI, personal loans, cards (Bajaj Finance). High yields, fast growth, sensitive to over-borrowing." },
          { n: "Vehicle finance", d: "New and used trucks, cars, two-wheelers, tractors (Shriram Finance, Cholamandalam, Mahindra Finance). Follows the auto and freight cycle." },
          { n: "Housing finance (HFCs)", d: "Home loans (LIC Housing, PNB Housing, Bajaj Housing, Aavas, Home First). Long loans, low risk, low margins; affordable-housing HFCs earn more." },
          { n: "Gold loans", d: "Loans against jewellery (Muthoot, Manappuram). Very safe if gold prices are stable; quick loans, high yields." },
          { n: "MSME & business loans", d: "Small business and loan-against-property lenders. Good yields; risk rises in slowdowns." },
          { n: "Microfinance (NBFC-MFIs)", d: "Small group loans to low-income women (CreditAccess Grameen). Highest yields and the sharpest stress cycles." },
          { n: "Infrastructure & government lenders", d: "Power Finance Corp, REC, IRFC, HUDCO — lend to power, railways and urban projects; government-owned, low cost of funds, thin margins." },
          { n: "Diversified groups", d: "Aditya Birla Capital, L&T Finance, Poonawalla, Piramal — many products under one roof." }
        ] },
        { g: "By how RBI regulates them (scale-based regulation)", items: [
          { n: "Base layer", d: "Small NBFCs; lighter rules." },
          { n: "Middle layer", d: "Larger and deposit-taking NBFCs; stricter rules." },
          { n: "Upper layer", d: "The biggest and most connected NBFCs, named by RBI every year; rules closer to banks." },
          { n: "Top layer", d: "Kept empty unless RBI sees a special risk." }
        ] }
      ] }
    ] },
    { id: "players", title: "Who is involved", blocks: [
      { t: "players", groups: [
        { g: "Money comes from", items: [
          { n: "Banks", d: "The biggest lenders to NBFCs. When RBI makes bank loans to NBFCs costlier (as in November 2023 {rw23}), NBFC funding gets tighter." },
          { n: "Bond markets & mutual funds", d: "NBFCs sell bonds (NCDs) and short-term commercial paper (CP). When mutual funds panic, this money vanishes fast." },
          { n: "Securitisation & co-lending", d: "Selling or sharing loan pools with banks — frees up money and capital." },
          { n: "Public deposits", d: "Only a few RBI-approved NBFCs can take fixed deposits (for example Bajaj Finance)." }
        ] },
        { g: "Money goes to", items: [
          { n: "Borrowers banks find hard to serve", d: "Self-employed people without salary slips, small transporters, rural families, first-time borrowers." },
          { n: "Government projects", d: "Power plants, railways and city projects (PFC, REC, IRFC, HUDCO)." }
        ] },
        { g: "Watchers", items: [
          { n: "RBI", d: "Regulates NBFCs, sets capital and bad-loan rules, can ban products." },
          { n: "Rating agencies", d: "Ratings decide how cheaply an NBFC can borrow; a downgrade can start a spiral." },
          { n: "Credit bureaus & MFIN", d: "Track borrowers' total debt; the microfinance industry body sets guardrails on how many lenders one borrower can have." }
        ] }
      ] }
    ] },
    { id: "money", title: "How the money flows", blocks: [
      { t: "flow", steps: [
        { h: "Raise equity", d: "Promoters and shareholders put in capital — the cushion." },
        { h: "Borrow", d: "Bank loans, bonds, commercial paper, some deposits." },
        { h: "Lend at higher rates", d: "Yields are higher than banks' because customers are riskier or harder to reach." },
        { h: "Spread = NIM", d: "Yield on loans − cost of borrowing." },
        { h: "− Operating costs", d: "Branches, collection staff, technology. Collections in small towns are costly." },
        { h: "− Credit costs", d: "Provisions and write-offs for loans that go bad." },
        { h: "= Profit (RoA)", d: "Retained as capital to grow further." }
      ] },
      { t: "p", x: "**The golden rule of NBFCs is matching.** If an NBFC borrows for 3 months but lends for 10 years, it must keep re-borrowing. When markets panic, it cannot — even if its loans are good. This **asset-liability mismatch (ALM)** sank IL&FS and DHFL in 2018-19 {ilfs} {dhfl}." },
      { t: "p", x: "**Why NBFCs still win:** speed (loan in hours, not weeks), local knowledge (a vehicle financier knows each truck route), collection muscle (staff visit borrowers) and partnerships (point-of-sale EMI at shops)." }
    ] },
    { id: "numbers", title: "Numbers that matter", blocks: [
      { t: "rules", items: [
        { n: "Cost of funds decides winners", w: "For most companies, interest cost is a small line.", b: "For an NBFC, borrowing cost IS the raw material. A higher credit rating = cheaper money = lower rates for customers = more growth. Watch **cost of funds** and **credit rating** first." },
        { n: "Liquidity matters more than profit", w: "A profitable company is usually safe.", b: "A profitable NBFC can still collapse if it cannot roll over its borrowings. Check **ALM** (what is due in the next 1 year vs what comes in) and cash/liquid assets." },
        { n: "AUM growth can hide problems", w: "Fast sales growth is good.", b: "New loans don't go bad immediately. Fast-growing loan books show low NPAs for a while — then problems appear. Look at NPAs **of loans given 1–2 years ago** (vintage analysis)." },
        { n: "Debt-to-equity is used (unlike banks)", w: "Leverage rules differ by industry.", b: "NBFCs run lower leverage than banks because they borrow wholesale. Rising leverage with a falling rating is dangerous." }
      ] },
      { t: "metrics", items: [
        { n: "AUM growth", f: "Assets under management vs last year", g: "Steady, not explosive", w: "Growth engine — too fast can mean loose lending." },
        { n: "Yield on loans", f: "Interest income ÷ average loans", g: "Matches the risk taken", w: "High yield = riskier borrowers." },
        { n: "Cost of funds", f: "Interest paid ÷ average borrowings", g: "Lower and falling", w: "Depends on rating and lender mix." },
        { n: "NIM / spread", f: "NII ÷ average assets", g: "Stable", w: "Core earning power." },
        { n: "Opex-to-AUM", f: "Operating costs ÷ average AUM", g: "Lower is better", w: "Efficiency; branch-heavy models run higher." },
        { n: "Credit cost", f: "Provisions + write-offs ÷ average loans", g: "Low and stable", w: "The biggest swing factor in profits." },
        { n: "Stage 2 & Stage 3 (GS3) %", f: "Loans 30–90 days late; 90+ days late", g: "Lower is better", w: "NBFCs report loans in ECL stages; Stage 2 rising = trouble coming." },
        { n: "RoA / RoE", f: "Profit ÷ assets / equity", g: "High and consistent", w: "Quality of the model across cycles." },
        { n: "Capital adequacy (CRAR)", f: "Capital ÷ risk-weighted assets", g: "Comfortably above RBI minimum", w: "Room to grow without raising money." },
        { n: "Borrowing mix & ALM", f: "Share of bank loans, bonds, CP, deposits; maturity gaps", g: "Diversified, long-term", w: "Avoids IL&FS-type liquidity crises." }
      ] }
    ] },
    { id: "value", title: "How to value an NBFC", blocks: [
      { t: "p", x: "Like banks, NBFCs are valued on **P/B (price to book)** against the **RoE** they can sustain, plus how long they can keep growing. Very high-RoE, fast-growing NBFCs can trade at many times book; weak ones trade below book." },
      { t: "checklist", items: [
        "**Sustainable RoE:** average RoE across a full cycle, not the best year.",
        "**Growth runway:** how big can the niche become? Is the NBFC gaining share?",
        "**Cost-of-funds advantage:** parent-backed NBFCs (big group or government) borrow cheaper — a lasting edge.",
        "**Book quality:** adjust book value for Stage 3 loans not fully provided.",
        "**P/E for steady franchises:** consumer NBFCs with stable credit costs are also compared on P/E.",
        "**Government lenders (PFC, REC, IRFC):** low RoA but low risk perception and dividends; valued on P/B and dividend yield."
      ] }
    ] },
    { id: "moves", title: "What moves NBFC stocks", blocks: [
      { t: "list", items: [
        "**Interest rates & liquidity.** Rate cuts and plenty of liquidity lower borrowing costs — NBFCs gain more than banks because they depend on market borrowing.",
        "**Credit events.** One big default (IL&FS, September 2018 {ilfs}) can freeze funding for the whole sector.",
        "**RBI actions.** Higher risk weights on bank lending to NBFCs (November 2023 {rw23}) or bans on specific products can slow growth.",
        "**Segment cycles.** Microfinance stress after over-borrowing (FY25 {mfi}), vehicle finance following freight demand, gold-loan growth following gold prices.",
        "**Consumption & rural income.** Consumer and rural NBFCs follow spending and monsoon."
      ] },
      { t: "timeline", items: [
        { y: "Sep 2018", h: "IL&FS defaults", d: "A large infrastructure lender with heavy debt defaults; NBFC funding freezes.", s: "ilfs" },
        { y: "2019", h: "DHFL collapse", d: "Housing financier DHFL fails after funding dries up and governance problems emerge.", s: "dhfl" },
        { y: "Nov 2023", h: "RBI cools consumer credit", d: "Higher risk weights on consumer loans and on bank loans to NBFCs.", s: "rw23" },
        { y: "May 2024", h: "Bajaj Finance ban lifted", d: "RBI allows Bajaj Finance to resume its eCOM and Insta EMI Card loans after a pause.", s: "bflift" },
        { y: "FY25", h: "Microfinance stress", d: "Over-borrowing leads to higher defaults; industry guardrails limit lenders per borrower.", s: "mfi" }
      ] }
    ] },
    { id: "rules", title: "Rules & regulators", blocks: [
      { t: "list", items: [
        "**RBI registration and scale-based regulation:** base, middle, upper and top layers; the upper layer gets bank-like rules.",
        "**Capital and bad-loan rules:** minimum capital ratios; loans 90 days overdue become NPAs; ECL-based staging (Stage 1/2/3).",
        "**Liquidity rules:** larger NBFCs must keep a liquidity buffer for stress periods.",
        "**Product rules:** RBI can stop an NBFC from lending through a product — as it did with Bajaj Finance's eCOM and Insta EMI Card until May 2024 {bflift}.",
        "**Microfinance rules:** income-based limits on loan repayments for low-income households; MFIN guardrails limit how many lenders one borrower can have {mfi}.",
        "**Fair practices:** rules on interest rates, recovery behaviour, and digital lending through apps."
      ] }
    ] },
    { id: "cases", title: "Real case studies", blocks: [
      { t: "cases", items: [
        { y: "2018", h: "IL&FS — borrowing short, lending long", d: "IL&FS funded long infrastructure projects with short-term debt; group debt stood at about ₹91,091 crore in March 2018 {ilfsd}. When it defaulted in September 2018, mutual funds stopped buying NBFC paper {ilfs}.", l: "An NBFC's liabilities can kill it even before its loans do. Always check the ALM table." },
        { y: "2019", h: "DHFL", d: "After IL&FS, a mutual fund sold DHFL's commercial paper at a discount, its shares crashed, funding dried up and governance issues emerged; it went into insolvency.", s: "dhfl", l: "Watch for a fall in bond prices or a jump in borrowing costs — the market often sees trouble before results do." },
        { y: "2023–24", h: "Bajaj Finance product ban", d: "RBI stopped two digital lending products over compliance concerns; the ban was lifted in May 2024 and the stock jumped about 8% that day.", s: "bflift", l: "Compliance and customer disclosure matter even for the best-run lenders." },
        { y: "FY25", h: "Microfinance over-borrowing", d: "Too many lenders gave loans to the same borrowers; defaults rose and lenders cut lending; RBI officials said stress would stay steady for a few quarters {mfi}.", l: "In high-yield lending, the cycle is fast. Very fast growth in microfinance has repeatedly ended in a credit-cost spike." }
      ] }
    ] },
    { id: "risks", title: "Risks & red flags", blocks: [
      { t: "flags", red: [
        "Heavy reliance on short-term commercial paper to fund long loans.",
        "Credit rating downgrade or 'negative outlook'.",
        "Borrowing costs rising faster than for peers.",
        "Stage 2 (30–90 days overdue) loans climbing.",
        "AUM growing far faster than the industry, especially in unsecured or microfinance loans.",
        "Large exposure to one group or real-estate developer.",
        "Frequent changes in auditors or top management; related-party lending.",
        "RBI restrictions on products or penalties."
      ], green: [
        "Strong parent (large group or government) and top credit rating.",
        "Diversified borrowings with long maturities.",
        "Low, stable credit costs through past cycles.",
        "Consistent RoA and RoE without big capital raises.",
        "Clear, deep niche with local collection strength."
      ] }
    ] },
    { id: "check", title: "Checklist: how a pro analyses an NBFC", blocks: [
      { t: "checklist", items: [
        "**Niche & moat:** who are the borrowers, why do they choose this NBFC over a bank?",
        "**Funding:** rating, cost of funds trend, mix of bank loans / bonds / CP / deposits, ALM gaps.",
        "**Growth quality:** AUM growth by product; disbursement growth vs collections.",
        "**Asset quality:** Stage 2, Stage 3, write-offs, restructured loans, vintage curves.",
        "**Spread & costs:** yield, cost of funds, NIM, opex-to-AUM.",
        "**Credit cost:** trend over 3–5 years and peak credit cost in past stress.",
        "**Capital:** CRAR, leverage, need for fresh capital.",
        "**Governance:** promoter, auditors, RBI actions, related-party exposure.",
        "**Valuation:** P/B vs sustainable RoE; P/E for steady consumer franchises."
      ] }
    ] },
    { id: "companies", title: "Real Indian examples", blocks: [
      { t: "p", x: "Listed NBFCs and housing finance companies from the Nifty 500. Numbers from your Screener.in export (ROCE is not meaningful for lenders)." },
      { t: "companies", tickers: ["BAJFINANCE", "SHRIRAMFIN", "CHOLAFIN", "MUTHOOTFIN", "MANAPPURAM", "PFC", "RECLTD", "IRFC", "HUDCO", "LICHSGFIN", "PNBHOUSING", "BAJAJHFL", "ABCAPITAL", "LTF", "POONAWALLA", "SUNDARMFIN", "M&MFIN", "CREDITACC", "AAVAS", "HOMEFIRST"], cols: ["mcap", "pe", "sg", "pg", "price6m"] }
    ] },
    { id: "track", title: "Where to track the sector", blocks: [
      { t: "track", items: [
        { w: "Company results", f: "Quarterly results & investor presentations", o: "Quarterly", why: "AUM, NIM, Stage 2/3, credit cost, borrowing mix." },
        { w: "Credit ratings", f: "CRISIL, ICRA, CARE rating actions", o: "Any time", why: "Upgrades lower funding costs; downgrades are early warnings." },
        { w: "Bond & CP rates", f: "Money-market and corporate bond yields", o: "Daily / weekly", why: "Cost and availability of NBFC funding." },
        { w: "Sector health", f: "RBI Financial Stability Report (NBFC chapter)", o: "Twice a year", why: "System-wide asset quality and stress tests." },
        { w: "Microfinance data", f: "MFIN / credit bureau microfinance reports", o: "Quarterly", why: "Over-borrowing and default trends." },
        { w: "RBI notifications", f: "RBI website", o: "Any day", why: "New rules, upper-layer list, product bans." }
      ] }
    ] },
    { id: "words", title: "Words to know", blocks: [
      { t: "terms", items: [
        ["NBFC", "Non-Banking Financial Company — lends but is not a bank."],
        ["HFC", "Housing Finance Company."],
        ["NBFC-MFI", "Microfinance NBFC — small loans to low-income households."],
        ["AUM", "Assets Under Management — total loans the NBFC manages."],
        ["Disbursement", "New loans given out in a period."],
        ["NCD", "Non-Convertible Debenture — a bond NBFCs issue to borrow."],
        ["CP", "Commercial Paper — short-term borrowing (up to a year)."],
        ["ALM", "Asset-Liability Management — matching when money comes in and goes out."],
        ["Securitisation", "Selling a pool of loans to investors to raise money."],
        ["Co-lending", "Bank and NBFC jointly fund loans; NBFC sources and collects."],
        ["Stage 1/2/3", "ECL buckets: performing; 30–90 days late; 90+ days late (bad)."],
        ["GS3 / NS3", "Gross / net Stage 3 loans — the NBFC version of NPAs."],
        ["Credit cost", "Provisions and write-offs as % of loans."],
        ["Scale-based regulation", "RBI's base/middle/upper/top layer system for NBFCs."],
        ["Guardrails (MFI)", "Industry limits on how many lenders a microfinance borrower can have."]
      ] }
    ] },
    { id: "quiz", title: "Quiz", blocks: [
      { t: "quiz", items: [
        { q: "What is the biggest difference between a bank and most NBFCs?", a: ["NBFCs cannot give loans", "Most NBFCs cannot take public savings deposits, so they borrow from banks and markets", "NBFCs are not regulated", "NBFCs pay no tax"], c: 1, w: "That makes their cost of money higher and their funding more fragile." },
        { q: "Why did IL&FS collapse even though it owned big projects?", a: ["Too many deposits", "It borrowed short-term to fund long-term projects; when lenders stopped, it defaulted", "RBI closed it for no reason", "It was too small"], c: 1, w: "Asset-liability mismatch — the classic NBFC killer." },
        { q: "Which number shows an NBFC's raw-material cost?", a: ["Dividend", "Cost of funds", "Branch count", "P/E"], c: 1, w: "Money is the raw material; its cost decides pricing power." },
        { q: "A credit rating downgrade for an NBFC usually means…", a: ["Cheaper borrowing", "Costlier and harder borrowing — a possible spiral", "No effect", "Higher dividends"], c: 1, w: "Ratings decide how investors price NBFC debt." },
        { q: "Why can a fast-growing loan book look safer than it is?", a: ["New loans haven't had time to go bad yet", "RBI hides NPAs", "Growth always means safety", "Interest rates fall"], c: 0, w: "Use vintage analysis: check bad loans in older batches." },
        { q: "Which NBFC type is most exposed to sudden stress from over-borrowing?", a: ["Infrastructure lenders", "Microfinance lenders", "Gold-loan lenders", "Housing finance"], c: 1, w: "Microfinance borrowers with many lenders default together." },
        { q: "What is 'Stage 2' in NBFC results?", a: ["Loans 30–90 days overdue — an early warning", "Loans fully repaid", "New loans", "Written-off loans"], c: 0, w: "Rising Stage 2 often comes before rising Stage 3 (NPAs)." },
        { q: "Why do PFC and REC have thin margins but low risk perception?", a: ["They are government-owned lenders to power projects with cheap funding", "They only lend to individuals", "They take savings deposits", "They have no loans"], c: 0, w: "Government backing gives them cheap money and investor comfort." },
        { q: "What did RBI do to Bajaj Finance's eCOM and Insta EMI Card loans?", a: ["Made them tax-free", "Paused them over compliance concerns, then lifted the ban in May 2024", "Banned Bajaj Finance forever", "Nothing"], c: 1, w: "Compliance risk can hit even top NBFCs." },
        { q: "Main valuation method for NBFCs?", a: ["EV/EBITDA", "P/B against sustainable RoE", "Price to sales", "Dividend only"], c: 1, w: "Same logic as banks: book value and the return earned on it." }
      ] }
    ] }
  ]
};
