/* Learn > Sectors > Textiles. {key} = source chip. */
module.exports = {
  id: "textile", name: "Textiles", icon: "thread", chain: "textile",
  tagline: "From cotton fields to yarn, fabric, home textiles and garments, India's textile chain employs millions. It is labour-heavy, export-driven and fiercely competitive with Bangladesh, Vietnam and China — so tariffs, cotton prices and big buyers' orders decide profits.",
  sources: {
    ibef: { n: "IBEF — Textiles & Apparel infographic (FY26 exports)", u: "https://www.ibef.org/uploads/industry/Infrographics/large/Textiles-and-Apparel-Infographic-May-2026.pdf", d: "May 2026", ap: true },
    kotak: { n: "Kotak Neo — textile exports FY26 ₹3.16 lakh crore", u: "https://www.kotakneo.com/news/market-news/india-textile-exports-fy26-growth-trade-deals/", d: "2026" },
    bsus: { n: "Business Standard — US tariff cut boosts textile exports", u: "https://www.business-standard.com/industry/news/us-tariff-cut-boosts-india-textile-apparel-exports-126020300151_1.html", d: "Feb 2026" },
    usfeb: { n: "Apparel Resources — exports to US slide in Jan–Feb 2026", u: "https://apparelresources.com/business-news/trade/indias-textile-apparel-exports-us-slide-sharply-jan-feb-2026/", d: "2026" },
    sep26: { n: "Apparel Resources — textile exports rise 19.87% in Sep 2026 (CITI)", u: "https://apparelresources.com/business-news/trade-business-news/indias-textile-exports-rise-19-87-september-2026-citi/", d: "Oct 2026" },
    exporters: { n: "NewKerala (IANS) — tariff shock prompts exporters to diversify", u: "https://www.newkerala.com/news/a/us-tariff-shock-prompts-indian-textile-exporters-diversify-698.htm", d: "18 Nov 2026" }
  },
  sections: [
    { id: "big", title: "The big picture", blocks: [
      { t: "p", x: "Textiles is one of India's oldest and biggest industries: cotton farming, spinning yarn, weaving and knitting fabric, processing (dyeing, printing), and making garments and home textiles (towels, bed linen). Most listed companies are either **spinners/fabric makers** or **exporters of home textiles and garments**." },
      { t: "kpis", items: [
        { v: "$35.5 bn", l: "Textile & apparel exports, FY26 (incl. handicrafts)", s: "ibef" },
        { v: "44%", l: "Ready-made garments' share of textile exports, FY26", s: "ibef" },
        { v: "31%", l: "US share of India's textile exports, FY26", s: "ibef" }
      ] },
      { t: "note", x: "One-line summary: **textiles are a low-margin, high-competition export business.** Winners have scale, integration, big-buyer relationships and cost control; trade deals can swing the whole sector." }
    ] },
    { id: "types", title: "Types of textile businesses", blocks: [
      { t: "players", groups: [
        { g: "Along the value chain", items: [
          { n: "Fibre", d: "Cotton (farmers, CCI), man-made fibres — polyester (Reliance), viscose (Grasim)." },
          { n: "Spinning (yarn)", d: "Vardhman, Trident, KPR — commodity-like; cotton price swings matter most." },
          { n: "Weaving, knitting & processing", d: "Fabric making and dyeing; fragmented, many small firms." },
          { n: "Home textiles", d: "Welspun Living, Trident, Indo Count — towels, sheets; heavy US dependence." },
          { n: "Garments (apparel)", d: "Gokaldas, KPR, Arvind — labour-intensive, compete with Bangladesh & Vietnam." },
          { n: "Brands & retail", d: "Page Industries (Jockey), Trent, Arvind Fashions — domestic consumer businesses (see Retail)." },
          { n: "Technical textiles", d: "Industrial fabrics, nonwovens — higher value, growing." }
        ] }
      ] }
    ] },
    { id: "players", title: "Who is involved", blocks: [
      { t: "players", groups: [
        { g: "Buyers", items: [
          { n: "Global retailers & brands", d: "US and EU chains place big orders; they push for low prices and fast delivery." },
          { n: "Indian consumers", d: "Domestic apparel and innerwear markets." }
        ] },
        { g: "Competitors", items: [
          { n: "Bangladesh, Vietnam, China, Pakistan, Sri Lanka", d: "Compete on cost and trade terms." }
        ] },
        { g: "Government", items: [
          { n: "Ministry of Textiles", d: "PLI for man-made fibre and technical textiles; PM MITRA mega textile parks." },
          { n: "Trade policy", d: "US tariffs and trade deals; the US-India framework planned an 18% tariff on most goods {bsus}." },
          { n: "Cotton Corporation of India (CCI)", d: "Buys cotton at minimum support price; affects cotton prices." }
        ] }
      ] }
    ] },
    { id: "money", title: "How the money flows", blocks: [
      { t: "flow", steps: [
        { h: "Buy cotton / fibre", d: "Biggest cost; prices swing with crops and global markets." },
        { h: "Spin & weave", d: "Power and labour intensive." },
        { h: "Process & stitch", d: "Dyeing, finishing, garmenting." },
        { h: "Ship to buyer", d: "Exports priced in dollars; freight and tariffs matter." },
        { h: "Get paid", d: "Long credit to big retailers; working capital heavy." },
        { h: "Thin margins", d: "Profit = small spread over cotton + conversion costs." }
      ] },
      { t: "p", x: "**Integration helps:** a company that spins its own yarn, makes fabric and stitches garments captures more margin and controls quality — but needs more capital." },
      { t: "p", x: "**Working capital is the hidden cost:** cotton is bought in season and stored; buyers pay late. Many textile companies carry high inventory and receivables." }
    ] },
    { id: "numbers", title: "Numbers that matter", blocks: [
      { t: "metrics", items: [
        { n: "Export growth & destination mix", f: "Exports by country", g: "Growing, diversified", w: "Tariff exposure." },
        { n: "Cotton & yarn spread", f: "Yarn price − cotton cost", g: "Stable", w: "Spinning profits." },
        { n: "EBITDA margin", f: "EBITDA ÷ sales", g: "Stable", w: "Typically thin; watch direction." },
        { n: "Working capital days", f: "Inventory + receivables − payables", g: "Falling", w: "Cash drain." },
        { n: "Capacity utilisation", f: "Output ÷ capacity", g: "High", w: "Order flow strength." },
        { n: "Customer concentration", f: "Top buyers' share", g: "Lower", w: "Losing one retailer hurts." },
        { n: "Net debt ÷ EBITDA", f: "Leverage", g: "Low", w: "Survival in down-cycles." }
      ] }
    ] },
    { id: "value", title: "How to value textile companies", blocks: [
      { t: "checklist", items: [
        "**EV/EBITDA and P/E on normal margins** — exporters and spinners are cyclical.",
        "**P/B** for asset-heavy spinners near cycle bottoms.",
        "**Premium only for brands** (Page) or integrated exporters with strong buyer relationships.",
        "**Check trade policy scenarios:** tariff outcomes can change earnings sharply."
      ] }
    ] },
    { id: "moves", title: "What moves textile stocks", blocks: [
      { t: "list", items: [
        "**US tariffs & trade deals:** exports to the US slid sharply in Jan–Feb 2026 {usfeb}; the 18% framework rate was expected to help {bsus}; exporters said margins were squeezed and they were diversifying to other markets {exporters}.",
        "**Cotton prices:** crop size, MSP, global prices.",
        "**Big retailers' orders:** US/EU retail health and inventory.",
        "**Currency:** weaker rupee helps exporters.",
        "**Monthly export data:** textile exports rose 19.87% in September 2026 {sep26}.",
        "**Government schemes:** PLI, PM MITRA parks, export incentives."
      ] }
    ] },
    { id: "rules", title: "Rules & regulators", blocks: [
      { t: "list", items: [
        "**Trade agreements & tariffs** (US, EU, UK deals).",
        "**Cotton MSP & import duty** on cotton.",
        "**PLI scheme** for man-made fibre apparel and technical textiles.",
        "**Labour and environmental rules** for dyeing and processing units.",
        "**Export incentive schemes** (duty remission)."
      ] }
    ] },
    { id: "cases", title: "Real case studies", blocks: [
      { t: "cases", items: [
        { y: "2025–2026", h: "US tariff shock", d: "High US tariffs and uncertainty hit exports to the US in early 2026 {usfeb}; exporters said tariffs, shipping costs and buyer discount demands squeezed margins and pushed them to diversify {exporters}.", l: "When one market is 31% of exports {ibef}, policy there can make or break a year." },
        { y: "Sep 2026", h: "Exports rebound", d: "Textile exports jumped 19.87% in September 2026 {sep26}.", l: "Trade-driven sectors recover quickly when terms improve — monthly data shows the turn first." }
      ] }
    ] },
    { id: "risks", title: "Risks & red flags", blocks: [
      { t: "flags", red: [
        "Heavy dependence on US buyers or one retailer.",
        "Rising inventory and receivables.",
        "Debt-funded capex in a weak export year.",
        "Cotton price spikes that can't be passed on.",
        "Competitors getting better trade terms (Bangladesh, Vietnam)."
      ], green: [
        "Integrated operations from yarn to garments.",
        "Diversified buyers and countries.",
        "Strong balance sheet; disciplined capex.",
        "Domestic brand business alongside exports.",
        "Technical textiles / man-made fibre growth."
      ] }
    ] },
    { id: "check", title: "Checklist: how a pro analyses a textile company", blocks: [
      { t: "checklist", items: [
        "**Where in the chain?** Spinning, fabric, home textiles, garments, brands.",
        "**Export exposure:** countries and customers.",
        "**Cotton/raw material** strategy and inventory.",
        "**Margins & working capital** over the last cycle.",
        "**Capex & debt** plans.",
        "**Trade policy** sensitivity.",
        "**Valuation:** normalised EV/EBITDA, P/B."
      ] }
    ] },
    { id: "companies", title: "Real Indian examples", blocks: [
      { t: "p", x: "Listed textile and apparel companies from the Nifty 500. Numbers from your Screener.in export." },
      { t: "companies", tickers: ["PAGEIND", "KPRMILL", "WELSPUNLIV", "TRIDENT", "VTL", "GRASIM"], cols: ["mcap", "pe", "sg", "pg", "roce", "price6m"] }
    ] },
    { id: "track", title: "Where to track the sector", blocks: [
      { t: "track", items: [
        { w: "Monthly exports", f: "Commerce ministry / CITI / AEPC data", o: "Monthly", why: "Order momentum." },
        { w: "Cotton prices", f: "CCI, MCX cotton, global cotton prices", o: "Daily / weekly", why: "Raw material cost." },
        { w: "US/EU retail", f: "Retailer results, inventory levels", o: "Quarterly", why: "Order outlook." },
        { w: "Trade deals & tariffs", f: "Government announcements", o: "Any time", why: "Competitiveness." }
      ] }
    ] },
    { id: "words", title: "Words to know", blocks: [
      { t: "terms", items: [
        ["Spinning", "Turning fibre into yarn."],
        ["Weaving / knitting", "Turning yarn into fabric."],
        ["Home textiles", "Towels, bed linen, curtains."],
        ["RMG", "Ready-made garments."],
        ["MMF", "Man-made fibre (polyester, viscose)."],
        ["Technical textiles", "Fabrics for industrial, medical, automotive uses."],
        ["CCI", "Cotton Corporation of India."],
        ["PM MITRA", "Government mega textile parks."],
        ["Integrated player", "Company covering several steps from yarn to garment."]
      ] }
    ] },
    { id: "quiz", title: "Quiz", blocks: [
      { t: "quiz", items: [
        { q: "What is the biggest cost for a cotton spinner?", a: ["Advertising", "Cotton", "Software", "Rent"], c: 1, w: "Cotton price swings drive spinning profits." },
        { q: "Why are US tariffs so important for Indian textiles?", a: ["US is a tiny market", "The US is the largest destination, about 31% of exports", "Tariffs don't matter", "India doesn't export"], c: 1, w: "Policy there swings the whole sector." },
        { q: "Why do textile companies need lots of working capital?", a: ["High salaries", "Cotton stored for months and buyers pay late", "No inventory", "Government rules"], c: 1, w: "Inventory + receivables tie up cash." },
        { q: "Which business is usually more valuable?", a: ["Commodity yarn", "Strong consumer brand (e.g., innerwear)", "Small dyeing unit", "Spot cotton trading"], c: 1, w: "Brands earn higher, steadier margins." },
        { q: "Which countries are India's main garment competitors?", a: ["Germany and Japan", "Bangladesh and Vietnam", "Brazil and Chile", "Canada and Australia"], c: 1, w: "They compete on cost and trade terms." }
      ] }
    ] }
  ]
};
