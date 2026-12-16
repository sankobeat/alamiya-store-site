import io, json, time, urllib.parse, urllib.request
from collections import Counter

UA = "AlamiyaLeadResearch/1.0 (local dev script)"

BBOXES = [
    ("Alger", (36.62, 2.75, 36.90, 3.30)),
    ("Medea", (36.15, 2.55, 36.42, 3.05)),
]

TAG_KEYS = ["shop", "craft", "amenity", "office", "healthcare", "tourism", "leisure", "club"]

ENDPOINTS = [
    "https://overpass-api.de/api/interpreter",
    "https://overpass.kumi.systems/api/interpreter",
    "https://overpass.private.coffee/api/interpreter",
    "https://maps.mail.ru/osm/tools/overpass/api/interpreter",
]

def build_query(bbox):
    s, w, n, e = bbox
    box = "%s,%s,%s,%s" % (s, w, n, e)
    parts = "".join('nwr["%s"](%s);' % (k, box) for k in TAG_KEYS)
    return "[out:json][timeout:180];(" + parts + ");out tags center;"

def overpass(query):
    data = urllib.parse.urlencode({"data": query}).encode()
    last = None
    for ep in ENDPOINTS:
        for attempt in (1, 2):
            try:
                req = urllib.request.Request(ep, data=data, headers={"User-Agent": UA})
                raw = urllib.request.urlopen(req, timeout=200).read().decode("utf-8", "ignore")
                res = json.loads(raw)
                print("  via", ep.split("//")[1].split("/")[0], "->", len(res.get("elements", [])), "elements")
                return res
            except Exception as e:
                last = e
                print("  fail", ep.split("//")[1].split("/")[0], attempt, str(e)[:70])
                time.sleep(3)
    raise last

def first_tag(tags, keys):
    for k in keys:
        if tags.get(k):
            return tags[k]
    return ""

def has_website(tags):
    for k, v in tags.items():
        lk = k.lower()
        if not v:
            continue
        looks_site = (lk == "website" or lk.endswith(":website") or lk == "url" or lk.endswith(":url"))
        if looks_site:
            low = v.lower()
            if "facebook.com" in low or "instagram.com" in low:
                continue
            return v
    return ""

def is_closed(tags):
    for k in tags:
        lk = k.lower()
        if lk.startswith(("disused", "abandoned", "removed", "razed", "demolished")):
            return True
    if tags.get("shop") in ("vacant", "no") or tags.get("amenity") == "vacant":
        return True
    return False

def get_cat(tags):
    for k in TAG_KEYS:
        if tags.get(k):
            return k, tags[k]
    return "", ""

# ---------------------------------------------------------------- exclusions
SKIP_AMENITY = {
    "bench", "waste_basket", "waste_disposal", "recycling", "parking", "parking_entrance",
    "parking_space", "bicycle_parking", "motorcycle_parking", "fuel", "atm", "toilets",
    "drinking_water", "fountain", "shelter", "bus_station", "taxi", "vending_machine",
    "post_box", "telephone", "charging_station", "letter_box", "smoking_area", "grave_yard",
    "place_of_worship", "public_building", "police", "fire_station", "townhall", "courthouse",
    "prison", "park", "garden", "playground", "shelter", "bench", "clock", "bicycle_rental",
    "car_rental_place", "money_transfer", "bureau_de_change", "social_facility",
}
SKIP_LEISURE = {"park", "garden", "playground", "pitch", "track", "common", "dog_park",
                "slipway", "fire_hydrant", "picnic_table", "fitness_station", "bleachers"}
SKIP_TOURISM = {"viewpoint", "artwork", "information", "picnic_site", "attraction"}

# ------------------------------------------------------------- priority sets
A_TYPES = {
    # health
    "dentist", "clinic", "doctors", "doctor", "physiotherapist", "optometrist", "laboratory",
    "veterinary", "veterinarian", "psychotherapist", "podiatrist", "speech_therapist",
    "midwife", "nurse", "hospital", "rehabilitation", "sample_collection",
    # professional services
    "lawyer", "architect", "accountant", "tax_advisor", "estate_agent", "insurance",
    "financial", "it", "employment_agency", "consulting", "company", "notary",
    "educational_institution", "surveyor", "engineer",
    # tourism / education
    "hotel", "guest_house", "motel", "hostel", "chalet", "camp_site", "caravan_site",
    "driving_school", "school", "college", "kindergarten", "language_school", "music_school",
    # crafts (building / home / property)
    "plumber", "electrician", "painter", "carpenter", "hvac", "metal_construction", "builder",
    "tiler", "roofer", "stonemason", "joiner", "glaziery", "insulation", "scaffolder",
    "handicraft", "upholsterer", "gardener", "locksmith", "window_construction",
    # retail (building / home / specialist)
    "hardware", "doityourself", "paint", "electrical", "bathroom_furnishing", "plumbing",
    "tiles", "building_materials", "kitchen", "furniture", "electronics", "medical_supply",
    "optician", "garden_centre", "trade", "doors", "windows", "flooring", "glaziery",
    # leisure
    "fitness_centre", "sports_centre", "swimming_pool", "stadium", "bowling_alley", "dance",
    "sauna", "spa",
}

