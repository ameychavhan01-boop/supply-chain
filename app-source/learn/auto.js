/* Learn > Sectors > Auto & auto parts. {key} = source chip. */
module.exports = {
  id: "auto", name: "Auto & Auto Parts", icon: "car", chain: "cars",
  tagline: "Carmakers design, assemble, brand and sell vehicles; thousands of part makers supply them. It is a high-volume, cyclical business where demand follows incomes, loan rates, fuel prices and taxes.",
  sources: {
    siam26: { n: "Outlook Business — SIAM FY26 wholesales", u: "https://www.outlookbusiness.com/industry/automobile-wholesales-in-india-clock-record-283-crore-units-in-fy26-siam", d: "Apr 2026" },
    siamapr: { n: "Business Today — SIAM April 2026", u: "https://www.businesstoday.in/auto/story/passenger-vehicles-record-highest-ever-sales-of-over-4-lakh-units-in-april-531562-2026-05-14", d: "14 May 2026" },
    pvshare: { n: "Autocar Professional — FY26 PV market share", u: "https://www.autocarpro.in/news/hyundai-slips-to-no-4-as-mahindra-and-tata-motors-both-overtake-it-in-fy26-domestic-pv-sales-131913", d: "Apr 2026", ap: true },
    uv: { n: "Autocar Professional — SUV/MPV share of PVs 67%", u: "https://www.autocarpro.in/analysis/suv-mpv-sales-cross-3-million-for-the-first-time-in-fy2026-uv-share-of-pvs-jumps-to-67-132168", d: "Apr 2026" },
    gstpib: { n: "PIB — GST 2.0 factsheet", u: "https://www.pib.gov.in/FactsheetDetails.aspx?Id=149276", d: "Sep 2025" },
    gstac: { n: "Autocar India — small car & bike GST cut to 18%", u: "https://www.autocarindia.com/industry/small-car-and-motorcycle-gst-rates-slashed-from-28-to-18-percent-437004", d: "Sep 2025" },
    gstev: { n: "GoodReturns — GST cut from 22 Sep, EVs stay at 5%", u: "https://www.goodreturns.in/news/gst-rate-cut-on-cars-bikes-auto-parts-from-september-22-small-vehicles-to-get-cheaper-evs-retain-1454251.html", d: "Sep 2025" },
    e2w: { n: "Autocar Professional — e2W FY26 1.4 million, 6.5%", u: "https://www.autocarpro.in/news/india-e2w-registrations-rise-22-to-14-million-units-in-fy26-penetration-at-65-131923", d: "Apr 2026" },
    ecar: { n: "Autocar Professional — electric car sales +84% FY26", u: "https://www.autocarpro.in/news/electric-car-sales-jump-84-in-fy26-tata-mg-maintain-lead-131930", d: "Apr 2026" },
    jmk: { n: "JMK Research — EV penetration 8.5% FY26", u: "https://jmkresearch.com/indias-ev-penetration-reached-8-5-in-fy2025-26/", d: "Apr 2026", ap: true },
    acma25: { n: "Autocar Professional — ACMA FY25 components", u: "https://www.autocarpro.in/news/indias-auto-component-industry-grows-96-in-fy25-nearly-doubles-in-five-years-127398", d: "Jul 2025" },
    acma26: { n: "Autocar Professional — ACMA FY26 ₹7.6 lakh cr", u: "https://www.autocarpro.in/news/acma-indian-auto-component-industry-grows-127-percent-to-inr-76-lakh-crore-in-fy26-133454", d: "2026" },
    cafe: { n: "Deccan Chronicle — CAFE-III notified from April 2027", u: "https://www.deccanchronicle.com/amp/business/autos/government-notifies-cafe-iii-fuel-efficiency-norms-from-april-2027-eases-targets-for-lighter-vehicles-1991944", d: "2026" },
    cafe3x: { n: "Autocar India — CAFE 3: EVs get 3x credit", u: "https://www.autocarindia.com/industry/new-cafe-3-norms-revealed-evs-get-3x-credit-440884", d: "2026" },
    nbfc19: { n: "Business Today (Reuters) — NBFC crisis hit auto sales", u: "https://www.businesstoday.in/amp/auto/story/how-a-shadow-banking-crisis-sent-india-auto-sector-into-a-tailspin-220134-2019-08-04", d: "Aug 2019" },
    covid: { n: "Entrepreneur India — auto sales in March 2020 lockdown", u: "https://india.entrepreneur.com/en-in/growth-strategies/reverse-gear-of-indian-automobile-sector/349464", d: "Apr 2020" }
  },
  sections: [
    { id: "big", title: "The big picture", blocks: [
      { t: "p", x: "The auto sector has two parts: **vehicle makers (OEMs)** like Maruti, Mahindra, Tata, Bajaj, Hero and Ashok Leyland, and **auto component makers** that supply them — engines parts, brakes, wiring, seats, lights, tyres, batteries and now electronics." },
      { t: "p", x: "India is mainly a **two-wheeler country**: about 2.2 crore two-wheelers were sold in FY26, against about 46 lakh cars and SUVs {siam26}. Sales in FY26 were the highest ever in every segment {siam26}." },
      { t: "kpis", items: [
        { v: "2.83 crore", l: "Vehicles sold (wholesale), FY26, +10.4%", s: "siam26" },
        { v: "46.4 lakh", l: "Cars & SUVs (PVs), FY26, +7.9%", s: "siam26" },
        { v: "2.17 crore", l: "Two-wheelers, FY26, +10.7%", s: "siam26" },
        { v: "10.8 lakh", l: "Trucks & buses (CVs), FY26, +12.6%", s: "siam26" },
        { v: "₹7.6 lakh cr", l: "Auto parts industry turnover, FY26", s: "acma26" },
        { v: "67%", l: "Share of SUVs/MPVs in car sales, FY26", s: "uv" }
      ] },
      { t: "note", x: "One-line summary: **autos are a cycle stock.** Sales follow people's income, loan rates, fuel prices, taxes and new models. Buying when the cycle is low and everyone is gloomy has historically worked better than buying at record sales." }
    ] },
    { id: "players", title: "Who is involved", blocks: [
      { t: "players", groups: [
        { g: "Vehicle makers (OEMs)", items: [
          { n: "Cars & SUVs", d: "Maruti Suzuki (leader, ~40% share), Mahindra, Tata Motors, Hyundai, Toyota, Kia, Honda, MG. In FY26 Mahindra became No.2 and Hyundai slipped to No.4 {pvshare}." },
          { n: "Two-wheelers", d: "Hero MotoCorp, Honda, TVS, Bajaj, Royal Enfield (Eicher), Suzuki; electric players like Ather and Ola Electric." },
          { n: "Commercial vehicles", d: "Tata Motors (CV), Ashok Leyland, Eicher (VECV), Mahindra. Sell trucks and buses to fleet owners — a business-cycle product." },
          { n: "Tractors & three-wheelers", d: "Mahindra and Escorts lead tractors (rural income); Bajaj leads three-wheelers." }
        ] },
        { g: "Parts makers (Tier-1, Tier-2)", items: [
          { n: "Big Tier-1 suppliers", d: "Bosch, Samvardhana Motherson, Uno Minda, Sona Comstar, Endurance, Bharat Forge — sell complete systems directly to OEMs." },
          { n: "Tyres & batteries", d: "MRF, Apollo, Balkrishna, CEAT, JK Tyre; Exide, Amara Raja. Large replacement (after-sales) demand." },
          { n: "Tier-2/3 small firms", d: "Thousands of small factories making castings, forgings and small parts for Tier-1s." }
        ] },
        { g: "Around the sale", items: [
          { n: "Dealers", d: "Independent businesses that sell and service vehicles; they hold stock (inventory) that OEMs push to them." },
          { n: "Lenders", d: "Banks and NBFCs finance most vehicles. When lenders stop lending, auto sales fall — as happened in 2018-19 {nbfc19}." },
          { n: "Steel, aluminium, rubber, copper, chips", d: "The main raw materials; their prices squeeze or help margins." },
          { n: "Government", d: "Sets GST, road tax, emission (BS) norms, fuel efficiency (CAFE) rules and EV incentives." }
        ] }
      ] }
    ] },
    { id: "money", title: "How the money flows", blocks: [
      { t: "flow", steps: [
        { h: "Raw materials", d: "Steel, aluminium, plastics, rubber, copper, chips — the biggest cost." },
        { h: "Parts makers", d: "Turn materials into components; pass most metal price changes to OEMs with a delay." },
        { h: "OEM assembles", d: "Design, engine, assembly, brand. Fixed costs are high — plants, R&D, marketing." },
        { h: "Wholesale to dealers", d: "Company 'sales' figures are dispatches to dealers, not to customers." },
        { h: "Retail to buyer", d: "Most buyers take a loan. Price includes GST and road tax." },
        { h: "After-sales", d: "Spare parts, service, tyres and batteries — steady, high-margin income for years." }
      ] },
      { t: "p", x: "**Operating leverage:** a car plant costs almost the same whether it runs half-empty or full. When volumes rise, the extra sales fall mostly to profit, so margins jump. When volumes fall, profits fall faster than sales. That is why auto stocks move a lot more than auto sales." },
      { t: "p", x: "**Mix matters:** an SUV earns far more profit per vehicle than a small hatchback. Companies selling more SUVs and premium bikes (Mahindra, Royal Enfield) earn better margins. SUVs and MPVs made up 67% of passenger vehicles in FY26 {uv}." },
      { t: "p", x: "**Exports and after-market** smooth the cycle. Part makers that export to many countries, and those selling replacement tyres and batteries, are less tied to new-vehicle sales in India. Indian part makers exported $22.9 billion in FY25 {acma25}." }
    ] },
    { id: "numbers", title: "Numbers that matter", blocks: [
      { t: "rules", items: [
        { n: "Monthly volumes beat quarterly results", w: "Most companies are judged on quarterly results.", b: "Auto companies report **sales every month** (1st of the month). Markets react to these numbers first. Watch wholesale (to dealers) and retail (to customers, from FADA / Vahan) — if wholesale runs far ahead of retail, dealers are being stuffed with stock." },
        { n: "Low P/E can be a trap", w: "A low P/E usually looks cheap.", b: "At the top of the cycle profits are highest, so P/E looks lowest — exactly when the stock may be most risky. At the bottom, P/E looks high. Many investors use P/E on **average (mid-cycle) profits**, or EV/EBITDA." },
        { n: "Negative working capital is a strength", w: "Normally, companies need cash to fund stock and customers.", b: "Big OEMs are paid by dealers fast but pay their suppliers later, so they often run with **negative working capital** — suppliers fund the business. Parts makers are on the other side and need more working capital." },
        { n: "Cash-rich, not debt-heavy", w: "Debt is common in manufacturing.", b: "Leading two-wheeler and car makers often hold net cash. High debt in an OEM is a warning — usually from a heavy investment cycle or a weak subsidiary." }
      ] },
      { t: "metrics", items: [
        { n: "Volume growth", f: "Units sold vs last year (same month)", g: "Above industry = gaining share", w: "The first number to check every month." },
        { n: "Market share", f: "Company units ÷ industry units", g: "Rising is better", w: "Shows if new models are working. Maruti's PV share has slipped for five years in a row {pvshare}." },
        { n: "Realisation per vehicle", f: "Revenue ÷ units", g: "Rising = better mix or pricing", w: "SUVs, premium bikes and exports lift it." },
        { n: "EBITDA margin", f: "EBITDA ÷ revenue", g: "Higher and stable", w: "Mix, raw material prices, discounts and plant utilisation decide it." },
        { n: "Capacity utilisation", f: "Production ÷ capacity", g: "80%+ = strong profits", w: "Above this, operating leverage kicks in." },
        { n: "Dealer inventory (days)", f: "Unsold stock at dealers ÷ daily retail", g: "~3–4 weeks is healthy", w: "Too high = discounts coming; margins at risk." },
        { n: "ROCE", f: "EBIT ÷ capital employed", g: "20%+ is strong", w: "Shows if plants and R&D earn their cost." },
        { n: "Content per vehicle (parts makers)", f: "Value of a supplier's parts in each vehicle", g: "Rising is better", w: "EVs, safety and electronics increase it for winners." },
        { n: "Order book (parts makers)", f: "Signed future business", g: "Growing, many customers", w: "Shows wins from new models, EVs and exports." }
      ] }
    ] },
    { id: "moves", title: "What moves auto stocks", blocks: [
      { t: "list", items: [
        "**Taxes.** From 22 September 2025, GST on small cars (petrol up to 1,200cc / diesel up to 1,500cc, under 4 metres) and bikes up to 350cc fell from 28% to 18% {gstac}. Bigger cars and bikes moved to 40% with no extra cess {gstac}; EVs stay at 5% {gstev}. FY26 then became a record year {siam26}.",
        "**Interest rates.** Most vehicles are bought on loans. Lower rates = lower EMIs = more buyers.",
        "**Rural income & monsoon.** Good rains lift farm income → tractors, two-wheelers and small cars sell more.",
        "**Fuel prices.** High petrol and diesel prices hurt demand and push buyers to CNG, hybrids and EVs.",
        "**Raw material prices.** Steel, aluminium, rubber and precious metals — margins fall when these rise faster than prices can be raised.",
        "**Rules.** Emission norms (BS-VI in April 2020 forced costly upgrades) and fuel-efficiency rules. The new CAFE-III norms apply from April 2027 to March 2032 {cafe}; EVs get a 3x credit, which pushes carmakers to sell more EVs and hybrids {cafe3x}.",
        "**EV shift.** Electric two-wheelers were about 6.5% of two-wheeler sales in FY26 {e2w}; electric car sales rose about 84% {ecar}; all EVs together about 8.5% of vehicles {jmk}. Winners and losers change among both OEMs and parts makers (engine parts lose, batteries, motors, electronics gain).",
        "**New launches.** A hit model can move market share by a few points in a year."
      ] },
      { t: "timeline", items: [
        { y: "2018-19", h: "NBFC crisis", d: "After IL&FS failed, shadow banks cut vehicle loans; car sales fell month after month.", s: "nbfc19" },
        { y: "Apr 2020", h: "BS-VI + COVID", d: "Costly emission upgrade plus lockdown. Maruti's domestic PV sales fell 47.4% in March 2020.", s: "covid" },
        { y: "2021-23", h: "Chip shortage, SUV boom", d: "Waiting periods, fewer discounts, SUVs take over the car market." },
        { y: "22 Sep 2025", h: "GST 2.0", d: "Small cars & bikes ≤350cc cut to 18%; demand jumps.", s: "gstac" },
        { y: "FY26", h: "Record year", d: "2.83 crore vehicles; every segment at an all-time high.", s: "siam26" },
        { y: "Apr 2027", h: "CAFE-III starts", d: "Stricter fuel-efficiency targets until 2032.", s: "cafe" }
      ] }
    ] },
    { id: "risks", title: "Risks & red flags", blocks: [
      { t: "flags", red: [
        "Wholesale (dispatches) growing much faster than retail — dealers are overstocked.",
        "Rising discounts and long dealer inventory.",
        "Falling market share for several quarters (weak new models).",
        "A big cost jump in steel/aluminium/rubber that the company cannot pass on.",
        "Heavy dependence on one customer (for parts makers) or one export market.",
        "Late or weak EV plans while competitors move ahead — or EV bets burning cash with no path to profit.",
        "Rising debt to fund capacity just as the cycle peaks.",
        "Buying at record sales and record margins — the cycle usually turns."
      ], green: [
        "Market share rising with new launches.",
        "Net cash on the balance sheet and high ROCE.",
        "Strong exports and after-market business.",
        "Clear, funded EV / hybrid road map.",
        "Parts makers adding new customers and higher content per vehicle."
      ] }
    ] },
    { id: "companies", title: "Real Indian examples", blocks: [
      { t: "p", x: "Listed vehicle and parts makers from the Nifty 500. Numbers from your Screener.in export; 6-month price change from TradingView." },
      { t: "companies", tickers: ["MARUTI", "M&M", "TMPV", "HYUNDAI", "BAJAJ-AUTO", "TVSMOTOR", "EICHERMOT", "HEROMOTOCO", "ASHOKLEY", "TMCV", "ESCORTS", "BOSCHLTD", "MOTHERSON", "UNOMINDA", "SONACOMS", "BHARATFORG", "MRF", "BALKRISIND", "APOLLOTYRE", "EXIDEIND"], names: { TMPV: "Tata Motors PV (cars)", TMCV: "Tata Motors CV (trucks)" }, cols: ["mcap", "pe", "sg", "pg", "roce", "price6m"] },
      { t: "p", x: "FY26 car market shares (one count): Maruti 39.71%, Mahindra 13.42%, Tata 13.04%, Hyundai 12.29% {pvshare}. Other counts differ slightly (wholesale vs retail)." }
    ] },
    { id: "words", title: "Words to know", blocks: [
      { t: "terms", items: [
        ["OEM", "Original Equipment Manufacturer — the vehicle brand (Maruti, Bajaj…)."],
        ["Tier-1 / Tier-2", "Tier-1 sells parts directly to OEMs; Tier-2 sells to Tier-1."],
        ["Wholesale / dispatch", "Vehicles sent from the factory to dealers — the 'sales' companies report."],
        ["Retail / Vahan", "Vehicles actually registered by buyers; Vahan is the government registration database."],
        ["PV, 2W, 3W, CV", "Passenger vehicles, two-wheelers, three-wheelers, commercial vehicles."],
        ["UV / SUV / MPV", "Utility vehicles — sport utility and multi-purpose vehicles."],
        ["ICE", "Internal combustion engine (petrol/diesel)."],
        ["EV / HEV", "Electric vehicle / hybrid electric vehicle."],
        ["BS-VI", "Bharat Stage VI emission norms (since April 2020)."],
        ["CAFE", "Corporate Average Fuel Efficiency — average CO₂ limit across a carmaker's fleet."],
        ["Realisation", "Average revenue per vehicle."],
        ["Operating leverage", "Fixed costs make profits rise and fall faster than sales."],
        ["Replacement market", "Parts, tyres, batteries sold after the first sale, for repairs."],
        ["Content per vehicle", "Value of one supplier's parts inside each vehicle."],
        ["PLI", "Production Linked Incentive — government payments for making advanced parts/EVs in India."]
      ] }
    ] },
    { id: "quiz", title: "Quiz", blocks: [
      { t: "quiz", items: [
        { q: "Why can auto stocks look cheapest on P/E exactly when they are most risky?", a: ["Because P/E is always wrong", "At the cycle top, profits are highest, making P/E look low just before the cycle turns", "Because RBI controls P/E", "Auto companies have no earnings"], c: 1, w: "Cyclical stocks look cheap at peak earnings. Use mid-cycle profits or EV/EBITDA." },
        { q: "What does 'wholesale running ahead of retail' tell you?", a: ["Customers love the cars", "Dealers are being stuffed with stock — discounts may follow", "Exports are rising", "Nothing"], c: 1, w: "Company 'sales' are dispatches to dealers. If customers aren't buying as fast, inventory builds up." },
        { q: "From 22 Sep 2025, GST on a small petrol car (under 1,200cc, under 4 m) became:", a: ["5%", "18%", "28%", "40%"], c: 1, w: "It was cut from 28% to 18% under GST 2.0." },
        { q: "Why do profits rise faster than sales when volumes grow?", a: ["Operating leverage — fixed plant costs are spread over more vehicles", "Taxes fall automatically", "Steel becomes free", "Dealers pay more"], c: 0, w: "That is operating leverage; it works in reverse when volumes fall." },
        { q: "Which part makers usually suffer most from the EV shift?", a: ["Battery makers", "Engine and exhaust part makers", "Electronics makers", "Tyre makers"], c: 1, w: "EVs have no engine or exhaust; batteries, motors and electronics gain." },
        { q: "Why do big OEMs often have negative working capital?", a: ["They are losing money", "Dealers pay them quickly while they pay suppliers later", "They have no inventory", "Banks force it"], c: 1, w: "Suppliers effectively fund the OEM — a sign of bargaining power." },
        { q: "Roughly what share of India's passenger vehicles were SUVs/MPVs in FY26?", a: ["About 20%", "About 40%", "About 67%", "About 95%"], c: 2, w: "Utility vehicles reached about 67% of PV sales in FY26." },
        { q: "What happened in 2018-19 that hurt auto sales?", a: ["GST cut", "NBFCs cut vehicle loans after IL&FS collapsed", "Chip shortage", "EV subsidy"], c: 1, w: "Loan availability is critical for vehicle demand." },
        { q: "Which data do auto investors watch first each month?", a: ["Annual report", "Monthly sales volumes on the 1st", "Dividend history", "CEO interviews"], c: 1, w: "Monthly volumes and market share move auto stocks before quarterly results." }
      ] }
    ] }
  ]
};
