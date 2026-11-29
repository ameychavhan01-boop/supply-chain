import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from common import N, SH, SR, write_chain

QC = SR("Entrepreneur India (Datum Intelligence via Reuters)", "https://india.entrepreneur.com/business-news/blinkit-leads-indias-qcom-space-as-average-daily-orders-shoot-up-report", "2025")
QC2 = SR("Clickpost (Zepto draft prospectus data)", "https://www.clickpost.ai/blog/quick-commerce-statistics-india", "FY26")
PAINT = SR("Deccan Herald (Elara Securities data)", "https://www.deccanherald.com/amp/story/business%2Fbirlas-big-paints-bet-rattles-asian-paints-india-reign-3538072", "12 months to Mar 2025")
AC = SR("Business Today", "https://www.businesstoday.in/latest/corporate/story/ac-sales-to-grow-15-in-fy27-blue-star-md-524632-2026-04-08", "early 2026")

nodes = [
 # ---------- inputs ----------
 N("gold", "input", "Gold (world price & imports)", "India imports almost all the gold its jewellers sell; prices hit records in 2025–26.", "High prices cut jewellery volumes but raise value; government appeals to delay gold buying hit jewellers in 2026.", "Jewellers", "", c="WW", mc="Commodity"),
 N("chinacomp", "input", "Chinese components (compressors, panels, chips)", "Most AC compressors, TV panels and electronic parts used in India come from China.", "Supply delays or price jumps raise appliance costs.", "Appliance and electronics makers", "", c="CN", mc="Many firms"),
 N("paintchem", "input", "Paint raw materials (crude-based chemicals, titanium dioxide)", "Solvents, resins and pigments — many linked to crude oil prices.", "Crude price jumps squeeze paint margins.", "Paint makers", "", c="WW", mc="Commodity"),
 N("hindalco", "input", "Hindalco (copper & aluminium)", "Supplies copper and aluminium used in ACs, fans and wires.", "Metal prices change appliance costs.", "Appliance makers", "", nse="HINDALCO"),

 # ---------- contract manufacturers ----------
 N("dixon", "ems", "Dixon Technologies", "India's biggest electronics contract maker — phones, TVs, washing machines and lights for many brands.", "Phone-making incentives (PLI) and brand orders drive it.", "Phone and appliance brands", "Chinese components", ["chinacomp"], ["pgel", "amber"], nse="DIXON"),
 N("amber", "ems", "Amber Enterprises", "Makes ACs and AC parts for most Indian AC brands, plus electronics boards.", "Summer heat and AC demand drive it.", "Voltas, Daikin, LG and other AC brands", "Compressors, copper", ["chinacomp", "hindalco"], ["pgel"], nse="AMBER"),
 N("pgel", "ems", "PG Electroplast", "Contract maker of ACs, washing machines and plastic parts for brands.", "Summer heat and brand orders drive it.", "Appliance brands", "Compressors, plastics", ["chinacomp"], ["amber"], nse="PGEL"),

 # ---------- brands ----------
 N("titan", "brand", "Titan Company (Tanishq)", "Tata group: India's biggest organised jeweller (Tanishq), plus watches and eyewear; jewellery sales grew 46% in Q4 FY26.", "Gold prices and wedding demand drive it; record gold prices raise value but can cut volumes.", "Shoppers", "Gold", ["gold"], ["kalyankjil"], nse="TITAN"),
 N("kalyankjil", "brand", "Kalyan Jewellers", "Big jewellery chain (south India and beyond); revenue grew about 38% in Q1 FY27.", "Very sensitive to gold prices and government gold-buying appeals.", "Shoppers", "Gold", ["gold"], ["titan"], nse="KALYANKJIL"),
 N("thangamayl", "brand", "Thangamayil Jewellery", "Tamil Nadu jewellery chain.", "Gold prices and local wedding demand drive it.", "Shoppers", "Gold", ["gold"], [], nse="THANGAMAYL"),
 N("asianpaint", "brand", "Asian Paints", "India's biggest paint company — its share fell from about 59% to 52% in a year as Birla Opus entered.", "New rivals (Birla Opus, JSW-Dulux) and crude prices squeeze it.", "Homes, dealers", "Paint chemicals", ["paintchem"], ["bergepaint", "grasim"], nse="ASIANPAINT", s=SH(52, "≈52% of decorative paints (12 months to Mar 2025, down from 59%)", PAINT, True)),
 N("bergepaint", "brand", "Berger Paints", "No. 2 paint maker.", "Price war and crude prices matter.", "Homes, dealers", "Paint chemicals", ["paintchem"], ["asianpaint"], nse="BERGEPAINT"),
 N("grasim", "brand", "Grasim (Birla Opus paints)", "Aditya Birla flagship — launched Birla Opus paints in 2024 and quickly took share; also owns UltraTech and VSF fibre.", "Paint launch costs weigh on profit; Birla Opus filed an antitrust complaint against Asian Paints.", "Homes, dealers", "Paint chemicals", ["paintchem"], ["asianpaint"], nse="GRASIM", s=SH(6.8, "Birla Opus ≈6.8% of decorative paints (quarter to Mar 2025)", PAINT, True)),
 N("jswpaints", "brand", "JSW Paints (incl. Dulux)", "JSW group paint arm; bought Akzo Nobel India (Dulux).", "Adds to the paint price war.", "Homes", "Paint chemicals", ["paintchem"], ["asianpaint"], mc="Unlisted"),
 N("lgeindia", "brand", "LG Electronics India", "Indian arm of Korea's LG — ACs, fridges, TVs, washing machines; listed 14 Oct 2025 at a 50% premium.", "Summer heat, GST and competition drive it.", "Homes", "Components (China, Korea)", ["chinacomp"], ["samsung", "voltas"], nse="LGEINDIA"),
 N("samsung", "brand", "Samsung Electronics", "Korean phone and appliance giant; also big in Indian TVs, fridges and phones.", "Competes with LG and Indian brands.", "Homes", "Own chips", [], ["lgeindia"], c="KR", x="KRX: 005930", mc="Mega"),
 N("voltas", "brand", "Voltas", "Tata group AC brand — one of the top two room-AC sellers.", "Summer heat and GST drive sales.", "Homes", "Amber, compressors", ["amber", "chinacomp"], ["bluestarco", "lgeindia"], nse="VOLTAS"),
 N("bluestarco", "brand", "Blue Star", "AC and commercial cooling maker.", "Summer heat and office/factory demand drive it.", "Homes, businesses", "Compressors", ["chinacomp"], ["voltas"], nse="BLUESTARCO", s=SH(14.3, "≈14.3% of room ACs (early 2026)", AC, True)),
 N("havells", "brand", "Havells India", "Fans, switches, wires, lights and Lloyd ACs.", "Housing and summer demand drive it.", "Homes, builders", "Copper, components", ["hindalco", "chinacomp"], ["crompton"], nse="HAVELLS"),
 N("crompton", "brand", "Crompton Greaves Consumer Electricals", "Fans, pumps, lights and kitchen appliances (owns Butterfly).", "Summer demand and copper costs drive it.", "Homes", "Copper", ["hindalco"], ["havells"], nse="CROMPTON"),
 N("whirlpool", "brand", "Whirlpool of India", "Fridges, washing machines and ACs (US Whirlpool group).", "Competition from LG and Samsung hurts its share.", "Homes", "Components", ["chinacomp"], ["lgeindia", "samsung"], nse="WHIRLPOOL"),
 N("kajariacer", "brand", "Kajaria Ceramics", "India's biggest tile maker.", "Housing and gas prices (for kilns) drive it.", "Homes, builders", "Clay, gas", [], [], nse="KAJARIACER"),
 N("bataindia", "brand", "Bata India", "Shoe brand and store chain.", "Mass-market demand and competition from new brands drive it.", "Shoppers", "Leather, rubber", [], [], nse="BATAINDIA"),

 # ---------- stores, e-commerce & apps ----------
 N("dmart", "retail", "Avenue Supermarts (DMart)", "Low-price supermarket chain.", "Quick-commerce apps compete for city shoppers.", "Families", "FMCG brands, appliance brands", ["lgeindia", "samsung"], ["vmm"], nse="DMART"),
 N("trent", "retail", "Trent (Westside, Zudio, Star)", "Tata fashion retailer — Zudio's cheap clothes stores grew very fast.", "Store growth and clothing demand drive it.", "Young shoppers", "Clothing makers", [], ["vmm"], nse="TRENT"),
 N("vmm", "retail", "Vishal Mega Mart", "Value supermarkets for small towns.", "Small-town spending drives it.", "Small-town families", "Brands, own labels", [], ["dmart", "trent"], nse="VMM"),
 N("lenskart", "retail", "Lenskart Solutions", "Eyewear brand with its own stores and app.", "Store growth and online demand drive it.", "Shoppers", "Own factories", [], [], nse="LENSKART"),
 N("firstcry", "retail", "Brainbees Solutions (FirstCry)", "Baby and kids' products — app and stores.", "Young-family spending drives it.", "Parents", "Brands", [], [], nse="FIRSTCRY"),
 N("nykaa", "retail", "FSN E-Commerce (Nykaa)", "Beauty and fashion app and stores.", "Beauty spending and competition from quick-commerce matter.", "Shoppers", "Beauty brands", [], [], nse="NYKAA"),
 N("meesho", "retail", "Meesho", "Low-price online marketplace for small-town shoppers and small sellers.", "Price-sensitive demand and seller growth drive it.", "Value shoppers", "Small sellers", [], ["flipkart", "amazon"], nse="MEESHO"),
 N("eternal", "retail", "Eternal (Zomato, Blinkit)", "Renamed from Zomato on 20 Mar 2025 — food delivery (Zomato) and quick commerce (Blinkit, the market leader).", "Quick-commerce competition and rider costs (fuel) drive it.", "City consumers, restaurants", "Restaurants, brands", ["jublfood", "devyani"], ["swiggy", "zepto"], nse="ETERNAL", s=SH(48, "Blinkit ≈48% of quick commerce (2025)", QC, True)),
 N("swiggy", "retail", "Swiggy (Instamart)", "Food delivery and Instamart quick commerce.", "Instamart lost share (34.3% → 20.9% of top-3 orders, FY24→FY26).", "City consumers, restaurants", "Restaurants, brands", ["jublfood", "devyani"], ["eternal", "zepto"], nse="SWIGGY", s=SH(20.9, "Instamart ≈20.9% of top-3 quick-commerce orders (FY26)", QC2, True)),
 N("zepto", "retail", "Zepto", "Quick-commerce app (unlisted; filed for IPO) — No. 2 by daily orders.", "Competes with Blinkit and Instamart.", "City consumers", "Brands", [], ["eternal", "swiggy"], mc="Unlisted"),
 N("amazon", "retail", "Amazon", "Global e-commerce giant; big in India.", "Competes on price with Flipkart and Meesho.", "Shoppers", "Sellers, brands", ["samsung", "lgeindia"], ["flipkart"], c="US", x="NASDAQ: AMZN", mc="Mega"),
 N("flipkart", "retail", "Flipkart (Walmart)", "India's biggest e-commerce company (owned by Walmart).", "Festive sales and phone demand drive it.", "Shoppers", "Sellers, brands", ["samsung", "lgeindia"], ["amazon"], c="US", x="Parent: NYSE: WMT", mc="Unlisted (Walmart-owned)", listed=False),
 N("urbanco", "retail", "Urban Company", "App for home services (cleaning, repairs, beauty); listed Sep 2025.", "City demand and partner supply drive it.", "City households", "Service partners", [], [], nse="URBANCO"),
 N("cartrade", "retail", "CarTrade Tech", "Car buying/selling websites (CarWale, BikeWale) and auctions.", "Used-car market drives it.", "Car buyers and sellers", "", [], [], nse="CARTRADE"),
 N("indiamart", "retail", "IndiaMART InterMESH", "Online marketplace connecting small businesses with buyers.", "Small-business health drives subscriptions.", "Small businesses", "", [], [], nse="INDIAMART"),
 N("naukri", "retail", "Info Edge (Naukri)", "Naukri jobs site, 99acres property site; investor in Zomato/Eternal and PolicyBazaar.", "Hiring (especially IT) drives it.", "Job seekers, employers", "", [], [], nse="NAUKRI"),

 # ---------- travel, food, fun ----------
 N("indhotel", "leisure", "Indian Hotels (Taj)", "Tata group hotels — Taj, Vivanta, Ginger.", "Travel, weddings and room rates drive it.", "Travellers, businesses", "", [], ["itchotels", "eihotel"], nse="INDHOTEL"),
 N("itchotels", "leisure", "ITC Hotels", "Luxury hotels demerged from ITC in 2025.", "Travel and room rates drive it.", "Travellers", "", [], ["indhotel"], nse="ITCHOTELS"),
 N("eihotel", "leisure", "EIH (Oberoi Hotels)", "Oberoi and Trident luxury hotels.", "Luxury travel drives it.", "Travellers", "", [], ["indhotel"], nse="EIHOTEL"),
 N("lemontree", "leisure", "Lemon Tree Hotels", "Mid-price hotel chain.", "Domestic travel drives it.", "Travellers", "", [], ["indhotel"], nse="LEMONTREE"),
 N("irctc", "leisure", "IRCTC", "Indian Railways' ticketing, catering and tourism company.", "Rail travel and government decisions drive it.", "Rail travellers", "Indian Railways", [], [], nse="IRCTC"),
 N("tbotek", "leisure", "TBO Tek", "Online travel booking platform for travel agents worldwide.", "Global travel demand drives it.", "Travel agents", "Hotels, airlines", [], [], nse="TBOTEK"),
 N("bls", "leisure", "BLS International", "Visa and passport services for governments.", "Outbound travel and government contracts drive it.", "Travellers, governments", "", [], [], nse="BLS"),
 N("yum", "leisure", "Yum! Brands", "US owner of KFC and Pizza Hut — Devyani runs many of their Indian outlets.", "Its brand decisions affect Devyani.", "Franchisees", "", [], [], c="US", x="NYSE: YUM", mc="Large"),
 N("dominos", "leisure", "Domino's Pizza Inc", "US owner of the Domino's brand — Jubilant FoodWorks runs it in India.", "Its brand rules affect Jubilant.", "Franchisees", "", [], [], c="US", x="NASDAQ: DPZ", mc="Large"),
 N("jublfood", "leisure", "Jubilant FoodWorks", "Runs Domino's Pizza in India (and Popeyes); also owns Domino's in Turkey.", "Delivery-app fees and food inflation drive margins.", "Diners", "Domino's (brand), cheese, flour", ["dominos"], ["devyani"], nse="JUBLFOOD"),
 N("devyani", "leisure", "Devyani International", "Runs KFC, Pizza Hut and Costa Coffee outlets in India.", "Dining demand and food costs drive it.", "Diners", "Yum! Brands", ["yum"], ["jublfood"], nse="DEVYANI"),
 N("pvrinox", "leisure", "PVR INOX", "India's biggest cinema chain.", "Hit films drive footfall; streaming competes.", "Movie-goers", "Film studios", [], [], nse="PVRINOX"),
 N("netflix", "leisure", "Netflix", "Global streaming service.", "Streaming competes with cinemas and TV channels.", "Viewers", "", [], [], c="US", x="NASDAQ: NFLX", mc="Mega"),
 N("suntv", "leisure", "Sun TV Network", "South Indian TV channels and Sun NXT streaming.", "TV ad spending and streaming competition matter.", "Viewers, advertisers", "", [], ["zeel"], nse="SUNTV"),
 N("zeel", "leisure", "Zee Entertainment", "TV channels and ZEE5 streaming.", "Ad spending and streaming competition matter.", "Viewers, advertisers", "", [], ["suntv"], nse="ZEEL"),
 N("pfocus", "leisure", "Prime Focus", "Visual-effects and film services (owns DNEG).", "Global film and series budgets drive it.", "Film studios worldwide", "", [], [], nse="PFOCUS"),
 N("pwl", "leisure", "PhysicsWallah", "Low-cost online and offline exam coaching; listed 18 Nov 2025 at a 33% premium.", "Student numbers and competition drive it.", "Students", "Teachers", [], [], nse="PWL"),

 # ---------- consumers ----------
 N("urbanshop", "use", "City shoppers", "Middle-class families in cities.", "Incomes, GST cuts and fuel prices decide spending.", "", "Stores, apps", ["dmart", "trent", "eternal", "swiggy", "zepto", "amazon", "flipkart", "nykaa", "lenskart", "urbanco", "titan", "asianpaint", "voltas", "lgeindia"], c="IN", mc="Users"),
 N("valueshop", "use", "Small-town & value shoppers", "Price-sensitive families in smaller towns.", "Rural incomes and inflation decide spending.", "", "Value stores, apps", ["vmm", "meesho", "trent", "dmart", "bataindia"], c="IN", mc="Users"),
 N("wedding", "use", "Wedding & gold buyers", "Families buying jewellery for weddings and festivals.", "Gold prices and government appeals decide demand.", "", "Jewellers", ["titan", "kalyankjil", "thangamayl"], c="IN", mc="Users"),
 N("travellers", "use", "Travellers & diners", "People travelling, staying in hotels and eating out.", "Incomes, fuel and air fares decide spending.", "", "Hotels, restaurants, cinemas", ["indhotel", "itchotels", "irctc", "jublfood", "devyani", "pvrinox", "lemontree", "tbotek", "bls"], c="IN", mc="Users"),
 N("students", "use", "Students & job seekers", "Students preparing for exams; people looking for jobs.", "Hiring cycles and exam rules matter.", "", "PhysicsWallah, Naukri", ["pwl", "naukri"], c="IN", mc="Users"),
 N("smes", "use", "Small businesses (online buyers & sellers)", "Small firms selling and buying online.", "Small-business health decides demand.", "", "IndiaMART, Meesho", ["indiamart", "meesho"], c="IN", mc="Users"),
]

