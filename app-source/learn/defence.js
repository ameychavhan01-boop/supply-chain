/* Learn > Sectors > Defence. {key} = source chip. */
module.exports = {
  id: "defence", name: "Defence", icon: "star", chain: "defence",
  tagline: "India's defence companies build fighter jets, helicopters, missiles, radars, warships and ammunition — mostly for one customer, the Indian government, and increasingly for exports. Government policy to 'make in India' has created a long growth runway, but orders are lumpy and valuations can run ahead of reality.",
  sources: {
    prod: { n: "Free Press Journal — defence production record ₹1.78 lakh crore (FY26)", u: "https://www.freepressjournal.in/business/indias-defence-production-hits-record-178-lakh-crore-in-fy26", d: "2026" },
    exp: { n: "Free Press Journal — defence exports record ₹38,424 crore (FY26)", u: "https://www.freepressjournal.in/business/indias-defence-exports-hit-record-38424-crore-in-fy26-jump-626-yoy", d: "2026" },
    split: { n: "Telangana Today — production +15.6%, public/private split", u: "https://telanganatoday.com/indias-defence-production-surges-15-6-pc-to-record-rs-1-78-lakh-crore-in-fy26", d: "Jun 2026", ap: true },
    budget: { n: "Business Today — defence budget ₹7.85 lakh crore FY27", u: "https://www.businesstoday.in/union-budget/story/union-budget-2026-defence-gets-all-time-high-of-rs-785-lakh-crore-after-15-jump-where-the-money-goes-514048-2026-02-01", d: "1 Feb 2026" },
    target: { n: "Outlook Business — from ₹84,000 cr to ₹1.78 lakh cr: defence manufacturing boom", u: "https://www.outlookbusiness.com/economy-and-policy/from-84000-cr-to-178-lakh-cr-indias-defence-manufacturing-boom", d: "2026", ap: true }
  },
  sections: [
    { id: "big", title: "The big picture", blocks: [
      { t: "p", x: "For decades India was one of the world's biggest arms importers. Since about 2020 the government has pushed hard to buy from Indian companies — banning imports of many items, reserving budgets for local buying, and opening defence to private firms. Production and exports have risen to records." },
      { t: "kpis", items: [
        { v: "₹1.78 lakh cr", l: "Defence production, FY26 (+15.6%, record)", s: "prod" },
        { v: "₹38,424 cr", l: "Defence exports, FY26 (+62.6%, record)", s: "exp" },
        { v: "₹7.85 lakh cr", l: "Defence budget FY27 (capital ₹2.19 lakh cr)", s: "budget" },
        { v: "~24%", l: "Private sector share of defence production, FY26", s: "split" }
      ] },
      { t: "note", x: "One-line summary: **defence is a government-contract business with a long runway.** Value it on order book, execution and margins — and be careful when stocks price in perfection." }
    ] },
    { id: "types", title: "Types of defence businesses", blocks: [
      { t: "players", groups: [
        { g: "Defence PSUs", items: [
          { n: "Aircraft & helicopters", d: "HAL — fighter jets (Tejas), helicopters, engines, overhaul." },
          { n: "Electronics & radars", d: "BEL — radars, communication, missiles' electronics; very diversified order book." },
          { n: "Missiles", d: "Bharat Dynamics (BDL) — surface-to-air and anti-tank missiles." },
          { n: "Shipyards", d: "Mazagon Dock, Garden Reach (GRSE), Cochin Shipyard — warships, submarines." },
          { n: "Vehicles & earthmovers", d: "BEML — military vehicles, metro coaches." },
          { n: "Special metals", d: "MIDHANI — alloys for aerospace." }
        ] },
        { g: "Private players", items: [
          { n: "Systems & platforms", d: "L&T, Bharat Forge (artillery), Solar Industries (explosives, drones, rockets)." },
          { n: "Electronics & components", d: "Data Patterns, Astra Microwave, Zen Technologies (simulators), Paras." },
          { n: "Suppliers to PSUs", d: "Hundreds of smaller firms making parts for HAL, BEL and shipyards." }
        ] }
      ] }
    ] },
    { id: "players", title: "Who is involved", blocks: [
      { t: "players", groups: [
        { g: "Buyer", items: [
          { n: "Ministry of Defence (Army, Navy, Air Force)", d: "Almost the only domestic customer; buys through the Defence Acquisition Procedure." },
          { n: "DRDO", d: "Government research body that designs many systems and transfers technology to producers." }
        ] },
        { g: "Export customers", items: [
          { n: "Friendly countries", d: "Missiles, artillery, ammunition, patrol vessels, radars; exports hit a record in FY26 {exp}." }
        ] },
        { g: "Foreign partners", items: [
          { n: "Global OEMs", d: "Technology partnerships and offsets — engines, aircraft components, submarines." }
        ] }
      ] }
    ] },
    { id: "money", title: "How the money flows", blocks: [
      { t: "flow", steps: [
        { h: "Budget allocated", d: "Capital budget for new equipment {budget}." },
        { h: "Approval (AoN)", d: "Defence Acquisition Council approves need." },
        { h: "Contract signed", d: "Often years later; added to order book." },
        { h: "Advance payment", d: "Many contracts include advances — helps cash." },
        { h: "Execution over years", d: "Revenue recognised as deliveries happen." },
        { h: "Spares & services", d: "Long tail of maintenance revenue." }
      ] },
      { t: "p", x: "**Order books are huge relative to revenue** for many defence PSUs — giving many years of visibility, but revenue depends on execution speed and supply chains (engines, imported parts)." },
      { t: "p", x: "**Lumpy:** one big contract (a batch of jets or ships) can double an order book. Quarters vary a lot." }
    ] },
    { id: "numbers", title: "Numbers that matter", blocks: [
      { t: "metrics", items: [
        { n: "Order book & book-to-bill", f: "Unexecuted orders ÷ revenue", g: "Large and growing", w: "Visibility." },
        { n: "Order inflow", f: "New contracts won", g: "Steady pipeline", w: "Future growth." },
        { n: "Execution / revenue growth", f: "Revenue growth", g: "Matches order book", w: "Supply-chain capability." },
        { n: "EBITDA margin", f: "EBITDA ÷ revenue", g: "Stable", w: "Pricing; nomination vs competitive orders." },
        { n: "Cash & advances", f: "Customer advances, net cash", g: "Positive", w: "Defence PSUs often hold large cash." },
        { n: "Export share", f: "% revenue from exports", g: "Rising", w: "Diversification beyond one customer." },
        { n: "Indigenous content", f: "% of value made in India", g: "Rising", w: "Policy preference and margins." }
      ] }
    ] },
    { id: "value", title: "How to value defence companies", blocks: [
      { t: "checklist", items: [
        "**P/E vs earnings growth** — many defence stocks trade at high P/E; check growth is coming through.",
        "**Order book as % of market cap** — rough sense of what's already secured.",
        "**Cash-adjusted P/E** — subtract net cash.",
        "**Execution discount** if revenue lags the order book (engine/part delays).",
        "**Dividend yield** for PSUs."
      ] }
    ] },
    { id: "moves", title: "What moves defence stocks", blocks: [
      { t: "list", items: [
        "**Defence budget & capital outlay** — FY27 budget ₹7.85 lakh crore {budget}.",
        "**Big order approvals** (AoN) and contract signings.",
        "**Geopolitical tension** — conflicts raise urgency and sentiment.",
        "**Export deals** — record ₹38,424 crore exports in FY26 {exp}.",
        "**Import-ban (positive indigenisation) lists.**",
        "**Execution updates** — delivery delays hurt (e.g., engine supply issues)."
      ] }
    ] },
    { id: "rules", title: "Rules & regulators", blocks: [
      { t: "list", items: [
        "**Defence Acquisition Procedure (DAP):** rules for buying; 'Buy Indian-IDDM' gets top preference.",
        "**Positive indigenisation lists:** items that must be bought from Indian makers.",
        "**FDI limits** in defence (higher automatic route for many cases).",
        "**Export licensing** (SCOMET) and government-to-government deals.",
        "**Government ownership** of DPSUs — dividends, disinvestment."
      ] }
    ] },
    { id: "cases", title: "Real case studies", blocks: [
      { t: "cases", items: [
        { y: "FY21–FY26", h: "Make-in-India boom", d: "Defence production rose from about ₹84,000 crore to a record ₹1.78 lakh crore {target} {prod}.", l: "Policy can create a multi-year growth runway — but stock prices often run ahead of earnings." },
        { y: "FY26", h: "Exports take off", d: "Exports jumped about 62.6% to a record ₹38,424 crore {exp}.", l: "Export success reduces dependence on one buyer and supports valuations." }
      ] }
    ] },
    { id: "risks", title: "Risks & red flags", blocks: [
      { t: "flags", red: [
        "Revenue growth lagging the order book (execution delays).",
        "Dependence on imported critical parts (engines).",
        "Valuations far above earnings growth.",
        "Order-book concentration in one programme.",
        "Policy changes or budget cuts.",
        "Working capital rising (payments delayed)."
      ], green: [
        "Large, diversified order book.",
        "Steady execution and stable margins.",
        "Growing exports.",
        "Net cash and advances.",
        "Own technology / design capability."
      ] }
    ] },
    { id: "check", title: "Checklist: how a pro analyses a defence company", blocks: [
      { t: "checklist", items: [
        "**Order book:** size, programmes, delivery schedule.",
        "**Pipeline:** AoNs approved, likely contracts.",
        "**Execution:** revenue vs guidance; supply chain bottlenecks.",
        "**Margins:** nomination vs competitive orders.",
        "**Cash & advances.**",
        "**Exports & diversification.**",
        "**Valuation:** P/E vs growth; order book vs market cap."
      ] }
    ] },
    { id: "companies", title: "Real Indian examples", blocks: [
      { t: "p", x: "Listed defence companies from the Nifty 500. Numbers from your Screener.in export." },
      { t: "companies", tickers: ["HAL", "BEL", "MAZDOCK", "BDL", "COCHINSHIP", "GRSE", "BEML", "SOLARINDS", "DATAPATTNS", "ZENTEC", "MTARTECH", "BHARATFORG", "LT"], cols: ["mcap", "pe", "sg", "pg", "roce", "price6m"] }
    ] },
    { id: "track", title: "Where to track the sector", blocks: [
      { t: "track", items: [
        { w: "Defence budget", f: "Union Budget (February)", o: "Yearly", why: "Capital outlay." },
        { w: "DAC approvals (AoN)", f: "PIB / Ministry of Defence press releases", o: "Any time", why: "Future orders." },
        { w: "Contracts & orders", f: "Company exchange filings", o: "Any time", why: "Order inflow." },
        { w: "Production & exports", f: "Ministry of Defence data", o: "Yearly", why: "Sector growth." },
        { w: "Company results", f: "Quarterly results", o: "Quarterly", why: "Execution and margins." }
      ] }
    ] },
    { id: "words", title: "Words to know", blocks: [
      { t: "terms", items: [
        ["DPSU", "Defence Public Sector Undertaking."],
        ["DRDO", "Defence Research and Development Organisation."],
        ["DAC / AoN", "Defence Acquisition Council / Acceptance of Necessity (first approval)."],
        ["DAP", "Defence Acquisition Procedure."],
        ["IDDM", "Indigenously Designed, Developed and Manufactured."],
        ["Indigenisation list", "Items that must be bought from Indian makers."],
        ["Offsets", "Foreign seller investing back into India as part of a deal."],
        ["Order book", "Unexecuted contracts."]
      ] }
    ] },
    { id: "quiz", title: "Quiz", blocks: [
      { t: "quiz", items: [
        { q: "Who is the main customer for Indian defence companies?", a: ["Retail buyers", "Ministry of Defence", "Banks", "Foreign tourists"], c: 1, w: "Exports are growing but still smaller." },
        { q: "What was India's defence production in FY26?", a: ["About ₹17,800 crore", "About ₹1.78 lakh crore", "About ₹17.8 lakh crore", "About ₹178 crore"], c: 1, w: "A record, up 15.6%." },
        { q: "Why are defence revenues lumpy?", a: ["Random accounting", "Big contracts are signed rarely and executed over years", "Taxes change monthly", "Prices are daily"], c: 1, w: "One deal can double an order book." },
        { q: "Main risk for a defence stock at very high P/E?", a: ["Too many orders", "Execution delays making growth slower than priced in", "Rising exports", "Large cash"], c: 1, w: "Expectations can run ahead of delivery." },
        { q: "What does 'AoN' mean?", a: ["A tax", "Acceptance of Necessity — first approval for a purchase", "A missile name", "An export licence"], c: 1, w: "A step before contracts." },
        { q: "How much did defence exports grow in FY26?", a: ["About 6%", "About 62.6%", "About 600%", "They fell"], c: 1, w: "To ₹38,424 crore." }
      ] }
    ] }
  ]
};
