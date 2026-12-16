import time, urllib.request

UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/121 Safari/537.36"

for url in ("https://overpass-api.de/api/status",
            "https://overpass.kumi.systems/api/status",
            "https://overpass.private.coffee/api/status",
            "https://overpass.osm.ch/api/status"):
    try:
        req = urllib.request.Request(url, headers={"User-Agent": UA})
        raw = urllib.request.urlopen(req, timeout=15).read().decode("utf-8", "ignore")
        print(url.split("//")[1].split("/")[0], "->", raw.replace("\n", " | ")[:160])
    except Exception as e:
        print(url.split("//")[1].split("/")[0], "ERR", str(e)[:70])