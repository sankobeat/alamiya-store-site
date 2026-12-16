import io, json, re

rows = json.load(io.open("tools/social_algiers_raw.json", encoding="utf-8"))
med = json.load(io.open("tools/social.json", encoding="utf-8"))

BAD_KIND = {"government", "public_building", "diplomatic", "courthouse", "police",
            "place_of_worship", "school", "college", "university", "bank", "clinic_",
            "social_facility", "townhall", "community_centre", "library"}
JUNK = re.compile(r"algerie\s*mapper|osm|openstreetmap|wikipedia|wikidata", re.I)

def links(t):
    out = []
    for k, v in t.items():
        if not v:
            continue
        low = v.lower()
        if "facebook" in low or "instagram" in low or "tiktok" in low:
            if not JUNK.search(v):
                out.append(v.strip())
    return out

def kind(t):
    for k in ("shop", "amenity", "craft", "office", "healthcare", "tourism", "leisure"):
        if t.get(k):
            return t[k]
    return ""

def own_site(t):
    for k in ("website", "contact:website", "url"):
        v = t.get(k) or ""
        if v and not re.search(r"facebook|instagram|tiktok", v, re.I):
            return v
    return ""

def page_name(url):
    m = re.search(r"facebook\.com/(?:pages/)?([^/?]+)", url, re.I)
    if m:
        return m.group(1)
    m = re.search(r"instagram\.com/([^/?]+)", url, re.I)
    if m:
        return "@" + m.group(1)
    return url[:60]

biz = {}

def add(city, t, name=None):
    nm = (name or t.get("name") or t.get("name:fr") or t.get("name:ar") or "").strip()
    if not nm:
        return
    k = kind(t)
    if k in BAD_KIND:
        return
    ls = links(t)
    if not ls:
        return
    if own_site(t):
        return
    key = city + "|" + nm.lower()
    r = biz.setdefault(key, {"name": nm, "city": city, "kind": k, "phone": "", "links": []})
    for l in ls:
        if l not in r["links"]:
            r["links"].append(l)
    r["phone"] = r["phone"] or t.get("phone") or t.get("contact:phone") or ""
    r["kind"] = r["kind"] or k

for el in rows:
    add("Alger", el.get("tags", {}))

for r in med:
    city = "Alger" if r["city"] == "Alger" else "Medea"
    fake = {"name": r["name"], "social": r.get("links"),
            "phone": r.get("phone"), "kind": r.get("kind")}
    if r.get("has_site"):
        continue
    nm = r["name"].strip()
    if not nm:
        continue
    k = r.get("kind", "")
    if k in BAD_KIND:
        continue
    key = city + "|" + nm.lower()
    rec = biz.setdefault(key, {"name": nm, "city": city, "kind": k, "phone": "", "links": []})
    for l in (r.get("links") or []):
        if l not in rec["links"] and not JUNK.search(l):
            rec["links"].append(l)
    rec["phone"] = rec["phone"] or (r.get("phone") or "")
    rec["kind"] = rec["kind"] or k

# only keep entries with a real, non-empty social link
GOOD = {"dentist", "clinic", "doctors", "doctor", "hotel", "guest_house", "architect",
        "lawyer", "estate_agent", "driving_school", "language_school", "hardware",
        "doityourself", "furniture", "electronics", "kitchen", "bathroom_furnishing",
        "tiles", "paint", "spa", "fitness_centre", "optician", "kindergarten",
        "restaurant", "cafe", "fast_food", "bakery", "pastry", "beauty", "hairdresser",
        "butcher", "garden_centre", "interior_decoration"}

items = []
for r in biz.values():
    ls = [l for l in r["links"] if l.startswith("http")]
    if not ls:
        continue
    r["links"] = ls
    score = len(ls) * 10
    if r["phone"]:
        score += 5
    if r["kind"] in GOOD:
        score += 6
    if any("instagram" in l for l in ls):
        score += 4          # instagram = actively marketing
    if any("tiktok" in l for l in ls):
        score += 4
    items.append((score, r))

items.sort(key=lambda x: (-x[0], x[1]["name"]))
top = items[:40]

out = ["TOP 40 - businesses with ACTIVE social media and NO own website",
       "(source: OpenStreetMap social links; only real business pages kept)", ""]
for i, (_, r) in enumerate(top, 1):
    soc = " / ".join(page_name(l) for l in r["links"])
    out.append("%2d. %s" % (i, r["name"]))
    out.append("    %s | %s | %s" % (r["city"], r["kind"], r["phone"] or "tel non renseigne"))
    out.append("    social: %s" % soc[:110])
io.open("tools/TOP40_SOCIAL.txt", "w", encoding="utf-8").write("\n".join(out))

io.open("tools/TOP40_SOCIAL.json", "w", encoding="utf-8").write(
    json.dumps([{"name": r["name"], "city": r["city"], "kind": r["kind"],
                 "phone": r["phone"], "links": r["links"]} for _, r in top],
               ensure_ascii=False, indent=1))
print("total:", len(items), "top:", len(top))