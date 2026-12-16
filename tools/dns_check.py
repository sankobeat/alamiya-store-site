import io, os, re, json, socket

CACHE = "tools/dns_cache.json"
L = json.load(io.open("tools/leads_all.json", encoding="utf-8"))

# only tier A + B with phone = 872 -> do tier A first (253) then B
targets = [r for r in L if (r.get("phone") or r.get("facebook")) and r.get("tier") == "A"]
targets.sort(key=lambda r: -r["score"])

STOP = {"clinique", "cabinet", "docteur", "dr", "centre", "hotel", "hôtel", "salon",
        "maison", "societe", "société", "sarl", "eurl", "spa", "ets", "etab",
        "laboratoire", "labo", "pharmacie", "agence", "bureau", "institut",
        "restaurant", "cafe", "café", "de", "du", "la", "le", "les", "et", "des",
        "al", "el", "ben", "ould", "abdelkader", "abdelaziz", "mohamed", "ahmed"}

def slugify(name):
    s = re.sub(r"[^a-z0-9]+", "", (name or "").lower())
    return s

def candidates(name):
    toks = [w for w in re.sub(r"[^a-zA-Z0-9 ]+", " ", (name or "").lower()).split()
            if len(w) >= 4 and w not in STOP]
    if not toks:
        return []
    base = "".join(toks[:2])
    out = []
    for host in (base, "-".join(toks[:2])):
        if len(host) < 5 or len(host) > 40:
            continue
        for tld in (".com", ".dz", ".net", ".org"):
            out.append(host + tld)
    return list(dict.fromkeys(out))

cache = {}
if os.path.exists(CACHE):
    try:
        cache = json.load(io.open(CACHE, encoding="utf-8"))
    except Exception:
        cache = {}

def resolves(host):
    try:
        socket.setdefaulttimeout(4)
        return bool(socket.getaddrinfo(host, 80))
    except Exception:
        return False

found = []
for i, r in enumerate(targets, 1):
    key = r["name"]
    if key in cache:
        if cache[key].get("hit"):
            found.append((r["name"], r["city"], cache[key]["hit"]))
        continue
    hits = [h for h in candidates(r["name"]) if resolves(h)]
    cache[key] = {"hit": hits[0] if hits else None, "all": hits}
    if hits:
        found.append((r["name"], r["city"], hits[0]))
    if i % 25 == 0:
        io.open(CACHE, "w", encoding="utf-8").write(json.dumps(cache, ensure_ascii=False))
        print("  [%d/%d] found=%d" % (i, len(targets), len(found)), flush=True)

io.open(CACHE, "w", encoding="utf-8").write(json.dumps(cache, ensure_ascii=False))

lines = ["DNS domain matches for tier A (%d checked)" % len(targets), ""]
for n, c, h in found:
    lines.append("%-52s %-8s %s" % (n[:52], c, h))
io.open("tools/DNS_HITS.txt", "w", encoding="utf-8").write("\n".join(lines))
print("DNS hits:", len(found))