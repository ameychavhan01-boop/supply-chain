/* Learn > Sectors > Telecom. {key} = source chip. */
module.exports = {
  id: "telecom", name: "Telecom", icon: "phone", chain: "telecom",
  tagline: "Telecom operators spend enormous money on spectrum and towers, then charge a monthly fee to over a billion users. After years of price wars, India now has three private operators — and profits depend on raising the average revenue per user.",
  sources: {
    trai: { n: "TelecomTalk — TRAI data, September 2026 subscribers", u: "https://telecomtalk.info/jio-airtel-vi-bsnl-users-sep2026-trai/1013320/", d: "Nov 2026" },
    trai6: { n: "FoneArena — TRAI: 1.34 billion subscribers, June 2026", u: "https://www.fonearena.com/blog/488465/indias-telecom-subscriber-base-june-2026.html", d: "2026" },
    jio16: { n: "TeleGeography — the Jio effect", u: "https://blog.telegeography.com/the-jio-effect-how-the-newcomer-made-an-impact-in-india", d: "2017" },
    bt17: { n: "Business Today — The battle for India (12 operators to 5)", u: "https://www.businesstoday.in/amp/magazine/cover-story/story/the-battle-for-india-81250-2017-04-07", d: "Apr 2017" },
    vigov: { n: "Business Standard — Vi relief may dilute govt stake (49%)", u: "https://www.business-standard.com/amp/industry/news/vodafone-idea-agr-relief-government-stake-dilution-brokerages-125102801263_1.html", d: "Oct 2025" },
    viagr: { n: "Business Standard — SC permits full reassessment of Vi AGR dues", u: "https://www.business-standard.com/industry/news/sc-permits-full-reassessment-of-vodafone-idea-s-agr-dues-up-to-fy17-125110301398_1.html", d: "Nov 2025" },
    vifreeze: { n: "Business Standard — govt freezes Vi AGR dues, repay from FY32 (reported)", u: "https://www.business-standard.com/companies/news/govt-freezes-vodafone-idea-agr-dues-repayment-from-fy32-125123101064_1.html", d: "Dec 2025", ap: true },
    jioipo: { n: "YourStory — Jio IPO: DRHP filed, SEBI clears path", u: "https://yourstory.com/2026/10/jio-ipo-nears-launch-drhp-filed-sebi-clears-path", d: "Oct 2026", ap: true }
  },
  sections: [
    { id: "big", title: "The big picture", blocks: [
      { t: "p", x: "Telecom companies connect phones, homes and businesses to voice and the internet. Building a network costs huge sums up front — **spectrum licences from the government, towers, fibre, equipment** — and then each extra user costs very little. So the game is: **fill the network with users and slowly raise the price per user.**" },
      { t: "kpis", items: [
        { v: "1.34 bn", l: "Telecom subscribers in India, June 2026", s: "trai6" },
        { v: "39.3%", l: "Jio wireless share, Sep 2026 (511 mn users)", s: "trai" },
        { v: "38.0%", l: "Airtel wireless share, Sep 2026 (494 mn users)", s: "trai" },
        { v: "15.4%", l: "Vodafone Idea wireless share, Sep 2026", s: "trai" }
      ] },
      { t: "note", x: "One-line summary: **telecom is a high fixed-cost, three-player utility.** Watch ARPU (price per user), capex and debt; avoid the operator that cannot afford to keep investing." }
    ] },
    { id: "types", title: "Types of telecom businesses", blocks: [
      { t: "players", groups: [
        { g: "Operators (telcos)", items: [
          { n: "Mobile", d: "Voice + data for over a billion users; prepaid dominates. The main profit pool." },
          { n: "Home broadband & fibre", d: "Wired and fixed-wireless internet; growing fast, higher ARPU." },
          { n: "Enterprise", d: "Networks, cloud, data centres, IoT for companies." },
          { n: "Satellite internet", d: "New entrants for remote areas; spectrum rules decide economics." }
        ] },
        { g: "Infrastructure", items: [
          { n: "Tower companies", d: "Indus Towers rents tower space to telcos; earns rent per tenant. More tenants per tower = higher profit." },
          { n: "Fibre & data centres", d: "Backbone fibre, submarine cables, data centres — long-term contracted revenue." }
        ] },
        { g: "Suppliers", items: [
          { n: "Network equipment", d: "Ericsson, Nokia, Samsung; Indian players like Tejas Networks, HFCL, Sterlite Tech (cables & equipment)." },
          { n: "Handsets & content", d: "Phone makers and streaming platforms drive data demand." }
        ] }
      ] }
    ] },
    { id: "players", title: "Who is involved", blocks: [
      { t: "players", groups: [
        { g: "Operators", items: [
          { n: "Reliance Jio", d: "Largest by users; launched in 2016 with free data and changed the market {jio16}. Planning a stock market listing {jioipo}." },
          { n: "Bharti Airtel", d: "Second-largest by users, strong in premium users and Africa; fastest user gains in parts of 2026 {trai}." },
          { n: "Vodafone Idea (Vi)", d: "Third operator; heavy debts to the government. The government owns about 49% after converting dues into shares {vigov}." },
          { n: "BSNL", d: "Government-owned; small share, government-funded network upgrades." }
        ] },
        { g: "Rule makers", items: [
          { n: "Department of Telecommunications (DoT)", d: "Sells spectrum, collects licence fees, decides relief packages." },
          { n: "TRAI", d: "Regulator: publishes subscriber data, recommends rules and spectrum prices." },
          { n: "Supreme Court", d: "Decided the AGR (licence fee) dispute that crushed older operators." }
        ] },
        { g: "Users", items: [
          { n: "Prepaid mobile users", d: "Price-sensitive; most of India." },
          { n: "Postpaid, broadband & enterprise", d: "Higher-paying, stickier customers." }
        ] }
      ] }
    ] },
    { id: "money", title: "How the money flows", blocks: [
      { t: "flow", steps: [
        { h: "Buy spectrum", d: "Paid to government in auctions, often in instalments over many years." },
        { h: "Build network", d: "Towers, fibre, radios — huge capex every year (5G now)." },
        { h: "Sign up users", d: "Low prices, bundles, content tie-ups." },
        { h: "Monthly recharge", d: "Revenue = users × ARPU." },
        { h: "Pay costs", d: "Tower rent, power, licence fees and spectrum charges to government, staff." },
        { h: "EBITDA", d: "Operating profit before huge depreciation and interest." },
        { h: "Pay interest & reinvest", d: "Debt and spectrum dues; whatever is left is free cash flow." }
      ] },
      { t: "p", x: "**ARPU (average revenue per user)** is the most important number. Because costs are mostly fixed, every rupee of ARPU increase falls almost straight to EBITDA. That is why tariff hikes move telecom stocks so much." }
    ] },
    { id: "numbers", title: "Numbers that matter", blocks: [
      { t: "rules", items: [
        { n: "EBITDA, not net profit", w: "Net profit is the main measure for most firms.", b: "Telecom has massive depreciation and interest, so net profit is small or negative even for healthy operators. Analysts use **EBITDA, EBITDA margin and free cash flow**." },
        { n: "Debt is normal but must be serviceable", w: "Low debt is preferred.", b: "Telcos always carry debt and spectrum dues. The test is **net debt ÷ EBITDA** and whether free cash flow can pay it down." }
      ] },
      { t: "metrics", items: [
        { n: "ARPU", f: "Revenue ÷ average users per month", g: "Rising", w: "Pricing power; tariff hikes and premium users lift it." },
        { n: "Subscriber share & net adds", f: "Users vs industry; monthly gains", g: "Gaining share", w: "TRAI monthly data shows winners and losers." },
        { n: "4G/5G & smartphone users", f: "Share of data users", g: "Rising", w: "Data users pay more." },
        { n: "Data use per user", f: "GB per user per month", g: "Rising", w: "Demand strength; drives future pricing." },
        { n: "Churn", f: "Users leaving each month", g: "Low", w: "Stickiness; high churn = price competition." },
        { n: "EBITDA margin", f: "EBITDA ÷ revenue", g: "High and rising", w: "Operating leverage at work." },
        { n: "Capex ÷ revenue", f: "Network spend ÷ revenue", g: "Falling after big rollouts", w: "When 5G spending peaks, free cash flow improves." },
        { n: "Net debt ÷ EBITDA", f: "Debt incl. spectrum dues ÷ EBITDA", g: "Lower", w: "Survival test." },
        { n: "Tenancy ratio (towers)", f: "Tenants per tower", g: "Higher", w: "Tower company profitability." }
      ] }
    ] },
    { id: "value", title: "How to value a telecom company", blocks: [
      { t: "checklist", items: [
        "**EV/EBITDA** is the main tool (includes debt). Compare with peers and global telcos.",
        "**Free cash flow yield** once capex settles after a big rollout.",
        "**ARPU path:** model the next tariff hikes; small ARPU changes swing value.",
        "**Sum-of-the-parts:** Airtel has India mobile, Africa, broadband, towers stake; value separately.",
        "**For a weak operator:** equity value depends on government relief and fundraising — valuation is about survival, not growth."
      ] }
    ] },
    { id: "moves", title: "What moves telecom stocks", blocks: [
      { t: "list", items: [
        "**Tariff hikes.** Higher prices straight away lift EBITDA for all three operators.",
        "**Competition.** A new aggressive entrant can destroy profits for years — Jio's 2016 launch with free services started a wave of exits and mergers that shrank the field from about 12 operators towards 5 {jio16} {bt17}.",
        "**Government decisions.** Spectrum auctions, licence-fee rules and relief for Vodafone Idea {viagr} {vifreeze}.",
        "**Capex cycles.** 5G rollout raised spending; when it falls, free cash flow jumps.",
        "**Subscriber trends.** Monthly TRAI data on who gains and loses users {trai}.",
        "**Listings.** A Jio IPO would give the market a new benchmark for valuing Indian telecom {jioipo}."
      ] },
      { t: "timeline", items: [
        { y: "Sep 2016", h: "Jio launches", d: "Free voice and data until year-end; price war begins.", s: "jio16" },
        { y: "2017–2018", h: "Consolidation", d: "Operators shrink from 12 to 5; Vodafone and Idea merge.", s: "bt17" },
        { y: "2019–2020", h: "AGR judgment", d: "Supreme Court widens licence-fee base; huge back dues for older operators." },
        { y: "2025", h: "Vi relief", d: "Govt stake ~49%; Supreme Court lets government reconsider AGR dues.", s: "viagr" },
        { y: "2026", h: "Jio IPO process", d: "Draft papers filed with SEBI.", s: "jioipo" }
      ] }
    ] },
    { id: "rules", title: "Rules & regulators", blocks: [
      { t: "list", items: [
        "**Spectrum auctions** by DoT set how much each operator pays for airwaves, usually in instalments.",
        "**Licence fees & spectrum charges** are a % of adjusted gross revenue (AGR) — the court fight over its definition hurt older operators badly.",
        "**TRAI** sets rules on interconnection, quality of service and tariffs reporting; publishes monthly data.",
        "**Government as shareholder:** the government holds about 49% of Vodafone Idea {vigov} and fully owns BSNL.",
        "**Satellite & 5G policy:** how spectrum is given to satellite players changes competition."
      ] }
    ] },
    { id: "cases", title: "Real case studies", blocks: [
      { t: "cases", items: [
        { y: "2016", h: "Jio's free launch", d: "Jio offered free services until 31 December 2016 and gained users at record speed; incumbents' voice revenue collapsed {jio16}.", l: "A deep-pocketed entrant can reset an entire industry. Check who has the balance sheet to fight a price war." },
        { y: "2017–2018", h: "From 12 operators to 5", d: "Within a year of Jio's launch, smaller operators had started to exit or merge {bt17}.", l: "Price wars end in consolidation — survivors later get pricing power." },
        { y: "2019–2025", h: "Vodafone Idea's AGR burden", d: "Back dues on licence fees, plus weak cash flow, forced the government to convert dues into equity (about 49% stake) {vigov}, and later courts allowed reconsideration of AGR dues {viagr}.", l: "Government dues can decide whether an operator survives. Equity of a weak telco is a bet on policy." }
      ] }
    ] },
    { id: "risks", title: "Risks & red flags", blocks: [
      { t: "flags", red: [
        "Falling ARPU or a new price war.",
        "Losing subscribers month after month in TRAI data.",
        "Net debt rising faster than EBITDA; large spectrum instalments due.",
        "Capex too low to keep up with 4G/5G quality (losing premium users).",
        "Dependence on government relief to survive.",
        "Regulatory changes on licence fees or spectrum pricing."
      ], green: [
        "Steady ARPU increases.",
        "Gaining premium (postpaid, broadband, enterprise) customers.",
        "Capex falling after a rollout — free cash flow rising.",
        "Debt coming down from free cash flow.",
        "Three-player market with rational pricing."
      ] }
    ] },
    { id: "check", title: "Checklist: how a pro analyses a telco", blocks: [
      { t: "checklist", items: [
        "**Users:** share, net adds, 4G/5G mix, churn (TRAI + company data).",
        "**ARPU:** trend, tariff hike history, premium mix.",
        "**Profitability:** EBITDA margin, EBITDA growth.",
        "**Capex:** spend vs revenue; 5G coverage; when capex peaks.",
        "**Balance sheet:** net debt + spectrum dues ÷ EBITDA; maturity profile.",
        "**Other businesses:** broadband, enterprise, Africa, towers stake.",
        "**Regulatory exposure:** AGR, auctions, government stake.",
        "**Valuation:** EV/EBITDA, FCF yield, sum-of-the-parts."
      ] }
    ] },
    { id: "companies", title: "Real Indian examples", blocks: [
      { t: "p", x: "Listed telecom and telecom-equipment companies from the Nifty 500. Jio is part of Reliance Industries (not separately listed yet). Numbers from your Screener.in export." },
      { t: "companies", tickers: ["BHARTIARTL", "IDEA", "INDUSTOWER", "BHARTIHEXA", "TATACOMM", "TTML", "HFCL", "TEJASNET", "STLTECH", "RAILTEL", "ITI"], cols: ["mcap", "pe", "sg", "pg", "roce", "price6m"] }
    ] },
    { id: "track", title: "Where to track the sector", blocks: [
      { t: "track", items: [
        { w: "Subscribers by operator", f: "TRAI monthly telecom subscription data", o: "Monthly", why: "Share gains/losses, broadband growth." },
        { w: "ARPU & EBITDA", f: "Company quarterly results", o: "Quarterly", why: "Pricing power and profitability." },
        { w: "Tariff changes", f: "Operator announcements", o: "When announced", why: "Biggest single profit trigger." },
        { w: "Spectrum auctions & dues", f: "DoT announcements", o: "When scheduled", why: "Future capex and debt." },
        { w: "Court & government decisions", f: "Supreme Court, Cabinet decisions", o: "Any time", why: "AGR relief, government stake." }
      ] }
    ] },
    { id: "words", title: "Words to know", blocks: [
      { t: "terms", items: [
        ["ARPU", "Average Revenue Per User per month."],
        ["Spectrum", "Radio frequencies licensed by the government for mobile networks."],
        ["AGR", "Adjusted Gross Revenue — base for licence fees and spectrum charges."],
        ["Capex", "Money spent on building the network."],
        ["Churn", "Users leaving an operator."],
        ["Net adds", "New users minus users lost."],
        ["Tenancy ratio", "Number of operators renting one tower."],
        ["FWA", "Fixed Wireless Access — home internet over 5G."],
        ["EV/EBITDA", "Enterprise value ÷ EBITDA; main telecom valuation tool."],
        ["Tariff hike", "Price increase on mobile plans."]
      ] }
    ] },
    { id: "quiz", title: "Quiz", blocks: [
      { t: "quiz", items: [
        { q: "Why does a tariff hike lift telecom profits so much?", a: ["Costs also rise", "Most costs are fixed, so extra ARPU falls almost straight to EBITDA", "Taxes fall", "Users double"], c: 1, w: "High fixed costs = high operating leverage." },
        { q: "Main valuation tool for telcos?", a: ["P/B", "EV/EBITDA", "Dividend yield only", "Price to sales only"], c: 1, w: "It includes the large debt and ignores heavy depreciation." },
        { q: "What happened after Jio's 2016 free launch?", a: ["Prices rose", "A price war cut the number of operators from 12 to 5", "Jio shut down", "Nothing"], c: 1, w: "Price wars end in consolidation." },
        { q: "What is AGR?", a: ["A type of tower", "Adjusted Gross Revenue — the base for licence fees", "A 5G phone", "A TRAI report"], c: 1, w: "The court ruling on AGR created huge back dues." },
        { q: "Roughly what stake does the government hold in Vodafone Idea?", a: ["0%", "About 10%", "About 49%", "100%"], c: 2, w: "After converting dues into shares." },
        { q: "Which monthly data shows operators gaining or losing users?", a: ["RBI bulletin", "TRAI subscription data", "SEBI orders", "GST data"], c: 1, w: "TRAI publishes it every month." },
        { q: "Why do telcos often show low net profit even when healthy?", a: ["Fraud", "Huge depreciation and interest costs", "No revenue", "Free services forever"], c: 1, w: "Use EBITDA and free cash flow." },
        { q: "A big red flag for an operator is…", a: ["Rising ARPU", "Losing users every month with rising debt", "Capex falling after a rollout", "Three-player market"], c: 1, w: "It means it can't compete or invest." }
      ] }
    ] }
  ]
};
