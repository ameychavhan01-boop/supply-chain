import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from common import N, SH, SR, write_chain

TR = SR("TRAI data via TelecomTalk", "https://telecomtalk.info/jio-airtel-vi-bsnl-users-sep2026-trai/1013320/", "Sep 2026")

nodes = [
 # ---------- equipment & chips ----------
 N("ericsson", "gear", "Ericsson", "Swedish maker of 4G/5G radio network equipment — a main supplier to Airtel and Jio.", "Operator capex cycles drive it.", "Airtel, Jio, Vi", "Chips", ["qualcomm"], ["nokia", "samsungnet"], c="SE", x="NASDAQ: ERIC", mc="Large"),
 N("nokia", "gear", "Nokia", "Finnish maker of mobile and fibre network equipment.", "Operator capex cycles drive it.", "Airtel, Jio, Vi", "Chips", [], ["ericsson", "samsungnet"], c="FI", x="NYSE: NOK", mc="Large"),
 N("samsungnet", "gear", "Samsung Networks", "Samsung's network-equipment arm — supplies 4G/5G gear in India.", "Operator capex cycles drive it.", "Jio, Airtel, Vi", "", [], ["ericsson", "nokia"], c="KR", x="KRX: 005930", mc="Mega"),
 N("qualcomm", "gear", "Qualcomm", "US maker of phone modem/processor chips and 5G technology.", "Phone sales and 5G upgrades drive it.", "Phone makers, network makers", "TSMC", [], [], c="US", x="NASDAQ: QCOM", mc="Mega"),
 N("tejasnet", "gear", "Tejas Networks", "Tata group maker of telecom network gear — built the radio part of BSNL's homegrown 4G network.", "BSNL orders drive it; it swings when orders end.", "BSNL, operators, BharatNet", "Chips", [], ["iti"], nse="TEJASNET"),
 N("iti", "gear", "ITI Ltd", "State-owned telecom equipment maker (oldest PSU, 1948).", "Government orders drive it.", "BSNL, government", "", [], ["tejasnet"], nse="ITI"),
 N("hfcl", "gear", "HFCL", "Makes optical fibre, fibre cables and telecom equipment; also builds networks.", "Fibre demand from 5G, data centres and BharatNet drives it.", "Operators, BharatNet, exports", "Glass preform", [], ["stltech"], nse="HFCL"),
 N("stltech", "gear", "Sterlite Technologies (STL)", "Optical fibre cable maker.", "Fibre demand and global prices drive it.", "Operators, data centres", "Glass preform", [], ["hfcl"], nse="STLTECH"),

 # ---------- network infrastructure ----------
 N("industower", "infra", "Indus Towers", "India's biggest mobile-tower company; Airtel owns about half. Vodafone Idea is a big customer.", "Its earnings depend on Vodafone Idea paying its dues on time.", "Airtel, Vi, Jio, BSNL", "Power, steel towers", [], [], nse="INDUSTOWER"),
 N("railtel", "infra", "RailTel", "State-owned company that runs an optical-fibre network along railway tracks; sells bandwidth and IT projects.", "Government and railway orders drive it.", "Railways, government, operators", "HFCL/STL fibre", ["hfcl", "stltech"], [], nse="RAILTEL"),
 N("spectrum", "infra", "Government spectrum (DoT)", "The Department of Telecommunications sells airwaves (spectrum) in auctions and collects licence fees (AGR).", "Auction prices and AGR rules decide operators' debt.", "All operators", "", [], [], c="IN", mc="Government"),
 N("starlink", "infra", "Starlink (SpaceX)", "Satellite internet — got Indian licences in 2025; Airtel and Jio signed resale deals.", "Could compete in rural broadband; launch and pricing still being settled.", "Airtel, Jio (resale), homes", "", [], [], c="US", mc="Unlisted"),

 # ---------- operators ----------
 N("jio", "op", "Jio Platforms (Reliance Jio)", "India's No.1 mobile operator (≈39% of wireless users, Sep 2026). Listed separately on 28 Oct 2026 (NSE: JPL) at a 21% premium.", "Tariff hikes and 5G/broadband growth drive it.", "Mobile & home users", "Ericsson, Samsung, Nokia, towers", ["ericsson", "samsungnet", "nokia", "spectrum", "industower"], ["airtel"], x="NSE: JPL", mc="Mega", s=SH(39.3, "≈39.3% of India's wireless subscribers (Sep 2026)", TR, True)),
 N("airtel", "op", "Bharti Airtel", "India's No.2 mobile operator (≈38% of users) — highest earnings per user; also in Africa.", "Tariff hikes and premium users drive it.", "Mobile, home & business users", "Ericsson, Nokia, Indus Towers", ["ericsson", "nokia", "industower", "spectrum"], ["jio"], nse="BHARTIARTL", s=SH(38.0, "≈38% of India's wireless subscribers (Sep 2026)", TR, True)),
 N("idea", "op", "Vodafone Idea (Vi)", "No.3 operator (≈15% of users), heavily in debt; the government is its biggest shareholder after turning dues into shares.", "AGR relief, fundraising and losing users drive it.", "Mobile users", "Indus Towers, Ericsson, Nokia, Samsung", ["industower", "ericsson", "nokia", "samsungnet", "spectrum"], ["jio", "airtel"], nse="IDEA", s=SH(15.4, "≈15.4% of India's wireless subscribers (Sep 2026)", TR, True)),
 N("bhartihexa", "op", "Bharti Hexacom", "Airtel's company for Rajasthan and the North-East circles; listed April 2024.", "Same as Airtel — tariff hikes drive it.", "Mobile users (Rajasthan, North-East)", "Airtel network", ["airtel", "industower"], [], nse="BHARTIHEXA"),
 N("bsnl", "op", "BSNL", "State-owned operator (≈7% of users); launched its homegrown 4G network in Sep 2025 (C-DOT core, Tejas radio, TCS integration).", "Government funding decides its rollout.", "Mobile users, government", "Tejas, TCS, ITI", ["tejasnet", "tcs", "iti", "spectrum"], [], c="IN", mc="Unlisted (govt)"),
 N("tcs", "op", "TCS (network integrator)", "India's biggest IT firm — system integrator for BSNL's homegrown 4G network.", "BSNL orders are a small part of its business.", "BSNL", "Tejas, C-DOT", ["tejasnet"], [], nse="TCS"),

 # ---------- enterprise & wholesale ----------
 N("tatacomm", "ent", "Tata Communications", "Global data network company with its own undersea internet cables; sells network, cloud and security services to companies.", "Corporate network spending drives it.", "Global companies, operators, cloud firms", "Undersea cables, data centres", ["hfcl"], [], nse="TATACOMM"),
 N("ttml", "ent", "Tata Teleservices (Maharashtra) — TTML", "Business connectivity and cloud services in Maharashtra and Goa (Tata Tele Business Services); carries heavy debt.", "Debt and Tata group support drive it.", "Small & large businesses", "Network partners", ["airtel"], ["tatacomm"], nse="TTML"),

 # ---------- devices ----------
 N("dixon", "dev", "Dixon Technologies", "Makes smartphones in India for brands like Motorola and Xiaomi (contract manufacturer).", "Phone demand and PLI incentives drive it.", "Phone brands", "Chips, displays", ["qualcomm"], [], nse="DIXON"),
 N("apple", "dev", "Apple", "iPhones — now also made in India (Foxconn, Tata Electronics).", "Premium phone demand drives 5G data use.", "Users", "Chips, assemblers", [], ["samsungphone"], c="US", x="NASDAQ: AAPL", mc="Mega"),
 N("samsungphone", "dev", "Samsung (phones)", "Big smartphone seller in India; makes phones at Noida.", "Phone demand drives it.", "Users", "Chips", ["qualcomm"], ["apple"], c="KR", x="KRX: 005930", mc="Mega"),

 # ---------- users ----------
 N("mobileusers", "use", "Mobile & home broadband users", "About 1.3 billion wireless subscribers in India (2026).", "Tariff hikes raise operator profits; users move to cheaper plans if prices rise too fast.", "", "Jio, Airtel, Vi, BSNL", ["jio", "airtel", "idea", "bsnl", "bhartihexa", "apple", "samsungphone", "dixon"], c="IN", mc="Users"),
 N("bizusers", "use", "Businesses, data centres & government", "Companies buying data links, cloud and security; government networks (BharatNet, railways).", "IT and AI data-centre growth drives demand.", "", "Tata Comm, Airtel, RailTel, TTML", ["tatacomm", "ttml", "railtel", "airtel", "jio"], c="IN", mc="Users"),
]

