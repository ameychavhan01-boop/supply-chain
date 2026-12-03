import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from common import N, SH, SR, write_chain

nodes = [
 # ---------- fibres ----------
 N("cotton", "fibre", "Cotton (Indian farmers & imports)", "Main raw material for Indian textiles; India also imports cotton (US, Brazil, Australia). India's 2025-26 crop (~290 lakh bales) was below mill demand.", "Cotton prices and import duty decide mill profits.", "Spinning mills", "Farmers, Cotton Corporation of India", [], [], c="IN", mc="Commodity"),
 N("reliance", "fibre", "Reliance Industries (polyester)", "India's biggest maker of polyester fibre and yarn.", "Crude-oil-linked prices change polyester costs.", "Mills, garment makers", "PTA, MEG", [], [], nse="RELIANCE"),
 N("grasim", "fibre", "Grasim Industries (viscose)", "Aditya Birla group — world's biggest viscose staple fibre (VSF) maker.", "Viscose prices and Chinese supply drive it.", "Spinning mills, fabric makers", "Wood pulp", [], [], nse="GRASIM"),

 # ---------- spinning, fabric & home textiles ----------
 N("vtl", "mill", "Vardhman Textiles", "Big yarn and fabric maker (Ludhiana) — also acrylic fibre and threads.", "Cotton prices and yarn demand drive it.", "Fabric & garment makers, exporters", "Cotton, polyester, viscose", ["cotton", "reliance", "grasim"], ["kprmill", "trident"], nse="VTL"),
 N("kprmill", "mill", "KPR Mill", "Integrated yarn → fabric → garments (big knitwear exporter) plus sugar and ethanol (Tamil Nadu).", "Garment exports (US/EU), cotton prices and ethanol drive it.", "Global apparel brands, exporters", "Cotton", ["cotton"], ["vtl"], nse="KPRMILL"),
 N("trident", "mill", "Trident", "Yarn, terry towels, bed linen and paper (Punjab, Madhya Pradesh).", "US home-textile orders drive it.", "US & global retailers", "Cotton", ["cotton"], ["welspunliv"], nse="TRIDENT"),
 N("welspunliv", "mill", "Welspun Living", "One of the world's biggest home-textile makers — towels, bed sheets and rugs, mainly for US retailers.", "US demand and US tariffs drive it.", "US & UK retailers", "Cotton, yarn", ["cotton", "vtl"], ["trident"], nse="WELSPUNLIV"),
 N("arvind", "mill", "Arvind Ltd", "Big denim and woven-fabric maker; also garments and advanced materials.", "Global brands' orders drive it.", "Global apparel brands", "Cotton", ["cotton"], ["vtl"], x="NSE: ARVIND", mc="Small"),
 N("swancorp", "mill", "Swan Corp (formerly Swan Energy)", "Started as a textile mill (1909); now a diversified group — textiles, shipbuilding (Swan Defence, Pipavav), energy and real estate. Renamed Jul 2025.", "Its shipbuilding and energy projects drive it more than textiles.", "Various", "", [], [], nse="SWANCORP"),

 # ---------- garments, brands & retail ----------
 N("gokex", "brand", "Gokaldas Exports", "Large garment exporter (Bengaluru) — makes clothes for US and European brands.", "US tariffs and brand orders drive it.", "US & European apparel brands", "Fabric mills", ["vtl", "arvind"], ["kprmill"], x="NSE: GOKEX", mc="Small"),
 N("pageind", "brand", "Page Industries", "Exclusive Jockey licensee in India (and nearby countries) and Speedo licensee — innerwear and athleisure.", "Indian consumer demand drives it.", "Indian shoppers, 1,500+ Jockey stores", "Cotton yarn, fabric", ["vtl", "kprmill"], [], nse="PAGEIND"),
 N("trent", "brand", "Trent (Westside, Zudio)", "Tata group fashion retailer — Zudio is a fast-growing value fashion chain.", "Store expansion and consumer spending drive it.", "Indian shoppers", "Garment makers", ["kprmill", "gokex"], [], nse="TRENT"),
 N("bdvn", "brand", "Bangladesh & Vietnam garment exporters", "India's main rivals in garment exports to the US and Europe.", "Their lower US tariffs vs India shift orders between countries.", "US & EU brands", "", [], ["gokex", "kprmill"], c="BD", mc="Competitors"),

 # ---------- buyers ----------
 N("usretail", "use", "US retailers & brands", "The biggest buyers of Indian home textiles and garments.", "US tariffs on India (50% from Aug 2025, cut to 18% under the Feb 2026 deal) swing orders.", "", "Welspun, Trident, KPR, Gokaldas", ["welspunliv", "trident", "kprmill", "gokex", "arvind"], c="US", mc="Buyers"),
 N("eubuy", "use", "UK & EU buyers", "Second-biggest export market; India–UK trade deal (signed Jul 2025) will cut UK duties on Indian textiles.", "Trade deals and demand decide orders.", "", "Indian exporters", ["welspunliv", "kprmill", "gokex", "arvind"], c="WW", mc="Buyers"),
 N("indshop", "use", "Indian shoppers", "Buy innerwear, fashion and home textiles.", "Income growth and GST changes decide demand.", "", "Page, Trent, mills", ["pageind", "trent", "welspunliv", "trident"], c="IN", mc="Users"),
]

