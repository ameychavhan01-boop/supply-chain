/* Learn > Sectors > Capital goods & Engineering. {key} = source chip. */
module.exports = {
  id: "capgoods", name: "Capital goods & Engineering", icon: "gear", chain: "machinery",
  tagline: "Capital goods companies make the machines, equipment and infrastructure other businesses use to produce — turbines, transformers, cables, compressors, factory automation — or build projects (EPC). Their future is visible in their order books, and their risk is in executing those orders profitably.",
  sources: {
    capex: { n: "Outlook Business — Budget 2026: capex raised to ₹12.2 lakh crore", u: "https://www.outlookbusiness.com/budget/budget-2026-fm-sitharaman-raises-capex-for-fy27-to-122-lakh-crore", d: "1 Feb 2026" },
    capexbs: { n: "Business Standard — Budget FY27 capex push", u: "https://www.business-standard.com/budget/news/budget-fy27-capex-push-rs-12-trillion-126020100870_1.html", d: "Feb 2026" },
    peak: { n: "Down To Earth — record 270.8 GW peak power demand", u: "https://www.downtoearth.org.in/energy/power-demand-tracker-india-meets-all-time-high-power-demand-of-2708-gw-renewable-energy-share-34", d: "May 2026" },
    def: { n: "Business Today — defence budget ₹7.85 lakh crore, capital ₹2.19 lakh crore", u: "https://www.businesstoday.in/union-budget/story/union-budget-2026-defence-gets-all-time-high-of-rs-785-lakh-crore-after-15-jump-where-the-money-goes-514048-2026-02-01", d: "1 Feb 2026" }
  },
  sections: [
    { id: "big", title: "The big picture", blocks: [
      { t: "p", x: "When India builds power lines, metros, factories, data centres and defence systems, someone must make the equipment and build the projects. That is the capital goods and engineering sector — **L&T, Siemens, ABB, Hitachi Energy, CG Power, BHEL, Cummins, Thermax, Bharat Forge** and many more." },
      { t: "p", x: "This sector rides the **investment cycle**: government capex, private factory spending and the power grid build-out. When everyone invests, order books swell; when investment stalls, orders dry up." },
      { t: "kpis", items: [
        { v: "₹12.2 lakh cr", l: "Government capital expenditure budget, FY27", s: "capex" },
        { v: "270.8 GW", l: "Record peak power demand (May 2026) — drives grid equipment", s: "peak" },
        { v: "₹2.19 lakh cr", l: "Defence capital budget, FY27", s: "def" }
      ] },
      { t: "note", x: "One-line summary: **capital goods = order book × execution × margin.** Buy companies whose order books are growing with good-quality, well-priced orders." }
    ] },
    { id: "types", title: "Types of businesses", blocks: [
      { t: "players", groups: [
        { g: "Product makers", items: [
          { n: "Power & electrical equipment", d: "Transformers, switchgear, HVDC (Hitachi Energy, Siemens, ABB, CG Power, GE Vernova T&D)." },
          { n: "Industrial machinery", d: "Engines, compressors, pumps, boilers (Cummins, Thermax, Kirloskar, Elgi, KSB)." },
          { n: "Automation & electronics", d: "Factory automation, drives, sensors (ABB, Siemens, Honeywell Automation)." },
          { n: "Forgings & castings", d: "Bharat Forge, AIA Engineering — sell globally too." },
          { n: "Cables & wires", d: "Polycab, KEI (see Wires chain)." }
        ] },
        { g: "Project companies (EPC)", items: [
          { n: "Diversified EPC", d: "L&T — infrastructure, energy, defence, buildings, also IT and finance." },
          { n: "Power transmission EPC", d: "KEC International, Kalpataru Projects — towers and substations at home and abroad." },
          { n: "Railways & metro", d: "RVNL, IRCON, Titagarh (wagons/coaches), BEML (metro cars)." },
          { n: "Heavy engineering PSU", d: "BHEL — power plant equipment." }
        ] }
      ] }
    ] },
    { id: "players", title: "Who is involved", blocks: [
      { t: "players", groups: [
        { g: "Customers", items: [
          { n: "Government & PSUs", d: "Railways, highways, power grid, defence, water — budget-driven {capex}." },
          { n: "Private industry", d: "Cement, steel, autos, data centres, electronics — invest when demand is strong." },
          { n: "Export customers", d: "Middle East and Africa projects, global OEMs." }
        ] },
        { g: "Suppliers & partners", items: [
          { n: "Steel, copper, aluminium", d: "Main raw materials; contracts may or may not pass on price changes." },
          { n: "Parent companies (MNCs)", d: "Siemens, ABB, Hitachi Energy share technology; Indian arms also export." }
        ] }
      ] }
    ] },
    { id: "money", title: "How the money flows", blocks: [
      { t: "flow", steps: [
        { h: "Bid for order", d: "Tender or negotiated; price set upfront." },
        { h: "Win & add to order book", d: "Order book = future revenue." },
        { h: "Execute over 1–4 years", d: "Revenue recognised as work progresses." },
        { h: "Raw material & labour", d: "Fixed-price contracts carry cost risk." },
        { h: "Collect payments", d: "Milestones; retention money held back until completion." },
        { h: "Margin & cash", d: "Profit depends on bidding discipline and execution." }
      ] },
      { t: "p", x: "**Book-to-bill:** order book ÷ yearly revenue shows how many years of work are already secured. Rising order inflows lead revenue by a year or two." },
      { t: "p", x: "**Working capital:** EPC firms often wait to be paid (especially by governments), so cash flow can lag profits. Product companies usually have healthier cash conversion." }
    ] },
    { id: "numbers", title: "Numbers that matter", blocks: [
      { t: "metrics", items: [
        { n: "Order inflow growth", f: "New orders won vs last year", g: "Rising", w: "Leading indicator of revenue." },
        { n: "Order book & book-to-bill", f: "Unexecuted orders ÷ yearly revenue", g: "Healthy (years of visibility)", w: "Revenue visibility." },
        { n: "Execution / revenue growth", f: "Revenue growth", g: "Matching order book", w: "Ability to deliver." },
        { n: "EBITDA margin", f: "EBITDA ÷ revenue", g: "Stable / rising", w: "Pricing and cost control." },
        { n: "Working capital days", f: "Receivables + inventory − payables", g: "Low", w: "Cash quality." },
        { n: "Operating cash flow ÷ EBITDA", f: "Cash conversion", g: "High", w: "Are profits turning into cash?" },
        { n: "Order mix", f: "Government vs private; domestic vs export; fixed vs variable price", g: "Diversified", w: "Risk profile." },
        { n: "ROCE", f: "EBIT ÷ capital employed", g: "High", w: "Quality of the business." }
      ] }
    ] },
    { id: "value", title: "How to value capital goods companies", blocks: [
      { t: "checklist", items: [
        "**P/E on forward earnings** supported by order book visibility.",
        "**Compare P/E with earnings growth** — the sector traded at high multiples during the capex boom; growth must keep up.",
        "**Sum-of-the-parts** for conglomerates like L&T (EPC, IT services, financial services).",
        "**Cash-adjusted valuation** for cash-rich MNC subsidiaries.",
        "**Discount for weak cash conversion** in EPC companies."
      ] }
    ] },
    { id: "moves", title: "What moves the stocks", blocks: [
      { t: "list", items: [
        "**Government budget capex** — raised to about ₹12.2 lakh crore for FY27 {capex}; growth vs previous year matters {capexbs}.",
        "**Power demand & grid investment** — record peaks drive transmission and transformer orders {peak}.",
        "**Private capex cycle** — corporate investment announcements, capacity utilisation in industry.",
        "**Large order wins** announced to exchanges.",
        "**Commodity prices** — steel/copper affect fixed-price contracts.",
        "**Export demand** — Middle East projects, global energy transition."
      ] }
    ] },
    { id: "rules", title: "Rules & regulators", blocks: [
      { t: "list", items: [
        "**Public procurement rules** and 'Make in India' preferences for local manufacturing.",
        "**PLI schemes** for some equipment and electronics.",
        "**Contract terms** — price variation clauses, penalties for delays.",
        "**Quality standards** (BIS) and import restrictions on certain equipment."
      ] }
    ] },
    { id: "cases", title: "Real case studies", blocks: [
      { t: "cases", items: [
        { y: "FY27 Budget", h: "Government keeps the capex engine running", d: "The government raised its capital expenditure budget to about ₹12.2 lakh crore for FY27 {capex}, though growth slowed versus earlier years {capexbs}.", l: "When government capex growth slows, companies need private and export orders to keep growing — check the order mix." },
        { y: "2026", h: "Power grid boom", d: "Record peak power demand of 270.8 GW in May 2026 {peak} pushed utilities to invest in transmission and transformers.", l: "Follow the end-demand (electricity) to find which equipment makers will get orders." }
      ] }
    ] },
    { id: "risks", title: "Risks & red flags", blocks: [
      { t: "flags", red: [
        "Order inflow slowing for several quarters.",
        "Receivables rising faster than revenue; cash flow negative.",
        "Fixed-price orders hit by commodity spikes.",
        "Aggressive bidding to win orders (low margins).",
        "Delays and cost overruns; penalties.",
        "Very high valuation assuming the capex boom never ends."
      ], green: [
        "Growing, diversified order book.",
        "Strong cash conversion.",
        "Technology leadership (transformers, HVDC, automation).",
        "Export orders adding growth.",
        "Disciplined bidding and stable margins."
      ] }
    ] },
    { id: "check", title: "Checklist: how a pro analyses a capital goods company", blocks: [
      { t: "checklist", items: [
        "**Order inflow & book:** growth, size, book-to-bill, mix.",
        "**Execution:** revenue growth vs order book; delays.",
        "**Margins:** trend; fixed vs variable price contracts.",
        "**Cash:** working capital, receivables, cash conversion.",
        "**End markets:** government, private, export; which cycles?",
        "**Technology & parent support** (for MNC arms).",
        "**Valuation:** P/E vs growth, SOTP, cash."
      ] }
    ] },
    { id: "companies", title: "Real Indian examples", blocks: [
      { t: "p", x: "Listed capital goods and engineering companies from the Nifty 500. Numbers from your Screener.in export." },
      { t: "companies", tickers: ["LT", "SIEMENS", "ABB", "POWERINDIA", "CGPOWER", "BHEL", "CUMMINSIND", "THERMAX", "BHARATFORG", "AIAENG", "KEC", "KPIL", "RVNL", "IRCON", "TITAGARH", "ELGIEQUIP", "KIRLOSENG", "TIMKEN", "SCHAEFFLER", "HONAUT", "KSB", "TRITURBINE", "GVT&D", "ENRIN"], cols: ["mcap", "pe", "sg", "pg", "roce", "price6m"] }
    ] },
    { id: "track", title: "Where to track the sector", blocks: [
      { t: "track", items: [
        { w: "Government capex", f: "Union Budget; CGA monthly spending data", o: "Monthly / yearly", why: "Main order driver." },
        { w: "Order wins", f: "Company exchange filings", o: "Any time", why: "Future revenue." },
        { w: "Industrial production & capacity use", f: "IIP (MoSPI), RBI OBICUS survey", o: "Monthly / quarterly", why: "Private capex appetite." },
        { w: "Power & grid tenders", f: "Power Grid, CEA, state tenders", o: "Monthly", why: "Electrical equipment demand." },
        { w: "Company results", f: "Quarterly results", o: "Quarterly", why: "Inflows, book, margins, cash." }
      ] }
    ] },
    { id: "words", title: "Words to know", blocks: [
      { t: "terms", items: [
        ["Capital goods", "Machines and equipment used to make other goods."],
        ["EPC", "Engineering, Procurement and Construction — building projects end-to-end."],
        ["Order book", "Value of orders won but not yet executed."],
        ["Order inflow", "New orders won in a period."],
        ["Book-to-bill", "Order book ÷ annual revenue."],
        ["Retention money", "Part of payment held until project completion."],
        ["Price variation clause", "Contract term passing commodity cost changes to the client."],
        ["HVDC", "High-voltage direct current — long-distance power transmission."],
        ["Capex cycle", "Periods of rising and falling investment spending."]
      ] }
    ] },
    { id: "quiz", title: "Quiz", blocks: [
      { t: "quiz", items: [
        { q: "What is the best leading indicator for a capital goods company?", a: ["Dividend", "Order inflow", "Share price", "Employee count"], c: 1, w: "Orders today become revenue tomorrow." },
        { q: "What does book-to-bill show?", a: ["Tax paid", "How many years of work are already secured", "Debt level", "Share buybacks"], c: 1, w: "Order book ÷ yearly revenue." },
        { q: "Why can EPC companies show profit but little cash?", a: ["Fraud", "Customers (often government) pay late; retention money held back", "No orders", "Low tax"], c: 1, w: "Check cash conversion." },
        { q: "What raises risk in a fixed-price contract?", a: ["Commodity price spikes", "Lower steel prices", "Faster execution", "More orders"], c: 0, w: "Costs rise but price is fixed." },
        { q: "How to value L&T best?", a: ["Only P/B", "Sum-of-the-parts (EPC + IT + finance subsidiaries)", "Dividend only", "Price to sales"], c: 1, w: "Different businesses, different multiples." },
        { q: "What was the government's FY27 capex budget?", a: ["About ₹1.2 lakh crore", "About ₹12.2 lakh crore", "About ₹120 lakh crore", "Zero"], c: 1, w: "A main driver of orders." }
      ] }
    ] }
  ]
};
