import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from common import N, SH, SR, write_chain

nodes = [
 # ---------- feedstocks & global majors ----------
 N("reliance", "feed", "Reliance Industries (petrochemicals)", "India's biggest maker of petrochemicals (polymers, benzene, paraxylene) from crude oil.", "Crude prices and Chinese over-supply drive its chemical margins.", "Chemical makers, plastic makers", "Crude oil", [], ["sinopec"], nse="RELIANCE"),
 N("chinachem", "feed", "Chinese chemical makers", "China makes a huge share of the world's chemicals and often sells extra output cheaply abroad.", "Cheap Chinese exports ('dumping') squeeze Indian chemical prices; India answers with anti-dumping duties.", "Global buyers", "", [], [], c="CN", mc="Many companies"),
 N("sinopec", "feed", "Sinopec", "China's biggest refiner and petrochemical maker.", "Its output affects Asian chemical prices.", "Chinese & Asian chemical users", "Crude oil", [], ["reliance"], c="CN", x="HKEX: 0386", mc="Mega"),
 N("basf", "feed", "BASF", "World's biggest chemical company (Germany).", "Global chemical demand and European gas prices drive it.", "Industries worldwide", "Natural gas, naphtha", [], ["dow"], c="DE", x="XETRA: BAS", mc="Large"),
 N("dow", "feed", "Dow", "US chemical and plastics giant.", "Global chemical cycles drive it.", "Industries worldwide", "Natural gas", [], ["basf"], c="US", x="NYSE: DOW", mc="Large"),

 # ---------- commodity & bulk ----------
 N("tatachem", "bulk", "Tata Chemicals", "Soda ash maker (India, USA, UK, Kenya) — used in glass, detergents and batteries; also salt.", "Soda-ash prices (hit by cheap Chinese supply) drive it.", "Glass, detergent, lithium battery makers", "Salt, limestone, energy", ["chinachem"], [], nse="TATACHEM"),
 N("deepakntr", "bulk", "Deepak Nitrite", "Phenol and acetone (Deepak Phenolics) plus chemical intermediates.", "Phenol/acetone spreads and Chinese prices drive it.", "Paints, pharma, plastics makers", "Benzene, propylene", ["reliance"], [], nse="DEEPAKNTR"),
 N("aartiind", "bulk", "Aarti Industries", "Benzene-based chemical intermediates for agrochemicals, pharma, dyes and polymers.", "Chinese competition and export demand drive it.", "Agro, pharma, dye makers", "Benzene, toluene", ["reliance"], ["atul"], nse="AARTIIND"),
 N("pcbl", "bulk", "PCBL Chemical", "India's largest carbon black maker (7th largest in the world) — black filler for tyres and plastics.", "Tyre demand and oil-based feedstock prices drive it.", "Tyre makers (MRF, Apollo, Bridgestone)", "Carbon black feedstock oil", [], ["hscl"], nse="PCBL"),
 N("hscl", "bulk", "Himadri Speciality Chemical", "Coal tar pitch, carbon black and new battery materials.", "Aluminium/graphite demand and battery plans drive it.", "Aluminium smelters, tyre makers, battery makers", "Coal tar", [], ["pcbl"], nse="HSCL"),

 # ---------- fluorochemicals ----------
 N("srf", "fluoro", "SRF", "Refrigerant gases (R-32 etc.), fluorospecialty chemicals, packaging films and technical textiles.", "Refrigerant prices and agrochemical demand drive it.", "AC/fridge makers, agro & pharma firms", "Fluorspar, chloroform", ["chinachem"], ["navinfluor", "fluorochem"], nse="SRF"),
 N("navinfluor", "fluoro", "Navin Fluorine International", "Refrigerant gases, fluorine specialty chemicals and contract making (CDMO) for pharma.", "Refrigerant prices and CDMO orders drive it.", "AC makers, global chemical firms, pharma", "Fluorspar", ["chinachem"], ["srf", "fluorochem"], nse="NAVINFLUOR"),
 N("fluorochem", "fluoro", "Gujarat Fluorochemicals", "Fluoropolymers (PTFE), refrigerant gases and new EV battery chemicals.", "Fluoropolymer prices and battery-chemical ramp-up drive it.", "Auto, electronics, battery makers", "Fluorspar", ["chinachem"], ["srf", "navinfluor"], nse="FLUOROCHEM"),
 N("chemours", "fluoro", "Chemours", "US maker of refrigerants (Opteon) and Teflon fluoropolymers — a global rival.", "US refrigerant rules and prices drive it.", "AC makers worldwide", "Fluorspar", [], ["srf"], c="US", x="NYSE: CC", mc="Mid"),

 # ---------- specialty chemicals ----------
 N("pidilitind", "spec", "Pidilite Industries", "Fevicol, M-Seal, Dr. Fixit — India's adhesives and sealant leader.", "Home-building demand and VAM (raw material) prices drive it.", "Carpenters, homes, builders", "Vinyl acetate monomer (imported)", ["chinachem"], [], nse="PIDILITIND"),
 N("atul", "spec", "Atul Ltd", "Diversified chemicals from Valsad — agro chemicals, dyes, polymers, aromatics.", "Many end markets; Chinese prices matter.", "Agro, textile, paint makers", "Benzene, other chemicals", ["reliance"], ["aartiind"], nse="ATUL"),
 N("clean", "spec", "Clean Science & Technology", "Performance chemicals (MEHQ, BHA, anisole) made with clean catalytic processes.", "Exports and Chinese competition drive it.", "Polymer, pharma, food makers", "Phenol", ["deepakntr"], [], nse="CLEAN"),
 N("privi", "spec", "Privi Speciality Chemicals", "Aroma chemicals used in perfumes, soaps and detergents.", "FMCG demand and turpentine prices drive it.", "Fragrance houses, FMCG firms", "Crude sulphate turpentine", [], [], nse="PRIVISCL"),
 N("jublingrea", "spec", "Jubilant Ingrevia", "Pyridine chemicals, vitamin B3 and life-science chemicals.", "Pharma/agro demand and Chinese prices drive it.", "Pharma, agro, animal-feed makers", "Ethanol, ammonia", ["chinachem"], [], nse="JUBLINGREA"),
 N("aether", "spec", "Aether Industries", "Specialty chemical intermediates and contract manufacturing.", "Pharma/agro and contract orders drive it.", "Pharma, agro, material science firms", "Basic chemicals", [], ["anuras"], nse="AETHER"),
 N("anuras", "spec", "Anupam Rasayan", "Custom-synthesis chemicals for global agro and pharma companies.", "Long-term contracts with global firms drive it.", "Global agro & pharma companies", "Basic chemicals", [], ["aether"], nse="ANURAS"),
 N("solarinds", "spec", "Solar Industries", "India's biggest explosives maker (mining, infrastructure, defence ammunition).", "Coal mining and defence orders drive it.", "Coal India, miners, defence", "Ammonium nitrate", [], [], nse="SOLARINDS"),

 # ---------- users ----------
 N("uagro", "use", "Agrochemical & pharma makers", "Use chemical intermediates to make pesticides and medicines.", "Global agro/pharma cycles decide demand.", "", "Intermediates", ["aartiind", "atul", "jublingrea", "aether", "anuras", "srf", "navinfluor", "clean"], c="WW", mc="Users"),
 N("ucool", "use", "AC & fridge makers", "Use refrigerant gases.", "Hot summers and AC sales decide demand.", "", "SRF, Navin, GFL", ["srf", "navinfluor", "fluorochem", "chemours"], c="WW", mc="Users"),
 N("utyre", "use", "Tyre & rubber makers", "Use carbon black to make tyres strong and long-lasting.", "Car and truck sales decide demand.", "", "PCBL, Himadri", ["pcbl", "hscl"], c="IN", mc="Users"),
 N("uhome", "use", "Homes, glass, FMCG & mining", "Adhesives, soda ash (glass, detergent), aroma chemicals, explosives.", "Housing, consumer and mining demand decide demand.", "", "Pidilite, Tata Chem, Privi, Solar", ["pidilitind", "tatachem", "privi", "solarinds", "deepakntr"], c="IN", mc="Users"),
 N("ubattery", "use", "EV battery makers", "Need battery chemicals (electrolyte salts, binders, soda ash for lithium, anode materials).", "EV growth decides demand.", "", "GFL, Himadri, Tata Chem", ["fluorochem", "hscl", "tatachem"], c="WW", mc="Users"),
]

