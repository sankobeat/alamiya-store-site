import io, json, time, urllib.parse, urllib.request

UA = "AlamiyaLeadResearch/1.0 (local dev script)"

ALGIERS = (36.62, 2.75, 36.90, 3.30)   # south, west, north, east
MEDEA   = (36.15, 2.55, 36.42, 3.05)

RELEVANT_SHOP = {
    "hardware", "doityourself", "trade", "paint", "electrical", "electronics",
    "bathroom_furnishing", "plumbing", "tiles", "furniture", "kitchen",
    "car_repair", "beauty", "hairdresser", "bakery", "pastry", "printer",
    "sports", "dry_cleaning", "laundry", "garden_centre", "building_materials",
}
RELEVANT_CRAFT = {
    "plumber", "electrician", "painter", "carpenter", "hvac", "metal_construction",
    "builder", "tiler", "gardener", "joiner", "roofer", "glaziery", "scaffolder",
    "insulation", "stonemason", "upholsterer", "handicraft", "photographer",
}
RELEVANT_AMENITY = {"gym", "restaurant", "cafe", "fast_food", "car_wash", "driving_school"}
RELEVANT_OFFICE = {"company", "estate_agent", "financial", "insurance", "lawyer", "architect"}

def build_query(bbox):
    s, w, n, e = bbox
    b = "%s,%s,%s,%s" % (s, w, n, e)
    parts = [
        'node["shop"](%s);' % b, 'way["shop"](%s);' % b,
        'node["craft"](%s);' % b, 'way["craft"](%s);' % b,
        'node["amenity"](%s);' % b, 'way["amenity"](%s);' % b,
        'node["office"](%s);' % b, 'way["office"](%s);' % b,
    ]
    return "[out:json][timeout:120];(" + "".join(parts) + ");out tags center;"

ENDPOINTS = [
    "https://overpass-api.de/api/interpreter",
    "https://overpass.kumi.systems/api/interpreter",
    "https://overpass.private.coffee/api/interpreter",
    "https://maps.mail.ru/osm/tools/overpass/api/interpreter",
]

def overpass(query):
    data = urllib.parse.urlencode({"data": query}).encode()
    last = None
    for ep in ENDPOINTS:
        for attempt in (1, 2):
            try:
                req = urllib.request.Request(ep, data=data, headers={"User-Agent": UA})
                raw = urllib.request.urlopen(req, timeout=180).read().decode("utf-8", "ignore")
                res = json.loads(raw)
                print("  via", ep, "->", len(res.get("elements", [])), "elements")
                return res
            except Exception as e:
                last = e
                print("  fail", ep, attempt, str(e)[:90])
                time.sleep(3)
    raise last

def first_tag(tags, keys):
    for k in keys:
        if tags.get(k):
            return tags[k]
    return ""

rows = []
seen = set()

for label, bbox in (("Alger", ALGIERS), ("Medea", MEDEA)):
    res = overpass(build_query(bbox))
    els = res.get("elements", [])
    print(label, "elements:", len(els))
    for el in els:
        t = el.get("tags", {})
        name = t.get("name") or t.get("name:fr") or t.get("name:ar") or ""
        if not name:
            continue
        cat_type, cat_val = "", ""
        for k in ("shop", "craft", "amenity", "office"):
            if t.get(k):
                cat_type, cat_val = k, t[k]
                break
        if cat_type == "shop" and cat_val not in RELEVANT_SHOP:
            continue
        if cat_type == "craft" and cat_val not in RELEVANT_CRAFT:
            continue
        if cat_type == "amenity" and cat_val not in RELEVANT_AMENITY:
            continue
        if cat_type == "office" and cat_val not in RELEVANT_OFFICE:
            continue

        site = first_tag(t, ("website", "contact:website", "url"))
        key = (name.lower(), cat_val, el.get("id"))
        if key in seen:
            continue
        seen.add(key)

        lat = el.get("lat") or (el.get("center") or {}).get("lat")
        lon = el.get("lon") or (el.get("center") or {}).get("lon")

        rows.append({
            "city": t.get("addr:city") or label,
            "city_group": label,
            "name": name,
            "type": cat_val,
            "type_group": cat_type,
            "phone": first_tag(t, ("phone", "contact:phone", "contact:mobile", "mobile")),
            "facebook": first_tag(t, ("contact:facebook", "facebook")),
            "website": site,
            "no_website": not bool(site),
            "addr": " ".join(x for x in (t.get("addr:housenumber"), t.get("addr:street")) if x),
            "lat": lat, "lon": lon,
            "osm": el.get("id"),
            "opening_hours": t.get("opening_hours", ""),
        })

rows.sort(key=lambda r: (r["city_group"], not r["no_website"], r["type"], r["name"]))
io.open("tools/leads_osm.json", "w", encoding="utf-8").write(json.dumps(rows, ensure_ascii=False, indent=1))

nosite = [r for r in rows if r["no_website"]]
print("TOTAL", len(rows))
print("no-website:", len(nosite))
print("no-website + phone:", sum(1 for r in nosite if r["phone"]))
print("no-website + facebook:", sum(1 for r in nosite if r["facebook"]))
print("Alger no-site:", sum(1 for r in nosite if r["city_group"] == "Alger"))
print("Medea no-site:", sum(1 for r in nosite if r["city_group"] == "Medea"))