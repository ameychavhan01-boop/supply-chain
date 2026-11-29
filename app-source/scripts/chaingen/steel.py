import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from common import N, SH, SR, write_chain

WS = SR("worldsteel", "https://worldsteel.org/media/press-releases/2026/december-2025-crude-steel-production-2025-global-crude-steel-production/", "23 Jan 2026")
CC = SR("SteelOrbis (India Steel Ministry data)", "https://www.steelorbis.com/steel-news/latest-news/indias-coking-coal-imports-from-australia-show-a-declining-trend-1488539.htm", "5 Nov 2026")
HZ = SR("Hindustan Zinc", "https://www.hzlindia.com/about-us/overview", "2026")

BF = ["ironore", "auscoal"]  # blast-furnace steelmakers need iron ore + imported coking coal
nodes = [
 # ---------- mining: iron ore & coal ----------
 N("nmdc", "ore", "NMDC", "India's largest iron ore miner (state-owned) — record 53 million tonnes in FY26 from Chhattisgarh and Karnataka mines.", "Its iron ore prices set costs for many Indian steelmakers.", "Steelmakers (NMDC Steel, JSW, others)", "", [], ["lloydsme"], nse="NMDC"),
 N("lloydsme", "ore", "Lloyds Metals & Energy", "Iron ore miner at Surjagarh (Gadchiroli, Maharashtra), moving into pellets, DRI and steel; 85-km ore slurry pipeline started June 2025.", "Iron ore prices and its expansion ramp-up drive it.", "Steelmakers, sponge iron makers", "", [], ["nmdc"], nse="LLOYDSME"),
 N("gmdc", "ore", "Gujarat Mineral Development Corp (GMDC)", "Gujarat state miner — mainly lignite, also bauxite and other minerals.", "Lignite demand from power and industry drives it.", "Power plants, industries", "", [], [], nse="GMDCLTD"),
 N("coalindia", "ore", "Coal India", "World's largest coal miner; supplies thermal coal (and a little coking coal) to steel plants' power units.", "Coal prices and supply affect steel costs.", "Power plants, steel plants", "", [], [], nse="COALINDIA"),
 N("vale", "ore", "Vale", "Brazilian miner — one of the world's biggest iron ore exporters.", "Its output moves world iron ore prices.", "Steelmakers (mostly China)", "", [], ["riotinto", "bhp", "fortescue"], c="BR", x="NYSE: VALE", mc="Mega"),
 N("riotinto", "ore", "Rio Tinto", "Global miner — huge iron ore mines in Australia; started shipping from Simandou (Guinea) in Dec 2025.", "Its output moves world iron ore prices.", "Steelmakers (mostly China)", "", [], ["vale", "bhp"], c="GB", x="LSE: RIO", mc="Mega"),
 N("bhp", "ore", "BHP", "Australian mining giant — iron ore and coking coal (Queensland).", "Its output moves iron ore and coking coal prices.", "Steelmakers in China, India, Japan", "", [], ["riotinto", "vale"], c="AU", x="ASX: BHP", mc="Mega"),
 N("fortescue", "ore", "Fortescue", "Australia's fourth big iron ore miner.", "Iron ore prices drive it.", "Steelmakers (mostly China)", "", [], ["riotinto", "vale"], c="AU", x="ASX: FMG", mc="Large"),
 N("ironore", "ore", "Iron ore (Indian & imported)", "The main raw material for steel; India mines most of its own ore.", "Ore prices and mining bans/permits move steel costs.", "All blast-furnace and DRI steelmakers", "NMDC, Lloyds, captive mines", ["nmdc", "lloydsme"], [], c="IN", mc="Raw material"),
 N("auscoal", "ore", "Imported coking coal (Australia, US, Russia)", "Coal used to make coke for blast furnaces. India imports most of it — Australia supplied about 54% in 2025 (73% in 2019).", "Australian floods/cyclones or price spikes hit Indian steel margins fast.", "Tata Steel, JSW, SAIL, JSPL", "BHP and other miners", ["bhp"], [], c="AU", mc="Raw material", s=SH(54, "≈54% of India's coking coal imports came from Australia (2025)", CC, True)),

 # ---------- other inputs ----------
 N("graphite", "input", "Graphite India", "Makes graphite electrodes used in electric-arc steel furnaces.", "Electric-arc steel growth and needle-coke prices drive it.", "Electric-arc steelmakers worldwide", "Needle coke", [], ["hegam"], nse="GRAPHITE"),
 N("hegam", "input", "HEG Advanced Materials", "Old HEG Ltd, renamed in Sep 2026 after its graphite electrode business moved into a separate company (HEG Ltd). Keeps new businesses like graphite battery anodes and graphene.", "EV battery demand and its new-business ramp-up drive it.", "Battery and materials makers", "", [], ["graphite"], nse="HEGAM"),
 N("rhim", "input", "RHI Magnesita India", "Refractories — heat-proof bricks that line steel furnaces (Indian arm of Austria's RHI Magnesita).", "Steel output drives it.", "Steel, cement plants", "Magnesite, imported raw materials", [], [], nse="RHIM"),
 N("gravita", "input", "Gravita India", "Recycles lead (old batteries), aluminium and plastic.", "Metal prices and battery-recycling rules drive it.", "Battery makers, metal users", "Scrap batteries", [], ["jainrec"], nse="GRAVITA"),
 N("jainrec", "input", "Jain Resource Recycling", "Recycles copper, lead and aluminium scrap near Chennai; listed 1 Oct 2025.", "Metal prices and scrap supply drive it.", "Cable, battery and metal users", "Scrap metal", [], ["gravita"], nse="JAINREC"),

 # ---------- steelmakers ----------
 N("tatasteel", "steel", "Tata Steel", "One of India's biggest steelmakers; also owns plants in the Netherlands and UK.", "Steel prices, coking coal costs and Europe's losses drive it.", "Carmakers, builders, machinery", "Captive iron ore, imported coking coal", BF + ["rhim"], ["jswsteel", "sail"], nse="TATASTEEL"),
 N("jswsteel", "steel", "JSW Steel", "One of India's biggest steelmakers.", "Steel prices and coking coal costs drive it.", "Carmakers, builders, appliances", "Iron ore, imported coking coal", BF + ["rhim"], ["tatasteel", "jindalstel"], nse="JSWSTEEL"),
 N("sail", "steel", "Steel Authority of India (SAIL)", "State-owned steelmaker — Bhilai, Bokaro, Rourkela, Durgapur, Burnpur.", "Steel prices, railway/defence orders and coal costs drive it.", "Railways, defence, builders", "Captive iron ore, imported coking coal", BF, ["tatasteel", "jswsteel"], nse="SAIL"),
 N("jindalstel", "steel", "Jindal Steel", "Steelmaker in Odisha and Chhattisgarh — renamed from Jindal Steel & Power in July 2025.", "Steel prices and its Angul expansion drive it.", "Builders, infrastructure", "Iron ore, coal", BF, ["jswsteel", "sail"], nse="JINDALSTEL"),
 N("amns", "steel", "ArcelorMittal Nippon Steel India (AM/NS India)", "Big steel plant at Hazira, Gujarat — joint venture of ArcelorMittal and Nippon Steel.", "Steel prices drive it.", "Carmakers, builders", "Iron ore, coking coal", BF, ["jswsteel", "tatasteel"], mc="Unlisted (JV)"),
 N("jsl", "steel", "Jindal Stainless", "India's largest stainless steel maker — melt capacity about 4.2 million tonnes a year incl. a new Indonesia JV plant (2026).", "Nickel prices and cheap Chinese/Indonesian imports drive it.", "Kitchens, railways, cars, pipes", "Nickel, ferro-chrome, scrap", ["vedl"], [], nse="JSL"),
 N("nslnisp", "steel", "NMDC Steel", "Runs the 3 million tonne Nagarnar steel plant in Chhattisgarh (state-owned, demerged from NMDC).", "Plant ramp-up and steel prices drive it.", "Pipe makers, builders", "NMDC iron ore", ["nmdc", "auscoal"], [], nse="NSLNISP"),
 N("visl", "steel", "Vedanta Iron & Steel", "Vedanta's iron ore and steel business, listed separately since 15 June 2026 (iron ore mines, ESL steel plant, met coke).", "Iron ore and steel prices drive it.", "Steel users, iron ore buyers", "", ["auscoal"], [], nse="VISL"),
 N("shyammetl", "steel", "Shyam Metalics", "Integrated maker of steel, ferro alloys, pellets and aluminium foil (Kolkata).", "Steel and ferro-alloy prices drive it.", "Steelmakers, builders, packaging", "Iron ore, coal", ["ironore"], ["gpil"], nse="SHYAMMETL"),
 N("gpil", "steel", "Godawari Power & Ispat", "Iron ore mines, pellets and steel in Chhattisgarh.", "Iron ore and pellet prices drive it.", "Steelmakers, builders", "Own iron ore mines", ["ironore"], ["sardaen"], nse="GPIL"),
 N("sardaen", "steel", "Sarda Energy & Minerals", "Pellets, sponge iron, ferro alloys, steel and power (Chhattisgarh).", "Ferro-alloy and steel prices drive it.", "Steelmakers", "Iron ore, coal", ["ironore", "coalindia"], ["gpil"], nse="SARDAEN"),
 N("gallantt", "steel", "Gallantt Ispat", "TMT bars and steel from sponge iron (Uttar Pradesh, Gujarat).", "Building-steel demand drives it.", "Builders, dealers", "Iron ore, coal", ["ironore"], [], nse="GALLANTT"),
 N("baowu", "steel", "China Baowu (Baosteel)", "China's biggest steel group — China makes about 52% of the world's steel.", "Chinese over-supply pushes cheap steel into world markets.", "Global steel users", "Iron ore (Australia, Brazil)", ["vale", "riotinto", "bhp", "fortescue"], [], c="CN", x="SSE: 600019", mc="Mega", s=SH(52, "China ≈52% of world crude steel output (960.8 of 1,849.4 Mt, 2025)", WS, True)),
 N("arcelor", "steel", "ArcelorMittal", "World's No.2 steel company (Europe, Americas) — 60% owner of AM/NS India.", "Global steel prices drive it.", "Global steel users", "Iron ore, coking coal", ["vale", "bhp"], ["nipponsteel"], c="LU", x="NYSE: MT", mc="Large"),
 N("nipponsteel", "steel", "Nippon Steel", "Japan's biggest steelmaker; bought U.S. Steel (June 2025); 40% owner of AM/NS India.", "Global steel prices drive it.", "Carmakers, builders worldwide", "Iron ore, coking coal", ["riotinto", "bhp"], ["arcelor"], c="JP", x="TSE: 5401", mc="Large"),

 # ---------- non-ferrous ----------
 N("hindalco", "base", "Hindalco", "Aditya Birla group aluminium and copper maker; owns Novelis (aluminium rolling, US/Europe).", "LME aluminium prices and Novelis results drive it.", "Cans, cars, cables, packaging", "Bauxite, coal, copper concentrate", ["coalindia"], ["vaml", "nalco"], nse="HINDALCO"),
 N("vaml", "base", "Vedanta Aluminium Metal", "Vedanta's aluminium business — listed separately since 15 June 2026.", "LME aluminium prices and power costs drive it.", "Cables, cars, packaging", "Bauxite, alumina, coal", ["coalindia"], ["hindalco", "nalco"], nse="VAML"),
 N("nalco", "base", "NALCO (National Aluminium)", "State-owned bauxite miner and aluminium maker (Odisha).", "Aluminium and alumina prices drive it.", "Cable, power, packaging makers", "Own bauxite, coal", ["coalindia"], ["hindalco", "vaml"], nse="NATIONALUM"),
 N("hindzinc", "base", "Hindustan Zinc", "India's main zinc maker — about 77% of India's primary zinc market; also a big silver producer (Rajasthan).", "Zinc and silver prices drive it — the stock jumps when silver rallies.", "Galvanisers (steel coating), batteries", "Own mines (Rajasthan)", [], [], nse="HINDZINC", s=SH(77, "≈77% of India's primary zinc market", HZ, True)),
 N("vedl", "base", "Vedanta Ltd (zinc, copper & ferro-chrome)", "After the 2026 demerger it keeps the controlling stake in Hindustan Zinc, Zinc International, copper and ferro-chrome.", "Zinc/silver prices and group debt drive it.", "Zinc, copper and ferro-chrome users", "", ["hindzinc"], [], nse="VEDL"),
 N("hindcopper", "base", "Hindustan Copper", "India's only copper-ore miner (state-owned).", "Copper prices drive it.", "Copper smelters, cable makers", "", [], [], nse="HINDCOPPER"),
 N("glencore", "base", "Glencore", "Swiss mining and trading giant — copper, zinc, coal.", "Its supply moves zinc and copper prices.", "Smelters, traders worldwide", "", [], [], c="CH", x="LSE: GLEN", mc="Mega"),
 N("freeport", "base", "Freeport-McMoRan", "One of the world's biggest copper miners (US, Indonesia, Peru).", "Mine disruptions move world copper prices.", "Copper smelters worldwide", "", [], ["glencore"], c="US", x="NYSE: FCX", mc="Large"),

 # ---------- steel & metal products ----------
 N("aplapollo", "prod", "APL Apollo Tubes", "India's biggest structural steel tube maker.", "Building demand and steel prices drive it.", "Builders, infrastructure", "Steel coils", ["jswsteel", "tatasteel", "amns", "sail"], [], nse="APLAPOLLO"),
 N("welcorp", "prod", "Welspun Corp", "Large-diameter steel pipes for oil, gas and water lines (India, US, Saudi Arabia).", "Pipeline projects and US tariffs drive it.", "Oil & gas, water projects", "Steel plates and coils", ["jswsteel", "sail", "amns"], ["jindalsaw"], nse="WELCORP"),
 N("jindalsaw", "prod", "Jindal Saw", "Steel pipes — ductile iron (water), SAW (oil/gas) and seamless.", "Water-mission and pipeline orders drive it.", "Water projects, oil & gas", "Iron ore, steel", ["ironore"], ["welcorp"], nse="JINDALSAW"),
 N("ushamart", "prod", "Usha Martin", "Steel wire ropes for mines, oil rigs, cranes and elevators.", "Mining, oil and infrastructure demand drive it.", "Mines, offshore oil, cranes", "Steel wire rod", ["tatasteel", "jswsteel"], [], nse="USHAMART"),

 # ---------- users ----------
 N("buildinfra", "use", "Construction & infrastructure", "Biggest user of steel in India — buildings, roads, bridges, railways.", "Government capex and housing decide steel demand.", "", "Steel, pipes, tubes", ["tatasteel", "jswsteel", "sail", "jindalstel", "gallantt", "aplapollo", "jindalsaw"], c="IN", mc="Users"),
 N("autoind", "use", "Carmakers & machinery", "Use flat steel, stainless, aluminium and zinc-coated steel.", "Car and machinery sales decide demand.", "", "Steel, aluminium", ["tatasteel", "jswsteel", "amns", "jsl", "hindalco", "hindzinc"], c="IN", mc="Users"),
 N("powercable", "use", "Power, cables & packaging", "Use aluminium and copper for wires, power lines, cans and foil.", "Grid spending and packaging demand decide demand.", "", "Aluminium, copper", ["vaml", "nalco", "hindalco", "hindcopper", "jainrec"], c="IN", mc="Users"),
 N("exports", "use", "Export markets (EU, US)", "India exports steel and aluminium; the US tariff is 50% (June 2025) and the EU carbon border tax (CBAM) started charging from 1 Jan 2026.", "Tariffs and carbon taxes cut export margins.", "", "Indian steel & metal makers", ["tatasteel", "jswsteel", "jsl", "hindalco", "welcorp"], c="WW", mc="Users"),
]

