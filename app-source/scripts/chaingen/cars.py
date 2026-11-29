import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from common import N, SH, SR, write_chain

PV = SR("Autocar Professional (FY26 domestic PV sales)", "https://www.autocarpro.in/news/hyundai-slips-to-no-4-as-mahindra-and-tata-motors-both-overtake-it-in-fy26-domestic-pv-sales-131913", "FY26")
MMS = SR("Autocar Professional", "https://www.autocarpro.in/news/mahindra-emerges-as-the-new-no2-in-fy26-131976", "FY26")
TRAC = SR("Autocar Professional (FY26 tractor retail)", "https://www.autocarpro.in/news/indias-tractor-market-closes-fy26-at-full-throttle-but-growth-rates-and-trajectories-diverge-sharply-across-oems-131961", "FY26")
TW = SR("Autocar Professional (FADA data)", "https://www.autocarpro.in/news/hero-motocorp-maintains-leadership-in-fy26-domestic-2w-sales-widens-gap-with-honda-131949", "FY26")
E2W_AUG = SR("Autocar Professional (Vahan data)", "https://www.autocarpro.in/news/electric-two-wheeler-registrations-rise-65-percent-in-august-fy27-volumes-cross-9-lakh-134389", "Aug 2026")
E2W_JUL = SR("StartupTalky (Vahan data)", "https://startuptalky.com/india-ev-two-wheeler-sales-july-2026/", "Jul 2026")
RE = SR("Autocar Professional", "https://www.autocarpro.in/analysis-sales/royal-enfield-clocks-a-million-domestic-market-sales-for-the-first-time-in-a-fiscal-year-131817", "11 months FY26")
BAT = SR("SNE Research via CnEVPost", "https://cnevpost.com/2026/2/4/global-ev-battery-market-share-2025/", "2025")
REM = SR("bne IntelliNews", "https://www.intellinews.com/china-s-curb-on-rare-earth-magnet-exports-could-significantly-impact-indian-ev-manufacturing-386818/", "2025")

