/* Learn > Sectors > Insurance. {key} = source chip. */
module.exports = {
  id: "insurance", name: "Insurance", icon: "check", chain: "banks",
  tagline: "Insurers collect premiums today and pay claims later — sometimes decades later. In between they invest the money. They profit by pricing risk correctly, keeping costs low and investing wisely.",
  sources: {
    irdai25: { n: "Angel One — IRDAI FY25 report: penetration 3.7%", u: "https://www.angelone.in/news/economy/life-insurance-penetration-falls-for-third-year-overall-insurance-coverage-stays-flat-in-fy25", d: "Dec 2025" },
    lifepen: { n: "Deccan Chronicle — life penetration falls to 2.7% (IRDAI)", u: "https://deccanchronicle.com/business/life-insurance-penetration-further-falls-to-27-in-fy25-irdai-annual-report-1927344", d: "Dec 2025" },
    health: { n: "Outlook Money — health premiums ₹1.27 lakh crore (IRDAI)", u: "https://www.outlookmoney.com/insurance/irdai-2024-25-annual-report-health-premiums-cross-rs-127-lakh-crore-mark", d: "Dec 2025" },
    missell: { n: "Business Standard — IRDAI: mis-selling a significant concern", u: "https://www.business-standard.com/finance/insurance/mis-selling-indian-insurance-sector-significant-concern-irdai-125123001092_1.html", d: "30 Dec 2025" },
    gst: { n: "Business Today — GST exemption & input tax credit loss", u: "https://www.businesstoday.in/personal-finance/insurance/story/gst-exemption-on-insurance-why-input-tax-credit-loss-worries-insurers-and-what-it-means-for-your-policy-cost-492746-2025-09-05", d: "Sep 2025" },
    lic: { n: "Tribune — LIC investor presentation FY26 (56.7% share)", u: "https://www.tribuneindia.com/news/business/lic-highlights-stronger-profitability-market-leadership-in-investor-presentation/", d: "2026" },
    nbp: { n: "Angel One — life industry new business premium FY26", u: "https://www.angelone.in/news/market-updates/lic-bajaj-allianz-sbi-life-report-higher-premium-collections-as-industry-crosses-4-trillion-in-fy26", d: "Apr 2026", ap: true },
    sv1: { n: "Business Standard — stocks fall after surrender value draft", u: "https://www.business-standard.com/finance/insurance/life-insurance-firms-stocks-under-pressure-after-irdai-s-exposure-draft-123121501052_1.html", d: "Dec 2023" },
    sv2: { n: "Business Standard — IRDAI retains surrender norms, positive", u: "https://www.business-standard.com/amp/industry/news/irdai-retains-surrender-value-norms-positive-for-life-insurers-analysts-124032600858_1.html", d: "Mar 2024" },
    sv3: { n: "Devdiscourse — HDFC Life sees ~100 bps margin hit from surrender value", u: "https://www.devdiscourse.com/article/business/2981063-hdfc-life-sees-100-bps-hit-on-margins-from-higher-surrender-value", d: "2024" }
  },
  sections: [
    { id: "big", title: "The big picture", blocks: [
      { t: "p", x: "Insurance is a promise: you pay a small, sure amount (the **premium**) so that the insurer pays a large, uncertain amount (the **claim**) if something bad happens — death, illness, accident, fire, theft." },
      { t: "p", x: "Insurers hold huge pools of money between collecting premiums and paying claims. **Life insurers** hold money for decades; **general (non-life) insurers** mostly for a year or two. Both invest this money — mainly in government bonds." },
      { t: "kpis", items: [
        { v: "3.7%", l: "Insurance premiums as % of GDP (penetration), FY25 — flat", s: "irdai25" },
        { v: "2.7%", l: "Life insurance penetration, FY25 — falling for 3 years", s: "lifepen" },
        { v: "₹8.86 lakh cr", l: "Life insurance premium income, FY25, +6.73%", s: "lifepen" },
        { v: "₹1.27 lakh cr", l: "Health insurance premiums, FY25, +9.19%", s: "health" },
        { v: "56.7%", l: "LIC's share of life new business premium, FY26", s: "lic" }
      ] },
      { t: "note", x: "One-line summary: **insurance is a long-term compounding business.** Good insurers grow profitable new business every year, and the profit from each policy keeps coming for many years." }
    ] },
    { id: "types", title: "Types of insurance businesses", blocks: [
      { t: "players", groups: [
        { g: "Life insurance", items: [
          { n: "Protection (term plans)", d: "Pays only on death. Cheap for customers, the most profitable product for insurers, and the most useful for society." },
          { n: "Savings — non-participating (non-par)", d: "Guaranteed returns fixed at the start. Good margins, but the insurer carries interest-rate risk." },
          { n: "Savings — participating (par)", d: "Customers share in the insurer's profits through bonuses. Lower margins, lower risk for the insurer." },
          { n: "ULIPs", d: "Unit-linked plans: insurance + market-linked investment. Sells well when markets rise; low margins." },
          { n: "Annuities & pensions", d: "Pay income for life after retirement. Long-term, sensitive to interest rates and longevity." },
          { n: "Group business", d: "Employer and credit-linked covers (for example, insurance sold with a home loan)." }
        ] },
        { g: "General (non-life) insurance", items: [
          { n: "Health", d: "The biggest non-life line. Hospital bills and medical inflation drive claims." },
          { n: "Motor", d: "Third-party cover is compulsory; prices partly set by regulator. Very competitive." },
          { n: "Fire, property, engineering, marine", d: "Commercial risks; big single claims after disasters." },
          { n: "Crop & government schemes", d: "Large volumes, uncertain profits; weather-driven." }
        ] },
        { g: "Others in the chain", items: [
          { n: "Reinsurers", d: "Insure the insurers (GIC Re in India; global giants abroad). Take a share of big risks." },
          { n: "Distributors", d: "Bank branches (bancassurance), agents, brokers, online platforms like Policybazaar." }
        ] }
      ] }
    ] },
    { id: "players", title: "Who is involved", blocks: [
      { t: "players", groups: [
        { g: "Insurers", items: [
          { n: "LIC", d: "Government-owned giant; still the largest life insurer by far — about 56.7% of FY26 new business premium {lic}." },
          { n: "Private life insurers", d: "SBI Life, HDFC Life, ICICI Prudential Life, Max Life (Axis Max Life), Bajaj Allianz Life and others; mostly bank-promoted." },
          { n: "General insurers", d: "Government-owned (New India Assurance and others) and private (ICICI Lombard, Bajaj Allianz General, HDFC ERGO)." },
          { n: "Standalone health insurers", d: "Only health insurance — Star Health, Niva Bupa, Care Health." }
        ] },
        { g: "Around them", items: [
          { n: "IRDAI", d: "The insurance regulator: product approval, commission limits, solvency rules, customer protection." },
          { n: "Banks (bancassurance)", d: "Sell policies through branches; the biggest channel for many private insurers." },
          { n: "Agents & brokers", d: "Millions of agents; brokers for corporate covers; online aggregators." },
          { n: "Hospitals & TPAs", d: "Hospitals treat, third-party administrators process health claims — the main claims cost driver." },
          { n: "Government", d: "Taxes (GST, income-tax benefits), owner of LIC and public general insurers, schemes like crop insurance." }
        ] }
      ] }
    ] },
    { id: "money", title: "How the money flows", blocks: [
      { t: "flow", steps: [
        { h: "Customer pays premium", d: "Once a year or monthly; for life policies often for 10–20+ years." },
        { h: "Pay distributor", d: "Commission to agents, banks, brokers — biggest in the first year." },
        { h: "Run the company", d: "Staff, technology, underwriting, claims processing." },
        { h: "Set aside reserves", d: "Money kept for future claims (actuaries calculate it)." },
        { h: "Invest the float", d: "Mostly government and corporate bonds; some equities." },
        { h: "Pay claims", d: "Deaths, maturities, hospital bills, accidents." },
        { h: "Profit", d: "From pricing (mortality/claims), costs, and investment returns." }
      ] },
      { t: "rules", items: [
        { n: "Life insurers: accounting profit lags", w: "Profit shows how a company did this year.", b: "A life insurer's first-year costs (commissions) are high, so fast-growing insurers can show low accounting profit. The real value created is measured by **Value of New Business (VNB)** — the present value of all future profits from policies sold this year." },
        { n: "General insurers: two engines", w: "One business, one profit line.", b: "General insurers make (or lose) money on **underwriting** (premium minus claims and costs) and earn **investment income** on the float. Many run underwriting losses and still profit from investments." }
      ] }
    ] },
    { id: "numbers", title: "Numbers that matter", blocks: [
      { t: "metrics", items: [
        { n: "APE (life)", f: "Regular premiums + 10% of single premiums", g: "Growing faster than peers", w: "Standard measure of new sales." },
        { n: "VNB & VNB margin (life)", f: "Value of new business ÷ APE", g: "Higher and stable", w: "Profitability of what was sold this year; protection and non-par raise it." },
        { n: "Embedded value (EV) & RoEV (life)", f: "Net worth + value of in-force policies; growth in EV", g: "High RoEV", w: "Main value measure; insurers are valued on it." },
        { n: "Product mix (life)", f: "Share of protection, non-par, par, ULIP, annuity", g: "Balanced", w: "Explains margins and risks." },
        { n: "Persistency (life)", f: "% of policies still paying after 13 / 61 months", g: "Higher is better", w: "Low persistency = mis-selling; future profits disappear." },
        { n: "Combined ratio (general)", f: "Claims ratio + expense ratio", g: "Below 100% = underwriting profit", w: "The core health check of a general insurer." },
        { n: "Claims (loss) ratio (general)", f: "Claims ÷ earned premium", g: "Stable", w: "Pricing accuracy; health medical inflation pushes it up." },
        { n: "Solvency ratio", f: "Available capital ÷ required capital", g: "Comfortably above regulatory minimum", w: "Ability to absorb shocks and grow." },
        { n: "Market share & channel mix", f: "Share of new premium; banca vs agency vs online", g: "Diversified", w: "Dependence on one bank partner is a risk." }
      ] }
    ] },
    { id: "value", title: "How to value an insurer", blocks: [
      { t: "checklist", items: [
        "**Life insurers: P/EV (price ÷ embedded value).** Pay more for insurers that grow VNB fast at high margins with high RoEV.",
        "**Appraisal value logic:** value = EV + (value of future new business). Fast, profitable growth deserves a big premium over EV.",
        "**General insurers: P/E and P/B** against sustainable RoE; check combined ratio across cycles, not one year.",
        "**Investment risk:** check bond quality and how much is in equities — market falls hit solvency.",
        "**Avoid P/E for life insurers:** accounting profit understates value for growing insurers and overstates it for shrinking ones."
      ] }
    ] },
    { id: "moves", title: "What moves insurance stocks", blocks: [
      { t: "list", items: [
        "**Regulation:** surrender-value and commission rules change margins. A strict draft in December 2023 sent life stocks down {sv1}; the softer final rules in March 2024 were seen as positive {sv2}.",
        "**Tax changes:** individual life and health premiums became GST-free from 22 September 2025, but insurers lost input tax credit on their costs {gst}.",
        "**Interest rates:** falling rates make guaranteed products costlier to back but raise bond values; rising rates do the opposite.",
        "**Stock markets:** ULIP sales and some investment income follow equity markets.",
        "**Health claims inflation:** hospital costs and claim frequency drive health insurers' profits.",
        "**Penetration trend:** life penetration fell for a third year to 2.7% in FY25 {lifepen} — a sign of slow underlying growth."
      ] }
    ] },
    { id: "rules", title: "Rules & regulators", blocks: [
      { t: "list", items: [
        "**IRDAI** approves products, sets solvency requirements, caps expenses and commissions, and protects customers.",
        "**Surrender value rules:** customers who exit early must get a fair 'special surrender value'; HDFC Life estimated a gross margin hit of about 100 basis points {sv3}.",
        "**GST:** individual life and health premiums exempt from 22 September 2025; group policies still taxed {gst}.",
        "**Investment rules:** a minimum share of funds must sit in government bonds; limits on equities and single companies.",
        "**Mis-selling:** IRDAI flagged mis-selling as a significant concern in its FY25 report {missell}.",
        "**Ownership:** foreign ownership limits have been raised over time; bank-promoted insurers dominate the private side."
      ] }
    ] },
    { id: "cases", title: "Real case studies", blocks: [
      { t: "cases", items: [
        { y: "Dec 2023 – Mar 2024", h: "The surrender-value scare", d: "IRDAI's draft on surrender values made investors fear big margin cuts and stocks fell up to 8% {sv1}; when the final rules kept most existing charges, stocks rallied {sv2}.", l: "Regulatory drafts can move insurance stocks more than results. Read the final rule, not just the headline." },
        { y: "Sep 2025", h: "GST removed on individual policies", d: "Customers stopped paying 18% GST, but insurers lost credit for GST paid on commissions and expenses, so part of the benefit was eaten up {gst}.", l: "A 'good news' tax change can still squeeze insurer margins. Check who bears the cost." },
        { y: "FY23–FY25", h: "Penetration keeps falling", d: "Life insurance penetration fell three years in a row to 2.7% while overall penetration stayed at 3.7% {irdai25}.", l: "India is 'under-insured', but that does not guarantee fast growth. Product, trust and distribution decide growth." }
      ] }
    ] },
    { id: "risks", title: "Risks & red flags", blocks: [
      { t: "flags", red: [
        "Falling persistency — customers stop paying (often from mis-selling).",
        "VNB growth coming only from risky guaranteed products without proper hedging.",
        "Heavy dependence on one bank partner.",
        "General insurer growing fast while claims + costs stay bigger than premiums (combined ratio above break-even).",
        "Solvency ratio falling towards the minimum; frequent capital raising.",
        "Large equity exposure in investments.",
        "Regulatory penalties or mis-selling complaints rising."
      ], green: [
        "Rising share of protection business.",
        "Stable VNB margins and high RoEV over many years.",
        "High persistency.",
        "Diversified distribution (banca + agency + online).",
        "Underwriting profit (combined ratio below break-even) across cycles (general)."
      ] }
    ] },
    { id: "check", title: "Checklist: how a pro analyses an insurer", blocks: [
      { t: "checklist", items: [
        "**Growth:** APE (life) or gross written premium (general) vs industry.",
        "**Profitability:** VNB margin and RoEV (life); combined ratio and RoE (general).",
        "**Product mix:** protection, non-par, par, ULIP, annuity — and how risks are hedged.",
        "**Persistency:** 13th and 61st month numbers vs peers.",
        "**Distribution:** share of each channel; health of bank partnerships.",
        "**Solvency & investments:** solvency ratio, bond quality, equity share.",
        "**Claims:** claims ratio trend; settlement ratio and complaints.",
        "**Regulation:** exposure to new rules (surrender values, commissions, GST).",
        "**Valuation:** P/EV (life), P/E and P/B (general) vs growth and returns."
      ] }
    ] },
    { id: "companies", title: "Real Indian examples", blocks: [
      { t: "p", x: "Listed insurers and distributors from the Nifty 500. Numbers from your Screener.in export — remember accounting profit is not the best measure for life insurers." },
      { t: "companies", tickers: ["LICI", "SBILIFE", "HDFCLIFE", "ICICILIFE", "MFSL", "ICICIGI", "NIACL", "GICRE", "STARHEALTH", "CANHLIFE", "POLICYBZR"], cols: ["mcap", "pe", "sg", "pg", "price6m"] }
    ] },
    { id: "track", title: "Where to track the sector", blocks: [
      { t: "track", items: [
        { w: "Monthly new business (life)", f: "Life Insurance Council / IRDAI monthly data", o: "Monthly", why: "Sales growth and market share." },
        { w: "Monthly premiums (general)", f: "General Insurance Council / IRDAI data", o: "Monthly", why: "Premium growth by company and line." },
        { w: "Industry report", f: "IRDAI Annual Report", o: "Yearly", why: "Penetration, profits, claims, complaints." },
        { w: "Company results", f: "Quarterly results with VNB, EV, persistency, combined ratio", o: "Quarterly", why: "True profitability." },
        { w: "Rules", f: "IRDAI circulars and exposure drafts", o: "Any time", why: "Margin-changing regulations." },
        { w: "Bond yields", f: "10-year government bond yield", o: "Daily", why: "Investment returns and product pricing." }
      ] }
    ] },
    { id: "words", title: "Words to know", blocks: [
      { t: "terms", items: [
        ["Premium", "What the customer pays for cover."],
        ["Claim", "Money the insurer pays when the insured event happens."],
        ["Float", "Premiums held and invested before claims are paid."],
        ["Penetration", "Premiums as % of GDP."],
        ["Density", "Premium per person."],
        ["APE", "Annualised Premium Equivalent — standard measure of life sales."],
        ["VNB", "Value of New Business — future profits from this year's sales."],
        ["Embedded Value (EV)", "Net worth + value of existing policies."],
        ["RoEV", "Return on Embedded Value."],
        ["Persistency", "Share of policies still paid after a period."],
        ["Surrender value", "Money a customer gets on exiting a policy early."],
        ["Combined ratio", "Claims + expenses as % of premium (general insurance)."],
        ["Solvency ratio", "Capital held vs capital required by IRDAI."],
        ["Bancassurance", "Selling insurance through bank branches."],
        ["Reinsurance", "Insurance for insurers."],
        ["Non-par / par", "Fixed guaranteed returns / returns with profit share."]
      ] }
    ] },
    { id: "quiz", title: "Quiz", blocks: [
      { t: "quiz", items: [
        { q: "Why is accounting profit a poor measure for a growing life insurer?", a: ["Insurers don't pay tax", "First-year commissions are high, while profits come over many years — VNB captures them", "Profits are always zero", "IRDAI hides profits"], c: 1, w: "Use VNB and embedded value." },
        { q: "What does a combined ratio of 105% mean for a general insurer?", a: ["5% underwriting profit", "5% underwriting loss — it relies on investment income", "Solvency is 105%", "Claims fell 5%"], c: 1, w: "Above 100% means claims + costs exceed premiums." },
        { q: "Main valuation measure for life insurers?", a: ["P/E", "P/EV (price to embedded value)", "EV/EBITDA", "Price to sales"], c: 1, w: "EV + growth in profitable new business drive value." },
        { q: "Which product is usually the most profitable for a life insurer?", a: ["ULIP", "Term protection", "Par savings", "Group gratuity"], c: 1, w: "Protection has the highest margins." },
        { q: "Low 13th-month persistency usually signals…", a: ["Great service", "Mis-selling — customers stop paying", "High solvency", "Rising rates"], c: 1, w: "Policies lapsing early destroy future profits." },
        { q: "What happened when individual life & health premiums became GST-free in Sept 2025?", a: ["Insurers gained fully", "Customers saved GST but insurers lost input tax credit on costs", "Premiums doubled", "Nothing changed"], c: 1, w: "Part of the benefit was eaten by lost ITC." },
        { q: "What was India's overall insurance penetration in FY25?", a: ["About 1%", "About 3.7%", "About 10%", "About 25%"], c: 1, w: "Flat at 3.7% of GDP." },
        { q: "Who regulates insurance in India?", a: ["RBI", "SEBI", "IRDAI", "NSE"], c: 2, w: "IRDAI approves products and sets solvency rules." },
        { q: "Why did life insurance stocks fall in December 2023?", a: ["A strict surrender-value draft threatened margins", "LIC listed", "GST was added", "Rates fell"], c: 0, w: "The final rules were softer, and stocks recovered." }
      ] }
    ] }
  ]
};
