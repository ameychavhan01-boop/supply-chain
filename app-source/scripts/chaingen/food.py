import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from common import N, SH, SR, write_chain

VBLS = SR("Brokerage note via Business Standard", "https://bsmedia.business-standard.com/_media/bs/data/market-reports/equity-brokertips/2026-02/17714071640.29894300.pdf", "Feb 2026")
COLA = SR("Outlook Business", "https://www.outlookbusiness.com/corporate/old-brand-new-war-why-pepsicos-biggest-india-threat-is-named-campa", "2026")

BRANDS = ["hul", "itc", "nestleind", "britannia", "tataconsum", "dabur", "godrejcp", "colpal", "marico", "emami", "awl", "patanjali", "vbl"]
nodes = [
 # ---------- farm & commodities ----------
 N("palmoil", "farm", "Palm oil (Indonesia & Malaysia)", "Main imported cooking oil — India imports nearly two-thirds of its vegetable oil.", "Import duty changes and Indonesian export rules move Indian cooking-oil prices.", "Edible-oil refiners, biscuit and soap makers", "", c="ID", mc="Commodity"),
 N("softoil", "farm", "Soybean & sunflower oil (Argentina, Russia, Ukraine)", "Other big imported cooking oils.", "War in the Black Sea and duty changes move prices.", "Edible-oil refiners", "", c="WW", mc="Commodity"),
 N("indfarm", "farm", "Indian farmers (wheat, rice, sugarcane, milk, tobacco)", "Farm produce that feeds India's food companies.", "Monsoon and government price support decide supply and costs.", "Food processors and brands", "", c="IN", mc="Many farmers"),
 N("teacoffee", "farm", "Tea & coffee growers", "Tea estates (Assam, Kenya) and coffee farms (Vietnam, Brazil, India).", "Weather swings change prices; coffee stayed high in 2026.", "Tata Consumer, CCL, Nestle, HUL", "", c="WW", mc="Commodity"),
 N("cocoa", "farm", "Cocoa (Ivory Coast & Ghana)", "Main chocolate ingredient — prices hit records in 2024, then fell below US$4,000/t in early 2026.", "Price swings change chocolate and biscuit margins.", "Nestle, Britannia, chocolate makers", "", c="CI", mc="Commodity"),

 # ---------- processors ----------
 N("wilmar", "proc", "Wilmar International", "Singapore agri-giant (palm oil, sugar) — majority owner (≈64%) of AWL Agri Business after Adani's 2025 exit.", "Global edible-oil margins drive it.", "AWL Agri Business", "Palm plantations", ["palmoil"], [], c="SG", x="SGX: F34", mc="Large"),
 N("awl", "proc", "AWL Agri Business (Fortune)", "India's big edible-oil company (Fortune brand), plus rice and flour; renamed from Adani Wilmar in 2025 when Adani exited.", "Import duty cuts and oil-price swings drive margins.", "Households, food makers", "Imported palm, soy, sunflower oil", ["palmoil", "softoil", "wilmar"], ["patanjali"], nse="AWL"),
 N("patanjali", "proc", "Patanjali Foods", "Edible oils (formerly Ruchi Soya) and Patanjali food and personal-care brands.", "Edible-oil prices and duty changes drive it.", "Households", "Imported oils, farm produce", ["palmoil", "softoil", "indfarm"], ["awl"], nse="PATANJALI"),
 N("marico", "proc", "Marico", "Parachute coconut oil, Saffola cooking oil and foods, hair care.", "Copra (dried coconut) and edible-oil prices drive margins.", "Households", "Copra, edible oils", ["indfarm", "softoil"], ["dabur"], nse="MARICO"),
 N("balramchin", "proc", "Balrampur Chini Mills", "One of India's biggest sugar and ethanol makers (Uttar Pradesh); also building a bioplastics plant.", "Sugar export rules and ethanol policy drive profits.", "Drinks and food makers, oil companies (ethanol)", "Sugarcane", ["indfarm"], ["eidparry"], nse="BALRAMCHIN"),
 N("eidparry", "proc", "EID Parry", "Murugappa group sugar and nutraceuticals company; owns most of Coromandel International (fertilisers).", "Sugar policy and Coromandel's profits drive it.", "Food makers", "Sugarcane", ["indfarm"], ["balramchin"], nse="EIDPARRY"),
 N("ccl", "proc", "CCL Products", "Makes instant coffee for global brands and its own Continental brand.", "Coffee bean prices and export orders drive it.", "Coffee brands worldwide", "Coffee beans", ["teacoffee"], [], nse="CCL"),
 N("ltfoods", "proc", "LT Foods (Daawat)", "Basmati rice (Daawat, Royal) — big exporter to the US, Europe and the Middle East.", "Rice export rules and paddy prices drive it.", "Households, exports", "Paddy", ["indfarm"], [], nse="LTFOODS"),
 N("avantifeed", "proc", "Avanti Feeds", "Shrimp feed and processed shrimp exports (Thai Union partnership).", "US tariff decisions and shrimp prices drive exports.", "Shrimp farmers, US buyers", "Soymeal, fishmeal", ["indfarm"], [], nse="AVANTIFEED"),

 # ---------- brands & global parents ----------
 N("unilever", "brand", "Unilever", "UK consumer giant — majority owner of Hindustan Unilever.", "Its strategy and royalty shape HUL.", "HUL", "", [], [], c="GB", x="LSE: ULVR", mc="Mega"),
 N("nestle", "brand", "Nestlé SA", "Swiss food giant — majority owner of Nestle India.", "Coffee and cocoa costs hit its margins in H1 2026.", "Nestle India", "", [], [], c="CH", x="SIX: NESN", mc="Mega"),
 N("pepsico", "brand", "PepsiCo", "US drinks and snacks giant — Varun Beverages bottles most of its drinks in India.", "Campa's price war pressures cola sales.", "Varun Beverages", "", [], ["cocacola", "campa"], c="US", x="NASDAQ: PEP", mc="Mega", s=SH(29, "Pepsi ≈28–30% of India's carbonated drinks (estimate)", COLA, True)),
 N("cocacola", "brand", "Coca-Cola", "US drinks giant — India's biggest cola company (via Hindustan Coca-Cola Beverages).", "Lost value share in India in 2026 as Campa grew.", "Consumers", "Sugar, bottles", [], ["pepsico", "campa"], c="US", x="NYSE: KO", mc="Mega", s=SH(41, "≈40–42% of India's carbonated drinks (estimate)", COLA, True)),
 N("campa", "brand", "Campa (Reliance Consumer Products)", "Reliance's revived cola brand — very low prices, fast-growing.", "Its price war squeezes Pepsi, Coke and Varun Beverages.", "Consumers", "Sugar, bottles", [], ["pepsico", "cocacola"], mc="Unlisted (Reliance)", s=SH(7.5, "≈7–8% of India's carbonated drinks (estimate)", COLA, True)),
 N("diageo", "brand", "Diageo", "UK liquor giant — majority owner of United Spirits.", "Its brand plans shape United Spirits.", "United Spirits", "", [], [], c="GB", x="LSE: DGE", mc="Large"),
 N("heineken", "brand", "Heineken", "Dutch brewer — majority owner of United Breweries (Kingfisher).", "Its strategy shapes United Breweries.", "United Breweries", "", [], [], c="NL", x="AMS: HEIA", mc="Large"),
 N("pmi", "brand", "Philip Morris International", "Global cigarette maker; Marlboro partner and big shareholder of Godfrey Phillips.", "Its brands feed Godfrey Phillips' sales.", "Godfrey Phillips", "", [], [], c="US", x="NYSE: PM", mc="Mega"),
 N("pg", "brand", "Procter & Gamble", "US consumer giant — parent of Gillette India.", "Its brands feed Gillette India.", "Gillette India", "", [], [], c="US", x="NYSE: PG", mc="Mega"),
 N("colgatepalm", "brand", "Colgate-Palmolive (USA)", "US parent of Colgate-Palmolive India.", "Its brands feed the Indian arm.", "Colgate India", "", [], [], c="US", x="NYSE: CL", mc="Large"),
 N("hul", "brand", "Hindustan Unilever (HUL)", "India's biggest consumer-goods company — Surf, Lux, Dove, Lifebuoy, Brooke Bond tea, Horlicks.", "Rural demand, palm-oil and tea costs, and GST changes drive it.", "Households", "Unilever, palm oil, tea", ["unilever", "palmoil", "teacoffee", "indfarm"], ["itc", "godrejcp"], nse="HINDUNILVR"),
 N("itc", "brand", "ITC", "India's biggest cigarette maker, plus foods (Aashirvaad, Sunfeast), paper and farm businesses.", "Cigarette taxes matter most — a new excise duty from 1 Feb 2026 hit the stock.", "Smokers, households", "Tobacco leaf, wheat", ["indfarm"], ["godfryphlp"], nse="ITC"),
 N("nestleind", "brand", "Nestle India", "Maggi, Nescafe, KitKat, baby food.", "Milk, coffee, cocoa and wheat costs drive margins.", "Households", "Nestlé SA, milk, coffee, cocoa", ["nestle", "indfarm", "cocoa", "teacoffee"], ["britannia", "tataconsum"], nse="NESTLEIND"),
 N("britannia", "brand", "Britannia Industries", "India's biggest biscuit maker (Good Day, Marie Gold), plus bread and dairy.", "Wheat, sugar, palm-oil and cocoa costs drive margins; most products moved to 5% GST.", "Households", "Wheat, sugar, palm oil", ["indfarm", "palmoil", "cocoa", "balramchin"], ["nestleind"], nse="BRITANNIA"),
 N("tataconsum", "brand", "Tata Consumer Products", "Tata Tea, Tata Salt, Tata Sampann and Starbucks India (JV).", "Tea and coffee prices drive margins.", "Households", "Tea, coffee", ["teacoffee", "indfarm"], ["hul"], nse="TATACONSUM"),
 N("dabur", "brand", "Dabur India", "Ayurvedic and natural products — Chyawanprash, Real juices, Vatika, Red toothpaste.", "Rural demand drives it.", "Households", "Herbs, sugar", ["indfarm"], ["emami"], nse="DABUR"),
 N("godrejcp", "brand", "Godrej Consumer Products", "Good Knight, Hit, Cinthol soaps; big in Indonesia and Africa.", "Palm-oil costs and overseas markets drive it.", "Households", "Palm oil, chemicals", ["palmoil"], ["hul"], nse="GODREJCP"),
 N("colpal", "brand", "Colgate-Palmolive (India)", "India's biggest toothpaste maker.", "Rural demand and competition drive it.", "Households", "Colgate-Palmolive USA", ["colgatepalm"], ["hul", "dabur"], nse="COLPAL"),
 N("gillette", "brand", "Gillette India", "Razors and Oral-B toothbrushes (P&G group).", "Urban demand drives it.", "Households", "P&G", ["pg"], [], nse="GILLETTE"),
 N("emami", "brand", "Emami", "Navratna oil, BoroPlus, Zandu balm.", "Rural demand and weather (summer/winter products) drive it.", "Households", "Herbs, oils", ["indfarm"], ["dabur"], nse="EMAMILTD"),
 N("honasa", "brand", "Honasa Consumer (Mamaearth)", "Online-first beauty brands (Mamaearth, The Derma Co).", "Competition and online ad costs drive it.", "Young urban shoppers", "Contract makers", [], [], nse="HONASA"),
 N("cupid", "brand", "Cupid", "Male and female condoms and lubricants; supplies government and global health tenders.", "Big tender orders drive it.", "Governments, health agencies", "Rubber latex", ["indfarm"], [], nse="CUPID"),
 N("zydusswell", "brand", "Zydus Wellness", "Complan, Glucon-D, Nycil, Sugar Free.", "Summer and health-drink demand drive it.", "Households", "Milk, sugar", ["indfarm"], ["nestleind"], nse="ZYDUSWELL"),
 N("doms", "brand", "DOMS Industries", "Pencils, crayons and stationery; Italy's FILA is a major shareholder.", "School demand drives it.", "Students, schools", "Wood, graphite", [], [], nse="DOMS"),
 N("godfryphlp", "brand", "Godfrey Phillips India", "Cigarettes (Marlboro in India, Four Square); Philip Morris is a big shareholder.", "Cigarette taxes matter most — fell 17% on the new excise duty.", "Smokers", "Tobacco leaf, Philip Morris", ["pmi", "indfarm"], ["itc"], nse="GODFRYPHLP"),
 N("vbl", "brand", "Varun Beverages", "PepsiCo's main bottler — covers over 90% of PepsiCo's Indian market, plus Africa.", "Summer heat and Campa's price war drive it.", "Consumers, shops", "PepsiCo, sugar, PET bottles", ["pepsico", "balramchin"], ["campa"], nse="VBL", s=SH(90, "Covers over 90% of PepsiCo's domestic market", VBLS, True)),
 N("unitdspr", "brand", "United Spirits", "Diageo's Indian arm — McDowell's, Royal Challenge, Johnnie Walker; sold its RCB cricket team in Mar 2026.", "State liquor taxes and premium demand drive it.", "Drinkers, bars", "Diageo, grain, molasses", ["diageo", "indfarm"], ["radico", "abdl"], nse="UNITDSPR"),
 N("ubl", "brand", "United Breweries (Kingfisher)", "India's biggest beer company — majority owned by Heineken.", "Summer heat and state taxes drive it.", "Drinkers, bars", "Heineken, barley", ["heineken", "indfarm"], [], nse="UBL"),
 N("radico", "brand", "Radico Khaitan", "Magic Moments vodka, 8PM whisky, Rampur single malt.", "Premium liquor demand and grain prices drive it.", "Drinkers", "Grain, molasses", ["indfarm"], ["unitdspr"], nse="RADICO"),
 N("abdl", "brand", "Allied Blenders and Distillers", "Officer's Choice whisky and other brands.", "Mass-market liquor demand and state taxes drive it.", "Drinkers", "Grain, molasses", ["indfarm"], ["unitdspr"], nse="ABDL"),
 N("amul", "brand", "Amul (GCMMF)", "India's biggest dairy co-operative — milk, butter, cheese, ice cream.", "Big competitor to listed food brands.", "Households", "Dairy farmers", ["indfarm"], ["nestleind"], mc="Unlisted (co-operative)"),

 # ---------- selling ----------
 N("kirana", "sell", "Kirana shops (general trade)", "Millions of small neighbourhood shops — still sell most FMCG products.", "Rural incomes and credit decide their buying.", "", "FMCG brands", BRANDS, c="IN", mc="Many shops"),
 N("dmart", "sell", "Avenue Supermarts (DMart)", "Low-price supermarket chain.", "Quick-commerce apps compete for city shoppers.", "Families", "FMCG brands", ["hul", "itc", "nestleind", "britannia", "tataconsum", "awl", "marico"], ["eternal"], nse="DMART"),
 N("eternal", "sell", "Eternal (Blinkit)", "Blinkit — biggest quick-commerce app.", "Grows FMCG sales in cities fast.", "City shoppers", "FMCG brands", ["hul", "nestleind", "britannia", "tataconsum", "vbl", "honasa"], ["swiggy"], nse="ETERNAL"),
 N("swiggy", "sell", "Swiggy (Instamart)", "Quick-commerce and food delivery.", "Competes with Blinkit and Zepto.", "City shoppers", "FMCG brands", ["hul", "nestleind", "britannia"], ["eternal"], nse="SWIGGY"),
 N("liquorshops", "sell", "Liquor shops & bars", "State-controlled liquor retail and bars.", "Each state sets taxes and rules — changes hit liquor makers.", "", "Liquor makers", ["unitdspr", "ubl", "radico", "abdl"], c="IN", mc="State-regulated"),

 # ---------- consumers ----------
 N("urbancons", "use", "City consumers", "Urban households buying packaged food, drinks and personal care.", "Inflation, GST and incomes decide spending.", "", "Shops, apps", ["dmart", "eternal", "swiggy", "kirana", "liquorshops"], c="IN", mc="Users"),
 N("ruralcons", "use", "Rural consumers", "Village households — about half of FMCG demand.", "Monsoon, farm income and inflation decide spending.", "", "Kirana shops", ["kirana"], c="IN", mc="Users"),
 N("exportbuy", "use", "Export buyers", "Overseas buyers of Indian rice, shrimp and instant coffee.", "Tariffs and currency moves matter.", "", "LT Foods, Avanti, CCL", ["ltfoods", "avantifeed", "ccl"], c="WW", mc="Users"),
]

