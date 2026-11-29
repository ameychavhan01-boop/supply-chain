import sys; sys.path.insert(0, __import__('os').path.dirname(__file__))
from common import N, SH, SR, write_chain

BS23 = SR("Business Standard", "https://business-standard.com/finance/personal-finance/in-charts-just-five-commercial-banks-hold-50-of-all-deposits-in-india-123100500331_1.html", "2023")
LICS = SR("Outlook Business (IRDAI data)", "https://www.outlookbusiness.com/corporate/lic-q4-net-profit-jumps-23-to-quarterly-high-of-23420-crore", "FY26")
DEMAT = SR("Outlook Money", "https://www.outlookmoney.com/invest/nsdl-adds-59-lakh-demat-accounts-in-fy26-records-highest-ever-annual-expansion", "Mar–May 2026")
CAMS = SR("SAHI (CAMS results)", "https://www.sahi.com/news/cams-schedules-q1-earnings-call-for-august-4-as-mf-aum-share-hits-68-4244-PE1_COR", "Q4 FY26")
GROWW = SR("Analytics Insight (NSE data)", "https://www.analyticsinsight.net/news/angel-one-beats-zerodha-to-become-indias-no-2-broker-groww-adds-3-lakh-clients", "Oct 2026")
UPI = SR("Outlook Business (NPCI data)", "https://www.outlookbusiness.com/economy-and-policy/phonepe-google-pay-combined-upi-market-share-drops-below-80-for-first-time", "May 2026")
STAR = SR("Star Health FY26 results (ANI via ThePrint)", "https://theprint.in/ani-press-releases/star-health-reports-a-16-increase-in-pat-of-inr-911-crores-in-fy26-vs-fy25-growth-and-operating-metrics-improve-sharply/2918246/", "FY26")

PRIV = ["rbi", "fpi"]   # big private banks: rates + foreign investors (FIIs own a lot of them)
NB = ["rbi", "sbi", "hdfcbank"]  # NBFCs borrow heavily from banks

