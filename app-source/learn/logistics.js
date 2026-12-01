/* Learn > Sectors > Logistics & Transport. {key} = source chip. */
module.exports = {
  id: "logistics", name: "Logistics & Transport", icon: "routes", chain: "transport",
  tagline: "Logistics companies move goods and people — by road, rail, sea and air — and run the ports, warehouses and airports in between. They grow with trade and consumption; the winners own scarce assets (ports, airports) or run networks with very low cost per shipment.",
  sources: {
    ncaer: { n: "The Policy Edge — official logistics cost 7.97% of GDP (NCAER/DPIIT)", u: "https://www.policyedge.in/p/india-releases-first-official-estimate-of-logistics-costs-at-797-of-gdp", d: "Sep 2025" },
    ncaerr: { n: "NCAER — logistics cost study report", u: "https://ncaer.org/wp-content/uploads/2025/09/NCAER_Logistic_Study_Report_Sept2025.pdf", d: "Sep 2025" },
    ports: { n: "News On Air — major ports record 915 million tonnes in FY26", u: "https://www.newsonair.gov.in/indias-major-ports-record-915-million-tonnes-cargo-in-financial-year-2025-26", d: "5 Apr 2026" },
    qc: { n: "Finnovate — quick commerce India 2026", u: "https://www.finnovate.in/learn/blog/quick-commerce-india-2026-beyond-10-minute-delivery", d: "Sep 2026", ap: true },
    brent: { n: "The Nation — oil falls as Middle East exports recover", u: "https://www.nationthailand.com/news/40073582", d: "16 Nov 2026" }
  },
  sections: [
    { id: "big", title: "The big picture", blocks: [
      { t: "p", x: "Every product in India travels: from factory to port, warehouse to shop, farm to city. Logistics includes **trucking, railways, shipping, ports, airports, airlines, courier/express, warehousing and container depots**. Lower logistics costs make the whole economy more competitive." },
      { t: "kpis", items: [
        { v: "7.97%", l: "India's logistics cost as % of GDP (2023-24, official estimate)", s: "ncaer" },
        { v: "915 MT", l: "Cargo handled by major ports, FY26 (record)", s: "ports" }
      ] },
      { t: "note", x: "One-line summary: **logistics = volume × price per unit − cost per unit.** Asset owners with monopoly-like positions (ports, airports) earn steady returns; asset-light networks win on scale and technology." }
    ] },
    { id: "types", title: "Types of logistics businesses", blocks: [
      { t: "players", groups: [
        { g: "Infrastructure owners", items: [
          { n: "Ports", d: "Adani Ports (largest private), JSW Infrastructure — earn per tonne handled; long concessions." },
          { n: "Airports", d: "GMR Airports, Adani (unlisted arm) — regulated aero charges + non-aero (retail, parking, real estate)." },
          { n: "Container depots & rail", d: "CONCOR (container trains, depots), private container train operators." }
        ] },
        { g: "Operators", items: [
          { n: "Airlines", d: "IndiGo — huge share of Indian flying; fuel and the rupee are big costs." },
          { n: "Shipping", d: "Shipping Corporation, Great Eastern — freight rates swing wildly." },
          { n: "Express & e-commerce logistics", d: "Delhivery, Blue Dart — parcels; depend on e-commerce volume and network density." },
          { n: "Third-party logistics (3PL) & warehousing", d: "Contract logistics for companies; warehousing parks." },
          { n: "Trucking", d: "Highly fragmented; few listed players (TCI, VRL)." }
        ] },
        { g: "Travel & hospitality links", items: [
          { n: "IRCTC", d: "Railway catering and online ticketing monopoly." },
          { n: "Liquid & gas logistics", d: "Aegis — LPG/chemical terminals." }
        ] }
      ] }
    ] },
    { id: "players", title: "Who is involved", blocks: [
      { t: "players", groups: [
        { g: "Customers", items: [
          { n: "Exporters & importers", d: "Container and bulk cargo through ports." },
          { n: "E-commerce & quick commerce", d: "Parcels and dark-store supply; quick commerce GMV about $13 bn in FY26 {qc}." },
          { n: "Manufacturers & FMCG", d: "Contract logistics and warehousing." },
          { n: "Travellers", d: "Airlines, airports, railway services." }
        ] },
        { g: "Rule makers", items: [
          { n: "Ministries (Ports, Civil Aviation, Railways, Road Transport)", d: "Concessions, tariffs, infrastructure spending." },
          { n: "AERA / DGCA", d: "Airport charges; aviation safety." },
          { n: "PM Gati Shakti & National Logistics Policy", d: "Plans to cut logistics costs." }
        ] }
      ] }
    ] },
    { id: "money", title: "How the money flows", blocks: [
      { t: "flow", steps: [
        { h: "Build or lease network", d: "Ports/airports: heavy capex; networks: hubs, trucks, tech." },
        { h: "Win volume", d: "Contracts, shipping lines, airlines, e-commerce clients." },
        { h: "Charge per unit", d: "Per tonne, per container, per parcel, per passenger." },
        { h: "Pay variable costs", d: "Fuel, tolls, labour, leases." },
        { h: "Utilisation decides profit", d: "Fuller networks = lower cost per unit." }
      ] },
      { t: "p", x: "**Network effects:** an express network with more parcels can route more efficiently and lower cost per parcel — so scale leaders gain margin as they grow." },
      { t: "p", x: "**Fuel:** for airlines and trucking, fuel is a huge cost; lower crude (as in November 2026 {brent}) helps margins." }
    ] },
    { id: "numbers", title: "Numbers that matter", blocks: [
      { t: "metrics", items: [
        { n: "Volume growth", f: "Tonnes, TEUs, parcels, passengers", g: "Above market", w: "Share gains." },
        { n: "Realisation per unit", f: "Revenue ÷ volume", g: "Stable / rising", w: "Pricing power." },
        { n: "EBITDA per unit / margin", f: "EBITDA ÷ volume or revenue", g: "Rising", w: "Operating leverage." },
        { n: "Capacity utilisation", f: "Volume ÷ capacity", g: "High", w: "Ports, airports, networks." },
        { n: "Airline metrics", f: "Load factor, yield (fare/km), cost per seat-km (CASK)", g: "High load, low CASK", w: "Airline profitability." },
        { n: "Concession life (ports/airports)", f: "Years remaining", g: "Long", w: "Value of the asset." },
        { n: "Net debt ÷ EBITDA", f: "Leverage", g: "Manageable", w: "Infrastructure is capital-heavy." }
      ] }
    ] },
    { id: "value", title: "How to value logistics companies", blocks: [
      { t: "checklist", items: [
        "**Ports & airports:** EV/EBITDA and DCF over concession life; regulated tariff risk.",
        "**Airlines:** EV/EBITDAR (includes lease rentals); cyclical.",
        "**Express/e-commerce logistics:** EV/sales until margins stabilise, then EV/EBITDA.",
        "**Monopolies (IRCTC, CONCOR):** P/E with policy risk discount."
      ] }
    ] },
    { id: "moves", title: "What moves the stocks", blocks: [
      { t: "list", items: [
        "**Trade volumes:** exports/imports, global trade, port cargo {ports}.",
        "**Fuel prices** for airlines and truckers.",
        "**Policy:** logistics policy, rail freight corridors, port concessions, airport tariff orders.",
        "**E-commerce growth** and quick commerce.",
        "**Global shipping disruptions** (Red Sea, Hormuz) — raise freight rates, help shippers, hurt traders.",
        "**Travel demand:** air passenger traffic."
      ] }
    ] },
    { id: "rules", title: "Rules & regulators", blocks: [
      { t: "list", items: [
        "**National Logistics Policy & PM Gati Shakti** — measured logistics cost at 7.97% of GDP for 2023-24 {ncaerr}.",
        "**Port concessions** (major ports authority rules; private terminals).",
        "**AERA** sets airport charges; **DGCA** regulates airlines.",
        "**Rail freight policy**, dedicated freight corridors.",
        "**GST & e-way bills** made interstate trucking faster."
      ] }
    ] },
    { id: "cases", title: "Real case studies", blocks: [
      { t: "cases", items: [
        { y: "FY26", h: "Record port cargo", d: "Major ports handled a record 915 million tonnes in FY26, beating the 904 MT target {ports}.", l: "Port volumes are a real-time pulse of trade; private ports gaining share is a long-term trend." },
        { y: "Sep 2025", h: "India measures logistics cost properly", d: "The first official estimate put logistics cost at 7.97% of GDP, far below older 13–14% figures from partial studies {ncaer}.", l: "Always check the methodology behind a widely repeated number." }
      ] }
    ] },
    { id: "risks", title: "Risks & red flags", blocks: [
      { t: "flags", red: [
        "Volumes falling with global trade slowdowns.",
        "Fuel price spikes (airlines, trucking).",
        "Regulatory tariff cuts (airports, ports).",
        "Heavy debt for new terminals/airports.",
        "Client concentration in e-commerce logistics.",
        "Price wars in express parcels."
      ], green: [
        "Monopoly-like assets with long concessions.",
        "Rising utilisation and EBITDA per unit.",
        "Diversified cargo/customer mix.",
        "Network scale advantages.",
        "Low debt and strong cash flow."
      ] }
    ] },
    { id: "check", title: "Checklist: how a pro analyses a logistics company", blocks: [
      { t: "checklist", items: [
        "**Asset type:** owner (ports/airports) or operator (airline, express).",
        "**Volumes & market share** trends.",
        "**Pricing:** regulated or market-based; realisation trend.",
        "**Costs:** fuel, leases, labour; cost per unit.",
        "**Capex & debt:** expansion plans and funding.",
        "**Policy exposure:** concessions, tariff orders.",
        "**Valuation:** EV/EBITDA, DCF over concession life."
      ] }
    ] },
    { id: "companies", title: "Real Indian examples", blocks: [
      { t: "p", x: "Listed logistics and transport companies from the Nifty 500. Numbers from your Screener.in export." },
      { t: "companies", tickers: ["ADANIPORTS", "JSWINFRA", "GMRAIRPORT", "INDIGO", "CONCOR", "DELHIVERY", "IRCTC", "SCI", "GESHIP", "AEGISLOG", "AEGISVOPAK", "TBOTEK"], cols: ["mcap", "pe", "sg", "pg", "roce", "price6m"] }
    ] },
    { id: "track", title: "Where to track the sector", blocks: [
      { t: "track", items: [
        { w: "Port cargo", f: "Ministry of Ports monthly data; company volumes", o: "Monthly", why: "Trade pulse." },
        { w: "Air traffic", f: "DGCA monthly passenger data", o: "Monthly", why: "Airline & airport demand." },
        { w: "Rail freight", f: "Indian Railways loading data", o: "Monthly", why: "Bulk & container trends." },
        { w: "E-way bills & GST", f: "GSTN data", o: "Monthly", why: "Goods movement within India." },
        { w: "Fuel prices", f: "ATF and diesel prices", o: "Monthly", why: "Cost pressure." }
      ] }
    ] },
    { id: "words", title: "Words to know", blocks: [
      { t: "terms", items: [
        ["TEU", "Twenty-foot equivalent unit — container size measure."],
        ["Concession", "Right granted by government to run a port/airport for years."],
        ["Aero / non-aero revenue", "Airport charges / retail, parking, real estate income."],
        ["Load factor", "Share of airline seats filled."],
        ["CASK / RASK", "Cost / revenue per available seat-kilometre."],
        ["3PL", "Third-party logistics."],
        ["E-way bill", "Electronic permit for moving goods."],
        ["DFC", "Dedicated Freight Corridor — freight-only rail lines."]
      ] }
    ] },
    { id: "quiz", title: "Quiz", blocks: [
      { t: "quiz", items: [
        { q: "What is India's official logistics cost estimate (2023-24)?", a: ["About 2% of GDP", "About 7.97% of GDP", "About 14% of GDP", "About 30% of GDP"], c: 1, w: "Lower than older partial estimates." },
        { q: "Why do ports and airports earn steady returns?", a: ["No costs", "Monopoly-like assets under long concessions", "Government pays all costs", "Fuel is free"], c: 1, w: "Scarce assets with pricing frameworks." },
        { q: "Key airline profit drivers?", a: ["Load factor, fares and fuel cost", "Number of pilots only", "Airport shops", "Dividends"], c: 0, w: "Fuel and the rupee matter a lot." },
        { q: "Why do express networks get more profitable as they grow?", a: ["Higher taxes", "Network density lowers cost per parcel", "Fewer customers", "Government subsidies"], c: 1, w: "Operating leverage in networks." },
        { q: "How many tonnes did major ports handle in FY26?", a: ["About 91 MT", "About 915 MT", "About 9,150 MT", "About 9 MT"], c: 1, w: "A record, above target." }
      ] }
    ] }
  ]
};
