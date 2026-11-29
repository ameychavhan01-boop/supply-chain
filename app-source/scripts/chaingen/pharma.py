import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from common import N, SH, SR, write_chain

NITI = SR("NITI Aayog via Deccan Chronicle", "https://www.deccanchronicle.com/business/indias-pharma-sector-heavily-dependent-on-chinese-imports-niti-aayog-1965671", "2026")
IPM = SR("Kotak (Indian pharma market data)", "https://www.kotakneo.com/investing-guide/articles/sun-pharma-india-global-pharma-giant/", "2025")
IQ = SR("IQVIA Institute (US–India Medicine Partnership)", "https://www.iqvia.com/en-gb/insights/the-iqvia-institute/reports-and-publications/reports/us-india-medicine-partnership", "2022")

US = ["usfda", "chinaapi"]       # US-focused generic makers
DOM = ["cdsco", "chinaapi"]      # India-focused brand makers
nodes = [
 # ---------- regulators ----------
 N("usfda", "reg", "US FDA", "US drug regulator — approves generics and inspects Indian factories.", "A warning letter or import alert can block a plant's US sales for years.", "US patients", "", c="US", mc="Regulator"),
 N("cdsco", "reg", "CDSCO & NPPA (India)", "India's drug regulator (CDSCO) and drug-price authority (NPPA).", "Price caps on essential medicines limit profits in India.", "Indian patients", "", c="IN", mc="Regulator"),

 # ---------- chemicals & starting materials ----------
 N("chinaapi", "raw", "Chinese API & starting-material makers", "China supplies most of the key starting materials, intermediates and APIs India uses. India imported US$7.4 billion of APIs in 2025.", "Chinese price jumps or export stops hit Indian drug makers within weeks.", "Indian API and drug makers", "", c="CN", mc="Many firms", s=SH(65, "≈65% of India's imports of critical APIs & starting materials (NITI Aayog)", NITI, True)),
 N("acutaas", "raw", "Acutaas Chemicals (formerly Ami Organics)", "Pharma intermediates, custom synthesis and specialty chemicals (renamed in May 2025); now adding battery and chip chemicals.", "Gains when drug makers shift buying from China to India.", "Drug and API makers", "Basic chemicals", [], [], nse="ACUTAAS"),

 # ---------- APIs ----------
 N("divislab", "api", "Divi's Laboratories", "One of the world's biggest API makers; also makes custom ingredients for global innovator companies.", "Gains from 'China+1' and new drugs (e.g. GLP-1 ingredients); some raw materials come from China.", "Global pharma companies", "Chinese and Indian chemicals", ["chinaapi"], ["laurus"], nse="DIVISLAB"),
 N("laurus", "api", "Laurus Labs", "HIV-drug APIs and medicines, plus contract manufacturing (CDMO).", "Global HIV programme orders and CDMO contracts drive it.", "Global pharma, HIV programmes", "Chinese chemicals", ["chinaapi"], ["divislab"], nse="LAURUSLABS"),
 N("granules", "api", "Granules India", "One of the world's biggest makers of paracetamol, metformin and ibuprofen ingredients and tablets.", "US FDA inspections and raw-material costs matter.", "Generic makers, US market", "Chinese chemicals", US, [], nse="GRANULES"),
 N("neulandlab", "api", "Neuland Laboratories", "APIs and custom manufacturing for global drug companies.", "New-drug contracts drive growth.", "Global pharma", "Chemicals", ["chinaapi"], [], nse="NEULANDLAB"),
 N("cohance", "api", "Cohance Lifesciences (formerly Suven)", "API and contract-manufacturing platform formed by merging Suven Pharmaceuticals and Cohance (effective 1 May 2025); Advent owns about two-thirds.", "Global innovator contracts drive it.", "Global pharma", "Chemicals", ["chinaapi"], [], nse="COHANCE"),
 N("concordbio", "api", "Concord Biotech", "Fermentation-based APIs, especially for immunosuppressant and anti-infective drugs.", "Specialised; few global competitors.", "Generic makers worldwide", "Fermentation inputs", [], [], nse="CONCORDBIO"),

 # ---------- contract research & manufacturing ----------
 N("syngene", "cdmo", "Syngene International", "Biocon's research and manufacturing services arm for global drug companies.", "Named by brokers as a possible winner from the US BIOSECURE Act (curbs on Chinese biotech suppliers).", "Global pharma and biotech", "", ["usfda"], ["wuxi"], nse="SYNGENE"),
 N("sailife", "cdmo", "Sai Life Sciences", "Hyderabad contract research, development and manufacturing (CRDMO) company; listed Dec 2024.", "Gains as global firms add suppliers outside China.", "Global pharma and biotech", "", ["usfda"], ["wuxi"], nse="SAILIFE"),
 N("anthem", "cdmo", "Anthem Biosciences", "Bengaluru CRDMO — drug discovery to manufacturing; listed July 2025.", "Gains as global firms add suppliers outside China.", "Global pharma and biotech", "", ["usfda"], ["wuxi"], nse="ANTHEM"),
 N("pplpharma", "cdmo", "Piramal Pharma", "Contract manufacturing for global drug companies, plus hospital anaesthesia products and consumer brands.", "CDMO orders and US anaesthesia sales drive it.", "Global pharma, hospitals", "", ["usfda", "chinaapi"], [], nse="PPLPHARMA"),
 N("gland", "cdmo", "Gland Pharma", "Makes injectable medicines under contract for other companies; majority owned by China's Fosun Pharma.", "US injectable demand and FDA inspections matter.", "Generic companies (US, Europe)", "APIs", ["usfda", "fosun"], [], nse="GLAND"),
 N("onesource", "cdmo", "OneSource Specialty Pharma", "Contract maker of biologics, drug-device combinations, injectables and soft gels (formerly Stelis; Strides group); listed Jan 2025.", "Few large customers; new contracts drive it.", "Global pharma and biotech", "", ["usfda"], [], nse="ONESOURCE"),
 N("lonza", "cdmo", "Lonza", "Swiss contract maker — one of the world's biggest for biologics.", "Competes with Indian CDMOs for global contracts.", "Global pharma", "", [], ["wuxi"], c="CH", x="SIX: LONN", mc="Large"),
 N("wuxi", "cdmo", "WuXi AppTec", "Chinese research and manufacturing giant for global drug companies.", "US BIOSECURE Act (law since 18 Dec 2025) may push US firms to other suppliers — a chance for Indian CDMOs.", "Global pharma and biotech", "", [], ["syngene", "sailife", "lonza"], c="CN", x="HKEX: 2359", mc="Large"),

 # ---------- drug & device makers ----------
 N("novo", "pharma", "Novo Nordisk", "Danish maker of Ozempic and Wegovy (semaglutide). Its India patent ended on 20 Mar 2026.", "Cut Indian prices by up to 48% as cheap generics arrived.", "Diabetes and obesity patients", "", [], ["lilly"], c="DK", x="CPH: NOVO B", mc="Mega"),
 N("lilly", "pharma", "Eli Lilly", "US maker of Mounjaro and Zepbound (tirzepatide) for diabetes and obesity.", "Competes with Novo and generic semaglutide in India.", "Diabetes and obesity patients", "", [], ["novo"], c="US", x="NYSE: LLY", mc="Mega"),
 N("pfizer", "pharma", "Pfizer", "US drug giant; buys ingredients and contract manufacturing worldwide.", "US tariffs on patented medicines affect global big pharma most.", "Patients worldwide", "Lonza, CDMOs", ["lonza", "wuxi"], [], c="US", x="NYSE: PFE", mc="Mega"),
 N("teva", "pharma", "Teva", "World's biggest generic medicine company (Israel).", "Competes with Indian generic makers in the US.", "US and European wholesalers", "APIs", ["chinaapi"], ["sunpharma", "drreddy"], c="IL", x="NYSE: TEVA", mc="Large"),
 N("fosun", "pharma", "Fosun Pharma", "Chinese pharma group; majority owner of Gland Pharma.", "China–US tension can affect Gland's owner.", "Gland Pharma, patients", "", [], [], c="CN", x="HKEX: 2196", mc="Large"),
 N("sunpharma", "pharma", "Sun Pharmaceutical", "India's biggest drug company; also sells specialty medicines in the US (skin, eye, cancer). Launched generic semaglutide in India.", "US specialty sales and India brands drive it; branded-drug tariffs are a risk.", "Patients in India, US, 100+ countries", "APIs", ["usfda", "cdsco", "chinaapi", "divislab"], ["cipla", "drreddy"], nse="SUNPHARMA", s=SH(8.3, "8.3% of the Indian pharma market (2025)", IPM, True)),
 N("torntpharm", "pharma", "Torrent Pharmaceuticals", "Strong in Indian heart, stomach and nervous-system brands; took control of JB Chemicals (46.39%) on 21 Jan 2026.", "India brand growth drives it.", "Indian patients, Brazil, US", "APIs", DOM, [], nse="TORNTPHARM"),
 N("zyduslife", "pharma", "Zydus Lifesciences", "Generics for the US, Indian brands and consumer wellness; launched generic semaglutide.", "US generics and India brands drive it.", "Patients in India and US", "APIs", US + ["cdsco"], ["lupin"], nse="ZYDUSLIFE"),
 N("drreddy", "pharma", "Dr Reddy's Laboratories", "Big US generics player; plans generic semaglutide in 87 countries (Canada by May 2026).", "Loss of big US products and GLP-1 launches drive it.", "Patients in US, India, Russia, others", "APIs", US + ["divislab"], ["sunpharma", "teva"], nse="DRREDDY"),
 N("cipla", "pharma", "Cipla", "Inhalers and lung medicines, India brands, US generics and Africa.", "Respiratory launches in the US drive it.", "Patients in India, US, Africa", "APIs", US + ["cdsco"], ["sunpharma", "lupin"], nse="CIPLA", s=SH(5.2, "5.2% of the Indian pharma market (2025)", IPM, True)),
 N("mankind", "pharma", "Mankind Pharma", "Big Indian brands and over-the-counter products (Manforce, Prega News); bought Bharat Serums in 2024.", "Indian demand, especially small towns, drives it.", "Indian patients", "APIs", DOM, ["alkem"], nse="MANKIND", s=SH(5.7, "5.7% of the Indian pharma market (2025)", IPM, True)),
 N("auropharma", "pharma", "Aurobindo Pharma", "One of the biggest Indian suppliers of US generics, including injectables (Eugia).", "US price erosion and FDA inspections matter.", "US and European patients", "Own APIs, Chinese chemicals", US, ["lupin", "zyduslife"], nse="AUROPHARMA"),
 N("lupin", "pharma", "Lupin", "US generics (inhalers, complex drugs) and Indian brands.", "US launches and FDA status drive it.", "Patients in US and India", "APIs", US + ["cdsco"], ["cipla", "auropharma"], nse="LUPIN"),
 N("glenmark", "pharma", "Glenmark Pharmaceuticals", "Lung and skin medicines; its arm IGI licensed cancer drug ISB 2001 to AbbVie for US$700 million upfront (2025).", "New-drug deals and US launches drive it.", "Patients in India, US, Europe", "APIs", US + ["cdsco"], [], nse="GLENMARK"),
 N("alkem", "pharma", "Alkem Laboratories", "Big Indian brands in antibiotics and pain; also US generics.", "India demand drives it.", "Indian and US patients", "APIs", DOM, ["mankind"], nse="ALKEM"),
 N("biocon", "pharma", "Biocon", "Biosimilars (copies of biologic drugs like insulin and cancer antibodies); parent of Syngene.", "US/EU biosimilar approvals drive it.", "Patients in US, Europe, India", "", ["usfda"], [], nse="BIOCON"),
 N("abbotindia", "pharma", "Abbott India", "Indian arm of US Abbott — well-known brands (e.g. thyroid and women's health).", "Steady Indian demand.", "Indian patients", "Abbott global", DOM, [], nse="ABBOTINDIA"),
 N("ipcalab", "pharma", "Ipca Laboratories", "Pain and malaria medicines, APIs; owns Unichem.", "India brands and exports drive it.", "Patients in India and abroad", "Own APIs", DOM, [], nse="IPCALAB"),
 N("glaxo", "pharma", "GSK Pharmaceuticals India", "Indian arm of UK's GSK — antibiotics, vaccines and skin brands.", "Steady Indian demand.", "Indian patients", "GSK global", DOM, [], nse="GLAXO"),
 N("emcure", "pharma", "Emcure Pharmaceuticals", "Women's health, injectables and medicines for India, Europe and Africa; listed July 2024.", "India and export demand drive it.", "Patients in India, Europe, Africa", "APIs", DOM, [], nse="EMCURE"),
 N("ajantpharm", "pharma", "Ajanta Pharma", "Branded medicines (heart, eye, skin) in India, Asia and Africa, plus US generics.", "Emerging-market demand drives it.", "Patients in India, Asia, Africa", "APIs", DOM, [], nse="AJANTPHARM"),
 N("wockpharma", "pharma", "Wockhardt", "Antibiotics maker developing new antibiotics for drug-resistant infections.", "Regulatory approvals of its new antibiotics drive the stock.", "Hospitals, patients", "APIs", ["usfda", "cdsco"], [], nse="WOCKPHARMA"),
 N("rubicon", "pharma", "Rubicon Research", "Sells its own generic medicines in the US (55 commercial products); listed Oct 2025.", "US launches and price erosion drive it.", "US patients", "APIs", US, [], nse="RUBICON"),
 N("natcopharm", "pharma", "Natco Pharma", "Cancer and specialty generics; launching generic semaglutide at about US$14 a month.", "A few big US products drive profits.", "Patients in India and US", "APIs", US + ["cdsco"], [], nse="NATCOPHARM"),
 N("caplipoint", "pharma", "Caplin Point Laboratories", "Generic medicines mainly for Latin America and Africa, plus US injectables.", "Emerging-market demand drives it.", "Patients in Latin America, Africa, US", "APIs", ["usfda", "chinaapi"], [], nse="CAPLIPOINT"),
 N("polymed", "pharma", "Poly Medicure", "Medical devices — IV cannulas, catheters, syringes and dialysis products; big exporter.", "Hospital demand in India and abroad drives it.", "Hospitals worldwide", "Plastics", ["cdsco"], [], nse="POLYMED"),

 # ---------- distributors & payers ----------
 N("mckesson", "dist", "McKesson", "One of the three US wholesalers that buy most US generic medicines.", "The big US buyers' bargaining power pushes down generic prices.", "US pharmacies, hospitals", "Generic makers", ["teva", "sunpharma", "drreddy", "auropharma", "lupin", "zyduslife", "cipla"], ["cencora", "cardinal"], c="US", x="NYSE: MCK", mc="Mega"),
 N("cencora", "dist", "Cencora (AmerisourceBergen)", "Big US drug wholesaler.", "Buying power pressures generic prices.", "US pharmacies, hospitals", "Generic makers", ["teva", "auropharma", "lupin", "zyduslife", "granules", "rubicon"], ["mckesson"], c="US", x="NYSE: COR", mc="Large"),
 N("cardinal", "dist", "Cardinal Health", "Big US drug wholesaler.", "Buying power pressures generic prices.", "US pharmacies, hospitals", "Generic makers", ["teva", "sunpharma", "drreddy", "natcopharm"], ["mckesson"], c="US", x="NYSE: CAH", mc="Large"),
 N("pmjay", "dist", "Ayushman Bharat (PM-JAY)", "Government health insurance for poorer families — pays hospitals for treatment.", "Low package rates can squeeze hospital margins.", "Hospitals", "Government", ["cdsco"], [], c="IN", mc="Government"),
 N("starhealth", "dist", "Star Health Insurance", "India's biggest stand-alone health insurer — pays hospital bills for families.", "Hospital price increases raise its claims.", "Families, hospitals", "", [], [], nse="STARHEALTH"),

 # ---------- hospitals, diagnostics ----------
 N("ihh", "care", "IHH Healthcare (Malaysia)", "Asian hospital group that controls Fortis Healthcare.", "Its strategy shapes Fortis.", "Fortis", "", [], [], c="MY", x="Bursa: IHH", mc="Large"),
 N("apollohosp", "care", "Apollo Hospitals", "One of India's biggest hospital chains, plus Apollo pharmacies and the Apollo 24/7 app.", "Bed growth, insurance payments and pharmacy margins drive it.", "Patients, insurers", "Drug makers, devices", ["starhealth", "pmjay", "sunpharma", "cipla", "polymed"], ["maxhealth", "fortis"], nse="APOLLOHOSP"),
 N("maxhealth", "care", "Max Healthcare", "Big hospital chain in north India — 5,379 beds at 75% occupancy (Jun 2026 quarter).", "New beds and insurance payments drive it.", "Patients, insurers", "Drug makers", ["starhealth", "pmjay", "polymed"], ["medanta", "fortis"], nse="MAXHEALTH"),
 N("asterdm", "care", "Aster DM Healthcare", "Hospital chain strongest in Kerala and south India.", "Bed growth and insurance payments drive it.", "Patients, insurers", "Drug makers", ["starhealth", "pmjay"], ["kims"], nse="ASTERDM"),
 N("fortis", "care", "Fortis Healthcare", "Hospital chain controlled by Malaysia's IHH; also owns Agilus diagnostics.", "Occupancy and insurance payments drive it.", "Patients, insurers", "Drug makers", ["ihh", "starhealth", "pmjay"], ["maxhealth"], nse="FORTIS"),
 N("nh", "care", "Narayana Health", "Affordable heart and multi-specialty hospitals; also a hospital in the Cayman Islands.", "Volume and government-scheme rates matter.", "Patients, government schemes", "Drug makers", ["pmjay", "starhealth"], [], nse="NH"),
 N("medanta", "care", "Global Health (Medanta)", "Medanta super-speciality hospitals (Gurugram, Lucknow, Patna…).", "New hospitals ramping up drive growth.", "Patients, insurers", "Drug makers", ["starhealth"], ["maxhealth"], nse="MEDANTA"),
 N("kims", "care", "Krishna Institute of Medical Sciences (KIMS)", "Hospital chain in Telangana, Andhra Pradesh and beyond.", "Expansion and occupancy drive it.", "Patients, insurers", "Drug makers", ["starhealth", "pmjay"], ["asterdm"], nse="KIMS"),
 N("rainbow", "care", "Rainbow Children's Medicare", "Children's and maternity hospitals.", "Births and paediatric care demand drive it.", "Families", "Drug makers", ["starhealth"], [], nse="RAINBOW"),
 N("lalpathlab", "care", "Dr Lal PathLabs", "Big diagnostic lab chain (north India).", "Test volumes and price competition matter.", "Patients, doctors", "Test kits", [], ["vijaya"], nse="LALPATHLAB"),
 N("vijaya", "care", "Vijaya Diagnostic Centre", "Diagnostic labs and imaging, strongest in Telangana and Andhra Pradesh.", "Test volumes drive it.", "Patients, doctors", "Test kits", [], ["lalpathlab"], nse="VIJAYA"),

 # ---------- patients ----------
 N("uspatients", "use", "US patients (generic medicines)", "Americans filling generic prescriptions — a big share come from Indian companies.", "US price erosion and tariffs hit Indian exporters.", "", "US wholesalers", ["mckesson", "cencora", "cardinal"], c="US", mc="Users", s=SH(47, "Indian firms supplied 47% of US generic prescriptions (2022)", IQ)),
 N("inpatients", "use", "Indian patients", "Patients buying medicines and using hospitals in India.", "Price caps, insurance cover and incomes decide spending.", "", "Drug makers, hospitals", ["sunpharma", "mankind", "cipla", "torntpharm", "alkem", "apollohosp", "maxhealth", "lalpathlab"], c="IN", mc="Users"),
 N("glp1users", "use", "Diabetes & obesity patients (GLP-1)", "Users of semaglutide and tirzepatide — generic semaglutide in India costs up to 90% less than the brand.", "Cheap generics expand use quickly; price war squeezes margins.", "", "Novo, Lilly, Indian generics", ["novo", "lilly", "sunpharma", "drreddy", "zyduslife", "natcopharm", "mankind", "alkem"], c="IN", mc="Users"),
 N("empatients", "use", "Emerging-market patients", "Patients in Africa, Latin America and Asia buying Indian medicines.", "Currency moves and local rules matter.", "", "Indian exporters", ["cipla", "caplipoint", "ajantpharm", "emcure", "glenmark"], c="WW", mc="Users"),
]

