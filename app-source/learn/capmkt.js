/* Learn > Sectors > Capital markets (AMCs, exchanges, depositories, brokers, wealth). {key} = source chip. */
module.exports = {
  id: "capmkt", name: "Capital markets (AMCs, exchanges, brokers)", icon: "compare", chain: "banks",
  tagline: "These companies earn a small fee every time Indians invest, trade, hold shares or manage wealth. When markets are busy and rising they make a lot of money; when trading slows or rules tighten, profits fall fast.",
  sources: {
    amfi: { n: "AMFI — monthly note, October 2026", u: "https://www.amfiindia.com/uploads/AMFI_Monthly_Note_October2026_cd03bc1103.pdf", d: "Nov 2026" },
    amfi2: { n: "Angel One — AMFI October 2026 data", u: "https://www.angelone.in/news/mutual-funds/amfi-october-2026-data-net-equity-inflows-decline-13-87-to-32-993-64-crore", d: "Nov 2026" },
    sip: { n: "Equentis — AMFI September 2026 (record SIP ₹32,490 cr)", u: "https://www.equentis.com/blog/?p=71037", d: "Oct 2026", ap: true },
    demat: { n: "Asianet Newsable — demat accounts 234.4 million (July 2026)", u: "https://newsable.asianetnews.com/business/demat-account-additions-surge-in-july-2026-reach-234-4-million-articleshow-hykhvbp", d: "Aug 2026" },
    dematbt: { n: "Business Today — demat accounts grow faster than active investors", u: "https://www.businesstoday.in/personal-finance/story/demat-accounts-are-growing-faster-than-active-investors-what-does-it-mean-for-brokerages-554079-2026-09-09", d: "Sep 2026" },
    fno: { n: "Angel One — SEBI's new F&O rules from 20 Nov 2024", u: "https://www.angelone.in/news/market-updates/sebi-strengthens-index-derivative-rules", d: "Nov 2024" },
    fnoloss: { n: "Moneylife — SEBI study: 91% of F&O traders lost money in FY25", u: "https://moneylife.in/article/91-percentage-of-retail-traders-lost-money-in-derivatives-losses-in-fo-surged-41-percentage-to-rs105-lakh-crore-in-fy25-sebi-study/77613.html", d: "Jul 2025" },
    fnosebi: { n: "SEBI — study of F&O traders' P&L (July 2025)", u: "https://www.sebi.gov.in/sebi_data/attachdocs/jul-2025/1751900271726.pdf", d: "Jul 2025" },
    js: { n: "Business Standard — SEBI bars Jane Street, ₹4,844 cr", u: "https://www.business-standard.com/amp/markets/news/sebi-bars-jane-street-orders-rs-4844-cr-disgorgement-market-manipulation-125070400081_1.html", d: "4 Jul 2025" }
  },
  sections: [
    { id: "big", title: "The big picture", blocks: [
      { t: "p", x: "Every time someone in India buys a mutual fund, trades a share, holds shares in a demat account or pays an adviser, a small fee is earned by a **capital market company**: fund houses (AMCs), stock exchanges, depositories, registrars, brokers and wealth managers." },
      { t: "p", x: "This sector is a **toll road on India's savings moving from gold, property and bank deposits into shares and funds**. That shift has been huge — but the tolls rise and fall with market activity and regulator decisions." },
      { t: "kpis", items: [
        { v: "₹83.4 lakh cr", l: "Mutual fund assets (AUM), Oct 2026", s: "amfi" },
        { v: "₹32,160 cr", l: "Monthly SIP contributions, Oct 2026", s: "amfi2" },
        { v: "~10 crore", l: "SIP accounts contributing, Oct 2026", s: "amfi2" },
        { v: "23.4 crore", l: "Demat accounts, July 2026", s: "demat" },
        { v: "91%", l: "Individual F&O traders who lost money, FY25 (SEBI study)", s: "fnoloss" }
      ] },
      { t: "note", x: "One-line summary: **capital market companies are high-margin 'toll collectors' on investing.** Best are those with recurring fees (AMC fees, custody fees); weakest are those depending only on speculative trading." }
    ] },
    { id: "types", title: "Types of businesses", blocks: [
      { t: "players", groups: [
        { g: "Market infrastructure (near-monopolies)", items: [
          { n: "Stock & commodity exchanges", d: "NSE (unlisted), BSE, MCX. Earn transaction fees on every trade; derivatives (F&O) volumes are the main profit driver." },
          { n: "Depositories", d: "CDSL and NSDL hold shares electronically. Earn fees per account, per transaction and for custody — very sticky." },
          { n: "Registrars (RTAs)", d: "CAMS, KFin Technologies keep investor records for fund houses and companies; fees linked to AUM and folios." },
          { n: "Clearing corporations", d: "Guarantee that trades settle; owned by exchanges." }
        ] },
        { g: "Asset & wealth managers", items: [
          { n: "Mutual fund AMCs", d: "HDFC AMC, Nippon, ICICI Prudential AMC, SBI Funds, UTI, Aditya Birla Sun Life. Earn a yearly % fee on assets managed (equity funds earn far more than debt funds)." },
          { n: "Wealth managers & PMS/AIF", d: "360 ONE, Nuvama, Anand Rathi — manage money for rich families; recurring + transaction fees." },
          { n: "Insurance & pension funds", d: "Covered in the Insurance page; NPS fund managers earn tiny fees on huge pools." }
        ] },
        { g: "Brokers & platforms", items: [
          { n: "Discount brokers", d: "Zerodha (unlisted), Groww, Angel One — low-cost apps; earn mostly from F&O orders, margin funding and interest on client money." },
          { n: "Full-service brokers", d: "Motilal Oswal, ICICI Securities, Kotak Securities — research, advisory, distribution, wealth." },
          { n: "Distribution & fintech", d: "Platforms selling funds and insurance (for example Paytm Money, Policybazaar)." }
        ] }
      ] }
    ] },
    { id: "players", title: "Who is involved", blocks: [
      { t: "players", groups: [
        { g: "Investors", items: [
          { n: "Retail investors", d: "SIP investors (long-term, steady) and traders (short-term, volatile)." },
          { n: "Domestic institutions (DIIs)", d: "Mutual funds, insurers, pension funds — their buying is powered by monthly SIP flows." },
          { n: "Foreign investors (FPIs/FIIs)", d: "Large and fast-moving; their flows swing markets and trading volumes." },
          { n: "Proprietary & algorithmic traders", d: "Big share of derivatives volumes; regulatory action against them can cut volumes (Jane Street, July 2025 {js})." }
        ] },
        { g: "Rule makers", items: [
          { n: "SEBI", d: "Regulates exchanges, brokers, funds; caps fund expense ratios; sets F&O rules." },
          { n: "AMFI & exchanges' own rules", d: "Industry body and self-regulation for distributors and members." },
          { n: "Government", d: "Taxes on trading (STT) and capital gains change investor behaviour." }
        ] }
      ] }
    ] },
    { id: "money", title: "How the money flows", blocks: [
      { t: "flow", steps: [
        { h: "Investor saves / trades", d: "SIP into a fund, or buys shares and options." },
        { h: "Broker takes order", d: "Brokerage per order + interest on margin money." },
        { h: "Exchange matches trade", d: "Transaction fee on value or premium traded." },
        { h: "Clearing & depository", d: "Settlement; shares held in demat; fees per account/transaction." },
        { h: "AMC manages fund", d: "Total expense ratio (TER) charged yearly on assets." },
        { h: "Registrar keeps records", d: "Fees per folio / AUM from AMCs." }
      ] },
      { t: "rules", items: [
        { n: "Operating leverage is extreme", w: "Costs normally grow with revenue.", b: "An exchange's or depository's cost to handle double the volume is barely higher. So profits jump in busy markets — and fall hard when volumes drop." },
        { n: "AUM moves with markets", w: "Revenue grows with new customers.", b: "An AMC's revenue rises even with no new money if markets rise (mark-to-market). A big market fall cuts revenue without any customer leaving." }
      ] }
    ] },
    { id: "numbers", title: "Numbers that matter", blocks: [
      { t: "metrics", items: [
        { n: "AUM & equity share (AMC)", f: "Total assets; % in equity funds", g: "Growing; high equity share", w: "Equity funds pay much higher fees than debt funds." },
        { n: "Market share (AMC)", f: "Company AUM ÷ industry AUM", g: "Rising", w: "Performance and distribution strength." },
        { n: "SIP book (AMC)", f: "Monthly SIP flows into the AMC", g: "Growing", w: "Sticky, recurring inflows." },
        { n: "Yield / fee rate (AMC)", f: "Revenue ÷ average AUM", g: "Stable", w: "Falls as funds grow (SEBI's TER slabs) and with debt/ETF mix." },
        { n: "ADTV & premium turnover (exchange)", f: "Average daily traded value; options premium traded", g: "Growing", w: "Drives exchange fees." },
        { n: "Market share in F&O (exchange)", f: "Exchange's share of options premium", g: "Rising", w: "BSE's rise in options changed its valuation." },
        { n: "Active clients (broker)", f: "Clients trading at least once in 12 months", g: "Growing", w: "Demat accounts can grow faster than active investors {dematbt}." },
        { n: "Revenue mix (broker)", f: "F&O brokerage vs cash, margin interest, distribution", g: "Diversified", w: "F&O-heavy brokers are exposed to SEBI rules." },
        { n: "Operating margin", f: "EBIT ÷ revenue", g: "Very high for infrastructure", w: "Shows operating leverage at work." }
      ] }
    ] },
    { id: "value", title: "How to value these companies", blocks: [
      { t: "checklist", items: [
        "**P/E on normalised profits:** trading volumes swing; average across busy and quiet years.",
        "**AMCs: market cap as % of AUM** and P/E; pay more for high equity share, strong SIP book, rising market share.",
        "**Exchanges & depositories:** P/E with a premium for monopoly-like position; check regulatory risk to volumes.",
        "**Brokers:** P/E with caution — highest sensitivity to F&O rules and market moods.",
        "**Cash on balance sheet:** many of these companies hold large cash and investments; add back to value.",
        "**Cycle awareness:** these stocks often peak with market euphoria — be careful buying when volumes are at records."
      ] }
    ] },
    { id: "moves", title: "What moves the stocks", blocks: [
      { t: "list", items: [
        "**Market level & mood.** Rising markets lift AUM, trading volumes, new accounts — all at once.",
        "**SEBI rules on derivatives.** From 20 November 2024, weekly expiries were limited to one benchmark per exchange and contract sizes were raised {fno}, reducing speculative trading.",
        "**Retail losses in F&O.** SEBI found 91% of individual F&O traders lost money in FY25 {fnoloss} — a constant reason for tighter rules.",
        "**Enforcement on big traders.** SEBI's July 2025 order against Jane Street, impounding about ₹4,844 crore {js}, raised fears of lower options volumes.",
        "**Fund flows.** Monthly SIPs above ₹32,000 crore {amfi2} support AMCs and DII buying.",
        "**Taxes.** Changes in STT or capital gains tax change trading and investing behaviour.",
        "**Fee rules.** SEBI caps on fund expense ratios and exchange charges directly change revenues."
      ] },
      { t: "timeline", items: [
        { y: "2020–2021", h: "Retail boom", d: "Lockdown savings and app-based brokers bring millions of new investors." },
        { y: "Nov 2024", h: "F&O rules tightened", d: "One weekly expiry per exchange, bigger contracts, upfront premium.", s: "fno" },
        { y: "Jul 2025", h: "Jane Street order", d: "SEBI bars a large global trading firm and impounds about ₹4,844 crore.", s: "js" },
        { y: "Jul 2025", h: "SEBI loss study", d: "91% of individual F&O traders lost money in FY25.", s: "fnosebi" },
        { y: "Sep 2026", h: "Record SIP month", d: "SIP contributions hit a record ₹32,490 crore.", s: "sip" }
      ] }
    ] },
    { id: "rules", title: "Rules & regulators", blocks: [
      { t: "list", items: [
        "**SEBI** licenses and supervises exchanges, depositories, brokers, AMCs, advisers and registrars.",
        "**Fund expense caps:** maximum fees (TER) a mutual fund can charge, falling as fund size grows.",
        "**Derivatives rules:** expiry limits, contract sizes, margin rules {fno}.",
        "**Investor protection:** client money segregation, margin rules, bans on mis-selling.",
        "**Exchange ownership limits:** no single owner can control an exchange beyond set limits.",
        "**Taxes:** Securities Transaction Tax and capital gains tax are set by the government in the Budget."
      ] }
    ] },
    { id: "cases", title: "Real case studies", blocks: [
      { t: "cases", items: [
        { y: "Nov 2024", h: "SEBI cools the options frenzy", d: "SEBI limited weekly expiries and raised contract sizes {fno} after its studies showed most retail traders lose money {fnoloss}.", l: "Businesses earning from speculation carry regulatory risk. Recurring-fee businesses are safer." },
        { y: "Jul 2025", h: "Jane Street order", d: "SEBI barred Jane Street from Indian markets and ordered about ₹4,844 crore impounded for alleged index manipulation {js}; the firm disputed the findings.", l: "A few big traders can be a large share of exchange volumes. Concentration of volume is a hidden risk." },
        { y: "2026", h: "Accounts grow, activity doesn't", d: "Demat accounts kept growing faster than active investors {dematbt}.", l: "Count active clients, not accounts. Many accounts are opened once and never used." }
      ] }
    ] },
    { id: "risks", title: "Risks & red flags", blocks: [
      { t: "flags", red: [
        "Revenue concentrated in index options trading.",
        "New SEBI consultation papers on derivatives, fees or expense ratios.",
        "Market euphoria — record volumes, record new accounts, stocks at record valuations.",
        "AMC losing market share or seeing poor fund performance for several years.",
        "Broker client money or margin lapses; regulatory penalties.",
        "Technology outages at exchanges or brokers."
      ], green: [
        "Recurring fee revenue (AMC fees, custody, annual charges).",
        "Rising equity share of AUM and strong SIP book.",
        "Monopoly-like position with low regulatory risk.",
        "Diversified revenue across products and clients.",
        "Debt-free with large cash balances."
      ] }
    ] },
    { id: "check", title: "Checklist: how a pro analyses these companies", blocks: [
      { t: "checklist", items: [
        "**Revenue mix:** recurring (AUM fees, custody) vs transactional (trading)?",
        "**Market share trend** in its main product (AUM, options premium, active clients).",
        "**Regulatory exposure:** which SEBI rule could cut revenue, and by how much?",
        "**Cycle position:** are volumes/AUM near records? What happens if markets fall?",
        "**Costs & margins:** operating leverage, technology spend.",
        "**Distribution & brand:** fund performance, reach in smaller cities, app quality.",
        "**Governance:** client money safety, outages, penalties.",
        "**Valuation:** P/E on normalised profits; AMC market cap as % of AUM; cash on books."
      ] }
    ] },
    { id: "companies", title: "Real Indian examples", blocks: [
      { t: "p", x: "Listed capital-market companies from the Nifty 500. Numbers from your Screener.in export." },
      { t: "companies", tickers: ["BSE", "MCX", "CDSL", "CAMS", "KFINTECH", "HDFCAMC", "NAM-INDIA", "ICICIAMC", "UTIAMC", "ABSLAMC", "360ONE", "NUVAMA", "ANANDRATHI", "MOTILALOFS", "ANGELONE", "GROWW"], cols: ["mcap", "pe", "sg", "pg", "roce", "price6m"] }
    ] },
    { id: "track", title: "Where to track the sector", blocks: [
      { t: "track", items: [
        { w: "Mutual fund flows & AUM", f: "AMFI monthly data", o: "Monthly (around the 10th)", why: "SIP flows, equity/debt flows, AUM by category." },
        { w: "Exchange volumes", f: "NSE / BSE market statistics", o: "Daily / monthly", why: "Cash and F&O activity; exchange market share." },
        { w: "Demat accounts", f: "CDSL / NSDL data", o: "Monthly", why: "New investor additions." },
        { w: "Active clients", f: "NSE active client data by broker", o: "Monthly", why: "Who is winning among brokers." },
        { w: "SEBI papers & orders", f: "SEBI website", o: "Any time", why: "Rule changes and enforcement." },
        { w: "Market level", f: "Nifty, Sensex, Nifty Capital Markets index", o: "Daily", why: "Mood driving volumes and AUM." }
      ] }
    ] },
    { id: "words", title: "Words to know", blocks: [
      { t: "terms", items: [
        ["AMC", "Asset Management Company — runs mutual funds."],
        ["AUM", "Assets Under Management."],
        ["SIP", "Systematic Investment Plan — fixed monthly investment into a fund."],
        ["TER", "Total Expense Ratio — the yearly fee a fund charges."],
        ["Folio", "An investor's account number with a fund house."],
        ["Demat account", "Electronic account holding shares."],
        ["Depository", "Institution holding demat accounts (CDSL, NSDL)."],
        ["RTA", "Registrar and Transfer Agent — keeps investor records."],
        ["F&O", "Futures and options — derivatives traded on exchanges."],
        ["Expiry", "The day a futures or options contract ends."],
        ["Premium turnover", "Value of options premium traded — key for exchange fees."],
        ["ADTV", "Average daily traded value."],
        ["STT", "Securities Transaction Tax on trades."],
        ["PMS / AIF", "Portfolio management services / alternative investment funds for wealthy investors."],
        ["Active client", "A client who traded at least once in the last 12 months."]
      ] }
    ] },
    { id: "quiz", title: "Quiz", blocks: [
      { t: "quiz", items: [
        { q: "Why do exchange profits jump in busy markets?", a: ["Government subsidies", "Extreme operating leverage — costs barely rise with volumes", "Lower taxes", "Fewer employees"], c: 1, w: "Extra trades cost almost nothing to process." },
        { q: "Which revenue is safer: AMC fees on equity AUM or brokerage on options trades?", a: ["Options brokerage", "AMC fees on long-term AUM", "Both equally", "Neither"], c: 1, w: "Recurring fees are stickier than speculative trading fees." },
        { q: "What did SEBI change from 20 Nov 2024?", a: ["Banned all trading", "One weekly expiry per exchange and bigger contract sizes", "Cut STT to zero", "Closed BSE"], c: 1, w: "It aimed to cut speculative retail trading." },
        { q: "What share of individual F&O traders lost money in FY25, per SEBI?", a: ["About 10%", "About 50%", "About 91%", "About 100%"], c: 2, w: "This is why regulators keep tightening rules." },
        { q: "A big market fall with no customer leaving does what to an AMC?", a: ["Nothing", "Cuts AUM and fee revenue", "Raises fees", "Raises SIPs automatically"], c: 1, w: "AUM is marked to market; fees are a % of AUM." },
        { q: "Why count 'active clients' instead of demat accounts?", a: ["They are the same", "Many accounts are opened but never used", "SEBI requires it", "Active clients pay no fees"], c: 1, w: "Demat accounts can grow faster than active investors." },
        { q: "Which company type holds investors' shares electronically?", a: ["AMC", "Depository (CDSL/NSDL)", "Broker", "Exchange"], c: 1, w: "Depositories earn sticky account and custody fees." },
        { q: "What did SEBI do to Jane Street in July 2025?", a: ["Gave it an award", "Barred it and ordered about ₹4,844 crore impounded for alleged manipulation", "Made it an exchange", "Nothing"], c: 1, w: "Large traders' exit can lower exchange volumes." },
        { q: "When are capital-market stocks often riskiest to buy?", a: ["After a long quiet period", "At record volumes and market euphoria", "During low valuations", "When SIPs grow steadily"], c: 1, w: "Their profits are cyclical with market activity." }
      ] }
    ] }
  ]
};
