import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from common import N, SH, SR, write_chain

PRS = SR("PRS Legislative Research — Railways DfG 2026-27", "https://prsindia.org/budgets/parliament/demand-for-grants-2026-27-analysis-railways", "Budget 2026-27")
KV = SR("Railway Supply, Aug 2026", "https://www.railway.supply/indian-railways-kavach-rollout-reaches-2633-route-km/", "31 Jul 2026")
KX = SR("Sahi (company filing)", "https://www.sahi.com/news/kernex-microsystems-completes-kavach-4-0-launch-on-207-km-high-speed-north-central-railway-section-3112-PE1_COR", "Jul 2026")
HB = SR("Angel One", "https://www.angelone.in/news/stocks/hbl-engineering-wins-rs-83-81-crore-kavach-order-from-patiala-loco-works", "2026")
TT = SR("Business Today, 9 Nov 2025", "https://www.businesstoday.in/markets/stocks/story/this-rail-stock-holds-rs30000-crore-in-orders-and-25-market-share-whats-next-for-fy26-501373-2025-11-09", "Nov 2025")
JW = SR("ThePrint", "https://theprint.in/economy/jupiter-wagons-bags-rs-1140-crore-railway-order-for-2583-wagons/3084811/", "Oct 2025")
SI = SR("Railway Gazette", "https://www.railwaygazette.com/traction-and-rolling-stock/indian-railways-unveils-9-000-hp-electric-locomotive/68658.article", "2023–25")
SIP = SR("PIB, Ministry of Railways", "https://pib.gov.in/PressReleasePage.aspx?PRID=1886240", "Dec 2022")
VB = SR("Business Standard, Jan 2026", "https://www.business-standard.com/india-news/india-first-vande-bharat-sleeper-train-launch-kamakhya-howrah-fare-route-126012200481_1.html", "Jan 2026")
IR = SR("Business Standard (IRFC CMD)", "https://www.business-standard.com/economy/news/irfc-to-now-venture-into-metro-projects-says-cmd-ceo-manoj-dubey-125030500953_1.html", "Mar 2025")
IRD = SR("Sahi (IRFC Q4 FY26)", "https://www.sahi.com/news/irfc-q4-profit-rises-to-17b-as-fy26-disbursements-hit-record-35-000-crore-2880-PE1_COR", "FY26")
RK = SR("Swarajya", "https://swarajyamag.com/amp/story/infrastructure/ramkrishna-forgings-titagarh-rail-consortium-to-supply-154-million-forged-wheels-worth-over-rs-12000-crore", "2023")
RKM = SR("Business Standard, 15 Mar 2023", "https://business-standard.com/amp/article/markets/ramkrishna-forgings-surges-9-on-emerging-lowest-bidder-for-railways-order-123031500227_1.html", "15 Mar 2023")
RV = SR("Business Standard, 24 Apr 2023", "https://www.business-standard.com/markets/news/ircon-int-l-rvnl-surge-up-to-10-hits-52-week-high-on-heavy-volumes-123042400247_1.html", "24 Apr 2023")

