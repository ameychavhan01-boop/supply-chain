import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from common import N, SH, SR, write_chain

# Sources
NV = SR("Bloomberg via Motley Fool / Yahoo Finance", "https://finance.yahoo.com/news/heres-why-nvidia-outperforms-2028-124500060.html", "2025")
NW = SR("Business Standard, 3 Sep 2025", "https://www.business-standard.com/markets/news/netweb-technologies-shares-surge-9-percent-on-rs-1-734-crore-ai-compute-order-125090300500_1.html", "Sep 2025")
NWA = SR("Analytics India Magazine", "https://analyticsindiamag.com/ai-startups/meet-netweb-the-only-indian-company-building-nvidia-certified-gpu-servers", "2025")
AR = SR("DSIJ (company plan)", "https://insights.dsij.in/appmindshare/this-real-estate-construction-infra-company-expands-data-center-capacity-to-28-mw-targets-rs-1200-crore-revenue-by-fy27-and-307-mw-by-fy32-id003", "2025")
NX = SR("The Tech Capital", "https://thetechcapital.com/airtel-deepens-data-centre-push-with-1gw-capacity-target/", "2026")
RM = SR("YourStory, Jun 2026", "https://yourstory.com/2026/06/ril-meta-develop-168-mw-ai-enabled-data-centre-jamnagar", "Jun 2026")
RG = SR("YourStory, Aug 2025", "https://yourstory.com/2025/08/google-cloud-reliance-industries-dedicated-ai-cloud-region-jamnagar-plant", "Aug 2025")
GG = SR("Google India blog", "https://blog.google/intl/en-in/company-news/our-first-ai-hub-in-india-powered-by-a-15-billion-investment/", "Oct 2025")
BIG = SR("Open Magazine", "https://openthemagazine.com/india/silicon-valley-bets-billions-on-india", "Dec 2025")
CB = SR("CBRE India Data Centre Market Monitor H1 2026", "https://www.cbre.com.au/insights/figures/india-data-centre-market-monitor-h1-2026", "H1 2026")
JL = SR("JLL India data centre mid-year 2026", "https://www.jll.com/en-in/insights/market-dynamics/india-data-centers", "mid-2026")

