import io, json, html

rows = json.load(io.open("tools/HALAL_LEADS.json", encoding="utf-8"))

def esc(s):
    return html.escape(str(s or ""))

tr = []
for i, r in enumerate(rows, 1):
    a = []
    if r["phone"]:
        a.append('<a class="b tel" href="tel:%s">%s</a>' % (esc(r["phone"]), esc(r["phone"])))
    for s in r["social"]:
        lab = "Instagram" if "instagram" in s else ("TikTok" if "tiktok" in s else "Facebook")
        a.append('<a class="b fb" href="%s" target="_blank" rel="noopener">%s</a>' % (esc(s), lab))
    if r.get("lat") and r.get("lon"):
        a.append('<a class="b" target="_blank" rel="noopener" href="https://www.google.com/maps?q=%s,%s">Maps</a>'
                 % (r["lat"], r["lon"]))
    tr.append("<tr><td>%d.</td><td class='nm'>%s</td><td><span class='cat'>%s</span></td>"
              "<td class='city'>%s / %s</td><td>%s</td></tr>" % (
                  i, esc(r["name"]), esc(r["type"] or "-"), esc(r["country"]), esc(r["city"]),
                  " ".join(a) or "-"))

CSS = """
body{margin:0;background:#f9f2e8;color:#15130f;font:15px/1.5 Roboto,system-ui,Arial,sans-serif}
header{background:linear-gradient(135deg,#0f5132,#198754);color:#fff;padding:24px}
header h1{margin:0 0 6px;font-size:22px}
header p{margin:0;opacity:.9;font-size:13px}
.wrap{max-width:1150px;margin:0 auto;padding:16px}
table{width:100%;border-collapse:collapse;background:#fff;border:1px solid #e6dfd2;border-radius:12px;overflow:hidden;font-size:13.5px}
th{background:#f3ede3;text-align:left;padding:9px 11px;font-size:11px;text-transform:uppercase;color:#5b5548}
td{padding:9px 11px;border-top:1px solid #e6dfd2}
.nm{font-weight:700}
.city{color:#7c7466;font-size:12.5px;white-space:nowrap}
.cat{font-size:11.5px;background:#e9f7ef;color:#146c43;padding:2px 8px;border-radius:99px}
a.b{display:inline-block;font-size:11.5px;font-weight:700;text-decoration:none;color:#146c43;border:1px solid #b7e4c7;background:#e9f7ef;padding:2px 7px;border-radius:6px;margin:2px 4px 2px 0}
a.b.tel{color:#b35c00;border-color:#ffd48a;background:#fff7e6}
a.b.fb{color:#1d4ed8;border-color:#c7d6ff;background:#eef2ff}
"""

doc = '<!DOCTYPE html><html lang="fr"><head><meta charset="utf-8"><title>Halal businesses without a website</title><style>%s</style></head><body><header><h1>Halal businesses without a website - FR / IT / DE</h1><p>OpenStreetMap | diet:halal=yes or "halal" in the name | no website | alcohol/pork/nightlife/tobacco excluded</p></header><div class="wrap"><table><thead><tr><th>#</th><th>Nom</th><th>Type</th><th>Pays / Ville</th><th>Contact</th></tr></thead><tbody>%s</tbody></table></div></body></html>'

io.open("tools/HALAL_LEADS.html", "w", encoding="utf-8").write(doc % (CSS, "\n".join(tr)))
print("written tools/HALAL_LEADS.html", len(rows), "rows")
