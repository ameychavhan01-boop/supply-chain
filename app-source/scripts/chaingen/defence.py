import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from common import N, SH, SR, write_chain

nodes = [
 # ---------- foreign partners & tech ----------
 N("geaero", "global", "GE Aerospace", "US maker of the F404 engines for HAL's Tejas jets (113 more ordered Nov 2025).", "Late engine deliveries have delayed Tejas Mk1A for about two years.", "HAL", "", [], ["safran"], c="US", x="NYSE: GE", mc="Mega"),
 N("safran", "global", "Safran", "French engine maker — Rafale's M88 engines; makes helicopter engines with HAL.", "Engine partnerships with India drive it.", "Dassault, HAL", "", [], ["geaero"], c="FR", x="EPA: SAF", mc="Mega"),
 N("dassault", "global", "Dassault Aviation", "Maker of Rafale jets — India's Air Force flies 36; the Navy ordered 26 Rafale-M (Apr 2025).", "Indian orders and offsets drive it.", "Indian Air Force, Navy", "Safran engines", ["safran"], [], c="FR", x="EPA: AM", mc="Large"),
 N("russiadef", "global", "Russian defence makers", "Supply S-400 air defence, Su-30MKI kits (built by HAL), and are partners in BrahMos.", "Sanctions and payment problems can slow spares and deliveries.", "Indian forces, HAL, BrahMos", "", [], [], c="RU", mc="State-owned"),
 N("israeldef", "global", "Israeli defence makers (IAI, Rafael, Elbit)", "Drones, radars and missiles (e.g. Barak/MRSAM with DRDO and BDL).", "Joint projects with BEL and BDL.", "BEL, BDL, Indian forces", "", [], [], c="IL", mc="Mixed"),
 N("lockheed", "global", "Lockheed Martin & Boeing", "US makers — India flies C-130J and C-17 transports, P-8I sub-hunters and Apache helicopters; Tata makes parts for them.", "US government approvals and India–US ties drive orders.", "Indian forces, Tata", "", [], [], c="US", x="NYSE: LMT", mc="Mega"),

 # ---------- components & electronics ----------
 N("datapattns", "comp", "Data Patterns", "Defence electronics — radars, avionics, electronic warfare and missile electronics.", "DRDO/DPSU orders drive it.", "BEL, HAL, BDL, DRDO", "Chips, components", [], ["bel"], nse="DATAPATTNS"),
 N("ptcil", "comp", "PTC Industries", "Titanium and super-alloy castings for aircraft engines and defence.", "Aerospace orders drive it.", "Engine makers (Safran, Rolls-Royce), HAL", "Titanium", [], ["azad"], nse="PTCIL"),
 N("azad", "comp", "Azad Engineering", "Precision turbine and engine parts for aerospace, defence and power.", "Aerospace and energy orders drive it.", "GE, Rolls-Royce, defence firms", "Special alloys", [], ["ptcil"], nse="AZAD"),
 N("mtar", "comp", "MTAR Technologies", "Precision parts for space, nuclear, defence and clean energy.", "ISRO, nuclear and defence orders drive it.", "ISRO, NPCIL, DRDO, Bloom Energy", "Special alloys", [], [], nse="MTARTECH"),
 N("solarinds", "comp", "Solar Industries", "India's biggest explosives maker — also makes ammunition, Pinaka rocket ammo and loitering drones (Nagastra).", "Defence ammunition orders and exports drive it.", "Army, defence exports, mining", "Ammonium nitrate", [], [], nse="SOLARINDS"),

 # ---------- state defence companies (DPSUs) ----------
 N("hal", "dpsu", "Hindustan Aeronautics (HAL)", "Makes fighter jets (Tejas, Su-30MKI), helicopters (ALH Dhruv, LCH Prachand) and engines. Got ₹62,370 crore order for 97 more Tejas Mk1A (Sep 2025).", "Order wins and engine-supply delays drive it.", "Indian Air Force, Army, Navy", "GE engines, Safran, Data Patterns", ["geaero", "safran", "russiadef", "datapattns", "ptcil", "azad"], [], nse="HAL"),
 N("bel", "dpsu", "Bharat Electronics (BEL)", "Biggest defence-electronics maker — radars, air defence (Akash), communication systems.", "Order inflow drives it.", "Army, Navy, Air Force", "Data Patterns, Israeli partners", ["datapattns", "israeldef"], ["datapattns"], nse="BEL"),
 N("bdl", "dpsu", "Bharat Dynamics (BDL)", "Makes missiles — Akash, Astra, anti-tank missiles, MRSAM.", "Missile orders drive it.", "Army, Air Force, exports", "BEL, Israeli partners", ["bel", "israeldef", "datapattns"], [], nse="BDL"),
 N("mazdock", "dpsu", "Mazagon Dock Shipbuilders", "Builds submarines and destroyers for the Navy (Mumbai).", "Navy orders (submarines) drive it.", "Indian Navy", "Steel, BEL electronics", ["bel"], ["grse", "cochinship"], nse="MAZDOCK"),
 N("grse", "dpsu", "Garden Reach Shipbuilders (GRSE)", "Builds frigates, patrol ships and survey vessels (Kolkata).", "Navy and export ship orders drive it.", "Indian Navy, Coast Guard, exports", "Steel, BEL electronics", ["bel"], ["mazdock", "cochinship"], nse="GRSE"),
 N("cochinship", "dpsu", "Cochin Shipyard", "Built INS Vikrant aircraft carrier; makes warships and commercial ships.", "Navy and ship-repair orders drive it.", "Indian Navy, shipping firms", "Steel, BEL electronics", ["bel"], ["mazdock", "grse"], nse="COCHINSHIP"),
 N("beml", "dpsu", "BEML", "Military vehicles and recovery vehicles; also metro coaches and mining machines.", "Army and metro orders drive it.", "Army, metro rail, Coal India", "Engines, steel", [], [], nse="BEML"),

 # ---------- private defence makers ----------
 N("lt", "pvt", "Larsen & Toubro (Defence)", "Private defence maker — K9 Vajra guns, warship parts, submarine systems.", "Defence orders are a small but growing part of L&T.", "Army, Navy", "", [], [], nse="LT"),
 N("bharatforg", "pvt", "Bharat Forge (Kalyani defence)", "Artillery guns, armoured vehicles and shells; exports ammunition.", "Defence exports and Army orders drive it.", "Army, export customers", "Steel", [], ["lt"], nse="BHARATFORG"),
 N("tataadv", "pvt", "Tata Advanced Systems", "Tata group defence arm — C-295 aircraft (with Airbus), aircraft parts, armoured vehicles.", "Big private orders drive it.", "Air Force, Army, Airbus, Lockheed", "", ["lockheed"], [], mc="Unlisted (Tata Sons)"),
 N("zentec", "pvt", "Zen Technologies", "Military training simulators and anti-drone systems.", "Army orders for simulators and anti-drone systems drive it.", "Army, police, exports", "Electronics", [], [], nse="ZENTEC"),
 N("brahmos", "pvt", "BrahMos Aerospace", "India–Russia joint venture making the BrahMos cruise missile; exported to the Philippines.", "Export orders and forces' demand drive it.", "Army, Navy, Air Force, Philippines", "Russian & Indian parts", ["russiadef", "datapattns"], [], mc="Unlisted (JV)"),

 # ---------- users ----------
 N("forces", "use", "Indian Armed Forces (MoD)", "Army, Navy and Air Force — defence budget ₹7.85 lakh crore for 2026-27, capital spending up about 22%.", "Budget and emergency orders decide demand.", "", "All defence makers", ["hal", "bel", "bdl", "mazdock", "grse", "cochinship", "beml", "lt", "bharatforg", "tataadv", "zentec", "brahmos", "solarinds", "dassault"], c="IN", mc="Government"),
 N("defexports", "use", "Defence export customers", "India's defence exports hit a record ₹38,424 crore in FY26 (+62.7%).", "New export deals boost order books.", "", "BrahMos, Bharat Forge, Solar, GRSE, BEL", ["brahmos", "bharatforg", "solarinds", "grse", "bel"], c="WW", mc="Users"),
]

