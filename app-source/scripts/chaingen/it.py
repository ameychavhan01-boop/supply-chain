import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from common import N, SH, SR, write_chain

SVC = ["itworkforce", "h1b", "microsoft", "aws", "google"]
nodes = [
 # ---------- platforms & AI ----------
 N("microsoft", "tech", "Microsoft", "Azure cloud, Office and Copilot AI; big partner of Indian IT firms; main backer of OpenAI.", "Cloud and AI projects create work for IT firms — but AI tools can also replace some of it.", "IT firms, companies worldwide", "", [], ["aws", "google"], c="US", x="NASDAQ: MSFT", mc="Mega"),
 N("aws", "tech", "Amazon Web Services (AWS)", "Biggest cloud platform.", "Cloud migration projects drive IT services work.", "IT firms, companies", "", [], ["microsoft", "google"], c="US", x="NASDAQ: AMZN", mc="Mega"),
 N("google", "tech", "Google Cloud (Alphabet)", "Cloud platform and Gemini AI models.", "Cloud and AI projects drive IT work.", "IT firms, companies", "", [], ["microsoft", "aws"], c="US", x="NASDAQ: GOOGL", mc="Mega"),
 N("nvidia", "tech", "Nvidia", "Maker of the AI chips (GPUs) used in AI servers.", "AI-chip supply decides how fast AI data centres grow.", "Server makers (Netweb), clouds", "TSMC", [], [], c="US", x="NASDAQ: NVDA", mc="Mega"),
 N("openai", "tech", "OpenAI", "Maker of ChatGPT and AI coding tools.", "Each big AI launch raises fears that AI will shrink IT services work.", "Companies worldwide", "Microsoft cloud", ["microsoft"], ["anthropic"], c="US", mc="Unlisted"),
 N("anthropic", "tech", "Anthropic", "Maker of Claude AI models and coding agents (Claude Code).", "Its agent launches in Feb 2026 triggered sharp falls in Indian IT stocks on AI-disruption fears.", "Companies worldwide", "Cloud providers", ["aws", "google"], ["openai"], c="US", mc="Unlisted"),
 N("sap", "tech", "SAP", "German maker of business software (ERP) — Indian firms earn a lot from SAP projects.", "SAP upgrade cycles create IT work.", "Companies, IT firms", "", [], ["oracle"], c="DE", x="XETRA: SAP", mc="Mega"),
 N("oracle", "tech", "Oracle", "US database and cloud company; majority owner of Oracle Financial Services Software (India).", "Its strategy shapes OFSS.", "OFSS, companies", "", [], ["sap"], c="US", x="NYSE: ORCL", mc="Mega"),

 # ---------- talent ----------
 N("itworkforce", "talent", "Indian IT workforce", "Millions of Indian engineers — the core 'raw material' of IT services.", "Wage inflation, attrition and AI-driven job cuts change costs and capacity.", "IT firms", "", [], [], c="IN", mc="People"),
 N("h1b", "talent", "US H-1B visa rules", "Work visas that let Indian engineers work at US client sites. A US$100,000 fee on new H-1B petitions was announced in Sep 2025.", "Tighter visa rules raise costs and push more work offshore to India.", "IT firms with US staff", "", [], [], c="US", mc="Rule"),

 # ---------- IT services ----------
 N("tcs", "svc", "Tata Consultancy Services (TCS)", "India's biggest IT services company — banks, retail, telecom and more.", "US/European client budgets, visa rules and AI pricing pressure drive it.", "Global banks, retailers, governments", "Engineers, cloud partners", SVC + ["sap"], ["infy", "accenture"], nse="TCS"),
 N("infy", "svc", "Infosys", "No. 2 IT services company.", "Client budgets, AI deflation and deal wins drive it.", "Global banks, retailers, manufacturers", "Engineers, cloud partners", SVC + ["sap"], ["tcs", "hcltech"], nse="INFY"),
 N("hcltech", "svc", "HCLTech", "IT services plus its own software products (HCLSoftware).", "Client budgets and product sales drive it.", "Global companies", "Engineers, cloud partners", SVC, ["infy", "wipro"], nse="HCLTECH"),
 N("wipro", "svc", "Wipro", "Big IT services and consulting company.", "Client budgets drive it; growth has lagged peers.", "Global companies", "Engineers, cloud partners", SVC, ["hcltech", "techm"], nse="WIPRO"),
 N("techm", "svc", "Tech Mahindra", "IT services with a big telecom-industry business.", "Telecom clients' budgets drive it.", "Telecom companies, enterprises", "Engineers", SVC, ["wipro"], nse="TECHM"),
 N("ltm", "svc", "LTM (formerly LTIMindtree)", "L&T group IT services company — renamed LTM Ltd from 17 Apr 2026.", "Banking and enterprise budgets drive it.", "Banks, insurers, enterprises", "Engineers, cloud partners", SVC, ["coforge", "mphasis"], nse="LTM"),
 N("persistent", "svc", "Persistent Systems", "Digital engineering and software services — one of the fastest growers.", "Tech and healthcare client spending drives it.", "Software, healthcare, banking firms", "Engineers", SVC, ["coforge"], nse="PERSISTENT"),
 N("coforge", "svc", "Coforge", "Mid-size IT services — strong in travel, banking and insurance.", "Large deal wins drive it.", "Airlines, banks, insurers", "Engineers", SVC, ["persistent", "mphasis"], nse="COFORGE"),
 N("mphasis", "svc", "Mphasis", "IT services for banks and insurers (majority owned by Blackstone).", "US banking budgets drive it.", "US banks, insurers", "Engineers", SVC, ["coforge", "ltm"], nse="MPHASIS"),
 N("hext", "svc", "Hexaware Technologies", "IT services owned by Carlyle; re-listed Feb 2025.", "Client budgets drive it.", "Global enterprises", "Engineers", SVC, [], nse="HEXT"),
 N("zensartech", "svc", "Zensar Technologies", "RPG group IT services.", "Client budgets drive it.", "Enterprises (US, Europe, Africa)", "Engineers", SVC, [], nse="ZENSARTECH"),
 N("bsoft", "svc", "Birlasoft", "CK Birla group IT services (big in ERP projects).", "Client budgets drive it.", "Enterprises", "Engineers, SAP/Oracle", ["itworkforce", "sap", "oracle"], [], nse="BSOFT"),
 N("fractal", "svc", "Fractal Analytics", "AI and data-analytics company — India's first pure-play AI listing (16 Feb 2026, slightly below issue price).", "AI adoption by big companies drives it.", "Global consumer, health, finance firms", "Data scientists, cloud", ["itworkforce", "microsoft", "aws", "google"], [], nse="FRACTAL"),
 N("accenture", "svc", "Accenture", "World's biggest IT services and consulting firm — the main global rival.", "Its results are a mood-check for Indian IT.", "Global companies", "", [], ["tcs", "infy"], c="IE", x="NYSE: ACN", mc="Mega"),
 N("cognizant", "svc", "Cognizant", "US-listed IT services firm with most staff in India.", "Competes with Indian firms for the same deals.", "Global companies, US healthcare", "", ["itworkforce"], ["infy", "wipro"], c="US", x="NASDAQ: CTSH", mc="Large"),

 # ---------- engineering, products & tech services ----------
 N("kpittech", "er", "KPIT Technologies", "Software for cars — EVs, autonomous driving and car electronics for global carmakers.", "Carmakers' software budgets drive it.", "Global carmakers", "Engineers", ["itworkforce"], ["tataelxsi"], nse="KPITTECH"),
 N("tataelxsi", "er", "Tata Elxsi", "Design and engineering services for cars, media and healthcare.", "Auto and media client budgets drive it.", "Carmakers, media companies", "Engineers", ["itworkforce"], ["kpittech"], nse="TATAELXSI"),
 N("ltts", "er", "L&T Technology Services", "Engineering R&D services for cars, industry, medical devices and telecom.", "Global R&D budgets drive it.", "Global manufacturers", "Engineers", ["itworkforce"], ["tatatech", "cyient"], nse="LTTS"),
 N("tatatech", "er", "Tata Technologies", "Engineering services for carmakers (Tata Motors, JLR) and aerospace.", "Car-industry R&D spending drives it.", "Tata Motors, JLR, carmakers", "Engineers", ["itworkforce"], ["ltts"], nse="TATATECH"),
 N("cyient", "er", "Cyient", "Engineering services for aerospace, rail, telecom and utilities.", "Aerospace and utility R&D budgets drive it.", "Aircraft makers, rail, utilities", "Engineers", ["itworkforce"], ["ltts"], nse="CYIENT"),
 N("ofss", "er", "Oracle Financial Services Software", "Banking software (Flexcube) used by banks worldwide; majority owned by Oracle.", "Bank technology budgets drive it.", "Banks worldwide", "Oracle", ["oracle"], ["intellect"], nse="OFSS"),
 N("intellect", "er", "Intellect Design Arena", "Banking and insurance software products.", "Bank technology budgets drive it.", "Banks, insurers", "Engineers", ["itworkforce"], ["ofss"], nse="INTELLECT"),
 N("netweb", "er", "Netweb Technologies", "Makes high-performance and AI servers in India (Nvidia partner).", "India's AI data-centre push and government projects drive it.", "Government, data centres, research labs", "Nvidia chips", ["nvidia"], [], nse="NETWEB"),
 N("blackbox", "er", "Black Box", "Networking and data-centre infrastructure services for companies.", "Data-centre and IT infrastructure spending drives it.", "Enterprises, data centres", "Network equipment", ["itworkforce"], [], nse="BBOX"),
 N("affle", "er", "Affle 3i", "Mobile advertising technology — ads that pay per user action.", "Digital ad spending drives it.", "App and e-commerce brands", "Ad platforms", [], [], nse="AFFLE"),
 N("iks", "er", "Inventurus Knowledge Solutions (IKS)", "Back-office and clinical support for US doctors and hospitals.", "US healthcare outsourcing drives it.", "US physician groups, hospitals", "Indian staff", ["itworkforce"], ["sagility"], nse="IKS"),
 N("sagility", "er", "Sagility India", "Outsourced services for US health insurers and providers (claims, member services).", "US health-insurer outsourcing drives it.", "US health insurers", "Indian staff", ["itworkforce"], ["iks"], nse="SAGILITY"),

 # ---------- clients ----------
 N("bfsiclients", "client", "US & European banks and insurers", "The biggest spenders on Indian IT services.", "Their tech budgets (and AI savings demands) decide much of Indian IT's growth.", "", "IT firms", ["tcs", "infy", "hcltech", "wipro", "ltm", "coforge", "mphasis", "persistent", "ofss", "intellect", "accenture", "cognizant"], c="US", mc="Clients"),
 N("enterprises", "client", "Global companies (retail, telecom, manufacturing)", "Companies outsourcing IT, cloud and AI projects.", "Economic slowdown or AI automation cuts IT budgets.", "", "IT firms", ["tcs", "infy", "hcltech", "wipro", "techm", "hext", "zensartech", "bsoft", "fractal", "affle"], c="WW", mc="Clients"),
 N("carmakers", "client", "Global carmakers (software-defined cars)", "Carmakers buying software and engineering services.", "EV and car-software budgets decide demand.", "", "KPIT, Tata Elxsi, Tata Tech, LTTS", ["kpittech", "tataelxsi", "tatatech", "ltts", "cyient"], c="WW", mc="Clients"),
 N("ushealth", "client", "US healthcare providers & insurers", "Doctors, hospitals and health insurers outsourcing work.", "US healthcare cost pressure drives outsourcing.", "", "IKS, Sagility, Cognizant", ["iks", "sagility", "cognizant"], c="US", mc="Clients"),
 N("aidc", "client", "AI data centres & government AI projects", "India's AI computing build-out (data centres, IndiaAI Mission).", "Government and cloud spending decide demand.", "", "Netweb, Black Box", ["netweb", "blackbox"], c="IN", mc="Clients"),
]