nodes = [
 # ---------- central banks & regulators ----------
 N("fed", "cb", "US Federal Reserve", "Sets US interest rates — the world's most important rate.", "Higher US rates and a strong dollar pull foreign money out of India; cuts bring it back.", "World markets", "", c="US", mc="Central bank"),
 N("boj", "cb", "Bank of Japan", "Japan's central bank. Cheap yen loans fund many global trades ('yen carry trade').", "When it raises rates, global investors sell risky assets, including Indian shares.", "Japanese banks, global markets", "", c="JP", mc="Central bank"),
 N("rbi", "cb", "Reserve Bank of India (RBI)", "India's central bank — sets the repo rate and regulates banks, NBFCs and payments. Raised the repo rate by 0.25% to 5.50% on 7 Oct 2026, its first hike in over three and a half years.", "Every bank and lender in India depends on its rates, liquidity and rules.", "All banks and NBFCs", "", c="IN", mc="Central bank"),
 N("sebi", "cb", "SEBI", "India's stock-market regulator — rules for exchanges, brokers, mutual funds and listed companies.", "Rule changes (e.g. limits on futures & options trading) can cut exchange and broker earnings quickly.", "Exchanges, brokers, AMCs", "", c="IN", mc="Regulator"),
 N("irdai", "cb", "IRDAI", "India's insurance regulator.", "Commission, product and capital rules change insurers' profits.", "Insurers", "", c="IN", mc="Regulator"),

 # ---------- global money ----------
 N("fpi", "glob", "Foreign portfolio investors (FPIs/FIIs)", "Foreign funds buying and selling Indian shares and bonds. They sold ₹3.04 lakh crore of Indian shares in 2026 up to October, vs ₹1.66 lakh crore in all of 2025.", "When they sell, big banks, brokers and exchanges fall most; when they buy, these lead the rally.", "Indian banks, financials, large companies", "Global funds", ["fed", "boj", "msci", "blackrock", "vanguard", "gic", "jpmorgan", "goldman", "morganstanley"], c="US", mc="Investor group"),
 N("blackrock", "glob", "BlackRock", "World's biggest asset manager. Also runs an Indian mutual-fund joint venture with Jio Financial.", "Its index funds move money in or out of India automatically when index weights change.", "Investors worldwide", "", c="US", x="NYSE: BLK", mc="Mega"),
 N("vanguard", "glob", "Vanguard", "Huge US index-fund company.", "Passive funds follow index weights — big, steady flows into Indian shares.", "Investors worldwide", "", c="US", mc="Unlisted (fund-owned)"),
 N("msci", "glob", "MSCI (index maker)", "Makes the emerging-market stock indexes that global funds copy.", "When MSCI raises or cuts India's weight or adds/removes Indian stocks, foreign funds must buy or sell.", "Global funds", "", c="US", x="NYSE: MSCI", mc="Large"),
 N("jpmorgan", "glob", "JPMorgan Chase", "Biggest US bank; also makes bond indexes followed by global funds.", "Its bond-index decisions bring foreign money into Indian government bonds.", "Global investors", "", c="US", x="NYSE: JPM", mc="Mega"),
 N("goldman", "glob", "Goldman Sachs", "US investment bank and big trader for foreign investors in India.", "Its research and trading influence FII flows.", "Global investors", "", c="US", x="NYSE: GS", mc="Mega"),
 N("morganstanley", "glob", "Morgan Stanley", "US investment bank; a large foreign investor and broker in Indian markets.", "Its India calls influence FII flows.", "Global investors", "", c="US", x="NYSE: MS", mc="Mega"),
 N("gic", "glob", "GIC (Singapore wealth fund)", "Singapore government's investment fund — a major long-term investor in Indian companies.", "Its buying or selling in big Indian stocks matters for prices.", "Indian companies", "", c="SG", mc="Unlisted (state fund)"),
 N("smbc", "glob", "SMBC (Sumitomo Mitsui, Japan)", "Japanese bank. Bought 20% of Yes Bank in Sep 2025 and became its largest shareholder.", "Gives Yes Bank a strong foreign parent.", "Yes Bank", "", c="JP", x="TSE: 8316 (SMFG)", mc="Mega"),
 N("mufg", "glob", "MUFG Bank (Japan)", "Japan's biggest bank. Bought 20% of Shriram Finance for ₹39,618 crore in Apr 2026 — the largest foreign investment in India's financial sector.", "Gives Shriram cheaper funding and a strong partner.", "Shriram Finance", "", c="JP", x="TSE: 8306 (MUFG)", mc="Mega"),
 N("enbd", "glob", "Emirates NBD (Dubai)", "Dubai's biggest bank. Completed buying 60% of RBL Bank on 18 Jun 2026 for about US$2.75 billion; its India branches merge into RBL from 1 Dec 2026.", "Its money and network shape RBL Bank's future.", "RBL Bank", "", c="AE", x="DFM: EMIRATESNBD", mc="Large"),
 N("fairfax", "glob", "Fairfax Financial (Canada)", "Canadian insurance group. Chosen to buy 60.72% of IDBI Bank for about ₹53,000 crore; deal expected to close by end-FY27, pending RBI approval (Oct 2026).", "If it closes, IDBI Bank gets a private owner.", "IDBI Bank", "", c="CA", x="TSX: FFH", mc="Large"),
 N("hsbc", "glob", "HSBC", "Global bank (UK). Partner in Canara HSBC Life Insurance.", "Global HSBC strategy affects its Indian partnerships.", "Canara HSBC Life", "", c="GB", x="LSE: HSBA", mc="Mega"),

 # ---------- market plumbing ----------
 N("nse", "infra", "NSE (National Stock Exchange)", "India's biggest stock exchange — most share and options trading happens here.", "Trading volumes and SEBI rules drive its earnings; an outage stops most trading.", "Brokers, investors", "", ["sebi"], c="IN", mc="Unlisted"),
 N("bse", "infra", "BSE", "Asia's oldest stock exchange (Sensex); grew fast in weekly index options.", "Very sensitive to SEBI rules on futures & options and to competition from NSE.", "Brokers, investors", "", ["sebi"], ["nse"], nse="BSE"),
 N("mcx", "infra", "MCX (Multi Commodity Exchange)", "India's main commodity exchange — gold, silver, crude oil and metals futures.", "Gains when commodity prices swing a lot (more trading).", "Traders, jewellers, companies", "", ["sebi"], nse="MCX"),
 N("iex", "infra", "Indian Energy Exchange (IEX)", "India's main power exchange — electricity is traded here.", "Power-market rules (market coupling) are a risk to its share.", "Power buyers and sellers", "", [], nse="IEX"),
 N("cdsl", "infra", "CDSL", "Depository that holds most Indian demat accounts (BSE is its promoter).", "Earns more as more people open demat accounts and trade.", "Brokers, investors", "", ["sebi", "bse"], ["nsdl"], nse="CDSL", s=SH(80, "≈80% of all demat accounts (18.0 cr of ≈22.5 cr, Mar–May 2026)", DEMAT, True)),
 N("nsdl", "infra", "NSDL", "India's first depository (1996) — fewer accounts than CDSL but holds most of the value (big institutions).", "Steady fee business; follows market values.", "Institutions, banks, brokers", "", ["sebi", "nse"], ["cdsl"], x="NSE: NSDL", mc="Small", s=SH(87, "≈87% of the value held in demat (2026)", DEMAT, True)),
 N("cams", "infra", "CAMS", "Back-office (registrar) for most mutual funds — handles investor records and transactions.", "Grows with mutual-fund money; losing a big fund house would hurt.", "HDFC, ICICI Pru, SBI mutual funds", "", ["sebi"], ["kfintech"], nse="CAMS", s=SH(68, "≈68% of mutual-fund assets serviced (Q4 FY26)", CAMS)),
 N("kfintech", "infra", "KFin Technologies", "The other big mutual-fund registrar (back office); also serves companies and pension funds.", "Grows with mutual-fund money.", "Nippon, UTI and other fund houses", "", ["sebi"], ["cams"], nse="KFINTECH"),
 N("crisil", "infra", "CRISIL", "India's biggest rating and research company (majority owned by S&P Global).", "A downgrade by rating agencies can raise a lender's borrowing costs.", "Banks, NBFCs, companies", "", ["sebi"], nse="CRISIL"),
 N("npci", "infra", "NPCI (runs UPI & RuPay)", "Non-profit owned by banks under RBI — runs UPI, RuPay cards and other payment systems.", "A UPI outage stops most digital payments in India. NPCI has proposed a 30% market-share cap per UPI app.", "Banks, payment apps", "", ["rbi"], c="IN", mc="Unlisted (bank-owned)"),
 N("visa", "infra", "Visa", "World's biggest card network.", "Competes with RuPay and UPI in India.", "Banks, card companies", "", [], ["mastercard", "npci"], c="US", x="NYSE: V", mc="Mega"),
 N("mastercard", "infra", "Mastercard", "Second-biggest global card network.", "Competes with RuPay and UPI in India.", "Banks, card companies", "", [], ["visa", "npci"], c="US", x="NYSE: MA", mc="Mega"),
 N("phonepe", "infra", "PhonePe", "India's biggest UPI app (Walmart-backed).", "A 30% cap on UPI share would force it to lose users.", "Consumers, merchants", "", ["npci"], ["gpay", "paytm"], c="IN", mc="Unlisted", s=SH(46.2, "≈46.2% of UPI transactions (May 2026)", UPI, True)),
 N("gpay", "infra", "Google Pay (Alphabet)", "Google's UPI app — No. 2 in India.", "Also affected by the proposed 30% UPI cap.", "Consumers, merchants", "", ["npci"], ["phonepe", "paytm"], c="US", x="NASDAQ: GOOGL", mc="Mega", s=SH(32.7, "≈32.7% of UPI transactions (May 2026)", UPI, True)),
 N("paytm", "infra", "Paytm (One 97 Communications)", "Payments app, card machines and loan distribution.", "RBI shut its payments bank in 2024; now depends on partner banks and NPCI rules.", "Consumers, merchants", "Partner banks", ["npci", "rbi"], ["phonepe", "gpay"], nse="PAYTM", s=SH(7.9, "≈7.9% of UPI transactions (May 2026)", UPI, True)),
 N("pinelabs", "infra", "Pine Labs", "Card machines and payment software for shops and brands; listed Nov 2025.", "Earns from card and EMI payments at shops.", "Retailers, banks, brands", "", ["visa", "mastercard", "npci"], ["paytm"], nse="PINELABS"),

 # ---------- banks ----------
 N("hdfcbank", "bank", "HDFC Bank", "India's biggest private bank; merged with its parent HDFC Ltd in July 2023.", "Foreign investors own a big part, so FII selling hits it hard; deposit growth is key.", "Households, companies", "Deposits", PRIV, ["icicibank", "sbi"], nse="HDFCBANK", s=SH(9, "≈9% of commercial bank deposits (2023)", BS23, True)),
 N("icicibank", "bank", "ICICI Bank", "India's second-biggest private bank.", "Strong retail lending; moves with FII flows and rates.", "Households, companies", "Deposits", PRIV, ["hdfcbank", "sbi"], nse="ICICIBANK"),
 N("sbi", "bank", "State Bank of India (SBI)", "India's biggest bank, owned by the government.", "Moves with the economy and RBI rates; government decisions matter.", "Households, companies, government", "Deposits", ["rbi"], ["hdfcbank", "icicibank"], nse="SBIN", s=SH(23, "≈23% of commercial bank deposits (2023)", BS23, True)),
 N("kotakbank", "bank", "Kotak Mahindra Bank", "Private bank founded by Uday Kotak; also big in broking and asset management.", "Rates and FII flows drive it.", "Households, companies", "Deposits", PRIV, ["hdfcbank"], nse="KOTAKBANK"),
 N("axisbank", "bank", "Axis Bank", "Third-biggest private bank; bought Citi's India consumer business in 2023.", "Rates and FII flows drive it.", "Households, companies", "Deposits", PRIV, ["icicibank"], nse="AXISBANK"),
 N("pnb", "bank", "Punjab National Bank", "Large government-owned bank.", "Bad loans and RBI rates matter most.", "Households, companies", "Deposits", ["rbi"], ["sbi"], nse="PNB"),
 N("unionbank", "bank", "Union Bank of India", "Large government-owned bank.", "Bad loans and RBI rates matter most.", "Households, companies", "Deposits", ["rbi"], ["sbi"], nse="UNIONBANK"),
 N("bankbaroda", "bank", "Bank of Baroda", "Large government-owned bank with a big overseas business.", "Bad loans and RBI rates matter most.", "Households, companies", "Deposits", ["rbi"], ["sbi"], nse="BANKBARODA"),
 N("indianb", "bank", "Indian Bank", "Government-owned bank (Chennai).", "Bad loans and RBI rates matter most.", "Households, companies", "Deposits", ["rbi"], [], nse="INDIANB"),
 N("canbk", "bank", "Canara Bank", "Large government-owned bank (Bengaluru); partner in Canara HSBC Life.", "Bad loans and RBI rates matter most.", "Households, companies", "Deposits", ["rbi"], ["sbi"], nse="CANBK"),
 N("federalbnk", "bank", "Federal Bank", "Kerala-based private bank with large deposits from Indians working abroad (NRIs).", "Gulf remittances and rates matter.", "Households, NRIs, businesses", "Deposits", PRIV, [], nse="FEDERALBNK"),
 N("idbi", "bank", "IDBI Bank", "Government (30.48%) and LIC (30.24%) are selling 60.72% to Fairfax Financial; expected by end-FY27 after RBI approval.", "Deal approval news moves the stock sharply.", "Households, companies", "Deposits", ["rbi", "fairfax"], [], nse="IDBI"),
 N("mahabank", "bank", "Bank of Maharashtra", "Government-owned bank (Pune).", "Bad loans and RBI rates matter most.", "Households, companies", "Deposits", ["rbi"], [], nse="MAHABANK"),
 N("indusindbk", "bank", "IndusInd Bank", "Hinduja-promoted private bank, big in vehicle and microfinance loans.", "Hit by a derivatives accounting gap in March 2025 — the stock fell at least 20% in one day.", "Vehicle buyers, companies", "Deposits", PRIV, [], nse="INDUSINDBK"),
 N("aubank", "bank", "AU Small Finance Bank", "Largest small finance bank (Jaipur) — vehicle, home and small-business loans.", "Grows with small businesses; sensitive to rates.", "Small businesses, households", "Deposits", PRIV, [], nse="AUBANK"),
 N("idfcfirstb", "bank", "IDFC First Bank", "Private bank formed by the IDFC Bank–Capital First merger (2018); big in retail loans.", "Rates and loan quality matter.", "Households, small businesses", "Deposits", PRIV, [], nse="IDFCFIRSTB"),
 N("bankindia", "bank", "Bank of India", "Large government-owned bank.", "Bad loans and RBI rates matter most.", "Households, companies", "Deposits", ["rbi"], [], nse="BANKINDIA"),
 N("rblbank", "bank", "RBL Bank", "Private bank, now 60% owned by Emirates NBD (since 18 Jun 2026).", "Its new Dubai parent brings capital; Emirates NBD's India branches merge in from 1 Dec 2026.", "Households, businesses", "Deposits", ["rbi", "enbd"], [], nse="RBLBANK"),
 N("iob", "bank", "Indian Overseas Bank", "Government-owned bank (Chennai).", "Bad loans and RBI rates matter most.", "Households, companies", "Deposits", ["rbi"], [], nse="IOB"),
 N("yesbank", "bank", "Yes Bank", "Private bank rescued in 2020; Japan's SMBC bought 20% in Sep 2025 and is now the largest shareholder.", "A strong foreign owner could speed up its recovery.", "Households, companies", "Deposits", ["rbi", "smbc"], [], nse="YESBANK"),
 N("karurvysya", "bank", "Karur Vysya Bank", "Old private bank from Tamil Nadu — loans to small businesses, traders and gold loans.", "Local economy and gold prices matter.", "Small businesses, traders", "Deposits", ["rbi"], [], nse="KARURVYSYA"),
 N("ucobank", "bank", "UCO Bank", "Government-owned bank (Kolkata).", "Bad loans and RBI rates matter most.", "Households, companies", "Deposits", ["rbi"], [], nse="UCOBANK"),
 N("centralbk", "bank", "Central Bank of India", "Government-owned bank.", "Bad loans and RBI rates matter most.", "Households, companies", "Deposits", ["rbi"], [], nse="CENTRALBK"),
 N("bandhanbnk", "bank", "Bandhan Bank", "Kolkata private bank with microfinance roots, strongest in east and north-east India.", "Microfinance repayment problems hit it hard.", "Women borrowers, small businesses", "Deposits", ["rbi"], [], nse="BANDHANBNK"),
 N("cub", "bank", "City Union Bank", "Old private bank from Tamil Nadu — small-business, trader and gold loans.", "Local economy and gold prices matter.", "Small businesses, traders", "Deposits", ["rbi"], [], nse="CUB"),
 N("jkbank", "bank", "Jammu & Kashmir Bank", "Main bank of Jammu & Kashmir, controlled by the J&K government.", "Local economy and government business drive it.", "Households, government, businesses", "Deposits", ["rbi"], [], nse="J&KBANK"),

 # ---------- NBFCs & government lenders ----------
 N("bajfinance", "nbfc", "Bajaj Finance", "One of India's biggest NBFCs — EMI loans for phones and appliances, personal, small-business and home loans.", "Rising rates and slower consumer spending hurt; bank funding costs matter.", "Consumers, small businesses", "Bank loans, bonds", NB, [], nse="BAJFINANCE"),
 N("bajajfinsv", "nbfc", "Bajaj Finserv", "Holding company that owns most of Bajaj Finance and Bajaj's insurance companies.", "Moves with Bajaj Finance and its insurance arms.", "—", "—", ["bajfinance"], [], nse="BAJAJFINSV"),
 N("shriramfin", "nbfc", "Shriram Finance", "India's biggest lender for used trucks and vehicles; Japan's MUFG bought 20% in Apr 2026.", "Truck demand and diesel prices affect its borrowers.", "Truck owners, small businesses", "Bank loans, MUFG", ["rbi", "sbi", "mufg"], ["cholafin"], nse="SHRIRAMFIN"),
 N("cholafin", "nbfc", "Cholamandalam Investment & Finance", "Murugappa group lender — vehicle, home and small-business loans.", "Vehicle sales and rates drive it.", "Vehicle buyers, small businesses", "Bank loans", NB, ["shriramfin"], nse="CHOLAFIN"),
 N("jiofin", "nbfc", "Jio Financial Services", "Split from Reliance in 2023 — lending, payments, insurance broking and a mutual fund JV with BlackRock.", "Seen as a long-term growth story; actual earnings are still small.", "Consumers, merchants", "Reliance group", ["rbi", "blackrock"], [], nse="JIOFIN"),
 N("tatacap", "nbfc", "Tata Capital", "Tata group's lending arm — personal, business and home loans; listed in Oct 2025.", "Rates and loan quality matter.", "Consumers, businesses", "Bank loans, bonds", NB, [], nse="TATACAP"),
 N("bajajhldng", "nbfc", "Bajaj Holdings & Investment", "Investment company holding stakes in Bajaj Finserv and Bajaj Auto.", "Moves with the Bajaj companies it owns.", "—", "—", ["bajajfinsv"], [], nse="BAJAJHLDNG"),
 N("abcapital", "nbfc", "Aditya Birla Capital", "Aditya Birla group's financial arm — loans, insurance and a mutual fund stake.", "Rates and loan quality matter.", "Consumers, businesses", "Bank loans", NB, [], nse="ABCAPITAL"),
 N("pfc", "nbfc", "Power Finance Corporation (PFC)", "Government lender to the power sector; owns the majority of REC.", "Power-sector health and government policy drive it.", "Power companies, state utilities", "Bonds", ["rbi"], ["rec"], nse="PFC"),
 N("irfc", "nbfc", "Indian Railway Finance Corp (IRFC)", "Borrows money to buy trains and wagons for Indian Railways, then leases them to the Railways.", "Earnings depend on the Railways' borrowing plans.", "Indian Railways", "Bonds", ["rbi"], [], nse="IRFC"),
 N("muthootfin", "nbfc", "Muthoot Finance", "India's biggest gold-loan company.", "Higher gold prices let customers borrow more; gold-loan rules matter.", "Households, small traders", "Bank loans, bonds", NB, ["manappuram"], nse="MUTHOOTFIN"),
 N("rec", "nbfc", "REC Ltd", "Government lender to power projects; majority owned by PFC.", "Power-sector health drives it.", "Power companies, state utilities", "Bonds", ["rbi", "pfc"], ["pfc"], nse="RECLTD"),
 N("ltf", "nbfc", "L&T Finance", "L&T group lender — rural, two-wheeler, home and personal loans.", "Rural incomes and rates matter.", "Rural borrowers, consumers", "Bank loans", NB, [], nse="LTF"),
 N("bajajhfl", "nbfc", "Bajaj Housing Finance", "Bajaj Finance's home-loan company; listed Sep 2024.", "Home demand and rates drive it.", "Home buyers, builders", "Bank loans", ["rbi", "bajfinance"], [], nse="BAJAJHFL"),
 N("sbicard", "nbfc", "SBI Cards", "Big credit-card company, a subsidiary of SBI.", "Card spending and bad debts drive it.", "Card users", "SBI, bank loans", ["rbi", "sbi", "visa", "mastercard"], [], nse="SBICARD"),
 N("sundarmfin", "nbfc", "Sundaram Finance", "Chennai lender for cars and commercial vehicles.", "Vehicle sales and rates matter.", "Vehicle buyers", "Bank loans", NB, [], nse="SUNDARMFIN"),
 N("hdbfs", "nbfc", "HDB Financial Services", "HDFC Bank's NBFC — consumer, vehicle and business loans; listed July 2025.", "Rates and loan quality matter.", "Consumers, small businesses", "HDFC Bank", ["rbi", "hdfcbank"], [], nse="HDBFS"),
 N("piramalfin", "nbfc", "Piramal Finance", "Piramal group's lending company — home and small-business loans.", "Rates and real-estate loan quality matter.", "Home buyers, small businesses", "Bank loans", NB, [], nse="PIRAMALFIN"),
 N("aiil", "nbfc", "Authum Investment & Infrastructure", "Mumbai investment company (NBFC) that invests in shares and gives loans.", "Moves with the value of its investments.", "—", "—", ["rbi"], [], nse="AIIL"),
 N("poonawalla", "nbfc", "Poonawalla Fincorp", "Cyrus Poonawalla group lender — consumer and small-business loans.", "Rates and loan quality matter.", "Consumers, small businesses", "Bank loans", NB, [], nse="POONAWALLA"),
 N("mmfin", "nbfc", "Mahindra & Mahindra Financial", "Mahindra group lender for tractors, cars and vehicles in rural India.", "Monsoon and rural incomes drive repayments.", "Rural vehicle buyers", "Bank loans", NB, [], nse="M&MFIN"),
 N("ireda", "nbfc", "IREDA", "Government lender to solar, wind and other renewable projects.", "Grows with India's green-power push.", "Renewable developers", "Bonds, bank loans", ["rbi"], ["pfc", "rec"], nse="IREDA"),
 N("lichsgfin", "nbfc", "LIC Housing Finance", "LIC's home-loan company.", "Home-loan rates and demand drive it.", "Home buyers", "Bank loans, bonds", ["rbi"], ["bajajhfl", "pnbhousing"], nse="LICHSGFIN"),
 N("hudco", "nbfc", "HUDCO", "Government lender for housing and city infrastructure projects.", "Government and state project spending drive it.", "State agencies, builders", "Bonds", ["rbi"], [], nse="HUDCO"),
 N("pnbhousing", "nbfc", "PNB Housing Finance", "Home-loan company (PNB is a shareholder).", "Home demand and rates drive it.", "Home buyers", "Bank loans", NB, ["lichsgfin"], nse="PNBHOUSING"),
 N("tatainvest", "nbfc", "Tata Investment Corporation", "Holds shares of Tata group and other listed companies.", "Moves with Tata group share prices.", "—", "—", [], [], nse="TATAINVEST"),
 N("iifl", "nbfc", "IIFL Finance", "Gold loans plus home and small-business loans.", "Gold prices and gold-loan rules matter.", "Households, small businesses", "Bank loans", NB, ["muthootfin", "manappuram"], nse="IIFL"),
 N("cholahldng", "nbfc", "Cholamandalam Financial Holdings", "Holding company owning Cholamandalam Investment & Finance and Chola MS General Insurance.", "Moves with Cholamandalam Finance.", "—", "—", ["cholafin"], [], nse="CHOLAHLDNG"),
 N("manappuram", "nbfc", "Manappuram Finance", "Big gold-loan company from Kerala.", "Gold prices and gold-loan rules matter.", "Households, small traders", "Bank loans", NB, ["muthootfin"], nse="MANAPPURAM"),
 N("cgcl", "nbfc", "Capri Global Capital", "Small-business, gold and home loans.", "Rates and loan quality matter.", "Small businesses, households", "Bank loans", NB, [], nse="CGCL"),
 N("aadharhfc", "nbfc", "Aadhar Housing Finance", "Affordable home loans for low-income families (Blackstone-backed).", "Low-income demand and rates matter.", "Low-income home buyers", "Bank loans, NHB", NB, ["aavas", "aptus"], nse="AADHARHFC"),
 N("ifci", "nbfc", "IFCI", "Old government development-finance institution.", "Government support drives it.", "Companies", "Government", ["rbi"], [], nse="IFCI"),
 N("creditacc", "nbfc", "CreditAccess Grameen", "One of India's largest microfinance lenders — small loans to rural women.", "Microfinance repayment problems (over-borrowing) hit it hard.", "Rural women borrowers", "Bank loans", NB, ["bandhanbnk"], nse="CREDITACC"),
 N("sammaancap", "nbfc", "Sammaan Capital", "Home and property loans (formerly Indiabulls Housing Finance).", "Real-estate loan quality matters.", "Home buyers, builders", "Bank loans", NB, [], nse="SAMMAANCAP"),
 N("fivestar", "nbfc", "Five-Star Business Finance", "Small-business loans against property, mainly in south India.", "Small-business cash flows matter.", "Small businesses", "Bank loans", NB, [], nse="FIVESTAR"),
 N("homefirst", "nbfc", "Home First Finance", "Affordable home loans.", "Low-income demand and rates matter.", "Low-income home buyers", "Bank loans", NB, ["aavas", "aptus"], nse="HOMEFIRST"),
 N("canfinhome", "nbfc", "Can Fin Homes", "Home-loan company promoted by Canara Bank.", "Rates and home demand matter.", "Home buyers", "Canara Bank, bank loans", ["rbi", "canbk"], [], nse="CANFINHOME"),
 N("aptus", "nbfc", "Aptus Value Housing Finance", "Affordable home loans in south India.", "Low-income demand and rates matter.", "Low-income home buyers", "Bank loans", NB, ["aavas", "homefirst"], nse="APTUS"),
 N("aavas", "nbfc", "AAVAS Financiers", "Affordable home loans, mainly in Rajasthan and north/west India.", "Low-income demand and rates matter.", "Low-income home buyers", "Bank loans", NB, ["aptus", "homefirst"], nse="AAVAS"),

 # ---------- insurers & fund houses ----------
 N("lici", "save", "LIC (Life Insurance Corporation)", "India's biggest insurer (government-owned) and the biggest Indian investor in Indian shares and bonds.", "Its huge investments move with the stock market; private insurers keep taking share.", "Households", "Agents, banks", ["irdai"], ["sbilife", "hdfclife"], nse="LICI", s=SH(56.66, "56.66% of new life-insurance premium (FY26)", LICS)),
 N("sbilife", "save", "SBI Life Insurance", "Life insurer sold mainly through SBI branches.", "SBI's reach drives sales.", "Households", "SBI branches", ["irdai", "sbi"], ["hdfclife", "lici"], nse="SBILIFE"),
 N("hdfclife", "save", "HDFC Life Insurance", "Large private life insurer, sold a lot through HDFC Bank.", "Bank sales and tax rules matter.", "Households", "HDFC Bank", ["irdai", "hdfcbank"], ["sbilife", "icicilife"], nse="HDFCLIFE"),
 N("icicilife", "save", "ICICI Prudential Life Insurance", "Private life insurer (ICICI Bank with UK's Prudential).", "Bank sales and market-linked products matter.", "Households", "ICICI Bank", ["irdai", "icicibank"], ["hdfclife"], nse="ICICILIFE"),
 N("mfsl", "save", "Max Financial Services", "Owns Axis Max Life Insurance, sold largely through Axis Bank.", "Axis Bank partnership drives sales.", "Households", "Axis Bank", ["irdai", "axisbank"], [], nse="MFSL"),
 N("canhlife", "save", "Canara HSBC Life Insurance", "Life insurer of Canara Bank and HSBC; listed Oct 2025.", "Canara Bank branches drive sales.", "Households", "Canara Bank", ["irdai", "canbk", "hsbc"], [], nse="CANHLIFE"),
 N("icicigi", "save", "ICICI Lombard General Insurance", "Largest private general insurer — motor, health and business insurance.", "Car sales and health claims drive it.", "Households, companies", "Banks, agents", ["irdai", "icicibank"], ["niacl"], nse="ICICIGI"),
 N("starhealth", "save", "Star Health Insurance", "India's biggest stand-alone health insurer.", "Hospital costs and claims drive profit.", "Families", "Agents, online", ["irdai"], ["icicigi"], nse="STARHEALTH", s=SH(31, "≈31% of retail health insurance (FY26, company)", STAR, True)),
 N("niacl", "save", "New India Assurance", "India's biggest general insurer (government-owned).", "Motor, health and crop claims drive profit.", "Households, companies, government", "Agents", ["irdai"], ["icicigi"], nse="NIACL"),
 N("gicre", "save", "GIC Re", "India's main reinsurer (insures the insurers), government-owned.", "Big disasters (floods, cyclones) raise its claims.", "Indian insurers", "", ["irdai"], [], nse="GICRE"),
 N("sbimf", "save", "SBI Funds Management (SBI Mutual Fund)", "India's biggest mutual-fund house (SBI's fund arm).", "Grows with SIP money and markets.", "Investors", "SBI branches", ["sebi", "cams"], ["hdfcamc", "icicamc"], c="IN", mc="Unlisted"),
 N("hdfcamc", "save", "HDFC Asset Management", "One of India's biggest mutual-fund houses.", "Earns a fee on assets — rises with markets and SIP inflows.", "Investors", "HDFC Bank, distributors", ["sebi", "cams"], ["icicamc", "sbimf"], nse="HDFCAMC"),
 N("icicamc", "save", "ICICI Prudential AMC", "Large mutual-fund house; listed Dec 2025.", "Earns a fee on assets — rises with markets and SIP inflows.", "Investors", "ICICI Bank, distributors", ["sebi", "cams"], ["hdfcamc", "sbimf"], nse="ICICIAMC"),
 N("namindia", "save", "Nippon Life India AMC", "Large mutual-fund house owned by Japan's Nippon Life.", "Earns a fee on assets — rises with markets.", "Investors", "Distributors", ["sebi", "kfintech"], [], nse="NAM-INDIA"),
 N("abslamc", "save", "Aditya Birla Sun Life AMC", "Mutual-fund house of Aditya Birla group and Canada's Sun Life.", "Earns a fee on assets — rises with markets.", "Investors", "Distributors", ["sebi"], [], nse="ABSLAMC"),
 N("utiamc", "save", "UTI AMC", "One of India's oldest fund houses; also manages pension money.", "Earns a fee on assets — rises with markets.", "Investors", "Distributors", ["sebi", "kfintech"], [], nse="UTIAMC"),

 # ---------- brokers, wealth & fintech ----------
 N("groww", "broker", "Groww (Billionbrains Garage Ventures)", "India's biggest stock broker by active clients; listed Nov 2025.", "Trading activity and SEBI rules on options drive revenue.", "Retail investors", "NSE, BSE, CDSL", ["sebi", "nse", "bse", "cdsl"], ["angelone", "zerodha"], nse="GROWW", s=SH(29.43, "29.43% of NSE active clients (Oct 2026)", GROWW)),
 N("zerodha", "broker", "Zerodha", "Big discount broker (unlisted); overtaken by Angel One for No. 2 in Oct 2026.", "Options-trading rules hit its earnings.", "Retail investors", "NSE, BSE, CDSL", ["sebi", "nse", "bse", "cdsl"], ["groww", "angelone"], c="IN", mc="Unlisted"),
 N("angelone", "broker", "Angel One", "Large discount broker — became No. 2 by active clients in Oct 2026.", "Very sensitive to futures & options volumes and SEBI rules.", "Retail investors", "NSE, BSE, CDSL", ["sebi", "nse", "bse", "cdsl"], ["groww", "zerodha"], nse="ANGELONE"),
 N("motilalofs", "broker", "Motilal Oswal Financial Services", "Broking, wealth management, mutual funds and housing finance.", "Market activity drives it.", "Investors", "Exchanges", ["sebi", "nse", "bse"], [], nse="MOTILALOFS"),
 N("nuvama", "broker", "Nuvama Wealth Management", "Wealth management and broking for rich families and institutions.", "Market activity drives it.", "Wealthy families, institutions", "Exchanges", ["sebi", "nse", "bse"], ["360one"], nse="NUVAMA"),
 N("360one", "broker", "360 ONE WAM", "Wealth manager for rich families, plus funds.", "Grows with the wealth of rich Indians.", "Wealthy families", "Exchanges", ["sebi", "nse"], ["nuvama", "anandrathi"], nse="360ONE"),
 N("anandrathi", "broker", "Anand Rathi Wealth", "Wealth advisory firm for rich families.", "Grows with markets and wealth.", "Wealthy families", "Mutual funds", ["sebi"], ["360one"], nse="ANANDRATHI"),
 N("jmfinancil", "broker", "JM Financial", "Investment banking, broking and lending.", "IPOs and deals drive it.", "Companies, investors", "Exchanges", ["sebi", "nse"], [], nse="JMFINANCIL"),
 N("choicein", "broker", "Choice International", "Broking, advisory and finance services.", "Market activity drives it.", "Investors, companies", "Exchanges", ["sebi", "nse"], [], nse="CHOICEIN"),
 N("policybzr", "broker", "PB Fintech (Policybazaar, Paisabazaar)", "Online marketplace to buy insurance and compare loans.", "Insurance rules and insurers' commissions drive it.", "Consumers", "Insurers, lenders", ["irdai"], [], nse="POLICYBZR"),

 # ---------- users ----------
 N("homebuyers", "use", "Home buyers", "People taking home loans.", "Higher rates raise their EMIs; demand slows.", "", "Banks, housing finance companies", ["hdfcbank", "sbi", "lichsgfin", "bajajhfl", "pnbhousing", "aadharhfc", "aavas", "aptus", "homefirst", "canfinhome", "sammaancap", "piramalfin"], c="IN", mc="Users"),
 N("vehbuyers", "use", "Vehicle buyers & truck owners", "People and firms buying cars, two-wheelers, tractors and trucks on loan.", "Rates and fuel prices decide demand.", "", "NBFCs, banks", ["shriramfin", "cholafin", "mmfin", "sundarmfin", "indusindbk", "hdbfs", "ltf"], c="IN", mc="Users"),
 N("msme", "use", "Small businesses (MSMEs)", "Shops, traders and small factories borrowing to run and grow.", "Credit is their lifeline; tighter lending hurts quickly.", "", "Banks, NBFCs", ["sbi", "bajfinance", "fivestar", "cgcl", "iifl", "poonawalla", "abcapital", "tatacap", "aubank"], c="IN", mc="Users"),
 N("goldborrow", "use", "Gold-loan borrowers", "Households and small traders pledging gold for quick loans.", "Higher gold prices let them borrow more.", "", "Gold-loan companies", ["muthootfin", "manappuram", "iifl"], c="IN", mc="Users"),
 N("microborrow", "use", "Microfinance borrowers", "Rural women taking small group loans.", "Over-borrowing and local shocks cause defaults.", "", "Microfinance lenders", ["creditacc", "bandhanbnk"], c="IN", mc="Users"),
 N("powerproj", "use", "Power & renewable projects", "Power plants, transmission lines and solar/wind projects.", "Need long-term loans from government lenders.", "", "PFC, REC, IREDA", ["pfc", "rec", "ireda"], c="IN", mc="Users"),
 N("railways", "use", "Indian Railways", "Leases trains and wagons financed by IRFC.", "Government spending plans decide how much IRFC lends.", "", "IRFC", ["irfc"], c="IN", mc="Government"),
 N("infraproj", "use", "Housing & city projects", "State housing boards and city infrastructure.", "Depend on government lenders.", "", "HUDCO, IFCI", ["hudco", "ifci"], c="IN", mc="Users"),
 N("savers", "use", "Savers & investors", "Households investing via SIPs, insurance and shares.", "Market falls hit their savings; rate hikes make deposits more attractive.", "", "Insurers, fund houses, brokers", ["lici", "sbimf", "hdfcamc", "icicamc", "groww", "angelone", "zerodha"], c="IN", mc="Users"),
 N("upiusers", "use", "UPI users & shops", "People and merchants paying by UPI and cards.", "An outage or app rule change affects millions of payments.", "", "UPI apps, NPCI", ["npci", "phonepe", "gpay", "paytm", "pinelabs"], c="IN", mc="Users"),
]

