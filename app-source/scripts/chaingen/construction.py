import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from common import N, SH, SR, write_chain

CEM = SR("Kotak Securities (cement sector)", "https://www.kotakneo.com/investing-guide/articles/cement-sector-india-growth-story/", "2026")

BUILD = ["ultracemco", "jswsteel", "tatasteel"]
nodes = [
 # ---------- materials ----------
 N("cemfuel", "mat", "Coal & pet coke (cement fuel)", "Cement kilns burn imported coal and pet coke; limestone is mined locally.", "Fuel prices are one of the biggest cement costs.", "Cement makers", "", c="WW", mc="Commodity"),
 N("tatasteel", "mat", "Tata Steel", "Rebar and structural steel for buildings and infrastructure.", "Steel prices change construction costs.", "Builders, developers", "Iron ore, coal", nse="TATASTEEL"),
 N("jswsteel", "mat", "JSW Steel", "One of India's biggest steelmakers — rebar and structural steel.", "Steel prices change construction costs.", "Builders, developers", "Iron ore, coal", nse="JSWSTEEL"),
 N("aplapollo", "mat", "APL Apollo Tubes", "India's biggest maker of structural steel tubes (used in buildings, warehouses, solar structures).", "Steel prices and building activity drive it.", "Builders, developers", "Steel coils", ["jswsteel", "tatasteel"], [], nse="APLAPOLLO"),
 N("astral", "mat", "Astral", "Plumbing pipes, fittings, water tanks and adhesives.", "Housing activity and PVC prices drive it.", "Builders, homes", "PVC resin", [], ["supremeind"], nse="ASTRAL"),
 N("supremeind", "mat", "Supreme Industries", "India's largest plastics products maker — pipes, furniture, packaging.", "PVC prices and housing drive it.", "Builders, homes, farms", "PVC resin", [], ["astral"], nse="SUPREMEIND"),
 N("asianpaint", "mat", "Asian Paints", "India's biggest paint maker — finishing for new homes.", "New homes and repaints drive it.", "Homes, developers", "Paint chemicals", [], [], nse="ASIANPAINT"),
 N("kajariacer", "mat", "Kajaria Ceramics", "India's biggest tile maker.", "Housing and gas prices drive it.", "Homes, developers", "Clay, gas", [], [], nse="KAJARIACER"),
 N("polycab", "mat", "Polycab India", "India's biggest wire & cable maker.", "Construction and power projects drive it.", "Builders, EPC firms", "Copper", [], [], nse="POLYCAB"),

 # ---------- cement ----------
 N("grasim", "cem", "Grasim Industries", "Aditya Birla flagship — parent of UltraTech Cement; also VSF fibre and Birla Opus paints.", "UltraTech's profits drive its value.", "UltraTech, homes", "", [], [], nse="GRASIM"),
 N("ultracemco", "cem", "UltraTech Cement", "India's biggest cement maker (183.4 MTPA); bought control of India Cements (2024) and Kesoram's cement (Mar 2025).", "Cement prices, fuel costs and the price war with Adani drive it.", "Builders, developers, EPC firms", "Limestone, coal, pet coke", ["cemfuel", "grasim"], ["ambujacem", "shreecem"], nse="ULTRACEMCO", s=SH(26.2, "≈26.2% of Indian cement capacity (2026)", CEM, True)),
 N("ambujacem", "cem", "Ambuja Cements (Adani)", "Adani group's cement company — with ACC, Orient and Penna about 100 MTPA, India's No. 2.", "Its fast expansion pressures cement prices.", "Builders, developers", "Limestone, coal", ["cemfuel"], ["ultracemco"], nse="AMBUJACEM"),
 N("acc", "cem", "ACC", "Old cement brand, now controlled by Ambuja (Adani group).", "Moves with the Adani cement group and cement prices.", "Builders", "Limestone, coal", ["cemfuel", "ambujacem"], ["ultracemco"], nse="ACC"),
 N("shreecem", "cem", "Shree Cement", "Big cement maker, strongest in north and east India; known for low costs.", "Cement prices and fuel costs drive it.", "Builders", "Limestone, coal", ["cemfuel"], ["ultracemco"], nse="SHREECEM"),
 N("dalbharat", "cem", "Dalmia Bharat", "Cement maker strong in east and south India.", "Regional cement prices drive it.", "Builders", "Limestone, coal", ["cemfuel"], [], nse="DALBHARAT"),
 N("jkcement", "cem", "JK Cement", "Grey cement plus India's leading white cement and wall putty maker.", "Cement prices and expansion drive it.", "Builders, homes", "Limestone, coal", ["cemfuel"], [], nse="JKCEMENT"),
 N("ramcocem", "cem", "The Ramco Cements", "South India cement maker.", "Southern cement prices drive it.", "Builders", "Limestone, coal", ["cemfuel"], [], nse="RAMCOCEM"),
 N("jswcement", "cem", "JSW Cement", "JSW group cement (uses steel slag); listed in 2025.", "Cement prices and expansion drive it.", "Builders", "Slag from JSW Steel, coal", ["cemfuel", "jswsteel"], [], nse="JSWCEMENT"),
 N("nuvoco", "cem", "Nuvoco Vistas", "Nirma group cement and ready-mix concrete.", "Eastern cement prices drive it.", "Builders", "Limestone, coal", ["cemfuel"], [], nse="NUVOCO"),
 N("indiacem", "cem", "India Cements", "South India cement maker — now an UltraTech subsidiary.", "Moves with UltraTech's plans for it.", "Builders", "Limestone, coal", ["cemfuel", "ultracemco"], [], nse="INDIACEM"),

 # ---------- design & consultants ----------
 N("engineersin", "eng", "Engineers India", "Government engineering consultant for refineries, pipelines and plants.", "Oil & gas project spending drives it.", "Oil companies, government", "", [], [], nse="ENGINERSIN"),
 N("rites", "eng", "RITES", "Government rail and transport engineering consultant; also exports locomotives and coaches.", "Railway and metro projects drive it.", "Railways, metros, foreign railways", "", [], [], nse="RITES"),
 N("cmpdi", "eng", "Central Mine Planning & Design Institute (CMPDI)", "Coal India's mine-planning and exploration arm; listed 30 Mar 2026 (about 7% below issue price).", "Coal India's mining plans drive its work.", "Coal India, other miners", "", [], [], nse="CMPDI"),

 # ---------- builders (EPC) ----------
 N("lt", "epc", "Larsen & Toubro (L&T)", "India's biggest engineering and construction company — record order book of ₹7.79 lakh crore (30 Jun 2026), 52% of it international.", "Government and Gulf infrastructure spending drive it.", "Government, Gulf clients, industry", "Cement, steel, cables", ["ultracemco", "tatasteel", "jswsteel", "polycab"], ["afcons", "ncc"], nse="LT"),
 N("rvnl", "epc", "Rail Vikas Nigam (RVNL)", "Government company building railway lines and projects.", "Railway budget and new orders drive it.", "Indian Railways", "Cement, steel", BUILD, ["ircon"], nse="RVNL"),
 N("ircon", "epc", "IRCON International", "Government railway and highway builder, in India and abroad.", "Railway orders drive it.", "Railways, highways authority", "Cement, steel", BUILD, ["rvnl"], nse="IRCON"),
 N("ncc", "epc", "NCC Ltd", "Builder of buildings, roads, water and power projects.", "State and central project spending drives it.", "Governments, states", "Cement, steel", BUILD + ["shreecem"], ["lt"], nse="NCC"),
 N("afcons", "epc", "Afcons Infrastructure", "Shapoorji Pallonji group builder — tunnels, bridges, metros, marine works.", "Big infrastructure orders drive it.", "Government, metros, overseas", "Cement, steel", BUILD, ["lt"], nse="AFCONS"),
 N("kpil", "epc", "Kalpataru Projects", "Power transmission lines, buildings, water and oil & gas pipelines.", "Grid and infrastructure spending drives it.", "Power utilities, government", "Steel, cables", ["tatasteel", "polycab"], ["kec"], nse="KPIL"),
 N("kec", "epc", "KEC International", "RPG group builder of power transmission lines, railways and civil works.", "Grid and railway orders drive it.", "Power utilities, railways", "Steel, cables", ["tatasteel", "polycab"], ["kpil"], nse="KEC"),
 N("cempro", "epc", "Cemindia Projects (formerly ITD Cementation)", "Marine, metro, tunnel and building contractor — Adani group took 67.46% in May 2025 and renamed it on 19 Aug 2025.", "Order wins (incl. Adani projects) drive it.", "Ports, metros, government", "Cement, steel", ["ambujacem", "jswsteel"], ["afcons"], nse="CEMPRO"),
 N("irb", "epc", "IRB Infrastructure Developers", "Builds and runs toll highways (BOT and InvITs).", "Toll traffic and highway awards drive it.", "Highway users, NHAI", "Cement, steel", BUILD, [], nse="IRB"),
 N("nbcc", "epc", "NBCC (India)", "Government project-management company — redevelops government colonies and builds buildings.", "Government redevelopment projects drive it.", "Government ministries", "Cement, steel", ["ultracemco"], [], nse="NBCC"),
 N("technoe", "epc", "Techno Electric & Engineering", "Power substations and transmission EPC; also building data centres.", "Grid and data-centre spending drive it.", "Power utilities, data centres", "Cables, transformers", ["polycab"], [], nse="TECHNOE"),

 # ---------- developers & REITs ----------
 N("blackstone", "dev", "Blackstone", "US investment giant — one of the biggest owners of Indian offices (backer of Bagmane REIT).", "Its buying or selling moves office REITs.", "REITs", "", [], ["brookfield"], c="US", x="NYSE: BX", mc="Mega"),
 N("brookfield", "dev", "Brookfield", "Canadian asset manager — sponsor of Brookfield India REIT.", "Its decisions shape the REIT.", "Brookfield India REIT", "", [], ["blackstone"], c="CA", x="NYSE: BAM", mc="Large"),
 N("dlf", "dev", "DLF", "India's biggest listed developer — luxury homes (Gurugram) and rented offices and malls.", "Luxury demand and office leasing drive it.", "Home buyers, office tenants", "Builders, cement, steel", ["lt", "ultracemco", "tatasteel", "asianpaint", "kajariacer", "polycab"], ["lodha", "godrejprop"], nse="DLF"),
 N("lodha", "dev", "Lodha Developers (Macrotech)", "Big Mumbai developer of homes and industrial parks.", "Mumbai housing demand drives it.", "Home buyers", "Builders, cement, steel", ["ultracemco", "jswsteel", "asianpaint"], ["godrejprop", "oberoirlty"], nse="LODHA"),
 N("godrejprop", "dev", "Godrej Properties", "Godrej group developer — homes across big cities.", "Housing demand and launches drive it.", "Home buyers", "Builders, cement, steel", ["ultracemco", "tatasteel", "asianpaint"], ["dlf", "lodha"], nse="GODREJPROP"),
 N("prestige", "dev", "Prestige Estates", "Bengaluru developer of homes, offices, malls and hotels.", "South India housing and office demand drive it.", "Home buyers, offices", "Builders, cement", ["ultracemco", "jswsteel"], ["brigade", "sobha"], nse="PRESTIGE"),
 N("oberoirlty", "dev", "Oberoi Realty", "Mumbai luxury homes, offices and malls.", "Mumbai luxury demand drives it.", "Home buyers, tenants", "Cement, steel", ["ultracemco", "tatasteel"], ["lodha"], nse="OBEROIRLTY"),
 N("phoenixltd", "dev", "Phoenix Mills", "India's biggest mall owner (Phoenix malls) plus offices.", "Shopping spending drives rents.", "Retail tenants, shoppers", "Builders", ["lt"], [], nse="PHOENIXLTD"),
 N("brigade", "dev", "Brigade Enterprises", "Bengaluru developer of homes, offices and hotels.", "South India demand drives it.", "Home buyers, offices", "Cement", ["ultracemco"], ["prestige", "sobha"], nse="BRIGADE"),
 N("sobha", "dev", "Sobha", "Bengaluru developer that builds its own projects (backward-integrated).", "Housing demand drives it.", "Home buyers", "Cement", ["ultracemco"], ["prestige"], nse="SOBHA"),
 N("signature", "dev", "SignatureGlobal", "Gurugram developer of affordable and mid-price homes.", "NCR housing demand drives it.", "Home buyers", "Cement, steel", ["ultracemco", "jswsteel"], ["dlf"], nse="SIGNATURE"),
 N("anantraj", "dev", "Anant Raj", "Delhi-NCR developer of homes, plus data centres.", "Housing and data-centre demand drive it.", "Home buyers, data-centre clients", "Cement", ["ultracemco"], [], nse="ANANTRAJ"),
 N("abrel", "dev", "Aditya Birla Real Estate", "Aditya Birla group property developer (formerly Century Textiles).", "Mumbai and NCR housing demand drive it.", "Home buyers", "Cement", ["ultracemco"], [], nse="ABREL"),
 N("embassy", "dev", "Embassy Office Parks REIT", "India's biggest office REIT (Bengaluru, Mumbai, Pune, NCR offices).", "Office demand from IT firms and global centres drives rents.", "Office tenants", "", [], ["bagmane", "biret"], nse="EMBASSY"),
 N("bagmane", "dev", "Bagmane Prime Office REIT", "Bengaluru office REIT (Blackstone-backed); listed 14 May 2026 at 3.5% premium.", "Bengaluru office demand drives rents.", "Office tenants", "", ["blackstone"], ["embassy"], nse="BAGMANE"),
 N("biret", "dev", "Brookfield India Real Estate Trust", "Office REIT (Mumbai, NCR, Kolkata) sponsored by Brookfield.", "Office demand drives rents.", "Office tenants", "", ["brookfield"], ["embassy"], nse="BIRET"),

 # ---------- clients ----------
 N("govtinfra", "client", "Government (roads, rail, metros, water)", "Central and state governments spending on infrastructure.", "Budget allocations and project awards decide orders for builders.", "", "EPC firms", ["lt", "rvnl", "ircon", "ncc", "afcons", "irb", "nbcc", "kec", "kpil", "cempro", "engineersin", "rites"], c="IN", mc="Government"),
 N("homeloan", "client", "Home-loan lenders", "Banks and housing finance companies (HDFC Bank, SBI, LIC Housing, Bajaj Housing).", "Higher rates (RBI 5.50% after Oct 2026) raise EMIs and slow sales.", "", "", [], c="IN", mc="Lenders"),
 N("homebuyers", "client", "Home buyers", "Families buying homes — top-7-city sales rose 3% to about 1,00,220 units in Q3 2026; unsold stock rose 12%.", "Prices, rates and incomes decide demand.", "", "Developers, lenders", ["dlf", "lodha", "godrejprop", "prestige", "oberoirlty", "signature", "sobha", "brigade", "homeloan"], c="IN", mc="Users"),
 N("officetenants", "client", "Office tenants (IT firms, global centres)", "IT companies and global capability centres renting offices.", "Hiring and global outsourcing decide office demand.", "", "REITs, developers", ["embassy", "bagmane", "biret", "dlf", "prestige"], c="IN", mc="Users"),
 N("shoppers", "client", "Mall shoppers & retailers", "Shoppers and brands in malls.", "Consumer spending drives mall rents.", "", "Mall owners", ["phoenixltd"], c="IN", mc="Users"),
]

