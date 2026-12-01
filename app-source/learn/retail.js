/* Learn > Sectors > Retail & Consumer durables. {key} = source chip. */
module.exports = {
  id: "retail", name: "Retail & Consumer durables", icon: "cart", chain: "consumer",
  tagline: "Retailers sell other people's (or their own) products through stores and apps; consumer-durable makers sell big-ticket items like ACs, fans, TVs and appliances. Both live on India's rising incomes — and both are judged by growth in the same stores, margins and how fast they turn stock into cash.",
  sources: {
    trent: { n: "Free Press Journal — Trent FY26 revenue ₹19,701 cr, stores", u: "https://www.freepressjournal.in/business/trent-reports-19701-crore-fy26-revenue-with-18-growth-expands-store-network", d: "2026" },
    qc: { n: "Finnovate — quick commerce India 2026 (Redseer estimates)", u: "https://www.finnovate.in/learn/blog/quick-commerce-india-2026-beyond-10-minute-delivery", d: "Sep 2026", ap: true },
    qcshare: { n: "Fynd — what Instamart's share drop reveals", u: "https://www.fynd.com/blog/what-instamarts-market-share-drop-reveals-about-quick-commerce", d: "Jun 2026", ap: true },
    bain: { n: "Bain & Company — How India Shops Online 2026", u: "https://www.bain.com/insights/how-india-shops-online-2026/", d: "2026" },
    gstpib: { n: "PIB — GST 2.0 factsheet", u: "https://www.pib.gov.in/FactsheetDetails.aspx?Id=149276", d: "Sep 2025" },
    niq: { n: "The Pioneer — NielsenIQ: e-commerce 7% of FMCG sales", u: "https://dailypioneer.com/news/fmcg-growth-moderates-in-june-quarter-nielseniq", d: "2026", ap: true }
  },
  sections: [
    { id: "big", title: "The big picture", blocks: [
      { t: "p", x: "India's shopping is moving from small unorganised shops to **organised chains, malls and apps**. Retailers that build trusted formats and expand stores profitably have created some of India's biggest wealth stories; others burned cash chasing growth." },
      { t: "p", x: "**Consumer durables** (ACs, refrigerators, washing machines, fans, TVs, wires) grow as homes get electricity, incomes rise and summers get hotter. Many are now also **manufactured in India** under government incentive schemes (EMS companies like Dixon, Amber)." },
      { t: "kpis", items: [
        { v: "₹19,701 cr", l: "Trent revenue FY26, +18% (Zudio, Westside)", s: "trent" },
        { v: "1,286", l: "Trent stores (963 Zudio, 300 Westside), Mar 2026", s: "trent" },
        { v: "~$13 bn", l: "Quick-commerce GMV FY26 (Redseer estimate)", s: "qc" },
        { v: "7%", l: "E-commerce share of FMCG sales, mid-2026", s: "niq" }
      ] },
      { t: "note", x: "One-line summary: **retail is a game of formats and execution.** Watch same-store growth, store economics and inventory; durables follow summers, housing and interest rates." }
    ] },
    { id: "types", title: "Types of businesses", blocks: [
      { t: "players", groups: [
        { g: "Retail formats", items: [
          { n: "Value grocery & general merchandise", d: "DMart (Avenue Supermarts) — low prices, owned stores, very low costs." },
          { n: "Value & mid fashion", d: "Trent (Zudio, Westside), Vishal Mega Mart, V-Mart — private labels, fast store expansion." },
          { n: "Specialty retail", d: "Jewellery (Titan's Tanishq, Kalyan), eyewear (Lenskart), footwear (Bata, Metro), kids (FirstCry), beauty (Nykaa)." },
          { n: "E-commerce & quick commerce", d: "Eternal (Zomato, Blinkit), Swiggy (Instamart), Meesho, Nykaa — growth first, profits later; burn cash on dark stores." },
          { n: "Restaurants (QSR)", d: "Jubilant (Domino's), Devyani (KFC, Pizza Hut) — same-store sales critical." }
        ] },
        { g: "Consumer durables", items: [
          { n: "Cooling (ACs, fans, coolers)", d: "Voltas, Blue Star, Havells (Lloyd), Crompton — very seasonal; hot summers boost sales." },
          { n: "Kitchen & home appliances", d: "Whirlpool, LG Electronics India, Havells, Crompton." },
          { n: "Electronics manufacturing (EMS)", d: "Dixon, Amber, PG Electroplast, Kaynes — make for brands; low margins, high growth." },
          { n: "Wires & electricals", d: "Polycab, KEI, Havells, Finolex (see Wires chain)." }
        ] }
      ] }
    ] },
    { id: "players", title: "Who is involved", blocks: [
      { t: "players", groups: [
        { g: "Sellers", items: [
          { n: "Organised retailers", d: "Store chains and malls; own or rent stores." },
          { n: "Marketplaces & apps", d: "Amazon, Flipkart, Meesho, quick-commerce apps; Blinkit leads quick commerce while Instamart's share fell {qcshare}." },
          { n: "Kiranas", d: "Still most of India's retail, now adding digital ordering." }
        ] },
        { g: "Suppliers", items: [
          { n: "Brands & private labels", d: "Retailers earn more on their own labels (Zudio's clothes)." },
          { n: "Manufacturers & EMS", d: "Factories in India and imports (China, Vietnam) for electronics." }
        ] },
        { g: "Around them", items: [
          { n: "Landlords & malls", d: "Rent is a big cost for store-based retailers." },
          { n: "Payment & credit", d: "UPI, cards, buy-now-pay-later and consumer finance (Bajaj Finance) drive durable sales." },
          { n: "Government", d: "GST rates (ACs and large TVs moved to 18% in 2025 {gstpib}), FDI rules on e-commerce, PLI schemes for electronics." }
        ] }
      ] }
    ] },
    { id: "money", title: "How the money flows", blocks: [
      { t: "flow", steps: [
        { h: "Open store / dark store", d: "Capex + deposits + fit-out; rent if leased." },
        { h: "Stock the shelves", d: "Inventory bought from suppliers (credit terms matter)." },
        { h: "Sell to customers", d: "Revenue per sq ft; footfall × conversion × basket size." },
        { h: "Gross margin", d: "Selling price − cost of goods (higher for private labels)." },
        { h: "− Rent, staff, power", d: "Store operating costs." },
        { h: "Store EBITDA → payback", d: "How many years to earn back the store investment." }
      ] },
      { t: "p", x: "**Same-store sales growth (SSSG / LFL)** separates real demand from growth that only comes from opening new stores. A retailer growing fast with negative SSSG is just buying growth." },
      { t: "p", x: "**Inventory turns** decide cash: grocery sells stock in days; fashion and jewellery hold it for months. Fast-turning formats can grow mostly from their own cash." }
    ] },
    { id: "numbers", title: "Numbers that matter", blocks: [
      { t: "metrics", items: [
        { n: "SSSG / LFL growth", f: "Sales growth in stores open over a year", g: "Positive, above inflation", w: "Real demand." },
        { n: "Revenue per sq ft", f: "Sales ÷ retail area", g: "Rising", w: "Store productivity." },
        { n: "Store additions & payback", f: "New stores; years to recover investment", g: "Fast payback", w: "Quality of expansion." },
        { n: "Gross margin", f: "(Sales − COGS) ÷ sales", g: "Stable / rising", w: "Private-label mix and discounting." },
        { n: "EBITDA margin (pre/post rent)", f: "EBITDA ÷ sales (Ind-AS 116 changes rent accounting)", g: "Stable", w: "Compare pre-Ind AS figures across companies." },
        { n: "Inventory days", f: "Inventory ÷ COGS × 365", g: "Low for format", w: "Cash and markdown risk." },
        { n: "GMV, take rate, contribution margin (online)", f: "Value sold; revenue ÷ GMV; profit per order", g: "Contribution positive", w: "Path to profit for apps." },
        { n: "Seasonal volumes (durables)", f: "Summer quarter sales", g: "Strong summers", w: "AC/fan makers earn much of their profit in Mar–Jun." },
        { n: "Import dependence (durables)", f: "Share of components imported", g: "Falling", w: "Currency and tariff risk." }
      ] }
    ] },
    { id: "value", title: "How to value these companies", blocks: [
      { t: "checklist", items: [
        "**Store-based retailers:** EV/EBITDA and P/E vs growth runway (how many more stores possible) and SSSG.",
        "**Long runway premium:** proven formats with fast payback (DMart, Zudio) earned very high multiples — they fall hard when growth slows.",
        "**Online platforms:** EV/GMV or EV/sales until profits stabilise; then EV/EBITDA. Check cash burn and funding.",
        "**Durables:** P/E on normalised (average-summer) earnings; market share in ACs/fans; margins vs commodity (copper, aluminium, steel).",
        "**EMS:** P/E with caution — high growth, low margins, customer concentration."
      ] }
    ] },
    { id: "moves", title: "What moves the stocks", blocks: [
      { t: "list", items: [
        "**Consumer spending & income growth;** tax cuts help discretionary spending.",
        "**GST changes** — ACs and large TVs moved from 28% to 18% in September 2025 {gstpib}.",
        "**Weather** — hot summers boost AC, fan and cold drink sales; mild summers leave stock unsold.",
        "**Quick commerce competition** — fast-growing apps take share; Instamart's share fell below about 21% while Blinkit and Zepto took most new demand {qcshare}.",
        "**SSSG reports** in quarterly updates — slowdowns hit high-valuation retailers sharply.",
        "**Online retail growth** — Bain expects India's e-retail to keep growing strongly toward 2030 {bain}."
      ] }
    ] },
    { id: "rules", title: "Rules & regulators", blocks: [
      { t: "list", items: [
        "**GST rates** by product category {gstpib}.",
        "**FDI rules:** foreign-owned e-commerce marketplaces cannot hold inventory and sell directly (marketplace model).",
        "**PLI & BIS rules** for electronics and appliances: incentives for local making; quality certification limits cheap imports.",
        "**Shops & establishment laws, rent laws** (state-level).",
        "**Consumer protection & e-commerce rules** (fake reviews, dark patterns, returns)."
      ] }
    ] },
    { id: "cases", title: "Real case studies", blocks: [
      { t: "cases", items: [
        { y: "FY26", h: "Zudio's value-fashion engine", d: "Trent grew revenue 18% to ₹19,701 crore and added 198 Zudio stores in the year, reaching 963 Zudio stores {trent}.", l: "A low-price format with private labels and fast store payback can scale very quickly — but the stock is priced for it, so any slowdown hurts." },
        { y: "2024–2026", h: "Quick-commerce land grab", d: "Quick-commerce GMV reached about $13 billion in FY26 {qc}; Blinkit and Zepto took most new demand while Instamart's share fell {qcshare}.", l: "In platform wars, the leader with the best economics per order usually wins; laggards lose share even while growing." },
        { y: "Sep 2025", h: "GST cut on ACs and TVs", d: "ACs and large TVs moved from 28% to 18% GST {gstpib}, making them cheaper just after summer.", l: "Tax changes can pull demand forward or delay purchases — read seasonality and policy together." }
      ] }
    ] },
    { id: "risks", title: "Risks & red flags", blocks: [
      { t: "flags", red: [
        "SSSG turning negative while store openings stay fast.",
        "Inventory piling up; heavy discounting.",
        "Online platforms with rising cash burn and no contribution profit.",
        "Durables makers with high inventory after a weak summer.",
        "High customer concentration (EMS).",
        "Very high valuation assuming many years of flawless growth."
      ], green: [
        "Positive SSSG and fast store payback.",
        "Rising private-label share and stable gross margins.",
        "Low inventory days for the format.",
        "Durables brands gaining share across seasons.",
        "Funded growth from internal cash."
      ] }
    ] },
    { id: "check", title: "Checklist: how a pro analyses a retailer or durables maker", blocks: [
      { t: "checklist", items: [
        "**Format economics:** store size, capex per store, revenue/sq ft, payback.",
        "**Growth split:** new stores vs SSSG.",
        "**Margins:** gross margin, private labels, discounting.",
        "**Inventory & cash:** inventory days, working capital, cash flow after capex.",
        "**Competition:** online vs offline, quick commerce, new entrants.",
        "**Durables:** seasonality, market share, import dependence, commodity costs.",
        "**Management execution:** history of expansion without losses.",
        "**Valuation:** EV/EBITDA, P/E vs runway; EV/GMV for platforms."
      ] }
    ] },
    { id: "companies", title: "Real Indian examples", blocks: [
      { t: "p", x: "Listed retailers, platforms and consumer-durable makers from the Nifty 500. Numbers from your Screener.in export." },
      { t: "companies", tickers: ["DMART", "TRENT", "VMM", "TITAN", "KALYANKJIL", "ETERNAL", "SWIGGY", "NYKAA", "MEESHO", "FIRSTCRY", "LENSKART", "PAGEIND", "BATAINDIA", "DEVYANI", "HAVELLS", "VOLTAS", "BLUESTARCO", "CROMPTON", "WHIRLPOOL", "LGEINDIA", "DIXON", "AMBER", "PGEL"], cols: ["mcap", "pe", "sg", "pg", "roce", "price6m"] }
    ] },
    { id: "track", title: "Where to track the sector", blocks: [
      { t: "track", items: [
        { w: "Quarterly business updates", f: "Company updates (DMart, Trent, Titan publish early)", o: "Quarterly", why: "Revenue growth, store adds before full results." },
        { w: "SSSG & margins", f: "Quarterly results", o: "Quarterly", why: "Real demand and profitability." },
        { w: "Quick-commerce data", f: "Industry reports (Redseer, Bain), company filings", o: "Quarterly / yearly", why: "Channel shift." },
        { w: "Weather", f: "IMD heatwave & monsoon forecasts", o: "Weekly in season", why: "Durables demand." },
        { w: "Consumer sentiment", f: "RBI consumer confidence survey", o: "Every two months", why: "Discretionary spending mood." }
      ] }
    ] },
    { id: "words", title: "Words to know", blocks: [
      { t: "terms", items: [
        ["SSSG / LFL", "Same-store / like-for-like sales growth."],
        ["GMV", "Gross Merchandise Value — total value of goods sold on a platform."],
        ["Take rate", "Platform revenue as % of GMV."],
        ["Dark store", "Warehouse-style store used only for online orders."],
        ["Private label", "Retailer's own brand."],
        ["Inventory turns", "How many times stock is sold and replaced in a year."],
        ["Payback", "Years to recover a store's investment."],
        ["Ind AS 116", "Accounting rule that moves rent into depreciation and interest."],
        ["EMS", "Electronics Manufacturing Services — contract makers for brands."],
        ["Contribution margin", "Profit per order after direct costs."]
      ] }
    ] },
    { id: "quiz", title: "Quiz", blocks: [
      { t: "quiz", items: [
        { q: "Why is SSSG important for a retailer?", a: ["It shows tax paid", "It shows demand in existing stores, separate from new-store growth", "It counts employees", "It is the share price"], c: 1, w: "Growth only from new stores can hide weak demand." },
        { q: "Which business turns stock into cash fastest?", a: ["Jewellery", "Grocery", "Furniture", "Luxury watches"], c: 1, w: "Grocery sells inventory in days." },
        { q: "What usually lifts AC makers' sales most?", a: ["Cold winters", "Hot summers", "Higher repo rates", "Gold prices"], c: 1, w: "Cooling products are seasonal." },
        { q: "How are loss-making online platforms often valued?", a: ["P/B", "EV/GMV or EV/sales until profits stabilise", "Dividend yield", "Not at all"], c: 1, w: "Then shift to EV/EBITDA as profits arrive." },
        { q: "Why do retailers like private labels?", a: ["Lower quality", "Higher gross margin and control", "Government rule", "No inventory"], c: 1, w: "They keep the brand margin." },
        { q: "What happened to GST on ACs in September 2025?", a: ["Raised to 40%", "Cut from 28% to 18%", "Removed", "Unchanged"], c: 1, w: "Part of GST 2.0." },
        { q: "A red flag for a fast-growing retailer is…", a: ["Positive SSSG", "Negative SSSG while store openings stay fast", "Low inventory", "Fast payback"], c: 1, w: "It means new stores are hiding weak demand." },
        { q: "What is a dark store?", a: ["A closed shop", "A warehouse-style store used only for online orders", "A store without lights", "A pawn shop"], c: 1, w: "Quick-commerce apps run thousands of them." }
      ] }
    ] }
  ]
};
