/* Learn › Company case studies (Amey, 4 Dec 2026).
   10 Indian companies that built long-term wealth. ORIGINAL writing; every dated fact points to a source key
   (s: [...]) listed in that company's `src`. "r: 1" = reported by business writers (not from the company itself).
   Today's numbers are NOT typed here: CS reads them live from the locked Nifty 500 card (needs the password). */
window.SC_STORIES = [
{ id: "hdfcbank", n: "HDFC Bank", nse: "HDFCBANK", sec: "Banks", ic: "eqc", since: 1994,
  tag: "A bank that grew big by being boring: safe loans, cheap deposits and the same habits for 30 years.",
  story: [
    "In 1994 HDFC Ltd, India's best-known home-loan company, got permission to start a private bank. HDFC Bank was incorporated in August 1994 and received its banking licence in January 1995.",
    "Aditya Puri ran the bank from 1994 until he retired in October 2020. Under him the bank became famous for doing simple things every year: collect low-cost savings and current-account money, lend carefully, and grow without big mistakes.",
    "It grew by buying other banks too. Times Bank joined in 2000 (the first merger of two new private banks) and Centurion Bank of Punjab in 2008 in a share-swap worth about ₹9,510 crore.",
    "The biggest step came on 1 July 2023: its parent HDFC Ltd merged into the bank. The merger brought a lot of loans but much less deposit money, so the bank had to slow loan growth and chase deposits for the next two years."],
  tl: [
    ["1994", "Incorporated in August by HDFC Ltd", ["hb_wiki", "hb_journey"]],
    ["1995", "Banking licence in January; first branch opens", ["hb_journey"]],
    ["2000", "Times Bank merges in (effective 26 Feb 2000)", ["hb_journey"]],
    ["2008", "Centurion Bank of Punjab joins (about ₹9,510 Cr share swap)", ["hb_wiki"]],
    ["2020", "RBI stops new digital launches and new credit cards after repeated outages (December)", ["hb_rbi"]],
    ["2020", "Sashidhar Jagdishan takes over from Aditya Puri on 27 October", ["hb_ceo"]],
    ["2022", "RBI lifts all curbs on new digital launches (letter dated 11 March 2022)", ["hb_rbi2"]],
    ["2023", "HDFC Ltd merges into the bank on 1 July (42 bank shares for every 25 HDFC shares)", ["hb_wiki"]]],
  moat: [
    ["Cheap money", "A bank earns the gap between what it pays for deposits and what it earns on loans. Savings and current accounts pay very little interest, so a bank with many of them has a cost advantage that is hard to copy."],
    ["Same habits every year", "Investors trusted the bank because its results were steady year after year. Steady results get a higher price (P/E or P/B) from the market."],
    ["Reach", "Branches, ATMs and cards across India bring in both deposits and customers for loans, cards and insurance."]],
  hard: [
    ["2020–22", "Technology outages led the RBI to stop the bank from issuing new credit cards for about 8 months and from new digital launches for about 15 months.", ["hb_rbi", "hb_rbi2"]],
    ["2023–25", "After the merger, loans were about 110% of deposits. The bank chose to grow loans slower than deposits; by 31 March 2025 the ratio was down to 96%.", ["hb_cd"]]],
  lessons: [
    "Big mergers can change what a company looks like. Read what the merger adds (here: loans) and what it does not add (deposits).",
    "Even a great company can face a regulator's ban. Check how fast and how fully the company fixes the problem.",
    "For banks, look at deposit growth and cost of deposits, not only loan growth."],
  watch: ["Deposit growth vs loan growth", "Credit-deposit ratio coming down to normal", "Bad loans (gross NPA) staying low"],
  q: [
    { q: "Why did HDFC Bank slow its loan growth after July 2023?", o: ["The merger added many more loans than deposits", "The RBI banned all lending", "Interest rates went to zero", "It sold its branches"], a: 0, why: "The HDFC Ltd merger brought a big loan book but few deposits, pushing loans to about 110% of deposits." },
    { q: "What did the RBI stop in December 2020?", o: ["New digital launches and new credit cards", "All home loans", "Paying dividends", "Opening new branches"], a: 0, why: "After repeated technology outages, the RBI paused new digital launches and new credit cards." },
    { q: "What gives a bank 'cheap money'?", o: ["Many savings and current accounts", "A high share price", "Big advertising", "Many ATMs only"], a: 0, why: "Savings and current accounts pay low interest, so the bank's cost of money is lower." }],
  src: {
    hb_wiki: ["Wikipedia — HDFC Bank", "https://en.wikipedia.org/wiki/HDFC_Bank"],
    hb_journey: ["HDFC Bank Annual Report FY22 — Our Journey", "https://v.hdfcbank.com/htdocs/common/2022/july/Annual_Report_FY22/our-journey.html"],
    hb_ceo: ["Business Standard — Jagdishan to succeed Puri (4 Aug 2020)", "https://business-standard.com/amp/article/finance/sashidhar-jagdishan-to-succeed-aditya-puri-as-hdfc-bank-ceo-120080400316_1.html"],
    hb_rbi: ["Business Standard — HDFC Bank can issue credit cards again (17 Aug 2021)", "https://business-standard.com/article/finance/hdfc-bank-can-start-issuing-credit-cards-again-as-rbi-eases-curbs-121081701359_1.html"],
    hb_rbi2: ["Business Standard — RBI lifts all curbs on new digital launches (12 Mar 2022)", "https://business-standard.com/article/finance/rbi-lifts-all-restrictions-on-hdfc-bank-s-new-digital-launches-122031200530_1.html"],
    hb_cd: ["Business Standard — CD ratio adjustment (20 Apr 2025)", "https://www.business-standard.com/companies/news/hdfc-bank-cd-ratio-adjustment-in-fy26-will-not-be-as-steep-md-ceo-125042000447_1.html"],
    hb_puri: ["Wikipedia — Aditya Puri", "https://en.wikipedia.org/wiki/Aditya_Puri"] } },

{ id: "bajfin", n: "Bajaj Finance", nse: "BAJFINANCE", sec: "Finance", ic: "bolt", since: 1987,
  tag: "From a small lender for Bajaj scooter buyers to one of India's biggest lenders, by saying yes to loans in minutes.",
  story: [
    "The company began on 25 March 1987 as Bajaj Auto Finance, a lender that helped people buy Bajaj two- and three-wheelers.",
    "In 2007 Sanjiv Bajaj brought in Rajeev Jain to run it. The company moved far beyond vehicle loans into loans for shoppers, small businesses, homes and more, and was later renamed Bajaj Finance.",
    "Its big idea was speed and data: approve small loans quickly at the point where people buy, learn from every customer, and then offer them the next loan. Its 'Insta EMI Card' lets a customer buy on EMI in many shops.",
    "In November 2023 the RBI stopped two of its digital products for not giving borrowers the required Key Fact Statement. The company fixed the process and the RBI lifted the curbs on 2 May 2024, in under six months."],
  tl: [
    ["1987", "Starts on 25 March as Bajaj Auto Finance (vehicle loans)", ["bf_wiki"]],
    ["2007", "Rajeev Jain hired to lead the company", ["bf_wiki", "bf_ken"]],
    ["2023", "RBI stops lending through 'eCOM' and 'Insta EMI Card' (15 Nov)", ["bf_rbi"]],
    ["2024", "RBI lifts both curbs after corrective action (letter of 2 May)", ["bf_rbi"]]],
  moat: [
    ["Data and speed", "Many small loans teach the lender who pays back. Better data → faster yes/no → more customers."],
    ["Cross-selling", "A customer who repaid one EMI loan is easy to offer a second product, at almost no extra cost to find them."],
    ["Cost of money", "A finance company borrows to lend. A strong rating lets it borrow cheaper than smaller rivals."]],
  hard: [
    ["2023–24", "RBI ban on two digital lending products for about 5½ months; analysts estimated a small hit to profit.", ["bf_rbi"]]],
  lessons: [
    "Lenders grow fast in good times. Always check bad loans and credit costs when growth is high.",
    "Rules matter as much as numbers: a missing customer document led to a ban.",
    "Notice how quickly management fixed the problem — that tells you about the culture."],
  watch: ["Gross / net NPA and credit cost", "Cost of borrowing", "Loan growth vs customer growth", "Any RBI action"],
  q: [
    { q: "What did Bajaj Finance start as in 1987?", o: ["A lender for Bajaj vehicle buyers", "A bank", "An insurance company", "A scooter maker"], a: 0, why: "It began as Bajaj Auto Finance, lending to people buying Bajaj two- and three-wheelers." },
    { q: "Why did the RBI stop 'eCOM' and 'Insta EMI Card' in Nov 2023?", o: ["Key Fact Statements were not given to borrowers", "The company ran out of money", "Too many branches", "Low profit"], a: 0, why: "The RBI said required Key Fact Statements were not provided for those loans." },
    { q: "For a lender growing fast, which number should you check most carefully?", o: ["Bad loans (NPA) and credit cost", "Number of ads", "Share price only", "Office size"], a: 0, why: "Fast loan growth can hide future bad loans; NPA and credit cost show the real quality." }],
  src: {
    bf_wiki: ["Wikipedia — Bajaj Finance", "https://en.wikipedia.org/wiki/Bajaj_Finance"],
    bf_ken: ["The Ken — A bank in all but name: Bajaj Finance", "https://the-ken.com/intermission/a-bank-in-all-but-name-bajaj-finance/"],
    bf_rbi: ["Business Standard — RBI lifts curb on eCOM, Insta EMI Card (2 May 2024)", "https://www.business-standard.com/finance/news/rbi-lifts-curb-on-bajaj-finance-s-lending-products-ecom-insta-emi-card-124050201373_1.html"] } },

{ id: "asianpaint", n: "Asian Paints", nse: "ASIANPAINT", sec: "Consumer", ic: "drop", since: 1942,
  tag: "Started in a garage in 1942, number one in Indian paint since 1967 — and now facing its toughest rival.",
  story: [
    "Four friends started Asian Paints in February 1942 in a garage in Girgaon, Mumbai, at a time when imported paint was hard to get during the war.",
    "Instead of chasing big buyers, it focused on small dealers in towns across India and on selling paint in small packs that ordinary families could afford. It has been India's paint market leader since 1967.",
    "Business writers report that in the 1970s it spent about ₹8 crore on a mainframe computer — one of the first private companies in India to do so — to forecast demand and plan supply to dealers.",
    "In February 2024 Grasim (Aditya Birla group) launched Birla Opus with prices about 5–6% below Asian Paints. Paint shares fell and the market started asking how much share the leader would lose."],
  tl: [
    ["1942", "Founded in February in a garage in Mumbai", ["ap_wiki", "ap_site"]],
    ["1967", "Becomes India's paint market leader", ["ap_site"]],
    ["1970s", "Buys a mainframe computer to forecast demand (reported)", ["ap_comp"], 1],
    ["2024", "Birla Opus launches at about a 5–6% discount", ["ap_opus", "ap_opus2"]]],
  moat: [
    ["Reach to dealers", "Paint is sold through thousands of small shops. Being in every shop, with stock always available, is hard for a new company to copy quickly."],
    ["Brand + habit", "Painters and dealers recommend what they know works. Trust built over decades keeps customers coming back."],
    ["Planning with data", "Knowing what each dealer will need next week means less stock stuck and fewer lost sales."]],
  hard: [
    ["2024", "A deep-pocketed new rival (Birla Opus) enters with lower prices; Asian Paints shares hit a 10-month low.", ["ap_opus"]]],
  lessons: [
    "A 'moat' is tested when a rich new rival arrives. Watch market share and margins in the next few years.",
    "Distribution (being in every shop) can matter as much as the product.",
    "Using data early can give a long head start."],
  watch: ["Market share vs Birla Opus, Berger and others", "Operating margin (OPM) vs its 10-year average", "Volume growth vs value growth"],
  q: [
    { q: "Since when has Asian Paints been India's paint market leader?", o: ["1967", "1942", "1991", "2004"], a: 0, why: "The company says it has been market leader since 1967." },
    { q: "What did Birla Opus do when it launched in 2024?", o: ["Priced paints about 5–6% below Asian Paints", "Bought Asian Paints", "Stopped selling paint", "Sold only abroad"], a: 0, why: "Reports said Birla Opus products were priced about 5–6% lower." },
    { q: "Which number best shows whether a new rival is hurting a market leader?", o: ["Market share and margins over time", "Number of ads", "CEO's age", "Head office size"], a: 0, why: "If the leader loses share or cuts prices (lower margins), the rival is hurting it." }],
  src: {
    ap_wiki: ["Wikipedia — Asian Paints", "https://en.wikipedia.org/wiki/Asian_Paints"],
    ap_site: ["Asian Paints — About us", "https://www.asianpaints.com/more/about-us.html"],
    ap_comp: ["Finology Insider — Asian Paints success story (reported)", "https://insider.finology.in/success-stories/asian-paints-story"],
    ap_opus: ["Business Standard — Paint shares after Birla Opus launch (26 Feb 2024)", "https://www.business-standard.com/markets/news/paints-shares-lose-sheen-post-birla-opus-launch-asian-paints-at-10-mth-low-124022600177_1.html"],
    ap_opus2: ["Business Today — Grasim launches Opus at 5–6% discount (19 Mar 2024)", "https://businesstoday.in/latest/corporate/story/paint-war-is-on-grasim-launches-opus-at-5-6-discount-challenges-asian-paints-turf-422039-2024-03-19"] } },

{ id: "titan", n: "Titan Company", nse: "TITAN", sec: "Consumer", ic: "gem", since: 1984,
  tag: "A watch company that became India's most trusted jeweller by fixing one problem: impure gold.",
  story: [
    "Titan was born in 1984 as a joint venture between the Tata group and the Tamil Nadu Industrial Development Corporation (TIDCO). Titan watches arrived in 1987.",
    "In 1994 it started a jewellery brand, Tanishq. The first designs were modern 18-carat pieces, and they did not sell well: Indian families buy gold as savings and want 22 carat.",
    "Tanishq switched to 22-carat jewellery and placed 'Karatmeter' machines in its stores so anyone could check how pure their gold was. Trust became the product. Today every Tanishq store has a Karatmeter.",
    "Jewellery is now Titan's biggest business — over 81% of revenue in FY25 (₹46,571 Cr of ₹57,339 Cr). A 2026 report says TIDCO's original ₹10 crore investment grew to nearly ₹1 lakh crore."],
  tl: [
    ["1984", "Joint venture of Tata group and TIDCO", ["ti_wiki", "ti_bt"]],
    ["1987", "Titan watches launched", ["ti_tata"]],
    ["1993", "Renamed Titan Industries as it moves beyond watches (September)", ["ti_wiki"]],
    ["1994", "Tanishq jewellery brand launched", ["ti_wiki"]],
    ["2026", "TIDCO's ₹10 Cr stake worth nearly ₹1 lakh Cr (report)", ["ti_bt"]]],
  moat: [
    ["Trust", "In jewellery, the buyer cannot easily check purity. A brand that proves purity in front of you wins customers from local jewellers."],
    ["Shift from unorganised to organised", "As more families move from local jewellers to trusted chains, the biggest trusted brand gains the most."],
    ["Learning from failure", "The 18-carat mistake taught Titan what Indian buyers really want."]],
  hard: [
    ["1990s", "Early Tanishq designs (18 carat) did not match how Indians buy gold; the brand had to change course.", ["ti_bld"], 1]],
  lessons: [
    "Find the customer's real fear (here: being cheated on purity) and solve it — that builds a brand.",
    "A failed first product is not the end if management listens and changes fast.",
    "Gold price changes move jewellery sales and profits — read results with the gold price in mind."],
  watch: ["Jewellery growth vs gold price", "Share of studded (diamond) jewellery — higher margin", "New store openings"],
  q: [
    { q: "Why did Tanishq's first designs not sell well?", o: ["They were 18 carat; buyers wanted 22-carat gold as savings", "They were too cheap", "There were no stores", "Gold was banned"], a: 0, why: "Indian families see gold as savings and preferred 22 carat." },
    { q: "What does the Karatmeter do?", o: ["Checks how pure gold is", "Weighs diamonds", "Counts customers", "Prints bills"], a: 0, why: "It lets customers check gold purity in the store." },
    { q: "Who was Titan's partner with Tata in 1984?", o: ["TIDCO (Tamil Nadu govt corporation)", "Timex", "Suzuki", "HDFC"], a: 0, why: "Titan began as a Tata–TIDCO joint venture." }],
  src: {
    ti_wiki: ["Wikipedia — Titan Company", "https://en.wikipedia.org/wiki/Titan_Company"],
    ti_tata: ["Tata.com — Titan heritage", "https://www.tata.com/newsroom/heritage/jrd-titan-xerxes"],
    ti_bt: ["Business Today — How TIDCO turned ₹10 crore into nearly ₹1 lakh crore (14 Jun 2026)", "https://www.businesstoday.in/latest/corporate/story/titan-success-story-how-tidco-turned-rs10-crore-into-nearly-rs1-lakh-crore-536724-2026-06-14"],
    ti_bld: ["Buildd — Tanishq business strategy (reported)", "https://buildd.co/product/tanishq-business-strategy"],
    ti_fy25: ["Free Press Journal — Titan revenue mix FY25", "https://www.freepressjournal.in/amp/business/titan-sees-20-revenue-growth-in-april-june-despite-softening-of-purchase-in-jewellery-division"],
    ti_km: ["Tanishq — How to check gold purity", "https://blog.tanishq.co.in/how-to-check-gold-purity-guide/"] } },

{ id: "pidilite", n: "Pidilite Industries", nse: "PIDILITIND", sec: "Chemicals", ic: "flask", since: 1959,
  tag: "Turned white glue into a brand so strong that 'Fevicol' became the word for glue.",
  story: [
    "Balvant Parekh started a small dye and chemicals business with his brother in the 1950s. In 1959 Fevicol white glue was launched and the company took the name Pidilite.",
    "Glue is cheap, but a carpenter's reputation depends on it. Pidilite made Fevicol the glue carpenters trust and that customers ask for by name — so much that many Indians use 'Fevicol' to mean any white glue.",
    "It then built many more brands on the same idea: small, useful products sold in many shops, where the brand matters more than the price.",
    "In October 2020 it agreed to buy Huntsman's Indian business, which owns Araldite, for about ₹2,100 crore — around 5 times that business's 2019 sales of about ₹400 crore."],
  tl: [
    ["1950s", "Balvant Parekh starts a dye & chemicals trading business", ["pi_bp"]],
    ["1959", "Fevicol launched; company renamed Pidilite", ["pi_wiki"]],
    ["2020", "Agrees to buy Huntsman India (Araldite) for about ₹2,100 Cr (28 Oct)", ["pi_arl"]]],
  moat: [
    ["Brand = product name", "When a brand becomes the everyday word for the product, rivals must fight that habit."],
    ["Tiny cost, big importance", "Glue is a small part of the cost of furniture, but a bad glue ruins the job — so users don't switch to save a few rupees. This gives pricing power."],
    ["Many shops", "Availability in every hardware and stationery shop keeps the brand in front of buyers."]],
  hard: [
    ["2022–23", "Its biggest raw material, VAM (made from oil-linked chemicals), became very costly; gross margin fell sharply for a few quarters, then recovered when VAM fell (about $900 vs $2,000 a tonne a year earlier, Q3 FY24).", ["pi_vam"]]],
  lessons: [
    "Look for products that are cheap but critical — buyers care about trust, not price.",
    "Acquisitions are good when the bought brand fits the same shops and customers.",
    "Check gross margin against raw-material prices to see pricing power."],
  watch: ["Gross margin vs VAM price", "Volume growth in consumer & bazaar segment", "Returns on acquisitions like Araldite"],
  q: [
    { q: "In which year was Fevicol launched?", o: ["1959", "1942", "1987", "2004"], a: 0, why: "Fevicol was introduced in 1959, when the company also became Pidilite." },
    { q: "Why do carpenters rarely switch glue to save money?", o: ["Glue is a tiny cost but a bad glue ruins the work", "Glue is very expensive", "The law says so", "Only one glue exists"], a: 0, why: "Cheap-but-critical products give strong pricing power." },
    { q: "About how much did Pidilite agree to pay for Huntsman India (Araldite) in 2020?", o: ["₹2,100 crore", "₹210 crore", "₹21,000 crore", "₹400 crore"], a: 0, why: "The deal was about ₹2,100 crore; Araldite India's 2019 sales were about ₹400 crore." }],
  src: {
    pi_wiki: ["Wikipedia — Pidilite Industries", "https://en.wikipedia.org/wiki/Pidilite_Industries"],
    pi_bp: ["Wikipedia — Balvant Parekh", "https://en.wikipedia.org/wiki/Balvant_Parekh"],
    pi_arl: ["Business Standard — Pidilite acquires Araldite consumer & bazaar business (29 Oct 2020)", "https://business-standard.com/article/companies/pidilite-acquires-consumer-bazaar-business-of-araldite-for-rs-2-100-cr-120102900415_1.html"],
    pi_vam: ["Business Standard — Pidilite on a high, but sharp margin gains unlikely (12 Mar 2024)", "https://www.business-standard.com/markets/stock-market-news/pidilite-sticks-fevicol-maker-on-a-high-but-sharp-margin-gains-unlikely-124031200399_1.html"],
    pi_word: ["Udayavani — Story of Fevicol, a name synonymous with white glue", "https://udayavani.com/english-news/story-of-fevicol-a-name-synonymous-to-white-glue"] } },

{ id: "tcs", n: "Tata Consultancy Services", nse: "TCS", sec: "IT", ic: "chip", since: 1968,
  tag: "Started as a small Tata division in 1968; became the first Indian listed company worth $100 billion.",
  story: [
    "TCS began on 1 April 1968 as Tata Computer Systems, a division of Tata Sons. F C Kohli, often called the father of Indian IT, led it from 1969.",
    "Its model: do software and technology work for big global clients, with large teams of engineers in India. Long contracts with the same clients make the revenue steady.",
    "TCS listed in August 2004. The IPO was priced at ₹850 and it was described as India's first $1 billion IPO by a private company.",
    "In April 2018 it became the first Indian listed company to reach a market value of $100 billion."],
  tl: [
    ["1968", "Starts on 1 April as Tata Computer Systems", ["tc_tata"]],
    ["1969", "F C Kohli takes charge", ["tc_kohli"]],
    ["2004", "IPO at ₹850; lists on 25 August", ["tc_ipo"]],
    ["2018", "First Indian listed company to hit $100 billion market value", ["tc_100"]]],
  moat: [
    ["Client trust", "Large clients don't easily move core systems to a new vendor; once trusted, TCS keeps getting more work."],
    ["Scale of talent", "Hiring, training and moving very large teams is hard to copy."],
    ["Cash machine", "IT services need few factories, so most profit turns into cash, much of it paid back to shareholders."]],
  hard: [
    ["Any year", "When big clients in the US and Europe cut technology budgets, growth slows for the whole Indian IT industry.", []]],
  lessons: [
    "Asset-light businesses with high ROCE can pay out most of their profit and still grow.",
    "Watch the clients' world: US and Europe spending drives Indian IT.",
    "Rupee vs dollar changes reported growth — look at constant-currency growth."],
  watch: ["Constant-currency revenue growth", "Deal wins (total contract value)", "Operating margin", "Headcount changes"],
  q: [
    { q: "What was TCS's IPO price in 2004?", o: ["₹850", "₹85", "₹2,850", "₹299"], a: 0, why: "TCS's IPO was priced at ₹850 and listed on 25 August 2004." },
    { q: "Why does most of TCS's profit turn into cash?", o: ["It needs few factories (asset-light)", "It sells on long credit", "It has huge debt", "It owns mines"], a: 0, why: "IT services need little capital spending, so profit becomes free cash." },
    { q: "In 2018 TCS became the first Indian listed company to reach what?", o: ["$100 billion market value", "₹100 crore profit", "100 offices", "100,000 clients"], a: 0, why: "TCS crossed $100 billion market capitalisation in April 2018." }],
  src: {
    tc_tata: ["Tata.com — TCS timeline", "https://www.tata.com/about-us/tata-group-our-heritage/tata-consultancy-services-tcs-timeline-1968"],
    tc_kohli: ["Tata.com — F C Kohli and TCS", "https://www.tata.com/newsroom/heritage/fc-kohli-tcs-information-technology"],
    tc_ipo: ["Business Standard — TCS completes 20 years of listing (25 Aug 2024)", "https://business-standard.com/amp/companies/news/tcs-completes-20-years-of-listing-cash-returned-to-shareholders-77-5-124082500447_1.html"],
    tc_100: ["Business Today — TCS market capitalisation crosses $100 bn (23 Apr 2018)", "https://www.businesstoday.in/markets/company-stock/story/tcs-market-capitalisation-rises-infosys-tcs-earnings-weak-rupee-104381-2018-04-23"] } },

{ id: "eicher", n: "Eicher Motors", nse: "EICHERMOT", sec: "Autos", ic: "car", since: 2004, st: "Royal Enfield focus since 2004",
  tag: "A young boss shut 13 of 15 businesses to save one old motorcycle brand — Royal Enfield.",
  story: [
    "Eicher was a group with many businesses, including tractors. Royal Enfield, its old motorcycle brand, was in poor shape. Siddhartha Lal became CEO of Royal Enfield in 2000.",
    "Around 2004–05 he made a bold choice: exit 13 of the group's 15 businesses (the profitable tractor unit was sold to TAFE in 2005) and put all money and focus on Royal Enfield and trucks.",
    "He fixed quality problems like engine issues and oil leaks, and launched the Classic 350 in 2009. Royal Enfield volumes grew about 22% a year between 2010 and 2018.",
    "Trucks went into a 50:50 joint venture with Volvo, VE Commercial Vehicles, in July 2008."],
  tl: [
    ["2000", "Siddhartha Lal becomes Royal Enfield CEO", ["ei_lal"]],
    ["2004–05", "Exits 13 of 15 businesses to focus on Royal Enfield and trucks", ["ei_bs", "ei_lal"]],
    ["2005", "Tractor & engine business sold to TAFE", ["ei_wiki"]],
    ["2008", "VE Commercial Vehicles (50:50 with Volvo) formed in July", ["ei_site"]],
    ["2009", "Classic 350 launched; strong volume growth follows", ["ei_ob"]]],
  moat: [
    ["A brand with a 'feel'", "Royal Enfield sells a style and a community, not just transport — buyers pay more and wait for it."],
    ["Mid-size niche", "It focused on 250–750cc bikes where it had few Indian rivals for many years."],
    ["Focus", "Selling distracting businesses let all money and talent go into the best one."]],
  hard: [
    ["2000s", "Quality complaints (engine problems, oil leaks) had to be fixed before growth could come.", ["ei_bt"]]],
  lessons: [
    "Sometimes the best decision is to stop doing things — focus can create a multibagger.",
    "Fix the product before spending on growth.",
    "A brand with emotional value can keep prices high even when rivals arrive."],
  watch: ["Royal Enfield volumes and exports", "New rivals in 350cc+ (e.g., global brands with Indian partners)", "VECV truck cycle"],
  q: [
    { q: "What bold decision did Siddhartha Lal take around 2004–05?", o: ["Exit 13 of 15 businesses to focus on Royal Enfield and trucks", "Buy 13 new companies", "Close Royal Enfield", "Move to software"], a: 0, why: "He divested 13 of 15 businesses, including tractors, to focus." },
    { q: "Which bike launched in 2009 helped Royal Enfield's growth?", o: ["Classic 350", "Splendor", "Pulsar", "Activa"], a: 0, why: "The Classic 350 (2009) drove strong volume growth." },
    { q: "Who is Eicher's partner in VE Commercial Vehicles?", o: ["Volvo", "Suzuki", "Tata", "Honda"], a: 0, why: "VECV was formed in July 2008 with the Volvo Group." }],
  src: {
    ei_lal: ["Wikipedia — Siddhartha Lal", "https://en.wikipedia.org/wiki/Siddhartha_Lal"],
    ei_wiki: ["Wikipedia — Eicher Motors", "https://en.wikipedia.org/wiki/Eicher_Motors"],
    ei_bs: ["Business Standard — CEO of the year: Racing ahead (17 Mar 2017)", "https://business-standard.com/amp/article/companies/ceo-of-the-year-racing-ahead-117031700863_1.html"],
    ei_site: ["Eicher Motors — Our business", "https://eicher.in/our-business"],
    ei_ob: ["Outlook Business — Siddhartha Lal: an Indian powerhouse on two wheels", "https://www.outlookbusiness.com/the-big-story/lead-story/siddhartha-lal-an-indian-powerhouse-on-two-wheels-6676"],
    ei_bt: ["Business Today — Reviving Royal Enfield Bullet (case study)", "https://www.businesstoday.in/magazine/case-study/reviving-royal-enfield-bullet/story/19892.html"] } },

{ id: "dmart", n: "Avenue Supermarts (DMart)", nse: "DMART", sec: "Retail", ic: "cart", since: 2002,
  tag: "A famous stock-market investor built a supermarket chain on one rule: keep costs so low that prices can stay low.",
  story: [
    "Radhakishan Damani, already well known as a stock-market investor, set up Avenue Supermarts in May 2000. The first DMart store opened in Powai, Mumbai, in 2002.",
    "The plan was simple and strict: sell daily needs at low prices every day, keep stores plain, grow city by city, and prefer to own store buildings instead of renting — so rent never eats the profit.",
    "Neville Noronha joined in 2004 and became CEO in 2007, running the chain for almost two decades. Anshul Asawa, from Unilever, was named to take over after Noronha's term ended in January 2026.",
    "The IPO in March 2017 (₹295–299 a share) was subscribed about 104 times. On listing day, 21 March 2017, the share price roughly doubled."],
  tl: [
    ["2000", "Avenue Supermarts incorporated (12 May)", ["dm_wiki"]],
    ["2002", "First DMart store opens in Powai, Mumbai", ["dm_wiki"]],
    ["2007", "Neville Noronha becomes CEO (joined 2004)", ["dm_mint"]],
    ["2017", "IPO at ₹299, subscribed 104×; lists on 21 March at about ₹604", ["dm_ipo", "dm_bs"]],
    ["2025", "Anshul Asawa named CEO-designate; Noronha to step down after Jan 2026", ["dm_ceo"]]],
  moat: [
    ["Lowest cost", "It owns most of its stores and is reported to pay suppliers in about 10–11 days (much faster than usual), which earns it extra supplier discounts. Low cost lets it keep prices low and still earn."],
    ["Fast stock turns", "Goods sell quickly, so less money is stuck in stock."],
    ["Patient growth", "Opening stores slowly and only where it works avoided the losses many retailers made."]],
  hard: [
    ["Recent years", "Quick-commerce apps (10-minute delivery) compete for the same city shoppers.", ["dm_kotak"], 1]],
  lessons: [
    "In a low-margin business, the company with the lowest cost wins over time.",
    "Owning vs renting real estate changes how much profit a retailer keeps.",
    "Founder discipline (slow, careful growth) can matter more than speed."],
  watch: ["Revenue per square foot", "Same-store sales growth", "Gross margin under competition from quick commerce", "New CEO's choices"],
  q: [
    { q: "Why does DMart prefer to own its store buildings?", o: ["So rent never eats the profit and costs stay low", "Because renting is illegal", "To sell the buildings quickly", "Only for tax"], a: 0, why: "Owning stores keeps long-term costs low, supporting low prices." },
    { q: "Roughly how many times was the DMart IPO subscribed in March 2017?", o: ["About 104 times", "About 2 times", "About 10 times", "Not at all"], a: 0, why: "The ₹1,870 crore issue was subscribed about 104.5 times." },
    { q: "In a low-margin business like supermarkets, who usually wins over time?", o: ["The company with the lowest cost", "The one with most ads", "The one with the biggest head office", "The newest company"], a: 0, why: "Lowest cost allows lowest prices while still earning a profit." }],
  src: {
    dm_wiki: ["Wikipedia — DMart", "https://en.wikipedia.org/wiki/DMart"],
    dm_ipo: ["Chittorgarh — Avenue Supermarts IPO", "https://chittorgarh.com/ipo/avenue-supermarts-ipo/615"],
    dm_bs: ["Business Standard — How did D-Mart shares double on day one? (22 Mar 2017)", "https://www.business-standard.com/article/markets/how-did-d-mart-shares-double-on-day-one-117032200222_1.html"],
    dm_mint: ["Mint (via Magzter) — Noronha interview", "https://www.magzter.com/fr/stories/newspaper/Mint-Mumbai/EVERYONE-FRETS-OVER-ECOMM-TOO-MUCH-WE-DONT-DMARTS-NORONHA"],
    dm_ceo: ["Outlook Business — D-Mart appoints Anshul Asawa as CEO designate", "https://www.outlookbusiness.com/corporate/d-mart-appoints-anshul-asawa-as-ceo-designate-neville-noronha-to-step-down-in-jan-2026"],
    dm_kotak: ["Kotak Neo — DMart's 500th store: the machine nobody can copy (reported)", "https://kotakneo.com/investing-guide/articles/dmart-500th-store-retail-model/"],
    dm_zd: ["Zerodha Daily Brief — Here's how DMart works (reported)", "https://thedailybrief.zerodha.com/p/heres-how-dmart-works"],
    dm_qz: ["Quartz — Damani is listing D-Mart (2017)", "https://qz.com/india/923962/stock-market-maverick-radhakishan-damani-is-listing-d-mart-one-of-indias-most-profitable-retail-chains"] } },

{ id: "maruti", n: "Maruti Suzuki", nse: "MARUTI", sec: "Autos", ic: "car", since: 1981,
  tag: "A government car project that put India on wheels, and slowly became a Japanese-run company.",
  story: [
    "The Indian government set up Maruti Udyog in February 1981 and signed a joint venture with Japan's Suzuki on 2 October 1982. Suzuki started with a 26% stake.",
    "The Maruti 800 began production in December 1983. The first buyer, Harpal Singh, received his keys from Prime Minister Indira Gandhi.",
    "Suzuki raised its stake step by step, and in 2002 the government privatised the company and Suzuki became the majority owner. The name changed to Maruti Suzuki India in 2007.",
    "On 18 July 2012 violence at the Manesar plant killed the company's general manager (HR), Awanish Kumar Dev, and injured about 100 managers. The plant stayed shut for over a month."],
  tl: [
    ["1981", "Maruti Udyog set up by the Government of India (February)", ["ma_wiki"]],
    ["1982", "Joint venture with Suzuki signed (2 October); Suzuki holds 26%", ["ma_wiki", "ma_bs"]],
    ["1983", "Maruti 800 production starts (December)", ["ma_800"]],
    ["2002", "Government privatises; Suzuki becomes majority owner", ["ma_wiki"]],
    ["2012", "Manesar plant violence (18 July); plant shut for over a month", ["ma_stmt", "ma_wh"]]],
  moat: [
    ["Everywhere", "One of the widest sales and service networks in India means a Maruti can be fixed in almost any town — a big reason buyers choose it."],
    ["Low running cost", "Fuel-efficient small cars and cheap spare parts suit Indian buyers who count every rupee."],
    ["Suzuki's technology", "Access to the parent's engines and platforms saves huge R&D costs."]],
  hard: [
    ["2012", "Labour violence at Manesar; a senior manager died and production stopped.", ["ma_stmt"]]],
  lessons: [
    "Distribution and after-sales service can be a moat in autos, not just the car itself.",
    "Check royalty paid to the parent — it affects margins.",
    "Labour relations are a real risk for factories."],
  watch: ["Market share in passenger vehicles (SUV shift)", "Royalty to Suzuki", "EV plans", "Operating margin"],
  q: [
    { q: "Who received the keys to the first Maruti 800?", o: ["Harpal Singh", "Ratan Tata", "Osamu Suzuki", "Rahul Bajaj"], a: 0, why: "Harpal Singh got the keys from PM Indira Gandhi." },
    { q: "When did Suzuki become the majority owner after privatisation?", o: ["2002", "1983", "2012", "1991"], a: 0, why: "The government privatised Maruti in 2002, making Suzuki the majority owner." },
    { q: "What is one of Maruti's biggest advantages?", o: ["Huge sales & service network across India", "No competition", "Only luxury cars", "Government owns it"], a: 0, why: "Service everywhere makes the cars easy to own." }],
  src: {
    ma_wiki: ["Wikipedia — Maruti Suzuki", "https://en.wikipedia.org/wiki/Maruti_Suzuki"],
    ma_bs: ["Business Standard — How the people's car was born (19 Nov 2014)", "https://business-standard.com/article/companies/40-years-ago-and-now-how-the-people-s-car-was-born-and-how-it-stayed-that-way-114111900021_1.html"],
    ma_800: ["Wikipedia — Maruti 800", "https://en.wikipedia.org/wiki/Maruti_800"],
    ma_stmt: ["Maruti Suzuki — Statement on Manesar (July 2012)", "https://www.marutisuzuki.com/corporate/media/press-releases/2012/july/maruti-suzuki-statement-on-manesar-19-july-2012"],
    ma_wh: ["Knowledge at Wharton — Increasing disconnect at Maruti Suzuki", "https://knowledge.wharton.upenn.edu/article/increasing-disconnect-at-maruti-suzuki-a-warning-for-multinationals/"] } },

{ id: "page", n: "Page Industries", nse: "PAGEIND", sec: "Consumer", ic: "thread", since: 1994,
  tag: "It does not own the Jockey brand — it holds the licence — and still became one of India's great compounders.",
  story: [
    "The Genomal family had run Jockey's business in the Philippines for decades. In 1994 they set up Page Industries in Bengaluru with the exclusive licence to make and sell Jockey in India.",
    "Innerwear is a repeat purchase: people buy it every year in good times and bad. Page built factories, a wide shop network and its own exclusive Jockey stores.",
    "It listed in 2007 at an IPO price of ₹360 and added the Speedo licence (swimwear) in 2011.",
    "FY24 was a test: demand slowed and shops held too much stock. Revenue fell 2.8% to about ₹4,582 crore and the company cut its own inventory from about ₹1,595 crore to about ₹1,170 crore."],
  tl: [
    ["1994", "Page Industries set up in Bengaluru with the Jockey licence for India", ["pg_wiki"]],
    ["2007", "IPO at ₹360", ["pg_bt"]],
    ["2011", "Speedo licence for India and Sri Lanka", ["pg_wiki"]],
    ["FY24", "Revenue −2.8% (₹4,581.7 Cr); inventory cut sharply", ["pg_fy24", "pg_q2"]]],
  moat: [
    ["Brand without the brand cost", "Jockey's global brand gives trust; Page focuses on making and selling well in India."],
    ["Repeat buying", "Innerwear wears out and is bought again, giving steady demand."],
    ["Distribution", "Being in many shops and exclusive outlets is hard to copy."]],
  hard: [
    ["FY24", "Weak demand and too much stock in shops; revenue and profit slipped before recovering in the last quarter.", ["pg_fy24"]]],
  lessons: [
    "A licence is a strength and a risk: check when it renews and on what terms.",
    "Inventory piling up in shops is an early warning — watch inventory days.",
    "Even great companies have flat years; what matters is how they fix them."],
  watch: ["Inventory days", "Volume growth (pieces sold)", "Jockey licence renewal terms", "Competition from new brands"],
  q: [
    { q: "Who owns the Jockey brand that Page sells?", o: ["Jockey International — Page holds an exclusive licence", "Page Industries", "The Indian government", "Tata"], a: 0, why: "Page is the exclusive licensee in India; it does not own the brand." },
    { q: "What warning sign showed up for Page in FY24?", o: ["Too much stock in the sales channel and weak demand", "Huge new debt", "Factory fire", "Fraud"], a: 0, why: "Channel inventory was high and demand slow; revenue fell 2.8%." },
    { q: "What was Page's IPO price in 2007?", o: ["₹360", "₹3,600", "₹36", "₹850"], a: 0, why: "Business Today reports the IPO price as ₹360." }],
  src: {
    pg_wiki: ["Wikipedia — Page Industries", "https://en.wikipedia.org/wiki/Page_Industries"],
    pg_bt: ["Business Today — The 'inner' secret to success (India's Best CEOs 2015)", "https://businesstoday.in/magazine/cover-story/indias-best-ceos-2015-sunder-genomals-page-industries-is-ahead-of-competition-with-jockey/story/227088.html"],
    pg_groww: ["Groww Digest — The company that tailored Jockey", "https://digest.groww.in/p/the-company-that-tailored-jockey"],
    pg_fy24: ["Business Standard — Page Q4 earnings miss on high inventory costs (23 May 2024)", "https://www.business-standard.com/companies/news/page-industries-q4-earnings-miss-on-high-inventory-costs-muted-demand-124052300893_1.html"],
    pg_q2: ["NSE — Page Industries Q2 FY24 call transcript", "https://nsearchives.nseindia.com/corporate/PAGEIND_16112023122517_TRANSCRIPTQ2FY2024.pdf"] } }
];
