import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from common import N, SH, SR, write_chain

CEM = SR("Kotak Securities (cement sector)", "https://www.kotakneo.com/investing-guide/articles/cement-sector-india-growth-story/", "2026")

nodes = [
 # ---------- raw materials, fuel & freight ----------
 N("limestone", "raw", "Limestone (own mines)", "Main raw material for clinker; cement makers own their limestone mines.", "Mining-lease rules and auctions decide access.", "All cement makers", "", [], [], c="IN", mc="Raw material"),
 N("petcoke", "raw", "Pet coke & imported coal", "Main kiln fuels; fuel and power are about 26–28% of cement costs. Pet coke comes from refineries (Reliance) and imports (mainly US).", "Pet coke jumped 19% in a month in Apr 2026, squeezing margins.", "All cement makers", "Refineries, coal exporters", ["reliance"], ["coalindia"], c="WW", mc="Commodity"),
 N("reliance", "raw", "Reliance Industries (pet coke)", "Its Jamnagar refinery is a big source of pet coke.", "Refinery output and prices decide supply.", "Cement makers", "Crude oil", [], [], nse="RELIANCE"),
 N("coalindia", "raw", "Coal India", "Domestic coal for cement kilns and captive power plants.", "Coal prices and supply matter more when pet coke is costly.", "Cement makers", "", [], ["petcoke"], nse="COALINDIA"),
 N("ntpc", "raw", "NTPC (fly ash)", "Power plants supply fly ash, used to make cheaper blended (PPC) cement.", "Fly-ash availability lowers cement costs.", "Cement makers", "Coal power plants", [], [], nse="NTPC"),
 N("jswsteel", "raw", "JSW Steel (slag)", "Steel-plant slag is used in slag cement (JSW Cement's main input).", "Steel output decides slag supply.", "JSW Cement, others", "", [], [], nse="JSWSTEEL"),
 N("freight", "raw", "Railways & trucks", "Cement is heavy — freight is one of its biggest costs; rail is the main bulk carrier.", "Diesel prices and rail freight rates move costs.", "Cement makers", "Diesel", [], [], c="IN", mc="Service"),

 # ---------- cement makers ----------
 N("grasim", "cem", "Grasim Industries", "Aditya Birla flagship — parent of UltraTech Cement.", "UltraTech's profits drive its value.", "UltraTech", "", [], [], nse="GRASIM"),
 N("ultracemco", "cem", "UltraTech Cement", "India's biggest cement maker (~184 MTPA, target 240 MTPA by FY28); controls India Cements and bought Kesoram's cement.", "Cement prices, fuel costs and the price war with Adani drive it.", "Builders, developers, EPC firms", "Limestone, pet coke, coal, fly ash", ["limestone", "petcoke", "coalindia", "ntpc", "freight", "grasim"], ["ambujacem", "shreecem"], nse="ULTRACEMCO", s=SH(26.2, "≈26.2% of Indian cement capacity (2026)", CEM, True)),
 N("ambujacem", "cem", "Ambuja Cements (Adani)", "Adani group's cement company — merging ACC and Orient into one company (~107 MTPA), India's No.2.", "Its fast expansion pressures cement prices.", "Builders, developers", "Limestone, coal, fly ash", ["limestone", "petcoke", "ntpc", "freight"], ["ultracemco"], nse="AMBUJACEM"),
 N("acc", "cem", "ACC", "Old cement brand, controlled by Ambuja; being merged into Ambuja (328 Ambuja shares per 100 ACC shares).", "Merger terms drive it.", "Builders", "Limestone, coal", ["limestone", "petcoke", "ambujacem"], ["ultracemco"], nse="ACC"),
 N("shreecem", "cem", "Shree Cement", "Big cement maker, strongest in north and east India; known for low costs.", "Cement prices and fuel costs drive it.", "Builders", "Limestone, pet coke", ["limestone", "petcoke", "freight"], ["ultracemco"], nse="SHREECEM"),
 N("dalbharat", "cem", "Dalmia Bharat", "Cement maker strong in east and south India.", "Regional cement prices drive it.", "Builders", "Limestone, coal, slag", ["limestone", "petcoke"], ["nuvoco"], nse="DALBHARAT"),
 N("jkcement", "cem", "JK Cement", "Grey cement plus India's leading white cement and wall putty maker.", "Cement prices and expansion drive it.", "Builders, homes", "Limestone, coal", ["limestone", "petcoke"], ["shreecem"], nse="JKCEMENT"),
 N("ramcocem", "cem", "The Ramco Cements", "South India cement maker.", "Southern cement prices drive it.", "Builders", "Limestone, coal", ["limestone", "petcoke"], ["indiacem"], nse="RAMCOCEM"),
 N("indiacem", "cem", "India Cements", "South India cement maker — now an UltraTech subsidiary.", "Moves with UltraTech's plans for it.", "Builders", "Limestone, coal", ["limestone", "petcoke", "ultracemco"], ["ramcocem"], nse="INDIACEM"),
 N("jswcement", "cem", "JSW Cement", "JSW group cement made largely from steel slag; listed in 2025.", "Cement prices and expansion drive it.", "Builders", "Slag from JSW Steel, coal", ["jswsteel", "petcoke"], [], nse="JSWCEMENT"),
 N("nuvoco", "cem", "Nuvoco Vistas", "Nirma group cement and ready-mix concrete (east India).", "Eastern cement prices drive it.", "Builders", "Limestone, coal", ["limestone", "petcoke"], ["dalbharat"], nse="NUVOCO"),
 N("heidelberg", "cem", "Heidelberg Materials", "German cement giant — runs Heidelberg Materials India (central India).", "Global building demand drives it.", "Builders", "", [], [], c="DE", x="XETRA: HEI", mc="Large"),

 # ---------- users ----------
 N("housing", "use", "Housing (homes & real estate)", "Largest user of cement in India.", "Home loans, rates and GST changes decide demand.", "", "Cement dealers", ["ultracemco", "ambujacem", "shreecem", "jkcement", "ramcocem", "dalbharat", "nuvoco", "acc", "indiacem", "jswcement"], c="IN", mc="Users"),
 N("infra", "use", "Infrastructure (roads, metro, rail, dams)", "Government capex projects — the second big demand driver.", "Budget capex and monsoon (work stops in rains) decide demand.", "", "Cement makers (bulk)", ["ultracemco", "ambujacem", "shreecem", "dalbharat", "jswcement", "acc"], c="IN", mc="Users"),
]