chain = {
 "id": "construction", "name": "Construction & Real Estate", "short": "Construction",
 "summary": "Coal and pet coke, steel, pipes, paints, tiles and cables → cement makers (UltraTech ≈26% vs Adani's Ambuja–ACC No. 2) → designers and builders (L&T, RVNL, NCC, Afcons) → developers and office REITs (DLF, Lodha, Godrej, Embassy) → government, home buyers, office tenants and shoppers. Watch: government capex, interest rates (RBI 5.50%), cement prices, and housing sales vs unsold stock.",
 "linkNote": "Links show typical supply relationships (who builds for or supplies whom), not confirmed contracts.",
 "roles": {
  "mat": {"name": "Building material", "color": "#64748B"},
  "cem": {"name": "Cement maker", "color": "#A8A29E"},
  "eng": {"name": "Design & consultant", "color": "#0EA5E9"},
  "epc": {"name": "Builder (EPC)", "color": "#F59E0B"},
  "dev": {"name": "Developer / REIT", "color": "#DC2626"},
  "client": {"name": "Client / buyer", "color": "#8B5CF6"}
 },
 "hub": "lt",
 "weak": ["cemfuel", "homeloan"],
 "levels": [
  {"id": "mat", "name": "Building materials & fuel", "icon": "rock"},
  {"id": "cem", "name": "Cement makers", "icon": "cube"},
  {"id": "eng", "name": "Design & consultants", "icon": "note"},
  {"id": "epc", "name": "Builders (EPC contractors)", "icon": "factory"},
  {"id": "dev", "name": "Developers & REITs", "icon": "box"},
  {"id": "client", "name": "Clients & buyers", "icon": "cart"}
 ],
 "nodes": nodes,
 "history": [
  {"date": "Jul 2024 – Mar 2025", "title": "UltraTech buys India Cements & Kesoram", "what": "UltraTech took control of India Cements (2024) and bought Kesoram's cement business (Mar 2025), widening its lead to ≈26% of capacity while Adani built its group to about 100 MTPA.", "moves": [], "src": "Kotak Securities", "url": "https://www.kotakneo.com/investing-guide/articles/cement-sector-india-growth-story/"},
  {"date": "May – Aug 2025", "title": "Adani takes over ITD Cementation", "what": "An Adani group entity bought 67.46% of ITD Cementation; it was renamed Cemindia Projects from 19 Aug 2025.", "moves": [], "src": "NSE filing", "url": "https://nsearchives.nseindia.com/corporate/ITD_03092025185903_STK_ltr_Change_of_Name__Regulation30.pdf"},
  {"date": "Sep 2025", "title": "GST on cement cut to 18%", "what": "GST 2.0 cut cement from 28% to 18%, lowering building costs; cement stocks rallied.", "moves": [], "src": "Angel One", "url": "https://www.angelone.in/news/market-updates/cement-stocks-in-spotlight-after-gst-cut-ultratech-shree-ambuja-more-to-be-in-focus"},
  {"date": "30 Mar 2026", "title": "CMPDI lists below issue price", "what": "Coal India's mine-planning arm CMPDI listed at about ₹160 vs ₹172 issue price (≈7% lower).", "moves": [{"n": "CMPDI", "p": -7, "t": "listing day vs issue price"}], "src": "Angel One", "url": "https://www.angelone.in/news/stocks/coal-india-subsidiary-cmpdi-lists-at-160-down-7-on-debut"},
  {"date": "14 May 2026", "title": "Bagmane office REIT lists", "what": "Blackstone-backed Bagmane Prime Office REIT raised ₹3,405 crore and listed 3.5% above its ₹100 issue price.", "moves": [{"n": "Bagmane REIT", "p": 3.5, "t": "listing day"}], "src": "Angel One", "url": "https://angelone.in/news/ipos/bagmane-prime-office-reit-lists-at-3-5-premium-on-nse-debut"},
  {"date": "30 Jun 2026", "title": "L&T order book hits record", "what": "L&T's order book reached a record ₹7.79 lakh crore, up 27% from a year earlier; 52% of it is international.", "moves": [], "src": "DSIJ", "url": "https://insights.dsij.in/dsijarticledetail/rs-779-lakh-crore-record-order-book-infrastructure-major-reports-14-yoy-growth-in-q1-fy27-profit-check-details-58649"},
  {"date": "Q2–Q3 2026", "title": "Housing sales wobble, unsold homes pile up", "what": "Top-7-city sales fell 6% to ≈90,715 units in Q2 2026, then rose 3% to ≈1,00,220 in Q3; unsold inventory rose 12% to over 6.3 lakh units (Anarock).", "moves": [], "src": "Business Today (Anarock data)", "url": "https://www.businesstoday.in/real-estate/story/housing-sales-in-top-seven-cities-rise-3-percent-on-year-in-q3-mumbai-records-highest-sales-558274-2026-09-29"}
 ],
 "keyPoints": [
  "CONSTRUCTION & REAL ESTATE CHAIN – Key points",
  "• Flow: Fuel & materials → Cement → Designers → Builders (EPC) → Developers & REITs → Government, home buyers, office tenants",
  "• Cement: UltraTech ≈26% of capacity (No. 1) vs Adani (Ambuja+ACC+Orient+Penna ≈100 MTPA, No. 2); GST cut to 18% (Sep 2025)",
  "• L&T record order book ₹7.79 lakh crore (Jun 2026) — 52% international (Gulf)",
  "• Housing: Q3 2026 sales +3% but unsold stock +12% — watch prices and RBI rates (5.50%)",
  "• Offices: REITs (Embassy, Bagmane, Brookfield) depend on IT and global-centre hiring",
  "• Govt capex UP → L&T, RVNL, IRCON, NCC, Afcons, KEC, KPIL, cement",
  "• Rates UP → home buyers, developers and housing finance slow down",
  "• NSE to watch: LT, ULTRACEMCO, AMBUJACEM, SHREECEM, DLF, LODHA, GODREJPROP, PRESTIGE, RVNL, NCC, EMBASSY, APLAPOLLO"
 ]
}

if __name__ == "__main__":
    print(write_chain(sys.argv[1], "construction", chain), "nodes")
