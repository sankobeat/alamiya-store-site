import io, json, os, time, urllib.parse, urllib.request

UA = "AlamiyaLeadResearch/1.0"
OUT = "tools/halal_all.json"

# country -> {city: bbox}
CITIES = {
    "FR": {
        "Paris":     "48.80,2.22,48.92,2.45",
        "Marseille": "43.22,5.30,43.36,5.50",
        "Lyon":      "45.69,4.75,45.83,4.95",
        "Lille":     "50.58,2.98,50.70,3.16",
        "Toulouse":  "43.55,1.36,43.65,1.52",
    },
    "IT": {
        "Milan":     "45.38,9.06,45.55,9.32",
        "Rome":      "41.80,12.35,42.02,12.68",
        "Turin":     "45.00,7.58,45.14,7.78",
        "Bologna":   "44.45,11.27,44.54,11.42",
    },
    "DE": {
        "Berlin":    "52.40,13.20,52.62,13.62",
        "Frankfurt": "50.02,8.50,50.22,8.80",
        "Munich":    "48.05,11.40,48.24,11.70",
        "Hamburg":   "53.48,9.88,53.63,10.18",
        "Cologne":   "50.88,6.88,51.00,7.06",
    },
}

EPS = [
    "https://overpass.kumi.systems/api/interpreter",
    "https://overpass-api.de/api/interpreter",
    "https://overpass.private.coffee/api/interpreter",
]

def query_for(box):
    return ('[out:json][timeout:90];('
            'nwr["diet:halal"="yes"](%s);'
            'nwr["halal"="yes"](%s);'
            'nwr["name"~"halal",i]["amenity"](%s);'
            'nwr["name"~"halal",i]["shop"](%s);'
            'nwr["name"~"halal",i]["craft"](%s);'
            'nwr["name"~"halal",i]["office"](%s);'
            ');out tags center;') % ((box,) * 6)

def fetch(q):
    data = urllib.parse.urlencode({"data": q}).encode()
    for ep in EPS:
        for _ in range(2):
            try:
                req = urllib.request.Request(ep, data=data, headers={"User-Agent": UA})
                raw = urllib.request.urlopen(req, timeout=150).read().decode("utf-8", "ignore")
                return json.loads(raw).get("elements", [])
            except Exception as e:
                print("   fail", ep.split("//")[1].split("/")[0], str(e)[:50], flush=True)
                time.sleep(8)
    return None

saved = {}
if os.path.exists(OUT):
    try:
        saved = json.load(io.open(OUT, encoding="utf-8"))
    except Exception:
        saved = {}

for cc, cities in CITIES.items():
    for city, box in cities.items():
        key = cc + "|" + city
        if key in saved:
            print("skip", key, len(saved[key]), flush=True)
            continue
        els = fetch(query_for(box))
        if els is None:
            print("NODATA", key, flush=True)
            continue
        saved[key] = els
        io.open(OUT, "w", encoding="utf-8").write(json.dumps(saved, ensure_ascii=False))
        print("done", key, len(els), flush=True)
        time.sleep(4)

print("TOTAL cities:", len(saved), "elements:", sum(len(v) for v in saved.values()))