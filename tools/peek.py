import io, json

rows = json.load(io.open("tools/leads_all.json", encoding="utf-8"))

WANT = ["dentist", "clinic", "doctors", "lawyer", "architect", "hotel", "veterinarian",
        "optician", "physiotherapist", "accountant", "laboratory", "guest_house",
        "car_repair", "real_estate", "estate_agent", "travel_agency"]

out = []
for r in rows:
    if r["type"] in WANT and r["phone"]:
        out.append((r["tier"], r["city"], r["type"], r["name"], r["phone"], r["addr"]))

out.sort(key=lambda x: (x[0], x[2], x[3]))

lines = ["Total top-type leads WITH phone: %d" % len(out), ""]
for o in out[:200]:
    lines.append("%s | %s | %-14s | %-46s | %-18s | %s" % (
        o[0], o[1], o[2], o[3][:46], o[4], (o[5] or "")[:40]))

io.open("tools/TOP_LEADS.txt", "w", encoding="utf-8").write("\n".join(lines))
print("wrote tools/TOP_LEADS.txt:", len(out), "leads")

from collections import Counter
c = Counter(o[2] for o in out)
for t, n in c.most_common():
    print("  %-16s %d" % (t, n))