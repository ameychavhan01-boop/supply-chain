import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from common import N, SH, SR, write_chain

AP = SR("Adani Ports FY26 results", "https://www.adaniports.com/newsroom/media-releases/apsez-fy26-revenue-grows-25-outperforms-guidance", "FY26")
DG = SR("DGCA data via Business Today", "https://www.businesstoday.in/industry/story/indigo-soars-to-highest-ever-market-share-as-air-india-cuts-capacity-544175-2026-07-21", "Jun 2026")

nodes = [
 # ---------- vehicles, fuel & equipment ----------
 N("airbus", "equip", "Airbus", "European plane maker — most of IndiGo's fleet is the Airbus A320/A321neo family.", "Delivery delays limit airline growth.", "IndiGo, Air India", "Engine makers", ["rtx"], ["boeing"], c="FR", x="EPA: AIR", mc="Mega"),
 N("boeing", "equip", "Boeing", "US plane maker — Air India and Akasa fly Boeing jets.", "Delivery delays and safety issues affect airlines.", "Air India, Akasa", "Engine makers", [], ["airbus"], c="US", x="NYSE: BA", mc="Mega"),
 N("rtx", "equip", "RTX (Pratt & Whitney engines)", "Makes the GTF engines on many IndiGo A320neos.", "Engine inspections have grounded many IndiGo planes since 2023.", "Airbus, IndiGo", "", [], [], c="US", x="NYSE: RTX", mc="Mega"),
 N("ioc", "equip", "Indian Oil Corp (jet fuel & diesel)", "Biggest supplier of jet fuel (ATF) and diesel.", "Fuel is airlines' biggest cost — oil price spikes hurt IndiGo.", "Airlines, truckers, railways", "Crude oil", [], [], nse="IOC"),
 N("titagarh", "equip", "Titagarh Rail Systems", "Makes railway wagons, metro coaches and Vande Bharat trains.", "Railway wagon orders drive it.", "Indian Railways, CONCOR, metros", "Steel", [], ["jwl"], nse="TITAGARH"),
 N("jwl", "equip", "Jupiter Wagons", "Makes railway freight wagons, wheels and brake systems.", "Railway wagon orders drive it.", "Indian Railways, private rail operators", "Steel", [], ["titagarh"], nse="JWL"),

 # ---------- ports & shipping ----------
 N("adaniports", "port", "Adani Ports & SEZ", "India's biggest port operator — 27.1% of all Indian cargo and 45.5% of containers in FY26; first to cross 500 million tonnes a year.", "Trade volumes and global shipping disruptions drive it.", "Shipping lines, exporters, importers", "Cranes, dredgers", [], ["jswinfra"], nse="ADANIPORTS", s=SH(27.1, "27.1% of all-India port cargo (FY26)", AP)),
 N("jswinfra", "port", "JSW Infrastructure", "JSW group's port company — ports and terminals on both coasts (Jaigarh, Dharamtar, Paradip, Ennore and others); also expanding into rail logistics.", "Cargo from JSW Steel and other users drives it.", "JSW Steel, coal & iron ore shippers", "", [], ["adaniports"], nse="JSWINFRA"),
 N("sci", "port", "Shipping Corporation of India", "State-owned shipping line — oil tankers, bulk carriers.", "Freight rates drive it.", "Oil companies, traders", "Ships", [], ["geship"], nse="SCI"),
 N("geship", "port", "Great Eastern Shipping", "India's biggest private shipping company — tankers and dry bulk ships; offshore rigs.", "Global freight rates drive it.", "Oil and commodity traders", "Ships", [], ["sci"], nse="GESHIP"),
 N("maersk", "port", "A.P. Moller-Maersk", "Global container shipping giant (Denmark).", "Red Sea / Middle East disruptions raise freight rates and slow routes.", "Exporters & importers worldwide", "Ships", [], [], c="DK", x="CPH: MAERSK-B", mc="Large"),

 # ---------- airports & airlines ----------
 N("gmrairport", "air", "GMR Airports", "Runs Delhi (India's busiest airport), Hyderabad and Goa (Mopa) airports.", "Passenger traffic and airport-charge rulings drive it.", "Airlines, passengers", "Construction firms", [], ["adanient"], nse="GMRAIRPORT"),
 N("adanient", "air", "Adani Enterprises (Adani Airports)", "Runs Mumbai, Navi Mumbai, Ahmedabad and other airports through Adani Airport Holdings.", "Passenger traffic drives the airport business.", "Airlines, passengers", "", [], ["gmrairport"], nse="ADANIENT"),
 N("indigo", "air", "IndiGo (InterGlobe Aviation)", "India's biggest airline — a record 66.3% of domestic passengers in June 2026.", "Fuel prices, rupee and engine groundings drive it.", "Travellers", "Airbus planes, P&W engines, jet fuel", ["airbus", "rtx", "ioc", "gmrairport", "adanient"], ["airindia"], nse="INDIGO", s=SH(66.3, "66.3% of India's domestic air passengers (Jun 2026)", DG, True)),
 N("airindia", "air", "Air India group (Tata)", "No.2 airline group (Air India + Air India Express), about a quarter of the market.", "Capacity cuts and safety reviews after its June 2025 crash shrank its share.", "Travellers", "Boeing, Airbus planes", ["boeing", "airbus", "ioc"], ["indigo"], c="IN", mc="Unlisted (Tata Sons)"),

 # ---------- rail & road logistics ----------
 N("concor", "logi", "Container Corporation of India (CONCOR)", "State-owned rail container company — moves export/import containers between ports and inland depots.", "Trade volumes and dedicated freight corridors drive it.", "Exporters, importers, shipping lines", "Wagons, railway network", ["titagarh", "jwl", "adaniports"], [], nse="CONCOR"),
 N("delhivery", "logi", "Delhivery", "Express parcel and truck freight company; bought rival Ecom Express in July 2025.", "E-commerce parcel volumes drive it.", "Online sellers, companies", "Trucks, warehouses", ["ioc"], [], nse="DELHIVERY"),

 # ---------- users ----------
 N("traders", "use", "Exporters & importers", "Ship goods through ports and rail containers.", "World trade and tariffs decide volumes.", "", "Ports, CONCOR, shipping", ["adaniports", "jswinfra", "concor", "maersk", "sci", "geship"], c="IN", mc="Users"),
 N("travellers", "use", "Air travellers", "About 1.2–1.4 crore domestic passengers a month (2026).", "Fares and the economy decide demand.", "", "IndiGo, Air India, airports", ["indigo", "airindia", "gmrairport", "adanient"], c="IN", mc="Users"),
 N("ecom", "use", "E-commerce sellers & companies", "Send parcels and freight across India.", "Festive season and online shopping drive volumes.", "", "Delhivery, CONCOR", ["delhivery", "concor"], c="IN", mc="Users"),
]