chain = {
 "id": "it", "name": "IT Services", "short": "IT",
 "summary": "Cloud and AI platforms (Microsoft, AWS, Google, SAP) and AI labs (OpenAI, Anthropic) + Indian engineers and US visa rules → Indian IT service firms (TCS, Infosys, HCLTech, Wipro) and engineering/product firms (KPIT, Tata Elxsi, OFSS) → banks, insurers, carmakers, healthcare and global companies, mostly in the US and Europe. Big 2025–26 risks: the US$100,000 H-1B fee (Sep 2025) and AI coding agents (Feb & Aug 2026 sell-offs).",
 "linkNote": "Links show typical partner and client relationships, not confirmed contracts.",
 "roles": {
  "tech": {"name": "Cloud, software & AI platform", "color": "#0EA5E9"},
  "talent": {"name": "Talent & visa rules", "color": "#64748B"},
  "svc": {"name": "IT services firm", "color": "#F59E0B"},
  "er": {"name": "Engineering, product & tech services", "color": "#10B981"},
  "client": {"name": "Client", "color": "#8B5CF6"}
 },
 "hub": "tcs",
 "weak": ["h1b", "bfsiclients"],
 "levels": [
  {"id": "tech", "name": "Cloud, software & AI platforms", "icon": "globe"},
  {"id": "talent", "name": "Talent & visa rules", "icon": "check"},
  {"id": "svc", "name": "IT services firms", "icon": "phone"},
  {"id": "er", "name": "Engineering, products & tech services", "icon": "gear"},
  {"id": "client", "name": "Clients", "icon": "cart"}
 ],
 "nodes": nodes,
 "history": [
  {"date": "19–22 Sep 2025", "title": "US$100,000 H-1B fee", "what": "The US announced a US$100,000 fee on new H-1B visa petitions (later clarified as one-time, new applicants only). Nifty IT fell nearly 4% at the open; Nuvama estimated a 50–150 basis-point margin hit if firms kept paying.", "moves": [{"n": "TCS", "p": -3, "t": "22 Sep 2025"}, {"n": "Infosys", "p": -3, "t": "22 Sep 2025"}, {"n": "Wipro", "p": -2, "t": "22 Sep 2025"}], "src": "Business Today", "url": "https://www.businesstoday.in/markets/stocks/story/infosys-tcs-hcl-wipro-impact-of-h-1b-visa-fee-hike-on-stocks-earnings-it-jobs-495020-2025-09-22"},
  {"date": "Feb 2026", "title": "AI agents spark IT sell-off", "what": "New AI tools from Anthropic sparked fears that AI will shrink IT services work; the Nifty IT index fell 5.5% in a day and top IT firms lost about ₹1.69 lakh crore in value.", "moves": [{"n": "Nifty IT index", "p": -5.51, "t": "one day"}], "src": "Zee Business", "url": "https://www.zeebiz.com/market-news/news-nifty-it-falls-55-as-ai-concerns-hit-stocks-top-10-it-firms-lose-rs-169-lakh-crore-in-mcap-390380"},
  {"date": "16 Feb 2026", "title": "Fractal Analytics lists", "what": "India's first pure-play AI company listed about 2.7% below its ₹900 issue price on NSE.", "moves": [{"n": "Fractal Analytics", "p": -2.67, "t": "listing vs issue price (NSE)"}], "src": "Business Today", "url": "https://www.businesstoday.in/markets/stocks/story/fractal-analytics-make-a-muted-stock-market-debut-shares-list-at-3-discount-516216-2026-02-16"},
  {"date": "24 Feb 2026", "title": "Second AI-fear crash", "what": "Nifty IT plunged 5.3% to a 52-week low of 29,875 as Claude Code and other AI coding agents deepened disruption fears.", "moves": [{"n": "Nifty IT index", "p": -5.3, "t": "24 Feb 2026"}], "src": "Business Today", "url": "https://www.businesstoday.in/markets/stocks/story/nifty-it-index-crash-anthropic-claude-code-ai-led-disruption-concerns-tcs-infosys-hcl-fall-517727-2026-02-24"},
  {"date": "17 Apr 2026", "title": "LTIMindtree becomes LTM", "what": "LTIMindtree Ltd was renamed LTM Ltd; the NSE symbol LTM was already in use from 27 Feb 2026.", "moves": [], "src": "Outlook Business", "url": "https://www.outlookbusiness.com/corporate/ltimindtree-rebrands-as-ltm-signals-strategic-reset-under-ceo-venu-lambu"},
  {"date": "Aug 2026", "title": "AI fears return", "what": "IT stocks fell to multi-month lows again on fresh AI-disruption fears.", "moves": [], "src": "Kotak Neo", "url": "https://www.kotakneo.com/news/market-news/ai-fears-it-stocks-nifty-it-two-year-low/"}
 ],
 "keyPoints": [
  "IT SERVICES CHAIN – Key points",
  "• Flow: Cloud/AI platforms + Indian engineers + visa rules → IT services & engineering firms → US/European banks, carmakers, healthcare, enterprises",
  "• Biggest client group: US & European banks and insurers (BFSI) — their budgets drive TCS, Infosys, LTM, Coforge, Mphasis",
  "• Risk 1: H-1B US$100,000 fee on new petitions (Sep 2025) → more work moves offshore, small margin hit",
  "• Risk 2: AI coding agents (Feb & Aug 2026 sell-offs; Nifty IT −5% days) → fear of fewer billable hours",
  "• Opportunity: AI/data projects (Fractal, Persistent), car software (KPIT, Tata Elxsi), AI servers (Netweb)",
  "• Rupee DOWN → IT earnings UP (dollar revenue)",
  "• NSE to watch: TCS, INFY, HCLTECH, WIPRO, TECHM, LTM, PERSISTENT, COFORGE, MPHASIS, KPITTECH, OFSS, NETWEB"
 ]
}

if __name__ == "__main__":
    print(write_chain(sys.argv[1], "it", chain), "nodes")
