import io, json, collections

rows = json.load(io.open("tools/leads_osm.json", encoding="utf-8"))
no_site = [r for r in rows if r["no_website"]]

BUILDING = {
    "hardware", "doityourself", "paint", "electrical", "plumbing",
    "bathroom_furnishing", "tiles", "building_materials", "trade",
    "garden_centre", "kitchen", "furniture", "electronics",
    "plumber", "electrician", "painter", "carpenter", "hvac",
    "metal_construction", "builder", "tiler", "roofer", "stonemason",
    "joiner", "glaziery", "insulation", "scaffolder", "handicraft",
}
FOOD_HOSP = {"cafe", "restaurant", "fast_food", "bakery", "pastry"}
SERVICES = {"company", "car_repair", "lawyer", "hairdresser", "beauty",
            "dry_cleaning", "laundry", "car_wash", "stadium", "sports",
            "gym", "driving_school", "estate_agent", "architect",
            "insurance", "photographer", "upholsterer", "gardener"}

out = []
A = out.append

A("# Lead research: Algiers & Medea")
A("")
A("Source: OpenStreetMap (Overpass API). Only businesses with NO website tag.")
A("")
A("## Numbers")
A("")
A("Total mapped businesses (relevant trades): %d" % len(rows))
A("  no website: %d" % len(no_site))
A("  no website AND phone listed: %d" % sum(1 for r in no_site if r["phone"]))
A("  no website AND facebook listed: %d" % sum(1 for r in no_site if r["facebook"]))
A("")
for city in ("Alger", "Medea"):
    sub = [r for r in no_site if r["city_group"] == city]
    A("%s: %d without website, %d with phone" % (
        city, len(sub), sum(1 for r in sub if r["phone"])))

A("")
A("## Best-fit leads (building / home trades) WITH phone")
A("")
for city in ("Alger", "Medea"):
    sub = sorted([r for r in no_site if r["city_group"] == city
                  and r["type"] in BUILDING and r["phone"]],
                 key=lambda r: (r["type"], r["name"]))
    A("### %s (%d)" % (city, len(sub)))
    for r in sub:
        A("- %s — %s — %s — %s" % (r["name"], r["type"], r["phone"], r["addr"] or "adresse non renseignee"))
    A("")

A("## Building / home trades without website (no phone listed - visit in person)")
A("")
for city in ("Alger", "Medea"):
    sub = sorted([r for r in no_site if r["city_group"] == city
                  and r["type"] in BUILDING and not r["phone"]],
                 key=lambda r: (r["type"], r["name"]))
    A("### %s (%d)" % (city, len(sub)))
    for r in sub[:120]:
        A("- %s — %s — %s" % (r["name"], r["type"], r["addr"] or "adresse non renseignee"))
    A("")

A("## Other businesses without website AND with phone (restaurants, shops, services)")
A("")
for city in ("Alger", "Medea"):
    sub = sorted([r for r in no_site if r["city_group"] == city
                  and r["phone"] and r["type"] in (FOOD_HOSP | SERVICES)],
                 key=lambda r: (r["type"], r["name"]))
    A("### %s (%d)" % (city, len(sub)))
    for r in sub[:100]:
        A("- %s — %s — %s" % (r["name"], r["type"], r["phone"]))
    A("")

A("## By trade (no-website, both cities)")
c = collections.Counter(r["type"] for r in no_site)
for t, n in c.most_common():
    A("- %-22s %d" % (t, n))

io.open("tools/LEADS_FINAL.md", "w", encoding="utf-8").write("\n".join(out))
print("written tools/LEADS_FINAL.md", len(out), "lines")