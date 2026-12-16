import io, json, re

L = json.load(io.open("tools/leads_all.json", encoding="utf-8"))
D = json.load(io.open("tools/dns_cache.json", encoding="utf-8"))

GENERIC = {
    "lotus", "zitoune", "zitouni", "belkacem", "derri", "bellili", "saidi", "belaid",
    "optic", "dortoir", "familial", "moderne", "salmi", "riade", "riadh", "djurdjura",
    "albert", "audin", "amsterdam", "madaure", "sultanclub", "aubergemoulin", "hostel",
    "avocate", "dentiste", "ophtalmologie", "rhumatologie", "dermatologue", "beausourire",
    "chirurgiendentiste", "generalpractitioner", "dical",
    "power", "infinity", "stellar", "pasteur", "sofitel", "tennisclub", "maillot",
    "casnos", "koraland", "ouillage", "skysat", "sihon", "mediumcommunication",
    "expressservice", "autoecole", "automoto", "jardinenfants", "aquaschool",
    "medea", "etude-architecture", "chirurgie", "sofi",
}

def is_strong(name, host):
    base = host.split(".")[0]
    if base in GENERIC:
        return False
    if host.endswith(".dz"):
        return True
    toks = [w for w in re.sub(r"[^a-zA-Z0-9 ]+", " ", (name or "").lower()).split()
            if len(w) >= 6]
    hits = [t for t in toks if t.replace("-", "") in base.replace("-", "").replace(".", "")]
    return len(hits) >= 2 or (len(hits) == 1 and len(hits[0]) >= 8)

strong = []
for name, v in D.items():
    if not v.get("hit"):
        continue
    for h in v.get("all", [v["hit"]]):
        if is_strong(name, h):
            strong.append((name, h))
            break

print("strong DNS matches:", len(strong))
io.open("tools/DNS_STRONG.txt", "w", encoding="utf-8").write(
    "\n".join("%s\t%s" % (n, h) for n, h in strong)
)

by_name = {}
for n, h in strong:
    by_name.setdefault(n, []).append(h)
for r in L:
    hs = by_name.get(r["name"])
    if hs:
        r["domain_hint"] = hs[0]

json.dump(L, io.open("tools/leads_all.json", "w", encoding="utf-8"), ensure_ascii=False)
print("annotated", sum(1 for r in L if r.get("domain_hint")), "leads")