chain = {
 "id": "pharma", "name": "Pharma & Healthcare", "short": "Pharma",
 "summary": "Chinese chemicals and starting materials → Indian API makers → contract manufacturers and drug makers → US wholesalers, insurers and government schemes → hospitals, labs and patients. India is the world's generic pharmacy (47% of US generic prescriptions in 2022) but depends on China for about 65% of critical API and starting-material imports.",
 "linkNote": "Links show typical supply relationships (who supplies or pays whom), not confirmed contracts.",
 "roles": {
  "reg": {"name": "Regulator", "color": "#64748B"},
  "raw": {"name": "Chemicals & starting materials", "color": "#A16207"},
  "api": {"name": "API maker", "color": "#F59E0B"},
  "cdmo": {"name": "Contract research & manufacturing", "color": "#0EA5E9"},
  "pharma": {"name": "Drug & device maker", "color": "#DC2626"},
  "dist": {"name": "Wholesaler / payer", "color": "#10B981"},
  "care": {"name": "Hospital & diagnostics", "color": "#EC4899"},
  "use": {"name": "Patients", "color": "#8B5CF6"}
 },
 "hub": "chinaapi",
 "weak": ["chinaapi", "usfda", "mckesson"],
 "levels": [
  {"id": "reg", "name": "Regulators", "icon": "star"},
  {"id": "raw", "name": "Chemicals & starting materials", "icon": "flask"},
  {"id": "api", "name": "API makers", "icon": "factory"},
  {"id": "cdmo", "name": "Contract research & manufacturing (CDMO)", "icon": "gear"},
  {"id": "pharma", "name": "Drug & device makers", "icon": "pill"},
  {"id": "dist", "name": "Wholesalers & payers", "icon": "box"},
  {"id": "care", "name": "Hospitals & diagnostics", "icon": "plus"},
  {"id": "use", "name": "Patients", "icon": "cart"}
 ],
 "nodes": nodes,
 "history": [
  {"date": "10–11 Jul 2025", "title": "Glenmark's US$700 mn AbbVie deal", "what": "Glenmark's arm IGI licensed cancer drug ISB 2001 to AbbVie: US$700 million upfront plus up to about US$1.2 billion in milestones.", "moves": [{"n": "Glenmark", "p": 14.5, "t": "close, 11 Jul 2025"}], "src": "Business Standard", "url": "https://www.business-standard.com/markets/news/near-term-upside-from-deal-with-abbvie-may-be-priced-in-glenmarks-stock-125071101179_1.html"},
  {"date": "25–26 Sep 2025", "title": "US 100% tariff on patented drugs", "what": "The US announced a 100% tariff on branded/patented medicines from 1 Oct 2025 unless the maker builds a US plant. Generics — about 90% of India's US pharma exports — were exempt.", "moves": [{"n": "Nifty Pharma index", "p": -2.14, "t": "26 Sep 2025"}], "src": "Deccan Herald", "url": "https://www.deccanherald.com/business/pharma-stocks-fall-after-trumps-new-drug-tariffs-mostly-sentimental-say-analysts-3743986"},
  {"date": "18 Dec 2025", "title": "US BIOSECURE Act becomes law", "what": "The law limits US government business with 'biotechnology companies of concern' (expected to cover some Chinese firms; list due by Dec 2026) — a possible gain for Indian research and manufacturing firms.", "moves": [], "src": "Arnold & Porter", "url": "https://www.arnoldporter.com/en/perspectives/advisories/2025/12/the-biosecure-act-becomes-law-in-the-united-states"},
  {"date": "21 Jan 2026", "title": "Torrent takes control of JB Chemicals", "what": "Torrent Pharma completed buying a controlling 46.39% of JB Chemicals and became its promoter.", "moves": [], "src": "Medical Dialogues", "url": "https://medicaldialogues.in/amp/news/industry/health-investments/torrent-pharma-completes-jb-chemicals-acquisition-becomes-promoter-with-4639-stake-163220"},
  {"date": "20–21 Mar 2026", "title": "Semaglutide goes generic in India", "what": "Novo Nordisk's semaglutide patent ended; at least eight Indian companies launched generics, with prices up to 90% lower. Novo then cut Ozempic and Wegovy prices by up to 48%.", "moves": [], "src": "Business Today", "url": "https://www.businesstoday.in/industry/pharma/story/generic-semaglutide-hits-india-prices-fall-90-as-companies-compete-for-diabetic-patients-521707-2026-03-21"},
  {"date": "Jun 2026", "title": "NITI Aayog flags China dependence", "what": "India imported US$7.4 billion of APIs in 2025; China supplied 65–86% across the top categories (86.1% of antibiotics).", "moves": [], "src": "Upstox (NITI Aayog report)", "url": "https://upstox.com/news/business-news/latest-updates/india-s-pharma-china-problem-isn-t-over-niti-aayog-flags-heavy-api-dependence/article-195889/"}
 ],
 "keyPoints": [
  "PHARMA & HEALTHCARE CHAIN – Key points",
  "• Flow: Chinese chemicals → Indian APIs → CDMOs & drug makers → US wholesalers / insurers → Hospitals, labs → Patients",
  "• Weak point: ≈65% of India's critical API & starting-material imports come from China (86% for antibiotics)",
  "• Strength: Indian firms supplied 47% of US generic prescriptions (2022, IQVIA)",
  "• US tariffs: 100% on patented drugs from Oct 2025 — generics (≈90% of India's US exports) exempt",
  "• Semaglutide generic in India from 20 Mar 2026 — prices up to 90% lower; Sun, Dr Reddy's, Zydus, Natco, Mankind, Alkem launched",
  "• China+1 & BIOSECURE Act (Dec 2025) → possible winners: Divi's, Syngene, Sai Life, Anthem, Cohance, Laurus",
  "• India market leaders (2025): Sun 8.3%, Mankind 5.7%, Cipla 5.2%",
  "• NSE to watch: SUNPHARMA, DIVISLAB, DRREDDY, CIPLA, LUPIN, ZYDUSLIFE, MANKIND, GLENMARK, SYNGENE, APOLLOHOSP, MAXHEALTH"
 ]
}

if __name__ == "__main__":
    print(write_chain(sys.argv[1], "pharma", chain), "nodes")
