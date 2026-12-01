/* Learn > Sectors > Pharma. {key} = source chip. */
module.exports = {
  id: "pharma", name: "Pharma", icon: "pill", chain: "pharma",
  tagline: "Indian pharma companies make cheap copies of medicines whose patents have expired (generics) for India and the world, plus raw drug ingredients (APIs) and contract manufacturing. Quality approvals from the US FDA can make or break them.",
  sources: {
    exp26: { n: "IBEF — pharma exports surpass $31 bn in FY26", u: "https://www.ibef.org/news/pharma-exports-surpass-us-31-billion-in-fy26-despite-global-headwinds", d: "2026" },
    q1fy27: { n: "Indian Pharma Post — exports $8.1 bn in Q1 FY27", u: "https://www.indianpharmapost.com/news/indias-pharma-exports-rise-68-to-us-81-billion-in-q1-fy27-21351", d: "2026" },
    tariff: { n: "India Briefing — US 100% tariff on patented drugs; generics exempt", u: "https://www.india-briefing.com/news/us-patented-pharma-tariff-2026-india-generic-drug-exports-exempted-43899.html", d: "Apr 2026" },
    fdaex: { n: "ThePrint — import alerts, warning letters: why India faces FDA heat", u: "https://theprint.in/health/import-alerts-warning-letters-drug-recalls-why-pharmacy-to-the-world-is-facing-us-fda-heat/2052179", d: "2024" },
    auro19: { n: "Business Standard — USFDA warnings drag Glenmark, Aurobindo", u: "https://business-standard.com/article/companies/pharma-monday-blues-usfda-warnings-drag-down-glenmark-aurobindo-stocks-119100701143_1.html", d: "Oct 2019" },
    sun22: { n: "Business Standard — Sun Pharma Halol plant under import alert", u: "https://business-standard.com/article/companies/sun-pharma-plant-in-gujarat-listed-under-us-fda-import-alert-says-company-122120800417_1.html", d: "Dec 2022" },
    ranbaxy: { n: "RAPS — Ranbaxy pleads guilty, $500 million settlement", u: "https://www.raps.org/resource/ranbaxy-pleads-guilty-to-felony-charges-in-largest.html", d: "May 2013" }
  },
  sections: [
    { id: "big", title: "The big picture", blocks: [
      { t: "p", x: "When a new medicine's patent ends, any company can make a copy — a **generic** — at a fraction of the price. Indian companies became world leaders in this because they can make high-quality medicines at low cost. India is often called the **'pharmacy of the world'**." },
      { t: "p", x: "Indian pharma has three big profit pools: **(1) branded generics in India** (doctors prescribe brands, strong pricing), **(2) generics in the US and Europe** (huge volumes, harsh price falls), and **(3) APIs & contract manufacturing (CDMO)** for global companies." },
      { t: "kpis", items: [
        { v: "$31.1 bn", l: "India pharma exports, FY26 (record), +2.2%", s: "exp26" },
        { v: "30.4%", l: "US share of India's pharma exports, FY26 ($9.46 bn)", s: "exp26" },
        { v: "$8.1 bn", l: "Pharma exports, Apr–Jun 2026, +6.8%", s: "q1fy27" }
      ] },
      { t: "note", x: "One-line summary: **pharma is a quality-and-pipeline business.** Watch US FDA status of plants, new launches (especially complex/specialty drugs) and the India branded business." }
    ] },
    { id: "types", title: "Types of pharma businesses", blocks: [
      { t: "players", groups: [
        { g: "Business models", items: [
          { n: "India branded generics", d: "Sold under brand names through doctors and chemists (Mankind, Alkem, Torrent, Cipla). Steady growth, good margins, price controls on essential drugs." },
          { n: "US generics", d: "Plain copies sold to US wholesalers/pharmacies (Sun, Dr Reddy's, Lupin, Aurobindo, Zydus). Big volumes; prices fall fast after many competitors enter." },
          { n: "Complex generics & specialty", d: "Injectables, inhalers, biosimilars, peptides, patented specialty brands (Sun's specialty portfolio). Fewer competitors, higher margins, more R&D." },
          { n: "API makers", d: "Active ingredients sold to other drug makers (Divi's, Laurus, Granules). Commodity-like for old molecules; high value for complex chemistry." },
          { n: "CDMO / CRAMS", d: "Develop and manufacture for global innovators (Divi's, Syngene, Piramal Pharma, Sai Life). Long contracts; tied to global biotech funding." },
          { n: "Biologics & biosimilars", d: "Copies of biological medicines (Biocon). Expensive to develop, few competitors." }
        ] }
      ] }
    ] },
    { id: "players", title: "Who is involved", blocks: [
      { t: "players", groups: [
        { g: "Makers", items: [
          { n: "Large Indian pharma", d: "Sun, Dr Reddy's, Cipla, Lupin, Zydus, Aurobindo, Torrent, Mankind." },
          { n: "MNC subsidiaries", d: "Abbott India, GSK, Pfizer India — India-focused brands." },
          { n: "API & CDMO", d: "Divi's, Laurus, Syngene, Piramal Pharma, Gland (injectables)." }
        ] },
        { g: "Gatekeepers", items: [
          { n: "US FDA", d: "Approves each generic (ANDA) and inspects Indian plants. Form 483 → warning letter → import alert can stop exports from a plant {fdaex}." },
          { n: "CDSCO & NPPA (India)", d: "India's drug regulator and price regulator (essential drugs list price caps)." },
          { n: "Doctors & chemists", d: "Decide which brands sell in India." }
        ] },
        { g: "Buyers", items: [
          { n: "US wholesalers & pharmacy chains", d: "A few big buyers negotiate hard prices." },
          { n: "Governments & insurers", d: "Tenders, insurance formularies, public health programmes." },
          { n: "Patients in India", d: "Mostly pay out of pocket." }
        ] }
      ] }
    ] },
    { id: "money", title: "How the money flows", blocks: [
      { t: "flow", steps: [
        { h: "R&D & filings", d: "Develop the generic, run bioequivalence tests, file with the FDA (ANDA)." },
        { h: "Patent challenge", d: "First-to-file generics can get 180 days of exclusivity in the US — very profitable." },
        { h: "Approval & launch", d: "Price drops as more generics enter." },
        { h: "Manufacture", d: "Plants must pass FDA inspections." },
        { h: "Sell through channels", d: "US wholesalers; Indian doctors/chemists; global tenders." },
        { h: "Price erosion", d: "US generic prices fall every year — new launches must replace lost value." }
      ] },
      { t: "p", x: "**The 'treadmill':** US generic prices keep falling, so a company must launch new products every year just to stay level. Companies that move into **complex generics, specialty brands and biosimilars** step off the treadmill." },
      { t: "p", x: "**India business is different:** brands, doctor relationships and large field forces (medical representatives) build steady growth with less price pressure — except where the government caps prices." }
    ] },
    { id: "numbers", title: "Numbers that matter", blocks: [
      { t: "metrics", items: [
        { n: "US revenue & price erosion", f: "US sales; yearly price decline on base products", g: "Growing despite erosion", w: "Shows if launches outrun price falls." },
        { n: "ANDA pipeline & approvals", f: "Pending filings; approvals per year", g: "Steady approvals, complex mix", w: "Future US growth." },
        { n: "Key launches (limited competition)", f: "Products with few rivals", g: "Several per year", w: "Big profit spikes." },
        { n: "India growth vs market (IPM)", f: "Company growth vs Indian pharma market", g: "Above market", w: "Strength of brands and field force." },
        { n: "R&D ÷ sales", f: "R&D spend ÷ revenue", g: "Meaningful and productive", w: "Investment in future products." },
        { n: "EBITDA margin", f: "EBITDA ÷ sales", g: "Stable / rising", w: "Mix and pricing." },
        { n: "FDA status of plants", f: "Clean / OAI / warning letter / import alert", g: "All key plants clean", w: "One bad inspection can cut US sales." },
        { n: "Specialty / complex share", f: "% of sales from specialty, injectables, biosimilars", g: "Rising", w: "Less price erosion." },
        { n: "Working capital & receivables", f: "Days", g: "Stable", w: "US channel inventory and payment terms." }
      ] }
    ] },
    { id: "value", title: "How to value a pharma company", blocks: [
      { t: "checklist", items: [
        "**P/E and EV/EBITDA** vs peers, adjusted for one-off launch profits (don't value a single product's 180-day windfall as permanent).",
        "**Pipeline value:** what could the next 2–3 years of launches add?",
        "**Quality of earnings:** specialty and India branded earnings deserve higher multiples than US base generics.",
        "**Regulatory discount:** plants under warning letter/import alert reduce value until resolved.",
        "**CDMO/API:** valued on order book, client concentration and capacity utilisation."
      ] }
    ] },
    { id: "moves", title: "What moves pharma stocks", blocks: [
      { t: "list", items: [
        "**FDA inspections:** a warning letter or import alert can cut US revenue from a plant overnight; Aurobindo fell over 20% intraday on FDA concerns in October 2019 {auro19}.",
        "**US pricing & launches:** quarters with a big limited-competition launch jump; erosion hurts later.",
        "**US trade policy:** the US put a 100% tariff on patented drugs from April 2026 but kept generics exempt for now {tariff}.",
        "**Rupee:** a weaker rupee helps exporters.",
        "**India price controls** on essential medicines.",
        "**Global biotech funding** drives CDMO demand."
      ] },
      { t: "timeline", items: [
        { y: "May 2013", h: "Ranbaxy settlement", d: "Ranbaxy USA pleads guilty and pays $500 million over drug safety lapses.", s: "ranbaxy" },
        { y: "Oct 2019", h: "FDA warnings hit stocks", d: "Aurobindo and Glenmark fall sharply after FDA observations.", s: "auro19" },
        { y: "Dec 2022", h: "Sun Halol import alert", d: "A major Sun Pharma plant is placed under US import alert.", s: "sun22" },
        { y: "FY26", h: "Record exports", d: "Exports hit $31.1 bn; US share slips to about 30%.", s: "exp26" },
        { y: "Apr 2026", h: "US patented-drug tariff", d: "100% on patented drugs; generics exempt for now.", s: "tariff" }
      ] }
    ] },
    { id: "rules", title: "Rules & regulators", blocks: [
      { t: "list", items: [
        "**US FDA:** approves ANDAs, inspects plants; escalation path Form 483 → warning letter → import alert {fdaex}.",
        "**Hatch-Waxman (US):** rules for generic challenges and 180-day exclusivity for first filers.",
        "**India CDSCO:** drug approvals, quality rules (Schedule M manufacturing standards).",
        "**NPPA & DPCO:** price caps on essential medicines in India.",
        "**Patents:** India's patent law limits 'evergreening' of minor changes.",
        "**Trade:** US tariffs on patented drugs since April 2026 {tariff}."
      ] }
    ] },
    { id: "cases", title: "Real case studies", blocks: [
      { t: "cases", items: [
        { y: "2008–2014", h: "Ranbaxy's fall", d: "After years of FDA problems over data integrity, Ranbaxy USA pleaded guilty and paid $500 million in May 2013 {ranbaxy}; the company was later merged into Sun Pharma.", l: "Data integrity is everything in pharma. A company can lose its biggest market because of what happens inside one plant." },
        { y: "Dec 2022", h: "Sun Pharma's Halol plant", d: "One of Sun's main plants was put under US import alert {sun22}.", l: "Even leaders face FDA risk — diversification across plants protects revenue." },
        { y: "2026", h: "US tariffs spare generics", d: "The US imposed 100% tariffs on patented medicines but exempted generics for now {tariff}; exports to the US already slowed in FY26 {exp26}.", l: "Policy risk is real but uneven: plain generics are protected for now, contract manufacturing for patented drugs is more exposed." }
      ] }
    ] },
    { id: "risks", title: "Risks & red flags", blocks: [
      { t: "flags", red: [
        "Form 483 with many observations; warning letter or import alert on a key plant.",
        "Revenue dependent on one or two US products.",
        "Falling US sales without new launches.",
        "Rising inventory/receivables in the US channel.",
        "Large price-capped share of India sales.",
        "Frequent one-off 'exceptional items' and write-offs of R&D."
      ], green: [
        "Clean inspection history across plants.",
        "Growing specialty/complex/biosimilar share.",
        "India business growing faster than the market.",
        "Strong net cash and steady R&D productivity.",
        "Diversified markets (US, India, Europe, emerging markets)."
      ] }
    ] },
    { id: "check", title: "Checklist: how a pro analyses a pharma company", blocks: [
      { t: "checklist", items: [
        "**Revenue split:** India / US / Europe / emerging markets / API / CDMO.",
        "**US engine:** base erosion, launches, limited-competition products, pipeline.",
        "**India engine:** growth vs market, top brands, field-force productivity, price-control exposure.",
        "**Regulatory:** status of every key plant; history of 483s and warning letters.",
        "**R&D:** spend, focus areas (complex, biosimilars, specialty), success rate.",
        "**Margins & cash:** EBITDA margin trend, working capital, net cash.",
        "**Management & governance:** data integrity culture, auditor remarks.",
        "**Valuation:** P/E and EV/EBITDA adjusted for one-offs; pipeline optionality."
      ] }
    ] },
    { id: "companies", title: "Real Indian examples", blocks: [
      { t: "p", x: "Listed pharma, API and CDMO companies from the Nifty 500. Numbers from your Screener.in export." },
      { t: "companies", tickers: ["SUNPHARMA", "DIVISLAB", "CIPLA", "DRREDDY", "TORNTPHARM", "ZYDUSLIFE", "MANKIND", "LUPIN", "AUROPHARMA", "ALKEM", "GLENMARK", "ABBOTINDIA", "BIOCON", "LAURUSLABS", "IPCALAB", "AJANTPHARM", "GLAND", "SYNGENE", "PPLPHARMA", "NATCOPHARM", "GRANULES", "WOCKPHARMA", "EMCURE", "SAILIFE"], cols: ["mcap", "pe", "sg", "pg", "roce", "price6m"] }
    ] },
    { id: "track", title: "Where to track the sector", blocks: [
      { t: "track", items: [
        { w: "FDA inspections & letters", f: "US FDA warning letters, import alert lists; company exchange filings", o: "Any time", why: "Plant-level risk." },
        { w: "ANDA approvals", f: "US FDA approvals database; company announcements", o: "Weekly", why: "New US launches." },
        { w: "India market growth", f: "IQVIA / Pharmatrac monthly IPM data (reported in news)", o: "Monthly", why: "India branded growth vs company." },
        { w: "Exports", f: "Pharmexcil / commerce ministry data", o: "Monthly / quarterly", why: "Export trends by region." },
        { w: "US policy", f: "White House / US trade announcements", o: "Any time", why: "Tariffs and drug pricing rules." }
      ] }
    ] },
    { id: "words", title: "Words to know", blocks: [
      { t: "terms", items: [
        ["Generic", "Copy of a medicine after its patent ends."],
        ["Branded generic", "Generic sold under a brand name (common in India)."],
        ["API", "Active Pharmaceutical Ingredient — the chemical that works."],
        ["ANDA", "Abbreviated New Drug Application — US filing for a generic."],
        ["Para IV / 180-day exclusivity", "Patent challenge that can give the first generic 6 months with few rivals."],
        ["Form 483", "FDA's list of problems found in an inspection."],
        ["Warning letter", "Formal FDA notice of serious violations."],
        ["Import alert", "FDA stops products from a plant entering the US."],
        ["OAI / VAI / NAI", "FDA inspection outcomes: action indicated / voluntary action / no action."],
        ["CDMO / CRAMS", "Contract development and manufacturing for other drug companies."],
        ["Biosimilar", "Copy of a biological medicine."],
        ["IPM", "Indian Pharmaceutical Market."],
        ["DPCO / NPPA", "India's drug price control order / price regulator."],
        ["Price erosion", "Yearly fall in generic drug prices."]
      ] }
    ] },
    { id: "quiz", title: "Quiz", blocks: [
      { t: "quiz", items: [
        { q: "What does an FDA import alert on a plant mean?", a: ["Free exports", "Products from that plant can be stopped from entering the US", "A tax cut", "New approval"], c: 1, w: "It can cut US revenue from that plant." },
        { q: "Why must US generic makers keep launching new products?", a: ["Government rule", "Prices of old generics fall every year", "Patents never expire", "Doctors demand it"], c: 1, w: "The 'treadmill' of price erosion." },
        { q: "Which business usually has less price pressure?", a: ["US base generics", "India branded generics and specialty drugs", "Old APIs", "Paracetamol exports"], c: 1, w: "Brands and complexity reduce competition." },
        { q: "What is 180-day exclusivity?", a: ["A tax holiday", "First generic challenger gets about 6 months with few rivals", "FDA inspection gap", "Patent extension"], c: 1, w: "Very profitable launch window." },
        { q: "What was Ranbaxy's 2013 settlement about?", a: ["Tax", "Drug safety and data integrity lapses ($500 million)", "Pricing cartel", "Patent theft"], c: 1, w: "Quality culture is critical." },
        { q: "What happened in April 2026 with US tariffs?", a: ["All Indian drugs taxed 100%", "100% tariff on patented drugs; generics exempt for now", "Tariffs removed", "Nothing"], c: 1, w: "Generics, India's main export, were spared for now." },
        { q: "About what share of India's pharma exports went to the US in FY26?", a: ["About 5%", "About 30%", "About 70%", "About 95%"], c: 1, w: "$9.46 bn of $31.1 bn." },
        { q: "What does CDMO mean?", a: ["Central Drug Monitoring Office", "Contract development and manufacturing for other drug companies", "A type of tablet", "A price cap"], c: 1, w: "Indian CDMOs make drugs for global innovators." }
      ] }
    ] }
  ]
};
