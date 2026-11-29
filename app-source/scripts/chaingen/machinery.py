import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from common import N, SH, SR, write_chain

nodes = [
 # ---------- materials ----------
 N("tatasteel", "mat", "Tata Steel", "Steel for machines, engines, wagons and ships.", "Steel prices change machine makers' costs.", "Machine and wagon makers", "Iron ore, coal", nse="TATASTEEL"),
 N("jswsteel", "mat", "JSW Steel", "Steel plates and coils for wagons and heavy equipment.", "Steel prices change costs.", "Wagon and equipment makers", "Iron ore, coal", nse="JSWSTEEL"),
 N("hindalco", "mat", "Hindalco", "Aluminium and copper for motors, wiring and castings.", "Metal prices change costs.", "Equipment makers", "Bauxite, power", nse="HINDALCO"),
 N("titanium", "mat", "Titanium & special alloys (imports)", "Titanium and nickel superalloys for aircraft-engine and defence parts — mostly imported.", "Supply is tight worldwide; prices swing.", "Aerospace casting makers", "", c="WW", mc="Commodity"),
 N("chinacomp", "mat", "Chinese electronic components", "Chips, boards and parts used by Indian electronics makers.", "Supply delays or China curbs slow Indian electronics factories.", "Electronics makers", "", c="CN", mc="Many firms"),

 # ---------- components ----------
 N("timken", "comp", "Timken India", "Bearings for trucks, railways and industry (US Timken group).", "Railway and industrial spending drive it.", "Railways, truck and machine makers", "Steel", ["tatasteel"], ["schaeffler", "skf"], nse="TIMKEN"),
 N("schaeffler", "comp", "Schaeffler India", "Bearings and precision parts for cars and industry.", "Vehicle and industrial demand drive it.", "Car makers, industry", "Steel", ["tatasteel"], ["timken"], nse="SCHAEFFLER"),
 N("skf", "comp", "SKF", "Swedish bearing giant (parent of SKF India).", "Global industrial demand drives it.", "Industry worldwide", "Steel", [], ["timken"], c="SE", x="STO: SKF B", mc="Large"),
 N("carboruniv", "comp", "Carborundum Universal", "Murugappa group: abrasives, industrial ceramics and special materials.", "Factory activity drives demand.", "Factories, metal and auto firms", "Minerals", [], [], nse="CARBORUNIV"),
 N("ptcil", "comp", "PTC Industries", "Titanium and superalloy castings (via Aerolloy, Lucknow) — orders from Safran for LEAP jet engines, Airbus, and BAE Systems.", "Aerospace and defence orders drive growth.", "Safran, Airbus, defence firms", "Titanium, superalloys", ["titanium"], [], nse="PTCIL"),
 N("aiaeng", "comp", "AIA Engineering", "High-chrome grinding balls and wear parts used by cement and mining companies worldwide.", "Global mining activity drives demand.", "Cement and mining firms worldwide", "Steel, chrome", ["tatasteel"], ["tega"], nse="AIAENG"),
 N("kaynes", "comp", "Kaynes Technology", "Electronics manufacturing for car, industrial and aerospace firms; building a chip-packaging (OSAT) plant.", "Kotak flagged disclosure gaps in Dec 2025 — the stock fell 31% in four days.", "Car, industrial, aerospace firms", "Chinese components", ["chinacomp"], ["syrma"], nse="KAYNES"),
 N("syrma", "comp", "Syrma SGS Technology", "Electronics manufacturing (circuit boards, RFID) for industrial, car and consumer firms.", "Electronics demand and incentives drive it.", "Industrial and consumer brands", "Chinese components", ["chinacomp"], ["kaynes"], nse="SYRMA"),

 # ---------- machines & equipment ----------
 N("cumminsinc", "mach", "Cummins Inc (USA)", "US engine maker — parent of Cummins India.", "Its technology and export orders flow to Cummins India.", "Cummins India, engine buyers", "", [], [], c="US", x="NYSE: CMI", mc="Large"),
 N("cumminsind", "mach", "Cummins India", "Diesel engines and power generators (gensets) — data centres are a fast-growing customer group.", "Data-centre boom and new emission rules (CPCB IV+) raise demand and prices.", "Data centres, builders, railways, exports", "Cummins Inc, steel", ["cumminsinc", "tatasteel"], ["kirloseng"], nse="CUMMINSIND"),
 N("kirloseng", "mach", "Kirloskar Oil Engines", "Diesel engines, gensets and farm engines.", "Power backup and farm demand drive it.", "Builders, farmers, data centres", "Steel", ["tatasteel"], ["cumminsind"], nse="KIRLOSENG"),
 N("elgiequip", "mach", "Elgi Equipments", "Air compressors — one of the world's bigger compressor makers.", "Factory spending in India and abroad drives it.", "Factories worldwide", "Steel, motors", ["tatasteel"], ["atlascopco"], nse="ELGIEQUIP"),
 N("kirlosbros", "mach", "Kirloskar Brothers", "Pumps for water supply, irrigation, power plants and buildings.", "Water projects and power plants drive orders.", "Water boards, farmers, power plants", "Steel, castings", ["tatasteel"], ["ksb"], nse="KIRLOSBROS"),
 N("ksb", "mach", "KSB Ltd (India)", "Pumps and valves (German KSB group).", "Water, power and industrial projects drive it.", "Water projects, power plants", "Steel, castings", ["tatasteel"], ["kirlosbros"], nse="KSB"),
 N("inoxindia", "mach", "Inox India", "Cryogenic tanks for LNG, industrial gases and hydrogen.", "LNG and clean-energy projects drive it.", "Gas companies worldwide", "Stainless steel", ["tatasteel"], [], nse="INOXINDIA"),
 N("jyoticnc", "mach", "Jyoti CNC Automation", "CNC machine tools (computer-controlled metal-cutting machines).", "Factory and defence/aerospace spending drives it.", "Factories, defence, aerospace", "Steel, controllers", ["tatasteel"], ["fanuc"], nse="JYOTICNC"),
 N("honeywell", "mach", "Honeywell (USA)", "US automation and aerospace group — parent of Honeywell Automation India.", "Its technology flows to the Indian arm.", "Honeywell Automation India", "", [], [], c="US", x="NASDAQ: HON", mc="Mega"),
 N("honaut", "mach", "Honeywell Automation India", "Building and factory automation, controls and safety systems.", "Factory and building projects drive it.", "Factories, buildings, data centres", "Honeywell", ["honeywell"], [], nse="HONAUT"),
 N("tega", "mach", "Tega Industries", "Mining wear parts; bought Molycop (US$1.5 bn, with Apollo funds) on 1 Jun 2026 — now a global mining consumables group.", "Global mining activity drives demand; integrating Molycop is the big test.", "Mining companies worldwide", "Rubber, steel", ["tatasteel"], ["aiaeng"], nse="TEGA"),
 N("cpplus", "mach", "Aditya Infotech (CP Plus)", "Maker of CP Plus CCTV cameras and security systems; listed 2025.", "Security spending and component costs drive it.", "Homes, businesses, government", "Chinese components", ["chinacomp"], [], nse="CPPLUS"),
 N("hblengine", "mach", "HBL Engineering", "Special batteries for defence and railways, and Kavach train-safety electronics — won a ₹1,710 crore Kavach order in 2026.", "Kavach roll-out on Indian Railways drives growth.", "Indian Railways, defence", "Electronic parts", ["chinacomp"], [], nse="HBLENGINE"),
 N("caterpillar", "mach", "Caterpillar", "World's biggest maker of mining and construction machines.", "Global mining and building activity drive it.", "Miners, builders", "Steel", [], ["beml"], c="US", x="NYSE: CAT", mc="Mega"),
 N("atlascopco", "mach", "Atlas Copco", "Swedish compressor and tools giant.", "Competes with Elgi worldwide.", "Factories", "", [], ["elgiequip"], c="SE", x="STO: ATCO A", mc="Large"),
 N("fanuc", "mach", "Fanuc", "Japanese maker of factory robots and CNC controls.", "Factory automation demand drives it.", "Machine-tool makers, factories", "", [], ["jyoticnc"], c="JP", x="TSE: 6954", mc="Large"),

 # ---------- rail, ships & heavy builds ----------
 N("bhel", "big", "BHEL", "Government engineering company; partner with Titagarh to build 80 Vande Bharat sleeper trains (traction converters shipped from Jan 2026).", "Railway and power orders drive it.", "Indian Railways, power plants", "Steel", ["tatasteel"], [], nse="BHEL"),
 N("titagarh", "big", "Titagarh Rail Systems", "Freight wagons, metro coaches and (with BHEL) Vande Bharat sleeper trains; won the biggest share (4,955 wagons) of a 9,638-wagon railway order in 2026.", "Railway wagon and metro orders drive it.", "Indian Railways, metro corporations", "Steel, BHEL", ["tatasteel", "jswsteel", "bhel"], ["jwl"], nse="TITAGARH"),
 N("jwl", "big", "Jupiter Wagons", "Freight wagons, wheels and brake systems; won a ₹1,140 crore order for 2,583 wagons.", "Railway wagon orders drive it.", "Indian Railways, private freight", "Steel", ["tatasteel", "jswsteel"], ["titagarh"], nse="JWL"),
 N("beml", "big", "BEML", "Government maker of mining machines, metro coaches and defence vehicles.", "Mining, metro and defence orders drive it.", "Coal India, metros, Army", "Steel, engines", ["tatasteel", "cumminsind"], ["caterpillar"], nse="BEML"),
 N("mazdock", "big", "Mazagon Dock Shipbuilders", "Government shipyard building submarines and destroyers for the Navy; partner of Germany's TKMS for six new submarines (Project-75I).", "The ≈₹40,000 crore P-75I deal (negotiations completed, awaiting approval) would hugely expand its orders.", "Indian Navy", "Steel, engines, weapons systems", ["tatasteel"], ["cochinship"], nse="MAZDOCK"),
 N("hdksoe", "big", "HD Korea Shipbuilding & Offshore (HD Hyundai)", "Korean shipbuilding giant; signed a long-term partnership with Cochin Shipyard on 4 Jul 2025.", "Brings Korean shipbuilding know-how to India.", "Cochin Shipyard", "", [], [], c="KR", x="KRX: 009540", mc="Large"),
 N("cochinship", "big", "Cochin Shipyard", "India's largest shipbuilding and repair yard (government-owned) — built aircraft carrier INS Vikrant.", "Navy and commercial ship orders, and India's ₹25,000 crore Maritime Development Fund, drive it.", "Indian Navy, shipping lines", "Steel, HD KSOE", ["tatasteel", "hdksoe"], ["mazdock"], nse="COCHINSHIP"),

 # ---------- users ----------
 N("railways", "use", "Indian Railways", "Buys wagons, coaches, Kavach safety systems and bearings; plans about 1 lakh new freight wagons (≈₹40,000 crore).", "Its budget decides orders for wagon and rail suppliers.", "", "Wagon & coach makers", ["titagarh", "jwl", "bhel", "hblengine", "timken"], c="IN", mc="Government"),
 N("navy", "use", "Indian Navy", "Buys submarines, destroyers and ships from Indian yards.", "Defence budget and big contracts (P-75I) decide orders.", "", "Shipyards", ["mazdock", "cochinship"], c="IN", mc="Government"),
 N("datacentres", "use", "Data centres", "Need big backup generators, cooling and automation.", "The AI/data-centre boom raises genset demand.", "", "Genset and automation makers", ["cumminsind", "kirloseng", "honaut"], c="IN", mc="Users"),
 N("mining", "use", "Mining & cement companies", "Use grinding media, wear parts and heavy machines.", "Commodity prices decide their spending.", "", "AIA, Tega, Caterpillar, BEML", ["aiaeng", "tega", "caterpillar", "beml"], c="WW", mc="Users"),
 N("factories", "use", "Factories & process industry", "Buy compressors, pumps, CNC machines, bearings and automation.", "Industrial capex cycle decides demand.", "", "Machine makers", ["elgiequip", "kirlosbros", "ksb", "jyoticnc", "honaut", "atlascopco", "fanuc", "carboruniv", "inoxindia", "schaeffler"], c="IN", mc="Users"),
 N("aero", "use", "Aircraft & engine makers", "Safran, Airbus and defence firms buying castings and parts from India.", "Jet-engine and aircraft production rates drive orders.", "", "PTC Industries, Kaynes", ["ptcil", "kaynes"], c="WW", mc="Users"),
 N("security", "use", "Homes & businesses (security, electronics)", "Buyers of CCTV systems and electronics.", "Security spending and prices matter.", "", "CP Plus, EMS firms", ["cpplus", "syrma", "kaynes"], c="IN", mc="Users"),
]