nodes = [
 # ---------- chips & global tech ----------
 N("nvda", "chip", "Nvidia", "Designs the GPUs (AI chips) that train and run AI models — about 86% of all AI-accelerator sales in 2025.", "Almost every AI data centre needs its chips; export rules and supply limits decide who gets them.", "Netweb, cloud companies, IndiaAI", "TSMC", ["tsmc"], ["amdetc"], c="US", x="NASDAQ: NVDA", mc="Mega",
   s=SH(86, "≈86% of world AI-accelerator sales (2025, Bloomberg estimate)", NV, True)),
 N("tsmc", "chip", "TSMC", "Taiwan contract chip maker — makes Nvidia's AI chips.", "A problem in Taiwan would hit AI chip supply worldwide.", "Nvidia, AMD, Google, Amazon", "Chip machines (ASML)", [], [], c="TW", x="NYSE: TSM", mc="Mega"),
 N("amdetc", "chip", "AMD & big-tech's own AI chips", "Other AI chips: AMD GPUs and in-house chips from Google, Amazon, Microsoft and Meta.", "They gain if Nvidia chips are short or costly.", "Cloud companies", "TSMC", ["tsmc"], ["nvda"], c="US", x="NASDAQ: AMD", mc="Mega"),

 # ---------- servers & IT gear ----------
 N("netweb", "server", "Netweb Technologies", "India's only maker of Nvidia-certified GPU servers (Tyrone brand). Won a ₹1,734 crore IndiaAI order for Blackwell servers (Sep 2025).", "AI server orders — and getting Nvidia chips on time — drive it.", "IndiaAI Mission, data centres, research labs", "Nvidia GPUs, memory", ["nvda"], [], nse="NETWEB"),
 N("bbox", "server", "Black Box", "Builds the network and IT inside data centres (cabling, racks, networking) for big tech customers.", "Data-centre build-outs in the US and India drive orders.", "Hyperscalers, enterprises", "Network gear makers", [], [], nse="BBOX"),
 N("stl", "server", "STL & HFCL (optical fibre)", "Indian optical-fibre and cable makers — data centres are joined by fibre.", "Fibre demand from data centres and telecom drives it.", "Airtel, Jio, data centres", "Glass preform, chemicals", [], [], nse="STLTECH"),

 # ---------- power & cooling ----------
 N("cgpower", "power", "CG Power", "Transformers, motors and switchgear — every data centre needs big transformers to take grid power.", "Transformer orders from data centres and the grid drive it.", "Power utilities, data centres, industry", "Copper, electrical steel", [], ["powerindia", "gvtd"], nse="CGPOWER"),
 N("powerindia", "power", "Hitachi Energy India", "Transformers, grid connections and HVDC links — brings large blocks of power to data-centre parks.", "Grid and data-centre power demand drive it.", "Power Grid, utilities, data centres", "Parent Hitachi Energy", [], ["gvtd", "cgpower"], nse="POWERINDIA"),
 N("gvtd", "power", "GE Vernova T&D India", "Transformers, switchgear and substations for the power grid.", "Grid build-out to feed new loads (like data centres) drives it.", "Power Grid, utilities", "Parent GE Vernova", [], ["powerindia", "cgpower"], nse="GVT&D"),
 N("schneider", "power", "Schneider Electric Infrastructure", "Distribution transformers and power equipment; its parent group is a big data-centre power & cooling supplier.", "Data-centre and industrial power spending drives it.", "Utilities, data centres, industry", "Parent Schneider Electric", [], ["cgpower"], nse="SCHNEIDER"),
 N("cummins", "power", "Cummins India", "Diesel generators — data centres keep backup gensets so servers never switch off.", "New data-centre capacity adds genset demand.", "Data centres, hospitals, factories", "Parent Cummins", [], [], nse="CUMMINSIND"),
 N("bluestar", "power", "Blue Star", "Air-conditioning and cooling systems for buildings and data centres.", "AI racks run hot — cooling demand rises with every new hall.", "Data centres, offices, factories", "Compressors, copper", [], [], nse="BLUESTARCO"),
 N("cables", "power", "Polycab & KEI (power cables)", "Power cables that carry electricity inside and into data-centre campuses.", "Every new campus needs kilometres of cable.", "Builders, utilities, data centres", "Copper, aluminium", [], [], nse="POLYCAB"),

 # ---------- data-centre operators ----------
 N("nxtra", "dc", "Nxtra (Bharti Airtel)", "Airtel's data-centre arm — about 250 MW of power capacity across 14 large and 120+ edge sites; target 1 GW.", "Cloud and AI demand drives it; it is part of Bharti Airtel.", "Cloud companies, banks, government", "Power gear, cooling, fibre", ["cgpower", "cummins", "bluestar", "stl", "cables"], ["anantraj", "otherdc"], nse="BHARTIARTL"),
 N("reliance", "dc", "Reliance (Jamnagar AI data centres)", "Building gigawatt-scale AI data centres at Jamnagar on its own green power; Google Cloud region there; 168 MW centre with Meta.", "Big partner deals (Google, Meta) drive it.", "Google Cloud, Meta, Jio, enterprises", "Nvidia chips, power gear, own solar", ["nvda", "powerindia", "cgpower", "bluestar"], ["nxtra"], nse="RELIANCE"),
 N("anantraj", "dc", "Anant Raj", "Delhi-NCR builder now running data centres — 28 MW today, plan 63 MW by FY27 and 307 MW by FY32.", "Leasing new halls on time drives it.", "Cloud and enterprise tenants", "Power gear, cooling", ["cgpower", "cummins", "bluestar", "cables"], ["nxtra", "otherdc"], nse="ANANTRAJ"),
 N("techno", "dc", "Techno Electric & Engineering", "Power-grid builder that has started its own data-centre business (Techno Digital).", "Grid EPC orders and new data-centre projects drive it.", "Utilities, data-centre tenants", "Power gear", ["powerindia"], [], nse="TECHNOE"),
 N("otherdc", "dc", "Other big operators (CtrlS, STT GDC India, Sify, Yotta, NTT)", "Large private / foreign-owned data-centre operators in Mumbai, Chennai, Hyderabad, Delhi-NCR.", "They compete for the same cloud tenants, land and power.", "Cloud companies, banks", "Power gear, cooling", ["cgpower", "cummins", "bluestar"], ["nxtra", "anantraj"], c="IN", mc="Mixed"),

 # ---------- users ----------
 N("hyper", "use", "Cloud giants (Google, Microsoft, Amazon, Meta)", "Google: $15 bn AI hub in Visakhapatnam (2026–30). Microsoft: $17.5 bn (2026–29). Amazon: about $35 bn by 2030.", "Their spending plans decide how many data centres India builds.", "Indian businesses, apps, AI users", "Data-centre operators, Nvidia", ["nvda", "amdetc", "nxtra", "reliance", "anantraj", "otherdc"], [], c="US", mc="Mega"),
 N("indiaai", "use", "IndiaAI Mission (Government)", "Government programme buying shared GPU computing for Indian AI start-ups and labs.", "Its tenders drive orders for Netweb and GPU-cloud operators.", "Start-ups, researchers", "Netweb, data-centre operators", ["netweb", "otherdc"], [], c="IN", mc="Government"),
 N("cos", "use", "Banks, apps & companies", "Banks (data must stay in India), apps, video and e-commerce — the base load of Indian data centres.", "Digital growth and data-local rules drive demand.", "", "Data-centre operators", ["nxtra", "otherdc", "anantraj", "reliance"], [], c="IN", mc="Users"),
]