chain = {
 "id": "banks", "name": "Banks & Finance", "short": "Finance",
 "summary": "Money flows from savers, foreign investors and central banks → through exchanges, depositories and payment rails (UPI) → to banks, NBFCs, insurers and fund houses → out as loans to home buyers, vehicle buyers, small businesses and power and railway projects. Two things move this whole chain: interest rates (RBI raised the repo rate to 5.50% on 7 Oct 2026) and foreign money (FPIs sold ₹3.04 lakh crore of Indian shares in 2026 up to October).",
 "linkNote": "Links show typical money and service relationships (who funds, owns or serves whom), not confirmed contracts.",
 "roles": {
  "cb": {"name": "Central bank / regulator", "color": "#64748B"},
  "glob": {"name": "Global money", "color": "#0EA5E9"},
  "infra": {"name": "Exchange, depository & payments", "color": "#6366F1"},
  "bank": {"name": "Bank", "color": "#F59E0B"},
  "nbfc": {"name": "NBFC & govt lender", "color": "#F97316"},
  "save": {"name": "Insurer & fund house", "color": "#10B981"},
  "broker": {"name": "Broker, wealth & fintech", "color": "#EC4899"},
  "use": {"name": "Borrower / saver", "color": "#8B5CF6"}
 },
 "hub": "rbi",
 "weak": ["rbi", "fpi", "npci", "cams"],
 "levels": [
  {"id": "cb", "name": "Central banks & regulators", "icon": "star"},
  {"id": "glob", "name": "Global money & foreign owners", "icon": "globe"},
  {"id": "infra", "name": "Exchanges, depositories & payments", "icon": "link"},
  {"id": "bank", "name": "Banks", "icon": "box"},
  {"id": "nbfc", "name": "NBFCs, housing & government lenders", "icon": "folder"},
  {"id": "save", "name": "Insurers & mutual-fund houses", "icon": "check"},
  {"id": "broker", "name": "Brokers, wealth & fintech", "icon": "phone"},
  {"id": "use", "name": "Borrowers & savers", "icon": "cart"}
 ],
 "nodes": nodes,
 "history": [
  {"date": "Sep 2018", "title": "IL&FS default — 'India's Lehman moment'", "what": "Infrastructure lender IL&FS defaulted on its loans. Lending to NBFCs dried up and the stress spread to DHFL and Yes Bank.", "moves": [], "src": "ISAS, National University of Singapore", "url": "https://www.isas.nus.edu.sg/papers/yes-bank-in-moratorium-how-it-collapsed-and-what-next"},
  {"date": "5–6 Mar 2020", "title": "Yes Bank put under moratorium", "what": "The government capped Yes Bank withdrawals at ₹50,000 and RBI took over its board; an SBI-led rescue followed and the moratorium ended on 18 Mar 2020. Other mid-size private banks also fell.", "moves": [{"n": "Yes Bank", "p": -56, "t": "6 Mar 2020 (PTI)"}, {"n": "RBL, AU Small Finance, IndusInd", "p": -14, "t": "fell over 14% on 6 Mar"}], "src": "Business Standard (PTI)", "url": "https://business-standard.com/amp/article/markets/financial-shares-tumble-rbl-au-small-indusind-bank-tank-over-14-120030600255_1.html"},
  {"date": "1–5 Feb 2024", "title": "RBI shuts down Paytm Payments Bank", "what": "RBI barred Paytm Payments Bank from taking fresh deposits over 'persistent non-compliance'. Paytm hit the 20% lower limit two days in a row.", "moves": [{"n": "Paytm", "p": -20, "t": "1 Feb (lower circuit)"}, {"n": "Paytm", "p": -42, "t": "over 3 sessions"}], "src": "Business Standard", "url": "https://www.business-standard.com/amp/markets/news/paytm-plunges-42-in-3-days-erodes-nearly-rs-20-500-crore-in-market-value-124020500190_1.html"},
  {"date": "11 Mar 2025", "title": "IndusInd Bank derivatives accounting gap", "what": "IndusInd said losses on old forex derivative deals had been under-counted, hitting about 2.35% of its net worth.", "moves": [{"n": "IndusInd Bank", "p": -20, "t": "at least 20% in one day (Reuters)"}], "src": "Reuters via ThePrint", "url": "https://theprint.in/india/indias-indusind-bank-slumps-20-as-derivative-accounting-gap-could-hurt-earnings/2542859"},
  {"date": "18 Sep 2025", "title": "Japan's SMBC buys 20% of Yes Bank", "what": "SMBC bought 20% of Yes Bank from SBI and other banks and became its largest shareholder.", "moves": [], "src": "Business Standard", "url": "https://www.business-standard.com/markets/news/smbc-completes-20-percent-acquisition-yes-bank-top-shareholder-stake-125091800652_1.html"},
  {"date": "8 Apr 2026", "title": "MUFG buys 20% of Shriram Finance", "what": "Japan's MUFG Bank invested ₹39,618 crore for 20% of Shriram Finance — the largest foreign investment in India's financial sector.", "moves": [], "src": "Business Standard", "url": "https://www.business-standard.com/companies/news/mufg-bank-acquires-20-percent-stake-shriram-finance-deal-126040801287_1.html"},
  {"date": "18 Jun 2026", "title": "Emirates NBD takes 60% of RBL Bank", "what": "Dubai's Emirates NBD completed a US$2.75 billion investment and now owns 60% of RBL Bank.", "moves": [], "src": "Gulf News", "url": "https://gulfnews.com/business/banking/emirates-nbd-completes-275-billion-rbl-bank-deal-takes-60-stake-1.500578382"},
  {"date": "Jan–Oct 2026", "title": "Record foreign selling", "what": "FPIs sold ₹3.04 lakh crore of Indian shares in 2026 up to October, versus ₹1.66 lakh crore in all of 2025.", "moves": [], "src": "Free Press Journal (NSDL data)", "url": "https://www.freepressjournal.in/business/fpis-dump-44166-crore-in-october-2026-equity-outflows-cross-3-lakh-crore"},
  {"date": "7 Oct 2026", "title": "RBI raises repo rate to 5.50%", "what": "RBI raised the repo rate by 0.25% to 5.50% — its first hike in more than three and a half years — amid global uncertainty and inflation.", "moves": [], "src": "Moneylife", "url": "https://www.moneylife.in/article/repo-rate-raised-to-550-percentage-by-rbi-amid-challenging-global-uncertainty-inflation/81869.html"},
  {"date": "Oct 2026", "title": "Angel One passes Zerodha", "what": "Angel One (69.98 lakh active clients) overtook Zerodha (67.6 lakh) for No. 2; Groww stayed No. 1 with 1.37 crore.", "moves": [], "src": "Analytics Insight (NSE data)", "url": "https://www.analyticsinsight.net/news/angel-one-beats-zerodha-to-become-indias-no-2-broker-groww-adds-3-lakh-clients"}
 ],
 "keyPoints": [
  "BANKS & FINANCE CHAIN – Key points",
  "• Flow: Central banks → Global money → Exchanges/depositories/UPI → Banks → NBFCs → Insurers & fund houses → Brokers → Borrowers & savers",
  "• RBI repo rate: 5.50% after the 7 Oct 2026 hike (first hike in 3.5+ years)",
  "• FPIs sold ₹3.04 lakh crore of Indian shares in 2026 (to Oct) — FII selling hits big private banks most",
  "• Biggest players: SBI ≈23% of deposits; LIC 56.66% of new life premium (FY26)",
  "• Market plumbing: CDSL ≈80% of demat accounts; CAMS ≈68% of MF assets; PhonePe ≈46% + Google Pay ≈33% of UPI",
  "• Foreign owners arriving: SMBC→Yes Bank (20%), MUFG→Shriram (20%), Emirates NBD→RBL (60%), Fairfax→IDBI (pending)",
  "• Rates UP → winners: deposit-rich banks (SBI); losers: NBFCs, housing finance, home & vehicle demand",
  "• Markets UP → winners: AMCs, brokers, exchanges (BSE, MCX), CDSL, CAMS",
  "• NSE to watch: HDFCBANK, ICICIBANK, SBIN, BAJFINANCE, SHRIRAMFIN, LICI, HDFCAMC, BSE, CDSL, GROWW, PAYTM"
 ]
}

if __name__ == "__main__":
    print(write_chain(sys.argv[1], "banks", chain), "nodes")