chain = {
 "id": "textile", "name": "Textiles & Apparel", "short": "Textiles",
 "summary": "Cotton (farmers & imports), polyester (Reliance) and viscose (Grasim) → spinning, fabric & home-textile mills (Vardhman, KPR Mill, Trident, Welspun Living, Arvind) → garment exporters and brands (Gokaldas, Page/Jockey, Trent) → US & European retailers and Indian shoppers. Biggest swing factors: US tariffs and cotton prices.",
 "linkNote": "Links show typical supply relationships, not confirmed contracts.",
 "roles": {
  "fibre": {"name": "Fibre", "color": "#84CC16"},
  "mill": {"name": "Spinning, fabric & home textiles", "color": "#0EA5E9"},
  "brand": {"name": "Garments, brands & retail", "color": "#F59E0B"},
  "use": {"name": "Buyers", "color": "#8B5CF6"}
 },
 "hub": "welspunliv",
 "weak": ["cotton", "usretail"],
 "levels": [
  {"id": "fibre", "name": "Fibres", "icon": "leaf"},
  {"id": "mill", "name": "Mills & home textiles", "icon": "thread"},
  {"id": "brand", "name": "Garments, brands & retail", "icon": "cart"},
  {"id": "use", "name": "Buyers", "icon": "globe"}
 ],
 "nodes": nodes,
 "history": [
  {"date": "6 Aug 2024", "title": "Bangladesh crisis", "what": "Political turmoil in Bangladesh (a garment-export rival) made investors expect orders to shift to India. Indian garment and textile shares jumped to record highs, but the gains faded within weeks.", "moves": [{"n": "Gokaldas Exports", "p": 18.7, "t": "intraday, 6 Aug 2024"}, {"n": "KPR Mill", "p": 16.7, "t": "intraday, 6 Aug 2024"}], "src": "Business Standard", "url": "https://www.business-standard.com/markets/news/crisis-in-bangladesh-textile-stocks-zoom-gokaldas-kitex-rally-up-to-11-124080600244_1.html"},
  {"date": "18 Aug 2025", "title": "Cotton import duty removed", "what": "India removed the 11% duty on cotton imports (first till 30 Sep, then extended to 31 Dec 2025) to cut mills' costs; another waiver ran 1 Jun–30 Oct 2026.", "moves": [], "src": "Business Standard", "url": "https://www.business-standard.com/economy/news/centre-removes-cotton-import-duty-textile-industry-relief-125081801441_1.html"},
  {"date": "27–28 Aug 2025", "title": "US 50% tariff on India", "what": "The US doubled tariffs on Indian goods to 50%. Textile exporters with big US sales fell; many dropped 6–19% over the following weeks.", "moves": [{"n": "Welspun Living, Alok, others", "p": -4, "t": "up to, 28 Aug 2025"}], "src": "Business Standard", "url": "https://www.business-standard.com/markets/news/welspun-living-alok-industries-garware-technical-vedant-fashion-textile-stocks-slip-up-to-4-percent-on-us-tariff-jitters-125082800341_1.html"},
  {"date": "3 Feb 2026", "title": "India–US trade deal", "what": "The US cut tariffs on Indian goods to 18%. Textile stocks jumped close to their 20% upper limits.", "moves": [{"n": "Welspun Living", "p": 19.85, "t": "3 Feb 2026, BSE"}, {"n": "Vardhman Textiles", "p": 19.6, "t": "3 Feb 2026, BSE"}, {"n": "Trident", "p": 19.52, "t": "3 Feb 2026, BSE"}], "src": "Deccan Herald (PTI)", "url": "https://www.deccanherald.com/business/markets/textile-leather-stocks-jump-on-india-us-trade-deal-3884410"}
 ],
 "keyPoints": [
  "TEXTILES & APPAREL – Key points",
  "• Flow: Cotton/polyester/viscose → mills (Vardhman, KPR, Trident, Welspun) → garment exporters & brands → US/EU retailers & Indian shoppers",
  "• Biggest risk: US tariffs — 50% (Aug 2025) crashed exporters; cut to 18% (Feb 2026) → stocks +20%",
  "• Cotton prices & import duty decide mill margins",
  "• Rivals: Bangladesh & Vietnam garment makers",
  "• Domestic plays: Page Industries (Jockey), Trent (Zudio)",
  "• NSE to watch: WELSPUNLIV, KPRMILL, TRIDENT, VTL, PAGEIND, TRENT"
 ]
}

if __name__ == "__main__":
    print(write_chain(sys.argv[1], "textile", chain), "nodes")
