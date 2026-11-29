"""Map projection (same as src/world.js) + sea-lane network with shortest-path routing."""
import math, heapq

MW, S, Y0 = 1000.0, 159.15494309189535, 2.0016178935776012

def ym(lat): return 1.25 * math.log(math.tan(math.pi / 4 + 0.4 * math.radians(lat)))
def pr(lon, lat):
    lat = max(-89, min(89, lat))
    return ((lon + 180) * MW / 360, S * (Y0 - ym(lat)))

def hav(a, b):
    (lo1, la1), (lo2, la2) = a, b
    p1, p2 = math.radians(la1), math.radians(la2)
    dl = math.radians(lo2 - lo1); dp = p2 - p1
    h = math.sin(dp / 2) ** 2 + math.cos(p1) * math.cos(p2) * math.sin(dl / 2) ** 2
    return 6371 * 2 * math.asin(math.sqrt(h))

# ---------------------------------------------------------------- sea nodes (lon, lat)
SEA = {
 # Persian Gulf & Arabia
 "basra": (48.85, 29.65), "kuwait": (48.45, 29.0), "kharg": (50.25, 29.15), "pg_n": (50.3, 28.0), "rastanura": (50.35, 26.75),
 "raslaffan": (51.75, 26.0), "pg_mid": (53.0, 26.6), "jebelali": (55.0, 25.15), "hormuz": (56.55, 26.45), "fujairah": (56.65, 25.2),
 "gulfoman": (58.6, 24.2), "rashadd": (60.3, 22.4), "oman_s": (57.6, 18.4), "arab_n": (62.5, 21.5), "arab_c": (63.0, 15.5), "salalah": (54.0, 16.85), "socotra": (55.5, 13.2),
 "aden": (47.5, 12.4), "bab": (43.4, 12.55), "redsea_s": (41.2, 15.2), "jeddah": (39.05, 21.45), "redsea_m": (37.7, 22.0),
 "redsea_n": (34.6, 27.3), "suez_s": (32.58, 29.6), "portsaid": (32.33, 31.4),
 # India west coast
 "karachi": (66.85, 24.75), "kutch": (68.7, 22.45), "sikka": (69.75, 22.55), "mundra": (69.7, 22.72), "kandla": (70.15, 22.95),
 "saurashtra": (68.6, 20.8), "pipavav": (71.55, 20.85), "khambhat": (72.2, 20.4), "hazira": (72.62, 21.08), "dahej": (72.55, 21.68),
 "mumbai_off": (72.4, 18.85), "jnpt": (72.93, 18.95), "dabhol": (73.15, 17.58), "goa": (73.75, 15.42), "mangalore": (74.78, 12.92),
 "kerala_off": (75.6, 10.2), "kochi": (76.22, 9.97), "vizhinjam": (76.98, 8.37), "comorin": (77.6, 7.55),
 "lanka_s": (80.6, 5.55), "colombo": (79.8, 6.95), "tuticorin": (78.2, 8.75),
 # India east coast & Bay of Bengal
 "lanka_e": (82.2, 7.8), "chennai": (80.33, 13.1), "ennore": (80.35, 13.27), "krishnapatnam": (80.17, 14.25), "kakinada": (82.32, 16.98),
 "vizag": (83.3, 17.67), "paradip": (86.7, 20.26), "dhamra": (86.98, 20.82), "haldia": (88.05, 21.95), "bay_w": (82.0, 12.8),
 "bay_c": (86.5, 15.0), "bay_n": (88.5, 19.2), "chittagong": (91.75, 22.2), "bay_e": (91.5, 12.5), "sixdeg": (94.2, 6.2),
 # Southeast Asia
 "malacca_n": (97.6, 5.6), "malacca_m": (100.1, 3.4), "portklang": (101.25, 2.95), "dumai": (101.5, 1.85), "singapore": (103.85, 1.18),
 "sing_e": (104.6, 1.4), "scs_s": (106.2, 4.2), "bintulu": (113.0, 3.35), "caimep": (107.05, 10.3), "scs_w": (109.5, 11.0),
 "scs_c": (113.5, 14.0), "scs_n": (115.0, 19.5), "hk": (114.2, 22.15), "shenzhen": (113.88, 22.45), "guangzhou": (113.62, 22.68),
 "luzon": (120.8, 20.6), "kaohsiung": (120.2, 22.55), "taiwan_str": (119.7, 24.3), "xiamen": (118.1, 24.42), "ecs_s": (122.6, 27.2),
 "ningbo": (122.05, 29.85), "shanghai": (122.15, 30.6), "ecs_n": (124.3, 32.0), "yellow_s": (123.2, 35.0), "qingdao": (120.42, 36.0),
 "rizhao": (119.6, 35.35), "bohai": (121.2, 38.3), "tianjin": (117.85, 38.95), "korea_str": (128.6, 34.0), "busan": (129.05, 35.05),
 "ulsan": (129.42, 35.45), "japan_sea": (133.0, 39.0), "kozmino": (132.95, 42.72), "kyushu_s": (130.8, 30.6), "japan_s": (135.5, 33.0),
 "nagoya": (136.88, 34.85), "tokyo": (139.8, 35.25), "japan_e": (142.0, 35.0),
 # Indonesia & Australia
 "sunda": (105.8, -6.0), "java_s": (110.5, -9.8), "lombok": (115.75, -8.85), "makassar_s": (118.3, -4.2), "makassar_n": (119.2, 1.0),
 "kalimantan": (117.8, -1.0), "banjarmasin": (116.7, -3.9), "celebes": (122.5, 4.5), "talaud": (126.4, 4.9), "phil_e": (128.5, 9.0),
 "phil_n": (126.5, 17.5), "ryukyu": (124.5, 24.8), "dampier": (116.75, -20.45), "porthedland": (118.6, -20.15), "nwshelf": (115.8, -18.0),
 "io_e": (110.0, -15.0), "timor": (124.0, -11.8), "arafura": (134.5, -9.6), "torres": (142.3, -10.4), "coral_n": (146.5, -13.5),
 "haypoint": (149.35, -21.2), "gladstone": (151.4, -23.7), "coral_e": (156.5, -17.0), "newcastle": (151.85, -32.95),
 "tasman": (155.0, -30.0), "pac_sw": (160.0, -8.0), "pac_w": (150.0, 8.0), "pac_wn": (145.0, 20.0), "leeuwin": (114.3, -35.5),
 # North Pacific & Americas
 "pac_n1": (152.0, 40.0), "pac_n2": (168.0, 45.0), "date_n": (180.0, 47.0), "date_nw": (-180.0, 47.0), "pac_n3": (-160.0, 46.0),
 "pac_ne": (-138.0, 41.0), "la": (-118.25, 33.72), "baja_w": (-116.8, 29.0), "cr_off": (-87.5, 9.5), "fl_e": (-79.6, 28.5), "cabo": (-110.0, 22.2), "ecuador_off": (-82.2, -2.5), "peru_off": (-77.8, -16.5), "aus_e": (154.3, -27.5), "cabofrio": (-41.6, -23.6), "vancouver": (-123.2, 49.2), "juandefuca": (-124.8, 48.5),
 "manzanillo": (-104.35, 19.05), "pac_mex": (-100.0, 14.0), "panama_p": (-79.55, 8.85), "panama_c": (-79.9, 9.4),
 "carib": (-77.0, 13.5), "windward": (-73.9, 20.0), "bahamas": (-74.5, 26.0), "hatteras": (-74.5, 34.5), "nynj": (-73.95, 40.45),
 "savannah": (-80.85, 31.95), "flstrait": (-80.2, 25.3), "keys": (-82.5, 24.1), "yucatan": (-85.9, 21.7), "gom_c": (-90.0, 26.0),
 "houston": (-94.75, 29.3), "sabine": (-93.85, 29.65), "corpus": (-97.05, 27.8), "nola": (-89.35, 28.95),
 "callao": (-77.25, -12.05), "antofagasta": (-70.5, -23.6), "pac_se": (-85.0, -18.0), "pac_s1": (-120.0, -12.0),
 "pac_s2": (-160.0, -3.0), "date_s": (-180.0, 2.0), "date_se": (180.0, 2.0),
 # Atlantic & Europe
 "gib": (-5.6, 35.93), "algeciras": (-5.42, 36.1), "tanger": (-5.5, 35.88), "portugal": (-10.2, 38.6), "finisterre": (-10.0, 43.6),
 "ushant": (-5.9, 48.5), "channel": (-1.0, 50.1), "dover": (1.55, 51.05), "rotterdam": (3.95, 51.98), "antwerp": (3.55, 51.45),
 "northsea": (4.5, 54.2), "hamburg": (8.5, 53.95), "skagen": (10.9, 57.85), "gbelt": (11.1, 55.6), "baltic": (17.5, 56.2),
 "gotland": (20.5, 58.3), "gulffin": (25.5, 59.75), "primorsk": (28.55, 60.25), "ustluga": (28.25, 59.72), "norway_w": (4.0, 61.5),
 "norway_n": (14.0, 69.5), "nordkapp": (25.5, 71.6), "barents": (40.0, 71.5), "kara": (60.0, 72.5), "sabetta": (72.0, 71.4),
 "med_w": (1.5, 37.7), "sicily": (11.7, 37.15), "med_c": (18.5, 35.0), "crete_s": (25.0, 34.3), "med_e": (29.5, 33.1),
 "alexandria": (29.85, 31.35), "cyprus_e": (34.9, 34.4), "ceyhan": (35.85, 36.8), "aegean": (24.5, 37.3), "piraeus": (23.55, 37.9),
 "dardanelles": (26.2, 40.05), "marmara": (28.0, 40.75), "bosporus": (29.1, 41.25), "bsea_w": (30.8, 43.3), "odesa": (30.85, 46.35),
 "bsea_c": (34.5, 43.3), "novorossiysk": (37.85, 44.65), "genoa": (8.9, 44.3), "marseille": (5.3, 43.25), "ligurian": (8.0, 42.8),
 "atl_ne": (-18.0, 45.0), "atl_c": (-40.0, 40.0), "atl_nw": (-62.0, 39.0), "canary": (-17.0, 28.0), "dakar": (-19.0, 15.0),
 "guinea_c": (-15.0, 9.0), "kamsar": (-14.65, 10.6), "morebaya": (-13.25, 9.25), "atl_eq": (-12.0, 2.0), "gulfguinea": (2.5, 2.5),
 "bonny": (7.05, 4.25), "luanda": (12.8, -8.6), "atl_se": (4.0, -18.0), "satl_e": (8.0, -30.0), "capetown": (17.8, -34.2),
 "cape": (18.4, -35.3), "agulhas": (21.0, -36.2), "io_sw": (35.0, -34.5), "durban": (31.5, -30.2), "richards": (32.15, -28.85),
 "mozch": (41.0, -19.0), "madag_s": (46.0, -27.8), "io_s1": (60.0, -25.0), "io_s2": (80.0, -20.0), "io_c": (72.5, -2.0),
 "io_e2": (95.0, -10.0),
 "brazil_ne": (-34.3, -7.3), "brazil_e": (-36.5, -15.0), "tubarao": (-40.2, -20.28), "santos": (-46.3, -24.05),
 "paranagua": (-48.3, -25.55), "brazil_s": (-44.0, -27.0), "satl_c": (-20.0, -28.0), "pontamadeira": (-44.35, -2.45),
 "brazil_n": (-38.5, -2.5), "atl_w": (-30.0, 10.0), "atl_cw": (-50.0, 30.0),
}

