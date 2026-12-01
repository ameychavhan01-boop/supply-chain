/* Learn > Sectors > Hospitals & Diagnostics. {key} = source chip. */
module.exports = {
  id: "hospitals", name: "Hospitals & Diagnostics", icon: "plus", chain: "pharma",
  tagline: "Private hospitals and diagnostic labs sell treatment and tests to a growing, ageing and more insured India. The business is about filling beds with complex, well-paid cases and expanding without destroying returns.",
  sources: {
    beds: { n: "Business Standard — battle for beds (occupancy FY26)", u: "https://www.business-standard.com/health/battle-for-beds-private-hospital-capacity-rises-but-demand-keeps-pace-126090101615_1.html", d: "Sep 2026" },
    icra: { n: "ICRA — hospitals outlook FY2027 (ARPOB, revenue)", u: "https://www.icra.in/Research/ViewResearchReport/7044", d: "2026", ap: true },
    plan34: { n: "Business Standard — hospital chains plan 34,000 new beds", u: "https://business-standard.com/health/india-s-leading-hospital-chains-plan-expansion-with-34-000-new-beds-125040700933_1.html", d: "Apr 2025" },
    apollo: { n: "Business Today — Apollo's hospital pipeline", u: "https://www.businesstoday.in/industry/pharma/story/heres-how-apollo-is-expanding-its-hospital-pipeline-532618-2026-05-21", d: "May 2026" },
    margin: { n: "NewKerala — hospital expansion keeps margins range-bound", u: "https://www.newkerala.com/news/a/hospital-expansion-cycle-keep-margins-rangebound-18-per-951.htm", d: "Jun 2026", ap: true },
    health: { n: "Outlook Money — health insurance premiums ₹1.27 lakh crore (IRDAI)", u: "https://www.outlookmoney.com/insurance/irdai-2024-25-annual-report-health-premiums-cross-rs-127-lakh-crore-mark", d: "Dec 2025" }
  },
  sections: [
    { id: "big", title: "The big picture", blocks: [
      { t: "p", x: "Private hospital chains (Apollo, Max, Fortis, Medanta, Narayana, KIMS, Aster, Rainbow) and diagnostic chains (Dr Lal PathLabs and others) serve patients who can pay — directly, through insurance or through government schemes." },
      { t: "p", x: "Demand is strong: more people have health insurance, lifestyle diseases are rising, and India has too few quality hospital beds. The challenge is **building new hospitals fast enough without crushing returns**, because a new hospital takes years to fill." },
      { t: "kpis", items: [
        { v: "63.5%", l: "Average occupancy of 11 listed hospital companies, FY26", s: "beds" },
        { v: "76%", l: "Max Healthcare occupancy, FY26 (Apollo 67%, Fortis 68%)", s: "beds" },
        { v: "34,000", l: "New beds planned by leading chains (announced 2025)", s: "plan34" },
        { v: "₹1.27 lakh cr", l: "Health insurance premiums, FY25 (+9.19%)", s: "health" }
      ] },
      { t: "note", x: "One-line summary: **hospitals are a real-estate-heavy, people-heavy business that rewards scale and complex care.** Watch occupancy, revenue per bed (ARPOB) and the pace of new capacity." }
    ] },
    { id: "types", title: "Types of businesses", blocks: [
      { t: "players", groups: [
        { g: "Hospitals", items: [
          { n: "Multi-specialty tertiary/quaternary", d: "Big city hospitals doing cancer, cardiac, transplants, neuro — highest revenue per bed." },
          { n: "Single-specialty", d: "Children & women (Rainbow), eye, fertility, kidney care — focused, efficient." },
          { n: "Regional chains", d: "Strong in one state/region (KIMS in South India); lower costs, local brand." },
          { n: "Asset-light / O&M", d: "Running hospitals owned by others for a fee; less capital, less control." }
        ] },
        { g: "Diagnostics & others", items: [
          { n: "Diagnostic labs", d: "Blood tests and imaging; volume business with a network of collection centres (Dr Lal PathLabs)." },
          { n: "Pharmacy & digital health", d: "Hospital pharmacies, online pharmacies and teleconsultation (Apollo 24/7)." },
          { n: "Medical devices", d: "Consumables and devices (Poly Medicure)." }
        ] }
      ] }
    ] },
    { id: "players", title: "Who is involved", blocks: [
      { t: "players", groups: [
        { g: "Payers", items: [
          { n: "Out-of-pocket patients", d: "Still a big share in India." },
          { n: "Private health insurance", d: "Growing quickly; insurers negotiate rates and check claims." },
          { n: "Government schemes", d: "Ayushman Bharat (PM-JAY), CGHS — large volumes, lower and fixed rates, delayed payments." },
          { n: "International patients", d: "Medical tourists from Africa, Middle East, South Asia — high-value cases." }
        ] },
        { g: "Inputs", items: [
          { n: "Doctors", d: "The key resource; senior doctors bring patients. Pay models: salary or fee-for-service." },
          { n: "Nurses & staff", d: "Shortages raise wage costs." },
          { n: "Land, buildings, equipment", d: "Big upfront capex; medical equipment needs regular upgrades." },
          { n: "Drugs & consumables", d: "Bought from pharma and device companies; hospital pharmacies earn margins." }
        ] },
        { g: "Rules", items: [
          { n: "State & central regulators", d: "Licences, clinical establishment rules, price caps on some stents/implants." },
          { n: "NABH accreditation", d: "Quality standard required for many insurers and schemes." }
        ] }
      ] }
    ] },
    { id: "money", title: "How the money flows", blocks: [
      { t: "flow", steps: [
        { h: "Build or buy hospital", d: "Land + building + equipment; years before full use." },
        { h: "Hire doctors", d: "Reputation of doctors drives patient flow." },
        { h: "Admit patients", d: "Occupancy × beds × days = patient days." },
        { h: "Earn per bed-day (ARPOB)", d: "Higher for complex surgeries, insured and international patients." },
        { h: "Pay costs", d: "Doctors, staff, drugs, consumables, power, rent." },
        { h: "EBITDA per bed", d: "Mature hospitals earn far more than new ones." }
      ] },
      { t: "p", x: "**Maturity curve:** a new hospital loses money or earns little for the first years while beds fill and doctors build practices. A chain's margin depends on its mix of mature vs new hospitals; heavy expansion keeps margins range-bound {margin}." },
      { t: "p", x: "**ARPOB (average revenue per occupied bed)** rises with case mix (more complex care), price increases and payer mix (more insured, fewer scheme patients). ICRA expects ARPOB to keep rising in FY2027 {icra}." }
    ] },
    { id: "numbers", title: "Numbers that matter", blocks: [
      { t: "metrics", items: [
        { n: "Occupancy", f: "Occupied bed-days ÷ available bed-days", g: "High (mature hospitals)", w: "Utilisation of the asset; listed average 63.5% in FY26 {beds}." },
        { n: "ARPOB", f: "Inpatient revenue ÷ occupied bed-days", g: "Rising", w: "Pricing + case mix." },
        { n: "ALOS", f: "Average length of stay (days)", g: "Falling (efficiency)", w: "Shorter stays = more patients per bed." },
        { n: "EBITDA per bed", f: "EBITDA ÷ operational beds", g: "Rising", w: "True profitability of capacity." },
        { n: "Mature vs new beds", f: "Share of beds older than ~3–5 years", g: "Balanced", w: "Explains margin trends." },
        { n: "Payer mix", f: "% cash, insurance, government, international", g: "More insured/international", w: "Higher realisations." },
        { n: "Capex per bed & ROCE", f: "Cost to build a bed; return on capital", g: "Low cost per bed, high ROCE", w: "Quality of expansion." },
        { n: "Tests per patient (diagnostics)", f: "Volume and realisation per test", g: "Rising", w: "Diagnostic growth drivers." }
      ] }
    ] },
    { id: "value", title: "How to value hospitals", blocks: [
      { t: "checklist", items: [
        "**EV/EBITDA** is standard (capex-heavy, lease-heavy business).",
        "**EV per bed** compared across chains and with recent deals.",
        "**Mature-hospital economics:** value mature hospitals and new projects separately.",
        "**Growth runway:** how many beds will be added, and will they fill?",
        "**Diagnostics:** P/E with focus on volume growth and competition from cheap online labs."
      ] }
    ] },
    { id: "moves", title: "What moves the stocks", blocks: [
      { t: "list", items: [
        "**Occupancy and ARPOB trends** in quarterly results {beds}.",
        "**Expansion announcements** — big capex can worry investors about returns; leading chains planned about 34,000 new beds {plan34}.",
        "**Health insurance growth** — more insured patients = higher realisations {health}.",
        "**Government price rules** (caps on stents/implants, scheme rates).",
        "**Doctor attrition or new competition** in a city.",
        "**Medical tourism** trends and visa policies."
      ] }
    ] },
    { id: "rules", title: "Rules & regulators", blocks: [
      { t: "list", items: [
        "**Clinical Establishments rules** (state and central): licences, standards, price display.",
        "**NABH accreditation** for quality; needed for insurers and schemes.",
        "**Price caps** on certain devices (stents, knee implants) by NPPA.",
        "**Government schemes** (PM-JAY, CGHS) fix package rates.",
        "**Insurance rules** (IRDAI) on cashless claims and settlement timelines."
      ] }
    ] },
    { id: "cases", title: "Real case studies", blocks: [
      { t: "cases", items: [
        { y: "FY26", h: "Occupancy holds despite expansion", d: "Listed chains added beds yet average occupancy stayed at 63.5%; Max reached 76% {beds}.", l: "Strong demand can absorb new capacity — but check each new hospital's ramp-up." },
        { y: "2026", h: "Apollo's new hospital pipeline", d: "Apollo commissioned a 400-bed hospital in Hyderabad as part of a wider expansion {apollo}.", l: "Large expansions lift long-term earnings but weigh on margins for a few years." },
        { y: "FY26–FY27", h: "Margins range-bound during expansion", d: "Analysts expected new capacity to keep hospital margins in a narrow range {margin}.", l: "Don't extrapolate peak margins of mature hospitals onto a chain that is adding many new beds." }
      ] }
    ] },
    { id: "risks", title: "Risks & red flags", blocks: [
      { t: "flags", red: [
        "Occupancy falling as new beds are added.",
        "ARPOB growth only from price hikes, not case mix.",
        "Rising share of low-paying government scheme patients.",
        "Expansion funded by heavy debt.",
        "Senior doctor exits; medical negligence controversies.",
        "Regulatory price caps on key procedures."
      ], green: [
        "High occupancy in mature hospitals.",
        "Rising ARPOB from complex care and insured patients.",
        "Disciplined capex per bed and fast ramp-ups.",
        "Strong brand and doctor retention.",
        "Net cash or low debt."
      ] }
    ] },
    { id: "check", title: "Checklist: how a pro analyses a hospital chain", blocks: [
      { t: "checklist", items: [
        "**Capacity:** operational beds, planned beds and timeline.",
        "**Utilisation:** occupancy by hospital cluster; ALOS.",
        "**Pricing & mix:** ARPOB trend; specialty mix; payer mix.",
        "**Maturity:** mature vs new hospital EBITDA margins.",
        "**Capex discipline:** cost per bed, ROCE, funding mix.",
        "**People:** doctor attrition, nurse availability, wage costs.",
        "**Regulatory exposure:** scheme dependence, price caps.",
        "**Valuation:** EV/EBITDA, EV per bed vs peers and deals."
      ] }
    ] },
    { id: "companies", title: "Real Indian examples", blocks: [
      { t: "p", x: "Listed hospital, diagnostic and medical device companies from the Nifty 500. Numbers from your Screener.in export." },
      { t: "companies", tickers: ["APOLLOHOSP", "MAXHEALTH", "FORTIS", "MEDANTA", "NH", "KIMS", "ASTERDM", "RAINBOW", "LALPATHLAB", "POLYMED"], cols: ["mcap", "pe", "sg", "pg", "roce", "price6m"] }
    ] },
    { id: "track", title: "Where to track the sector", blocks: [
      { t: "track", items: [
        { w: "Occupancy, ARPOB, beds", f: "Company quarterly results & presentations", o: "Quarterly", why: "Core operating trends." },
        { w: "Sector outlook", f: "ICRA / CRISIL hospital reports", o: "Twice a year", why: "Industry growth and margins." },
        { w: "Health insurance", f: "IRDAI / General Insurance Council data", o: "Monthly", why: "Insured patient growth." },
        { w: "Government schemes & prices", f: "NHA (PM-JAY), NPPA notifications", o: "Any time", why: "Rate changes." }
      ] }
    ] },
    { id: "words", title: "Words to know", blocks: [
      { t: "terms", items: [
        ["ARPOB", "Average Revenue Per Occupied Bed (per day)."],
        ["Occupancy", "Share of beds filled."],
        ["ALOS", "Average Length of Stay."],
        ["Tertiary / quaternary care", "Advanced specialist care (transplants, cancer, neuro)."],
        ["Payer mix", "Who pays: cash, insurance, government, international."],
        ["PM-JAY", "Ayushman Bharat government health insurance scheme."],
        ["NABH", "National hospital quality accreditation."],
        ["Brownfield / greenfield", "Expanding existing hospital / building new one."],
        ["Ramp-up", "Time for a new hospital to fill beds and become profitable."],
        ["EV per bed", "Enterprise value ÷ beds — valuation yardstick."]
      ] }
    ] },
    { id: "quiz", title: "Quiz", blocks: [
      { t: "quiz", items: [
        { q: "What does ARPOB measure?", a: ["Beds built", "Revenue per occupied bed per day", "Doctor salaries", "Insurance claims"], c: 1, w: "It rises with complex care and better payer mix." },
        { q: "Why do new hospitals pull down a chain's margins?", a: ["They are illegal", "They take years to fill beds and build doctor practices", "They pay no rent", "They have no patients ever"], c: 1, w: "The maturity curve." },
        { q: "Which payer usually pays hospitals the lowest rates?", a: ["International patients", "Government schemes", "Private insurance", "Cash patients for premium rooms"], c: 1, w: "Scheme rates are fixed and lower." },
        { q: "Average occupancy of listed hospital chains in FY26 was about…", a: ["30%", "63.5%", "95%", "100%"], c: 1, w: "Despite capacity additions." },
        { q: "Main valuation tool for hospitals?", a: ["P/B", "EV/EBITDA (and EV per bed)", "Dividend yield", "Price to deposits"], c: 1, w: "Capex- and lease-heavy business." },
        { q: "A red flag for a hospital chain is…", a: ["Rising ARPOB", "Occupancy falling as new beds are added, funded by debt", "Doctor retention", "High mature-hospital occupancy"], c: 1, w: "Expansion without demand destroys returns." },
        { q: "What does NABH stand for in practice?", a: ["A tax", "Hospital quality accreditation", "A stock index", "A doctor's degree"], c: 1, w: "Needed for many insurers and schemes." }
      ] }
    ] }
  ]
};
