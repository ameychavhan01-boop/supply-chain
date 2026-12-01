/* Learn > Sectors > Banks. Text uses **bold** and {sourceKey} for source chips.
   Every number must carry a {sourceKey}. Concepts and formulas need no source. */
module.exports = {
  id: "banks", name: "Banks", icon: "box", chain: "banks",
  tagline: "Banks borrow cheap money from savers and lend it to people and businesses at a higher rate. The gap is their business — and the risk is that some borrowers never pay back.",
  sources: {
    fsr26: { n: "Business Today — RBI Financial Stability Report", u: "https://www.businesstoday.in/latest/corporate/story/bank-npas-may-edge-up-to-1-9-by-fy28-despite-stronger-balance-sheets-rbi-in-financial-stability-report-540134-2026-06-30", d: "30 Jun 2026" },
    fsrpr: { n: "RBI — Financial Stability Report press release", u: "https://www.rbi.org.in/scripts/FS_PressRelease.aspx?prid=63050", d: "30 Jun 2026" },
    crar: { n: "RBI — publication page (CRAR & CET1, March 2026)", u: "https://rbi.org.in/scripts/PublicationReportDetails.aspx?ID=1325", d: "2026", ap: true },
    cr26: { n: "Outlook Money — credit growth FY26 (RBI data)", u: "https://www.outlookmoney.com/banking/bank-credit-growth-surges-by-16-per-cent-in-fy26-beats-deposit-growth", d: "Apr 2026" },
    craug: { n: "Deccan Chronicle — RBI data, August 2026", u: "https://www.deccanchronicle.com/nation/mumbai-bank-credit-growth-accelerates-to-decadal-high-of-191-in-august-1987262", d: "Sep 2026" },
    crjun: { n: "Outlook Money — deposits shift to market investments", u: "https://www.outlookmoney.com/banking/banks-credit-growth-steady-at-1770-per-cent-deposit-growth-slips-to-12-per-cent", d: "Jun 2026" },
    rbiar: { n: "RBI Annual Report (CRR cut to 3%)", u: "https://rbi.org.in/SCRIPTs/AnnualReportPublications.aspx?Id=1463", d: "2026" },
    rbirates: { n: "RBI — current rates (SLR 18%)", u: "https://rbi.org.in/", d: "2026" },
    tp25: { n: "RBI — Report on Trend & Progress, commercial banks", u: "https://rbi.org.in/scripts/PublicationsView.aspx?id=23639", d: "2025–26", ap: true },
    bspsb: { n: "Business Standard — PSB vs private loan share FY25", u: "https://www.business-standard.com/finance/news/public-sector-banks-surpass-private-banks-loan-growth-fy25-125061000411_1.html", d: "Jun 2025" },
    pib18: { n: "Ministry of Finance (PIB) — NPA history", u: "https://static.pib.gov.in/WriteReadData/specificdocs/documents/2025/dec/doc20251210725701.pdf", d: "Dec 2025" },
    aqr: { n: "Business Standard — Asset Quality Review reset NPAs", u: "https://www.business-standard.com/amp/article/companies/asset-quality-review-may-have-permanently-reset-banking-system-npa-119062701065_1.html", d: "Jun 2019" },
    ecl: { n: "Business Today — RBI final ECL rules", u: "https://www.businesstoday.in/india/story/rbi-tightens-bad-loan-recognition-new-norms-push-banks-towards-global-standards-527682-2026-04-27", d: "27 Apr 2026" },
    eclr: { n: "Regnology — RBI ECL directions (transition)", u: "https://www.regnology.net/en/resources/regulatory-topics/reserve-bank-of-indias-ecl-directions/", d: "2026" },
    hdfcm: { n: "HDFC Bank — merger effective 1 July 2023", u: "https://www.hdfc.bank.in/press-release/2023/q2/hdfc-ltd-to-merge-into-hdfc-bank-effective-july-1-2023", d: "Jun 2023" },
    hdfcl: { n: "Business Standard — HDFC Bank loan-deposit ratio after merger", u: "https://www.business-standard.com/amp/companies/news/hdfc-bank-s-ldr-falls-below-100-for-the-first-time-after-merger-125010500430_1.html", d: "Jan 2025" },
    hdfcsp: { n: "S&P Global — HDFC Bank's new CEO test", u: "https://www.spglobal.com/market-intelligence/en/news-insights/articles/2026/10/hdfc-bank-s-new-ceo-faces-test-of-restoring-investor-confidence-107315722", d: "Oct 2026" },
    yesbs: { n: "Business Standard — Yes Bank moratorium, ₹50,000 cap", u: "https://www.business-standard.com/amp/article/finance/govt-puts-yes-bank-under-moratorium-withdrawals-limited-to-rs-50-000-120030501669_1.html", d: "5 Mar 2020" },
    yesrbi: { n: "RBI — Yes Bank press release", u: "https://rbi.org.in/Scripts/BS_PressReleaseDisplay.aspx?prid=49476", d: "Mar 2020" },
    yesend: { n: "Business Standard — Yes Bank moratorium lifted 18 March", u: "https://www.business-standard.com/amp/article/finance/yes-bank-crisis-rbi-s-moratorium-on-lender-to-be-lifted-on-march-18-120031400188_1.html", d: "14 Mar 2020" },
    indus: { n: "Business Standard — IndusInd deputy CEO resigns over accounting lapse", u: "https://www.business-standard.com/companies/news/indusind-bank-s-deputy-ceo-arun-khurana-resigns-amid-accounting-blunder-125042801352_1.html", d: "28 Apr 2025" },
    indus2: { n: "Angel One — IndusInd CEO steps down", u: "https://www.angelone.in/news/share-market/sumant-kathpalia-steps-down-as-indusind-bank-ceo-md-over-derivatives-accounting-lapses", d: "29 Apr 2025", ap: true },
    rw23: { n: "Business Standard — RBI raises risk weights on personal loans & cards", u: "https://business-standard.com/industry/banking/rbi-tightens-norms-increases-risk-weights-for-personal-loan-credit-cards-123111601200_1.html", d: "16 Nov 2023" },
    bt2019: { n: "BloombergQuint — NPAs fell after AQR and IBC", u: "https://www.bloombergquint.com/economy-finance/npas-plunge-to-9-3-in-fy19-deeper-than-rbi-estimate-crisil", d: "2019" }
  },
  sections: [
    { id: "big", title: "The big picture", blocks: [
      { t: "p", x: "A bank does one simple thing: it **takes deposits** from savers and **gives loans** to people and businesses. It pays savers a low interest rate and charges borrowers a higher one. The difference pays for staff, branches, technology and bad loans — what is left is profit." },
      { t: "p", x: "India's economy runs mostly on bank money. When banks lend more, factories expand, people buy homes and cars, and the whole economy speeds up. That is why financial companies — mostly banks — are the biggest group in the Nifty 50, and why every investor must understand them." },
      { t: "kpis", items: [
        { v: "₹224 lakh cr", l: "Bank loans (Aug 2026)", s: "craug" },
        { v: "₹279 lakh cr", l: "Bank deposits (Aug 2026)", s: "craug" },
        { v: "1.8%", l: "Bad loans (gross NPA), Mar 2026 — multi-decade low", s: "fsr26" },
        { v: "17.7%", l: "Capital ratio (CRAR), Mar 2026", s: "crar" }
      ] },
      { t: "note", x: "One-line summary: **a bank is a leveraged bet on borrowers paying back.** Good banks grow loans steadily, keep bad loans low and fund themselves cheaply." }
    ] },
    { id: "types", title: "Types of banks & business models", blocks: [
      { t: "p", x: "Two banks can both be 'banks' and still be completely different businesses. Before judging any bank, ask: **where does its money come from (liabilities)** and **who does it lend to (assets)?**" },
      { t: "players", groups: [
        { g: "By what they lend", items: [
          { n: "Retail-heavy", d: "Home, car, personal loans, cards. Many small borrowers → risk spread out, steady growth, higher margins on unsecured loans but faster bad-loan cycles there." },
          { n: "Corporate-heavy", d: "Big company and project loans. Low margins, big ticket sizes; a few defaults can hurt badly (the 2015-18 crisis came mostly from here)." },
          { n: "MSME / SME", d: "Small businesses. Good margins, needs strong local knowledge; sensitive to economic slowdowns." },
          { n: "Microfinance & rural", d: "Small group loans to women and farmers. Highest margins, but can turn bad suddenly after floods, elections or over-borrowing." },
          { n: "Gold loans, agri, government schemes", d: "Secured by gold or backed by schemes; lower risk, specific rules." }
        ] },
        { g: "By where the money comes from", items: [
          { n: "Strong deposit franchise", d: "Millions of savings and current accounts (high CASA). Cheapest money — the real 'moat' of a bank." },
          { n: "Wholesale / bulk funded", d: "Relies on large fixed deposits and borrowing. Costlier and can run away in a panic." },
          { n: "Government-trust funded (PSBs)", d: "Depositors trust government ownership; gives PSBs a huge, sticky deposit base." }
        ] },
        { g: "Extra businesses (subsidiaries)", items: [
          { n: "Insurance, mutual funds, broking, cards", d: "Large banks own stakes in life/general insurers, AMCs and brokers. These can be worth a big part of the share price — analysts value them separately (sum-of-the-parts)." }
        ] }
      ] },
      { t: "note", x: "Quick test: **a bank with high CASA + retail loans + low bad loans** is usually the highest quality. **A bank funded by bulk deposits that lends fast to risky borrowers** is where accidents happen." }
    ] },
    { id: "players", title: "Who is involved", blocks: [
      { t: "players", groups: [
        { g: "Rule makers", items: [
          { n: "Reserve Bank of India (RBI)", d: "Sets the repo rate (the price of money), gives bank licences, sets how much cash banks must keep, checks bad-loan reporting and can stop a bank from doing business." },
          { n: "Government of India", d: "Owns the public sector banks (SBI, PNB, Bank of Baroda, Canara…). Decides their mergers and adds capital when they need it." },
          { n: "Deposit insurance (DICGC)", d: "An RBI arm that insures small deposits, so ordinary savers trust banks." }
        ] },
        { g: "Banks", items: [
          { n: "Public sector banks (PSBs)", d: "Government-owned. Huge branch networks, very large deposit base, slower but improved in recent years. Example: SBI, the biggest bank in India." },
          { n: "Private banks", d: "Owned by shareholders. Usually better technology, higher profit per rupee and higher valuations. Examples: HDFC Bank, ICICI Bank, Axis, Kotak." },
          { n: "Small finance & payments banks", d: "Newer licences focused on small borrowers (AU Small Finance) or only on payments." },
          { n: "Foreign, co-operative & regional rural banks", d: "Smaller shares of the market; co-op and rural banks serve villages and small towns." }
        ] },
        { g: "Customers", items: [
          { n: "Savers (depositors)", d: "Give the bank its raw material — money. Savings and current accounts are the cheapest; fixed deposits cost more." },
          { n: "Retail borrowers", d: "Home, car, personal and credit-card loans. Usually safe in big numbers, but unsecured loans can turn bad fast." },
          { n: "MSMEs & corporates", d: "Working capital and project loans. Big corporate loans caused India's last bad-loan crisis." },
          { n: "Farmers", d: "Crop and farm loans. RBI requires a set share of loans to go to 'priority sectors' like farming and small business." }
        ] },
        { g: "The plumbing", items: [
          { n: "NPCI / UPI", d: "Runs India's payment rails. Payments bring banks cheap deposits and fee income." },
          { n: "Credit bureaus (CIBIL etc.)", d: "Keep every borrower's repayment record, so banks can judge risk." },
          { n: "IBC courts (NCLT) & ARCs", d: "Where unpaid big loans go for recovery; asset reconstruction companies buy bad loans." },
          { n: "Rating agencies", d: "Rate bank bonds and borrowers (CRISIL, ICRA, CARE)." }
        ] }
      ] }
    ] },
    { id: "money", title: "How the money flows", blocks: [
      { t: "p", x: "Follow a rupee of deposits through a bank. This is the most important picture on this page." },
      { t: "flow", steps: [
        { h: "Deposits come in", d: "Savings & current accounts (CASA) cost very little. Fixed deposits cost more." },
        { h: "Keep a part aside", d: "Some cash stays with RBI (CRR) and some goes into government bonds (SLR)." },
        { h: "Lend the rest", d: "Home, car, business, farm loans earn interest." },
        { h: "Net interest income", d: "Interest earned − interest paid = NII. The main income." },
        { h: "+ Fees", d: "Cards, processing fees, insurance & mutual fund selling." },
        { h: "− Running costs", d: "Staff, branches, technology. Result = operating profit." },
        { h: "− Bad-loan provisions", d: "Money set aside for loans that may not come back." },
        { h: "= Profit", d: "After tax. Kept as capital or paid as dividend." }
      ] },
      { t: "kpis", items: [
        { v: "3%", l: "Cash kept with RBI (CRR) after the 2025 cut", s: "rbiar" },
        { v: "18%", l: "Kept in government bonds (SLR)", s: "rbirates" }
      ] },
      { t: "p", x: "**Net interest margin (NIM)** = NII ÷ average loans and investments. It tells you how much a bank earns on every rupee it puts to work. A bank with many cheap savings accounts (high CASA) has a lower cost of money, so it can earn a higher NIM." },
      { t: "p", x: "**Why profits jump and fall:** a bank's profit is a small number left after subtracting big numbers. If bad-loan provisions go up by a little, profit can fall a lot. That is why provisions are the most watched line in bank results." }
    ] },
    { id: "numbers", title: "Numbers that matter", blocks: [
      { t: "rules", items: [
        { n: "High debt is normal", w: "For a normal company, debt many times bigger than equity is dangerous.", b: "For a bank, deposits ARE the raw material. Banks usually run on about 10 times leverage. RoE ≈ RoA × leverage: Indian banks earned RoA 1.4% and RoE 13.5% in FY25 {tp25}, which means about 9–10 times leverage. Judge a bank by its **capital ratio**, not debt-to-equity." },
        { n: "Sales / EBITDA don't work", w: "For most companies you watch sales and EBITDA.", b: "For banks, 'sales' is interest income, which rises just because rates rise. Watch **NII, NIM and operating profit** instead. EBITDA has no meaning for a bank." },
        { n: "ROCE is useless", w: "ROCE is a key ratio for factories and IT firms.", b: "Deposits are not 'capital employed' in the normal sense, so ROCE gives a meaningless number. Use **RoA** (profit ÷ total assets) and **RoE**." },
        { n: "P/E is not the main tool", w: "Most stocks are valued on P/E.", b: "Bank profits swing with provisions, so P/E jumps around. Banks are valued on **Price ÷ Book value (P/B)** — and on adjusted book value (P/ABV) after removing bad loans not yet provided for." },
        { n: "Cash flow statement confuses", w: "For normal firms, operating cash flow shows quality of profit.", b: "For banks, deposits and loans flow through operating cash flow, so it swings wildly. Use asset quality ratios instead." }
      ] },
      { t: "metrics", items: [
        { n: "NIM (net interest margin)", f: "NII ÷ average interest-earning assets", g: "Higher and stable is better", w: "Shows earning power. Falls when the bank cuts loan rates faster than deposit rates." },
        { n: "CASA ratio", f: "(Current + savings deposits) ÷ total deposits", g: "Higher is better", w: "Cheap money. Hard to copy — needs branches, brand and apps." },
        { n: "Credit-deposit (CD) ratio", f: "Loans ÷ deposits", g: "Too high = depends on costly borrowing", w: "Above ~100% means loans are funded by more than deposits. HDFC Bank went to about 110% after its merger and has been bringing it down {hdfcl}." },
        { n: "Gross NPA %", f: "Bad loans (90+ days unpaid) ÷ total loans", g: "Lower is better", w: "The main health check. System level was 1.8% in March 2026 {fsr26}." },
        { n: "Net NPA %", f: "(Gross NPA − provisions) ÷ net loans", g: "Close to 0 is best", w: "Bad loans not yet covered by provisions — the real hole." },
        { n: "Provision coverage (PCR)", f: "Provisions ÷ gross NPA", g: "Higher is safer", w: "How much of the bad loans is already paid for." },
        { n: "Slippage ratio", f: "New bad loans in the period ÷ loans", g: "Lower is better", w: "The early warning. Rising slippage comes before rising NPA." },
        { n: "Credit cost", f: "Provisions ÷ average loans", g: "Lower is better", w: "Directly hits profit." },
        { n: "Cost-to-income", f: "Operating costs ÷ (NII + other income)", g: "Lower is better", w: "Efficiency. Branch-heavy banks run higher." },
        { n: "RoA", f: "Net profit ÷ average total assets", g: "~1% or more is good for India", w: "The single best profit quality number for a bank. System RoA was 1.4% in FY25 {tp25}." },
        { n: "RoE", f: "Net profit ÷ average equity", g: "15%+ is strong", w: "What shareholders earn. Drives the P/B a bank deserves." },
        { n: "CRAR / CET1", f: "Capital ÷ risk-weighted assets", g: "Well above the RBI minimum", w: "Safety cushion and room to grow. System CRAR 17.7% and CET1 15.3% in March 2026 {crar}." }
      ] },
    ] },
    { id: "value", title: "How to value a bank", blocks: [
      { t: "p", x: "Banks are valued on **book value** — the shareholders' money inside the bank — because a bank's assets (loans) are mostly money, not machines. The question is: **how much profit does the bank earn on that book, for how long, and how safely?**" },
      { t: "p", x: "**Fair P/B ≈ (RoE − growth) ÷ (cost of equity − growth).** A bank earning a high RoE deserves a much higher P/B than one earning a low RoE. This is why private banks with high RoE trade at high P/B and weaker PSBs trade near or below book value." },
      { t: "note", x: "**Example (made-up numbers, only to learn the formula):** RoE 16%, growth 10%, cost of equity 13% → fair P/B = (16−10)÷(13−10) = 2.0 times book. If RoE drops to 13%, fair P/B falls to 1.0 — the share can halve even if the bank is still profitable." },
      { t: "checklist", items: [
        "**Clean the book first.** Subtract net NPAs (and any stressed loans not yet provided) from book value → **adjusted book value (ABV)**. Use P/ABV.",
        "**Separate the subsidiaries.** If a bank owns an insurer, AMC or broker, value them separately (at their market value, minus a holding discount) and subtract from the share price before judging the core bank — this is **sum-of-the-parts (SOTP)**.",
        "**Use normalised RoE.** Don't use one great or terrible year. Look at RoE across a full credit cycle (5–10 years).",
        "**Compare P/B with RoE across banks.** Plot each bank: higher RoE should mean higher P/B. Banks far below the line may be cheap — or have hidden problems.",
        "**Watch the 'growth with quality' premium.** The market pays most for banks that grow loans steadily without bad-loan blow-ups."
      ] },
      { t: "rules", items: [
        { n: "Low P/B is not automatically cheap", w: "A low P/B looks like a bargain.", b: "If the bank earns a low RoE or has hidden bad loans, its book value may be overstated. Many PSBs looked 'cheap' on P/B for years during the NPA crisis while their book value kept shrinking." },
        { n: "Dividend yield matters less", w: "High dividend often signals value.", b: "Growing banks need to keep profit as capital. A high payout may mean low growth — or government demand for dividends (PSBs)." }
      ] }
    ] },
    { id: "moves", title: "What moves bank stocks", blocks: [
      { t: "list", items: [
        "**Interest rate cycle.** When RBI cuts the repo rate, many loans (linked to repo) re-price at once, while fixed deposits re-price slowly — margins can shrink for a while. In 2025-26 RBI said both sides re-priced at a similar pace, so margins stayed broadly stable {tp25}.",
        "**Liquidity.** A CRR cut releases cash that banks can lend. The CRR was cut to 3% in 2025 {rbiar}.",
        "**Credit cycle.** Loan growth was 16% in FY26 {cr26} and about 19% by August 2026 {craug}. Fast growth is good — until it creates the next batch of bad loans 2–3 years later.",
        "**Deposit competition.** When savers move money to mutual funds and SIPs, banks must pay more for deposits. Deposit growth slowed to 12% in mid-2026 partly because of this shift {crjun}.",
        "**Economy & GDP.** Strong growth = more loans and fewer defaults.",
        "**Regulation.** New rules change profits. From 1 April 2027 banks must set aside money for **expected** losses (ECL), not only losses that already happened {ecl}; the impact can be spread over a few years {eclr}.",
        "**Government decisions** for PSBs: capital support, mergers, dividend demands."
      ] },
      { t: "timeline", items: [
        { y: "Mar 2014", h: "Bad loans at 4.1%", d: "Big infrastructure and steel loans from the 2008-12 boom start to go bad.", s: "pib18" },
        { y: "2015", h: "Asset Quality Review", d: "RBI forces banks to admit hidden bad loans. Reported NPAs shoot up.", s: "aqr" },
        { y: "Mar 2018", h: "Peak: 11.46% bad loans", d: "PSB profits wiped out; government pours in capital. The new bankruptcy law (IBC) starts recovering money.", s: "pib18" },
        { y: "Jul 2023", h: "HDFC + HDFC Bank merge", d: "India's biggest bank merger. Loan-deposit ratio jumps to about 110%; return on equity falls to about 14% by FY26.", s: "hdfcsp" },
        { y: "Mar 2026", h: "Bad loans 1.8%", d: "Multi-decade low; RBI projects 1.9% by March 2028 in its baseline case.", s: "fsr26" },
        { y: "Apr 2027", h: "Expected Credit Loss rules start", d: "Banks provide for losses earlier — more conservative profits.", s: "ecl" }
      ] }
    ] },
    { id: "rules", title: "Rules & regulators", blocks: [
      { t: "p", x: "Banking is the most regulated business in India. **A single RBI rule can change a bank's profits overnight**, so a top investor reads RBI circulars, not just company results." },
      { t: "list", items: [
        "**Licence:** only RBI can allow a company to become a bank; promoters' holdings and who can run the bank are controlled.",
        "**Reserves:** a share of deposits must be kept as cash with RBI (CRR, 3% after the 2025 cut {rbiar}) and in government bonds (SLR, 18% {rbirates}). This money earns little or nothing.",
        "**Capital:** banks must hold capital as a % of risk-weighted assets (CRAR / CET1). Risky loans need more capital. In November 2023 RBI raised the risk weight on most personal loans and credit cards to cool down fast unsecured lending {rw23}.",
        "**Bad-loan rules:** a loan unpaid for 90 days becomes an NPA {ecl}. From 1 April 2027, banks must also provide for **expected** losses (ECL) {ecl}.",
        "**Priority sector lending:** a fixed share of loans must go to farms, small businesses and weaker sections — this shapes every bank's loan book.",
        "**Deposit insurance:** DICGC insures small deposits, so ordinary savers don't panic.",
        "**RBI powers:** RBI can stop a bank from opening accounts, issuing cards or paying dividends, replace its board, or put it under a moratorium — as it did with Yes Bank in March 2020 {yesbs}.",
        "**Government as owner:** for PSBs, the government decides mergers, capital injections and top appointments."
      ] }
    ] },
    { id: "cases", title: "Real case studies", blocks: [
      { t: "cases", items: [
        { y: "2015–2018", h: "The NPA crisis", d: "Huge loans to infrastructure, steel and power companies went bad. After RBI's Asset Quality Review forced banks to admit hidden stress, gross NPAs rose to about 11.46% by March 2018.", s: "pib18", l: "Fast corporate lending in a boom becomes bad loans 3–5 years later. Hidden stress ('restructured' loans) always comes out." },
        { y: "Mar 2020", h: "Yes Bank collapse", d: "Yes Bank grew very fast by lending to risky corporates and relied on bulk deposits. RBI put it under a moratorium on 5 March 2020 and capped withdrawals at ₹50,000 per depositor {yesbs}; SBI and other banks put in capital under a reconstruction scheme {yesrbi}, and the moratorium was lifted on 18 March {yesend}.", l: "Fast growth + bulk deposits + concentrated corporate loans = fragile. Shareholders lost most of their money even though depositors were protected." },
        { y: "Jul 2023", h: "HDFC + HDFC Bank merger", d: "The merger brought a huge home-loan book but far fewer deposits; the loan-to-deposit ratio jumped to about 110% {hdfcl} and RoE fell to about 14% by FY26 {hdfcsp}.", l: "Even the best bank's stock can lag for years when its funding is stretched. Liabilities matter as much as assets." },
        { y: "Mar–Apr 2025", h: "IndusInd Bank accounting lapse", d: "The bank found errors in how internal derivative trades were accounted, hitting about 2.27% of its net worth; the deputy CEO resigned on 28 April 2025 {indus} and the CEO the next day {indus2}.", l: "Treasury and accounting quality matter. Sudden management exits are a red flag to study immediately." },
        { y: "Nov 2023", h: "RBI cools unsecured loans", d: "RBI raised risk weights on most personal loans and credit cards after very fast growth {rw23}. Lenders heavy in unsecured loans slowed and later saw more defaults.", l: "When RBI warns about a product, take it seriously — the stocks most exposed often fall for a long time." }
      ] }
    ] },
    { id: "risks", title: "Risks & red flags", blocks: [
      { t: "flags", red: [
        "Slippages (new bad loans) rising for 2–3 quarters in a row.",
        "Loans growing much faster than deposits — the CD ratio keeps climbing.",
        "Fast growth in unsecured loans (personal loans, credit cards, microfinance).",
        "Large 'restructured' or 'special mention' loans — trouble hidden for later.",
        "Low provision coverage: bad loans not paid for yet.",
        "RBI finding more bad loans than the bank reported ('divergence'), or RBI penalties / business bans.",
        "Raising fresh capital again and again — growth eats capital faster than profit creates it.",
        "Sudden top-management exits, or one business group making up a big share of loans."
      ], green: [
        "High and steady CASA ratio.",
        "Healthy RoA for many years, through good and bad times.",
        "Low slippage and high provision coverage.",
        "Loan growth that matches deposit growth.",
        "Capital ratio well above RBI minimum without frequent raises."
      ] }
    ] },
    { id: "check", title: "Checklist: how a pro analyses a bank", blocks: [
      { t: "checklist", items: [
        "**Liabilities first:** CASA ratio, deposit growth vs loan growth, share of retail deposits, cost of funds trend.",
        "**Loan mix:** % retail / unsecured / MSME / corporate / agri. Which part is growing fastest? Fast growth in unsecured or a new segment = ask why.",
        "**Margins:** NIM for the last 8–12 quarters. How much of the loan book is linked to repo (re-prices quickly)?",
        "**Asset quality trend:** slippage ratio, gross and net NPA, provision coverage, restructured and 'SMA-2' (61–90 days overdue) loans.",
        "**Credit cost:** provisions ÷ loans. Is profit growing because provisions fell (temporary) or because NII grew (better)?",
        "**Efficiency:** cost-to-income; is the bank investing in technology or still branch-heavy?",
        "**Capital:** CET1 and CRAR — is there enough to grow for 2–3 years without raising money?",
        "**Profitability:** RoA and RoE across a full cycle; compare with peers.",
        "**Management & governance:** tenure, RBI actions, auditor remarks, divergence in NPAs, insider selling.",
        "**Valuation:** P/ABV vs normalised RoE; subtract subsidiaries (SOTP); compare with peers and the bank's own history."
      ] }
    ] },
    { id: "companies", title: "Real Indian examples", blocks: [
      { t: "p", x: "The big listed banks from the Nifty 500. Numbers from your Screener.in export. For banks, ignore ROCE (see 'Numbers that matter') — and remember sales growth here is mostly interest income." },
      { t: "companies", tickers: ["HDFCBANK", "ICICIBANK", "SBIN", "KOTAKBANK", "AXISBANK", "BANKBARODA", "PNB", "CANBK", "UNIONBANK", "INDIANB", "INDUSINDBK", "IDFCFIRSTB", "FEDERALBNK", "AUBANK"], cols: ["mcap", "pe", "sg", "pg", "price6m"] },
      { t: "p", x: "Public sector banks gave about half of all bank loans in FY25 and grew loans faster than private banks that year — the first time in about 15 years {bspsb}." }
    ] },
    { id: "track", title: "Where to track the sector", blocks: [
      { t: "track", items: [
        { w: "Bank credit & deposit growth", f: "RBI — Weekly Statistical Supplement / sectoral credit data", o: "Fortnightly / monthly", why: "Is lending speeding up or slowing; is deposit growth keeping up?" },
        { w: "Repo rate & policy stance", f: "RBI Monetary Policy Committee statement", o: "About every two months", why: "Direction of rates → margins and loan demand." },
        { w: "System bad loans & stress tests", f: "RBI Financial Stability Report", o: "Twice a year (June, December)", why: "Health of the whole system; early warnings by segment." },
        { w: "Bank-by-bank data", f: "Company results, investor presentations, Basel III disclosures", o: "Quarterly", why: "NIM, CASA, slippages, capital — the real numbers." },
        { w: "Rules & penalties", f: "RBI notifications and press releases", o: "Any day", why: "New risk weights, bans or penalties move stocks immediately." },
        { w: "Market prices", f: "Nifty Bank, Nifty PSU Bank indices (NSE / TradingView)", o: "Daily", why: "How investors feel about the sector." }
      ] }
    ] },
    { id: "words", title: "Words to know", blocks: [
      { t: "terms", items: [
        ["Repo rate", "The rate at which RBI lends to banks. The 'price of money' in India."],
        ["CRR", "Cash Reserve Ratio — share of deposits a bank must keep with RBI, earning nothing."],
        ["SLR", "Statutory Liquidity Ratio — share of deposits a bank must hold in government bonds."],
        ["CASA", "Current Account + Savings Account deposits — the cheapest money a bank gets."],
        ["NII", "Net Interest Income — interest earned minus interest paid."],
        ["NIM", "Net Interest Margin — NII as a % of earning assets."],
        ["NPA", "Non-Performing Asset — a loan unpaid for 90 days or more."],
        ["Slippage", "Loans that turned bad during the period."],
        ["PCR", "Provision Coverage Ratio — how much of bad loans is already provided for."],
        ["Write-off", "Removing a bad loan from the books; recovery may still happen later."],
        ["CRAR / CET1", "Capital ratios — the bank's own money as a % of risky assets."],
        ["Book value", "Shareholders' money in the bank (assets − liabilities)."],
        ["P/B, P/ABV", "Price ÷ book value; ABV removes unprovided bad loans first."],
        ["EBLR", "External Benchmark Lending Rate — loans whose rate moves with the repo rate."],
        ["MCLR", "Older internal benchmark for loan rates; moves slower than repo."],
        ["ECL", "Expected Credit Loss — provide for losses before they happen (from April 2027)."],
        ["IBC", "Insolvency and Bankruptcy Code — the law to recover money from failed companies."],
        ["PSL", "Priority Sector Lending — loans RBI requires for farms, small business, weaker sections."],
        ["SMA-1 / SMA-2", "Special Mention Accounts — loans 31–60 / 61–90 days overdue; the step before NPA."],
        ["Risk weight", "How much capital RBI asks a bank to hold for a type of loan; riskier loans need more."],
        ["Moratorium", "RBI freezes a failing bank's business for a time to protect depositors."],
        ["SOTP", "Sum-of-the-parts — valuing a bank and its subsidiaries separately."],
        ["Cost of funds", "Average interest a bank pays on deposits and borrowings."],
        ["Treasury income", "Profit or loss from trading bonds; swings with interest rates."]
      ] }
    ] },
    { id: "quiz", title: "Quiz", blocks: [
      { t: "quiz", items: [
        { q: "Why is high debt NOT a red flag for a bank?", a: ["Banks never repay deposits", "Deposits are a bank's raw material; capital ratio is the real safety check", "RBI hides bank debt", "Banks have no debt"], c: 1, w: "Deposits are borrowed money a bank uses to make loans. Safety is judged by capital ratios like CRAR and CET1." },
        { q: "Which valuation ratio is most used for banks?", a: ["EV/EBITDA", "Price to sales", "Price to book (P/B)", "PEG"], c: 2, w: "Bank earnings swing with provisions, so investors value banks on book value and the RoE they earn on it." },
        { q: "A bank has a high CASA ratio. What does that usually mean?", a: ["Cheaper funding and better margins", "More bad loans", "Lower capital", "It cannot lend"], c: 0, w: "Savings and current accounts pay little interest, so the bank's cost of money is low." },
        { q: "Which number warns about bad loans EARLIEST?", a: ["Net profit", "Slippage ratio", "Dividend", "Branch count"], c: 1, w: "Slippage shows new loans turning bad now; NPA ratios follow later." },
        { q: "RBI cuts the repo rate. In the short run, what often happens to bank margins?", a: ["They always rise", "They can shrink because repo-linked loans re-price faster than fixed deposits", "Nothing ever changes", "Banks stop lending"], c: 1, w: "Loans linked to the repo rate fall at once; fixed deposits re-price only when they mature." },
        { q: "RoA is 1.4% and RoE is 13.5%. Roughly what leverage does that mean?", a: ["About 2 times", "About 10 times", "About 50 times", "No leverage"], c: 1, w: "RoE ≈ RoA × leverage → 13.5 ÷ 1.4 ≈ 9.6 times." },
        { q: "What was India's bank bad-loan (gross NPA) peak and when?", a: ["About 11.5%, March 2018", "About 2%, March 2026", "About 25%, 2008", "About 5%, 2014"], c: 0, w: "Gross NPAs peaked near 11.46% in March 2018 after the Asset Quality Review." },
        { q: "What changes for banks from 1 April 2027?", a: ["Banks stop paying tax", "Expected Credit Loss provisioning starts", "CRR goes to 0%", "All banks merge"], c: 1, w: "Banks must provide for expected losses, not just losses already visible." },
        { q: "Why is ROCE not useful for banks?", a: ["Banks have no profit", "Deposits are not normal 'capital employed', so the ratio means nothing", "It is always 100%", "RBI bans it"], c: 1, w: "Use RoA and RoE for banks instead." },
        { q: "What happened to Yes Bank depositors in March 2020?", a: ["They lost all money", "Withdrawals were capped at ₹50,000 under an RBI moratorium; SBI-led banks recapitalised the bank", "Nothing happened", "They got double interest"], c: 1, w: "Depositors were protected; shareholders took the big loss." },
        { q: "How do you value a bank that owns a big insurance company?", a: ["Ignore the insurer", "Sum-of-the-parts: value the insurer separately, then the core bank", "Add their P/E ratios", "Use EV/EBITDA"], c: 1, w: "Subsidiaries can be a large part of the price; value them separately." },
        { q: "Which of these is a RED flag?", a: ["CASA rising", "Slippages rising for 3 quarters and fast unsecured loan growth", "Capital ratio well above minimum", "Steady RoA above 1%"], c: 1, w: "Rising slippage plus fast unsecured lending is the classic start of a bad-loan cycle." }
      ] }
    ] }
  ]
};
