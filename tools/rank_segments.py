import io, json, collections

L = json.load(io.open("tools/leads_all.json", encoding="utf-8"))
A = [r for r in L if r["tier"] == "A" and (r["phone"] or r["facebook"])]

# how likely the owner is to *want* a website (demand-side logic)
SCORE = {
    # high-ticket, reputation-driven, need to be found and re-booked
    "dentist": 10, "clinic": 9, "doctors": 8, "physiotherapist": 10,
    "optometrist": 9, "laboratory": 8, "veterinary": 9, "psychotherapist": 7,
    "podiatrist": 7, "midwife": 6, "rehabilitation": 8, "sample_collection": 6,
    # professionals who win contracts online
    "lawyer": 9, "architect": 10, "accountant": 8, "notary": 7,
    "surveyor": 7, "engineer": 8, "consulting": 8, "it": 8,
    "estate_agent": 10, "insurance": 7, "financial": 6,
    # guest-facing, booking-driven
    "hotel": 10, "guest_house": 10, "motel": 8, "hostel": 8, "chalet": 9,
    "camp_site": 8, "driving_school": 9, "language_school": 9, "music_school": 7,
    "kindergarten": 8, "educational_institution": 7,
    # trades: high ticket, need quote requests
    "plumber": 7, "electrician": 7, "painter": 6, "carpenter": 7, "hvac": 8,
    "metal_construction": 7, "builder": 8, "tiler": 6, "roofer": 7,
    "stonemason": 6, "joiner": 7, "glaziery": 7, "insulation": 6,
    "scaffolder": 5, "upholsterer": 7, "locksmith": 7, "window_construction": 8,
    # shops: catalogue-driven
    "hardware": 8, "doityourself": 8, "paint": 7, "electrical": 7,
    "bathroom_furnishing": 8, "plumbing": 8, "tiles": 8, "building_materials": 7,
    "kitchen": 8, "furniture": 8, "electronics": 7, "medical_supply": 7,
    "optician": 7, "garden_centre": 7, "trade": 6, "doors": 8, "windows": 8,
    "flooring": 8, "interior_decoration": 8,
    # wellness
    "fitness_centre": 8, "sports_centre": 7, "swimming_pool": 6, "spa": 8,
    "sauna": 6, "dance": 7, "bowling_alley": 6, "stadium": 4,
}

def strength(r):
    base = SCORE.get(r["type"], 4)
    bonus = 0
    if r["phone"]:
        bonus += 2                    # reachable
    if r["addr"]:
        bonus += 1                    # established premises
    if r["hours"]:
        bonus += 2                    # organised / business-minded
    if r.get("facebook"):
        bonus += 2                    # already markets online
    if r.get("domain_hint"):
        bonus -= 20                   # probably already has a site
    if len(r["name"]) >= 40:
        bonus -= 1                    # messy name = messy lead
    return base + bonus

for r in A:
    r["strength"] = strength(r)

A.sort(key=lambda r: -r["strength"])

by_type = collections.defaultdict(list)
for r in A:
    by_type[r["type"]].append(r)

summary = []
for t, rows in by_type.items():
    best = rows[0]["strength"]
    avg = sum(x["strength"] for x in rows) / len(rows)
    summary.append((best, avg, len(rows), t))
summary.sort(reverse=True)

out = ["SEGMENT RANKING (tier A, contactable)", ""]
out.append("%-22s %-4s %-6s %-6s" % ("type", "n", "best", "avg"))
for best, avg, n, t in summary:
    out.append("%-22s %-4d %-6d %-6.1f" % (t, n, best, avg))

out.append("")
out.append("TOP 40 LEADS by strength")
out.append("")
for r in A[:40]:
    out.append("%2d | %-13s | %-46s | %-18s | %s" % (
        r["strength"], r["type"], r["name"][:46], r["phone"] or "-", r["city"]))

io.open("tools/RANKING.txt", "w", encoding="utf-8").write("\n".join(out))
print("written tools/RANKING.txt")