B_TYPES = {
    "restaurant", "cafe", "fast_food", "bar", "pub", "biergarten", "ice_cream", "bakery",
    "pastry", "confectionery", "butcher", "seafood", "greengrocer", "supermarket",
    "convenience", "grocery", "kiosk", "hairdresser", "beauty", "cosmetics", "car_repair",
    "car_wash", "tyres", "dry_cleaning", "laundry", "florist", "jewelry", "clothes", "shoes",
    "boutique", "sports", "toys", "gift", "mobile_phone", "telecommunication", "travel_agency",
    "bicycle", "pet", "pet_grooming", "stationery", "copyshop", "printer", "photographer",
    "photo", "books", "art", "music", "video", "games", "interior_decoration", "fabric",
    "tailor", "bag", "watches", "gold", "alcohol", "wine", "tobacco", "farm", "variety_store",
    "department_store", "mall", "nightclub", "casino", "pharmacy", "clinic", "car",
}

def tier(cat_type, cat_val):
    v = (cat_val or "").lower()
    if v in A_TYPES:
        return "A"
    if v in B_TYPES:
        return "B"
    return "C"

def addr_of(t):
    parts = [t.get("addr:housenumber"), t.get("addr:street"), t.get("addr:suburb")]
    s = " ".join(x for x in parts if x)
    return s.strip()

rows = []
seen = set()

for label, bbox in BBOXES:
    res = overpass(build_query(bbox))
    els = res.get("elements", [])
    print(label, "elements:", len(els))
    for el in els:
        t = el.get("tags", {})
        if is_closed(t):
            continue
        cat_type, cat_val = get_cat(t)
        if not cat_type:
            continue
        if cat_type == "amenity" and cat_val in SKIP_AMENITY:
            continue
        if cat_type == "leisure" and cat_val in SKIP_LEISURE:
            continue
        if cat_type == "tourism" and cat_val in SKIP_TOURISM:
            continue
        name = t.get("name") or t.get("name:fr") or t.get("name:ar") or ""
        name = name.strip()
        if not name:
            continue
        site = has_website(t)
        if site:
            continue  # already has a website -> not a prospect

        phone = first_tag(t, ("phone", "contact:phone", "contact:mobile", "mobile"))
        fb = first_tag(t, ("contact:facebook", "facebook"))
        addr = addr_of(t)
        lat = el.get("lat") or (el.get("center") or {}).get("lat")
        lon = el.get("lon") or (el.get("center") or {}).get("lon")
        key = (name.lower(), cat_val, el.get("id"))
        if key in seen:
            continue
        seen.add(key)

        rows.append({
            "city": label,
            "name": name,
            "cat_type": cat_type,
            "type": cat_val,
            "tier": tier(cat_type, cat_val),
            "phone": phone.strip(),
            "facebook": fb.strip(),
            "addr": addr,
            "hours": t.get("opening_hours", ""),
            "website": "",
            "brand": t.get("brand", ""),
            "lat": lat,
            "lon": lon,
            "osm": el.get("id"),
        })

# ---- de-dup: same name+type in same city -> keep the richest record ----
best = {}
for r in rows:
    k = (r["city"], r["name"].lower(), r["type"])
    prev = best.get(k)
    if prev is None:
        best[k] = r
    else:
        score_prev = (len(prev["phone"]) > 0) + (len(prev["addr"]) > 0) + (len(prev["facebook"]) > 0) + (len(prev["hours"]) > 0)
        score_new = (len(r["phone"]) > 0) + (len(r["addr"]) > 0) + (len(r["facebook"]) > 0) + (len(r["hours"]) > 0)
        if score_new > score_prev:
            best[k] = r

rows = list(best.values())
for r in rows:
    r["score"] = {"A": 30, "B": 20, "C": 10}[r["tier"]] + (5 if r["phone"] else 0) + (2 if r["facebook"] else 0) + (1 if r["hours"] else 0)
    if r["brand"]:
        r["score"] -= 8   # chain/brand branch -> less likely to need a site

rows.sort(key=lambda r: (-r["score"], r["city"], r["type"], r["name"]))
io.open("tools/leads_all.json", "w", encoding="utf-8").write(json.dumps(rows, ensure_ascii=False))

c = Counter(r["tier"] for r in rows)
print("TOTAL no-website businesses:", len(rows), "| tiers:", dict(c))
print("with phone:", sum(1 for r in rows if r["phone"]),
      "| with facebook:", sum(1 for r in rows if r["facebook"]))
print("Alger:", sum(1 for r in rows if r["city"] == "Alger"),
      "| Medea:", sum(1 for r in rows if r["city"] == "Medea"))
print("\nTop type values:")
for t, n in Counter(r["type"] for r in rows).most_common(40):
    print("  %-24s %d" % (t, n))