chain = {
 "id": "consumer", "name": "Consumer & Retail", "short": "Consumer",
 "summary": "Gold, Chinese components and crude-based chemicals → contract makers (Dixon, Amber) → brands (Titan, Asian Paints, LG, Voltas, Havells) → stores and apps (DMart, Trent, Blinkit, Swiggy, Amazon, Flipkart) and travel, food and entertainment → shoppers. Watch: GST cuts (ACs/TVs 28%→18% from 22 Sep 2025), gold prices and government appeals, crude (paints) and the quick-commerce price war.",
 "linkNote": "Links show typical supply and sales relationships, not confirmed contracts.",
 "roles": {
  "input": {"name": "Input / raw material", "color": "#A16207"},
  "ems": {"name": "Contract manufacturer", "color": "#0EA5E9"},
  "brand": {"name": "Brand / maker", "color": "#F59E0B"},
  "retail": {"name": "Store, e-commerce & app", "color": "#10B981"},
  "leisure": {"name": "Travel, food & entertainment", "color": "#EC4899"},
  "use": {"name": "Consumers", "color": "#8B5CF6"}
 },
 "hub": "urbanshop",
 "weak": ["gold", "chinacomp"],
 "levels": [
  {"id": "input", "name": "Inputs (gold, components, chemicals, metals)", "icon": "gem"},
  {"id": "ems", "name": "Contract manufacturers", "icon": "factory"},
  {"id": "brand", "name": "Brands & makers", "icon": "star"},
  {"id": "retail", "name": "Stores, e-commerce & apps", "icon": "cart"},
  {"id": "leisure", "name": "Hotels, travel, food & entertainment", "icon": "sound"},
  {"id": "use", "name": "Consumers", "icon": "check"}
 ],
 "nodes": nodes,
 "history": [
  {"date": "Apr 2024 – Mar 2025", "title": "Paint war: Asian Paints loses share", "what": "As Birla Opus and JSW-Dulux pushed in, Asian Paints' decorative-paint share fell from about 59% to 52% in 12 months; Birla Opus reached about 6.8%.", "moves": [], "src": "Deccan Herald (Elara Securities data)", "url": "https://www.deccanherald.com/amp/story/business%2Fbirlas-big-paints-bet-rattles-asian-paints-india-reign-3538072"},
  {"date": "20 Mar 2025", "title": "Zomato becomes Eternal", "what": "Zomato Ltd renamed itself Eternal Ltd — umbrella for Zomato, Blinkit, District and Hyperpure; the ticker changed to ETERNAL.", "moves": [], "src": "NSE filing", "url": "https://nsearchives.nseindia.com/corporate/ZOMATO_20032025184851_ZomatoNamechnageintimationsIGNED.pdf"},
  {"date": "18 Aug – 22 Sep 2025", "title": "GST cut on ACs and TVs", "what": "Reports of GST 2.0 lifted durable stocks on 18 Aug; from 22 Sep 2025 ACs, TVs over 32 inches and dishwashers moved from 28% to 18% GST (washing machines unchanged).", "moves": [{"n": "Blue Star", "p": 8.77, "t": "18 Aug 2025"}, {"n": "Voltas", "p": 5.98, "t": "18 Aug 2025"}], "src": "Outlook Business", "url": "https://www.outlookbusiness.com/markets/voltas-blue-star-pg-electroplast-shares-soar-10-on-hopes-of-gst-rate-cuts"},
  {"date": "14 Oct 2025", "title": "LG Electronics India lists", "what": "LG Electronics India listed at ₹1,715 against an issue price of ₹1,140 — about 50% gain.", "moves": [], "src": "Kotak Securities", "url": "https://www.kotaksecurities.com/news/lg-ipo-listing-at-1710-50-percent-premium"},
  {"date": "11 May 2026", "title": "PM asks Indians to delay gold buying", "what": "Prime Minister Modi asked citizens to defer non-essential gold purchases for a year to save foreign exchange. Jewellery stocks fell sharply.", "moves": [{"n": "Kalyan Jewellers", "p": -9.23, "t": "intraday"}, {"n": "Senco Gold", "p": -8.61, "t": "intraday"}, {"n": "Titan", "p": -6.83, "t": "intraday"}], "src": "Telangana Today", "url": "https://telanganatoday.com/titan-kalyan-jewellers-other-gold-linked-stocks-plunge-up-to-12-pc-after-pm-modis-appeal"},
  {"date": "1 Sep 2026", "title": "Second gold appeal", "what": "The Prime Minister again urged restraint on gold buying; jewellery stocks fell again.", "moves": [{"n": "Kalyan Jewellers", "p": -7, "t": "1 Sep 2026"}], "src": "Business Today", "url": "https://www.businesstoday.in/markets/stocks/story/titan-pc-jeweller-manappuram-finance-kalyan-jewellers-shares-fall-up-to-7-post-pm-modis-appeal-552585-2026-09-01"}
 ],
 "keyPoints": [
  "CONSUMER & RETAIL CHAIN – Key points",
  "• Flow: Gold / components / chemicals → Contract makers → Brands → Stores & apps / hotels, food, cinema → Consumers",
  "• Weak points: imported gold (jewellers) and Chinese components (ACs, TVs, phones)",
  "• GST 2.0 (22 Sep 2025): ACs, TVs >32\", dishwashers 28%→18% — helped Voltas, Blue Star, LG, Amber, Dixon",
  "• Gold appeals by the PM (11 May & 1 Sep 2026) hit Titan, Kalyan, Senco",
  "• Paint war: Asian Paints 59%→52% share; Birla Opus ≈6.8%; JSW bought Dulux",
  "• Quick commerce: Blinkit ≈48% (2025) leads Zepto and Instamart",
  "• Crude UP → paints and food-delivery (fuel) margins fall",
  "• NSE to watch: TITAN, KALYANKJIL, ASIANPAINT, LGEINDIA, VOLTAS, DIXON, DMART, TRENT, ETERNAL, SWIGGY, INDHOTEL, JUBLFOOD"
 ]
}

if __name__ == "__main__":
    print(write_chain(sys.argv[1], "consumer", chain), "nodes")
