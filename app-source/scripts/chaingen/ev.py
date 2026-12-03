import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from common import N, SH, SR, write_chain

SNE = SR("SNE Research via CnEVPost", "https://cnevpost.com/2026/2/4/global-ev-battery-market-share-2025/", "2025")

nodes = [
 # ---------- raw materials ----------
 N("lithium", "raw", "Lithium miners (Australia, Chile, China)", "Lithium comes mainly from Australian hard-rock mines and Chilean/Argentine brine; most is refined in China. Big names: Albemarle, SQM, Ganfeng.", "Lithium price swings change battery costs.", "Cathode & cell makers", "", [], [], c="WW", x="NYSE: ALB", mc="Large"),
 N("chinamat", "raw", "Chinese battery-material makers", "China dominates cathode, anode (graphite) and electrolyte production; it has restricted exports of some battery-making technology.", "Export curbs or price moves hit every cell maker.", "Cell makers worldwide", "Lithium, graphite, nickel", ["lithium"], [], c="CN", mc="Many companies"),
 N("fluorochem", "raw", "Gujarat Fluorochemicals (battery chemicals)", "Building battery chemicals in India — electrolyte salt (LiPF6), PVDF binder and other fluoro-materials.", "Indian cell-factory ramp-up drives demand.", "Indian & global cell makers", "Fluorspar, lithium", ["lithium"], ["chinamat"], nse="FLUOROCHEM"),
 N("hscl", "raw", "Himadri Speciality Chemical (battery materials)", "Coal-tar based anode materials and plans for LFP cathode materials.", "Indian cell-factory demand drives it.", "Cell makers", "Coal tar, lithium", ["lithium"], ["chinamat"], nse="HSCL"),
 N("hegam", "raw", "HEG Advanced Materials", "Building synthetic-graphite anode material (pre-revenue in FY26).", "Indian cell demand decides its ramp-up.", "Cell makers", "Needle coke", [], ["chinamat"], nse="HEGAM"),

 # ---------- cell makers ----------
 N("catl", "cell", "CATL", "World's biggest EV battery maker — 39.2% of global EV battery installations in 2025.", "Its prices set world battery costs.", "Tesla, global carmakers", "Chinese battery materials", ["chinamat"], ["byd", "lges"], c="CN", x="SZSE: 300750", mc="Mega", s=SH(39.2, "39.2% of global EV battery installations (2025)", SNE)),
 N("byd", "cell", "BYD", "No.2 battery maker (16.4%) and the world's biggest EV seller; sells cars in India.", "Its price cuts pressure rivals globally.", "Own cars, other carmakers", "Own materials", ["chinamat"], ["catl"], c="CN", x="HKEX: 1211", mc="Mega", s=SH(16.4, "16.4% of global EV battery installations (2025)", SNE)),
 N("lges", "cell", "LG Energy Solution", "Korea's biggest battery maker (9.2% in 2025).", "US EV demand and tariffs drive it.", "GM, Tesla, Hyundai", "Materials", ["lithium"], ["catl"], c="KR", x="KRX: 373220", mc="Large", s=SH(9.2, "9.2% of global EV battery installations (2025)", SNE)),
 N("olacell", "cell", "Ola Electric (cell gigafactory)", "Makes its own '4680 Bharat Cell' in Tamil Nadu — about 2.5 GWh running and 3.5 GWh being installed (2026); 20 GWh PLI allotment, deadline extended to 2031.", "Cell ramp-up and scooter sales decide its future.", "Ola scooters, other OEMs", "Battery materials", ["chinamat", "lithium"], ["exide", "amararaja"], nse="OLAELEC"),
 N("exide", "cell", "Exide Industries (Exide Energy)", "India's biggest lead-acid battery maker; building a 6 GWh lithium-ion cell plant in Bengaluru (SVOLT technology), expandable to 12 GWh.", "Lithium cell start-up and car/inverter battery demand drive it.", "Carmakers, 2W makers, inverters", "Lead, battery materials", ["chinamat", "lithium"], ["amararaja", "olacell"], nse="EXIDEIND"),
 N("amararaja", "cell", "Amara Raja Energy & Mobility", "Lead-acid batteries (Amaron) plus a lithium cell gigafactory in Telangana — start delayed to FY27.", "Lithium ramp-up and replacement-battery demand drive it.", "Carmakers, 2W makers, telecom towers", "Lead, battery materials", ["chinamat", "lithium"], ["exide"], nse="ARE&M"),
 N("agratas", "cell", "Agratas (Tata group)", "Tata's battery company — building cell gigafactories in Sanand (India) and the UK.", "Tata Motors/JLR EV plans drive it.", "Tata Motors, JLR", "Battery materials", ["chinamat", "lithium"], [], c="IN", mc="Unlisted (Tata Sons)"),

 # ---------- users ----------
 N("tatamotors", "use", "Tata Motors (EVs)", "India's leading electric car maker (Nexon EV, Punch EV, Curvv EV).", "Battery costs decide EV prices and margins.", "Car buyers", "Imported cells; Agratas (future)", ["agratas"], ["mm"], nse="TMPV"),
 N("mm", "use", "Mahindra & Mahindra (EVs)", "Electric SUVs (BE 6, XEV 9e) using LFP cells from BYD.", "Battery costs decide EV margins.", "Car buyers", "BYD cells", ["byd"], ["tatamotors"], nse="M&M"),
 N("ev2w", "use", "Electric scooter makers (TVS, Bajaj, Ather, Ola)", "India sold about 14 lakh electric two-wheelers in FY26 (≈6.5% of 2Ws).", "Cell prices and subsidies drive sales.", "Riders", "Indian & imported cells", ["olacell", "exide", "amararaja", "catl", "lges"], [], c="IN", mc="Users"),
 N("bess", "use", "Grid battery storage (BESS)", "Big battery banks storing solar power for evenings — a fast-growing new demand.", "Government tenders and cell prices drive it.", "Power utilities", "LFP cells (mostly Chinese)", ["catl", "byd", "exide", "amararaja"], [], c="IN", mc="Users"),
]