chain = {
 "id": "machinery", "name": "Industrial Machinery", "short": "Machinery",
 "summary": "Steel, alloys and electronic parts → bearings, castings and electronics → engines, gensets, pumps, compressors, CNC machines and automation → rail wagons, shipyards and heavy equipment → railways, Navy, data centres, mines and factories. Growth drivers in 2025–26: data-centre power backup, railway wagons and Kavach, Navy submarines (P-75I) and aerospace castings.",
 "linkNote": "Links show typical supply relationships (who supplies whom), not confirmed contracts.",
 "roles": {
  "mat": {"name": "Materials & parts input", "color": "#64748B"},
  "comp": {"name": "Components & electronics", "color": "#0EA5E9"},
  "mach": {"name": "Machines & equipment", "color": "#F59E0B"},
  "big": {"name": "Rail, ships & heavy builds", "color": "#DC2626"},
  "use": {"name": "Buyer", "color": "#8B5CF6"}
 },
 "hub": "railways",
 "weak": ["chinacomp", "titanium"],
 "levels": [
  {"id": "mat", "name": "Materials & imported parts", "icon": "rock"},
  {"id": "comp", "name": "Components & electronics", "icon": "gear"},
  {"id": "mach", "name": "Machines & equipment", "icon": "factory"},
  {"id": "big", "name": "Rail, ships & heavy builds", "icon": "routes"},
  {"id": "use", "name": "Buyers", "icon": "cart"}
 ],
 "nodes": nodes,
 "history": [
  {"date": "4 Jul 2025", "title": "Cochin Shipyard ties up with HD Hyundai", "what": "Cochin Shipyard signed a long-term partnership with HD Korea Shipbuilding & Offshore Engineering (HD Hyundai), linked to India's ₹25,000 crore Maritime Development Fund.", "moves": [{"n": "Cochin Shipyard", "p": 2, "t": "about 2% that day"}], "src": "Business Today", "url": "https://www.businesstoday.in/amp/markets/stocks/story/cochin-shipyard-partners-with-hd-korea-for-shipbuilding-maritime-development-stock-up-2-483128-2025-07-04"},
  {"date": "3–8 Dec 2025", "title": "Kaynes disclosure scare", "what": "Kotak Institutional Equities flagged mismatches in Kaynes' related-party and acquisition disclosures; the company clarified, but selling continued.", "moves": [{"n": "Kaynes Technology", "p": -31, "t": "over four sessions to 8 Dec"}], "src": "Business Today", "url": "https://www.businesstoday.in/markets/stocks/story/kaynes-technology-shares-hit-52-week-low-slump-31-in-four-days-analysts-cautious-505598-2025-12-08"},
  {"date": "Mar 2026", "title": "Submarine deal reaches final approval", "what": "Mazagon Dock said negotiations for Project-75I (six submarines with Germany's TKMS) were completed and sent for government approval.", "moves": [], "src": "IDRW", "url": "https://idrw.org/mazagon-dock-confirms-progress-on-major-submarine-deal-as-project-75i-moves-toward-government-approval/"},
  {"date": "1 Jun 2026", "title": "Tega buys Molycop", "what": "Tega Industries completed buying US mining-consumables firm Molycop for about US$1.5 billion with Apollo-managed funds.", "moves": [], "src": "Angel One", "url": "https://www.angelone.in/news/stocks/tega-industries-share-price-gains-after-completing-1-5-billion-acquisition-of-molycop"},
  {"date": "2026", "title": "Big railway wagon orders", "what": "Indian Railways ordered 9,638 more wagons (≈₹3,925 crore) from five makers — Titagarh got the largest share (4,955 wagons).", "moves": [], "src": "Maritime Gateway", "url": "https://www.maritimegateway.com/indian-railways-orders-9638-additional-wagons-in-%E2%82%B93925-crore-freight-capacity-push/"}
 ],
 "keyPoints": [
  "INDUSTRIAL MACHINERY CHAIN – Key points",
  "• Flow: Steel/alloys/electronic parts → Bearings, castings, electronics → Engines, pumps, compressors, CNC, automation → Wagons, ships, heavy machines → Railways, Navy, data centres, mines, factories",
  "• Data-centre boom → Cummins India, Kirloskar Oil (gensets), Honeywell Automation",
  "• Railways → Titagarh, Jupiter Wagons, HBL (Kavach), BHEL, Timken",
  "• Navy → Mazagon Dock (P-75I submarines with TKMS, awaiting approval), Cochin Shipyard (HD Hyundai partner)",
  "• Aerospace → PTC Industries (Safran LEAP, Airbus titanium castings)",
  "• Mining → AIA Engineering, Tega (bought Molycop, Jun 2026)",
  "• Weak points: imported electronic parts (China) and titanium/superalloys",
  "• NSE to watch: CUMMINSIND, KIRLOSENG, ELGIEQUIP, TITAGARH, JWL, MAZDOCK, COCHINSHIP, PTCIL, AIAENG, TEGA, KAYNES, HBLENGINE"
 ]
}

if __name__ == "__main__":
    print(write_chain(sys.argv[1], "machinery", chain), "nodes")