nodes = [
 # ---------- inputs ----------
 N("sail", "input", "SAIL (rails & steel)", "State steel maker — its Bhilai plant is the main maker of rails for Indian Railways.", "Rail orders and steel prices drive it.", "Indian Railways, wagon makers", "Iron ore, coal", [], [], nse="SAIL"),
 N("rkforge", "input", "Ramkrishna Forgings", "Forged parts; with Titagarh won a ₹12,226 crore deal (2023) to make about 15.4 lakh forged train wheels in India over 20 years.", "Wheel plant progress and rail orders drive it.", "Indian Railways, Titagarh", "Steel", ["sail"], [], nse="RKFORGE"),
 N("siemens", "input", "Siemens (India)", "Won the order for 1,200 electric freight locomotives of 9,000 HP — built at the Railways' Dahod factory, maintained for 35 years (about ₹26,000 crore).", "Locomotive deliveries and signalling/metro orders drive it.", "Indian Railways", "Parent Siemens Mobility", [], ["bhel"], nse="SIEMENS"),
 N("bhel", "input", "BHEL", "State engineering company — electric parts (propulsion) for locomotives and trains; partner in Vande Bharat building.", "Railway and power orders drive it.", "Indian Railways, Titagarh", "Steel, copper", [], ["siemens"], nse="BHEL"),

 # ---------- signalling & safety ----------
 N("hbl", "signal", "HBL Engineering", "One of the makers of Kavach (Indian anti-collision system); e.g. ₹83.81 crore on-board Kavach order from Patiala Loco Works.", "Kavach orders drive it.", "Indian Railways", "Electronics", [], ["kernex"], nse="HBLENGINE"),
 N("kernex", "signal", "Kernex Microsystems", "Kavach maker — built 572 of the 652 Kavach route km on North Central Railway (Jul 2026).", "Kavach roll-out speed drives it.", "Indian Railways", "Electronics", [], ["hbl"], nse="KERNEX", mc="Small"),
 N("railtel", "signal", "RailTel", "Railway telecom company — optical fibre along the tracks, station Wi-Fi and IT/signalling projects.", "Railway and government IT orders drive it.", "Indian Railways, government", "Network gear", [], [], nse="RAILTEL"),

 # ---------- rolling stock ----------
 N("titagarh", "stock", "Titagarh Rail Systems", "Wagons, metro coaches and Vande Bharat trains (with BHEL) — about 25% of India's wagon market, ₹30,000 crore order book (Nov 2025).", "Wagon and train orders drive it.", "Indian Railways, metros, private freight", "Steel, wheels, BHEL", ["sail", "rkforge", "bhel"], ["jwl"], nse="TITAGARH",
   s=SH(25, "≈25% of India's wagon market (Nov 2025)", TT, True)),
 N("jwl", "stock", "Jupiter Wagons", "Freight wagons and wheels — won a ₹1,140 crore order for 2,583 wagons (Oct 2025).", "Wagon tenders drive it.", "Indian Railways, JSW, CWC", "Steel, wheels", ["sail"], ["titagarh"], nse="JWL"),
 N("beml", "stock", "BEML", "Metro coaches and the first Vande Bharat sleeper train (built with ICF Chennai technology).", "Metro and sleeper-train orders drive it.", "Metros, Indian Railways", "Steel, electrics", ["sail", "bhel"], ["titagarh"], nse="BEML"),
 N("icf", "stock", "Railway factories (ICF Chennai, Dahod, Chittaranjan…)", "Government-owned factories that make most coaches and locomotives.", "Budget allocation decides their output.", "Indian Railways", "Steel, parts, Siemens", ["sail", "siemens", "bhel", "rkforge"], [], c="IN", mc="Government"),

 # ---------- builders & finance ----------
 N("rvnl", "build", "Rail Vikas Nigam (RVNL)", "State company that builds new lines, doubling, electrification and bridges for the Railways.", "Railway capex and order wins drive it.", "Indian Railways, metros", "Steel, cement, contractors", ["sail"], ["ircon"], nse="RVNL"),
 N("ircon", "build", "IRCON International", "State railway builder in India and abroad (new lines, tunnels).", "Order wins drive it.", "Indian Railways, foreign railways", "Steel, cement", ["sail"], ["rvnl"], nse="IRCON"),
 N("rites", "build", "RITES", "Railway consulting, inspection and export of locomotives/coaches.", "Consulting and export orders drive it.", "Indian Railways, foreign railways", "", [], [], nse="RITES"),
 N("irfc", "build", "IRFC", "Railways' finance arm — borrows from markets and leases trains back; holds over 80% of railway rolling stock on its books. FY26 disbursements about ₹35,000 crore.", "Interest rates and how much the Railways borrow drive it.", "Indian Railways", "Bond markets", [], [], nse="IRFC",
   s=SH(80, "Over 80% of Indian Railways' rolling stock is on IRFC's books", IR, True)),

 # ---------- operators & users ----------
 N("ir", "use", "Indian Railways (Ministry)", "Record capital spending of ₹2,93,030 crore budgeted for 2026-27 (+10.5% on FY26 revised).", "Budget size sets orders for the whole chain.", "Passengers, freight", "All of the above", ["icf", "titagarh", "jwl", "beml", "siemens", "rvnl", "ircon", "rites", "irfc", "hbl", "kernex", "railtel", "sail"], [], c="IN", mc="Government"),
 N("concor", "use", "Container Corporation (CONCOR)", "Runs container trains and inland container depots — the biggest rail-freight logistics company.", "Trade volumes and freight-corridor speed drive it.", "Exporters, importers", "Indian Railways (track), wagons", ["ir", "jwl"], [], nse="CONCOR"),
 N("irctc", "use", "IRCTC", "The official railway online-ticketing, catering and tourism company.", "Passenger traffic and convenience-fee rules drive it.", "Train travellers", "Indian Railways", ["ir"], [], nse="IRCTC"),
]

