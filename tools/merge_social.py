import io, json, re

L = json.load(io.open("tools/leads_all.json", encoding="utf-8"))

def page_links(t):
    out = []
    for k, v in t.items():
        if not v:
            continue
        low = v.lower()
        if ("facebook" in low or "instagram" in low or "tiktok" in low) and "algerie" not in low.replace(" ", ""):
            out.append(v.strip())
    return out

soc = {}

for el in json.load(io.open("tools/social_algiers_raw.json", encoding="utf-8")):
    t = el.get("tags", {})
    nm = (t.get("name") or "").strip().lower()
    if nm:
        ls = page_links(t)
        if ls:
            soc.setdefault("alger|" + nm, ls)

for r in json.load(io.open("tools/social.json", encoding="utf-8")):
    city = "alger" if r["city"] == "Alger" else "medea"
    nm = r["name"].strip().lower()
    if nm and r.get("links"):
        soc.setdefault(city + "|" + nm, r["links"])

for r in L:
    city = "alger" if r["city"] == "Alger" else "medea"
    ls = soc.get(city + "|" + r["name"].strip().lower())
    if ls:
        r["social"] = ls

json.dump(L, io.open("tools/leads_all.json", "w", encoding="utf-8"), ensure_ascii=False)
print("leads with social link:", sum(1 for r in L if r.get("social")))