chain = {
 "id": "transport", "name": "Transport & Logistics", "short": "Transport",
 "summary": "Planes (Airbus, Boeing), engines (Pratt & Whitney), jet fuel (IOC) and wagons (Titagarh, Jupiter) → ports (Adani Ports 27% of India's cargo, JSW Infra), shipping (SCI, GE Shipping, Maersk), airports (GMR, Adani) and airlines (IndiGo ≈66%, Air India ≈25%), rail containers (CONCOR) and parcels (Delhivery) → traders, travellers and online sellers.",
 "linkNote": "Links show typical supply relationships, not confirmed contracts.",
 "roles": {
  "equip": {"name": "Planes, wagons & fuel", "color": "#64748B"},
  "port": {"name": "Ports & shipping", "color": "#0EA5E9"},
  "air": {"name": "Airports & airlines", "color": "#F59E0B"},
  "logi": {"name": "Rail & road logistics", "color": "#10B981"},
  "use": {"name": "Users", "color": "#8B5CF6"}
 },
 "hub": "adaniports",
 "weak": ["rtx", "ioc"],
 "levels": [
  {"id": "equip", "name": "Planes, wagons & fuel", "icon": "gear"},
  {"id": "port", "name": "Ports & shipping", "icon": "routes"},
  {"id": "air", "name": "Airports & airlines", "icon": "globe"},
  {"id": "logi", "name": "Rail & road logistics", "icon": "box"},
  {"id": "use", "name": "Users", "icon": "cart"}
 ],
 "nodes": nodes,
 "history": [
  {"date": "3 May 2023", "title": "Go First goes bankrupt", "what": "Go First (about 6.9% of India's air traffic) filed for insolvency after its Pratt & Whitney engines kept failing. Rivals gained — IndiGo's share of traffic rose to about 61% by May.", "moves": [{"n": "IndiGo", "p": 8, "t": "intraday, 3 May 2023"}, {"n": "SpiceJet", "p": 6, "t": "intraday, 3 May 2023"}], "src": "Business Standard", "url": "https://www.business-standard.com/amp/markets/news/indigo-spicejet-rally-up-to-8-as-go-first-files-for-bankruptcy-123050300199_1.html"},
  {"date": "Jul 2025", "title": "Delhivery buys Ecom Express", "what": "Delhivery completed buying 99.87% of rival Ecom Express for about ₹1,369 crore; it said the deal raised its market share by about 25%.", "moves": [], "src": "Business Today", "url": "https://www.businesstoday.in/markets/stocks/story/delhivery-shares-in-focus-today-heres-why-486013-2025-07-24"},
  {"date": "4 Dec 2025", "title": "IndiGo flight meltdown", "what": "New pilot rest rules (from 1 Nov) left IndiGo short of crew; it cancelled hundreds of flights a day and the regulator stepped in. The stock fell to a 5-month low.", "moves": [{"n": "IndiGo", "p": -3, "t": "4 Dec 2025"}], "src": "Business Standard", "url": "https://www.business-standard.com/markets/news/indigo-flight-cancellations-airline-stock-drops-3-hits-5-month-low-125120400175_1.html"},
  {"date": "FY26", "title": "Adani Ports crosses 500 million tonnes", "what": "Adani Ports handled 500.8 million tonnes (+11%), with 27.1% of India's cargo and 45.5% of containers.", "moves": [], "src": "Adani Ports", "url": "https://www.adaniports.com/newsroom/media-releases/apsez-fy26-revenue-grows-25-outperforms-guidance"},
  {"date": "Jun 2026", "title": "IndiGo record share", "what": "IndiGo's domestic share hit a record 66.3% as the Air India group cut flights (23.9%).", "moves": [], "src": "Business Today", "url": "https://www.businesstoday.in/industry/story/indigo-soars-to-highest-ever-market-share-as-air-india-cuts-capacity-544175-2026-07-21"}
 ],
 "keyPoints": [
  "TRANSPORT & LOGISTICS – Key points",
  "• Flow: Planes/engines/fuel/wagons → ports, shipping, airports, airlines, rail & parcels → traders, travellers, online sellers",
  "• Adani Ports: 27.1% of India's cargo, 45.5% of containers (FY26)",
  "• IndiGo: ≈66% of domestic flyers; Air India group ≈24–27%",
  "• Weak spots: oil price (jet fuel), engine groundings, Middle East shipping disruptions",
  "• Dec 2025: IndiGo crew crisis → mass cancellations, stock fell",
  "• NSE to watch: ADANIPORTS, INDIGO, GMRAIRPORT, JSWINFRA, CONCOR, DELHIVERY, SCI, GESHIP"
 ]
}

if __name__ == "__main__":
    print(write_chain(sys.argv[1], "transport", chain), "nodes")