chain = {
 "id": "chem", "name": "Chemicals", "short": "Chem",
 "summary": "Oil-based feedstocks (Reliance, Sinopec) and global majors (BASF, Dow) → bulk chemicals (Tata Chemicals soda ash, Deepak phenol, PCBL carbon black), fluorochemicals (SRF, Navin, Gujarat Fluoro — refrigerant gases) and specialty chemicals (Pidilite, Atul, Clean Science, Privi, Jubilant) → agro & pharma makers, AC makers, tyre makers, homes and EV batteries. Biggest swing factor: cheap Chinese supply vs refrigerant-gas prices.",
 "linkNote": "Links show typical supply relationships, not confirmed contracts.",
 "roles": {
  "feed": {"name": "Feedstock & global major", "color": "#64748B"},
  "bulk": {"name": "Bulk & commodity chemicals", "color": "#0EA5E9"},
  "fluoro": {"name": "Fluorochemicals & refrigerants", "color": "#14B8A6"},
  "spec": {"name": "Specialty chemicals", "color": "#F59E0B"},
  "use": {"name": "User", "color": "#8B5CF6"}
 },
 "hub": "srf",
 "weak": ["chinachem"],
 "levels": [
  {"id": "feed", "name": "Feedstocks & global majors", "icon": "drop"},
  {"id": "bulk", "name": "Bulk chemicals", "icon": "flask"},
  {"id": "fluoro", "name": "Fluorochemicals & refrigerants", "icon": "flask"},
  {"id": "spec", "name": "Specialty chemicals", "icon": "gem"},
  {"id": "use", "name": "Users", "icon": "cart"}
 ],
 "nodes": nodes,
 "history": [
  {"date": "9 Jan 2025", "title": "Refrigerant prices jump in the US", "what": "A US gas distributor said R-32 and R-125 prices would rise by up to 200% on supply shortages. Indian refrigerant makers rallied.", "moves": [{"n": "SRF", "p": 13.66, "t": "intraday, BSE"}, {"n": "Navin Fluorine", "p": 9.76, "t": "intraday, BSE"}], "src": "Business Standard", "url": "https://business-standard.com/markets/capital-market-news/srf-navin-flourine-intl-rally-after-refrigerant-gas-prices-jump-125010900745_1.html"},
  {"date": "Jun 2025", "title": "Anti-dumping duties on Chinese chemicals", "what": "India imposed 5-year anti-dumping duties on six chemical products from China to protect local makers from cheap imports.", "moves": [], "src": "India TV News", "url": "https://www.indiatvnews.com/business/news/india-slaps-anti-dumping-duty-on-six-chinese-products-to-protect-domestic-industry-central-board-of-indirect-taxes-and-customs-notification-2025-06-24-996089"},
  {"date": "Dec 2025", "title": "Tight global refrigerant supply", "what": "Brokers named SRF and Navin top picks as China — with over 70% of global HFC capacity — kept its production quotas largely flat.", "moves": [], "src": "Business Today", "url": "https://www.businesstoday.in/markets/stocks/story/tata-chemicals-clean-science-navin-fluorine-pi-industries-srf-buy-sell-or-hold-507363-2025-12-19"}
 ],
 "keyPoints": [
  "CHEMICALS CHAIN – Key points",
  "• Flow: Oil feedstocks → bulk, fluoro & specialty chemicals → agro/pharma, ACs, tyres, homes, EV batteries",
  "• Weak spot: cheap Chinese chemicals squeeze Indian prices (India uses anti-dumping duties)",
  "• Refrigerant gases (R-32): China holds >70% of HFC capacity and caps output → good for SRF, Navin, GFL",
  "• Carbon black (PCBL, Himadri) moves with tyre demand",
  "• Pidilite = home-building play (Fevicol)",
  "• NSE to watch: SRF, NAVINFLUOR, FLUOROCHEM, PIDILITIND, TATACHEM, DEEPAKNTR, PCBL, ATUL, CLEAN"
 ]
}

if __name__ == "__main__":
    print(write_chain(sys.argv[1], "chem", chain), "nodes")
