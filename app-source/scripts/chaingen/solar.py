import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from common import N, SH, SR, write_chain

IEA = SR("IEA Energy Technology Perspectives 2026", "https://www.iea.org/reports/energy-technology-perspectives-2026/supply-chain-risks-and-industrial-competitiveness", "2026")
MER = SR("Mercom via pv magazine, 25 Sep 2026", "https://www.pv-magazine.com/2026/09/25/india-added-50-6-gw-of-solar-module-and-9-7-gw-of-cell-manufacturing-capacity-in-1h-2026-says-mercom/", "Jun 2026")
ALM = SR("Mercom — ALMM List-II in force", "https://mercomindia.com/list-ii-for-solar-cells-into-force-from-june-2026", "1 Jun 2026")
MNRE = SR("PIB — MNRE", "https://www.pib.gov.in/PressReleaseIframePage.aspx?PRID=2250039", "31 Mar 2026")
WND = SR("All India Radio, Nov 2026", "https://newsonair.gov.in/wind-power-accounts-for-59-20-gw-of-indias-total-renewable-energy-capacity-says-government/", "Sep 2026")
SZ = SR("Windtech International — Suzlon FY26", "https://www.windtech-international.com/company-news/suzlon-reports-higher-revenue-and-deliveries-in-fy26", "FY26")
SZS = SR("GreentechLead (deliveries vs FY26 additions)", "https://greentechlead.com/wind/suzlon-vs-inox-wind-2026-who-is-winning-indias-wind-energy-market-55690", "FY26")
IW = SR("DSIJ, Jul 2026", "https://insights.dsij.in/appmindshare/47-gw-order-book-multibagger-suzlon-competitor-secures-rs-1600-crore-repeat-order-from-nlc-india-check-details", "Jul 2026")
WA = SR("Mercom via TaiyangNews / company", "https://www.pv-magazine.com/2025/12/15/indias-waaree-energies-lifts-global-solar-module-capacity-to-22-3-gw/", "Dec 2025")
WAC = SR("PV Tech — Waaree 5.4 GW cell plant", "https://www.pv-tech.org/waaree-begins-trial-production-5-4gw-indian-solar-cell-facility", "2025")
PE = SR("PV Tech — Premier Energies", "https://www.pv-tech.org/premier-energies-commissions-400mw-solar-cell-plant-in-india/", "2025")
AG = SR("Adani Green Energy press release", "https://www.adanigreenenergy.com/newsroom/media-releases/adani-green-energy-surpasses-20-gw-operational-capacity-equals-14-of-india-s-utility-scale-solar", "1 Jul 2026")
NG = SR("PV Tech — NTPC Green", "https://www.pv-tech.org/ntpc-commissions-168mw-solar-at-khavda-total-capacity-hits-10-076gw/", "31 Mar 2026")
USD = SR("Business Today, 25 Feb 2026", "https://www.businesstoday.in/markets/stocks/story/solar-stocks-tumble-waaree-premier-energies-vikram-solar-slide-on-us-import-duty-move-analysts-cautious-517882-2026-02-25", "25 Feb 2026")
USD2 = SR("5paisa", "https://www.5paisa.com/news/waaree-premier-shares-drop-up-to-15-after-us-imposes-126-duty-on-indian-solar-imports", "Feb 2026")
S150 = SR("pv magazine, 10 Apr 2026", "https://www.pv-magazine.com/2026/04/10/india-hits-150-gw-solar-milestone/", "Mar 2026")
S100 = SR("pv magazine, 7 Feb 2025", "https://www.pv-magazine.com/2025/02/07/india-hits-100-gw-solar-milestone/", "Jan 2025")