CAR_PARTS = ["boschin", "motherson", "msumi", "unominda"]
nodes = [
 # ---------- raw materials ----------
 N("tatasteel", "raw", "Tata Steel", "One of India's biggest steelmakers — flat steel for car bodies.", "Steel prices change car makers' costs.", "Car & truck makers, parts makers", "Iron ore, coking coal", nse="TATASTEEL"),
 N("jswsteel", "raw", "JSW Steel", "One of India's biggest steelmakers; supplies auto-grade steel.", "Steel prices change car makers' costs.", "Car makers, parts makers", "Iron ore, coal", nse="JSWSTEEL"),
 N("hindalco", "raw", "Hindalco", "Aditya Birla aluminium and copper maker (owns Novelis, a big supplier of car aluminium abroad).", "Aluminium and copper prices change parts costs.", "Parts makers, car makers", "Bauxite, power", nse="HINDALCO"),
 N("rubber", "raw", "Natural rubber (Thailand & others)", "Thailand, Indonesia and Vietnam supply most of the world's natural rubber; India also grows some in Kerala.", "Rubber prices are the biggest cost for tyre makers.", "Tyre makers", "", c="TH", mc="Commodity"),

 # ---------- chips, batteries & magnets ----------
 N("rareearth", "elec", "China rare-earth magnet makers", "China controls over 90% of rare-earth magnet processing — magnets used in EV motors, speakers and power steering.", "China's export licences from April 2025 left Indian carmakers short of magnets; EV output was hit.", "EV and motor makers worldwide", "", c="CN", mc="Many firms", s=SH(90, "Over 90% of world rare-earth magnet processing", REM, True)),
 N("infineon", "elec", "Infineon", "German chipmaker — No. 1 in car chips (power and control chips).", "A shortage stops car production lines.", "Bosch, Continental, carmakers", "Own fabs, TSMC", c="DE", x="XETRA: IFX", mc="Large"),
 N("nxp", "elec", "NXP Semiconductors", "Dutch chipmaker big in car processors and radar chips.", "A shortage stops car production lines.", "Car parts makers", "Own fabs, TSMC", c="NL", x="NASDAQ: NXPI", mc="Large"),
 N("renesas", "elec", "Renesas", "Japanese maker of car microcontrollers (the small 'brains' in cars).", "A 2021 fire at its plant worsened the global car-chip shortage.", "Toyota, Denso, Indian carmakers", "Own fabs, TSMC", c="JP", x="TSE: 6723", mc="Large"),
 N("nexperia", "elec", "Nexperia", "Dutch chipmaker of simple car chips (switches, logic), owned by China's Wingtech; about 70% of its finished output comes from its Dongguan, China site.", "Oct 2025: Dutch government took control, China blocked exports — carmakers worldwide warned of shortages.", "Car parts makers worldwide", "Own fabs", c="NL", mc="Unlisted (owner Wingtech)"),
 N("catl", "elec", "CATL", "China's — and the world's — biggest EV battery maker.", "Its cells power many EVs; prices and supply decide EV costs.", "Tesla, VW, BMW, many EV makers", "Lithium, nickel", c="CN", x="SZSE: 300750", mc="Mega", s=SH(39.2, "39.2% of world EV battery installations (2025)", BAT)),
 N("lges", "elec", "LG Energy Solution", "Korean EV battery maker — No. 3 in the world.", "US/EU battery rules and EV demand drive it.", "GM, Hyundai, Tesla", "Lithium, nickel", c="KR", x="KRX: 373220", mc="Large", s=SH(9.2, "9.2% of world EV battery installations (2025)", BAT)),
 N("exide", "elec", "Exide Industries", "India's biggest lead-acid battery maker; building a lithium-ion cell plant.", "Every vehicle needs a starter battery; EV shift is both a risk and an opportunity.", "Carmakers, replacement market", "Lead", nse="EXIDEIND"),
 N("amararaja", "elec", "Amara Raja Energy & Mobility", "Maker of Amaron batteries; building lithium-ion cell capacity.", "Vehicle sales and EV shift drive it.", "Carmakers, replacement market", "Lead", nse="ARE&M"),

 # ---------- forgings, castings & precision parts ----------
 N("bharatforg", "tier2", "Bharat Forge", "India's biggest forging company — crankshafts, axle parts for trucks and cars; also defence.", "Exports to US and European truck makers make it sensitive to tariffs and global truck demand.", "Truck & car makers worldwide", "Steel", ["jswsteel", "tatasteel"], nse="BHARATFORG"),
 N("rkforge", "tier2", "Ramkrishna Forgings", "Forged parts for trucks, cars and railways.", "Truck cycles and exports drive it.", "Truck makers, railways", "Steel", ["jswsteel"], ["bharatforg"], nse="RKFORGE"),
 N("sansera", "tier2", "Sansera Engineering", "Precision forged and machined parts (e.g. connecting rods) for cars and bikes; also aerospace.", "Two-wheeler and car volumes drive it.", "Two-wheeler and car makers", "Steel, aluminium", ["tatasteel"], [], nse="SANSERA"),
 N("craftsman", "tier2", "Craftsman Automation", "Aluminium castings and engine/transmission parts, plus industrial products.", "Vehicle volumes drive it.", "Car, bike and truck makers", "Aluminium", ["hindalco"], [], nse="CRAFTSMAN"),
 N("cieindia", "tier2", "CIE Automotive India", "Forgings, castings and stampings; part of Spain's CIE Automotive.", "Indian and European vehicle demand drive it.", "Carmakers in India and Europe", "Steel", ["tatasteel"], [], nse="CIEINDIA"),
 N("shripiston", "tier2", "SPR Auto Technologies (Shriram Pistons & Rings)", "Pistons, rings and engine parts; renamed from Shriram Pistons & Rings on 2 Apr 2026 as it moves into wider auto parts.", "Engine parts face EV-shift risk.", "Two-wheeler, car and truck makers", "Aluminium, steel", ["hindalco"], [], nse="SHRIPISTON"),
 N("schaeffler", "tier2", "Schaeffler India", "Bearings and engine/transmission parts (German Schaeffler group).", "Vehicle and industrial demand drive it.", "Car and bike makers, industry", "Steel", ["tatasteel"], [], nse="SCHAEFFLER"),

 # ---------- systems & modules ----------
 N("bosch", "tier1", "Robert Bosch (Germany)", "World's biggest car-parts maker (unlisted parent of Bosch India).", "Chip supply and EV shift drive its business.", "Carmakers worldwide", "Chips, steel", ["infineon", "nxp"], ["denso", "conti"], c="DE", mc="Unlisted (foundation-owned)"),
 N("denso", "tier1", "Denso", "Japanese car-parts giant (Toyota group).", "Chip supply and Toyota's output drive it.", "Toyota, Suzuki, others", "Chips", ["renesas"], ["bosch"], c="JP", x="TSE: 6902", mc="Large"),
 N("conti", "tier1", "Continental", "German maker of car electronics, brakes and tyres.", "Chip supply and European car demand drive it.", "VW, Hyundai, others", "Chips", ["infineon", "nxp"], ["bosch"], c="DE", x="XETRA: CON", mc="Large"),
 N("zf", "tier1", "ZF Friedrichshafen", "German maker of gearboxes, brakes and steering.", "European truck and car demand drive it.", "Carmakers, truck makers", "Chips, steel", ["infineon"], ["bosch"], c="DE", mc="Unlisted (foundation-owned)"),
 N("boschin", "tier1", "Bosch Ltd (India)", "Indian arm of Bosch — fuel-injection systems, auto electronics and spare parts.", "Diesel and vehicle demand drive it.", "Mahindra, Tata, Maruti, truck makers", "Bosch Germany, chips", ["bosch", "infineon"], [], nse="BOSCHLTD"),
 N("motherson", "tier1", "Samvardhana Motherson", "Global maker of wiring, mirrors, bumpers and interior modules; big in Europe.", "European car demand and tariffs matter.", "Maruti, VW, Mercedes, many others", "Plastics, copper, steel", ["hindalco", "tatasteel"], [], nse="MOTHERSON"),
 N("msumi", "tier1", "Motherson Sumi Wiring India", "Wiring harnesses — joint venture of Motherson and Japan's Sumitomo Wiring Systems.", "Car volumes and copper prices drive it.", "Maruti, Mahindra, Tata, others", "Copper", ["hindalco"], [], nse="MSUMI"),
 N("unominda", "tier1", "Uno Minda", "Lights, switches, horns, alloy wheels and EV parts.", "Two-wheeler and car volumes drive it.", "Two-wheeler and car makers", "Plastics, aluminium", ["hindalco"], ["mindacorp"], nse="UNOMINDA"),
 N("mindacorp", "tier1", "Minda Corporation", "Wiring harnesses, locks and die-cast parts.", "Vehicle volumes drive it.", "Two-wheeler and car makers", "Copper, aluminium", ["hindalco"], ["unominda"], nse="MINDACORP"),
 N("sonacoms", "tier1", "Sona BLW Precision Forgings (Sona Comstar)", "Differential gears and EV traction motors; big exports to US and European EV makers.", "Needs rare-earth magnets for motors; US tariffs and EV demand matter.", "EV makers worldwide", "Steel, magnets", ["rareearth", "jswsteel"], [], nse="SONACOMS"),
 N("endurance", "tier1", "Endurance Technologies", "Aluminium castings, suspension and brakes for two-wheelers.", "Two-wheeler volumes drive it.", "Bajaj, Royal Enfield, others", "Aluminium", ["hindalco"], [], nse="ENDURANCE"),
 N("gabriel", "tier1", "Gabriel India", "Shock absorbers and suspension parts.", "Vehicle volumes drive it.", "Two-wheeler, car and truck makers", "Steel", ["tatasteel"], ["tennind"], nse="GABRIEL"),
 N("tennind", "tier1", "Tenneco Clean Air India", "Exhaust and emission-control systems and shock absorbers; listed Nov 2025.", "Stricter emission rules raise demand.", "Car and truck makers", "Steel", ["tatasteel"], ["gabriel"], nse="TENNIND"),
 N("zfcvindia", "tier1", "ZF Commercial Vehicle Control Systems India", "Braking systems for trucks and buses (ZF group).", "Truck volumes drive it.", "Tata Motors CV, Ashok Leyland", "ZF Germany", ["zf"], [], nse="ZFCVINDIA"),
 N("belrise", "tier1", "Belrise Industries", "Sheet-metal, casting and polymer parts and suspension for two-wheelers, cars and trucks; listed 2025.", "Vehicle volumes drive it.", "Two-wheeler and vehicle makers", "Steel", ["jswsteel"], [], nse="BELRISE"),
 N("jbma", "tier1", "JBM Auto", "Sheet-metal car parts, plus electric buses.", "Car volumes and e-bus orders drive it.", "Carmakers, city transport", "Steel, batteries", ["jswsteel"], ["olectra"], nse="JBMA"),
 N("asahiindia", "tier1", "Asahi India Glass", "India's main maker of car glass (windscreens, windows).", "Car volumes drive it.", "Maruti, Hyundai, others", "Sand, soda ash, power", [], [], nse="ASAHIINDIA"),
 N("tiindia", "tier1", "Tube Investments of India", "Murugappa group: precision steel tubes, chains and cycles; owns CG Power; makes electric 3-wheelers and tractors.", "Vehicle and industrial demand drive it.", "Car, bike and tractor makers", "Steel", ["tatasteel"], [], nse="TIINDIA"),

 # ---------- tyres ----------
 N("mrf", "tyre", "MRF", "India's biggest tyre maker.", "Rubber and crude-linked costs drive margins.", "All vehicle makers, replacement market", "Natural rubber, carbon black", ["rubber"], ["apollotyre", "ceatltd"], nse="MRF"),
 N("apollotyre", "tyre", "Apollo Tyres", "Big tyre maker in India and Europe (Vredestein).", "Rubber costs and truck demand drive it.", "Car and truck makers, replacement", "Natural rubber", ["rubber"], ["mrf"], nse="APOLLOTYRE"),
 N("ceatltd", "tyre", "CEAT", "RPG group tyre maker — strong in two-wheelers.", "Rubber costs drive margins.", "Two-wheeler and car makers", "Natural rubber", ["rubber"], ["mrf"], nse="CEATLTD"),
 N("jktyre", "tyre", "JK Tyre & Industries", "Big truck-tyre maker.", "Truck demand and rubber costs drive it.", "Truck makers, fleets", "Natural rubber", ["rubber"], ["apollotyre"], nse="JKTYRE"),
 N("balkrisind", "tyre", "Balkrishna Industries", "Off-highway tyres for tractors and mining machines — mostly exported.", "European farm demand and freight costs matter.", "Tractor and mining companies abroad", "Natural rubber", ["rubber"], [], nse="BALKRISIND"),
 N("michelin", "tyre", "Michelin", "French tyre giant.", "Global car and truck demand.", "Carmakers worldwide", "Natural rubber", ["rubber"], ["bridgestone"], c="FR", x="EPA: ML", mc="Large"),
 N("bridgestone", "tyre", "Bridgestone", "Japanese tyre giant, big in India too.", "Global car demand.", "Carmakers worldwide", "Natural rubber", ["rubber"], ["michelin"], c="JP", x="TSE: 5108", mc="Large"),

 # ---------- vehicle makers ----------
 N("toyota", "oem", "Toyota", "World's biggest carmaker — 11.32 million vehicles in 2025, ahead of VW for the sixth year; runs Toyota Kirloskar in India.", "Chip and parts shortages hit its output.", "Car buyers worldwide", "Denso, chips", ["denso", "renesas", "bridgestone"], ["vw", "hmc"], c="JP", x="TSE: 7203", mc="Mega"),
 N("vw", "oem", "Volkswagen Group", "No. 2 carmaker (VW, Skoda, Audi); about 8.98 million vehicles in 2025.", "European demand and Chinese competition squeeze it.", "Car buyers worldwide", "Bosch, Continental, CATL", ["bosch", "conti", "catl", "infineon"], ["toyota"], c="DE", x="XETRA: VOW3", mc="Large"),
 N("hmc", "oem", "Hyundai Motor Company (Korea)", "Korean parent of Hyundai Motor India; Hyundai group was No. 3 worldwide in 2025.", "Global demand and US tariffs matter.", "Car buyers worldwide", "LG Energy, Bosch", ["lges", "bosch", "infineon"], ["toyota"], c="KR", x="KRX: 005380", mc="Large"),
 N("suzuki", "oem", "Suzuki Motor (Japan)", "Japanese parent and majority owner of Maruti Suzuki.", "India is its biggest market.", "Maruti Suzuki", "Denso", ["denso"], [], c="JP", x="TSE: 7269", mc="Large"),
 N("honda", "oem", "Honda Motor (Honda 2-wheelers India)", "Japanese maker; its Indian arm HMSI is India's No. 2 two-wheeler maker (≈5.75 million domestic sales, FY26).", "Scooter demand drives it.", "Two-wheeler buyers", "Parts makers", ["unominda", "mrf"], ["heromotoco", "tvsmotor"], c="JP", x="TSE: 7267", mc="Large", s=SH(27, "≈27% of India's domestic two-wheeler sales (5.75 mn of ≈21.4 mn, FY26)", TW, True)),
 N("tesla", "oem", "Tesla", "US EV maker — sold 1.64 million EVs in 2025, down about 9%; entered India in 2025 with imported cars.", "Lost the top EV-maker spot to BYD in 2025.", "EV buyers worldwide", "CATL, LG Energy", ["catl", "lges", "nxp"], ["byd"], c="US", x="NASDAQ: TSLA", mc="Mega"),
 N("byd", "oem", "BYD", "Chinese EV and battery maker — sold about 2.26 million electric cars in 2025, beating Tesla; also world No. 2 in EV batteries (16.4%).", "Cheap Chinese EVs pressure carmakers everywhere.", "EV buyers worldwide; Olectra (bus tech)", "Own batteries and chips", [], ["tesla"], c="CN", x="HKEX: 1211", mc="Mega", s=SH(16.4, "16.4% of world EV battery installations (2025)", BAT)),
 N("maruti", "oem", "Maruti Suzuki", "India's biggest carmaker (Suzuki-owned) — still No. 1, though its share has slipped five years in a row.", "Small-car demand, GST and fuel prices matter most.", "Car buyers", "Suzuki, Motherson, Bosch, MSWIL", ["suzuki"] + CAR_PARTS + ["mrf", "tatasteel", "renesas", "asahiindia"], ["hyundai", "tatamotors", "mm"], nse="MARUTI", s=SH(39.71, "39.71% of Indian passenger-vehicle sales (FY26)", PV)),
 N("mm", "oem", "Mahindra & Mahindra", "SUV and tractor maker — became India's No. 2 passenger-vehicle maker in FY26 and leads tractors (≈42.6% with Swaraj).", "Rural incomes and SUV demand drive it.", "SUV buyers, farmers", "Bosch, Sona, Motherson", ["boschin", "motherson", "msumi", "sonacoms", "mrf", "tatasteel", "nxp"], ["tatamotors", "maruti"], nse="M&M", s=SH(13.42, "13.42% of Indian passenger-vehicle sales (FY26)", MMS)),
 N("tatamotors", "oem", "Tata Motors Passenger Vehicles (incl. JLR)", "Tata's cars, EVs and Jaguar Land Rover; split from the truck business on 1 Oct 2025. India's EV leader in cars.", "JLR (UK) earns most of its profit — a Sep 2025 cyberattack halted JLR for weeks.", "Car buyers in India, JLR buyers worldwide", "Bosch, Motherson, Tata Steel", ["boschin", "motherson", "tatasteel", "apollotyre", "infineon"], ["mm", "maruti"], nse="TMPV", s=SH(13.04, "13.04% of Indian passenger-vehicle sales (FY26)", PV)),
 N("hyundai", "oem", "Hyundai Motor India", "Indian arm of Hyundai; listed Oct 2024. Slipped to No. 4 in FY26.", "SUV competition from Mahindra and Tata hurts its share.", "Car buyers, exports", "Hyundai Korea, Motherson", ["hmc", "motherson", "mrf", "jswsteel", "infineon"], ["maruti", "tatamotors"], nse="HYUNDAI", s=SH(12.29, "12.29% of Indian passenger-vehicle sales (FY26)", PV)),
 N("tmcv", "oem", "Tata Motors (trucks & buses)", "India's biggest truck and bus maker — the commercial-vehicle arm, listed separately on 12 Nov 2025 (sold 3,62,428 vehicles retail in FY26).", "Freight demand, diesel prices and infrastructure spending drive it.", "Truck & bus operators", "Bharat Forge, ZF CV, Bosch", ["bharatforg", "zfcvindia", "boschin", "apollotyre", "tatasteel"], ["ashokley"], nse="TMCV"),
 N("ashokley", "oem", "Ashok Leyland", "Hinduja group truck and bus maker — No. 2 in Indian trucks (1,89,567 vehicles retail in FY26).", "Freight demand and infrastructure spending drive it.", "Truck & bus operators", "Bharat Forge, ZF CV", ["bharatforg", "zfcvindia", "jktyre", "tatasteel"], ["tmcv"], nse="ASHOKLEY"),
 N("heromotoco", "oem", "Hero MotoCorp", "India's biggest two-wheeler maker (6.07 million domestic sales in FY26); also sells Vida EVs and holds a stake in Ather.", "Rural demand and fuel prices drive it.", "Two-wheeler buyers", "Uno Minda, Endurance", ["unominda", "endurance", "boschin", "mrf"], ["honda", "tvsmotor", "bajajauto"], nse="HEROMOTOCO", s=SH(28, "≈28% of India's domestic two-wheeler sales (6.07 mn of ≈21.4 mn, FY26)", TW, True)),
 N("tvsmotor", "oem", "TVS Motor", "Two-wheeler and three-wheeler maker — leads Indian electric two-wheelers (iQube).", "EV demand and exports drive it.", "Two-wheeler buyers, exports", "Uno Minda, Endurance", ["unominda", "endurance", "mrf", "rareearth"], ["bajajauto", "atherenerg"], nse="TVSMOTOR", s=SH(27.1, "≈27.1% of Indian electric two-wheeler registrations (Aug 2026)", E2W_AUG, True)),
 N("bajajauto", "oem", "Bajaj Auto", "Motorcycles, three-wheelers and Chetak EVs; India's biggest exporter of two- and three-wheelers (Africa, Latin America).", "Exports, EV supply (rare-earth magnets) and rural demand matter.", "Two/three-wheeler buyers, exports", "Endurance, Uno Minda", ["endurance", "unominda", "boschin", "mrf", "rareearth"], ["tvsmotor", "heromotoco"], nse="BAJAJ-AUTO", s=SH(22, "≈22% of Indian electric two-wheeler sales (Jul 2026)", E2W_JUL, True)),
 N("eichermot", "oem", "Eicher Motors (Royal Enfield)", "Owns Royal Enfield — dominates mid-size motorcycles; also owns 54.4% of VECV (trucks with Volvo).", "Premium bike demand and exports drive it.", "Motorcycle buyers, truck operators", "Endurance, Bosch", ["endurance", "boschin", "mrf"], [], nse="EICHERMOT", s=SH(94, "≈94% of 250–350cc motorcycle sales (11 months FY26)", RE, True)),
 N("atherenerg", "oem", "Ather Energy", "Electric-scooter maker, No. 3 in Indian e-two-wheelers; listed May 2025.", "Battery and magnet costs and EV demand drive it.", "Scooter buyers", "Cells, magnets", ["rareearth"], ["tvsmotor", "bajajauto"], nse="ATHERENERG"),
 N("olaelec", "oem", "Ola Electric", "Electric-scooter maker building its own cell factory; lost much of its market share in 2025–26.", "Service complaints and competition from TVS and Bajaj hurt it.", "Scooter buyers", "Cells, magnets", ["rareearth"], ["tvsmotor", "bajajauto", "atherenerg"], nse="OLAELEC"),
 N("forcemot", "oem", "Force Motors", "Vans (Traveller), small buses and SUVs; also assembles engines for Mercedes-Benz and BMW in India.", "Van/school-bus demand and luxury-car engine orders drive it.", "Fleet operators, Mercedes, BMW", "Bosch", ["boschin"], [], nse="FORCEMOT"),
 N("olectra", "oem", "Olectra Greentech", "Electric buses using BYD technology (MEIL group).", "City e-bus orders drive it.", "State transport bodies", "BYD", ["byd"], ["jbma"], nse="OLECTRA"),
 N("escorts", "oem", "Escorts Kubota", "Tractor maker owned by Japan's Kubota; also cranes and rail parts.", "Monsoon and rural incomes drive tractor sales.", "Farmers", "Kubota, parts makers", ["boschin"], ["mm"], nse="ESCORTS", s=SH(10.9, "10.9% of Indian tractor retail (FY26)", TRAC)),
 N("beml", "oem", "BEML", "Government maker of mining and construction machines, metro and rail coaches, and defence vehicles.", "Mining, metro and defence orders drive it.", "Coal India, metro rail, Army", "Steel, engines", ["tatasteel"], ["ace"], nse="BEML"),
 N("ace", "oem", "Action Construction Equipment (ACE)", "India's biggest mobile-crane maker; also tractors and construction machines.", "Infrastructure building drives it.", "Builders, infrastructure firms", "Steel", ["tatasteel"], ["beml"], nse="ACE"),

 # ---------- dealers & finance ----------
 N("dealers", "sell", "Vehicle dealers", "Car, bike and truck showrooms.", "Inventory piles up when demand slows.", "", "Carmakers", ["maruti", "mm", "tatamotors", "hyundai", "heromotoco", "bajajauto", "tvsmotor"], c="IN", mc="Many firms"),
 N("shriramfin", "sell", "Shriram Finance", "Biggest lender for used trucks and vehicles.", "Truck demand and diesel prices affect borrowers.", "Truck owners", "Banks, MUFG", ["tmcv", "ashokley"], ["cholafin"], nse="SHRIRAMFIN"),
 N("cholafin", "sell", "Cholamandalam Investment & Finance", "Vehicle, home and small-business loans (Murugappa group).", "Vehicle sales drive it.", "Vehicle buyers", "Banks", ["tmcv", "ashokley", "maruti"], ["shriramfin"], nse="CHOLAFIN"),
 N("mmfin", "sell", "Mahindra & Mahindra Financial", "Loans for tractors, cars and vehicles in rural India.", "Monsoon and rural incomes drive repayments.", "Farmers, rural buyers", "Banks", ["mm", "escorts"], [], nse="M&MFIN"),
 N("sundarmfin", "sell", "Sundaram Finance", "Car and commercial-vehicle loans.", "Vehicle sales drive it.", "Vehicle buyers", "Banks", ["tmcv", "ashokley"], [], nse="SUNDARMFIN"),

 # ---------- users ----------
 N("carbuyers", "use", "Car buyers", "Families and businesses buying cars and SUVs.", "GST, fuel prices and loan rates decide demand.", "", "Dealers", ["dealers", "maruti", "mm", "tatamotors", "hyundai"], c="IN", mc="Users"),
 N("twbuyers", "use", "Two-wheeler buyers", "India's biggest vehicle group — 21.4 million two-wheelers sold in FY26.", "Rural incomes and fuel prices decide demand; EVs were about 11% in Sep 2026.", "", "Dealers", ["dealers", "heromotoco", "honda", "tvsmotor", "bajajauto", "eichermot", "atherenerg", "olaelec"], c="IN", mc="Users"),
 N("fleets", "use", "Truck & bus operators", "Transporters and state bus corporations.", "Freight rates, diesel prices and loan rates matter.", "", "Truck makers, lenders", ["shriramfin", "cholafin", "sundarmfin", "tmcv", "ashokley", "olectra"], c="IN", mc="Users"),
 N("farmers", "use", "Farmers (tractors)", "Tractor buyers — over 10 lakh tractors sold in FY26.", "Monsoon and crop prices decide demand.", "", "Tractor makers, lenders", ["mmfin", "mm", "escorts"], c="IN", mc="Users"),
 N("infrabuilders", "use", "Construction & mining firms", "Builders and miners buying cranes and earth-movers.", "Government infrastructure spending decides demand.", "", "BEML, ACE", ["beml", "ace"], c="IN", mc="Users"),
 N("exportmkts", "use", "Export markets", "Africa, Latin America and Asia for Indian bikes and parts; UK, US and China for JLR.", "Tariffs and currency moves matter.", "", "Indian makers", ["bajajauto", "tvsmotor", "tatamotors", "balkrisind", "sonacoms", "bharatforg", "motherson"], c="WW", mc="Users"),
]