chain = {
 "id": "cement", "name": "Cement", "short": "Cement",
 "summary": "Limestone (own mines) + fuel (pet coke, imported & Indian coal) + fly ash/slag (NTPC, JSW Steel) + rail/truck freight → cement makers (UltraTech ≈26% of capacity, Adani's Ambuja–ACC–Orient ≈107 MTPA, Shree, Dalmia, JK, Ramco, Nuvoco, JSW Cement) → housing and infrastructure. Top two now earn about half the industry revenue; fuel prices and the UltraTech–Adani price war drive profits.",
 "linkNote": "Links show typical supply relationships, not confirmed contracts.",
 "roles": {
  "raw": {"name": "Raw material, fuel & freight", "color": "#64748B"},
  "cem": {"name": "Cement maker", "color": "#A8A29E"},
  "use": {"name": "Users", "color": "#8B5CF6"}
 },
 "hub": "ultracemco",
 "weak": ["petcoke"],
 "levels": [
  {"id": "raw", "name": "Limestone, fuel, ash & freight", "icon": "rock"},
  {"id": "cem", "name": "Cement makers", "icon": "cube"},
  {"id": "use", "name": "Users", "icon": "cart"}
 ],
 "nodes": nodes,
 "history": [
  {"date": "16 May 2022", "title": "Adani buys Ambuja & ACC", "what": "Adani Group agreed to buy Holcim's stakes in Ambuja Cements and ACC for about $10.5 billion (with open offers) — becoming India's No. 2 cement maker overnight.", "moves": [{"n": "ACC", "p": 8.3, "t": "intraday high, 16 May 2022"}, {"n": "Ambuja Cements", "p": 5.2, "t": "intraday high, 16 May 2022"}], "src": "Reuters via Yahoo News", "url": "https://sg.news.yahoo.com/adani-group-acquire-holcim-india-164412725.html"},
  {"date": "23 Dec 2024", "title": "UltraTech gets India Cements", "what": "The Competition Commission approved UltraTech buying control of India Cements (it had bought about 23% in June 2024 and agreed to buy another 32.72% at ₹390 a share in July). The big players got bigger in South India.", "moves": [{"n": "India Cements", "p": 11, "t": "up to, 23 Dec 2024"}], "src": "Business Standard", "url": "https://www.business-standard.com/amp/markets/news/india-cement-ultratech-cement-gains-up-to-11-as-cci-approves-acquisition-124122300139_1.html"},
  {"date": "3–4 Sep 2025", "title": "GST on cement cut to 18%", "what": "The GST Council cut GST on cement from 28% to 18% (from 22 Sep 2025), making homes cheaper to build. Cement shares rose up to about 3% intraday.", "moves": [{"n": "Ambuja Cements", "p": 3.4, "t": "intraday, 4 Sep 2025"}, {"n": "UltraTech Cement", "p": 2.5, "t": "intraday, 4 Sep 2025"}], "src": "PL Capital", "url": "https://www.plindia.com/news/cement-stocks-gst-cut-18-ultratech-ambuja-shree-pl/"},
  {"date": "22–23 Dec 2025", "title": "Adani merges ACC & Orient into Ambuja", "what": "Ambuja's board approved merging ACC (328 Ambuja shares per 100 ACC) and Orient Cement (33 per 100) to form one ~107 MTPA company. Orient and Ambuja shares rose; ACC fell.", "moves": [{"n": "Orient Cement", "p": 10, "t": "up to, 23 Dec 2025"}], "src": "Business Today", "url": "https://www.businesstoday.in/markets/stocks/story/orient-cement-ambuja-cements-shares-rally-up-to-10-acc-drops-heres-why-507772-2025-12-23"},
  {"date": "Apr 2026", "title": "Fuel costs jump", "what": "Pet coke prices rose 19% in a month; Crisil expected cement margins to slip 150–200 basis points in FY27 as power and fuel costs (26–28% of total) rise 10–12%.", "moves": [], "src": "S&P Global (Crisil)", "url": "https://www.spglobal.com/energy/en/news-research/latest-news/metals/041326-india-cement-margins-seen-slipping-150-200-bps-in-fy27-on-higher-energy-costs-crisil"}
 ],
 "keyPoints": [
  "CEMENT – Key points",
  "• Flow: Limestone + pet coke/coal + fly ash/slag + freight → cement makers → housing & infrastructure",
  "• UltraTech ≈26% of capacity; Adani (Ambuja+ACC+Orient) ≈107 MTPA → top two ≈ half the market",
  "• Weak spot: fuel (pet coke) — 26–28% of costs; prices jumped in 2026",
  "• GST cut 28% → 18% (Sep 2025) helps demand",
  "• Monsoon months = weak demand; Oct–Mar = strong season",
  "• NSE to watch: ULTRACEMCO, AMBUJACEM, SHREECEM, DALBHARAT, JKCEMENT, RAMCOCEM, NUVOCO, JSWCEMENT"
 ]
}

if __name__ == "__main__":
    print(write_chain(sys.argv[1], "cement", chain), "nodes")
