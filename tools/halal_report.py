import io, json, re, csv

D = json.load(io.open("tools/halal_all.json", encoding="utf-8"))

HARAM_TYPES = {
    "bar", "pub", "biergarten", "nightclub", "casino", "wine", "alcohol", "tobacco",
    "bank", "atm", "bureau_de_change", "pawnshop", "gambling", "lottery", "betting",
}
HARAM_WORDS = re.compile(
    r"\b(vin|wine|bi[eè]re|beer|pub|whisk|vodka|alcool|alcohol|"
    r"porc|pork|jambon|charcut|sanglier|bacon|saucisson|"
    r"tabac|tobacco|cigarette|vape|cbd|chicha|shisha|hookah|"
    r"casino|loto|lottery|poker|betting|"
    r"non ?halal|not ?halal)\b", re.I)

def is_halal(t, name):
    yes = (str(t.get("diet:halal", "")).lower() in ("yes", "only", "true")
           or str(t.get("halal", "")).lower() in ("yes", "true", "only"))
    if re.search(r"halal|hallal|حلال", name or "", re.I):
        yes = True
    if "halal" in (t.get("cuisine") or "").lower():
        yes = True
    if not yes:
        return False
    for k in ("shop", "amenity", "craft", "office"):
        if (t.get(k) or "").lower() in HARAM_TYPES:
            return False
    if HARAM_WORDS.search(name or ""):
        return False
    return True

def links(t):
    out = []
    for k, v in t.items():
        if not v:
            continue
        low = v.lower()
        if "facebook" in low or "instagram" in low or "tiktok" in low:
            out.append(v.strip())
    return out

def own_site(t):
    for k in ("website", "contact:website", "url"):
        v = t.get(k) or ""
        if v and not re.search(r"facebook|instagram|tiktok", v, re.I):
            return v
    return ""

def kind(t):
    for k in ("shop", "amenity", "craft", "office"):
        if t.get(k):
            return t[k]
    return ""

def phone(t):
    return (t.get("phone") or t.get("contact:phone") or t.get("contact:mobile") or "").strip()

rows, seen = [], set()
for key, els in D.items():
    country, city = key.split("|")
    for el in els:
        t = el.get("tags", {})
        name = (t.get("name") or t.get("name:fr") or t.get("name:de") or t.get("name:it") or "").strip()
        if not name or not is_halal(t, name) or own_site(t):
            continue
        k2 = (city, name.lower())
        if k2 in seen:
            continue
        seen.add(k2)
        ph, sc = phone(t), links(t)
        addr = " ".join(x for x in (t.get("addr:housenumber"), t.get("addr:street")) if x).strip()
        if not (ph or sc or addr):
            continue
        rows.append({
            "country": country, "city": city, "name": name, "type": kind(t),
            "cuisine": t.get("cuisine") or "", "phone": ph, "social": sc, "addr": addr,
            "lat": el.get("lat") or (el.get("center") or {}).get("lat"),
            "lon": el.get("lon") or (el.get("center") or {}).get("lon"),
            "hours": t.get("opening_hours", ""),
        })

FOOD = {"restaurant", "fast_food", "cafe", "butcher", "bakery", "supermarket",
        "grocery", "convenience", "pastry", "hairdresser", "beauty"}
for r in rows:
    r["score"] = ((10 if r["phone"] else 0) + (8 if r["social"] else 0)
                  + (4 if r["addr"] else 0) + (2 if r["hours"] else 0)
                  + (5 if r["type"] in FOOD else 0))
rows.sort(key=lambda r: (-r["score"], r["country"], r["city"], r["name"]))

io.open("tools/HALAL_LEADS.json", "w", encoding="utf-8").write(json.dumps(rows, ensure_ascii=False, indent=1))
with io.open("tools/HALAL_LEADS.csv", "w", encoding="utf-8-sig", newline="") as f:
    w = csv.writer(f)
    w.writerow(["Country", "City", "Name", "Type", "Cuisine", "Phone", "Address", "Social"])
    for r in rows:
        w.writerow([r["country"], r["city"], r["name"], r["type"], r["cuisine"],
                    r["phone"], r["addr"], " | ".join(r["social"])])

from collections import Counter
print("halal leads:", len(rows))
print("by country:", dict(Counter(r["country"] for r in rows)))
print("by city:", dict(Counter(r["city"] for r in rows)))
print("phone:", sum(1 for r in rows if r["phone"]), "| social:", sum(1 for r in rows if r["social"]))
print("types:", Counter(r["type"] for r in rows).most_common(12))