EDGES = """
basra-pg_n kuwait-pg_n kharg-pg_n pg_n-rastanura rastanura-raslaffan raslaffan-pg_mid rastanura-pg_mid pg_mid-jebelali pg_mid-hormuz jebelali-hormuz
hormuz-fujairah hormuz-gulfoman fujairah-gulfoman gulfoman-arab_n gulfoman-rashadd rashadd-arab_n rashadd-oman_s oman_s-salalah rashadd-arab_c oman_s-arab_c gulfoman-karachi salalah-socotra arab_c-socotra
socotra-aden aden-bab bab-redsea_s redsea_s-jeddah jeddah-redsea_m redsea_s-redsea_m redsea_m-redsea_n redsea_n-suez_s suez_s-portsaid
arab_n-karachi arab_n-kutch karachi-kutch kutch-sikka sikka-mundra mundra-kandla kutch-saurashtra arab_n-saurashtra saurashtra-pipavav pipavav-khambhat
khambhat-hazira khambhat-dahej saurashtra-mumbai_off khambhat-mumbai_off arab_c-mumbai_off arab_n-mumbai_off mumbai_off-jnpt mumbai_off-dabhol
dabhol-goa mumbai_off-goa goa-mangalore mangalore-kerala_off kerala_off-kochi kerala_off-comorin vizhinjam-comorin arab_c-kerala_off arab_c-comorin
comorin-tuticorin comorin-colombo colombo-lanka_s comorin-lanka_s lanka_s-lanka_e lanka_e-bay_w bay_w-chennai chennai-ennore ennore-krishnapatnam
krishnapatnam-kakinada kakinada-vizag bay_w-bay_c bay_c-vizag bay_c-kakinada vizag-paradip bay_c-paradip paradip-dhamra dhamra-haldia bay_n-haldia
bay_c-bay_n bay_n-paradip bay_n-chittagong bay_c-bay_e bay_e-sixdeg lanka_e-bay_e lanka_s-sixdeg lanka_e-sixdeg bay_e-malacca_n sixdeg-malacca_n
malacca_n-malacca_m malacca_m-portklang portklang-dumai portklang-singapore dumai-singapore singapore-sing_e sing_e-scs_s scs_s-bintulu scs_s-caimep
scs_s-scs_w caimep-scs_w scs_w-scs_c bintulu-scs_c scs_c-scs_n scs_n-hk hk-shenzhen hk-guangzhou scs_n-luzon scs_n-kaohsiung hk-kaohsiung
kaohsiung-taiwan_str scs_n-taiwan_str taiwan_str-xiamen taiwan_str-ecs_s luzon-ryukyu ryukyu-ecs_s luzon-kaohsiung ecs_s-ningbo ningbo-shanghai
shanghai-ecs_n ecs_s-ecs_n ecs_n-yellow_s yellow_s-qingdao qingdao-rizhao yellow_s-rizhao yellow_s-bohai bohai-tianjin ecs_n-korea_str
korea_str-busan busan-ulsan ulsan-japan_sea japan_sea-kozmino korea_str-kyushu_s ecs_n-kyushu_s kyushu_s-japan_s japan_s-nagoya japan_s-tokyo
nagoya-tokyo tokyo-japan_e
singapore-sunda sing_e-sunda sunda-java_s java_s-lombok lombok-makassar_s makassar_s-kalimantan kalimantan-makassar_n makassar_s-banjarmasin
banjarmasin-kalimantan makassar_n-celebes celebes-talaud talaud-phil_e phil_e-phil_n phil_n-ryukyu phil_n-luzon phil_e-pac_w pac_w-pac_wn
pac_wn-japan_e pac_wn-phil_n lombok-io_e io_e-nwshelf nwshelf-dampier dampier-porthedland nwshelf-porthedland porthedland-timor timor-lombok
timor-arafura arafura-torres torres-coral_n coral_n-haypoint haypoint-gladstone gladstone-aus_e aus_e-newcastle aus_e-tasman haypoint-coral_e gladstone-coral_e
coral_e-pac_sw pac_sw-pac_w newcastle-tasman tasman-coral_e io_e-leeuwin io_e-io_e2 io_e2-sunda io_e2-sixdeg sixdeg-io_e2
japan_e-pac_n1 pac_n1-pac_n2 pac_n2-date_n date_n-date_nw date_nw-pac_n3 pac_n3-pac_ne pac_ne-la pac_ne-juandefuca juandefuca-vancouver
la-baja_w baja_w-cabo cabo-manzanillo manzanillo-pac_mex cabo-pac_mex pac_mex-cr_off cr_off-panama_p panama_p-panama_c panama_c-carib carib-windward windward-bahamas bahamas-hatteras
hatteras-nynj bahamas-savannah savannah-hatteras flstrait-fl_e fl_e-savannah flstrait-bahamas flstrait-keys keys-gom_c gom_c-houston gom_c-sabine
gom_c-corpus gom_c-nola carib-yucatan yucatan-gom_c yucatan-keys
pac_mex-callao callao-pac_se antofagasta-pac_se pac_se-pac_s1 pac_s1-pac_s2 pac_s2-date_s date_s-date_se date_se-pac_w panama_p-ecuador_off ecuador_off-callao callao-peru_off peru_off-antofagasta
gib-algeciras gib-tanger gib-portugal portugal-finisterre finisterre-ushant ushant-channel channel-dover dover-antwerp dover-rotterdam rotterdam-northsea
antwerp-rotterdam northsea-hamburg northsea-skagen skagen-gbelt gbelt-baltic baltic-gotland gotland-gulffin gulffin-primorsk gulffin-ustluga
northsea-norway_w norway_w-norway_n norway_n-nordkapp nordkapp-barents barents-kara kara-sabetta
gib-med_w med_w-marseille med_w-ligurian ligurian-genoa ligurian-sicily med_w-sicily sicily-med_c med_c-crete_s crete_s-med_e med_e-portsaid
med_e-alexandria alexandria-portsaid med_e-cyprus_e portsaid-cyprus_e cyprus_e-ceyhan crete_s-aegean aegean-piraeus aegean-dardanelles
dardanelles-marmara marmara-bosporus bosporus-bsea_w bsea_w-odesa bsea_w-bsea_c bsea_c-novorossiysk
portugal-canary portugal-atl_ne finisterre-atl_ne atl_ne-atl_c atl_c-atl_nw atl_nw-nynj atl_nw-hatteras atl_c-bahamas atl_cw-flstrait atl_c-atl_cw
atl_cw-bahamas canary-dakar dakar-guinea_c guinea_c-kamsar guinea_c-morebaya guinea_c-atl_eq atl_eq-gulfguinea gulfguinea-bonny atl_eq-atl_se
gulfguinea-luanda luanda-atl_se atl_se-satl_e satl_e-capetown capetown-cape cape-agulhas satl_e-cape agulhas-io_sw io_sw-durban durban-richards
richards-mozch io_sw-madag_s madag_s-io_s1 io_s1-io_s2 io_s2-io_e2 io_s2-io_e io_s1-io_c io_c-comorin io_c-lanka_s io_c-arab_c io_c-sixdeg
mozch-socotra madag_s-mozch io_s1-socotra
dakar-atl_w atl_w-brazil_n brazil_n-pontamadeira brazil_n-brazil_ne brazil_ne-brazil_e brazil_e-tubarao tubarao-cabofrio cabofrio-santos santos-paranagua
paranagua-brazil_s brazil_s-satl_c tubarao-satl_c satl_c-satl_e satl_c-cape atl_w-carib atl_w-atl_cw atl_eq-brazil_ne atl_w-canary
"""

