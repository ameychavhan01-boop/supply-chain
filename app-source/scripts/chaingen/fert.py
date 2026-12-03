import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from common import N, SH, SR, write_chain

nodes = [
 # ---------- raw materials & imports ----------
 N("lng", "raw", "Natural gas / LNG (Qatar & others)", "Urea is made from natural gas; India imports much of it as LNG.", "Gas shortages cut urea output — plants slowed when Gulf LNG was disrupted in 2026.", "Urea plants", "", [], [], c="QA", mc="Commodity"),
 N("maaden", "raw", "Ma'aden (Saudi Arabia)", "Saudi miner — India's biggest DAP supplier (5-year deal for 3.1 million t a year of phosphates from 2025-26).", "Middle East disruptions hit supply.", "Indian DAP importers", "", [], ["ocp", "phosagro"], c="SA", x="Tadawul: 1211", mc="Large"),
 N("ocp", "raw", "OCP Group (Morocco)", "World's biggest phosphate rock owner — supplies phosphoric acid, rock and DAP to Indian makers.", "Phosphate prices drive Indian costs.", "Coromandel, Paradeep, FACT", "", [], ["maaden"], c="MA", mc="State-owned"),
 N("phosagro", "raw", "Russian fertiliser makers (PhosAgro & others)", "Big supplier of DAP, NPK and urea to India.", "Sanctions and shipping affect supply.", "Indian importers", "", [], ["maaden", "chinafert"], c="RU", x="MOEX: PHOR", mc="Large"),
 N("chinafert", "raw", "Chinese fertiliser exporters", "Once a top DAP and urea supplier; China restricted exports again in 2025–26.", "Export bans push up prices and shortages in India.", "Indian importers", "", [], ["maaden", "phosagro"], c="CN", mc="Many companies"),
 N("nutrien", "raw", "Nutrien (potash)", "World's biggest potash maker (Canada); India imports all its potash.", "Potash contract prices set Indian costs.", "Indian potash importers", "", [], ["phosagro"], c="CA", x="NYSE: NTR", mc="Large"),

 # ---------- fertiliser makers ----------
 N("chambal", "fert", "Chambal Fertilisers", "One of India's biggest private urea makers (Gadepan, Kota); also trades DAP and crop chemicals.", "Gas supply and subsidy payments drive it.", "Farmers", "GAIL/LNG gas, imported DAP", ["lng", "maaden"], ["rcf"], nse="CHAMBLFERT"),
 N("coromandel", "fert", "Coromandel International", "Murugappa group — big maker of phosphate (DAP/NPK) fertilisers plus crop protection.", "Phosphoric acid prices and subsidy rates drive it.", "Farmers", "OCP phosphates, Ma'aden, ammonia", ["ocp", "maaden"], ["paradeep"], nse="COROMANDEL"),
 N("paradeep", "fert", "Paradeep Phosphates", "DAP and NPK fertilisers from Paradip (Odisha) and Goa (Adventz group).", "Raw-material prices and subsidy rates drive it.", "Farmers", "Phosphate rock, ammonia, sulphur", ["ocp", "maaden"], ["coromandel"], nse="PARADEEP"),
 N("fact", "fert", "Fertilisers & Chemicals Travancore (FACT)", "State-owned fertiliser maker in Kerala (Factamfos, ammonium sulphate).", "Subsidy and gas prices drive it.", "Farmers (South India)", "LNG, phosphoric acid", ["lng", "ocp"], ["coromandel"], nse="FACT"),
 N("rcf", "fert", "Rashtriya Chemicals & Fertilizers (RCF)", "State-owned urea and complex-fertiliser maker (Mumbai, Thal).", "Gas supply and subsidy drive it.", "Farmers", "LNG", ["lng"], ["chambal"], x="NSE: RCF", mc="Small"),
 N("deepakfert", "fert", "Deepak Fertilisers", "Ammonium nitrate for mining explosives, nitric acid and NPK fertilisers (Mahadhan).", "Ammonia/gas prices and mining demand drive it.", "Explosive makers (Solar), farmers", "LNG, ammonia", ["lng"], [], nse="DEEPAKFERT"),
 N("iffco", "fert", "IFFCO (co-operative)", "India's biggest fertiliser co-operative — urea, DAP, and Nano Urea.", "Sets the pace in urea and DAP supply.", "Farmers", "LNG, imported phosphates", ["lng", "ocp"], [], c="IN", mc="Unlisted (co-op)"),

 # ---------- agrochemicals ----------
 N("upl", "agro", "UPL", "Global crop-protection company (big in Brazil, US, Europe) plus Advanta seeds.", "Global agrochemical prices, Chinese competition and Brazil's farm season drive it.", "Farmers worldwide", "Chemical intermediates", ["chinafert"], ["bayer", "syngenta"], nse="UPL"),
 N("piind", "agro", "PI Industries", "Makes patented agro-chemical molecules under contract for global innovators, plus Indian brands.", "Global innovator orders drive it.", "Bayer, global agro companies, Indian farmers", "Chemical intermediates", [], [], nse="PIIND"),
 N("sumichem", "agro", "Sumitomo Chemical India", "Indian arm of Japan's Sumitomo Chemical — insecticides, herbicides, seeds.", "Monsoon and crop pests drive it.", "Indian farmers", "Parent company, intermediates", ["sumitomojp"], ["upl"], nse="SUMICHEM"),
 N("bayer", "agro", "Bayer (Crop Science)", "German crop-protection and seeds giant.", "Global farm incomes drive it.", "Farmers worldwide", "PI Industries & other makers", ["piind"], ["syngenta", "corteva"], c="DE", x="XETRA: BAYN", mc="Large"),
 N("syngenta", "agro", "Syngenta", "Biggest crop-protection company (owned by China's Sinochem).", "Global farm incomes drive it.", "Farmers worldwide", "", [], ["bayer", "corteva"], c="CH", mc="Unlisted (Sinochem)"),
 N("corteva", "agro", "Corteva", "US seeds and crop-protection company.", "Global farm incomes drive it.", "Farmers worldwide", "", [], ["bayer", "syngenta"], c="US", x="NYSE: CTVA", mc="Large"),
 N("sumitomojp", "agro", "Sumitomo Chemical (Japan)", "Japanese parent of Sumitomo Chemical India.", "Its product pipeline feeds the Indian arm.", "Sumitomo Chemical India", "", [], [], c="JP", x="TSE: 4005", mc="Large"),

 # ---------- users & government ----------
 N("subsidy", "use", "Government fertiliser subsidy", "₹1.71 lakh crore budgeted for 2026-27 (urea ₹1.17 lakh crore); spending ran far above budget as import prices rose.", "Late subsidy payments hurt makers' cash flow.", "", "Fertiliser makers", ["chambal", "coromandel", "paradeep", "fact", "rcf", "iffco"], c="IN", mc="Government"),
 N("farmers", "use", "Indian farmers", "Buy urea, DAP and pesticides — demand depends on the monsoon.", "A good monsoon lifts fertiliser and pesticide sales.", "", "All fertiliser & agro companies", ["chambal", "coromandel", "paradeep", "fact", "rcf", "iffco", "deepakfert", "upl", "piind", "sumichem"], c="IN", mc="Users"),
 N("globalfarm", "use", "Global farmers (Brazil, US, Europe)", "Buy crop protection from UPL, Bayer, Syngenta and others.", "Crop prices and weather decide demand.", "", "UPL, Bayer, Syngenta, Corteva", ["upl", "bayer", "syngenta", "corteva"], c="WW", mc="Users"),
]

