/* Learn > Sectors > Cement. {key} = source chip. */
module.exports = {
  id: "cement", name: "Cement", icon: "cube", chain: "cement",
  tagline: "Cement is heavy and cheap, so it is mostly sold within a few hundred kilometres of the plant. Profits depend on regional demand, fuel and freight costs, and how disciplined companies are on price — and India's industry is consolidating fast around two giants.",
  sources: {
    ut: { n: "Business Today — UltraTech crosses 200 MTPA", u: "https://www.businesstoday.in/latest/corporate/story/ultratech-hits-200-mtpa-capacity-tops-global-cement-makers-outside-china-526256-2026-04-17", d: "17 Apr 2026" },
    ibef: { n: "IBEF — Cement infographic (FY26 production)", u: "https://www.ibef.org/uploads/industry/Infrographics/large/Cement-Infographic-August-2026.pdf", d: "Aug 2026", ap: true },
    cemnet: { n: "CemNet — India's capacity race (UltraTech + Adani ~309 Mt)", u: "https://www.cemnet.com/News/story/181848/india-s-capacity-race.html", d: "2026", ap: true },
    ambuja: { n: "Outlook Business — Ambuja aims 118 Mt in FY26, 140 Mt by FY28", u: "https://www.outlookbusiness.com/corporate/adani-groups-ambuja-cements-aims-118-mn-tonnes-annual-capacity-in-fy26", d: "2025", ap: true },
    gst: { n: "PIB — GST 2.0 factsheet", u: "https://www.pib.gov.in/FactsheetDetails.aspx?Id=149276", d: "Sep 2025" }
  },
  sections: [
    { id: "big", title: "The big picture", blocks: [
      { t: "p", x: "Cement is made by heating limestone with clay (and fly ash or slag) in a kiln, then grinding it. It is used in houses, roads, bridges, metros, dams and factories. India is the world's second-largest cement market, and demand follows **housing and government infrastructure spending**." },
      { t: "kpis", items: [
        { v: "491.7 mt", l: "India cement production, FY26 (+8.6%)", s: "ibef" },
        { v: "200+ MTPA", l: "UltraTech capacity (Apr 2026) — largest outside China", s: "ut" },
        { v: "~309 Mt", l: "Combined capacity of UltraTech + Adani group (Ambuja/ACC)", s: "cemnet" }
      ] },
      { t: "note", x: "One-line summary: **cement is a regional, cyclical commodity where cost leadership and pricing discipline decide profits.** Consolidation is making the big players stronger." }
    ] },
    { id: "types", title: "Types of cement businesses", blocks: [
      { t: "players", groups: [
        { g: "By scale", items: [
          { n: "Pan-India leaders", d: "UltraTech, Adani (Ambuja + ACC + acquired brands) — plants in every region, lowest costs, pricing leadership." },
          { n: "Regional strongholds", d: "Shree Cement (North/East), Ramco (South), JK Cement, Dalmia (East/South), Nuvoco, Birla Corp, India Cements (now under UltraTech)." },
          { n: "Small players", d: "Often acquisition targets as consolidation continues." }
        ] },
        { g: "By product & sales", items: [
          { n: "Trade (retail) vs non-trade (projects)", d: "Retail bags to home builders earn higher prices; bulk to infrastructure projects is cheaper." },
          { n: "Blended cement", d: "Uses fly ash (from power plants) or slag (from steel plants) — lowers cost and carbon." },
          { n: "Ready-mix concrete (RMC) & building products", d: "Higher-value downstream products." }
        ] }
      ] }
    ] },
    { id: "players", title: "Who is involved", blocks: [
      { t: "players", groups: [
        { g: "Inputs", items: [
          { n: "Limestone mines", d: "Must be next to the plant; mines are auctioned." },
          { n: "Fuel: coal & petcoke", d: "Biggest cost swing; imported petcoke prices matter." },
          { n: "Power", d: "Captive power, waste-heat recovery and renewables lower cost." },
          { n: "Fly ash & slag", d: "From power and steel plants (see Cement chain)." }
        ] },
        { g: "Logistics", items: [
          { n: "Road and rail freight", d: "Moving heavy cement costs a lot; plants near markets win." },
          { n: "Dealers", d: "Retail channel to individual home builders." }
        ] },
        { g: "Demand", items: [
          { n: "Housing (urban & rural)", d: "Largest demand source." },
          { n: "Government infrastructure", d: "Roads, railways, metros, irrigation — budgets drive demand." },
          { n: "Industrial & commercial", d: "Factories, warehouses, offices." }
        ] }
      ] }
    ] },
    { id: "money", title: "How the money flows", blocks: [
      { t: "flow", steps: [
        { h: "Quarry limestone", d: "Captive mine next to the kiln." },
        { h: "Burn fuel in kiln", d: "Coal/petcoke → clinker." },
        { h: "Grind with additives", d: "Fly ash, slag, gypsum → cement." },
        { h: "Ship to market", d: "Freight by road/rail — a large cost." },
        { h: "Sell via dealers/projects", d: "Price per bag set regionally." },
        { h: "EBITDA per tonne", d: "Price − (fuel + power + freight + raw materials + other)." }
      ] },
      { t: "p", x: "**Cost structure:** power & fuel and freight are the biggest costs. A fall in petcoke or coal prices can lift margins quickly; a diesel price rise hurts freight." },
      { t: "p", x: "**Pricing is regional and seasonal:** demand drops in the monsoon and peaks before March. When too much new capacity comes in one region, prices fall until demand catches up." }
    ] },
    { id: "numbers", title: "Numbers that matter", blocks: [
      { t: "metrics", items: [
        { n: "Volume growth", f: "Tonnes sold vs last year", g: "Above industry", w: "Market share gains." },
        { n: "Realisation per tonne", f: "Revenue ÷ tonnes", g: "Rising", w: "Regional pricing power." },
        { n: "EBITDA per tonne", f: "EBITDA ÷ tonnes", g: "High vs peers", w: "Core profitability." },
        { n: "Cost per tonne (power & fuel, freight)", f: "Components of cost", g: "Low and falling", w: "Efficiency." },
        { n: "Capacity utilisation", f: "Production ÷ capacity", g: "High", w: "Pricing discipline in the region." },
        { n: "Lead distance", f: "Average km to customers", g: "Short", w: "Freight cost." },
        { n: "Capex per tonne", f: "Cost of adding a tonne of capacity", g: "Low", w: "Returns on expansion." },
        { n: "Green power share", f: "% from WHRS/renewables", g: "Rising", w: "Lower cost and emissions." }
      ] }
    ] },
    { id: "value", title: "How to value cement companies", blocks: [
      { t: "checklist", items: [
        "**EV/EBITDA** on normalised EBITDA per tonne.",
        "**EV per tonne of capacity** vs replacement cost and recent acquisition prices.",
        "**Regional exposure:** regions with tight supply deserve premiums.",
        "**Consolidation premium:** leaders gaining share and pricing power trade higher.",
        "**Balance sheet:** acquisitions financed with debt raise risk."
      ] }
    ] },
    { id: "moves", title: "What moves cement stocks", blocks: [
      { t: "list", items: [
        "**Government infrastructure spending** and housing demand.",
        "**Fuel prices:** coal and petcoke.",
        "**Regional price trends** (dealer checks published monthly by brokers).",
        "**Capacity additions** in a region — supply glut risk.",
        "**Consolidation deals** — UltraTech passed 200 MTPA in April 2026 {ut}; Adani targets about 140 MTPA by FY28 {ambuja}.",
        "**Monsoon** — seasonal slowdown.",
        "**Taxes** — GST changes under GST 2.0 {gst}."
      ] }
    ] },
    { id: "rules", title: "Rules & regulators", blocks: [
      { t: "list", items: [
        "**Mining auctions** for limestone; royalties.",
        "**GST rate on cement** {gst}.",
        "**Competition Commission** — past penalties for price coordination; reviews mergers.",
        "**Environment** — emission norms, use of fly ash, carbon reduction goals."
      ] }
    ] },
    { id: "cases", title: "Real case studies", blocks: [
      { t: "cases", items: [
        { y: "2022–2026", h: "The great consolidation", d: "Adani entered by buying Ambuja and ACC and added more brands, while UltraTech kept acquiring; together they hold about 309 Mt of capacity {cemnet}, and UltraTech crossed 200 MTPA in April 2026 {ut}.", l: "As the top players grow, price wars may reduce — but watch competition between the two giants." },
        { y: "FY26", h: "Volumes keep growing", d: "Indian cement production rose about 8.6% to 491.7 mt in FY26 {ibef}.", l: "Volume growth is steady; profit swings come mostly from prices and fuel costs." }
      ] }
    ] },
    { id: "risks", title: "Risks & red flags", blocks: [
      { t: "flags", red: [
        "New capacity flooding a region; falling prices.",
        "Fuel price spikes not passed on.",
        "Debt-funded acquisitions at high prices.",
        "Weak government capex or housing slowdown.",
        "Rising freight costs; long lead distances."
      ], green: [
        "Lowest cost per tonne in its regions.",
        "High green power share and WHRS.",
        "Strong retail brand (trade sales).",
        "Disciplined expansion and low debt.",
        "Regions with tight supply."
      ] }
    ] },
    { id: "check", title: "Checklist: how a pro analyses a cement company", blocks: [
      { t: "checklist", items: [
        "**Regions:** which markets, supply/demand balance there.",
        "**Costs:** power & fuel, freight, raw materials per tonne vs peers.",
        "**Pricing:** realisation trend, trade vs non-trade mix.",
        "**Capacity plans:** timing, cost per tonne, funding.",
        "**Utilisation and market share.**",
        "**Balance sheet & acquisitions.**",
        "**Valuation:** EV/EBITDA, EV per tonne vs replacement cost."
      ] }
    ] },
    { id: "companies", title: "Real Indian examples", blocks: [
      { t: "p", x: "Listed cement companies from the Nifty 500. Numbers from your Screener.in export." },
      { t: "companies", tickers: ["ULTRACEMCO", "AMBUJACEM", "SHREECEM", "ACC", "JKCEMENT", "DALBHARAT", "RAMCOCEM", "NUVOCO", "INDIACEM", "JSWCEMENT", "CEMPRO"], cols: ["mcap", "pe", "sg", "pg", "roce", "price6m"] }
    ] },
    { id: "track", title: "Where to track the sector", blocks: [
      { t: "track", items: [
        { w: "Cement production", f: "Core sector data (Office of Economic Adviser)", o: "Monthly", why: "Industry volume trend." },
        { w: "Regional prices", f: "Dealer price checks in broker reports/news", o: "Monthly", why: "Pricing power." },
        { w: "Fuel prices", f: "Petcoke, imported coal prices", o: "Weekly", why: "Cost outlook." },
        { w: "Infra spending", f: "Union & state budgets; capex data", o: "Monthly / yearly", why: "Demand driver." },
        { w: "Company results", f: "Quarterly results", o: "Quarterly", why: "EBITDA/tonne, volumes, costs." }
      ] }
    ] },
    { id: "words", title: "Words to know", blocks: [
      { t: "terms", items: [
        ["MTPA", "Million tonnes per annum — capacity unit."],
        ["Clinker", "Intermediate product from the kiln, ground into cement."],
        ["Petcoke", "Petroleum coke — common kiln fuel."],
        ["WHRS", "Waste heat recovery system — cheap captive power."],
        ["Trade / non-trade", "Retail sales / bulk project sales."],
        ["Lead distance", "Average distance cement travels to buyers."],
        ["Blended cement", "Cement mixed with fly ash or slag."],
        ["EBITDA/tonne", "Profit per tonne sold."],
        ["Replacement cost", "Cost of building new capacity today."]
      ] }
    ] },
    { id: "quiz", title: "Quiz", blocks: [
      { t: "quiz", items: [
        { q: "Why is cement mostly sold regionally?", a: ["Law requires it", "It's heavy and cheap, so freight eats the margin over long distances", "It spoils", "Exports are banned"], c: 1, w: "Freight decides reach." },
        { q: "Key profit measure for cement?", a: ["EBITDA per tonne", "Revenue per employee", "P/B", "Number of dealers"], c: 0, w: "Compare across companies and regions." },
        { q: "What usually lifts cement margins quickly?", a: ["Higher petcoke prices", "Lower fuel (coal/petcoke) prices", "More rain", "New capacity"], c: 1, w: "Power & fuel is the biggest cost swing." },
        { q: "Why does monsoon matter?", a: ["Kilns stop", "Construction slows, demand drops", "Prices double", "It doesn't"], c: 1, w: "Seasonal demand." },
        { q: "What is EV per tonne used for?", a: ["Comparing value with replacement cost and acquisition deals", "Tax filing", "Counting trucks", "Nothing"], c: 0, w: "A capacity-based valuation check." },
        { q: "Which two groups dominate Indian cement capacity?", a: ["Tata & Mahindra", "UltraTech & Adani (Ambuja/ACC)", "SAIL & NMDC", "Reliance & ONGC"], c: 1, w: "About 309 Mt together." }
      ] }
    ] }
  ]
};
