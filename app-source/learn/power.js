/* Learn > Sectors > Power & Utilities. {key} = source chip. */
module.exports = {
  id: "power", name: "Power & Utilities", icon: "bolt", chain: "power",
  tagline: "Electricity is made (generation), carried long distances (transmission), delivered to homes and factories (distribution) and increasingly traded on exchanges. India's demand keeps hitting records while solar and wind grow fastest — and state power distributors' weak finances are the weak link.",
  sources: {
    peak: { n: "Down To Earth — record 270.8 GW peak demand (21 May 2026)", u: "https://www.downtoearth.org.in/energy/power-demand-tracker-india-meets-all-time-high-power-demand-of-2708-gw-renewable-energy-share-34", d: "May 2026" },
    cap: { n: "S&P Global — India power: capacity rises (CEA data)", u: "https://www.spglobal.com/energy/en/news-research/blog/energy-transition/043026-indias-power-and-renewables-market-demand-stalls-capacity-rises", d: "Apr 2026", ap: true },
    pib: { n: "PIB factsheet — non-fossil capacity 308 GW (55%)", u: "https://pib.gov.in/FactsheetDetails.aspx?Id=151184", d: "2026" },
    jmk: { n: "JMK Research — record 44 GW solar, 6 GW wind in FY26", u: "https://jmkresearch.com/india-installs-record-44-gw-solar-and-6-gw-wind-capacity-in-fy2026/", d: "Apr 2026" },
    iea: { n: "IEA — India's electricity demand grows at night (cooling)", u: "https://www.iea.org/commentaries/india-s-electricity-demand-grows-at-night-managing-rising-cooling-demand", d: "2026" }
  },
  sections: [
    { id: "big", title: "The big picture", blocks: [
      { t: "p", x: "Power is the backbone of every other sector. As India gets richer, hotter and more electric (ACs, EVs, data centres, factories), demand keeps rising. The supply side is changing fast: **coal still provides most electricity, but solar and wind are added at record speed**, and batteries and pumped storage are needed for the evening peak." },
      { t: "kpis", items: [
        { v: "270.8 GW", l: "All-time peak demand, 21 May 2026", s: "peak" },
        { v: "533 GW", l: "Installed capacity, March 2026 (+12.2%)", s: "cap" },
        { v: "55%", l: "Non-fossil share of capacity (308 GW), July 2026", s: "pib" },
        { v: "44 GW", l: "Solar added in FY26 — a record", s: "jmk" }
      ] },
      { t: "note", x: "One-line summary: **power is a regulated, capital-heavy growth sector.** Returns are often fixed by regulators; the risk is in project execution, fuel, and whether state distributors pay on time." }
    ] },
    { id: "types", title: "Types of power businesses", blocks: [
      { t: "players", groups: [
        { g: "Generation", items: [
          { n: "Thermal (coal, gas)", d: "NTPC, Adani Power, JSW Energy, Tata Power. Often 'regulated' — tariff covers costs plus a fixed return on equity." },
          { n: "Renewables (solar, wind)", d: "Adani Green, NTPC Green, ACME Solar, Waaree/Premier (module makers). Long fixed-price contracts (PPAs)." },
          { n: "Hydro & nuclear", d: "NHPC, SJVN, NPCIL (unlisted). Long build times, very long asset lives." },
          { n: "Storage", d: "Batteries and pumped hydro — growing to manage evening peaks." }
        ] },
        { g: "Grid", items: [
          { n: "Transmission", d: "Power Grid, Adani Energy Solutions. Regulated returns on assets — very steady." },
          { n: "Distribution (discoms)", d: "Mostly state-owned; a few private (Tata Power Delhi/Mumbai, CESC, Torrent). Collect bills from customers." }
        ] },
        { g: "Markets & equipment", items: [
          { n: "Power exchanges", d: "IEX — trades electricity; earns per unit traded." },
          { n: "Equipment & EPC", d: "BHEL, Siemens, ABB, Hitachi Energy, CG Power, transformers & cables (see Capital goods)." },
          { n: "Financiers", d: "PFC, REC, IREDA (see NBFCs)." }
        ] }
      ] }
    ] },
    { id: "players", title: "Who is involved", blocks: [
      { t: "players", groups: [
        { g: "Rule makers", items: [
          { n: "CERC & state commissions (SERCs)", d: "Set tariffs and regulated returns." },
          { n: "Ministry of Power & MNRE", d: "Policy for thermal and renewables; auctions through SECI/NTPC." },
          { n: "CEA", d: "Plans capacity, publishes data." },
          { n: "Grid-India", d: "Runs the national grid in real time." }
        ] },
        { g: "Customers", items: [
          { n: "State discoms", d: "Buy most power; many have weak finances and pay late." },
          { n: "Industry & commercial (C&I)", d: "Increasingly buy green power directly (open access, captive)." },
          { n: "Households & farmers", d: "Often subsidised tariffs paid by state governments." }
        ] },
        { g: "Fuel", items: [
          { n: "Coal India & captive mines", d: "Main fuel supplier." },
          { n: "Imported coal & LNG", d: "Price swings affect some plants." }
        ] }
      ] }
    ] },
    { id: "money", title: "How the money flows", blocks: [
      { t: "flow", steps: [
        { h: "Build plant/line", d: "Huge upfront capex, mostly debt-funded." },
        { h: "Sign PPA / get tariff", d: "Long-term contract or regulated tariff." },
        { h: "Generate & transmit", d: "Fuel cost passed through in regulated thermal; sun/wind are free fuel." },
        { h: "Discom buys power", d: "Pays generators and transmission charges." },
        { h: "Customer pays bill", d: "Discom collects (with losses and subsidies)." },
        { h: "Returns to investors", d: "Regulated RoE or contracted cash flows." }
      ] },
      { t: "p", x: "**Regulated vs merchant:** a regulated plant earns a fixed return on equity regardless of power prices. A 'merchant' plant sells on exchanges at market prices — big profits in shortages, losses in gluts." },
      { t: "p", x: "**The weak link — discoms:** state discoms lose money through theft, poor billing and subsidised tariffs, so they often pay generators late. Late payment rules and government schemes have improved this, but it remains the main risk." }
    ] },
    { id: "numbers", title: "Numbers that matter", blocks: [
      { t: "metrics", items: [
        { n: "Peak demand & energy demand", f: "GW at peak; billion units consumed", g: "Rising", w: "Need for new capacity." },
        { n: "Installed & operating capacity", f: "GW by fuel", g: "Growing", w: "Growth of earnings base." },
        { n: "PLF / CUF", f: "Actual output ÷ maximum output", g: "High for thermal; site-dependent for solar/wind", w: "Asset utilisation." },
        { n: "Regulated equity / RoE", f: "Equity on which regulated return is earned", g: "Growing", w: "Core earnings of NTPC, Power Grid." },
        { n: "Tariff (Rs/kWh)", f: "Price per unit in PPA", g: "Competitive", w: "Renewable auctions set prices." },
        { n: "Receivable days", f: "Dues from discoms", g: "Falling", w: "Payment risk." },
        { n: "AT&C losses (discoms)", f: "Power lost to theft/poor billing", g: "Falling", w: "Health of distribution." },
        { n: "Net debt ÷ EBITDA", f: "Leverage", g: "Manageable", w: "Capital-heavy expansion." },
        { n: "Exchange prices & volumes", f: "IEX prices and units traded", g: "Depends", w: "Merchant earnings, IEX revenue." }
      ] }
    ] },
    { id: "value", title: "How to value power companies", blocks: [
      { t: "checklist", items: [
        "**Regulated utilities (NTPC, Power Grid):** P/B and P/E vs regulated RoE; dividend yield.",
        "**Renewable developers:** EV/EBITDA and DCF of contracted cash flows; capacity growth pipeline; cost of debt.",
        "**Merchant generators:** cyclical — value on normal power prices.",
        "**Exchanges (IEX):** P/E with regulatory risk (market coupling).",
        "**Equipment makers:** P/E on order book growth (see Capital goods)."
      ] }
    ] },
    { id: "moves", title: "What moves power stocks", blocks: [
      { t: "list", items: [
        "**Demand surprises:** heatwaves push peaks; demand now also peaks at night due to cooling {iea}.",
        "**Capacity additions & order flows:** record solar additions (44 GW in FY26 {jmk}) and transmission tenders.",
        "**Interest rates:** capital-heavy projects become more valuable when rates fall.",
        "**Fuel:** coal supply and imported coal/LNG prices.",
        "**Regulation:** tariff orders, market reforms, payment security rules.",
        "**Discom finances:** state subsidy payments and dues clearance."
      ] }
    ] },
    { id: "rules", title: "Rules & regulators", blocks: [
      { t: "list", items: [
        "**Electricity Act 2003:** separates generation, transmission and distribution; open access rules.",
        "**CERC/SERC tariff regulations:** cost-plus with regulated RoE for many assets.",
        "**Renewable auctions** via SECI/NTPC; renewable purchase obligations for discoms.",
        "**Late Payment Surcharge rules** to push discoms to pay on time.",
        "**ALMM / BCD:** rules that favour Indian-made solar modules/cells (boost local manufacturers)."
      ] }
    ] },
    { id: "cases", title: "Real case studies", blocks: [
      { t: "cases", items: [
        { y: "May 2026", h: "Record peak met", d: "India met an all-time peak of 270.8 GW on 21 May 2026, with renewables (incl. hydro) supplying about 34% at peak {peak}.", l: "Demand growth is real; the evening/night peak is where storage and thermal remain critical." },
        { y: "FY26", h: "Solar boom", d: "India installed a record 44 GW of solar and 6 GW of wind in FY26 {jmk}.", l: "Module makers and transmission companies benefit from the build-out; developers face tariff competition." }
      ] }
    ] },
    { id: "risks", title: "Risks & red flags", blocks: [
      { t: "flags", red: [
        "Rising receivables from state discoms.",
        "Heavy debt with projects delayed.",
        "Merchant exposure when power prices fall.",
        "Aggressive low tariffs bid in renewable auctions.",
        "Regulatory changes cutting regulated returns or exchange volumes.",
        "Fuel supply shortages."
      ], green: [
        "Regulated or long-contracted earnings.",
        "Timely payments and falling receivables.",
        "Strong execution record and low cost of capital.",
        "Growth pipeline with signed PPAs.",
        "Steady dividends."
      ] }
    ] },
    { id: "check", title: "Checklist: how a pro analyses a power company", blocks: [
      { t: "checklist", items: [
        "**Business mix:** regulated thermal, renewables, transmission, distribution, merchant.",
        "**Contracts:** share under long-term PPA; counterparty quality.",
        "**Growth:** under-construction capacity, timelines, cost per MW.",
        "**Utilisation:** PLF/CUF trends.",
        "**Receivables & discom exposure.**",
        "**Balance sheet:** debt, interest cost, refinancing.",
        "**Regulation:** tariff orders, RoE norms, market reforms.",
        "**Valuation:** P/B vs RoE, EV/EBITDA, DCF of contracts."
      ] }
    ] },
    { id: "companies", title: "Real Indian examples", blocks: [
      { t: "p", x: "Listed power and power-market companies from the Nifty 500. Numbers from your Screener.in export." },
      { t: "companies", tickers: ["NTPC", "POWERGRID", "ADANIPOWER", "TATAPOWER", "ADANIGREEN", "ADANIENSOL", "JSWENERGY", "NHPC", "NTPCGREEN", "SJVN", "TORNTPOWER", "CESC", "NLCINDIA", "ACMESOLAR", "IEX", "WAAREEENER", "PREMIERENE", "INOXWIND", "SUZLON"], cols: ["mcap", "pe", "sg", "pg", "roce", "price6m"] }
    ] },
    { id: "track", title: "Where to track the sector", blocks: [
      { t: "track", items: [
        { w: "Daily peak demand", f: "Grid-India daily reports", o: "Daily", why: "Demand strength, shortages." },
        { w: "Capacity by fuel", f: "CEA monthly installed capacity", o: "Monthly", why: "Build-out pace." },
        { w: "Renewable additions", f: "MNRE data; JMK/Mercom reports", o: "Monthly / quarterly", why: "Solar/wind momentum." },
        { w: "Exchange prices & volumes", f: "IEX monthly data", o: "Monthly", why: "Merchant prices, IEX revenue." },
        { w: "Discom dues", f: "PRAAPTI portal (Ministry of Power)", o: "Monthly", why: "Payment risk." }
      ] }
    ] },
    { id: "words", title: "Words to know", blocks: [
      { t: "terms", items: [
        ["GW / MW", "Gigawatt / megawatt — capacity units."],
        ["Peak demand", "Highest electricity demand at a moment."],
        ["PLF", "Plant Load Factor — utilisation of thermal plants."],
        ["CUF", "Capacity Utilisation Factor — for solar/wind."],
        ["PPA", "Power Purchase Agreement — long-term sale contract."],
        ["Discom", "Distribution company that supplies consumers."],
        ["AT&C losses", "Aggregate technical & commercial losses."],
        ["Regulated RoE", "Fixed return on equity allowed by regulator."],
        ["Merchant power", "Sold at market prices, not under PPA."],
        ["Open access", "Large users buying power directly from generators."],
        ["ALMM", "Approved list of solar module makers (local preference)."]
      ] }
    ] },
    { id: "quiz", title: "Quiz", blocks: [
      { t: "quiz", items: [
        { q: "What is the main risk for many power generators in India?", a: ["Too many customers", "State discoms paying late", "No demand", "Free coal"], c: 1, w: "Discom finances are the weak link." },
        { q: "What does 'regulated RoE' mean?", a: ["Random profits", "A fixed return on equity allowed by the regulator", "Tax-free income", "Stock price target"], c: 1, w: "Gives NTPC/Power Grid steady earnings." },
        { q: "India's record peak demand in May 2026 was about…", a: ["70 GW", "170 GW", "270.8 GW", "500 GW"], c: 2, w: "Set on 21 May 2026." },
        { q: "Why do renewable projects need storage?", a: ["Panels break at night", "Solar doesn't produce at night, but demand stays high", "Wind is illegal", "Coal is free"], c: 1, w: "Night peaks due to cooling." },
        { q: "A merchant power plant earns…", a: ["Fixed returns", "Market prices — big swings", "Nothing", "Only subsidies"], c: 1, w: "No long-term contract." },
        { q: "Which company type has the steadiest earnings?", a: ["Merchant generator", "Regulated transmission company", "Solar module trader", "Power exchange in a crash"], c: 1, w: "Regulated returns on assets." },
        { q: "What share of India's capacity was non-fossil by July 2026?", a: ["About 10%", "About 30%", "About 55%", "About 90%"], c: 2, w: "308 GW of non-fossil capacity." }
      ] }
    ] }
  ]
};