chain = {
 "id": "fert", "name": "Fertilizer & Agrochemicals", "short": "Fert",
 "summary": "Imported gas (LNG), phosphates (Saudi Ma'aden, Morocco OCP, Russia, China) and potash (Nutrien) → Indian fertiliser makers (Chambal, Coromandel, Paradeep, FACT, RCF, IFFCO) paid partly by the government subsidy → farmers. Alongside: crop-protection makers (UPL, PI Industries, Sumitomo, Bayer, Syngenta). Big swing factors: monsoon, subsidy, gas supply and Chinese export curbs.",
 "linkNote": "Links show typical supply relationships, not confirmed contracts.",
 "roles": {
  "raw": {"name": "Gas & imported raw material", "color": "#64748B"},
  "fert": {"name": "Fertiliser maker", "color": "#16A34A"},
  "agro": {"name": "Crop protection & seeds", "color": "#F59E0B"},
  "use": {"name": "Farmers & government", "color": "#8B5CF6"}
 },
 "hub": "coromandel",
 "weak": ["lng", "chinafert"],
 "levels": [
  {"id": "raw", "name": "Gas, phosphates & potash", "icon": "drop"},
  {"id": "fert", "name": "Fertiliser makers", "icon": "factory"},
  {"id": "agro", "name": "Crop protection & seeds", "icon": "leaf"},
  {"id": "use", "name": "Farmers & government", "icon": "cart"}
 ],
 "nodes": nodes,
 "history": [
  {"date": "29 Mar 2022", "title": "War lifts fertiliser shares", "what": "After Russia invaded Ukraine (Feb 2022), world fertiliser and gas prices jumped and supply worries grew. Indian fertiliser shares were in demand; Madras Fertilizers hit its 20% upper limit.", "moves": [{"n": "Madras Fertilizers", "p": 20, "t": "29 Mar 2022"}], "src": "Business Standard", "url": "https://www.business-standard.com/article/markets/fertilizer-shares-in-demand-zoom-up-to-20-amid-supply-worries-122032900673_1.html"},
  {"date": "1 Feb 2026", "title": "Fertiliser subsidy budget", "what": "The Budget set about ₹1.71 lakh crore for fertiliser subsidy in 2026-27 — urea ₹1,16,805 crore and other fertilisers ₹54,000 crore.", "moves": [], "src": "Indian Chemical News", "url": "https://www.indianchemicalnews.com/fertilizer/budget-202627-rs-171-lakh-crore-earmarked-for-fertilizer-subsidies-to-boost-farmer-support-29139"},
  {"date": "11 Mar 2026", "title": "Gas priority for fertiliser plants", "what": "With a Middle East war cutting LNG supply, the government gave fertiliser plants priority for gas. Fertiliser shares jumped.", "moves": [{"n": "Paradeep Phosphates", "p": 4.84, "t": "11 Mar 2026, BSE"}, {"n": "Chambal Fertilisers", "p": 4.62, "t": "11 Mar 2026, BSE"}, {"n": "Coromandel", "p": 3.87, "t": "11 Mar 2026, BSE"}], "src": "The Hans India", "url": "https://www.thehansindia.com/amp/business/fertiliser-stocks-rally-up-to-16-1055534"},
  {"date": "12 Mar 2026", "title": "India asks China for urea", "what": "As the war-driven gas crunch hit Indian urea plants, India asked China to allow urea cargoes and sought more supply from Russia, Belarus and Morocco.", "moves": [], "src": "Business Standard", "url": "https://www.business-standard.com/india-news/india-asks-china-for-urea-as-war-induced-gas-crunch-hits-plants-126031201503_1.html"},
  {"date": "Mar 2026", "title": "China curbs fertiliser exports", "what": "China stopped exports of some phosphate and NPK fertilisers, further tightening world supply (India got about 16% of its fertiliser imports from China).", "moves": [], "src": "The Western Producer (Reuters)", "url": "https://www.producer.com/daily/china-restricts-fertilizer-exports-further-crimping-war-tightened-supply/"},
  {"date": "25 Aug 2026", "title": "Russia assures supply", "what": "Fertiliser shares rallied up to 13% after Russia assured steady fertiliser supply to India.", "moves": [{"n": "FACT, RCF, Madras Fertilizers", "p": 13, "t": "up to, 25 Aug 2026"}], "src": "Kotak Neo", "url": "https://www.kotakneo.com/news/stocks/fertiliser-stocks-in-focus-fact-rcf-madras-fertilisers-rally-up-to-13-percent-as-russia-assures-supply/"}
 ],
 "keyPoints": [
  "FERTILIZER & AGROCHEMICALS – Key points",
  "• Flow: Gas (LNG) + imported phosphates & potash → Chambal, Coromandel, Paradeep, FACT, RCF, IFFCO → farmers (government pays subsidy)",
  "• Weak spots: LNG supply (Middle East) and Chinese export curbs",
  "• Subsidy 2026-27: ₹1.71 lakh crore budgeted, but real spending is running much higher",
  "• Good monsoon = more fertiliser & pesticide sales",
  "• Agro chemicals: UPL (global), PI Industries (makes for global innovators), Sumitomo Chemical India",
  "• NSE to watch: CHAMBLFERT, COROMANDEL, PARADEEP, FACT, DEEPAKFERT, UPL, PIIND, SUMICHEM"
 ]
}

if __name__ == "__main__":
    print(write_chain(sys.argv[1], "fert", chain), "nodes")
