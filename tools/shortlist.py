import io, json, re

rows = json.load(io.open("tools/leads_osm.json", encoding="utf-8"))
no_site = [r for r in rows if r["no_website"]]

KEY = re.compile(
    r"quincaill|mat[eé]ri|carrelage|sanitaire|peinture|outill|bricolage|"
    r"plomberie|[eé]lectricit|menuiser|aluminium|ferronner|miroir|verre|"
    r"ciment|brique|marbre|granit|staff|plafond|[eé]tanch|ascenseur|climatis|"
    r"chauffage|cuisine|tuyau|robinet",
    re.I,
)

hits = {}
for r in no_site:
    if KEY.search(r["name"] or ""):
        k = r["name"].strip().lower()
        prev = hits.get(k)
        if prev is None or len(r["phone"]) > len(prev["phone"]):
            hits[k] = r

out = sorted(hits.values(), key=lambda r: (r["city_group"], 0 if r["phone"] else 1, r["name"]))

lines = ["# Shortlist - quincailleries / materiaux / batiment (NO website)", "",
         "Matched %d businesses in OpenStreetMap with no website." % len(out), ""]
for city in ("Alger", "Medea"):
    sub = [r for r in out if r["city_group"] == city]
    lines.append("## %s (%d)" % (city, len(sub)))
    lines.append("")
    for r in sub:
        extra = " | ".join(x for x in (r["phone"], r["addr"]) if x)
        lines.append("- **%s** - %s" % (r["name"], extra or "tel/adresse non renseignes"))
    lines.append("")

io.open("tools/SHORTLIST.md", "w", encoding="utf-8").write("\n".join(lines))
print("shortlist", len(out), "| with phone", sum(1 for r in out if r["phone"]))
for city in ("Alger", "Medea"):
    print(city, sum(1 for r in out if r["city_group"] == city))