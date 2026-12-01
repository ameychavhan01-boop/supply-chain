/* Learn > Sectors > Chemicals. {key} = source chip. */
module.exports = {
  id: "chem", name: "Chemicals", icon: "flask", chain: "chem",
  tagline: "Chemical companies turn oil, gas, salt and minerals into thousands of ingredients used in medicines, crops, paints, plastics, refrigerants and phones. India's specialty chemical makers grew on 'China+1' — but Chinese oversupply and dumping can crush prices.",
  sources: {
    ibef: { n: "IBEF — Chemicals infographic (FY26 exports)", u: "https://www.ibef.org/uploads/industry/Infrographics/large/Chemicals-Infographic-August-2026.pdf", d: "Aug 2026", ap: true },
    crisil: { n: "Business Today — specialty chemical firms pare capex, margins under pressure (Crisil)", u: "https://www.businesstoday.in/industry/story/specialty-chemical-firms-pare-capex-as-margins-come-under-pressure-540640-2026-07-02", d: "2 Jul 2026" },
    dump: { n: "Tribune — Chinese dumping & US tariffs: double whammy", u: "https://www.tribuneindia.com/news/business/indian-chemical-companies-facing-double-whammy-of-chinese-dumping-us-tariffs-report", d: "Nov 2025" },
    icra: { n: "ICRA — agrochemicals outlook", u: "https://www.icra.in/Research/ViewResearchReport/6783", d: "Feb 2026", ap: true },
    niti: { n: "Sunday Guardian — NITI Aayog: chemicals exports target by 2030", u: "https://sundayguardianlive.com/business/indias-chemicals-sector-targets-up-to-usd-81-bn-exports-by-2030-262162/", d: "Aug 2026" }
  },
  sections: [
    { id: "big", title: "The big picture", blocks: [
      { t: "p", x: "Chemicals are the 'ingredients industry'. **Bulk/commodity chemicals** (soda ash, caustic soda, PVC) are made in huge volumes at thin margins. **Specialty chemicals** (pharma intermediates, agrochemical ingredients, fluorochemicals, dyes, flavours) are made in smaller volumes for specific uses at higher margins." },
      { t: "p", x: "Around 2017–2020, when China shut many polluting plants, global buyers looked for a second supplier — **'China+1'** — and Indian specialty chemical stocks boomed. Since then, China has added capacity again and Indian margins have come under pressure {dump}." },
      { t: "kpis", items: [
        { v: "$20.5 bn", l: "Chemicals & allied exports, FY26", s: "ibef" },
        { v: "150–200 bps", l: "Expected fall in specialty chemical operating margins this fiscal (Crisil)", s: "crisil" },
        { v: "$81 bn", l: "NITI Aayog export target by 2030 (target, not forecast)", s: "niti" }
      ] },
      { t: "note", x: "One-line summary: **chemicals reward chemistry skill, customer trust and cost — and punish overcapacity.** Separate long-contract specialty businesses from commodity ones." }
    ] },
    { id: "types", title: "Types of chemical businesses", blocks: [
      { t: "players", groups: [
        { g: "Commodity / bulk", items: [
          { n: "Chlor-alkali, soda ash", d: "Tata Chemicals, others — cyclical, energy-intensive." },
          { n: "Petrochemicals & polymers", d: "Reliance, others — crude/gas linked." },
          { n: "Phenol, acetone & solvents", d: "Deepak Nitrite (Deepak Phenolics) — volatile spreads." }
        ] },
        { g: "Specialty", items: [
          { n: "Fluorochemicals", d: "SRF, Navin Fluorine, Gujarat Fluorochemicals — refrigerants, fluoropolymers, pharma/agro intermediates." },
          { n: "Agrochemical ingredients", d: "PI Industries, UPL, Sumitomo Chemical India — crop protection; seasonal, inventory cycles." },
          { n: "Pharma & agro intermediates (CDMO)", d: "Aarti Industries, Atul, Neuland — make complex molecules for global innovators." },
          { n: "Dyes, pigments, performance chemicals", d: "Atul, others — textiles, coatings, plastics." },
          { n: "Carbon black, speciality materials", d: "PCBL (tyres), Linde India (industrial gases)." }
        ] },
        { g: "Consumer-facing chemicals", items: [
          { n: "Paints & adhesives", d: "Asian Paints, Berger, Pidilite — brand-led, crude-linked raw materials (see Consumer chain)." }
        ] }
      ] }
    ] },
    { id: "players", title: "Who is involved", blocks: [
      { t: "players", groups: [
        { g: "Inputs", items: [
          { n: "Crude oil & gas derivatives", d: "Crude-linked inputs are nearly a third of raw material costs for specialty makers {crisil}." },
          { n: "Salt, fluorspar, minerals", d: "Key for chlor-alkali and fluorochemicals." }
        ] },
        { g: "Competitors", items: [
          { n: "China", d: "World's largest chemical producer; overcapacity leads to dumping that cuts global prices {dump}." },
          { n: "Europe & US", d: "High-cost producers losing share; also big customers." }
        ] },
        { g: "Customers & rules", items: [
          { n: "Global pharma, agro, refrigerant, electronics companies", d: "Long qualification periods; once approved, sticky contracts." },
          { n: "Pollution control boards", d: "Environmental rules can shut plants." },
          { n: "DGTR", d: "Anti-dumping duties protect Indian makers from cheap imports." }
        ] }
      ] }
    ] },
    { id: "money", title: "How the money flows", blocks: [
      { t: "flow", steps: [
        { h: "Develop process", d: "Chemistry R&D; pilot plants." },
        { h: "Get qualified", d: "Customer audits and trial batches — can take years." },
        { h: "Build capacity", d: "Multipurpose or dedicated plants; heavy capex." },
        { h: "Sign contracts", d: "Long-term supply deals (specialty) or spot sales (commodity)." },
        { h: "Sell at spread", d: "Product price − raw material cost." },
        { h: "Asset turns & ROCE", d: "Revenue per rupee of plant; specialty earns more." }
      ] },
      { t: "p", x: "**Asset turnover matters:** a new plant usually takes a few years to fill. During ramp-up, depreciation and interest rise faster than profit, so ROCE falls before it recovers." },
      { t: "p", x: "**Customer stickiness:** once a molecule is approved in a customer's regulatory filing, switching suppliers is costly — this is the real moat of CDMO-type chemical companies." }
    ] },
    { id: "numbers", title: "Numbers that matter", blocks: [
      { t: "metrics", items: [
        { n: "Gross margin / spread", f: "(Sales − raw materials) ÷ sales", g: "Stable", w: "Pricing power vs China and crude." },
        { n: "EBITDA margin", f: "EBITDA ÷ sales", g: "Stable / rising", w: "Under pressure in 2026 {crisil}." },
        { n: "Asset turnover", f: "Sales ÷ gross block", g: "Rising after capex", w: "How well new plants are filled." },
        { n: "ROCE", f: "EBIT ÷ capital employed", g: "High through cycle", w: "True quality of the business." },
        { n: "Export share & customer mix", f: "% exports; top customers", g: "Diversified", w: "Exports earn better margins but face tariffs." },
        { n: "Contracted revenue", f: "Share under long-term contracts", g: "Higher", w: "Visibility vs spot." },
        { n: "Capex pipeline", f: "Planned investment", g: "Funded, with customers lined up", w: "Future growth — firms trimmed capex in 2026 {crisil}." }
      ] }
    ] },
    { id: "value", title: "How to value chemical companies", blocks: [
      { t: "checklist", items: [
        "**P/E and EV/EBITDA** — premium only for specialty businesses with sticky customers and high ROCE.",
        "**Normalise margins:** don't use peak 'China+1' margins; check margins in down-years.",
        "**Capex-to-revenue:** expected asset turnover of new plants.",
        "**Commodity players:** value on mid-cycle spreads, like metals."
      ] }
    ] },
    { id: "moves", title: "What moves chemical stocks", blocks: [
      { t: "list", items: [
        "**Chinese prices and exports:** overcapacity and dumping squeeze Indian margins {dump}.",
        "**Agrochemical inventory cycle:** destocking hit volumes in 2023–25; ICRA expects stable agrochemical profitability in FY2027 {icra}.",
        "**Crude prices:** raw material costs.",
        "**US tariffs:** different US tariff rates for India vs China change competitiveness {icra}.",
        "**Big contracts & capacity announcements.**",
        "**Plant accidents or pollution actions.**"
      ] }
    ] },
    { id: "rules", title: "Rules & regulators", blocks: [
      { t: "list", items: [
        "**Environmental clearances** and pollution board rules — key risk for plants.",
        "**Anti-dumping duties** via DGTR against cheap imports.",
        "**Refrigerant phase-down rules** (Kigali amendment) change demand for fluorochemicals.",
        "**Customer regulators** (US FDA, EU REACH) for pharma/agro intermediates.",
        "**Export incentives & trade deals.**"
      ] }
    ] },
    { id: "cases", title: "Real case studies", blocks: [
      { t: "cases", items: [
        { y: "2020–2022", h: "The China+1 boom", d: "Global buyers sought non-China suppliers; Indian specialty chemical stocks rose to very high valuations.", l: "Theme-driven rallies can price in many years of growth. When margins normalise, stocks can fall for years." },
        { y: "2023–2026", h: "Chinese dumping returns", d: "China kept adding capacity; dumping hit phenolics, intermediates and films {dump}, and Crisil expected margins to fall 150–200 bps with firms trimming capex {crisil}.", l: "In chemicals, global capacity cycles matter more than local demand. Watch China." }
      ] }
    ] },
    { id: "risks", title: "Risks & red flags", blocks: [
      { t: "flags", red: [
        "Heavy capex with no signed customers.",
        "Falling asset turnover and ROCE.",
        "Dependence on one product or one customer.",
        "Exposure to products China is dumping.",
        "Environmental notices or accidents.",
        "Rising working capital (inventory piling up)."
      ], green: [
        "Long-term contracts with global innovators.",
        "Complex chemistry few can copy.",
        "High ROCE through down-cycles.",
        "Backward integration into key raw materials.",
        "Diversified products and customers."
      ] }
    ] },
    { id: "check", title: "Checklist: how a pro analyses a chemical company", blocks: [
      { t: "checklist", items: [
        "**Product portfolio:** commodity vs specialty; China overlap.",
        "**Customers:** concentration, contract length, qualification status.",
        "**Margins & spreads** across the last cycle.",
        "**Capex:** projects, expected asset turns, funding.",
        "**Exports & tariffs** exposure.",
        "**Environment & safety record.**",
        "**Valuation:** normalised P/E, EV/EBITDA, ROCE trend."
      ] }
    ] },
    { id: "companies", title: "Real Indian examples", blocks: [
      { t: "p", x: "Listed chemical companies from the Nifty 500. Numbers from your Screener.in export." },
      { t: "companies", tickers: ["PIDILITIND", "SRF", "SOLARINDS", "LINDEINDIA", "FLUOROCHEM", "NAVINFLUOR", "PIIND", "UPL", "SUMICHEM", "DEEPAKNTR", "TATACHEM", "AARTIIND", "ATUL", "PCBL", "AETHER", "ASIANPAINT", "BERGEPAINT"], cols: ["mcap", "pe", "sg", "pg", "roce", "price6m"] }
    ] },
    { id: "track", title: "Where to track the sector", blocks: [
      { t: "track", items: [
        { w: "Chemical prices & spreads", f: "Industry reports, company commentary", o: "Monthly", why: "Margin direction." },
        { w: "China exports & capacity", f: "China trade data, news", o: "Monthly", why: "Dumping risk." },
        { w: "Agrochemical demand", f: "Global agro company results; monsoon", o: "Quarterly", why: "Inventory cycle." },
        { w: "Anti-dumping actions", f: "DGTR notifications", o: "Any time", why: "Protection for Indian makers." },
        { w: "Company capex & contracts", f: "Results, presentations, exchange filings", o: "Quarterly", why: "Growth visibility." }
      ] }
    ] },
    { id: "words", title: "Words to know", blocks: [
      { t: "terms", items: [
        ["Specialty chemical", "Low-volume, high-value chemical for a specific use."],
        ["Commodity chemical", "High-volume, low-margin standard chemical."],
        ["China+1", "Global buyers adding a non-China supplier."],
        ["Intermediate", "Chemical used to make another chemical or drug."],
        ["CDMO", "Contract development & manufacturing for innovators."],
        ["Asset turnover", "Revenue ÷ investment in plants."],
        ["Destocking", "Customers using up inventory instead of buying."],
        ["Anti-dumping duty", "Tax on imports sold below fair price."],
        ["Kigali amendment", "Global agreement to phase down certain refrigerants."]
      ] }
    ] },
    { id: "quiz", title: "Quiz", blocks: [
      { t: "quiz", items: [
        { q: "What is 'China+1'?", a: ["A Chinese company", "Global buyers adding a non-China supplier", "A tax", "A shipping route"], c: 1, w: "It helped Indian specialty chemical makers." },
        { q: "What hurts Indian chemical margins most in 2025–26?", a: ["Too much demand", "Chinese overcapacity and dumping", "Low crude", "Strong rupee only"], c: 1, w: "Prices fall when China floods the market." },
        { q: "Why do specialty chemical customers rarely switch suppliers?", a: ["Law forbids", "Qualification and regulatory approvals take years", "Prices are fixed by government", "No other suppliers exist"], c: 1, w: "Switching costs are high." },
        { q: "Why does ROCE often fall right after a big capex?", a: ["Fraud", "New plants take time to fill while depreciation and interest start immediately", "Tax rises", "Sales stop"], c: 1, w: "Asset turnover ramps up over years." },
        { q: "What is destocking?", a: ["Selling shares", "Customers using inventory instead of buying new", "Closing plants", "Raising prices"], c: 1, w: "It hit agrochemicals in 2023–25." },
        { q: "Best valuation approach for a chemical company?", a: ["Peak-year P/E", "Normalised P/E/EV-EBITDA with ROCE across the cycle", "Price to book only", "Dividend only"], c: 1, w: "Avoid peak margins." }
      ] }
    ] }
  ]
};