chain = {
 "id": "defence", "name": "Defence", "short": "Defence",
 "summary": "Foreign engine and tech partners (GE, Safran, Dassault, Russia, Israel) + Indian parts makers (Data Patterns, PTC, Azad, Solar) → state defence companies (HAL, BEL, BDL, Mazagon Dock, GRSE, Cochin Shipyard) and private makers (L&T, Bharat Forge, Tata) → Indian Armed Forces and export buyers. Record FY26: production ₹1.78 lakh crore, exports ₹38,424 crore.",
 "linkNote": "Links show typical supply and partner relationships, not confirmed contracts.",
 "roles": {
  "global": {"name": "Foreign partner / tech", "color": "#64748B"},
  "comp": {"name": "Parts, electronics & ammo", "color": "#0EA5E9"},
  "dpsu": {"name": "State defence company", "color": "#F59E0B"},
  "pvt": {"name": "Private defence maker", "color": "#10B981"},
  "use": {"name": "Buyer", "color": "#8B5CF6"}
 },
 "hub": "hal",
 "weak": ["geaero", "russiadef"],
 "levels": [
  {"id": "global", "name": "Foreign partners", "icon": "globe"},
  {"id": "comp", "name": "Parts, electronics & ammunition", "icon": "gear"},
  {"id": "dpsu", "name": "State defence companies", "icon": "star"},
  {"id": "pvt", "name": "Private defence makers", "icon": "factory"},
  {"id": "use", "name": "Buyers", "icon": "cart"}
 ],
 "nodes": nodes,
 "history": [
  {"date": "4 Jun 2024", "title": "Election-result crash", "what": "When the BJP fell short of a majority on its own, government-owned (PSU) and defence shares were sold heavily after a long rally. BEL closed about 19% lower; most defence stocks recovered within about 10 days.", "moves": [{"n": "BEL", "p": -19.2, "t": "close, 4 Jun 2024"}, {"n": "HAL", "p": -14, "t": "intraday low, 4 Jun 2024"}], "src": "EurAsian Times", "url": "https://www.eurasiantimes.com/indias-defense-stocks-nosedive-after-modis/"},
  {"date": "7–9 May 2025", "title": "Operation Sindoor", "what": "After India's strikes on terror camps in Pakistan, defence stocks rallied; HAL, BDL and BEL rose up to 7% in a day and the defence index kept climbing through May.", "moves": [{"n": "HAL, BDL, BEL", "p": 7, "t": "up to, 9 May 2025"}], "src": "Zee Business", "url": "https://www.zeebiz.com/markets/stocks/news-defence-stocks-rally-after-operation-sindoor-hal-bdl-bel-surge-up-to-7-as-tensions-with-pakistan-escalate-360369"},
  {"date": "25 Sep 2025", "title": "97 more Tejas for HAL", "what": "The Defence Ministry signed a ₹62,370 crore deal with HAL for 97 Tejas Mk1A jets. Delivery depends on GE engines, which have arrived years late.", "moves": [], "src": "The Tribune", "url": "https://www.tribuneindia.com/news/india/defence-ministry-inks-rs-62370-cr-deal-with-hal-for-97-tejas-mark-1a-jets"},
  {"date": "1 Feb 2026", "title": "Record defence budget", "what": "Defence got ₹7,84,678 crore for 2026-27 (+15%); capital spending for the forces rose about 22% to ₹2.19 lakh crore, with 75% of buying reserved for Indian companies.", "moves": [], "src": "Business Today", "url": "https://www.businesstoday.in/union-budget/story/union-budget-2026-defence-gets-all-time-high-of-rs-785-lakh-crore-after-15-jump-where-the-money-goes-514048-2026-02-01"},
  {"date": "Apr 2026", "title": "Record defence exports", "what": "Exports hit ₹38,424 crore in FY26, up 62.7% (private firms about 45%).", "moves": [], "src": "Outlook Business", "url": "https://www.outlookbusiness.com/economy-and-policy/indias-defence-exports-rise-62-pc-to-hit-record-38424-crore-in-fy26"},
  {"date": "17 Jun 2026", "title": "Record defence production", "what": "India's defence production hit ₹1.78 lakh crore in FY26 (+15.6%); state firms made about 76%, private firms 24%.", "moves": [], "src": "Business Today", "url": "https://www.businesstoday.in/amp/india/story/indias-defence-production-surges-to-all-time-high-to-rs-1-78-lakh-crore-537399-2026-06-17"}
 ],
 "keyPoints": [
  "DEFENCE CHAIN – Key points",
  "• Flow: Foreign engines/tech + Indian parts makers → HAL, BEL, BDL, shipyards, L&T, Bharat Forge → Armed Forces & exports",
  "• Budget 2026-27: ₹7.85 lakh crore (+15%); capital spending +22%; 75% of buying from Indian firms",
  "• FY26 records: production ₹1.78 lakh crore, exports ₹38,424 crore (+62.7%)",
  "• Weak spot: GE engine delays hold up HAL's Tejas deliveries",
  "• War/tension news (e.g. Operation Sindoor, May 2025) makes defence stocks jump",
  "• NSE to watch: HAL, BEL, BDL, MAZDOCK, GRSE, COCHINSHIP, SOLARINDS, DATAPATTNS, ZENTEC, BHARATFORG"
 ]
}

if __name__ == "__main__":
    print(write_chain(sys.argv[1], "defence", chain), "nodes")
