/* Learn > Sectors > Oil & Gas. {key} = source chip. */
module.exports = {
  id: "oilgas", name: "Oil & Gas", icon: "drop", chain: "oil",
  tagline: "India imports almost 9 of every 10 barrels of crude it uses. Upstream companies find and sell oil and gas, refiners turn crude into fuels, marketers sell petrol and diesel, and gas companies pipe gas to homes and factories. Each part wins or loses differently when oil prices move.",
  sources: {
    ey: { n: "EY Economy Watch — India's petroleum economy & import dependence", u: "https://www.ey.com/en_in/insights/tax/economy-watch/india-s-petroleum-economy-import-dependence-and-unanticipated-shocks", d: "Jun 2026", ap: true },
    knn: { n: "KNN India — crude import bill record $49.66 bn in Q1 FY27 (PPAC)", u: "https://knnindia.co.in/news/newsdetails/sectors/exportimports/indias-crude-oil-import-bill-surges-61-to-record-usd-4966-billion-in-q1-fy27", d: "2026" },
    prs: { n: "PRS — Demand for Grants 2026-27, Petroleum & Natural Gas", u: "https://prsindia.org/files/budget/budget_parliament/2026/DfG_Analysis_2026-27-PNG.pdf", d: "2026" },
    brent: { n: "The Nation — oil falls as Middle East exports recover", u: "https://www.nationthailand.com/news/40073582", d: "16 Nov 2026" },
    iea: { n: "5paisa — Brent below $92 as IEA sees Q4 surplus", u: "https://www.5paisa.com/blog/brent-crude-slips-below-92-iea-q4-oil-surplus-view", d: "17 Nov 2026" }
  },
  sections: [
    { id: "big", title: "The big picture", blocks: [
      { t: "p", x: "Oil and gas power India's vehicles, factories, fertiliser plants, cooking (LPG, piped gas) and plastics. India produces little crude of its own, so **the world oil price is one of the biggest forces on India's economy, inflation, rupee and stock market**." },
      { t: "kpis", items: [
        { v: "~89–90%", l: "Crude import dependence, FY26", s: "ey" },
        { v: "243 MMT", l: "Petroleum product consumption, FY26", s: "ey" },
        { v: "~258 MMTPA", l: "Refining capacity (2024-25)", s: "prs" },
        { v: "$49.7 bn", l: "Crude import bill, Apr–Jun 2026 (record)", s: "knn" }
      ] },
      { t: "note", x: "One-line summary: **in oil & gas, always ask 'who gains and who loses when crude moves?'** Producers gain from high prices; refiners and fuel marketers often gain from low prices; gas distributors gain from cheap gas." }
    ] },
    { id: "types", title: "Types of oil & gas businesses", blocks: [
      { t: "players", groups: [
        { g: "The value chain", items: [
          { n: "Upstream (exploration & production)", d: "Find and pump crude and gas — ONGC, Oil India, Vedanta (Cairn). Earn more when oil prices are high." },
          { n: "Midstream (transport & storage)", d: "Pipelines, LNG terminals, storage — GAIL, Petronet LNG, GSPL. Earn fees on volume; less price-sensitive." },
          { n: "Downstream — refining", d: "Turn crude into petrol, diesel, jet fuel (Reliance, IOC, BPCL, HPCL, MRPL). Profit = refining margin (GRM)." },
          { n: "Downstream — marketing (OMCs)", d: "Sell fuel at pumps (IOC, BPCL, HPCL). Retail prices are 'free' on paper but often held steady by government influence." },
          { n: "City gas distribution (CGD)", d: "Piped gas to homes and CNG to vehicles — IGL, MGL, Gujarat Gas, Adani Total Gas. Monopoly-like areas." },
          { n: "Lubricants & petrochemicals", d: "Castrol, plastics (Reliance) — linked to crude prices and industrial demand." },
          { n: "Oilfield services", d: "Drilling, pipes, equipment (global SLB, Halliburton; Indian pipe makers like Welspun)." }
        ] }
      ] }
    ] },
    { id: "players", title: "Who is involved", blocks: [
      { t: "players", groups: [
        { g: "Companies", items: [
          { n: "Government-owned (PSUs)", d: "ONGC, Oil India, IOC, BPCL, HPCL, GAIL — government is the majority owner and can ask them to absorb price shocks." },
          { n: "Private", d: "Reliance (world-scale refinery and petrochemicals), Nayara (unlisted), CGD players." }
        ] },
        { g: "Outside India", items: [
          { n: "OPEC+", d: "Saudi Arabia, Russia and allies decide output — the main lever on world oil prices." },
          { n: "Suppliers", d: "Iraq, Saudi Arabia, Russia, UAE, US and others; routes through the Strait of Hormuz and Red Sea." }
        ] },
        { g: "Rule makers", items: [
          { n: "Ministry of Petroleum & PPAC", d: "Policy and data (PPAC publishes consumption, imports, prices)." },
          { n: "PNGRB", d: "Regulates pipelines and city gas networks." },
          { n: "Finance Ministry", d: "Excise duty on fuels — a big government revenue source; windfall taxes on producers in price spikes." }
        ] }
      ] }
    ] },
    { id: "money", title: "How the money flows", blocks: [
      { t: "flow", steps: [
        { h: "Crude price (Brent)", d: "Set by world supply/demand, OPEC+, wars, shipping routes." },
        { h: "Upstream sells crude", d: "ONGC earns more at high prices (minus government levies)." },
        { h: "Refiner buys crude", d: "Profit = product prices − crude cost = GRM." },
        { h: "OMC sells at pump", d: "Marketing margin = pump price − product cost − taxes." },
        { h: "Taxes to government", d: "Excise + state VAT are a big part of the pump price." },
        { h: "Gas side", d: "LNG imported → regasified → piped to plants, homes, CNG pumps." }
      ] },
      { t: "p", x: "**Why OMC profits swing:** if crude jumps but the government keeps pump prices unchanged, OMCs lose money on every litre. When crude falls and pump prices stay the same, they earn big margins. In November 2026, Brent fell to about $92 as Middle East exports recovered {brent} — good for OMC margins." }
    ] },
    { id: "numbers", title: "Numbers that matter", blocks: [
      { t: "metrics", items: [
        { n: "Brent crude price", f: "Benchmark crude price ($/barrel)", g: "Depends on which company", w: "The master variable for the whole sector." },
        { n: "Net realisation (upstream)", f: "Price received after levies and discounts", g: "Higher", w: "What ONGC actually earns per barrel." },
        { n: "Production volumes", f: "Crude & gas output", g: "Growing", w: "India's output has been flat-to-falling for years." },
        { n: "GRM (refiners)", f: "Value of products − crude cost, $/barrel", g: "Higher", w: "Refining profit; depends on diesel/petrol 'cracks'." },
        { n: "Marketing margin (OMCs)", f: "Rs/litre earned on petrol/diesel", g: "Positive", w: "Policy-driven; swings with crude." },
        { n: "LPG under-recovery", f: "Loss on subsidised cooking gas", g: "Low / compensated", w: "Can hurt OMC profits." },
        { n: "Gas volumes & spreads (CGD)", f: "Gas sold; price − gas cost", g: "Growing volumes, stable spread", w: "CGD profitability." },
        { n: "Inventory gains/losses", f: "Change in value of crude stock", g: "Watch, not a core earning", w: "Falling crude causes inventory losses for refiners." }
      ] }
    ] },
    { id: "value", title: "How to value oil & gas companies", blocks: [
      { t: "checklist", items: [
        "**Upstream:** EV/EBITDA and P/E at a 'normal' oil price; check reserve life and production trend.",
        "**Refiners & OMCs:** P/B and EV/EBITDA on mid-cycle GRMs and margins; government policy risk lowers multiples.",
        "**Gas utilities (CGD, pipelines):** P/E like utilities — stable volumes, regulated returns.",
        "**Reliance-type conglomerates:** sum-of-the-parts (refining, petrochemicals, retail, telecom).",
        "**Dividend yield** matters for PSU oil companies."
      ] }
    ] },
    { id: "moves", title: "What moves oil & gas stocks", blocks: [
      { t: "list", items: [
        "**Crude prices:** OPEC+ decisions, wars, shipping routes (Hormuz, Red Sea), and supply-demand outlook; the IEA turned to expecting a surplus in late 2026 {iea}.",
        "**Government pricing decisions:** pump prices, LPG subsidy, excise changes, windfall taxes.",
        "**Rupee:** a weaker rupee raises the cost of imported crude.",
        "**Gas prices:** domestic gas price formula and LNG prices drive CGD margins.",
        "**Refining cracks:** global diesel and petrol margins."
      ] }
    ] },
    { id: "rules", title: "Rules & regulators", blocks: [
      { t: "list", items: [
        "**Pricing:** petrol & diesel deregulated on paper; in practice, PSU OMCs often keep prices steady for long periods.",
        "**Taxes:** central excise + state VAT on fuels; windfall taxes on producers when prices spike.",
        "**Gas pricing:** government sets domestic gas prices by formula; priority allocation to CGD households and CNG.",
        "**PNGRB:** licences city gas areas and sets pipeline tariffs.",
        "**Strategic reserves & data:** PPAC publishes monthly imports, consumption and prices."
      ] }
    ] },
    { id: "cases", title: "Real case studies", blocks: [
      { t: "cases", items: [
        { y: "Q1 FY27", h: "Record crude import bill", d: "India's crude import bill hit about $49.66 billion in Apr–Jun 2026, with import dependence at a record 89.1% {knn}.", l: "High crude prices hurt India's trade balance, rupee and OMC margins — but help upstream producers." },
        { y: "Nov 2026", h: "Crude falls on supply recovery", d: "Brent dropped below $92 as Hormuz exports recovered and the IEA expected a surplus {brent} {iea}.", l: "The same event helps OMCs, paints, airlines and tyres, and hurts ONGC/Oil India — think in dominoes (see EQC)." }
      ] }
    ] },
    { id: "risks", title: "Risks & red flags", blocks: [
      { t: "flags", red: [
        "Government asking OMCs to hold prices while crude rises.",
        "Windfall taxes on producers during price spikes.",
        "Falling domestic production for upstream companies.",
        "Large inventory losses when crude falls sharply.",
        "CGD margins squeezed by costlier gas allocation.",
        "Geopolitical supply disruption (Hormuz, Red Sea)."
      ], green: [
        "Stable, rational fuel pricing policy.",
        "Strong refining cracks and efficient refineries.",
        "Growing gas volumes and new city gas areas.",
        "Low debt and steady dividends.",
        "Integrated companies (refining + petrochemicals + marketing) smoothing cycles."
      ] }
    ] },
    { id: "check", title: "Checklist: how a pro analyses an oil & gas company", blocks: [
      { t: "checklist", items: [
        "**Where in the chain?** Upstream, refining, marketing, gas transport, CGD.",
        "**Price sensitivity:** how much does profit change when crude moves up or down?",
        "**Policy exposure:** pricing freedom, subsidies, windfall taxes.",
        "**Volumes:** production, throughput, sales, new gas connections.",
        "**Margins:** realisation, GRM, marketing margin, gas spread.",
        "**Balance sheet & capex:** debt, expansion projects, returns.",
        "**Dividends & government ownership.**",
        "**Valuation:** mid-cycle EV/EBITDA, P/B, SOTP."
      ] }
    ] },
    { id: "companies", title: "Real Indian examples", blocks: [
      { t: "p", x: "Listed oil & gas companies from the Nifty 500. Numbers from your Screener.in export." },
      { t: "companies", tickers: ["RELIANCE", "ONGC", "OIL", "IOC", "BPCL", "HINDPETRO", "MRPL", "CHENNPETRO", "GAIL", "PETRONET", "IGL", "MGL", "ATGL", "CASTROLIND", "AEGISLOG"], cols: ["mcap", "pe", "sg", "pg", "roce", "price6m"] }
    ] },
    { id: "track", title: "Where to track the sector", blocks: [
      { t: "track", items: [
        { w: "Brent crude", f: "TradingView / commodity sites", o: "Daily", why: "Master variable." },
        { w: "Imports, consumption, prices", f: "PPAC monthly data", o: "Monthly", why: "Demand and import bill." },
        { w: "OPEC+ & IEA", f: "OPEC+ meetings; IEA Oil Market Report", o: "Monthly", why: "Supply outlook." },
        { w: "Refining margins", f: "Singapore GRM benchmarks (company reports)", o: "Weekly / quarterly", why: "Refiner profits." },
        { w: "Gas prices", f: "Government domestic gas price notices; LNG spot prices", o: "Monthly", why: "CGD margins." }
      ] }
    ] },
    { id: "words", title: "Words to know", blocks: [
      { t: "terms", items: [
        ["Brent", "Global benchmark crude oil price."],
        ["Upstream / downstream", "Finding & producing oil / refining & selling fuels."],
        ["GRM", "Gross Refining Margin — refiner's profit per barrel."],
        ["Crack spread", "Product price minus crude price."],
        ["OMC", "Oil Marketing Company (IOC, BPCL, HPCL)."],
        ["CGD", "City Gas Distribution — piped gas & CNG."],
        ["LNG", "Liquefied Natural Gas, imported by ship."],
        ["PPAC", "Petroleum Planning & Analysis Cell — official oil data."],
        ["OPEC+", "Oil exporters' group that sets output."],
        ["Windfall tax", "Extra tax on producers when prices spike."],
        ["Under-recovery", "Loss from selling below cost due to policy."]
      ] }
    ] },
    { id: "quiz", title: "Quiz", blocks: [
      { t: "quiz", items: [
        { q: "Crude falls sharply. Who usually benefits most?", a: ["ONGC", "Fuel marketers (OMCs), paints, airlines", "Oil India", "Nobody"], c: 1, w: "Their input cost falls while selling prices lag." },
        { q: "About how much of India's crude is imported?", a: ["About 20%", "About 50%", "About 89–90%", "100%"], c: 2, w: "India produces little crude." },
        { q: "What is GRM?", a: ["Gas Retail Margin", "Gross Refining Margin — refiner's profit per barrel", "Government Revenue Measure", "A pipeline tariff"], c: 1, w: "Key refiner metric." },
        { q: "Why can OMCs lose money when crude rises?", a: ["They own oil fields", "Pump prices may be held steady while costs rise", "They pay no tax", "Gas prices fall"], c: 1, w: "Policy pressure on pricing." },
        { q: "Which business is most like a utility?", a: ["Upstream exploration", "City gas distribution", "Refining", "Oil trading"], c: 1, w: "Stable volumes in licensed areas." },
        { q: "How to value Reliance best?", a: ["Only P/B", "Sum-of-the-parts (refining, petchem, retail, telecom)", "Dividend yield", "Price to sales"], c: 1, w: "Different businesses deserve different multiples." },
        { q: "Which group decides much of world oil supply?", a: ["SEBI", "OPEC+", "WTO", "RBI"], c: 1, w: "Output decisions move prices." }
      ] }
    ] }
  ]
};