chain = {
 "id": "rail", "name": "Railways", "short": "Railways",
 "summary": "Steel, wheels and locomotives (SAIL, Ramkrishna Forgings, Siemens, BHEL) + safety signalling (Kavach by HBL, Kernex; RailTel fibre) → trains and wagons (Titagarh, Jupiter, BEML, railway factories) → builders and finance (RVNL, IRCON, RITES, IRFC) → Indian Railways, CONCOR and IRCTC. Record capex ₹2,93,030 crore budgeted for 2026-27.",
 "linkNote": "Links show typical supply relationships, not confirmed contracts.",
 "roles": {
  "input": {"name": "Steel, wheels & locos", "color": "#64748B"},
  "signal": {"name": "Signalling & safety", "color": "#0EA5E9"},
  "stock": {"name": "Trains & wagons", "color": "#F59E0B"},
  "build": {"name": "Builders & finance", "color": "#10B981"},
  "use": {"name": "Operator / user", "color": "#8B5CF6"}
 },
 "hub": "ir",
 "weak": ["ir", "irfc"],
 "levels": [
  {"id": "input", "name": "Steel, wheels & locomotives", "icon": "gear"},
  {"id": "signal", "name": "Signalling & safety (Kavach)", "icon": "warn"},
  {"id": "stock", "name": "Trains & wagons", "icon": "factory"},
  {"id": "build", "name": "Builders & finance", "icon": "cube"},
  {"id": "use", "name": "Railways & users", "icon": "routes"}
 ],
 "nodes": nodes,
 "history": [
  {"date": "Dec 2022 – Jan 2023", "title": "1,200 Siemens locomotives", "what": "Indian Railways awarded Siemens the order to build 1,200 electric freight locos of 9,000 HP at Dahod and maintain them for 35 years (about ₹26,000 crore), beating Alstom.", "moves": [], "src": SI["src"], "url": SI["url"]},
  {"date": "15 Mar 2023", "title": "Made-in-India train wheels", "what": "Ramkrishna Forgings + Titagarh were the lowest bidder (₹12,226 crore) to make about 15.4 lakh forged wheels over 20 years — wheels earlier came partly from abroad. RK Forgings jumped about 9%.", "moves": [{"n": "Ramkrishna Forgings", "p": 9, "t": "15 Mar 2023"}], "src": RKM["src"], "url": RKM["url"]},
  {"date": "24 Apr 2023", "title": "Rail PSU rally", "what": "IRCON and RVNL rose up to 10% in a day on heavy volumes; RVNL hit a record high.", "moves": [{"n": "IRCON, RVNL", "p": 10, "t": "up to, 24 Apr 2023"}], "src": RV["src"], "url": RV["url"]},
  {"date": "17 Jan 2026", "title": "First Vande Bharat sleeper", "what": "India's first Vande Bharat sleeper train (16 coaches, built by BEML with ICF technology) was flagged off; service on Kamakhya–Howrah started 22 Jan.", "moves": [], "src": VB["src"], "url": VB["url"]},
  {"date": "1 Feb 2026", "title": "Record railway budget", "what": "Capex of ₹2,93,030 crore for 2026-27 (+10.5% on the FY26 revised estimate); about 95% comes from the government's budget support.", "moves": [], "src": PRS["src"], "url": PRS["url"]},
  {"date": "31 Jul 2026", "title": "Kavach 4.0 on 2,633 km", "what": "Kavach 4.0 (anti-collision) was working on 2,633 route km, with trackside work done on 7,726 km and 6,290 locomotives fitted.", "moves": [], "src": KV["src"], "url": KV["url"]}
 ],
 "keyPoints": [
  "RAILWAYS CHAIN – Key points",
  "• Flow: Steel/wheels/locos → Kavach signalling → trains & wagons → RVNL/IRCON build, IRFC funds → Indian Railways",
  "• Budget 2026-27: record ₹2,93,030 crore capex (+10.5%); about 95% from the government",
  "• Weak spot: almost one customer — if the Railways budget slows, the whole chain slows",
  "• IRFC holds over 80% of railway rolling stock; it depends on cheap borrowing",
  "• Kavach 4.0: 2,633 route km live by 31 Jul 2026 — makers HBL, Kernex",
  "• NSE to watch: RVNL, IRFC, IRCON, RAILTEL, RITES, TITAGARH, JWL, BEML, HBLENGINE, RKFORGE, SIEMENS, CONCOR, IRCTC"
 ]
}

if __name__ == "__main__":
    print(write_chain(sys.argv[1], "rail", chain), "nodes")
