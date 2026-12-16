import io, json, os, time, urllib.parse, urllib.request

UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/121 Safari/537.36"
OUT = "tools/halal_all.json"

CITIES = [
    ("FR", "Paris",     "48.78,2.20,48.94,2.48"),
    ("FR", "Marseille", "43.20,5.28,43.38,5.52"),
    ("FR", "Lyon",      "45.68,4.72,45.84,4.98"),
    ("FR", "Lille",     "50.56,2.95,50.72,3.18"),
    ("IT", "Milan",     "45.38,9.06,45.55,9.32"),
    ("IT", "Rome",      "41.78,12.32,42.04,12.70"),
    ("DE", "Berlin",    "52.38,13.18,52.64,13.64"),
    ("DE", "Frankfurt", "50.00,8.48,50.24,8.82"),
]

EPS = ["https://overpass.kumi.systems/api/interpreter",
       "https://overpass-api.de/api/interpreter"]

def Q(box):
    # minimal: only diet:halal / halal tags
    return '[out:json][timeout:60];(nwr["diet:halal"="yes"](%s);nwr["halal"="yes"](%s););out tags center;' % (box, box)

def get(q):
    data = urllib.parse.urlencode({"data": q}).encode()
    for ep in EPS:
        for _ in range(3):
            try:
                req = urllib.request.Request(ep, data=data, headers={"User-Agent": UA})
                r = urllib.request.urlopen(req, timeout=120)
                body = r.read().decode("utf-8", "ignore")
                if body[:1] == "{":
                    return json.loads(body).get("elements", [])
                print("   non-json from", ep.split("//")[1].split("/")[0], body[:60].replace("\n", " "), flush=True)
            except Exception as e:
                print("   fail", ep.split("//")[1].split("/")[0], str(e)[:50], flush=True)
            time.sleep(12)
    return None

saved = {}
if os.path.exists(OUT):
    try:
        saved = json.load(io.open(OUT, encoding="utf-8"))
    except Exception:
        saved = {}

for cc, city, box in CITIES:
    k = cc + "|" + city
    if k in saved and saved[k]:
        print("skip", k, len(saved[k]), flush=True); continue
    els = get(Q(box))
    if els:
        saved[k] = els
        io.open(OUT, "w", encoding="utf-8").write(json.dumps(saved, ensure_ascii=False))
        print("done", k, len(els), flush=True)
    else:
        print("NODATA", k, flush=True)
    time.sleep(10)

print("TOTAL", sum(len(v) for v in saved.values()))