nodes = [
 # ---------- raw materials (mostly China) ----------
 N("chinapv", "raw", "Chinese polysilicon & wafer makers", "Make the pure silicon and thin wafers inside almost every solar cell — China has about 95% of world wafer capacity.", "Indian cell makers still buy most wafers from China; Chinese price swings and export rules hit Indian makers.", "Indian cell makers", "Quartz, power", [], [], c="CN", mc="Mixed",
   s=SH(95, "China ≈95% of world solar-wafer capacity", IEA)),
 N("glass", "raw", "Solar glass, frames & materials", "Glass, aluminium frames, back-sheets and cables that go into every panel.", "Material prices and anti-dumping duties change module costs.", "Module makers", "", [], [], c="IN", mc="Mixed"),

 # ---------- Indian cell & module makers ----------
 N("waaree", "make", "Waaree Energies", "India's biggest solar-panel maker — about 22.3 GW of module capacity (Dec 2025, incl. 2.6 GW in the US) and a 5.4 GW cell plant; also started inverter output.", "Order book, US duty rulings and cell costs drive it.", "Developers, rooftop, US buyers", "Wafers / cells from China, glass", ["chinapv", "glass"], ["premier", "emmvee", "tatapower"], nse="WAAREEENER"),
 N("premier", "make", "Premier Energies", "Hyderabad cell and module maker — about 3.6 GW of cells and 5.1 GW of modules (PV Tech), moving towards ingots and wafers.", "Cell margins (cells are short in India) drive it.", "Developers, other module makers", "Wafers from China, glass", ["chinapv", "glass"], ["waaree", "emmvee"], nse="PREMIERENE"),
 N("emmvee", "make", "Emmvee Photovoltaic", "Bengaluru solar module and cell maker.", "Module prices and new cell lines drive it.", "Developers, rooftop", "Wafers / cells, glass", ["chinapv", "glass"], ["waaree", "premier"], nse="EMMVEE"),
 N("relsolar", "make", "Reliance & Adani (integrated factories)", "Building fully integrated plants — polysilicon to module — at Jamnagar (Reliance) and Mundra (Adani group).", "If they scale, India needs fewer Chinese wafers.", "Own green-energy projects, developers", "Quartz, power", [], ["waaree", "premier"], nse="RELIANCE"),

 # ---------- wind turbine makers ----------
 N("suzlon", "make", "Suzlon Energy", "India's biggest wind-turbine maker — record 2,456 MW delivered in FY26, roughly 41% of India's 6.05 GW wind added that year.", "Order wins and on-time delivery drive it.", "NTPC Green, JSW, Adani, C&I buyers", "Steel, blades, gearboxes", [], ["inoxwind"], nse="SUZLON",
   s=SH(41, "Deliveries ≈41% of India's FY26 wind additions (2,456 of 6,050 MW; not the same as installed share)", SZS, True)),
 N("inoxwind", "make", "Inox Wind", "Wind-turbine maker — order book about 4.7 GW after a July 2026 NLC order.", "Order execution drives it.", "NLC, developers, C&I buyers", "Steel, blades", [], ["suzlon"], nse="INOXWIND"),

 # ---------- developers ----------
 N("adanigreen", "dev", "Adani Green Energy", "India's biggest renewable developer — crossed 20 GW operating on 1 Jul 2026 (Khavda park in Gujarat).", "Commissioning pace, funding costs and group news drive it.", "DISCOMs, SECI, companies", "Modules, turbines, Adani group factories", ["relsolar", "waaree", "suzlon"], ["ntpcgreen", "tatapower"], nse="ADANIGREEN"),
 N("ntpcgreen", "dev", "NTPC Green Energy", "NTPC's renewable arm — about 10.08 GW at 31 Mar 2026 after adding 4.18 GW in FY26.", "Commissioning pace drives it.", "DISCOMs", "Modules, turbines", ["waaree", "premier", "suzlon", "inoxwind"], ["adanigreen"], nse="NTPCGREEN"),
 N("tatapower", "dev", "Tata Power (Renewables)", "Utility with a solar cell & module factory, rooftop solar and big solar/wind projects.", "Rooftop demand and project wins drive it.", "Homes, companies, DISCOMs", "Wafers, glass", ["chinapv", "glass"], ["adanigreen"], nse="TATAPOWER"),
 N("acme", "dev", "ACME Solar & JSW Energy", "Developers of solar, wind and storage projects that sell power to DISCOMs and SECI.", "Tariff wins and funding costs drive them.", "DISCOMs, SECI", "Modules, turbines", ["waaree", "premier", "suzlon", "inoxwind"], ["adanigreen", "ntpcgreen"], nse="ACMESOLAR"),
 N("ireda", "dev", "IREDA", "Government lender that funds renewable projects.", "Loan growth and bad-loan levels drive it.", "Developers", "Bond markets", [], [], nse="IREDA"),

 # ---------- grid & buyers ----------
 N("pgrid", "grid", "Power Grid & grid-gear makers", "Transmission lines that take power from desert solar/wind parks to cities; gear from Hitachi Energy, GE Vernova T&D.", "Slow lines leave finished solar parks unable to send power.", "DISCOMs", "Transformers, towers, cables", [], [], nse="POWERGRID"),
 N("discom", "grid", "DISCOMs, SECI & companies (buyers)", "State power companies and SECI sign long power deals; companies buy green power for their factories. India had 150.26 GW solar (31 Mar 2026) and 59.20 GW wind (Sep 2026).", "Late payments by state DISCOMs are a long-time risk.", "Homes, farms, factories", "Developers", ["adanigreen", "ntpcgreen", "tatapower", "acme", "pgrid"], [], c="IN", mc="Government"),
]

