import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from common import N, SH, SR, write_chain

IG = SR("IGI prospectus via JCK", "https://www.jckonline.com/editorial-article/igi-initial-public-offering/", "Dec 2024")

nodes = [
 # ---------- inputs: tech brands, AI & people ----------
 N("techbrands", "input", "Tech brands (Apple, HP, Dell, Microsoft, Lenovo)", "Make the laptops, phones, servers and software that distributors sell.", "New launches and PC upgrade cycles drive distribution volumes.", "Redington and other distributors", "", [], [], c="US", mc="Mega"),
 N("ailabs", "input", "AI labs (Anthropic, OpenAI)", "AI agents that can do back-office work, coding and data tasks.", "New AI tools raise fears that outsourcing work will shrink — e.g. the Feb 2026 BPO sell-off.", "Companies worldwide", "", [], [], c="US", mc="Unlisted"),
 N("workforce", "input", "Indian services workforce", "Millions of graduates who run outsourced processes, data work and customer support.", "Wage costs and attrition change margins.", "BPO & services firms", "", [], [], c="IN", mc="People"),

 # ---------- service companies ----------
 N("redington", "svc", "Redington", "Distributes IT products, phones and cloud services in India, the Middle East and Africa; record FY26 revenue of ₹1,19,347 crore.", "PC/phone demand and thin margins (~1.3%) drive it.", "Retailers, resellers, companies", "Apple, HP, Dell, Microsoft, Lenovo", ["techbrands"], [], nse="REDINGTON"),
 N("fsl", "svc", "Firstsource Solutions", "BPO (RP-Sanjiv Goenka group) — customer service and back-office for US/UK banks, healthcare and telecom firms.", "Client deals, AI automation and UK/US demand drive it.", "US & UK banks, health insurers, telecoms", "Staff, software", ["workforce", "ailabs"], ["sagility", "concentrix"], nse="FSL"),
 N("eclerx", "svc", "eClerx Services", "Data management, analytics and process work for global banks, telecoms and digital firms.", "AI tools can replace parts of its work — it fell about 10% on the Feb 2026 AI scare.", "Global banks, telecoms, tech firms", "Staff", ["workforce", "ailabs"], ["fsl"], nse="ECLERX"),
 N("sagility", "svc", "Sagility India", "Outsourced services for US health insurers and providers.", "US health-insurer outsourcing drives it.", "US health insurers", "Indian staff", ["workforce", "ailabs"], ["fsl", "iks"], nse="SAGILITY"),
 N("iks", "svc", "Inventurus Knowledge Solutions (IKS)", "Back-office and clinical support for US doctors and hospitals.", "US healthcare outsourcing drives it.", "US physician groups, hospitals", "Indian staff", ["workforce", "ailabs"], ["sagility"], nse="IKS"),
 N("igil", "svc", "International Gemological Institute (IGI)", "Grades and certifies diamonds and jewellery — about 65% of world lab-grown diamond reports and 33% of all grading reports (2024 prospectus).", "Lab-grown diamond volumes and jewellery demand drive it.", "Diamond makers, jewellers", "Gemologists, labs", [], ["gia"], nse="IGIL", s=SH(65, "≈65% of lab-grown diamond grading reports (2024)", IG, True)),
 N("mmtc", "svc", "MMTC Ltd", "State-owned trading company — once a big importer of gold and metals; has done no trading since April 2022 and awaits a government decision on closure.", "Moves on news about closure or asset sales only.", "—", "—", [], [], nse="MMTC"),
 N("godrejind", "svc", "Godrej Industries", "Godrej group holding company — owns stakes in Godrej Consumer, Godrej Properties and Godrej Agrovet; also makes oleochemicals.", "Value of its group stakes drives it.", "Group companies, chemical buyers", "Vegetable oils (for oleochemicals)", [], [], nse="GODREJIND"),

 # ---------- global peers ----------
 N("concentrix", "peer", "Concentrix", "US-listed global customer-service outsourcing giant — a main rival to Indian BPOs.", "AI disruption fears hit it too.", "Global companies", "Staff (incl. India)", ["ailabs"], ["fsl"], c="US", x="NASDAQ: CNXC", mc="Mid"),
 N("teleperf", "peer", "Teleperformance", "French global call-centre and BPO company.", "AI disruption fears hit it too.", "Global companies", "Staff", ["ailabs"], ["concentrix"], c="FR", x="EPA: TEP", mc="Mid"),
 N("gia", "peer", "GIA (Gemological Institute of America)", "Main grader of natural diamonds — IGI's biggest rival.", "Natural-diamond demand drives it.", "Jewellers, diamond traders", "", [], ["igil"], c="US", mc="Non-profit"),

 # ---------- clients ----------
 N("bfsiclients", "use", "Global banks, insurers & telecoms", "Outsource customer service, data and back-office work.", "Cost cutting helps outsourcing; AI could replace some work.", "", "Firstsource, eClerx, Concentrix", ["fsl", "eclerx", "concentrix", "teleperf"], c="WW", mc="Clients"),
 N("hcclients", "use", "US healthcare", "Insurers and doctors outsourcing claims, billing and coding.", "US healthcare cost pressure drives outsourcing.", "", "Sagility, IKS, Firstsource", ["sagility", "iks", "fsl"], c="US", mc="Clients"),
 N("itbuyers", "use", "IT buyers & retailers", "Shops, resellers and companies buying PCs, phones and cloud.", "PC upgrade cycles drive demand.", "", "Redington", ["redington"], c="IN", mc="Clients"),
 N("diamond", "use", "Diamond & jewellery trade", "Surat diamond makers (incl. lab-grown) and jewellers worldwide.", "Lab-grown diamond growth drives grading volumes.", "", "IGI, GIA", ["igil", "gia"], c="WW", mc="Clients"),
]

