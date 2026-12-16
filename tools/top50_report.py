import io, json, html

L = json.load(io.open("tools/leads_all.json", encoding="utf-8"))
S = [r for r in L if r.get("social")]

# rank: social links count + phone + address + segment quality
GOOD = {"dentist", "clinic", "doctors", "hotel", "guest_house", "architect", "lawyer",
        "estate_agent", "driving_school", "language_school", "hardware", "doityourself",
        "furniture", "electronics", "kitchen", "bathroom_furnishing", "tiles", "paint",
        "spa", "fitness_centre", "optician", "kindergarten", "beauty", "hairdresser"}
for r in S:
    r["_s"] = len(r["social"]) * 10 + (5 if r["phone"] else 0) + (3 if r["addr"] else 0) \
              + (2 if r["hours"] else 0) + (7 if r["type"] in GOOD else 0)
S.sort(key=lambda r: (-r["_s"], r["city"], r["name"]))
TOP = S[:50]

def esc(x):
    return html.escape(str(x or ""))

def wa(p):
    d = "".join(c for c in str(p) if c.isdigit())
    if not d:
        return ""
    if d.startswith("0"):
        d = "213" + d[1:]
    return "https://wa.me/" + d

rows_html = []
for i, r in enumerate(TOP, 1):
    links = []
    for s in r["social"]:
        lab = "Instagram" if "instagram" in s else ("TikTok" if "tiktok" in s else "Facebook")
        links.append('<a class="b fb" href="%s" target="_blank" rel="noopener">%s</a>' % (esc(s), lab))
    if r["phone"]:
        links.insert(0, '<a class="b tel" href="tel:%s">%s</a>' % (esc(r["phone"]), esc(r["phone"])))
        w = wa(r["phone"])
        if w:
            links.append('<a class="b wa" href="%s" target="_blank" rel="noopener">WhatsApp</a>' % w)
    if r.get("lat") and r.get("lon"):
        links.append('<a class="b" target="_blank" rel="noopener" href="https://www.google.com/maps?q=%s,%s">Maps</a>'
                     % (r["lat"], r["lon"]))
    rows_html.append(
        "<tr>"
        "<td class='n'>%d</td>"
        "<td class='nm'>%s</td>"
        "<td><span class='cat'>%s</span></td>"
        "<td class='city'>%s</td>"
        "<td>%s</td>"
        "</tr>" % (i, esc(r["name"]), esc(r["type"]), esc(r["city"]), " ".join(links) or "-")
    )

HTML = """<!DOCTYPE html>
<html lang="fr"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>TOP 50 - actifs sur les reseaux sociaux</title>
<style>
 :root{--bg:#f9f2e8;--ink:#15130f;--muted:#7c7466;--blue:#1954b3}
 *{box-sizing:border-box}
 body{margin:0;background:var(--bg);color:var(--ink);font:15px/1.5 Roboto,system-ui,Segoe UI,Arial,sans-serif}
 header{background:linear-gradient(135deg,#133f86,#2e6ed5);color:#fff;padding:26px 24px}
 header h1{margin:0 0 6px;font-size:24px}
 header p{margin:0;opacity:.85;font-size:13px}
 .wrap{max-width:1150px;margin:0 auto;padding:18px 16px 50px}
 table{width:100%;border-collapse:collapse;background:#fff;border:1px solid #e6dfd2;border-radius:14px;overflow:hidden;box-shadow:0 1px 3px rgba(0,0,0,.05);font-size:13.5px}
 thead th{background:#f3ede3;text-align:left;padding:10px 12px;font-size:11.5px;text-transform:uppercase;letter-spacing:.05em;color:#5b5548}
 td{padding:10px 12px;border-top:1px solid #e6dfd2;vertical-align:middle}
 tr:hover{background:#f6f9ff}
 .n{color:var(--muted);font-weight:700;width:34px}
 .nm{font-weight:700}
 .city{color:var(--muted);font-size:12.5px;white-space:nowrap}
 .cat{font-size:11.5px;background:#eef4fc;color:var(--blue);padding:2px 8px;border-radius:999px;white-space:nowrap}
 a.b{display:inline-block;font-size:11.5px;font-weight:700;text-decoration:none;color:var(--blue);border:1px solid #d8e6f9;background:#eef4fc;padding:2px 7px;border-radius:7px;margin:2px 4px 2px 0;white-space:nowrap}
 a.b.fb{color:#1d4ed8;border-color:#c7d6ff;background:#eef2ff}
 a.b.wa{color:#15803d;border-color:#c7e8d1;background:#eafaf0}
 a.b.tel{color:#b35c00;border-color:#ffd48a;background:#fff7e6}
</style></head>
<body>
<header>
  <h1>TOP 50 — business actifs sur les reseaux sociaux</h1>
  <p>Avec page Facebook / Instagram, <b>sans site web</b> — Source OpenStreetMap</p>
</header>
<div class="wrap">
  <table>
    <thead><tr><th>#</th><th>Nom</th><th>Metier</th><th>Ville</th><th>Contact</th></tr></thead>
    <tbody>
__ROWS__
    </tbody>
  </table>
</div>
</body></html>"""

HTML = HTML.replace("__ROWS__", "\n".join(rows_html))
io.open("tools/TOP50.html", "w", encoding="utf-8").write(HTML)
print("social businesses:", len(S), "-> top", len(TOP), "written tools/TOP50.html")