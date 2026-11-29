import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from common import N, SH, SR, write_chain

IEA = SR("IEA – Rare earth elements report", "https://www.iea.org/reports/rare-earth-elements/executive-summary", "2025")
IEAM = SR("IEA – China's share in rare earth magnet production", "https://www.iea.org/data-and-statistics/charts/china-s-share-in-rare-earth-magnet-production-2024", "2024")

nodes = [
 # ---------- mining ----------
 N("chinamine", "mine", "China rare earth mining (Northern Rare Earth & others)", "China mines about 60% of the world's magnet rare earths (2024); biggest listed miner is China Northern Rare Earth.", "Mining quotas and export rules set world supply.", "Chinese refiners", "", [], ["lynas", "mpmat"], c="CN", x="SSE: 600111", mc="Large", s=SH(60, "≈60% of mined magnet rare earths (2024)", IEA, True)),
 N("myanmar", "mine", "Myanmar mines", "Big source of heavy rare earths, mostly shipped to China for processing.", "Civil war and border closures disrupt supply.", "Chinese refiners", "", [], [], c="MM", mc="Commodity"),
 N("lynas", "mine", "Lynas Rare Earths", "Australian miner — the biggest rare earth producer outside China (refines in Malaysia).", "New non-China capacity and Western support drive it.", "Magnet makers in Japan & West", "", [], ["mpmat"], c="AU", x="ASX: LYC", mc="Mid"),
 N("mpmat", "mine", "MP Materials", "Runs the Mountain Pass mine in the US; building US magnet supply with Pentagon backing (2025).", "US government support and prices drive it.", "US magnet users", "", [], ["lynas"], c="US", x="NYSE: MP", mc="Mid"),
 N("irel", "mine", "IREL (India) Ltd", "State-owned company that mines beach-sand minerals (monazite) and makes rare earth oxides in India.", "India's push for local magnets depends on it.", "Indian magnet makers, defence, DAE", "Beach sands (Kerala, Odisha, Tamil Nadu)", [], [], c="IN", mc="Unlisted (govt)"),

 # ---------- refining & magnets ----------
 N("chinarefine", "mag", "Chinese refiners & magnet makers (JL Mag & others)", "China refines over 90% of rare earths and makes about 94% of sintered permanent magnets (2024).", "Export licences from China decide whether the world's factories run.", "Car, EV, electronics, wind and defence makers", "Chinese & Myanmar mines", ["chinamine", "myanmar"], [], c="CN", x="SZSE: 300748", mc="Mid", s=SH(94, "≈94% of sintered permanent magnet production (2024)", IEAM, True)),
 N("repm", "mag", "India magnet scheme (REPM)", "₹7,280 crore scheme (Nov 2025) to build 6,000 tonnes a year of rare earth magnet capacity in India — oxide → metal → alloy → magnet.", "Will cut import dependence only after 2-year build time.", "Indian auto, electronics, defence", "IREL oxides", ["irel"], [], c="IN", mc="Government"),
 N("japanmag", "mag", "Japanese magnet makers (Shin-Etsu, Proterial)", "Main non-China makers of high-grade magnets.", "Use Lynas supply; growing as buyers diversify from China.", "Global carmakers, electronics", "Lynas", ["lynas"], [], c="JP", mc="Large"),

 # ---------- products using magnets ----------
 N("sonacoms", "use", "Sona BLW (Sona Comstar)", "Makes EV traction motors and driveline parts — motors need rare earth magnets.", "Magnet supply affects its EV motor output.", "Global & Indian EV makers", "Magnets", ["chinarefine"], [], nse="SONACOMS"),
 N("bajaj", "use", "Bajaj Auto", "Makes Chetak electric scooters; halved EV output in July 2025 due to the magnet shortage.", "Magnet supply decides EV production.", "Riders", "Motors with magnets", ["chinarefine", "sonacoms"], ["tvsmotor"], nse="BAJAJ-AUTO"),
 N("tvsmotor", "use", "TVS Motor", "Makes iQube electric scooters; cut EV output in mid-2025 on magnet shortage.", "Magnet supply decides EV production.", "Riders", "Motors with magnets", ["chinarefine"], ["bajaj", "ather"], nse="TVSMOTOR"),
 N("ather", "use", "Ather Energy", "Electric scooter maker; trimmed production by 8–10% during the 2025 magnet squeeze.", "Magnet supply and EV demand drive it.", "Riders", "Motors with magnets", ["chinarefine"], ["tvsmotor"], nse="ATHERENERG"),
 N("maruti", "use", "Maruti Suzuki", "Car maker — magnets go into motors, steering and sensors; recalibrated e-Vitara plans in 2025.", "Long magnet shortages could stop car lines.", "Car buyers", "Parts makers", ["chinarefine"], [], nse="MARUTI"),
 N("windgen", "use", "Wind turbine makers (direct-drive designs)", "Direct-drive and permanent-magnet wind generators use large rare earth magnets.", "Magnet prices and supply affect turbine costs.", "Wind farm developers", "Magnets", ["chinarefine"], [], c="WW", mc="Users"),
 N("bel", "use", "Bharat Electronics (BEL)", "Defence electronics — missiles, radars and guidance systems use rare earth magnets (e.g. samarium-cobalt).", "Secure supply is a national-security issue.", "Armed forces", "Magnets, IREL", ["irel", "chinarefine"], [], nse="BEL"),
 N("dixon", "use", "Dixon Technologies", "Electronics maker — speakers, vibration motors and drives in phones use small magnets.", "Component supply from China drives it.", "Phone & TV brands", "Chinese components", ["chinarefine"], [], nse="DIXON"),
]