chain = {
 "id": "cars", "name": "Cars & Auto Parts", "short": "Autos",
 "summary": "Steel, aluminium, rubber, chips, batteries and rare-earth magnets → forgings and castings → systems (Bosch, Motherson, Uno Minda) and tyres → vehicle makers (Maruti, Mahindra, Tata, Hero, TVS, Bajaj) → dealers and auto lenders → buyers. India sold about 47 lakh passenger vehicles and 2.14 crore two-wheelers in FY26. Weak points: China's rare-earth magnets and a few car-chip makers.",
 "linkNote": "Links show typical supply relationships (who supplies whom), not confirmed contracts.",
 "roles": {
  "raw": {"name": "Raw material", "color": "#64748B"},
  "elec": {"name": "Chips, batteries & magnets", "color": "#0EA5E9"},
  "tier2": {"name": "Forgings & precision parts", "color": "#A855F7"},
  "tier1": {"name": "Systems & modules", "color": "#F59E0B"},
  "tyre": {"name": "Tyres", "color": "#78716C"},
  "oem": {"name": "Vehicle maker", "color": "#DC2626"},
  "sell": {"name": "Dealer & auto lender", "color": "#10B981"},
  "use": {"name": "Buyer / market", "color": "#8B5CF6"}
 },
 "hub": "maruti",
 "weak": ["rareearth", "nexperia", "renesas", "catl"],
 "levels": [
  {"id": "raw", "name": "Raw materials", "icon": "rock"},
  {"id": "elec", "name": "Chips, batteries & magnets", "icon": "chip"},
  {"id": "tier2", "name": "Forgings, castings & precision parts", "icon": "gear"},
  {"id": "tier1", "name": "Systems & modules", "icon": "factory"},
  {"id": "tyre", "name": "Tyres", "icon": "fit"},
  {"id": "oem", "name": "Vehicle makers", "icon": "car"},
  {"id": "sell", "name": "Dealers & auto lenders", "icon": "box"},
  {"id": "use", "name": "Buyers & markets", "icon": "cart"}
 ],
 "nodes": nodes,
 "history": [
  {"date": "Apr–Jul 2025", "title": "China's rare-earth magnet curbs", "what": "China made exporters of seven rare-earth elements and magnets get licences from April 2025. Indian makers ran short (they hold about 4–6 weeks of stock); Maruti cut near-term e-Vitara EV targets and Bajaj warned of a production dip.", "moves": [], "src": "Al Jazeera", "url": "https://www.aljazeera.com/economy/2025/8/28/how-rare-earth-shortages-are-stalling-indias-burgeoning-ev-sector"},
  {"date": "18 Aug – 4 Sep 2025", "title": "GST cut on small cars and bikes", "what": "Reports of a GST cut lifted auto shares about 4% on 18 Aug. On 3 Sep the GST Council cut small cars (under 4 m) and two-wheelers from 28% to 18%; bigger cars face 40%.", "moves": [{"n": "Mahindra & Mahindra", "p": 7.4, "t": "4 Sep 2025"}, {"n": "Eicher Motors", "p": 3.1, "t": "4 Sep 2025"}], "src": "Business Standard", "url": "https://www.business-standard.com/amp/markets/news/auto-stocks-rally-on-gst-2-0-emkay-sees-m-m-maruti-as-top-beneficiaries-125090400225_1.html"},
  {"date": "2 Sep 2025", "title": "Cyberattack stops Jaguar Land Rover", "what": "A cyberattack shut JLR's factories for about five weeks (≈£5 million lost per day); about 50,000 cars of production were lost.", "moves": [{"n": "Tata Motors", "p": -2.59, "t": "intraday, 25 Sep 2025"}], "src": "Business Standard", "url": "https://www.business-standard.com/markets/news/tata-motors-share-price-today-fall-on-2-billion-euro-jlr-cyberattck-news-production-halt-125092500303_1.html"},
  {"date": "1 Oct – 12 Nov 2025", "title": "Tata Motors splits in two", "what": "Cars, EVs and JLR stayed in Tata Motors Passenger Vehicles (TMPV); trucks and buses became the new Tata Motors (TMCV), listed on 12 Nov 2025 (1 share for each held).", "moves": [], "src": "Business Standard", "url": "https://www.business-standard.com/amp/markets/news/tata-motors-cv-shares-to-list-on-november-12-after-demerger-check-likely-listing-price-details-125111100118_1.html"},
  {"date": "Oct 2025", "title": "Nexperia chip crisis", "what": "The Dutch government took control of Chinese-owned Nexperia; China then blocked exports from its Dongguan site (≈70% of its output). Carmakers warned of shortages and Honda paused a plant in Mexico.", "moves": [], "src": "NBC News", "url": "https://www.nbcnews.com/world/asia/china-blames-netherlands-chip-supply-tensions-nexperia-standoff-rcna242037"},
  {"date": "2025", "title": "BYD passes Tesla in EVs", "what": "BYD sold about 2.26 million electric cars in 2025 while Tesla's sales fell about 9% to 1.64 million.", "moves": [], "src": "Electrifying.com", "url": "https://www.electrifying.com/blog/article/byd-to-overtake-tesla-as-world-s-top-ev-manufacturer"},
  {"date": "FY 2025–26", "title": "Mahindra becomes India's No. 2 carmaker", "what": "Mahindra (13.42%) and Tata (13.04%) both overtook Hyundai (12.29%); Maruti stayed No. 1 at 39.71%, down for a fifth straight year.", "moves": [], "src": "Autocar Professional", "url": "https://www.autocarpro.in/news/hyundai-slips-to-no-4-as-mahindra-and-tata-motors-both-overtake-it-in-fy26-domestic-pv-sales-131913"},
  {"date": "Sep 2026", "title": "EVs pass 11% of two-wheelers", "what": "Electric two-wheelers were 11.4% of all two-wheeler registrations in September 2026; sales jumped after fuel prices rose sharply from May 2026.", "moves": [], "src": "Autocar Professional", "url": "https://www.autocarpro.in/news/electric-two-wheeler-registrations-cross-1-million-in-h1-fy27-as-september-volumes-surge-85-percent-135022"}
 ],
 "keyPoints": [
  "CARS & AUTO PARTS CHAIN – Key points",
  "• Flow: Steel/rubber/chips/batteries/magnets → Forgings & castings → Systems & tyres → Vehicle makers → Dealers & lenders → Buyers",
  "• FY26 cars: Maruti 39.71%, Mahindra 13.42% (new No.2), Tata 13.04%, Hyundai 12.29%",
  "• FY26 two-wheelers: 2.14 crore sold; Hero 6.07 mn, Honda 5.75 mn; EVs ≈11% by Sep 2026 (TVS, Bajaj, Ather lead)",
  "• Weak points: China rare-earth magnets (>90% of processing), car chips (Nexperia, Renesas), CATL batteries (39.2% world share)",
  "• GST cut (Sep 2025): small cars & bikes 28%→18% — boosted Maruti, Hero, Bajaj, TVS",
  "• Tata Motors split (Oct–Nov 2025): TMPV = cars + JLR; TMCV = trucks & buses",
  "• Fuel prices UP → EV makers gain; rubber/steel UP → tyre and parts margins fall",
  "• NSE to watch: MARUTI, M&M, TMPV, TMCV, HYUNDAI, BAJAJ-AUTO, TVSMOTOR, HEROMOTOCO, EICHERMOT, MOTHERSON, BOSCHLTD, SONACOMS, MRF"
 ]
}

if __name__ == "__main__":
    print(write_chain(sys.argv[1], "cars", chain), "nodes")