chain = {
 "id": "ev", "name": "EV Batteries", "short": "EV batteries",
 "summary": "Lithium (Australia, Chile) and battery materials (mostly China; GFL, Himadri, HEG building in India) → cell makers (CATL 39%, BYD 16%, LG 9%; India's Ola, Exide, Amara Raja, Tata Agratas just starting) → electric cars (Tata, Mahindra), scooters (TVS, Bajaj, Ather, Ola) and grid storage. India sold about 24.5 lakh EVs in FY26 (≈8% of all vehicles).",
 "linkNote": "Links show typical supply relationships, not confirmed contracts.",
 "roles": {
  "raw": {"name": "Lithium & battery materials", "color": "#64748B"},
  "cell": {"name": "Battery cell maker", "color": "#16A34A"},
  "use": {"name": "EV & storage users", "color": "#0EA5E9"}
 },
 "hub": "catl",
 "weak": ["chinamat"],
 "levels": [
  {"id": "raw", "name": "Lithium & battery materials", "icon": "rock"},
  {"id": "cell", "name": "Battery cell makers", "icon": "battery"},
  {"id": "use", "name": "EVs & storage", "icon": "car"}
 ],
 "nodes": nodes,
 "history": [
  {"date": "9 Aug 2024", "title": "Ola Electric lists", "what": "Ola Electric listed at its IPO price of ₹76 and then hit the 20% upper limit (₹91.20) on day one; it rose another 20% the next trading day.", "moves": [{"n": "Ola Electric", "p": 20, "t": "listing day, 9 Aug 2024"}], "src": "Business Standard", "url": "https://www.business-standard.com/markets/ipo/ola-electric-stock-hits-20-upper-limit-despite-tepid-response-to-ipo-124080901379_1.html"},
  {"date": "4 Feb 2026", "title": "CATL widens lead", "what": "SNE Research: global EV battery installs hit 1,187 GWh in 2025; CATL 39.2%, BYD 16.4%, LG Energy Solution 9.2%.", "moves": [], "src": "CnEVPost (SNE Research)", "url": "https://cnevpost.com/2026/2/4/global-ev-battery-market-share-2025/"},
  {"date": "Apr 2026", "title": "Record Indian EV sales", "what": "India sold about 24.5 lakh EVs in FY26 (≈8.3% of all vehicles); electric 2Ws ≈14 lakh (6.5% share), electric cars ≈4.3%.", "moves": [], "src": "Autocar Professional", "url": "https://www.autocarpro.in/analysis-sales/ev-sales-in-india-surpass-245-million-units-in-fy2026-all-4-segments-register-double-digit-growth-131974"},
  {"date": "2026", "title": "Amara Raja delays cell plant", "what": "Amara Raja pushed the start of its Telangana lithium cell gigafactory to FY27.", "moves": [], "src": "Autocar Professional", "url": "https://www.autocarpro.in/news/amara-raja-delays-start-of-operations-at-li-ion-cell-plant-to-fy27-126706"},
  {"date": "Aug 2026", "title": "Ola gets more time for PLI", "what": "The government extended Ola Electric's cell PLI timeline to 2031 (up to ₹7,240 crore of incentives for 20 GWh).", "moves": [], "src": "Autocar Professional", "url": "https://www.autocarpro.in/news/ola-electric-gets-rs-7240-crore-acc-pli-opportunity-134077"}
 ],
 "keyPoints": [
  "EV BATTERIES – Key points",
  "• Flow: Lithium + battery materials → cells → EVs (cars, scooters) & grid storage",
  "• China rules: CATL 39%, BYD 16% of world batteries; most materials made in China",
  "• India's own cells are just starting: Ola (~2.5 GWh running), Exide (6 GWh plant), Amara Raja (FY27), Tata Agratas",
  "• India FY26: ~24.5 lakh EVs (~8% of vehicles); e-scooters ~6.5%, e-cars ~4.3%",
  "• New demand: grid battery storage (BESS) for solar power",
  "• NSE to watch: EXIDEIND, ARE&M, OLAELEC, TMPV, M&M, FLUOROCHEM, HSCL"
 ]
}

if __name__ == "__main__":
    print(write_chain(sys.argv[1], "ev", chain), "nodes")