chain = {
 "id": "rare", "name": "Rare Earths & Magnets", "short": "Rare earths",
 "summary": "Rare earth mines (China ≈60%, Myanmar, Lynas, MP Materials, India's IREL) → refiners and magnet makers (China ≈94% of magnets, Japan) → motors in EVs and cars (Bajaj, TVS, Ather, Maruti, Sona), wind turbines, defence (BEL) and electronics (Dixon). China's export controls (Apr & Oct 2025) are the big risk; India's ₹7,280 crore magnet scheme aims to cut dependence.",
 "linkNote": "Links show typical supply relationships, not confirmed contracts.",
 "roles": {
  "mine": {"name": "Mining", "color": "#92400E"},
  "mag": {"name": "Refining & magnets", "color": "#DC2626"},
  "use": {"name": "Products using magnets", "color": "#0EA5E9"}
 },
 "hub": "chinarefine",
 "weak": ["chinarefine", "myanmar"],
 "levels": [
  {"id": "mine", "name": "Rare earth mining", "icon": "rock"},
  {"id": "mag", "name": "Refining & magnets", "icon": "gem"},
  {"id": "use", "name": "Motors, EVs, wind, defence", "icon": "bolt"}
 ],
 "nodes": nodes,
 "history": [
  {"date": "4 Apr 2025", "title": "China curbs rare earth exports", "what": "China put export licences on seven medium/heavy rare earths (incl. dysprosium, terbium) and related magnets. Carmakers worldwide began running short within weeks.", "moves": [], "src": "Al Jazeera", "url": "https://www.aljazeera.com/economy/2025/8/28/how-rare-earth-shortages-are-stalling-indias-burgeoning-ev-sector"},
  {"date": "Jul 2025", "title": "Bajaj halves EV output", "what": "Bajaj Auto almost halved Chetak EV production; TVS and Ather also cut output because magnets were stuck.", "moves": [], "src": "YourStory", "url": "https://yourstory.com/2025/08/magnet-squeeze-halves-bajaj-ev-output-six-month-july-chetak"},
  {"date": "31 Oct 2025", "title": "China licences Indian importers", "what": "After a US–China truce, China suspended its newer (Oct 2025) controls for a year and began issuing magnet import licences to Indian firms.", "moves": [], "src": "Business Today", "url": "https://www.businesstoday.in/india/story/china-issues-licences-to-indian-firms-to-import-rare-earth-magnets-500320-2025-10-31"},
  {"date": "26 Nov 2025", "title": "India's ₹7,280 crore magnet scheme", "what": "The Cabinet approved incentives (₹6,450 crore sales-linked + ₹750 crore capital subsidy) to build 6,000 tonnes a year of magnet capacity.", "moves": [], "src": "Business Today", "url": "https://www.businesstoday.in/latest/corporate/story/centre-clears-rs-7280-cr-push-to-boost-rare-earth-magnet-production-cut-import-dependence-503845-2025-11-26"},
  {"date": "9 Nov 2026", "title": "China extends pause to Jan 2027", "what": "China extended the suspension of its newer controls to 10 Jan 2027; the April 2025 controls on seven rare earths still apply.", "moves": [], "src": "S&P Global", "url": "https://www.spglobal.com/energy/en/news-research/latest-news/metals/110926-china-extends-rare-earth-export-suspension-to-january-2027"}
 ],
 "keyPoints": [
  "RARE EARTHS & MAGNETS – Key points",
  "• Flow: Mines → refiners → magnets → motors in EVs, cars, wind turbines, defence, electronics",
  "• China: ≈60% of mining, >90% of refining, ≈94% of magnets → huge single-point risk",
  "• Apr 2025 Chinese curbs → Bajaj halved EV output, TVS & Ather cut too",
  "• Current status: newer curbs paused till 10 Jan 2027; April 2025 curbs still on",
  "• India's answer: ₹7,280 crore magnet scheme (6,000 t/yr) + IREL oxides",
  "• Non-China suppliers: Lynas (Australia), MP Materials (US), Japanese magnet makers",
  "• NSE to watch: BAJAJ-AUTO, TVSMOTOR, ATHERENERG, SONACOMS, MARUTI, BEL"
 ]
}

if __name__ == "__main__":
    print(write_chain(sys.argv[1], "rare", chain), "nodes")