chain = {
 "id": "services", "name": "Business Services", "short": "Services",
 "summary": "Tech brands, AI tools and India's services workforce → distributors (Redington), outsourcing firms (Firstsource, eClerx, Sagility, IKS), certification (IGI) and holding companies (Godrej Industries) → global banks, US healthcare, IT buyers and the diamond trade. Biggest risk: AI agents replacing outsourced work.",
 "linkNote": "Links show typical supply relationships, not confirmed contracts.",
 "roles": {
  "input": {"name": "Tech brands, AI & people", "color": "#64748B"},
  "svc": {"name": "Indian services company", "color": "#F59E0B"},
  "peer": {"name": "Global rival", "color": "#0EA5E9"},
  "use": {"name": "Client", "color": "#8B5CF6"}
 },
 "hub": "fsl",
 "weak": ["ailabs"],
 "levels": [
  {"id": "input", "name": "Tech brands, AI & people", "icon": "globe"},
  {"id": "svc", "name": "Indian services companies", "icon": "list"},
  {"id": "peer", "name": "Global rivals", "icon": "compare"},
  {"id": "use", "name": "Clients", "icon": "cart"}
 ],
 "nodes": nodes,
 "history": [
  {"date": "20 Dec 2024", "title": "IGI lists", "what": "International Gemmological Institute listed at ₹510 on NSE vs ₹417 issue price (+22.3%).", "moves": [{"n": "IGI", "p": 22.3, "t": "listing vs issue price (NSE)"}], "src": "Business Standard", "url": "https://business-standard.com/markets/news/international-gemmological-institute-shares-list-at-22-premium-on-bourses-124122000179_1.html"},
  {"date": "4 Feb 2026", "title": "AI scare hits BPO stocks", "what": "After Anthropic's Claude Cowork launch, investors feared AI would replace back-office work; eClerx fell nearly 10%.", "moves": [{"n": "eClerx", "p": -10, "t": "about, 4 Feb 2026"}], "src": "Outsource Accelerator", "url": "https://news.outsourceaccelerator.com/anthropic-ai-bpo-stocks/"},
  {"date": "May 2026", "title": "Redington record year", "what": "Redington posted record FY26 revenue of ₹1,19,347 crore (+20%), led by India (+50%).", "moves": [], "src": "CXOToday", "url": "https://cxotoday.com/media-coverage/redington-delivers-record-fy26-revenue-of-%e2%82%b9119347-crore-q4-revenue-grows-25-yoy/"},
  {"date": "6 Aug 2026", "title": "Firstsource results miss", "what": "Firstsource shares fell 17.38% intraday after Q1 profit missed estimates.", "moves": [{"n": "Firstsource", "p": -17.38, "t": "intraday, 6 Aug 2026"}], "src": "Business Today", "url": "https://www.businesstoday.in/markets/stocks/story/firstsource-solutions-shares-tank-17-as-q1-profit-misses-estimates-547687-2026-08-06"}
 ],
 "keyPoints": [
  "BUSINESS SERVICES – Key points",
  "• Flow: Tech brands + AI + workforce → Redington, Firstsource, eClerx, Sagility, IKS, IGI → banks, US healthcare, IT buyers, diamond trade",
  "• Biggest risk: AI agents replacing outsourced work (Feb 2026 sell-off)",
  "• Redington: record ₹1.19 lakh crore revenue (FY26) but thin ~1.3% margin",
  "• IGI: ≈65% of lab-grown diamond grading → grows with lab-grown diamonds",
  "• MMTC: no business since 2022, awaiting closure decision",
  "• NSE to watch: REDINGTON, FSL, ECLERX, SAGILITY, IKS, IGIL, GODREJIND"
 ]
}

if __name__ == "__main__":
    print(write_chain(sys.argv[1], "services", chain), "nodes")