GRAPH = {}
for pair in EDGES.split():
    a, b = pair.split("-")
    assert a in SEA and b in SEA, pair
    d = 0.0 if {a, b} in ({"date_n", "date_nw"}, {"date_s", "date_se"}) else hav(SEA[a], SEA[b])
    GRAPH.setdefault(a, []).append((b, d)); GRAPH.setdefault(b, []).append((a, d))

def route(a, b, avoid=()):
    """Shortest sea path a -> b avoiding the named nodes."""
    dist, prev, pq = {a: 0}, {}, [(0, a)]
    while pq:
        d, u = heapq.heappop(pq)
        if u == b: break
        if d > dist.get(u, 1e18): continue
        for v, w in GRAPH.get(u, []):
            if v in avoid and v != b: continue
            nd = d + w
            if nd < dist.get(v, 1e18): dist[v] = nd; prev[v] = u; heapq.heappush(pq, (nd, v))
    assert b in dist, (a, b, avoid)
    path = [b]
    while path[-1] != a: path.append(prev[path[-1]])
    return path[::-1]

def via(*stops, avoid=()):
    """Route through a list of stops (each consecutive pair routed by shortest path)."""
    out = [stops[0]]
    for i in range(len(stops) - 1): out += route(stops[i], stops[i + 1], avoid)[1:]
    return out