chain = {
 "id": "dc", "name": "AI & Data Centres", "short": "Data centres",
 "summary": "AI chips (Nvidia, made by TSMC) → servers (Netweb) and network gear → data centres that need huge power (transformers from CG Power, Hitachi Energy, GE Vernova T&D), backup gensets (Cummins) and cooling (Blue Star) → operators (Airtel's Nxtra, Reliance, Anant Raj and others) → cloud giants, IndiaAI and Indian companies. India had about 1.75 GW operating in H1 2026 (CBRE), heading to about 2 GW by end-2026.",
 "linkNote": "Links show typical supply relationships, not confirmed contracts.",
 "roles": {
  "chip": {"name": "AI chips", "color": "#64748B"},
  "server": {"name": "Servers, network & fibre", "color": "#0EA5E9"},
  "power": {"name": "Power & cooling gear", "color": "#F59E0B"},
  "dc": {"name": "Data-centre operator", "color": "#10B981"},
  "use": {"name": "User", "color": "#8B5CF6"}
 },
 "hub": "nxtra",
 "weak": ["nvda", "tsmc"],
 "levels": [
  {"id": "chip", "name": "AI chips", "icon": "chip"},
  {"id": "server", "name": "Servers, network & fibre", "icon": "cube"},
  {"id": "power", "name": "Power, backup & cooling", "icon": "bolt"},
  {"id": "dc", "name": "Data-centre operators", "icon": "factory"},
  {"id": "use", "name": "Users", "icon": "cart"}
 ],
 "nodes": nodes,
 "history": [
  {"date": "Aug 2025", "title": "Reliance + Google Cloud at Jamnagar", "what": "Google Cloud agreed to run a dedicated AI cloud region in Jamnagar; Reliance designs, builds and powers the buildings with its green energy and Jio fibre.", "moves": [], "src": RG["src"], "url": RG["url"]},
  {"date": "3 Sep 2025", "title": "Netweb wins ₹1,734 crore AI order", "what": "Netweb got an order for Nvidia Blackwell AI servers for the IndiaAI Mission (delivery from late FY26 into H1 FY27). The share jumped about 9% that day.", "moves": [{"n": "Netweb", "p": 9, "t": "3 Sep 2025"}], "src": NW["src"], "url": NW["url"]},
  {"date": "14 Oct 2025", "title": "Google's $15 bn Vizag AI hub", "what": "Google announced its first AI hub in India — about $15 billion over 2026–2030 in Visakhapatnam, with gigawatt-scale data centres, new power and a subsea cable landing.", "moves": [], "src": GG["src"], "url": GG["url"]},
  {"date": "Dec 2025", "title": "Microsoft and Amazon follow", "what": "Microsoft announced $17.5 billion for India (2026–29) and Amazon about $35 billion by 2030 (reports vary), much of it for cloud and AI.", "moves": [], "src": BIG["src"], "url": BIG["url"]},
  {"date": "Jun 2026", "title": "Reliance–Meta 168 MW data centre", "what": "Reliance will build a 168 MW AI-ready data centre in Jamnagar and Meta will lease it; renewable power and desalinated sea water for cooling.", "moves": [], "src": RM["src"], "url": RM["url"]},
  {"date": "H1 2026", "title": "India near 1.75 GW", "what": "CBRE counted about 1.75 GW of operating data-centre capacity after H1 2026 and expects about 2 GW by the end of 2026. JLL sees 6 GW by 2029.", "moves": [], "src": CB["src"], "url": CB["url"]}
 ],
 "keyPoints": [
  "AI & DATA CENTRES CHAIN – Key points",
  "• Flow: AI chips (Nvidia/TSMC) → servers (Netweb) → power + cooling gear → operators (Nxtra, Reliance, Anant Raj) → Google, Microsoft, Amazon, IndiaAI, banks",
  "• India: about 1.75 GW operating in H1 2026 (CBRE), about 2 GW by end-2026; JLL sees 6 GW by 2029",
  "• Big promises: Google $15 bn (Vizag), Microsoft $17.5 bn, Amazon about $35 bn",
  "• Weak spot: one chip supplier — Nvidia had about 86% of AI-chip sales in 2025, all made by TSMC in Taiwan",
  "• Hidden winners: power gear (transformers, gensets, cables) and cooling — every MW of servers needs them",
  "• NSE to watch: NETWEB, ANANTRAJ, BHARTIARTL, RELIANCE, CGPOWER, POWERINDIA, GVT&D, CUMMINSIND, BLUESTARCO, BBOX"
 ]
}

if __name__ == "__main__":
    print(write_chain(sys.argv[1], "dc", chain), "nodes")