chain = {
 "id": "solar", "name": "Solar & Wind", "short": "Solar & wind",
 "summary": "Polysilicon and wafers (about 95% China) → Indian cell and module makers (Waaree, Premier, Emmvee, Reliance/Adani plants) and wind-turbine makers (Suzlon, Inox Wind) → developers (Adani Green, NTPC Green, Tata Power, ACME, JSW) funded by IREDA → Power Grid lines → DISCOMs, SECI and companies. India: 150.26 GW solar (Mar 2026), 59.20 GW wind (Sep 2026).",
 "linkNote": "Links show typical supply relationships, not confirmed contracts.",
 "roles": {
  "raw": {"name": "Silicon, wafers & materials", "color": "#64748B"},
  "make": {"name": "Panel / turbine maker", "color": "#F59E0B"},
  "dev": {"name": "Developer / lender", "color": "#10B981"},
  "grid": {"name": "Grid & buyer", "color": "#8B5CF6"}
 },
 "hub": "waaree",
 "weak": ["chinapv", "pgrid"],
 "levels": [
  {"id": "raw", "name": "Silicon, wafers & materials", "icon": "rock"},
  {"id": "make", "name": "Cells, panels & turbines", "icon": "factory"},
  {"id": "dev", "name": "Developers & lenders", "icon": "bolt"},
  {"id": "grid", "name": "Grid & buyers", "icon": "routes"}
 ],
 "nodes": nodes,
 "history": [
  {"date": "7 Feb 2025", "title": "India crosses 100 GW solar", "what": "Installed solar passed 100 GW (100.33 GW at 31 Jan 2025).", "moves": [], "src": S100["src"], "url": S100["url"]},
  {"date": "25 Feb 2026", "title": "US duty shock", "what": "The US proposed preliminary duties of about 126% on Indian solar imports. Waaree and Premier Energies fell up to 10–15% in the day.", "moves": [{"n": "Waaree, Premier Energies", "p": -15, "t": "up to, 25 Feb 2026"}], "src": USD2["src"], "url": USD2["url"]},
  {"date": "31 Mar 2026", "title": "Record year — 150 GW solar", "what": "Solar reached 150.26 GW and wind 56.09 GW; FY26 wind additions of 6.05 GW were the highest ever.", "moves": [], "src": MNRE["src"], "url": MNRE["url"]},
  {"date": "1 Jun 2026", "title": "Indian-made cells become compulsory", "what": "ALMM List-II came into force: eligible projects must use solar cells from approved (Indian) makers. Cells are the bottleneck — India had about 36.6 GW of cell vs 261.7 GW of module capacity in June 2026 (Mercom).", "moves": [], "src": ALM["src"], "url": ALM["url"]},
  {"date": "1 Jul 2026", "title": "Adani Green passes 20 GW", "what": "First Indian company to cross 20 GW of operating renewable capacity.", "moves": [], "src": AG["src"], "url": AG["url"]}
 ],
 "keyPoints": [
  "SOLAR & WIND CHAIN – Key points",
  "• Flow: Polysilicon/wafers (China) → Indian cells & panels (Waaree, Premier) + turbines (Suzlon, Inox) → developers (Adani Green, NTPC Green, Tata Power) → grid → DISCOMs",
  "• India: 150.26 GW solar (31 Mar 2026), 59.20 GW wind (Sep 2026)",
  "• Weak spot 1: China has about 95% of world wafer capacity",
  "• Weak spot 2: cells — India had about 36.6 GW of cells vs 261.7 GW of panels (Jun 2026); Indian cells compulsory from 1 Jun 2026",
  "• Risk: US duties on Indian panels (Feb 2026: Waaree, Premier fell up to 15%)",
  "• NSE to watch: WAAREEENER, PREMIERENE, EMMVEE, SUZLON, INOXWIND, ADANIGREEN, NTPCGREEN, TATAPOWER, ACMESOLAR, IREDA, POWERGRID"
 ]
}

if __name__ == "__main__":
    print(write_chain(sys.argv[1], "solar", chain), "nodes")
