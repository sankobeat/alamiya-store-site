import json, time, urllib.parse, urllib.request

UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/121 Safari/537.36"
Q = '[out:json][timeout:60];(nwr["diet:halal"="yes"](48.82,2.28,48.90,2.40););out tags center;'
data = urllib.parse.urlencode({"data": Q}).encode()

MIRRORS = [
    "https://overpass.osm.jp/api/interpreter",
    "https://overpass.openstreetmap.ru/api/interpreter",
    "https://overpass.mellon.p.jrc.ec.europa.eu/api/interpreter",
    "https://overpass.kumi.systems/api/interpreter",
]

for m in MIRRORS:
    try:
        req = urllib.request.Request(m, data=data, headers={"User-Agent": UA})
        raw = urllib.request.urlopen(req, timeout=45).read().decode("utf-8", "ignore")
        els = json.loads(raw).get("elements", [])
        print("OK  ", m.split("//")[1].split("/")[0], "->", len(els), "elements")
        if els:
            print(json.dumps(els[0].get("tags", {}), ensure_ascii=False)[:300])
    except Exception as e:
        print("FAIL", m.split("//")[1].split("/")[0], str(e)[:60])

# jina proxy attempt
try:
    target = "https://overpass-api.de/api/interpreter?data=" + urllib.parse.quote(Q)
    u = "https://r.jina.ai/" + urllib.parse.quote(target, safe="")
    req = urllib.request.Request(u, headers={"User-Agent": UA, "Accept": "text/plain"})
    raw = urllib.request.urlopen(req, timeout=60).read().decode("utf-8", "ignore")
    print("JINA", len(raw), raw[:200].replace("\n", " "))
except Exception as e:
    print("JINA ERR", str(e)[:80])