def km(path):
    return sum(hav(SEA[path[i]], SEA[path[i + 1]]) for i in range(len(path) - 1) if {path[i], path[i + 1]} not in ({"date_n", "date_nw"}, {"date_s", "date_se"}))

# ---------------------------------------------------------------- path → SVG d (smooth, antimeridian-safe)
def _smooth(pts):
    """Catmull-Rom → cubic Bézier for a gentle, professional curve."""
    if len(pts) < 3: return "M%.1f %.1f" % pts[0] + "".join("L%.1f %.1f" % p for p in pts[1:])
    d = "M%.1f %.1f" % pts[0]
    for i in range(len(pts) - 1):
        p0 = pts[i - 1] if i > 0 else pts[i]; p1 = pts[i]; p2 = pts[i + 1]; p3 = pts[i + 2] if i + 2 < len(pts) else p2
        t = 0.18
        c1 = (p1[0] + (p2[0] - p0[0]) * t, p1[1] + (p2[1] - p0[1]) * t)
        c2 = (p2[0] - (p3[0] - p1[0]) * t, p2[1] - (p3[1] - p1[1]) * t)
        d += "C%.1f %.1f %.1f %.1f %.1f %.1f" % (c1 + c2 + p2)
    return d

def lonlat_d(coords, smooth=True):
    """coords: list of (lon,lat). Splits at the antimeridian. Returns (d, bbox)."""
    segs, cur = [], [coords[0]]
    for p in coords[1:]:
        q = cur[-1]
        if abs(p[0] - q[0]) > 180 and abs(q[0]) == 180 and abs(p[0]) == 180:
            segs.append(cur); cur = [p]  # jump from +180 to -180 (same place on the globe)
        elif abs(p[0] - q[0]) > 180:
            # cross the date line: interpolate latitude at ±180
            lo1 = q[0]; lo2 = p[0] + (360 if p[0] < q[0] else -360)
            edge = 180 if lo2 > lo1 else -180
            t = (edge - lo1) / (lo2 - lo1); la = q[1] + (p[1] - q[1]) * t
            cur.append((edge, la)); segs.append(cur); cur = [(-edge, la), p]
        else:
            cur.append(p)
    segs.append(cur)
    d, xs, ys = "", [], []
    for s in segs:
        # drop exact duplicates
        s2 = [s[0]] + [p for i, p in enumerate(s[1:]) if p != s[i]]
        if len(s2) < 2: continue
        pts = [pr(*p) for p in s2]
        xs += [p[0] for p in pts]; ys += [p[1] for p in pts]
        d += _smooth(pts) if smooth else "M%.1f %.1f" % pts[0] + "".join("L%.1f %.1f" % p for p in pts[1:])
    if not xs: return "", [0, 0, 0, 0]
    return d, [round(min(xs), 1), round(min(ys), 1), round(max(xs), 1), round(max(ys), 1)]

def sea_d(path): return lonlat_d([SEA[n] for n in path])

def gc(a, b, n=40):
    """Great-circle points between two lon/lat points (for flights / cables)."""
    lo1, la1, lo2, la2 = map(math.radians, (a[0], a[1], b[0], b[1]))
    dd = 2 * math.asin(math.sqrt(math.sin((la2 - la1) / 2) ** 2 + math.cos(la1) * math.cos(la2) * math.sin((lo2 - lo1) / 2) ** 2))
    if dd == 0: return [a, b]
    out = []
    for i in range(n + 1):
        f = i / n; A = math.sin((1 - f) * dd) / math.sin(dd); B = math.sin(f * dd) / math.sin(dd)
        x = A * math.cos(la1) * math.cos(lo1) + B * math.cos(la2) * math.cos(lo2)
        y = A * math.cos(la1) * math.sin(lo1) + B * math.cos(la2) * math.sin(lo2)
        z = A * math.sin(la1) + B * math.sin(la2)
        out.append((math.degrees(math.atan2(y, x)), math.degrees(math.atan2(z, math.sqrt(x * x + y * y)))))
    return out
