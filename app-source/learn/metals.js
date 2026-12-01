/* Learn > Sectors > Metals & Mining. {key} = source chip. */
module.exports = {
  id: "metals", name: "Metals & Mining", icon: "factory", chain: "steel",
  tagline: "Miners dig ore, coal and minerals; metal companies turn them into steel, aluminium, zinc and copper. Prices are set by world markets — especially China — so profits swing hugely through the cycle. The low-cost producer survives the bad years.",
  sources: {
    steel26: { n: "Mysteel — India steel output +10.7% in FY26 (JPC)", u: "https://www.mysteel.net/news/5119663-indias-steel-production-rises-107-y-o-y-in-fy26-jpc", d: "Apr 2026" },
    sg: { n: "Business Standard — China's steel cuts & safeguard duty", u: "https://www.business-standard.com/markets/news/china-s-steel-cuts-safeguard-duty-boost-outlook-for-indian-steel-sector-125090301533_1.html", d: "Sep 2025" },
    bigmint: { n: "BigMint — how the Indian steel industry performed in FY26", u: "https://www.bigmint.co/insights/detail/how-did-indian-steel-industry-perform-in-fy26-736798", d: "2026", ap: true },
    china: { n: "Business Standard — steelmakers eye FY26, China clouds", u: "https://www.business-standard.com/amp/industry/news/indian-steelmakers-eye-better-harvest-in-fy26-but-china-storm-cloud-gathers-125060100421_1.html", d: "Jun 2025" },
    cu: { n: "TradingView — COMEX copper", u: "https://www.tradingview.com/symbols/COMEX-HG1!/", d: "27 Nov 2026" },
    gold: { n: "TradingView — Gold", u: "https://www.tradingview.com/symbols/TVC-GOLD/", d: "27 Nov 2026" }
  },
  sections: [
    { id: "big", title: "The big picture", blocks: [
      { t: "p", x: "Metals are the skeleton of the economy — steel for buildings, bridges, cars and machines; aluminium for power lines, packaging and vehicles; copper for wires and EVs; zinc for galvanising steel. India's infrastructure and manufacturing boom makes it one of the few big markets where steel demand is still growing fast." },
      { t: "kpis", items: [
        { v: "168.4 mt", l: "India crude steel output, FY26 (+10.7%)", s: "steel26" },
        { v: "12%", l: "Provisional safeguard duty on steel imports (Apr 2025)", s: "sg" },
        { v: "−15%", l: "Copper price change in the month to 27 Nov 2026", s: "cu" }
      ] },
      { t: "note", x: "One-line summary: **metals are price-takers in a global cycle.** Buy low-cost producers, watch China, and never value them on peak-year profits." }
    ] },
    { id: "types", title: "Types of metals businesses", blocks: [
      { t: "players", groups: [
        { g: "Ferrous (steel)", items: [
          { n: "Integrated steel (blast furnace)", d: "Ore + coking coal → steel. Tata Steel, JSW Steel, SAIL, Jindal Steel. Large, capital-heavy." },
          { n: "Secondary / DRI / electric furnace", d: "Scrap or sponge iron → steel. Smaller, flexible; power and scrap costs matter." },
          { n: "Stainless & special steel", d: "Jindal Stainless — higher value, nickel-price linked." },
          { n: "Pipes & downstream", d: "APL Apollo, Welspun, Jindal Saw — convert steel into products; spread business." }
        ] },
        { g: "Non-ferrous", items: [
          { n: "Aluminium", d: "Hindalco, Vedanta, NALCO — power-intensive; captive coal and alumina give cost advantage." },
          { n: "Zinc, lead, silver", d: "Hindustan Zinc — very low-cost mines; silver adds profits." },
          { n: "Copper", d: "Hindalco (smelting), Hindustan Copper (mining) — smelters earn processing fees, miners earn the price." }
        ] },
        { g: "Mining", items: [
          { n: "Iron ore", d: "NMDC — sells ore to steelmakers; prices follow world and domestic steel." },
          { n: "Coal", d: "Coal India — near-monopoly; price-regulated; power demand driven." },
          { n: "Other minerals", d: "Manganese, bauxite, rare earths (see Rare Earths chain)." }
        ] }
      ] }
    ] },
    { id: "players", title: "Who is involved", blocks: [
      { t: "players", groups: [
        { g: "Producers", items: [
          { n: "Private majors", d: "Tata Steel, JSW Steel, Jindal Steel, Hindalco, Vedanta." },
          { n: "PSUs", d: "SAIL, NMDC, NALCO, Coal India, Hindustan Copper." }
        ] },
        { g: "Global forces", items: [
          { n: "China", d: "Makes over half the world's steel; when its property market is weak, it exports cheap steel and pushes world prices down {china}." },
          { n: "London Metal Exchange (LME)", d: "Sets global prices for aluminium, copper, zinc." },
          { n: "Australia, Brazil", d: "Main exporters of iron ore and coking coal." }
        ] },
        { g: "Buyers & rules", items: [
          { n: "Construction, infra, autos, appliances, power", d: "Main demand sources." },
          { n: "Government", d: "Import duties (safeguard duty {sg}), mining auctions and royalties, export duties." }
        ] }
      ] }
    ] },
    { id: "money", title: "How the money flows", blocks: [
      { t: "flow", steps: [
        { h: "Mine or buy raw materials", d: "Iron ore, coking coal, bauxite, power." },
        { h: "Smelt & refine", d: "Energy-intensive; scale lowers cost per tonne." },
        { h: "Sell at market price", d: "Domestic price linked to import parity and global prices." },
        { h: "Spread", d: "Selling price − raw material cost per tonne." },
        { h: "EBITDA per tonne", d: "The key profit measure." },
        { h: "Capex & debt", d: "Big expansions are often debt-funded; timing decides returns." }
      ] },
      { t: "p", x: "**Cost curve thinking:** in a downturn, prices fall to the cost of the marginal (high-cost) producer. Low-cost producers (own mines, captive power, modern plants) still earn money; high-cost ones lose. That's why **position on the cost curve** matters more than size." },
      { t: "p", x: "**Integration:** companies owning their own iron ore or coal are protected when raw materials spike. Those buying raw materials get squeezed." }
    ] },
    { id: "numbers", title: "Numbers that matter", blocks: [
      { t: "metrics", items: [
        { n: "EBITDA per tonne", f: "EBITDA ÷ tonnes sold", g: "High through the cycle", w: "Core profitability." },
        { n: "Realisation per tonne", f: "Revenue ÷ tonnes", g: "Follows prices", w: "Price trend." },
        { n: "Cost per tonne", f: "Total cost ÷ tonnes", g: "Low, falling", w: "Position on cost curve." },
        { n: "Volumes & capacity utilisation", f: "Tonnes sold; output ÷ capacity", g: "High", w: "Operating leverage." },
        { n: "Raw material security", f: "% of ore/coal from own mines", g: "Higher", w: "Protection in spikes." },
        { n: "Net debt ÷ EBITDA", f: "Leverage", g: "Low at peak", w: "Survival in downturns." },
        { n: "Spot vs contract prices", f: "Domestic HRC, LME prices", g: "—", w: "Leading indicator for next quarter's profit." }
      ] }
    ] },
    { id: "value", title: "How to value metals companies", blocks: [
      { t: "rules", items: [
        { n: "Buy when P/E looks high, sell when it looks low", w: "Low P/E = cheap.", b: "At the top of the cycle, profits are huge so P/E looks tiny — just before prices fall. At the bottom, profits vanish and P/E looks high — often the best time to buy." }
      ] },
      { t: "checklist", items: [
        "**EV/EBITDA on mid-cycle EBITDA per tonne** — the standard method.",
        "**EV per tonne of capacity** vs replacement cost of building a new plant.",
        "**P/B** near cycle bottoms for steel companies.",
        "**Dividend yield** for cash-rich miners (Coal India, Hindustan Zinc, NMDC)."
      ] }
    ] },
    { id: "moves", title: "What moves metals stocks", blocks: [
      { t: "list", items: [
        "**China:** property demand, production cuts and exports set global prices {china} {sg}.",
        "**Global metal prices:** copper fell about 15% in the month to 27 November 2026 {cu}; gold fell about 20% in three months {gold}.",
        "**Indian trade protection:** a 12% provisional safeguard duty on steel imports from April 2025 helped domestic prices {sg}; imports fell in FY26 {bigmint}.",
        "**Domestic demand:** infrastructure spending, housing, autos.",
        "**Raw material costs:** coking coal, iron ore, power.",
        "**Interest rates and the dollar:** a weaker dollar usually lifts metal prices."
      ] }
    ] },
    { id: "rules", title: "Rules & regulators", blocks: [
      { t: "list", items: [
        "**Mining:** auction-based allocation of mines; royalties to states.",
        "**Trade remedies:** safeguard and anti-dumping duties via DGTR {sg}.",
        "**Export duties** on ore/steel sometimes used to control domestic prices.",
        "**Environment:** emission rules, green steel push, carbon border taxes in Europe (CBAM) affect exports.",
        "**Coal pricing:** Coal India prices influenced by government."
      ] }
    ] },
    { id: "cases", title: "Real case studies", blocks: [
      { t: "cases", items: [
        { y: "2025", h: "Safeguard duty protects Indian steel", d: "After a surge of cheap imports, India imposed a 12% provisional safeguard duty in April 2025 {sg}; finished steel imports fell in FY26 {bigmint}.", l: "Trade policy can change domestic steel prices quickly — watch DGTR recommendations." },
        { y: "FY26", h: "India keeps growing", d: "India's crude steel output rose 10.7% to 168.4 mt in FY26 {steel26}, while China's weak property market kept global prices under pressure {china}.", l: "Indian demand can be strong while global prices are weak — margins depend on both." }
      ] }
    ] },
    { id: "risks", title: "Risks & red flags", blocks: [
      { t: "flags", red: [
        "Big debt-funded expansion at the top of the cycle.",
        "Rising Chinese exports and falling global prices.",
        "No captive raw materials when ore/coal prices spike.",
        "Removal of import protection.",
        "Record margins being extrapolated by the market.",
        "Environmental/legal issues at key mines."
      ], green: [
        "Low position on the cost curve.",
        "Captive mines and power.",
        "Low debt entering a downturn.",
        "Growing value-added products share.",
        "Strong domestic demand from infrastructure."
      ] }
    ] },
    { id: "check", title: "Checklist: how a pro analyses a metals company", blocks: [
      { t: "checklist", items: [
        "**Cycle position:** global prices, China data, inventory levels.",
        "**Cost position:** cost per tonne vs peers; raw material integration.",
        "**Volumes:** capacity, utilisation, expansion timeline.",
        "**Product mix:** value-added share.",
        "**Balance sheet:** net debt ÷ EBITDA; capex plans.",
        "**Policy:** duties, royalties, environmental rules.",
        "**Valuation:** EV/EBITDA on mid-cycle; EV per tonne vs replacement cost."
      ] }
    ] },
    { id: "companies", title: "Real Indian examples", blocks: [
      { t: "p", x: "Listed metals and mining companies from the Nifty 500. Numbers from your Screener.in export." },
      { t: "companies", tickers: ["JSWSTEEL", "TATASTEEL", "JINDALSTEL", "SAIL", "HINDALCO", "VEDL", "HINDZINC", "NATIONALUM", "NMDC", "COALINDIA", "HINDCOPPER", "JSL", "APLAPOLLO", "LLOYDSME", "SHYAMMETL", "GPIL", "WELCORP", "JINDALSAW"], cols: ["mcap", "pe", "sg", "pg", "roce", "price6m"] }
    ] },
    { id: "track", title: "Where to track the sector", blocks: [
      { t: "track", items: [
        { w: "Metal prices", f: "LME (aluminium, copper, zinc), domestic HRC prices, TradingView", o: "Daily", why: "Profit outlook." },
        { w: "China data", f: "China steel output, exports, property data", o: "Monthly", why: "Global price driver." },
        { w: "India production & imports", f: "JPC / Ministry of Steel monthly reports", o: "Monthly", why: "Domestic supply/demand." },
        { w: "Trade remedies", f: "DGTR findings", o: "Any time", why: "Import duties." },
        { w: "Raw materials", f: "Iron ore, coking coal prices", o: "Weekly", why: "Cost squeeze or relief." }
      ] }
    ] },
    { id: "words", title: "Words to know", blocks: [
      { t: "terms", items: [
        ["HRC", "Hot-rolled coil — benchmark steel product price."],
        ["LME", "London Metal Exchange — sets global non-ferrous prices."],
        ["Coking coal", "Coal used to make steel in blast furnaces."],
        ["DRI / sponge iron", "Iron made without a blast furnace."],
        ["Cost curve", "Ranking of producers from cheapest to costliest."],
        ["Safeguard duty", "Temporary import tax to protect local industry."],
        ["Captive mine", "A mine owned by the user company."],
        ["EBITDA/tonne", "Profit per tonne sold."],
        ["CBAM", "EU carbon border tax on high-emission imports."]
      ] }
    ] },
    { id: "quiz", title: "Quiz", blocks: [
      { t: "quiz", items: [
        { q: "Why can a metals stock look cheapest at the worst time to buy?", a: ["Accounting errors", "At peak prices profits are huge, so P/E looks low just before the cycle turns", "Government rules", "Dividends stop"], c: 1, w: "Value on mid-cycle earnings." },
        { q: "Which matters most in a downturn?", a: ["Company size", "Position on the cost curve", "Number of offices", "Brand ads"], c: 1, w: "Low-cost producers survive." },
        { q: "Which country most influences world steel prices?", a: ["India", "China", "Japan", "Brazil"], c: 1, w: "It makes over half the world's steel." },
        { q: "What did India impose on steel imports in April 2025?", a: ["A ban", "A 12% provisional safeguard duty", "No change", "A subsidy"], c: 1, w: "To stop a surge of cheap imports." },
        { q: "Why does a captive iron-ore mine help?", a: ["It is tax-free", "Protects margins when ore prices spike", "Makes steel lighter", "Nothing"], c: 1, w: "Raw material security." },
        { q: "Key profit measure for a steel company?", a: ["Revenue per employee", "EBITDA per tonne", "Number of plants", "Dividend"], c: 1, w: "Compare across companies and cycles." },
        { q: "How much did India's crude steel output grow in FY26?", a: ["About 1%", "About 10.7%", "About 50%", "It fell"], c: 1, w: "To 168.4 million tonnes." }
      ] }
    ] }
  ]
};