chain = {
 "id": "food", "name": "Food & FMCG", "short": "FMCG",
 "summary": "Imported palm, soy and sunflower oil, Indian farm produce, tea, coffee and cocoa → processors (edible oil, sugar, rice, coffee) → brands (HUL, ITC, Nestle, Britannia, Tata Consumer, Varun Beverages, liquor makers) and their global parents → kirana shops, supermarkets and quick-commerce apps → city and rural consumers. Watch: edible-oil import duties (cut again on 24 Sep 2026), GST (most daily items 5% since 22 Sep 2025), cigarette taxes (new excise from 1 Feb 2026), monsoon and the Campa cola price war.",
 "linkNote": "Links show typical supply and sales relationships, not confirmed contracts.",
 "roles": {
  "farm": {"name": "Farm & commodity", "color": "#65A30D"},
  "proc": {"name": "Processor", "color": "#A16207"},
  "brand": {"name": "Brand / global parent", "color": "#F59E0B"},
  "sell": {"name": "Shop / app", "color": "#10B981"},
  "use": {"name": "Consumers", "color": "#8B5CF6"}
 },
 "hub": "hul",
 "weak": ["palmoil", "indfarm", "cocoa"],
 "levels": [
  {"id": "farm", "name": "Farm produce & commodities", "icon": "leaf"},
  {"id": "proc", "name": "Processors (oil, sugar, rice, coffee)", "icon": "factory"},
  {"id": "brand", "name": "Brands & global parents", "icon": "star"},
  {"id": "sell", "name": "Shops & apps", "icon": "cart"},
  {"id": "use", "name": "Consumers", "icon": "check"}
 ],
 "nodes": nodes,
 "history": [
  {"date": "30 May 2025", "title": "Edible-oil import duty halved", "what": "India cut basic import duty on crude soybean, sunflower and palm oil from 20% to 10% (effective duty 16.5%) to cool prices.", "moves": [], "src": "USDA Foreign Agricultural Service", "url": "https://www.fas.usda.gov/data/india-india-cuts-import-tax-crude-edible-oils-opportunities-us-soybean-oil"},
  {"date": "Jul – Nov 2025", "title": "Adani exits AWL Agri (Fortune)", "what": "Adani sold its stake in AWL Agri Business (formerly Adani Wilmar) for ₹10,874 crore; Wilmar became majority owner with about 64%.", "moves": [], "src": "Business Today", "url": "https://www.businesstoday.in/markets/stocks/story/adani-exits-awl-agri-for-rs-10874-crore-wilmar-becomes-majority-owner-with-64-stake-485161-2025-07-17"},
  {"date": "22 Sep 2025", "title": "GST on daily items cut to 5%", "what": "GST on soaps, shampoos, biscuits, jams, noodles and more fell from 18% to 5%; companies cut prices or enlarged packs.", "moves": [], "src": "Business Standard", "url": "https://www.business-standard.com/amp/economy/news/gst-rate-cut-fmcg-items-to-boost-consumption-and-demand-125090400224_1.html"},
  {"date": "Nov 2025", "title": "Sugar exports allowed", "what": "Government allowed 1.5 million tonnes of sugar exports for 2025-26 and removed the 50% export duty on molasses; sugar stocks rose.", "moves": [{"n": "Balrampur Chini & sugar stocks", "p": 7, "t": "up to 7%"}], "src": "Business Standard", "url": "https://www.business-standard.com/markets/news/balrampur-chini-dhampur-sugar-stocks-gain-up-to-7-as-govt-clears-1-5mt-export-quota-125111000601_1.html"},
  {"date": "1 Jan 2026", "title": "New excise duty on cigarettes", "what": "Government notified a new excise of ₹2,050–8,500 per 1,000 cigarettes (by length), effective 1 Feb 2026 — ITC's steepest fall since March 2020.", "moves": [{"n": "ITC", "p": -10, "t": "1 Jan 2026"}, {"n": "Godfrey Phillips", "p": -19, "t": "intraday, 1 Jan 2026"}], "src": "Business Standard", "url": "https://www.business-standard.com/amp/markets/news/itc-godfrey-phillips-vst-industries-tobacco-stocks-mixed-as-additional-excise-duty-effective-from-feb-1-126010100147_1.html"},
  {"date": "25 Mar 2026", "title": "United Spirits sells RCB", "what": "Diageo's United Spirits agreed to sell 100% of the Royal Challengers Bengaluru cricket team (≈₹16,660 crore) to a consortium of Aditya Birla Group, Times Group, Bolt Ventures and Blackstone.", "moves": [], "src": "Diageo", "url": "https://www.diageo.com/en/news-and-media/press-releases/2026/diageo-subsidiary-united-spirits-limited-announces-full-divesture-of-its-stake-in-royal-challengers-sports-pvt-ltd"},
  {"date": "2026", "title": "Cocoa prices collapse", "what": "After 2024's record, cocoa fell below US$4,000 a tonne; the World Bank expects prices to fall more than 50% in 2026 — relief for chocolate makers later, as old high-cost stock is used up.", "moves": [], "src": "World Bank", "url": "https://blogs.worldbank.org/en/opendata/beverage-prices-retreat-as-supplies-recover"},
  {"date": "24 Sep 2026", "title": "Edible-oil duty cut again", "what": "Basic duty on crude palm and soybean oil cut from 10% to 5% (total 11%), crude sunflower oil to nil — ahead of the festive season.", "moves": [], "src": "Business Today", "url": "https://www.businesstoday.in/latest/economy/story/govt-cuts-customs-duty-on-edible-oil-ahead-of-festive-season-557539-2026-09-24"}
 ],
 "keyPoints": [
  "FOOD & FMCG CHAIN – Key points",
  "• Flow: Farm produce & imported oils → Processors → Brands (& global parents) → Kirana / supermarkets / quick-commerce → Consumers",
  "• Weak point: India imports nearly two-thirds of its cooking oil (palm from Indonesia & Malaysia)",
  "• Edible-oil duty cuts (May 2025, Sep 2026) → cheaper oil for AWL, Patanjali, Marico, Britannia",
  "• GST 2.0 (22 Sep 2025): soaps, shampoos, biscuits, noodles 18%→5% — helped HUL, Britannia, Nestle, Colgate, Dabur",
  "• Cigarette excise from 1 Feb 2026 → ITC −10%, Godfrey Phillips −19% on 1 Jan 2026",
  "• Cola war: Campa (≈7–8%) vs Coca-Cola (≈40–42%) and Pepsi (≈28–30%) — pressure on Varun Beverages",
  "• Monsoon UP → rural demand UP (HUL, Dabur, Emami, Marico)",
  "• NSE to watch: HINDUNILVR, ITC, NESTLEIND, BRITANNIA, TATACONSUM, VBL, MARICO, DABUR, GODREJCP, AWL, UNITDSPR, BALRAMCHIN"
 ]
}

if __name__ == "__main__":
    print(write_chain(sys.argv[1], "food", chain), "nodes")