chain = {
 "id": "telecom", "name": "Telecom", "short": "Telecom",
 "summary": "Network gear (Ericsson, Nokia, Samsung, Tejas), fibre (HFCL, STL) and towers (Indus Towers) + government spectrum → mobile operators Jio (≈39%), Airtel (≈38%), Vodafone Idea (≈15%) and BSNL (≈7%) → 1.3 billion mobile users and businesses. Tariff hikes, Vi's AGR dues and 5G/satellite competition drive the sector.",
 "linkNote": "Links show typical supply relationships, not confirmed contracts.",
 "roles": {
  "gear": {"name": "Network equipment & fibre", "color": "#0EA5E9"},
  "infra": {"name": "Towers, fibre networks & spectrum", "color": "#64748B"},
  "op": {"name": "Mobile operator", "color": "#F59E0B"},
  "ent": {"name": "Business & global data services", "color": "#10B981"},
  "dev": {"name": "Phones", "color": "#EC4899"},
  "use": {"name": "Users", "color": "#8B5CF6"}
 },
 "hub": "airtel",
 "weak": ["idea", "spectrum"],
 "levels": [
  {"id": "gear", "name": "Network equipment & fibre", "icon": "gear"},
  {"id": "infra", "name": "Towers, fibre & spectrum", "icon": "routes"},
  {"id": "op", "name": "Mobile operators", "icon": "phone"},
  {"id": "ent", "name": "Business & global data", "icon": "globe"},
  {"id": "dev", "name": "Phones", "icon": "phone"},
  {"id": "use", "name": "Users", "icon": "cart"}
 ],
 "nodes": nodes,
 "history": [
  {"date": "24 Oct 2019", "title": "AGR shock", "what": "The Supreme Court agreed with the government's wide meaning of 'adjusted gross revenue' (AGR), so telecom companies suddenly owed about ₹92,000 crore of old licence fees plus interest. Vodafone Idea crashed; Airtel fell up to about 10% in the day before recovering.", "moves": [{"n": "Vodafone Idea", "p": -23, "t": "24 Oct 2019"}, {"n": "Bharti Airtel", "p": -9.7, "t": "intraday low, 24 Oct 2019 (recovered)"}], "src": "Business Standard (PTI)", "url": "https://www.business-standard.com/article/pti-stories/telecom-stocks-plummet-vodafone-idea-crashes-23-pc-after-sc-order-119102401005_1.html"},
  {"date": "27–28 Jun 2024", "title": "Big mobile tariff hikes", "what": "Jio raised tariffs about 12–27% (from 3 Jul 2024); Airtel and Vi followed with 10–24%. Telecom shares rose up to 5% and Airtel hit a record high.", "moves": [{"n": "Bharti Airtel", "p": 5, "t": "up to, intraday 28 Jun 2024"}], "src": "Business Standard", "url": "https://www.business-standard.com/markets/news/tariff-hike-impact-airtel-soars-5-hits-new-high-ril-mcap-tops-rs-21-trn-124062800161_1.html"},
  {"date": "27 Sep 2025", "title": "BSNL's homegrown 4G", "what": "The PM launched BSNL's fully Indian 4G network — core by C-DOT, radio by Tejas Networks, integration by TCS.", "moves": [], "src": "PIB", "url": "https://static.pib.gov.in/WriteReadData/specificdocs/documents/2025/sep/doc2025928650101.pdf"},
  {"date": "31 Dec 2025", "title": "Vi AGR dues frozen", "what": "The Cabinet froze Vodafone Idea's AGR dues at ₹87,695 crore with a 5-year moratorium. Investors had hoped for a waiver, so the stock fell up to 16%.", "moves": [{"n": "Vodafone Idea", "p": -16, "t": "up to, 31 Dec 2025"}], "src": "Angel One", "url": "https://www.angelone.in/news/stocks/vodafone-idea-share-price-slide-16-percent-despite-rs-87695-crore-agr-relief"},
  {"date": "May 2026", "title": "Vi AGR dues cut 27%", "what": "After reassessment the government cut Vi's AGR dues by ₹23,649 crore to ₹64,046 crore, payable over 10 years. Shares rose up to 10%.", "moves": [{"n": "Vodafone Idea", "p": 10, "t": "up to, May 2026"}], "src": "Kotak Neo", "url": "https://www.kotakneo.com/news/market-news/vodafone-idea-agr-dues-cut-share-price-rise/"},
  {"date": "28 Oct 2026", "title": "Jio Platforms lists", "what": "India's largest IPO (about ₹30,000 crore at ₹1,119 a share) listed at ₹1,358 — a 21.36% premium.", "moves": [{"n": "Jio Platforms", "p": 21.36, "t": "listing vs issue price"}], "src": "Inc42", "url": "https://inc42.com/buzz/jio-platforms-lists-at-21-36-premium-after-indias-largest-ipo/"}
 ],
 "keyPoints": [
  "TELECOM CHAIN – Key points",
  "• Flow: Network gear + fibre + towers + spectrum → Jio, Airtel, Vi, BSNL → 1.3 billion users & businesses",
  "• Market share (Sep 2026, TRAI): Jio ≈39%, Airtel ≈38%, Vi ≈15%, BSNL ≈7%",
  "• Tariff hikes = biggest profit driver (last big hike Jul 2024, +10–27%)",
  "• Weak spot: Vodafone Idea debt → affects Indus Towers (Vi is a big customer)",
  "• Jio Platforms listed 28 Oct 2026 (NSE: JPL), +21% on debut",
  "• BSNL 4G uses Indian gear: Tejas Networks + TCS + C-DOT",
  "• NSE to watch: BHARTIARTL, JPL, IDEA, INDUSTOWER, BHARTIHEXA, TATACOMM, HFCL, TEJASNET"
 ]
}

if __name__ == "__main__":
    print(write_chain(sys.argv[1], "telecom", chain), "nodes")
