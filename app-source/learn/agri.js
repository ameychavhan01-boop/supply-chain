/* Learn > Sectors > Fertilisers & Agri. {key} = source chip. */
module.exports = {
  id: "agri", name: "Fertilisers & Agri", icon: "leaf", chain: "fert",
  tagline: "Indian farming feeds the whole country and depends on the monsoon, fertilisers, seeds, crop protection and tractors. Fertiliser prices to farmers are controlled and subsidised by the government, so company profits depend more on policy and efficiency than on demand.",
  sources: {
    sub27: { n: "The Star (Reuters) — India to spend less on fertiliser subsidy next year", u: "https://www.thestar.com.my/business/business-news/2026/02/03/india-to-spend-less-on-fertiliser-subsidy-next-year", d: "3 Feb 2026" },
    urea: { n: "Kotak Neo — fertiliser subsidy may cross ₹3 lakh crore in FY27; urea prices surge", u: "https://www.kotakneo.com/news/sectors/india-fertiliser-subsidy-fy27-west-asia-crisis-urea-prices-surge/", d: "2026", ap: true },
    rabi: { n: "Deccan Herald — Cabinet approves ₹62,370 crore fertiliser subsidy for rabi", u: "https://www.deccanherald.com/india/cabinet-approves-rs-62-370-cr-fertiliser-subsidy-for-rabi-season-2-4215161", d: "2026" },
    shock: { n: "Business Today — supply shock at sea, subsidy strain at home", u: "https://www.businesstoday.in/latest/economy/story/supply-shock-at-sea-subsidy-strain-at-home-fertiliser-imports-threaten-indias-fiscal-math-527673-2026-04-27", d: "27 Apr 2026" },
    agro: { n: "ICRA — agrochemicals outlook", u: "https://www.icra.in/Research/ViewResearchReport/6783", d: "Feb 2026", ap: true },
    niq: { n: "Outlook Business — NIQ: rural consumption grows double urban (Sep 2025 qtr)", u: "https://www.outlookbusiness.com/news/rural-consumption-grows-double-than-urban-market-in-sep-quarter-nielseniq", d: "2025" }
  },
  sections: [
    { id: "big", title: "The big picture", blocks: [
      { t: "p", x: "Agriculture inputs — **fertilisers (urea, DAP, potash, NPK), crop protection (pesticides), seeds, tractors and irrigation** — are bought by millions of farming households. Demand depends on the **monsoon, crop prices and government support**." },
      { t: "p", x: "Fertilisers are special: the government fixes the price farmers pay for urea and subsidises other fertilisers, then pays companies the difference. So company profits depend on **subsidy policy, gas and raw material prices, plant efficiency and how fast the government pays**." },
      { t: "kpis", items: [
        { v: "₹1.71 lakh cr", l: "Fertiliser subsidy budget, FY27", s: "sub27" },
        { v: "₹62,370 cr", l: "Subsidy approved for a rabi season (P&K fertilisers)", s: "rabi" },
        { v: "$935–959/t", l: "Urea import prices in a 2026 tender (West Asia crisis)", s: "urea" }
      ] },
      { t: "note", x: "One-line summary: **in fertilisers, the government is both the price-setter and the paymaster.** Track subsidy policy and input costs; in crop protection and seeds, track monsoon and channel inventory." }
    ] },
    { id: "types", title: "Types of agri businesses", blocks: [
      { t: "players", groups: [
        { g: "Fertilisers", items: [
          { n: "Urea makers", d: "Chambal, NFL, RCF and others — gas-based; fixed price to farmers, cost-plus subsidy with efficiency norms." },
          { n: "Phosphatic & complex (DAP, NPK)", d: "Coromandel, Paradeep, Deepak Fertilisers, FACT — Nutrient-Based Subsidy (NBS); import raw materials (rock phosphate, phosphoric acid, ammonia)." },
          { n: "Specialty nutrients", d: "Water-soluble and micronutrients — not subsidised, higher margins." }
        ] },
        { g: "Crop protection & seeds", items: [
          { n: "Agrochemicals", d: "PI Industries, UPL, Dhanuka, Sumitomo Chemical India, Bayer — branded generics; seasonal; exports too." },
          { n: "Seeds", d: "Hybrid and GM cotton seeds; R&D-led." }
        ] },
        { g: "Equipment & others", items: [
          { n: "Tractors & farm machinery", d: "Mahindra, Escorts Kubota (see Auto)." },
          { n: "Irrigation", d: "Drip and sprinkler systems; pumps." },
          { n: "Agri commodities & food processing", d: "Sugar, rice, edible oil companies (Balrampur Chini, LT Foods, AWL)." }
        ] }
      ] }
    ] },
    { id: "players", title: "Who is involved", blocks: [
      { t: "players", groups: [
        { g: "Government", items: [
          { n: "Department of Fertilizers", d: "Sets subsidy rates (NBS) every season and urea policy; pays subsidy." },
          { n: "Ministry of Agriculture", d: "MSP for crops, farm schemes, crop insurance." },
          { n: "IMD", d: "Monsoon forecasts — the single biggest swing factor." }
        ] },
        { g: "Inputs from abroad", items: [
          { n: "Gas / LNG", d: "Main input for urea; imported LNG prices matter." },
          { n: "Rock phosphate, phosphoric acid, ammonia, potash", d: "Imported from Morocco, Middle East, Russia, Canada; disruptions raise costs {shock}." }
        ] },
        { g: "Farmers & channel", items: [
          { n: "Farmers", d: "Buy through cooperatives and dealers; income from crop prices and MSP." },
          { n: "Dealers & retailers", d: "Hold inventory; credit-heavy for agrochemicals." }
        ] }
      ] }
    ] },
    { id: "money", title: "How the money flows", blocks: [
      { t: "flow", steps: [
        { h: "Buy gas / raw materials", d: "Often imported; prices swing." },
        { h: "Produce fertiliser", d: "Efficiency vs government norms decides profit." },
        { h: "Sell to farmer at fixed/MRP price", d: "Urea price fixed; others under NBS." },
        { h: "Claim subsidy", d: "Government pays the gap between cost and farmer price." },
        { h: "Wait for payment", d: "Delays raise working capital and borrowing." },
        { h: "Profit", d: "Efficiency savings + volume + non-subsidised products." }
      ] },
      { t: "p", x: "**Subsidy dependence:** a big part of fertiliser companies' revenue comes from the government. When the subsidy budget falls short, payments get delayed — companies borrow more and interest costs rise." },
      { t: "p", x: "**Agrochemicals are different:** branded products, seasonal demand, dealers hold stock and pay later; the global inventory cycle hit the industry in 2023–25, and ICRA expected stable profitability in FY2027 {agro}." }
    ] },
    { id: "numbers", title: "Numbers that matter", blocks: [
      { t: "metrics", items: [
        { n: "Volumes (tonnes sold)", f: "Sales by product", g: "Growing with good monsoon", w: "Demand." },
        { n: "Subsidy receivables", f: "Amount due from government", g: "Low", w: "Cash and interest burden." },
        { n: "EBITDA per tonne", f: "EBITDA ÷ tonnes", g: "Stable", w: "Efficiency and pricing." },
        { n: "Raw material cost", f: "Gas, ammonia, phosphoric acid prices", g: "Stable", w: "NBS rates may lag cost changes." },
        { n: "Energy efficiency (urea)", f: "Gcal per tonne vs norm", g: "Better than norm", w: "Extra profit for efficient plants." },
        { n: "Non-subsidised share", f: "% revenue from specialty/crop protection", g: "Rising", w: "Higher, freer margins." },
        { n: "Channel inventory (agrochem)", f: "Stock with dealers", g: "Normal", w: "Destocking risk." }
      ] }
    ] },
    { id: "value", title: "How to value agri companies", blocks: [
      { t: "checklist", items: [
        "**Fertilisers:** P/E and EV/EBITDA on normal years; discount for subsidy dependence; dividends.",
        "**Agrochemicals & seeds:** P/E on normalised earnings; premium for R&D and exports.",
        "**Working-capital adjusted:** subsidy delays lower true value.",
        "**Sum-of-the-parts** for companies with chemicals or other businesses (e.g., Deepak Fertilisers, Chambal)."
      ] }
    ] },
    { id: "moves", title: "What moves agri stocks", blocks: [
      { t: "list", items: [
        "**Monsoon:** rainfall and reservoir levels — rural income and input demand.",
        "**Subsidy announcements:** NBS rates each season {rabi}; budget allocation {sub27}.",
        "**Global prices & supply shocks:** West Asia crisis raised urea import prices {urea} and strained the subsidy bill {shock}.",
        "**Crop prices & MSP.**",
        "**Rural consumption trends** — rural grew about double urban in Jul–Sep 2025 {niq}.",
        "**Agrochemical global cycle** — destocking or restocking."
      ] }
    ] },
    { id: "rules", title: "Rules & regulators", blocks: [
      { t: "list", items: [
        "**Urea:** price fixed by government; New Urea Policy energy norms and investment policy.",
        "**NBS:** per-nutrient subsidy rates set each season for P&K fertilisers {rabi}.",
        "**Fertiliser Control Order:** quality and movement rules.",
        "**Insecticides Act:** registration of crop-protection products.",
        "**GM crop rules** for seeds."
      ] }
    ] },
    { id: "cases", title: "Real case studies", blocks: [
      { t: "cases", items: [
        { y: "2026", h: "West Asia shock hits fertilisers", d: "Disruptions raised urea import prices to around $935–959 per tonne {urea} and put pressure on the subsidy bill {shock}, even as the FY27 budget set the subsidy at ₹1.71 lakh crore {sub27}.", l: "When budgets are set before a shock, subsidy delays follow — watch receivables." },
        { y: "2023–2025", h: "Agrochemical destocking", d: "Global distributors cut inventory, hurting volumes and prices for agrochemical makers; ICRA later expected stable profitability in FY2027 {agro}.", l: "Inventory cycles can hide true demand for a year or two." }
      ] }
    ] },
    { id: "risks", title: "Risks & red flags", blocks: [
      { t: "flags", red: [
        "Rising subsidy receivables and debt.",
        "Raw material costs rising faster than NBS rates.",
        "Weak or delayed monsoon.",
        "Heavy channel inventory in agrochemicals.",
        "Dependence on one imported input source.",
        "Policy changes reducing subsidy support."
      ], green: [
        "Energy-efficient urea plants.",
        "Backward integration into phosphoric acid / ammonia.",
        "Growing specialty nutrients and crop protection share.",
        "Strong brands and distribution in rural India.",
        "Healthy balance sheet despite subsidy delays."
      ] }
    ] },
    { id: "check", title: "Checklist: how a pro analyses an agri company", blocks: [
      { t: "checklist", items: [
        "**Product mix:** urea, DAP/NPK, specialty, crop protection, seeds.",
        "**Subsidy exposure** and receivables.",
        "**Raw material sourcing** and integration.",
        "**Efficiency** vs norms; EBITDA per tonne.",
        "**Monsoon & crop outlook.**",
        "**Channel inventory & credit** (agrochem).",
        "**Valuation:** normalised P/E, EV/EBITDA, SOTP."
      ] }
    ] },
    { id: "companies", title: "Real Indian examples", blocks: [
      { t: "p", x: "Listed fertiliser, crop-protection and agri companies from the Nifty 500. Numbers from your Screener.in export." },
      { t: "companies", tickers: ["COROMANDEL", "CHAMBLFERT", "PARADEEP", "FACT", "DEEPAKFERT", "PIIND", "UPL", "SUMICHEM", "BALRAMCHIN", "EIDPARRY", "LTFOODS", "AVANTIFEED", "ESCORTS"], cols: ["mcap", "pe", "sg", "pg", "roce", "price6m"] }
    ] },
    { id: "track", title: "Where to track the sector", blocks: [
      { t: "track", items: [
        { w: "Monsoon & reservoirs", f: "IMD forecasts; CWC reservoir levels", o: "Weekly in season", why: "Farm demand." },
        { w: "Fertiliser sales", f: "Department of Fertilizers monthly data", o: "Monthly", why: "Volumes." },
        { w: "Subsidy rates & budget", f: "Cabinet decisions; Union Budget", o: "Each season / yearly", why: "Profitability and payments." },
        { w: "Global fertiliser prices", f: "Urea, DAP, ammonia price reports", o: "Weekly", why: "Costs and subsidy needs." },
        { w: "Crop prices & MSP", f: "Agriculture ministry announcements", o: "Seasonal", why: "Farm income." }
      ] }
    ] },
    { id: "words", title: "Words to know", blocks: [
      { t: "terms", items: [
        ["Urea", "Most-used nitrogen fertiliser; price fixed by government."],
        ["DAP", "Di-ammonium phosphate — main phosphatic fertiliser."],
        ["NPK", "Complex fertiliser with nitrogen, phosphorus, potassium."],
        ["NBS", "Nutrient-Based Subsidy for P&K fertilisers."],
        ["MSP", "Minimum Support Price for crops."],
        ["Kharif / Rabi", "Monsoon-season crops / winter crops."],
        ["Crop protection", "Pesticides, herbicides, fungicides."],
        ["Destocking", "Dealers reducing inventory."],
        ["Gcal/tonne", "Energy used per tonne of urea — efficiency measure."]
      ] }
    ] },
    { id: "quiz", title: "Quiz", blocks: [
      { t: "quiz", items: [
        { q: "Who sets the price farmers pay for urea?", a: ["Companies", "The government", "Farmers", "Global market only"], c: 1, w: "Companies receive subsidy for the difference." },
        { q: "Main risk from subsidy delays?", a: ["Higher prices", "Higher receivables, borrowing and interest costs", "More exports", "Nothing"], c: 1, w: "Cash gets stuck with the government." },
        { q: "What is the biggest natural swing factor for agri demand?", a: ["Stock market", "Monsoon", "US rates", "IPL"], c: 1, w: "Rain drives farm income and input use." },
        { q: "Which fertiliser makers can earn extra profit?", a: ["Inefficient plants", "Plants more energy-efficient than government norms", "Importers only", "None"], c: 1, w: "Efficiency gains are kept." },
        { q: "What raised urea import prices in 2026?", a: ["Too much rain", "West Asia crisis disrupting supply", "Lower demand", "GST cut"], c: 1, w: "Supply shocks raise costs and subsidy needs." },
        { q: "What does NBS stand for?", a: ["National Bank Scheme", "Nutrient-Based Subsidy", "New Business Sales", "Net Book Size"], c: 1, w: "Subsidy per nutrient for P&K fertilisers." }
      ] }
    ] }
  ]
};
