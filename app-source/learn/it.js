/* Learn > Sectors > IT services. {key} = source chip. */
module.exports = {
  id: "it", name: "IT Services", icon: "phone", chain: "it",
  tagline: "Indian IT companies sell skilled people-hours and software projects to big foreign companies, mostly in the US and Europe. They earn in dollars and pay salaries in rupees — and AI is now changing how much work clients need.",
  sources: {
    nas: { n: "Devdiscourse (PTI) — Nasscom FY26 review", u: "https://www.devdiscourse.com/article/business/3815815-india-fy26-tech-revenues-seen-61-pc-up-at-usd-315-bn-jobs-also-grow-nasscom", d: "24 Feb 2026" },
    nasys: { n: "YourStory — Nasscom: $315B, AI revenue", u: "https://yourstory.com/enterprise-story/2026/02/india-tech-industry-revenue-to-touch-315-billion-in-fy26-nasscom", d: "Feb 2026" },
    tcs: { n: "TCS — Q4 FY26 press release (USD)", u: "https://www.tcs.com/content/dam/tcs/investor-relations/financial-statements/2025-26/q4/IFRS/Press%20Release%20-%20USD.pdf", d: "Apr 2026" },
    infy: { n: "Zee Business — TCS vs Infosys Q4 FY26", u: "https://www.zeebiz.com/market-news/news-tcs-vs-infosys-q4fy26-which-it-giant-offers-stronger-visibility-for-fy27-394246", d: "Apr 2026", ap: true },
    gcc: { n: "YourStory — Nasscom-Zinnov GCC report 2026", u: "https://yourstory.com/enterprise-story/2026/05/gccs-number-touch-2117-in-india-revenue-just-short-of-100-billion", d: "May 2026" },
    gcch: { n: "NewsBytes — GCC hiring vs IT services FY26", u: "https://www.newsbytesapp.com/news/business/indias-gccs-added-nearly-200000-net-employees-outpacing-it-services/tldr", d: "2026" },
    h1b: { n: "Fortune — US $100,000 H-1B fee", u: "https://fortune.com/2025/09/22/india-government-responds-trump-h1b-visa-fees-100k-increase/", d: "22 Sep 2025" },
    h1bn: { n: "NBC News — how India feels the H-1B fee", u: "https://www.nbcnews.com/world/asia/india-will-feel-sting-trumps-h-1b-visa-fee-hike-rcna232878", d: "Sep 2025" },
    defl: { n: "Analytics India Magazine — AI deflation", u: "https://analyticsindiamag.com/it-services/ai-deflation-is-beginning-to-hollow-out-indias-it-revenue-engine", d: "2026" },
    kotak: { n: "Tribune — Kotak: IT growth ~3%, AI deflation", u: "https://www.tribuneindia.com/news/business/it-services-growth-to-stay-range-bound-at-3-per-cent-as-ai-deflation-pressures-margins-mid-tiers-better-placed-says-kotak/", d: "2026" },
    infyg: { n: "Yahoo Finance (Reuters) — Infosys cuts FY27 guidance", u: "https://finance.yahoo.com/markets/stocks/articles/indias-infosys-slips-weak-2027-035406840.html", d: "2026" },
    reset: { n: "Deccan Herald — Indian IT faces AI reset (FY26)", u: "https://www.deccanherald.com/amp/story/business/indian-it-faces-ai-reset-top-5-firms-post-mixed-fy26-amid-macro-headwinds-3981617", d: "Apr 2026", ap: true },
    attr: { n: "Angel One — attrition & headcount Q1 FY26", u: "https://www.angelone.in/news/share-market/tcs-infosys-hcl-tech-wipro-a-quick-look-at-attrition-rates-and-headcount-in-q1fy26", d: "Jul 2025" },
    infyh: { n: "Business Today — Infosys headcount Q4 FY26", u: "https://www.businesstoday.in/technology/story/infosys-headcount-falls-by-over-8400-in-q4-workforce-at-328594-527161-2026-04-23", d: "23 Apr 2026" },
    usd: { n: "TradingView — USD/INR", u: "https://www.tradingview.com/symbols/USDINR/", d: "27 Nov 2026" }
  },
  sections: [
    { id: "big", title: "The big picture", blocks: [
      { t: "p", x: "Indian IT services companies build, run and fix technology for big global companies — banks, retailers, insurers, factories, telecoms. Most of the work is done by engineers in India (**offshore**) and a smaller part at the client's office abroad (**onsite**)." },
      { t: "p", x: "The business is simple: **sell an engineer's hour for more than it costs.** An engineer in India costs much less than one in the US, and clients pay in dollars. That gap built TCS, Infosys, HCLTech and Wipro into global giants." },
      { t: "kpis", items: [
        { v: "$315 bn", l: "India tech industry revenue FY26, +6.1%", s: "nas" },
        { v: "$246 bn", l: "Of which exports, FY26", s: "nas" },
        { v: "59.5 lakh", l: "People employed (FY26 estimate)", s: "nas" },
        { v: "$10–12 bn", l: "AI-related revenue, FY26", s: "nasys" }
      ] },
      { t: "note", x: "One-line summary: **IT is an export business that grows with clients' tech budgets.** Today the big question is whether AI shrinks the work (fewer people needed) faster than it creates new work." }
    ] },
    { id: "players", title: "Who is involved", blocks: [
      { t: "players", groups: [
        { g: "Indian IT companies", items: [
          { n: "Tier-1 (large)", d: "TCS, Infosys, HCLTech, Wipro, Tech Mahindra, LTIMindtree — billions of dollars of revenue, hundreds of thousands of staff, every industry." },
          { n: "Mid-tier", d: "Persistent, Coforge, Mphasis, Hexaware and others — smaller, often faster-growing, focused on certain industries." },
          { n: "Engineering R&D (ER&D)", d: "KPIT, Tata Elxsi, Tata Technologies, L&T Technology Services — design software for cars, chips, devices." },
          { n: "Products & platforms", d: "Oracle Financial Services, Intellect, Tata Elxsi media — sell their own software, not only people-hours." }
        ] },
        { g: "Clients", items: [
          { n: "BFSI (banks, insurers)", d: "The biggest client group. BFSI was about 32% of TCS's FY26 revenue {tcs}." },
          { n: "Retail, manufacturing, telecom, healthcare, hi-tech", d: "Each spends differently; retail and hi-tech cut fast in a slowdown." },
          { n: "Geography", d: "North America is the largest market — about 48.6% of TCS's FY26 revenue {tcs} and about 56% of Infosys's {infy}. Europe and UK are next." }
        ] },
        { g: "Partners & rivals", items: [
          { n: "Hyperscalers & software vendors", d: "Microsoft, AWS, Google, SAP, Salesforce, ServiceNow — IT firms implement their products; partnerships bring deals." },
          { n: "Global rivals", d: "Accenture, Cognizant, Capgemini, IBM, Deloitte — compete for the same deals, many with large Indian workforces." },
          { n: "Global Capability Centres (GCCs)", d: "Big foreign companies' own offices in India. 2,117 GCCs employing 23.6 lakh people, ~$98.4 bn revenue in FY26 {gcc}. They are both a client and a competitor — work that moves in-house no longer goes to IT firms." }
        ] },
        { g: "Inputs & rules", items: [
          { n: "Engineers (talent)", d: "The main 'raw material'. Salaries are by far the biggest cost; hiring, training and attrition matter a lot." },
          { n: "US visas (H-1B)", d: "A $100,000 fee on new H-1B petitions was announced in September 2025 {h1b}, pushing firms to hire more locally in the US {h1bn}." },
          { n: "Currency", d: "Revenue in dollars/euros, costs in rupees. A weaker rupee helps; a stronger rupee hurts." }
        ] }
      ] }
    ] },
    { id: "money", title: "How the money flows", blocks: [
      { t: "flow", steps: [
        { h: "Client signs a deal", d: "Multi-year contracts measured by Total Contract Value (TCV)." },
        { h: "Pricing model", d: "Time & material (pay per hour), fixed price (pay per result) or managed services (monthly fee to run systems)." },
        { h: "Team does the work", d: "A pyramid: many juniors, fewer seniors. More offshore = more margin." },
        { h: "Bill in USD/EUR/GBP", d: "Revenue converted to rupees at the day's exchange rate." },
        { h: "− Salaries & travel", d: "By far the biggest cost; yearly pay hikes squeeze margins." },
        { h: "= EBIT margin", d: "What is left after people and other costs — the key profit number." },
        { h: "Cash to shareholders", d: "Little capex needed → large dividends and buybacks." }
      ] },
      { t: "p", x: "**Margin levers** (what management can pull): utilisation (% of staff billed to clients), pyramid (more freshers), offshore share, pricing, automation, and the rupee. **Margin pain**: salary hikes, visa costs, onsite work, new-deal start-up costs and price cuts." },
      { t: "p", x: "**Why IT is a cash machine:** no factories, no big inventory. Profits turn into cash, so these companies pay out most of their profit as dividends and buybacks and usually have zero debt." }
    ] },
    { id: "numbers", title: "Numbers that matter", blocks: [
      { t: "rules", items: [
        { n: "Growth in constant currency", w: "Most companies report growth in rupees.", b: "IT companies report **constant-currency (CC) growth** — growth without currency moves. Rupee growth can look good only because the rupee fell. Always check CC growth first." },
        { n: "Deals today = revenue later", w: "Revenue is usually the headline.", b: "**Deal wins (TCV)** and the **book-to-bill** ratio show future revenue. But big 'mega deals' can be cost-cutting deals that shrink the client's spending — check net-new vs renewals." },
        { n: "People are the assets", w: "Factories and machines are a company's assets.", b: "IT assets are people. Watch **headcount, utilisation and attrition**. Revenue growing while headcount falls means productivity (or AI) is rising — e.g. Infosys headcount fell by over 8,400 in Q4 FY26 {infyh}." },
        { n: "High P/E is normal", w: "A high P/E often means expensive.", b: "Zero debt, high cash conversion and high ROCE let good IT firms trade at higher P/E. But P/E falls hard when growth slows — 'growth de-rating'." }
      ] },
      { t: "metrics", items: [
        { n: "CC revenue growth", f: "Revenue growth without currency effects", g: "Higher than peers", w: "True demand." },
        { n: "EBIT margin", f: "EBIT ÷ revenue", g: "Stable or rising", w: "Pricing power and cost control." },
        { n: "Deal wins (TCV) & book-to-bill", f: "New contract value ÷ revenue", g: "Above 1 = more coming in than billed", w: "Future revenue pipeline." },
        { n: "Utilisation", f: "Billed staff ÷ total staff", g: "Higher (without burnout)", w: "Idle 'bench' costs money." },
        { n: "Attrition", f: "Staff who left ÷ average headcount (12 months)", g: "Lower is better", w: "High attrition = hiring and training costs + delivery risk. TCS 13.8%, Infosys 14.4%, HCLTech 12.8% in Q1 FY26 {attr}." },
        { n: "Revenue per employee", f: "Revenue ÷ headcount", g: "Rising", w: "Productivity; AI and automation should lift it." },
        { n: "Client concentration", f: "Top-5/Top-10 clients' share of revenue", g: "Lower = safer", w: "Losing one big client hurts mid-tier firms a lot." },
        { n: "Client buckets", f: "Number of $1m / $10m / $100m clients", g: "Growing", w: "Shows mining of big accounts." },
        { n: "Cash conversion", f: "Free cash flow ÷ net profit", g: "Near or above 90–100%", w: "Quality of profits." },
        { n: "ROCE / RoE", f: "Profit ÷ capital", g: "Very high (often 30%+) for leaders", w: "Asset-light model; falls if cash piles up unused." }
      ] }
    ] },
    { id: "moves", title: "What moves IT stocks", blocks: [
      { t: "list", items: [
        "**US economy and client budgets.** When US banks, retailers and tech firms cut spending, Indian IT growth slows first. US data (jobs, Fed rates) moves IT stocks.",
        "**AI deflation.** AI tools do part of the coding, testing and support work, so clients ask for the same work at lower cost. HCLTech put the industry hit at 3–5% {defl}; Kotak expects growth to stay around 3% {kotak}. Infosys cut its FY27 revenue growth guidance to 1–2% {infyg}.",
        "**AI as new business.** AI-related work was about $10–12 billion of revenue in FY26 {nasys}. Firms that build AI, data and cloud work fast can grow despite deflation.",
        "**GCCs.** Global companies building their own Indian centres take some work in-house; GCCs added about 2 lakh people in FY26, nearly double IT services {gcch}.",
        "**Rupee.** A weaker rupee lifts rupee profits; a stronger rupee does the opposite. 1 USD was ₹92.98 on 27 Nov 2026 {usd}.",
        "**Visa and immigration rules.** The September 2025 H-1B fee raised onsite costs {h1b}.",
        "**Results guidance.** Companies like Infosys and HCLTech give yearly growth guidance; a cut moves the stock more than the quarter itself."
      ] },
      { t: "timeline", items: [
        { y: "1990s–2000", h: "Y2K & offshore model", d: "Indian firms win the year-2000 bug work and prove the offshore model." },
        { y: "2008-09", h: "Global financial crisis", d: "US banks cut spending; IT growth stalls, then recovers." },
        { y: "2020-22", h: "Covid digital boom", d: "Cloud and digital projects explode; hiring and attrition hit records." },
        { y: "Sep 2025", h: "$100,000 H-1B fee", d: "New H-1B petitions get a large fee; more local hiring in the US.", s: "h1b" },
        { y: "FY26", h: "AI reset", d: "Industry still grows to $315 bn, but hiring slows; big firms post mixed results.", s: "nas" },
        { y: "FY27", h: "Guidance cuts", d: "Infosys guides only 1–2% growth as AI deflation and client cuts bite.", s: "infyg" }
      ] }
    ] },
    { id: "risks", title: "Risks & red flags", blocks: [
      { t: "flags", red: [
        "Constant-currency growth below peers for several quarters.",
        "Guidance cut, or many 'project ramp-downs' and 'delayed decisions' in management commentary.",
        "Falling deal wins, or book-to-bill below 1 for long.",
        "Top client shrinking or leaving (check top-5/top-10 share).",
        "Margins kept up only by cutting hikes or hiring — not sustainable.",
        "Revenue mostly from old, easily automated work (testing, maintenance) with little AI/cloud.",
        "Large acquisitions at high prices to buy growth.",
        "Rising receivable days — clients paying slower."
      ], green: [
        "Growing faster than peers in constant currency.",
        "Strong deal wins with many net-new clients.",
        "Rising revenue per employee and AI revenue share.",
        "High cash conversion, net cash, steady dividends/buybacks.",
        "Diversified clients, industries and geographies."
      ] }
    ] },
    { id: "companies", title: "Real Indian examples", blocks: [
      { t: "p", x: "Listed IT and engineering-services companies from the Nifty 500. Numbers from your Screener.in export; 6-month price change from TradingView." },
      { t: "companies", tickers: ["TCS", "INFY", "HCLTECH", "WIPRO", "TECHM", "LTM", "PERSISTENT", "COFORGE", "MPHASIS", "OFSS", "HEXT", "KPITTECH", "TATAELXSI", "TATATECH", "LTTS", "CYIENT"], cols: ["mcap", "pe", "sg", "pg", "roce", "price6m"] }
    ] },
    { id: "words", title: "Words to know", blocks: [
      { t: "terms", items: [
        ["Offshore / onsite", "Work done in India vs at the client's location abroad."],
        ["T&M", "Time and material — client pays per hour or per person."],
        ["Fixed price", "Client pays for a defined result; risk and reward with the IT firm."],
        ["Managed services", "Running a client's systems for a regular fee."],
        ["TCV / ACV", "Total / annual contract value of deals signed."],
        ["Book-to-bill", "New deals signed ÷ revenue billed."],
        ["CC growth", "Constant-currency growth — removes currency effects."],
        ["Utilisation", "Share of employees billed to clients."],
        ["Bench", "Employees not on a billable project."],
        ["Attrition", "Share of employees who leave in a year."],
        ["Pyramid", "Mix of junior vs senior staff; wider base = lower cost."],
        ["GCC", "Global Capability Centre — a foreign company's own tech/operations centre in India."],
        ["ER&D", "Engineering research & design services (cars, chips, devices)."],
        ["Hyperscaler", "Huge cloud provider: AWS, Microsoft Azure, Google Cloud."],
        ["AI deflation", "Clients paying less for the same work because AI makes it faster."],
        ["H-1B", "US work visa for skilled workers, used for onsite staff."]
      ] }
    ] },
    { id: "quiz", title: "Quiz", blocks: [
      { t: "quiz", items: [
        { q: "Why should you check constant-currency (CC) growth first?", a: ["It is always higher", "It removes currency moves, showing true demand", "RBI requires it", "It includes taxes"], c: 1, w: "Rupee growth can rise just because the rupee weakened." },
        { q: "Which client industry is the biggest for TCS?", a: ["Retail", "BFSI (banks & insurers)", "Telecom", "Government"], c: 1, w: "BFSI was about 32% of TCS's FY26 revenue." },
        { q: "What is 'AI deflation'?", a: ["AI makes chips cheaper", "Clients pay less for the same work because AI makes it faster", "Inflation caused by AI", "Rupee falling"], c: 1, w: "HCLTech estimated a 3–5% hit for the industry." },
        { q: "The rupee gets stronger against the dollar. What usually happens to IT profits in rupees?", a: ["They rise", "They fall", "No effect", "They double"], c: 1, w: "Dollar revenue converts into fewer rupees, while salaries stay in rupees." },
        { q: "Revenue grows but headcount falls. What does it suggest?", a: ["The company is failing", "Productivity/automation is rising", "Attrition is zero", "Accounting fraud"], c: 1, w: "Revenue per employee rises — often from automation and AI." },
        { q: "Why are GCCs both clients and competitors?", a: ["They buy chips", "They buy some services but also take work in-house that IT firms used to do", "They are owned by TCS", "They only do sales"], c: 1, w: "Global firms' own Indian centres keep growing — 2,117 GCCs in FY26." },
        { q: "Why do IT firms pay big dividends and buybacks?", a: ["Government forces them", "Asset-light model: little capex, profits turn into cash", "They have large debt", "To avoid tax"], c: 1, w: "No factories or inventory → high cash conversion." },
        { q: "Book-to-bill below 1 for a long time means…", a: ["Future revenue pipeline is weakening", "Margins are rising", "Rupee is weak", "Dividends will rise"], c: 0, w: "New deals are smaller than what is being billed now." },
        { q: "What did the US announce in September 2025?", a: ["Ban on Indian IT", "$100,000 fee on new H-1B petitions", "Free visas", "Tax cut for IT"], c: 1, w: "It raised the cost of sending new staff onsite." }
      ] }
    ] }
  ]
};
