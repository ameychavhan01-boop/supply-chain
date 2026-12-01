/* Learn > Sectors > Real estate. {key} = source chip. */
module.exports = {
  id: "realty", name: "Real estate", icon: "cube", chain: "construction",
  tagline: "Developers buy land, get approvals, build homes, offices and malls, and sell or lease them. Housing is a cyclical, cash-hungry business driven by interest rates, incomes and trust; office and mall landlords earn steady rent.",
  sources: {
    q3: { n: "Business Today — housing sales in top 7 cities +3% in Q3 2026 (ANAROCK)", u: "https://www.businesstoday.in/real-estate/story/housing-sales-in-top-seven-cities-rise-3-percent-on-year-in-q3-mumbai-records-highest-sales-558274-2026-09-29", d: "29 Sep 2026" },
    q3b: { n: "The Realty Today — Q3 2026: launches up 18%, prices, inventory", u: "https://therealtytoday.com/news/news/q3-2026-housing-sales-rise-3-y-o-y-in-top-7-cities-new-launches-up-18/", d: "Sep 2026", ap: true },
    q2: { n: "The Realty Today — Q2 2026 sales drop 6% amid West Asia conflict (ANAROCK)", u: "https://therealtytoday.com/news/market-insights/housing-sales-drop-6-in-q2-2026-amid-west-asia-conflict-new-launches-rise-7-says-anarock", d: "Jul 2026" },
    unsold25: { n: "Tribune — unsold homes up 4% in 2025 (ANAROCK)", u: "https://www.tribuneindia.com/news/business/unsold-homes-up-4-pc-in-2025-across-top-7-cities-as-new-supply-outstrips-demand-anarock/", d: "Dec 2025" }
  },
  sections: [
    { id: "big", title: "The big picture", blocks: [
      { t: "p", x: "Real estate is one of India's largest employers and a huge part of household wealth. Listed real estate companies are mainly **residential developers** (sell homes), **commercial landlords** (lease offices and malls) and **REITs** (trusts that own rented buildings and pay out most of the rent)." },
      { t: "kpis", items: [
        { v: "~1,00,220", l: "Homes sold in top 7 cities, Jul–Sep 2026 (+3%)", s: "q3" },
        { v: "+7%", l: "Average home price rise, top cities, Q3 2026", s: "q3b" },
        { v: "6.3 lakh+", l: "Unsold homes in top 7 cities, end-Q3 2026", s: "q3b" }
      ] },
      { t: "note", x: "One-line summary: **real estate is about land bought cheaply, projects launched and sold fast, and cash collected on time.** For landlords, it's about occupancy and rent growth." }
    ] },
    { id: "types", title: "Types of real estate businesses", blocks: [
      { t: "players", groups: [
        { g: "Developers", items: [
          { n: "Residential", d: "DLF, Godrej Properties, Lodha (Macrotech), Prestige, Oberoi, Sobha, Brigade — sell apartments, often under construction (pre-sales)." },
          { n: "Luxury vs affordable", d: "Luxury has high margins and rich buyers; affordable depends on loans and government support." },
          { n: "Joint development (JDA)", d: "Developer builds on landowner's land and shares revenue — less capital needed." }
        ] },
        { g: "Rent earners", items: [
          { n: "Office landlords", d: "DLF (rental arm), Phoenix (malls), and REITs — tenants are global companies and GCCs." },
          { n: "Malls & retail", d: "Phoenix Mills — rent linked to retailer sales." },
          { n: "REITs & InvITs", d: "Embassy, Mindspace, Brookfield, Nexus (malls) — must distribute most cash; bond-like." },
          { n: "Data centres & warehouses", d: "New, fast-growing rental assets." }
        ] }
      ] }
    ] },
    { id: "players", title: "Who is involved", blocks: [
      { t: "players", groups: [
        { g: "Around a project", items: [
          { n: "Landowners", d: "Sell land or partner via JDA." },
          { n: "Government authorities", d: "Approvals, land use change, building permissions — delays are common." },
          { n: "Contractors & materials", d: "Cement, steel, labour (see Construction chain)." },
          { n: "Home buyers & tenants", d: "Pay in instalments; tenants sign leases." },
          { n: "Lenders", d: "Banks/NBFCs for construction finance; home-loan lenders for buyers." }
        ] },
        { g: "Rules & trackers", items: [
          { n: "RERA", d: "Real estate regulator in each state: project registration, escrow of buyer money, delivery timelines." },
          { n: "Research firms", d: "ANAROCK, JLL, PropEquity, Knight Frank publish sales, launches and prices {q3}." }
        ] }
      ] }
    ] },
    { id: "money", title: "How the money flows", blocks: [
      { t: "flow", steps: [
        { h: "Buy land / sign JDA", d: "Biggest upfront risk." },
        { h: "Get approvals & launch", d: "Register with RERA; start selling." },
        { h: "Pre-sales (bookings)", d: "Buyers pay in stages; money goes into project escrow." },
        { h: "Build", d: "Construction costs paid from collections + debt." },
        { h: "Hand over", d: "Accounting revenue is recognised mostly at completion." },
        { h: "Free cash", d: "Collections − construction − land − interest." }
      ] },
      { t: "rules", items: [
        { n: "Accounting profit lags reality", w: "Revenue in the P&L shows business activity.", b: "Developers recognise revenue only when projects are completed. **Pre-sales (bookings)** and **collections** show today's business; reported profit shows sales from years ago." },
        { n: "Debt is the danger", w: "Borrowing helps growth.", b: "Developers that buy land with debt in a boom can collapse in a slowdown (many did in 2012–2019). Net debt and cash flow matter most." }
      ] }
    ] },
    { id: "numbers", title: "Numbers that matter", blocks: [
      { t: "metrics", items: [
        { n: "Pre-sales / bookings", f: "Value of homes sold in the period", g: "Growing", w: "True demand for the company." },
        { n: "Collections", f: "Cash received from buyers", g: "Close to pre-sales over time", w: "Cash reality." },
        { n: "Launches & pipeline", f: "New projects; land bank", g: "Visible pipeline", w: "Future sales." },
        { n: "Realisation per sq ft", f: "Price achieved", g: "Rising", w: "Pricing power." },
        { n: "Net debt / equity", f: "Debt − cash ÷ equity", g: "Low", w: "Survival in downturns." },
        { n: "Operating cash flow", f: "Collections − costs", g: "Positive", w: "Self-funding growth." },
        { n: "Unsold inventory (months)", f: "Unsold stock ÷ monthly sales", g: "Low", w: "Market balance; inventory rose in 2025–26 {unsold25}." },
        { n: "Occupancy & rent (landlords)", f: "% leased; rent per sq ft", g: "High, rising", w: "Rental income health." }
      ] }
    ] },
    { id: "value", title: "How to value real estate companies", blocks: [
      { t: "checklist", items: [
        "**NAV (net asset value):** value of land bank + ongoing projects + rental assets − debt. Developers trade at a premium or discount to NAV.",
        "**Pre-sales multiple:** market cap vs yearly bookings.",
        "**Rental assets:** cap-rate valuation (rent ÷ yield) or EV/EBITDA.",
        "**REITs:** distribution yield vs government bond yield.",
        "**Avoid P/E for developers** — accounting profits are lumpy and delayed."
      ] }
    ] },
    { id: "moves", title: "What moves real estate stocks", blocks: [
      { t: "list", items: [
        "**Interest rates:** home-loan EMIs and developer funding costs.",
        "**Quarterly sales data:** ANAROCK showed sales −6% in Q2 2026 {q2} and +3% in Q3 2026 {q3}.",
        "**Launches vs sales:** launches rising faster than sales lift unsold inventory {q3b}.",
        "**Prices:** prices rose about 7% year on year in Q3 2026 {q3b}.",
        "**Office demand:** GCCs and IT hiring drive office leasing.",
        "**Policy:** stamp duty, home-loan tax benefits, RERA rules."
      ] }
    ] },
    { id: "rules", title: "Rules & regulators", blocks: [
      { t: "list", items: [
        "**RERA (2016 Act):** project registration, escrow of buyer money, penalties for delays.",
        "**State approvals:** land use, building permissions, environment.",
        "**Stamp duty & registration** charges (state-level).",
        "**GST** on under-construction homes.",
        "**SEBI REIT regulations:** distribution and leverage rules."
      ] }
    ] },
    { id: "cases", title: "Real case studies", blocks: [
      { t: "cases", items: [
        { y: "2025–2026", h: "Supply runs ahead of demand", d: "Unsold homes rose in 2025 as launches outpaced sales {unsold25}; in Q3 2026 launches rose 18% while sales grew only 3% {q3b}.", l: "When launches outrun sales for long, price growth slows and weaker developers struggle." },
        { y: "Q2 2026", h: "Shock from global events", d: "Housing sales fell 6% in Apr–Jun 2026 amid the West Asia conflict {q2}.", l: "Housing demand is sensitive to confidence — global shocks can pause buying." }
      ] }
    ] },
    { id: "risks", title: "Risks & red flags", blocks: [
      { t: "flags", red: [
        "Pre-sales falling while launches keep rising.",
        "Collections much lower than bookings.",
        "Rising net debt to buy land at high prices.",
        "Project delays, RERA complaints.",
        "High unsold inventory in its key cities.",
        "Promoter pledges or related-party land deals."
      ], green: [
        "Strong brand and on-time delivery record.",
        "Low net debt, positive operating cash flow.",
        "Asset-light growth via JDAs.",
        "Rising realisations and steady pre-sales.",
        "Growing rental portfolio for stability."
      ] }
    ] },
    { id: "check", title: "Checklist: how a pro analyses a developer", blocks: [
      { t: "checklist", items: [
        "**Bookings & collections** trend; city mix.",
        "**Pipeline:** launches planned, land bank, JDAs.",
        "**Pricing:** realisation per sq ft vs market.",
        "**Balance sheet:** net debt, cash flow.",
        "**Execution:** delivery record, RERA history.",
        "**Rental assets:** occupancy, rent growth.",
        "**Valuation:** NAV, pre-sales multiple, rental yield."
      ] }
    ] },
    { id: "companies", title: "Real Indian examples", blocks: [
      { t: "p", x: "Listed developers and landlords from the Nifty 500. Numbers from your Screener.in export (remember P/E is unreliable for developers)." },
      { t: "companies", tickers: ["DLF", "LODHA", "GODREJPROP", "PRESTIGE", "OBEROIRLTY", "PHOENIXLTD", "BRIGADE", "SOBHA", "ANANTRAJ", "SIGNATURE", "NBCC", "ABREL"], cols: ["mcap", "pe", "sg", "pg", "price6m"] }
    ] },
    { id: "track", title: "Where to track the sector", blocks: [
      { t: "track", items: [
        { w: "Housing sales, launches, prices", f: "ANAROCK, PropEquity, JLL, Knight Frank reports", o: "Quarterly", why: "Market cycle." },
        { w: "Company pre-sales", f: "Quarterly business updates", o: "Quarterly", why: "Company demand." },
        { w: "Home-loan rates", f: "Bank rates; RBI repo", o: "Every two months", why: "Affordability." },
        { w: "Office leasing", f: "JLL / CBRE office reports", o: "Quarterly", why: "Rental demand." },
        { w: "Registrations", f: "State registration data (e.g., Mumbai)", o: "Monthly", why: "Real transactions." }
      ] }
    ] },
    { id: "words", title: "Words to know", blocks: [
      { t: "terms", items: [
        ["Pre-sales / bookings", "Value of homes sold (contracted) in a period."],
        ["Collections", "Cash received from buyers."],
        ["Land bank", "Land owned or controlled for future projects."],
        ["JDA", "Joint Development Agreement with a landowner."],
        ["RERA", "Real Estate Regulatory Authority."],
        ["NAV", "Net Asset Value — value of assets minus debt."],
        ["REIT", "Real Estate Investment Trust — owns rented buildings, pays out income."],
        ["Cap rate", "Rental yield used to value income property."],
        ["Unsold inventory", "Homes launched but not yet sold."]
      ] }
    ] },
    { id: "quiz", title: "Quiz", blocks: [
      { t: "quiz", items: [
        { q: "Which number best shows a developer's current demand?", a: ["Reported net profit", "Pre-sales (bookings) and collections", "Dividend", "Employee count"], c: 1, w: "Accounting revenue lags by years." },
        { q: "What is the biggest danger for a developer?", a: ["Too many buyers", "Debt-funded land buying before a slowdown", "Low cement prices", "RERA registration"], c: 1, w: "Many developers failed this way." },
        { q: "How are developers usually valued?", a: ["P/E only", "NAV of land, projects and rental assets", "Dividend yield only", "Price to deposits"], c: 1, w: "P/E is unreliable for developers." },
        { q: "What does RERA protect?", a: ["Developers' profits", "Buyers' money (escrow) and delivery timelines", "Cement prices", "Bank NPAs"], c: 1, w: "Since the 2016 Act." },
        { q: "Launches up 18% but sales up 3% means…", a: ["Shortage", "Unsold inventory rising — price growth may slow", "Prices must double", "Nothing"], c: 1, w: "Supply outrunning demand." },
        { q: "A REIT is most like…", a: ["A bank", "A bond-like rent-paying investment", "A startup", "A gold ETF"], c: 1, w: "It must distribute most of its cash." }
      ] }
    ] }
  ]
};
