/* Learn > Sectors > FMCG. {key} = source chip. */
module.exports = {
  id: "fmcg", name: "FMCG (daily-use products)", icon: "cart", chain: "consumer",
  tagline: "FMCG companies sell small, cheap, everyday products — soap, toothpaste, biscuits, tea, noodles, detergent — to almost every Indian household, again and again. Strong brands plus deep distribution make them steady compounders, but growth depends on how many units people buy.",
  sources: {
    niqq2: { n: "The Pioneer — NielsenIQ: FMCG growth moderates in June quarter 2026", u: "https://dailypioneer.com/news/fmcg-growth-moderates-in-june-quarter-nielseniq", d: "2026", ap: true },
    niqq4: { n: "Outlook Business — NIQ Dec quarter 2025: GST transition", u: "https://www.outlookbusiness.com/industry/fmcg-growth-moderates-in-dec-quarter-as-gst-transition-impacts-pricing-and-consumption", d: "2026" },
    niqq3: { n: "Outlook Business — NIQ Sep quarter 2025: rural grows double urban", u: "https://www.outlookbusiness.com/news/rural-consumption-grows-double-than-urban-market-in-sep-quarter-nielseniq", d: "2025" },
    gst: { n: "Business Standard — GST cut to 5% on daily essentials", u: "https://www.business-standard.com/amp/economy/news/gst-rate-cut-fmcg-items-to-boost-consumption-and-demand-125090400224_1.html", d: "Sep 2025" },
    gsthul: { n: "Tribune (Nuvama) — GST 2.0 to boost FMCG; HUL portfolio", u: "https://www.tribuneindia.com/news/business/gst-2-0-to-boost-fmcg-consumption-larger-packs-items-to-get-benefit-from-price-cuts-nuvama-report", d: "Sep 2025" },
    destock: { n: "Business Standard — destocking before GST 2.0 hits Q2 sales", u: "https://www.business-standard.com/amp/companies/news/fmcg-sales-muted-gst-transition-july-september-2025-125092901083_1.html", d: "Sep 2025" },
    maggi: { n: "Business Today — Maggi back to 57% share after ban", u: "https://www.businesstoday.in/amp/latest/corporate/story/maggi-makes-a-comeback-wins-market-share-on-sustained-recovery-68477-2016-10-20", d: "Oct 2016" },
    maggi2: { n: "Zee News — Maggi ban, ₹320 crore recall", u: "https://zeenews.india.com/companies/despite-ban-maggi-back-to-winning-ways-after-a-year-nestle_1947535.html", d: "2016", ap: true }
  },
  sections: [
    { id: "big", title: "The big picture", blocks: [
      { t: "p", x: "**FMCG = Fast-Moving Consumer Goods**: products bought often, used up quickly and sold at low prices — personal care (soap, shampoo, toothpaste), home care (detergent, dishwash), foods (biscuits, noodles, tea, oil, dairy), and more." },
      { t: "p", x: "The winners own **brands people trust** and **distribution that reaches millions of small shops (kiranas)**. These two things are very hard to copy, which is why FMCG leaders earn high returns for decades." },
      { t: "kpis", items: [
        { v: "5%", l: "GST on soaps, shampoo, toothpaste & many foods from 22 Sep 2025 (was 12–18%)", s: "gst" },
        { v: "7%", l: "E-commerce share of FMCG sales in India (NIQ, mid-2026)", s: "niqq2" },
        { v: "−5%", l: "Rural FMCG volumes, Apr–Jun 2026 (NIQ)", s: "niqq2" }
      ] },
      { t: "note", x: "One-line summary: **FMCG is a slow, steady, brand-and-distribution business.** Judge it by volume growth, gross margin and how strongly it holds market share — and don't overpay for safety." }
    ] },
    { id: "types", title: "Types of FMCG businesses", blocks: [
      { t: "players", groups: [
        { g: "By category", items: [
          { n: "Personal care", d: "Soap, shampoo, skin care, oral care, hair oil. High margins; brand-led; premiumisation opportunity." },
          { n: "Home care", d: "Detergents, dishwash, cleaners. Big volumes; raw materials linked to crude oil and palm oil." },
          { n: "Packaged foods", d: "Biscuits, noodles, snacks, chocolates. Wheat, sugar, cocoa and palm-oil costs swing margins." },
          { n: "Beverages", d: "Tea, coffee, juices, soft drinks (bottlers like Varun Beverages). Weather-sensitive." },
          { n: "Staples & edible oil", d: "Flour, rice, salt, oil (Adani Wilmar/AWL). Low margins, commodity-driven." },
          { n: "Tobacco & alcohol", d: "Cigarettes (ITC, Godfrey Phillips), spirits & beer (United Spirits, Radico, UBL). Heavily taxed; strong pricing power." }
        ] },
        { g: "By company type", items: [
          { n: "MNC subsidiaries", d: "HUL, Nestle, Colgate, P&G — global brands, high royalty to parent, premium valuations." },
          { n: "Indian majors", d: "ITC, Dabur, Marico, Godrej Consumer, Britannia, Tata Consumer — strong in rural and ayurvedic/natural products." },
          { n: "D2C & new brands", d: "Online-first brands (Honasa/Mamaearth) grow fast via e-commerce and quick commerce; profits are thinner." }
        ] }
      ] }
    ] },
    { id: "players", title: "Who is involved", blocks: [
      { t: "players", groups: [
        { g: "Supply side", items: [
          { n: "Raw material suppliers", d: "Palm oil, crude-based chemicals, wheat, sugar, milk, tea, packaging (plastic, cartons)." },
          { n: "Contract manufacturers", d: "Many brands outsource part of production." }
        ] },
        { g: "Route to market", items: [
          { n: "Distributors & stockists", d: "Carry stock from company depots to shops." },
          { n: "Kiranas (general trade)", d: "Millions of small shops — still most of FMCG sales." },
          { n: "Modern trade", d: "Supermarkets like DMart, Reliance Retail." },
          { n: "E-commerce & quick commerce", d: "Blinkit, Zepto, Instamart, Amazon — fastest growing; about 7% of FMCG sales by mid-2026 {niqq2}." }
        ] },
        { g: "Around them", items: [
          { n: "Consumers", d: "Urban and rural households; rural is a large share of sales for many companies." },
          { n: "Government", d: "GST rates, food safety (FSSAI), excise on tobacco/alcohol." },
          { n: "Data providers", d: "NielsenIQ and Kantar track market shares and volumes." }
        ] }
      ] }
    ] },
    { id: "money", title: "How the money flows", blocks: [
      { t: "flow", steps: [
        { h: "Buy raw materials", d: "Commodities + packaging = cost of goods." },
        { h: "Make & brand", d: "Factories; advertising builds brand value." },
        { h: "Sell to distributors", d: "Company invoices to distributors (sales)." },
        { h: "Distributor → shops", d: "Margins at each step; trade schemes and discounts." },
        { h: "Shop → household", d: "Sold at MRP, often in small low-price packs." },
        { h: "Cash comes back fast", d: "Distributors pay quickly; little working capital needed." }
      ] },
      { t: "p", x: "**Gross margin** (sales − raw material cost) is the first number to check: it shows pricing power against commodity swings. Then **advertising (A&P)** — cutting ads boosts profit now but weakens brands later." },
      { t: "p", x: "**Volume vs price growth:** sales can grow because people buy more units (volume) or because prices went up (price). Price growth without volume growth is not healthy for long." }
    ] },
    { id: "numbers", title: "Numbers that matter", blocks: [
      { t: "metrics", items: [
        { n: "Underlying volume growth (UVG)", f: "Growth in units sold", g: "Steady mid-single digits or more", w: "The real health of demand." },
        { n: "Price/mix growth", f: "Revenue growth − volume growth", g: "Positive but not the only driver", w: "Pricing power and premiumisation." },
        { n: "Gross margin", f: "(Sales − material cost) ÷ sales", g: "High and stable", w: "Commodity sensitivity." },
        { n: "A&P spend", f: "Advertising & promotion ÷ sales", g: "Stable", w: "Investment in brands." },
        { n: "EBITDA margin", f: "EBITDA ÷ sales", g: "High (MNCs highest)", w: "Overall efficiency." },
        { n: "Market share", f: "From NielsenIQ / company", g: "Rising", w: "Winning against competition." },
        { n: "Rural vs urban growth", f: "Split of growth", g: "Both growing", w: "Rural depends on monsoon and farm income." },
        { n: "Distribution reach", f: "Direct outlets reached", g: "Rising", w: "Moat; new launches need reach." },
        { n: "ROCE / RoE", f: "Returns on capital", g: "Very high for leaders", w: "Brand + low capital needs." },
        { n: "Working capital days", f: "Inventory + receivables − payables", g: "Low or negative", w: "Cash efficiency." }
      ] }
    ] },
    { id: "value", title: "How to value an FMCG company", blocks: [
      { t: "rules", items: [
        { n: "High P/E is normal — but not free", w: "A P/E of 50+ looks very expensive.", b: "Leaders compound steadily for decades with high ROCE, so markets pay high P/E. But when volume growth slows for years, the P/E can shrink a lot — investors can earn little even if profits grow." },
        { n: "Safety premium", w: "Safe stocks always win.", b: "In falling markets FMCG holds up ('defensive'), so investors pay extra. When growth stocks boom, FMCG often lags." }
      ] },
      { t: "checklist", items: [
        "**P/E vs expected earnings growth** (PEG thinking) and vs the company's own history.",
        "**DCF on cash flows** works well — earnings are stable and predictable.",
        "**Check what is priced in:** at very high P/E, even a small growth miss hurts.",
        "**Compare with global consumer companies** for MNC subsidiaries.",
        "**Dividend yield** as support; many pay out most of their profit."
      ] }
    ] },
    { id: "moves", title: "What moves FMCG stocks", blocks: [
      { t: "list", items: [
        "**Volume trends.** NielsenIQ showed volumes falling about 2% in Apr–Jun 2026, with rural down about 5% {niqq2} — weak data hits stocks.",
        "**Rural economy.** Monsoon, farm income and government spending; rural grew about double urban in Jul–Sep 2025 {niqq3}.",
        "**Taxes.** GST on many essentials was cut to 5% from 22 September 2025 {gst}; HUL had about 35% of its portfolio moving to 5% {gsthul}. Distributors first cut stock before the change {destock}.",
        "**Commodity prices.** Palm oil, crude, wheat, sugar, milk, tea, cocoa — margins swing.",
        "**Channel shift.** Quick commerce gains share; new D2C brands compete online.",
        "**Inflation & income.** High food inflation squeezes spending on non-essentials."
      ] },
      { t: "timeline", items: [
        { y: "Jun 2015", h: "Maggi ban", d: "FSSAI orders Maggi off shelves; about ₹320 crore of stock recalled.", s: "maggi2" },
        { y: "Oct 2016", h: "Maggi recovers", d: "Back to about 57% market share within about a year.", s: "maggi" },
        { y: "Sep 2025", h: "GST 2.0", d: "Many daily essentials cut to 5% GST.", s: "gst" },
        { y: "Oct–Dec 2025", h: "Transition", d: "GST changes disrupt pricing and stocking.", s: "niqq4" },
        { y: "Apr–Jun 2026", h: "Volume dip", d: "FMCG volumes fall about 2%; e-commerce keeps growing.", s: "niqq2" }
      ] }
    ] },
    { id: "rules", title: "Rules & regulators", blocks: [
      { t: "list", items: [
        "**GST** rates by product; the 2025 cut moved many items to 5% {gst}.",
        "**FSSAI** sets food safety and labelling rules; can ban products (Maggi, 2015 {maggi2}).",
        "**Legal Metrology** rules on pack sizes and MRP printing.",
        "**Tobacco & alcohol:** high excise/state taxes, advertising bans, state-level licences.",
        "**Advertising standards** (ASCI) on misleading claims."
      ] }
    ] },
    { id: "cases", title: "Real case studies", blocks: [
      { t: "cases", items: [
        { y: "2015–2016", h: "Maggi ban and comeback", d: "Nestle's Maggi was ordered off shelves in June 2015 with about ₹320 crore of stock recalled {maggi2}; after court-approved tests it returned and regained about 57% share by October 2016 {maggi}.", l: "A truly loved brand can survive even a total ban — brand strength is the real asset in FMCG." },
        { y: "Sep 2025", h: "GST 2.0 transition", d: "Before prices were cut, distributors reduced stocks and sales looked weak for a quarter {destock}; the tax cut was expected to help volumes later {gsthul}.", l: "Policy changes create short-term noise in reported sales. Look through one-quarter disruptions to the trend." },
        { y: "2026", h: "Quick commerce changes the shelf", d: "E-commerce reached about 7% of FMCG sales and grew far faster than kiranas {niqq2}.", l: "Distribution moats can weaken when channels shift. Watch which brands win online." }
      ] }
    ] },
    { id: "risks", title: "Risks & red flags", blocks: [
      { t: "flags", red: [
        "Several quarters of flat or falling volume growth.",
        "Growth only from price hikes.",
        "Market share losses to regional or D2C brands.",
        "Cutting advertising to protect margins.",
        "Rising royalty payments to a foreign parent (MNCs).",
        "Very high P/E with slowing growth.",
        "Product safety or quality controversies."
      ], green: [
        "Consistent volume growth through cycles.",
        "Rising market share and new categories.",
        "Stable gross margin despite commodity swings.",
        "Strong rural and online presence.",
        "High ROCE with low capital needs."
      ] }
    ] },
    { id: "check", title: "Checklist: how a pro analyses an FMCG company", blocks: [
      { t: "checklist", items: [
        "**Growth split:** volume vs price/mix, by segment.",
        "**Market shares** in key categories (NielsenIQ, company data).",
        "**Margins:** gross margin vs commodity prices; A&P spend.",
        "**Channels:** kirana vs modern trade vs e-commerce/quick commerce mix.",
        "**Rural vs urban** exposure.",
        "**New launches & premiumisation** — share of sales from new products.",
        "**Capital efficiency:** ROCE, working capital, payouts.",
        "**Governance:** royalty to parent, related-party deals.",
        "**Valuation:** P/E vs growth and history; DCF."
      ] }
    ] },
    { id: "companies", title: "Real Indian examples", blocks: [
      { t: "p", x: "Listed FMCG companies from the Nifty 500. Numbers from your Screener.in export." },
      { t: "companies", tickers: ["HINDUNILVR", "ITC", "NESTLEIND", "BRITANNIA", "TATACONSUM", "DABUR", "MARICO", "GODREJCP", "COLPAL", "EMAMILTD", "VBL", "UNITDSPR", "RADICO", "UBL", "GODFRYPHLP", "AWL", "PATANJALI", "HONASA", "JUBLFOOD"], cols: ["mcap", "pe", "sg", "pg", "roce", "price6m"] }
    ] },
    { id: "track", title: "Where to track the sector", blocks: [
      { t: "track", items: [
        { w: "FMCG volumes", f: "NielsenIQ quarterly FMCG snapshot", o: "Quarterly", why: "Volume growth, rural vs urban, channel shares." },
        { w: "Company results", f: "Quarterly results & calls", o: "Quarterly", why: "UVG, margins, demand commentary." },
        { w: "Commodity prices", f: "Palm oil, crude, wheat, sugar, milk prices", o: "Daily / weekly", why: "Margin outlook." },
        { w: "Rural signals", f: "IMD monsoon, rural wages, tractor sales", o: "Weekly / monthly", why: "Rural demand." },
        { w: "Inflation", f: "CPI food inflation (MoSPI)", o: "Monthly", why: "Household budgets." },
        { w: "Tax changes", f: "GST Council decisions", o: "When held", why: "Prices and demand." }
      ] }
    ] },
    { id: "words", title: "Words to know", blocks: [
      { t: "terms", items: [
        ["FMCG", "Fast-Moving Consumer Goods."],
        ["UVG", "Underlying Volume Growth."],
        ["General trade", "Kirana shops."],
        ["Modern trade", "Supermarkets and organised chains."],
        ["Quick commerce", "10–30 minute delivery apps."],
        ["A&P", "Advertising and promotion spending."],
        ["Gross margin", "Sales minus raw material cost, as %."],
        ["Premiumisation", "Customers moving to costlier versions."],
        ["Direct reach", "Shops served directly by company distributors."],
        ["Destocking", "Distributors cutting inventory."],
        ["D2C", "Direct-to-consumer brands selling mainly online."],
        ["Royalty", "Fee an Indian subsidiary pays its foreign parent for brands/technology."]
      ] }
    ] },
    { id: "quiz", title: "Quiz", blocks: [
      { t: "quiz", items: [
        { q: "What is the healthiest kind of FMCG growth?", a: ["Price hikes only", "Volume growth plus some price/mix", "One-time tax effects", "Cutting ads"], c: 1, w: "Volume growth shows real demand." },
        { q: "Why do FMCG leaders earn high returns for decades?", a: ["Government protection", "Strong brands + deep distribution that are hard to copy", "No competition at all", "Cheap loans"], c: 1, w: "Brand + distribution = moat." },
        { q: "What does gross margin show for an FMCG company?", a: ["Tax rate", "Pricing power vs raw material costs", "Number of shops", "Dividend"], c: 1, w: "Commodity swings show up first in gross margin." },
        { q: "What happened to Maggi after the 2015 ban?", a: ["Never returned", "Returned and regained about 57% share by Oct 2016", "Was sold to ITC", "Became export-only"], c: 1, w: "A trusted brand can recover." },
        { q: "Why did FMCG sales look weak just before the Sep 2025 GST cut?", a: ["People stopped bathing", "Distributors reduced stock before prices were cut", "Factories closed", "Exports rose"], c: 1, w: "Destocking — a temporary effect." },
        { q: "A risk of a very high P/E FMCG stock is…", a: ["None", "If growth slows, the P/E can shrink and returns stay low", "Dividends rise", "It becomes a bank"], c: 1, w: "De-rating can offset profit growth." },
        { q: "Which channel grew fastest for FMCG in 2026?", a: ["Kiranas", "E-commerce and quick commerce", "Door-to-door", "Wholesale markets"], c: 1, w: "About 7% of FMCG sales by mid-2026." },
        { q: "Rural FMCG demand depends most on…", a: ["US interest rates", "Monsoon and farm income", "Stock market", "Gold price only"], c: 1, w: "Rural income drives rural spending." }
      ] }
    ] }
  ]
};
