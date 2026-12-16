import io, json, time, urllib.parse, urllib.request

UA = "AlamiyaLeadResearch/1.0"

BOXES = {
    "Paris": "48.80,2.25,48.92,2.42",
    "Marseille": "43.24,5.33,43.33,5.45",
    "Lyon": "45.71,4.79,45.80,4.91",
    "Lille": "50.60,3.02,50.67,3.12",
    "Milan": "45.40,9.10,45.54,9.29",
    "Rome": "41.83,12.42,41.98,12.59",
    "Berlin": "52.42,13.24,52.60,13.58",
    "Frankfurt": "50.05,8.55,50.19,8.75",
    "Munich": "48.08,11.45,48.21,11.66",
}

EPS = [
    "https://overpass.openstreetmap.fr/api/interpreter",
    "https://overpass-api.de/api/interpreter",
    "https://overpass.kumi.systems/api/interpreter",
    "https://overpass.private.coffee/api/interpreter",
    "https://overpass.osm.ch/api/interpreter",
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
        for attempt in (1, 2):
            try:
                req = urllib.request.Request(ep, data=data, headers={"User-Agent": UA})
                raw = urllib.request.urlopen(req, timeout=120).read().decode("utf-8", "ignore")
                return json.loads(raw).get("elements", [])
            except Exception as e:
                print("  fail", ep.split("//")[1].split("/")[0], attempt, str(e)[:50], flush=True)
                time.sleep(5)
    return None

allres = {}
for name, box in BOXES.items():
    els = fetch(query_for(box))
    if els is None:
        print(name, "-> NO DATA", flush=True)
        continue
    allres[name] = els
    print(name, "->", len(els), flush=True)
    io.open("tools/halal_all.json", "w", encoding="utf-8").write(
        json.dumps(allres, ensure_ascii=False))
    time.sleep(3)

total = sum(len(v) for v in allres.values())
print("TOTAL elements:", total)