import io, json, time, urllib.parse, urllib.request

UA = "AlamiyaLeadResearch/1.0"
BOX = "36.62,2.75,36.90,3.30"   # Alger

Q = ('[out:json][timeout:120];('
     'nwr["contact:facebook"](%s);nwr["facebook"](%s);'
     'nwr["contact:instagram"](%s);nwr["instagram"](%s);'
     'nwr["contact:tiktok"](%s);'
     'nwr["website"~"facebook|instagram|tiktok"](%s);'
     'nwr["contact:website"~"facebook|instagram|tiktok"](%s);'
     ');out tags center;') % ((BOX,) * 7)

EPS = ["https://overpass-api.de/api/interpreter",
       "https://overpass.kumi.systems/api/interpreter",
       "https://overpass.private.coffee/api/interpreter"]

def run():
    data = urllib.parse.urlencode({"data": Q}).encode()
    for ep in EPS:
        try:
            req = urllib.request.Request(ep, data=data, headers={"User-Agent": UA})
            raw = urllib.request.urlopen(req, timeout=120).read().decode("utf-8", "ignore")
            return json.loads(raw).get("elements", [])
        except Exception as e:
            print("fail", ep.split("//")[1].split("/")[0], str(e)[:60], flush=True)
            time.sleep(5)
    return []

els = run()
print("elements:", len(els), flush=True)
io.open("tools/social_algiers_raw.json", "w", encoding="utf-8").write(json.dumps(els, ensure_ascii=False))