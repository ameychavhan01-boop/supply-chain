"""The ~15 major sectors (Amey's choice, 2 Dec 2026). Screener's "Industry Group" -> one major sector.
A new Industry Group that is not listed here goes to "Services & Others" — add it here when that happens."""
SECTORS = [
    {"id": "fin", "name": "Banks & Finance", "icon": "bank"},
    {"id": "it", "name": "IT & Technology", "icon": "chip"},
    {"id": "pharma", "name": "Pharma & Healthcare", "icon": "pill"},
    {"id": "auto", "name": "Auto & Auto Parts", "icon": "car"},
    {"id": "eng", "name": "Engineering & Capital Goods", "icon": "gear"},
    {"id": "chem", "name": "Chemicals & Fertilisers", "icon": "flask"},
    {"id": "metal", "name": "Metals & Mining", "icon": "rock"},
    {"id": "power", "name": "Power & Energy", "icon": "bolt"},
    {"id": "infra", "name": "Infra, Construction & Real Estate", "icon": "building"},
    {"id": "build", "name": "Building Materials", "icon": "box"},
    {"id": "cons", "name": "Consumer", "icon": "cart"},
    {"id": "tex", "name": "Textiles", "icon": "thread"},
    {"id": "media", "name": "Media, Telecom & Entertainment", "icon": "sound"},
    {"id": "logi", "name": "Logistics & Transport", "icon": "routes"},
    {"id": "agri", "name": "Agri & Sugar", "icon": "leaf"},
    {"id": "other", "name": "Services & Others", "icon": "folder"},
]
MAP = {
    "fin": ["Finance", "Banks", "Capital Markets", "Financial Technology (Fintech)", "Insurance"],
    "it": ["IT - Software", "IT - Services", "IT - Hardware"],
    "pharma": ["Pharmaceuticals & Biotechnology", "Healthcare Services", "Healthcare Equipment & Supplies"],
    "auto": ["Auto Components", "Automobiles", "Agricultural, Commercial & Construction Vehicles"],
    "eng": ["Industrial Products", "Industrial Manufacturing", "Electrical Equipment", "Aerospace & Defense", "Engineering Services"],
    "chem": ["Chemicals & Petrochemicals", "Fertilizers & Agrochemicals"],
    "metal": ["Non - Ferrous Metals", "Ferrous Metals", "Minerals & Mining", "Diversified Metals", "Metals & Minerals Trading"],
    "power": ["Power", "Oil", "Petroleum Products", "Gas", "Consumable Fuels", "Other Utilities"],
    "infra": ["Construction", "Realty", "Transport Infrastructure"],
    "build": ["Cement & Cement Products", "Other Construction Materials"],
    "cons": ["Consumer Durables", "Retailing", "Food Products", "Beverages", "Household Products", "Personal Products", "Diversified FMCG",
             "Cigarettes & Tobacco Products", "Leisure Services", "Other Consumer Services"],
    "tex": ["Textiles & Apparels"],
    "media": ["Entertainment", "Media", "Telecom - Services", "Telecom -  Equipment & Accessories", "Telecom - Equipment & Accessories", "Printing & Publication"],
    "logi": ["Transport Services"],
    "agri": ["Agricultural Food & other Products"],
    "other": ["Commercial Services & Supplies", "Diversified", "Paper, Forest & Jute Products"],
}
_IG = {ig.lower(): s for s, igs in MAP.items() for ig in igs}
def sector_of(industry_group):
    return _IG.get((industry_group or "").strip().lower(), "other")