chain = {
 "id": "steel", "name": "Steel & Metals", "short": "Steel",
 "summary": "Iron ore (NMDC, Lloyds, Vale, Rio Tinto, BHP) + imported coking coal (mostly Australia) → steelmakers (Tata Steel, JSW, SAIL, Jindal Steel, AM/NS, Jindal Stainless) → pipes, tubes and wire ropes → builders, carmakers and exporters. Alongside: aluminium (Hindalco, Vedanta Aluminium, NALCO), zinc & silver (Hindustan Zinc), copper (Hindustan Copper). India is the world's No.2 steel maker (164.9 Mt in 2025, +10.4%); China makes about 52%.",
 "linkNote": "Links show typical supply relationships, not confirmed contracts.",
 "roles": {
  "ore": {"name": "Iron ore & coal mining", "color": "#92400E"},
  "input": {"name": "Other inputs & recycling", "color": "#64748B"},
  "steel": {"name": "Steelmaker", "color": "#2563EB"},
  "base": {"name": "Aluminium, zinc & copper", "color": "#0D9488"},
  "prod": {"name": "Steel products", "color": "#F59E0B"},
  "use": {"name": "User", "color": "#8B5CF6"}
 },
 "hub": "tatasteel",
 "weak": ["auscoal", "exports"],
 "levels": [
  {"id": "ore", "name": "Iron ore & coal", "icon": "rock"},
  {"id": "input", "name": "Electrodes, refractories & recycling", "icon": "flask"},
  {"id": "steel", "name": "Steelmakers", "icon": "factory"},
  {"id": "base", "name": "Aluminium, zinc & copper", "icon": "gem"},
  {"id": "prod", "name": "Pipes, tubes & wire ropes", "icon": "cable"},
  {"id": "use", "name": "Users", "icon": "cart"}
 ],
 "nodes": nodes,
 "history": [
  {"date": "3–4 Jun 2025", "title": "US doubles steel tariff to 50%", "what": "The US raised Section 232 tariffs on steel and aluminium from 25% to 50%. About US$4.56 billion of Indian iron, steel and aluminium exports to the US (FY25) were hit.", "moves": [], "src": "Free Press Journal", "url": "https://www.freepressjournal.in/business/new-tariffs-to-impact-456-billion-worth-indian-exports-indian-steel-products-to-be-more-expensive-in-the-us-market"},
  {"date": "Dec 2025", "title": "Silver rally lifts Hindustan Zinc", "what": "Hindustan Zinc jumped about 14% in three sessions as silver hit records (silver crossed ₹2 lakh/kg).", "moves": [{"n": "Hindustan Zinc", "p": 14.12, "t": "3 sessions, Dec 2025"}], "src": "Business Standard", "url": "https://www.business-standard.com/markets/news/hindustan-zinc-share-price-rallies-10-in-3-days-should-you-book-profit-125121200341_1.html"},
  {"date": "30–31 Dec 2025", "title": "3-year steel safeguard duty", "what": "India notified a 3-year safeguard duty on flat steel imports (12% → 11.5% → 11%) to stop cheap imports, mainly from China. Steel stocks rose up to 5% for a second day; SAIL and Jindal Stainless hit 52-week highs.", "moves": [{"n": "Steel stocks (JSL, Tata Steel, JSPL, JSW, SAIL)", "p": 5, "t": "up to, intraday 31 Dec 2025"}], "src": "Business Standard", "url": "https://www.business-standard.com/markets/news/steel-stocks-up-2nd-straight-day-rally-up-to-5-sail-jsl-hit-52-wk-highs-125123100167_1.html"},
  {"date": "1 Jan 2026", "title": "EU carbon tax (CBAM) begins", "what": "EU importers must now buy carbon certificates for steel and aluminium. GTRI warned Indian exporters may need to cut prices 15–22%; other studies see a much smaller hit.", "moves": [], "src": "SteelOrbis (GTRI)", "url": "https://www.steelorbis.com/steel-news/latest-news/gtri-eus-cbam-effective-january-1-likely-to-force-indian-steel-exporters-to-cut-prices-by-15-22-1427205.htm"},
  {"date": "23 Jan 2026", "title": "India's steel output +10% in 2025", "what": "worldsteel: world crude steel fell about 2% to 1,849.4 Mt in 2025; China fell 4.4% to 960.8 Mt while India rose 10.4% to 164.9 Mt (world No.2).", "moves": [], "src": "worldsteel", "url": "https://worldsteel.org/media/press-releases/2026/december-2025-crude-steel-production-2025-global-crude-steel-production/"},
  {"date": "15 Jun 2026", "title": "Vedanta splits into 5 listed companies", "what": "Vedanta Aluminium, Vedanta Power, Vedanta Oil & Gas and Vedanta Iron & Steel started trading; the residual Vedanta Ltd keeps Hindustan Zinc, copper and ferro-chrome.", "moves": [], "src": "Angel One", "url": "https://www.angelone.in/news/stocks/vedanta-demerger-trading-of-4-new-companies-on-nse-bse-commences-on-june-15-2026"},
  {"date": "Sep 2026", "title": "HEG splits", "what": "HEG's graphite electrode business moved to a separate company (HEG Ltd); the listed company became HEG Advanced Materials (NSE: HEGAM).", "moves": [], "src": "Outlook Business", "url": "https://www.outlookbusiness.com/corporate/heg-to-split-into-two-listed-firms-from-september-1-riju-jhunjhunwala-to-lead-new-entity"}
 ],
 "keyPoints": [
  "STEEL & METALS CHAIN – Key points",
  "• Flow: Iron ore + imported coking coal → steelmakers → pipes/tubes → builders, carmakers, exports",
  "• India = world No.2 steel maker (164.9 Mt in 2025, +10.4%); China ≈52% of world steel",
  "• Weak spot: coking coal — mostly imported, ≈54% from Australia (2025)",
  "• Safeguard duty (Dec 2025, 3 years, 12%→11%) protects Indian steel prices from cheap Chinese imports",
  "• Export risks: US 50% tariff (Jun 2025) and EU carbon tax CBAM (from 1 Jan 2026)",
  "• Hindustan Zinc ≈77% of India's primary zinc + big silver producer → moves with silver price",
  "• Vedanta is now 5 stocks: VEDL, VAML, VISL, VOGL, Vedanta Power",
  "• NSE to watch: TATASTEEL, JSWSTEEL, SAIL, JINDALSTEL, JSL, NMDC, HINDALCO, HINDZINC, NATIONALUM, VAML"
 ]
}

if __name__ == "__main__":
    print(write_chain(sys.argv[1], "steel", chain), "nodes")
