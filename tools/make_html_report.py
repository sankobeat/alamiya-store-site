import io, json, csv, html

rows = json.load(io.open("tools/leads_all.json", encoding="utf-8"))

# ---- categorisation for the report ----
GROUPS = [
    ("Sante & medical", {
        "dentist", "clinic", "doctors", "doctor", "physiotherapist", "optometrist",
        "laboratory", "veterinary", "veterinarian", "psychotherapist", "podiatrist",
        "speech_therapist", "midwife", "nurse", "hospital", "rehabilitation",
        "sample_collection", "pharmacy", "medical_supply", "optician",
    }),
    ("Professions liberales & services", {
        "lawyer", "architect", "accountant", "tax_advisor", "estate_agent",
        "insurance", "financial", "it", "employment_agency", "consulting",
        "company", "notary", "surveyor", "engineer", "educational_institution",
        "driving_school", "school", "college", "kindergarten", "language_school",
        "music_school",
    }),
    ("Hotellerie & tourisme", {"hotel", "guest_house", "motel", "hostel", "chalet",
                              "camp_site", "caravan_site"}),
    ("Batiment, artisanat & maison", {
        "plumber", "electrician", "painter", "carpenter", "hvac", "metal_construction",
        "builder", "tiler", "roofer", "stonemason", "joiner", "glaziery", "insulation",
        "scaffolder", "handicraft", "upholsterer", "gardener", "locksmith",
        "window_construction", "hardware", "doityourself", "paint", "electrical",
        "bathroom_furnishing", "plumbing", "tiles", "building_materials", "kitchen",
        "furniture", "electronics", "garden_centre", "trade", "doors", "windows",
        "flooring", "interior_decoration",
    }),
    ("Sport, loisirs & bien-etre", {
        "fitness_centre", "sports_centre", "swimming_pool", "stadium", "bowling_alley",
        "dance", "sauna", "spa", "beauty", "hairdresser", "cosmetics",
    }),
    ("Commerce & alimentation", {
        "restaurant", "cafe", "fast_food", "bar", "pub", "biergarten", "ice_cream",
        "bakery", "pastry", "confectionery", "butcher", "seafood", "greengrocer",
        "supermarket", "convenience", "grocery", "kiosk", "florist", "jewelry",
        "clothes", "shoes", "boutique", "sports", "toys", "gift", "mobile_phone",
        "telecommunication", "travel_agency", "bicycle", "pet", "pet_grooming",
        "stationery", "copyshop", "printer", "photographer", "photo", "books",
        "art", "music", "video", "games", "fabric", "tailor", "bag", "watches",
        "gold", "alcohol", "wine", "tobacco", "farm", "variety_store",
        "department_store", "mall", "nightclub", "casino", "car", "car_repair",
        "car_wash", "tyres", "dry_cleaning", "laundry",
    }),
]

def group_of(r):
    for gname, types in GROUPS:
        if r["type"] in types:
            return gname
    return "Autres"

for r in rows:
    r["group"] = group_of(r)

# ---- drop noise: public institutions, chains, generic tags ----
DROP_TYPES = {
    "government", "public_building", "diplomatic", "courthouse", "police", "fire_station",
    "townhall", "prison", "community_centre", "library", "marketplace", "yes", "no",
    "grave_yard", "place_of_worship", "school", "college", "university", "bank",
    "atm", "bureau_de_change", "social_facility",
}

BIG_BRANDS = (
    "chu", "epsp", "clinique al azhar", "clinique al-azhar", "clinique des oeillets",
    "clinique el azhar", "inaya", "clinique sidi mabrouk", "clinique nahr el bassel",
    "bna", "bdl", "cpa", "badr", "agb", "sga", "sonelgaz", "sonatrach", "naftal",
    "mobilis", "djezzy", "ooredoo", "algérie poste", "algerie poste", "air algerie",
    "tassili airlines", "carrefour", "numidis", "familia", "ardis", "condor",
    "iris", "beko", "samsung", "lg electronics", "sarl", "spa", "eurl",
    "pepsi", "coca", "ifri", "pharmacie", "sarl", "groupe", "holding",
)

def is_prospect(r):
    if r["type"] in DROP_TYPES:
        return False
    nm = (r["name"] or "").lower()
    if any(b in nm for b in BIG_BRANDS):
        return False
    if str(r["type"]).lower() in ("yes", "no"):
        return False
    if r.get("brand"):
        return False
    if not (r["phone"] or r["facebook"] or r["addr"] or r["hours"]):
        return bool(r.get("lat") and r.get("lon"))
    return True

prospects = [r for r in rows if is_prospect(r)]
prospects.sort(key=lambda r: (-r["score"], r["city"], r["type"], r["name"]))

# ---------------- CSV ----------------
with io.open("tools/leads_all.csv", "w", encoding="utf-8-sig", newline="") as f:
    w = csv.writer(f)
    w.writerow(["Ville", "Nom", "Categorie", "Groupe", "Telephone", "Facebook",
                "Adresse", "Horaires", "Score", "Lat", "Lon"])
    for r in prospects:
        w.writerow([r["city"], r["name"], r["type"], r["group"], r["phone"],
                    r["facebook"], r["addr"], r["hours"], r["score"],
                    r.get("lat"), r.get("lon")])

# ---------------- HTML ----------------
def esc(s):
    return html.escape(str(s or ""))

def wa_link(phone):
    p = "".join(ch for ch in str(phone) if ch.isdigit())
    if not p:
        return ""
    if p.startswith("213"):
        pass
    elif p.startswith("0"):
        p = "213" + p[1:]
    return "https://wa.me/" + p

# ---- segments recommended as most likely to accept (see RANKING) ----
RECOMMENDED = {
    "dentist", "clinic", "doctors", "doctor", "physiotherapist", "optometrist",
    "laboratory", "veterinary", "veterinarian", "rehabilitation", "sample_collection",
    "hotel", "guest_house", "motel", "hostel", "chalet", "camp_site", "caravan_site",
    "architect", "lawyer", "estate_agent", "notary", "surveyor", "accountant",
    "driving_school", "language_school",
    "hardware", "doityourself", "furniture", "electronics", "kitchen",
    "bathroom_furnishing", "tiles", "paint", "electrical", "plumbing",
    "building_materials", "doors", "windows", "flooring", "interior_decoration",
    "optician", "medical_supply", "spa", "fitness_centre", "kindergarten",
    "music_school", "sports_centre", "glaziery", "upholsterer", "locksmith",
}

for r in prospects:
    r["rec"] = r["type"] in RECOMMENDED

# ---- the actionable list: contactable prospects (phone, facebook or social page) ----
actionable = [r for r in prospects if r["phone"] or r["facebook"] or r.get("social")]
actionable.sort(key=lambda r: (r["tier"] != "A", r["tier"] != "B", -r["score"], r["city"], r["name"]))

TR = []
for r in actionable:
    phone = r["phone"]
    wa = wa_link(phone) if phone else ""
    tel = "".join(ch for ch in phone if ch.isdigit())
    maps = ""
    if r.get("lat") and r.get("lon"):
        maps = "https://www.google.com/maps?q=%s,%s" % (r["lat"], r["lon"])
    links = []
    if phone:
        links.append('<a class="mini" href="tel:%s">%s</a>' % (esc(tel), esc(phone)))
        if wa:
            links.append('<a class="mini wa" href="%s" target="_blank" rel="noopener">WhatsApp</a>' % wa)
    if r["facebook"]:
        fb = r["facebook"]
        if not fb.startswith("http"):
            fb = "https://facebook.com/" + fb.lstrip("/")
        links.append('<a class="mini fb" href="%s" target="_blank" rel="noopener">Facebook</a>' % esc(fb))
    if maps:
        links.append('<a class="mini" href="%s" target="_blank" rel="noopener">Maps</a>' % maps)
    if r["osm"]:
        links.append('<a class="mini" href="https://www.openstreetmap.org/%s/%s" target="_blank" rel="noopener">OSM</a>'
                     % ("way" if str(r["osm"]).startswith("w") else "node", esc(r["osm"])))
    gq = (r["name"] + " " + r["city"] + " site officiel").replace(" ", "+")
    links.append('<a class="mini g" href="https://www.google.com/search?q=%s" target="_blank" rel="noopener" title="Verifier si un site existe">Google</a>' % esc(gq))
    if r.get("domain_hint"):
        links.append('<a class="mini site" href="https://%s" target="_blank" rel="noopener" title="Domaine trouve par DNS - a verifier">%s</a>' % (esc(r["domain_hint"]), esc(r["domain_hint"])))
    for s in (r.get("social") or []):
        lab = "Instagram" if "instagram" in s else ("TikTok" if "tiktok" in s else "Facebook")
        links.append('<a class="mini fb" href="%s" target="_blank" rel="noopener">%s</a>' % (esc(s), lab))
    fq = (r["name"]).replace(" ", "+")
    links.append('<a class="mini" href="https://www.facebook.com/search/pages/?q=%s" target="_blank" rel="noopener" title="Chercher sur Facebook">FB</a>' % esc(fq))

    TR.append(
        '<tr data-group="%s" data-city="%s" data-hay="%s" data-key="%s"%s%s%s>'
        '<td class="tk"><input type="checkbox" class="chk" title="Deja un site web"></td>'
        '<td><span class="tier t%s">%s</span></td>'
        '<td class="nm">%s</td>'
        '<td><span class="cat">%s</span></td>'
        '<td class="grp">%s</td>'
        '<td class="ctc">%s</td>'
        '<td class="adr">%s</td>'
        '</tr>' % (
            esc(r["group"]), esc(r["city"]),
            esc((r["name"] + " " + r["type"] + " " + r["group"] + " " + r["city"] + " " + r["addr"]).lower()),
            esc(r["city"] + "|" + r["name"]),
            ' data-site="1"' if r.get("domain_hint") else '',
            ' data-rec="1"' if r.get("rec") else '',
            ' data-soc="1"' if r.get("social") else '',
            esc(r["tier"]), esc(r["tier"]),
            esc(r["name"]), esc(r["type"]), esc(r["group"]),
            " ".join(links) or '<span class="muted">-</span>',
            esc(r["addr"] or "—"),
        )
    )

from collections import Counter
gcnt = Counter(r["group"] for r in actionable)
ccnt = Counter(r["city"] for r in actionable)
tier_cnt = Counter(r["tier"] for r in actionable)
phonable = sum(1 for r in actionable if r["phone"])

group_opts = "".join('<option value="%s">%s (%d)</option>' % (esc(g), esc(g), n)
                     for g, n in gcnt.most_common())

HTML = """<!DOCTYPE html>
<html lang="fr"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Prospects sans site web — Alger & Medea</title>
<style>
  :root{--bg:#f9f2e8;--card:#fff;--ink:#15130f;--muted:#7c7466;--blue:#1954b3;--blue2:#2e6ed5;--or:#ff8d07;--line:#e6dfd2}
  *{box-sizing:border-box}
  body{margin:0;background:var(--bg);color:var(--ink);font:15px/1.5 Roboto,system-ui,Segoe UI,Arial,sans-serif}
  header{background:linear-gradient(135deg,#133f86,#2e6ed5);color:#fff;padding:28px 24px}
  header h1{margin:0 0 6px;font-size:24px}
  header p{margin:0;opacity:.85;font-size:13px}
  .wrap{max-width:1400px;margin:0 auto;padding:20px 16px 60px}
  .cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:12px;margin:18px 0}
  .card{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:14px 16px;box-shadow:0 1px 3px rgba(0,0,0,.05)}
  .card b{display:block;font-size:22px;color:var(--blue)}
  .card span{font-size:12px;color:var(--muted)}
  .note{background:#fff7e6;border:1px solid #ffd48a;border-radius:12px;padding:12px 16px;font-size:13px;margin:14px 0}
  .note b{color:#b35c00}
  .filters{display:flex;flex-wrap:wrap;gap:10px;margin:16px 0}
  input,select{font:inherit;padding:9px 12px;border:1px solid var(--line);border-radius:10px;background:#fff;outline:none}
  input:focus,select:focus{border-color:var(--blue2);box-shadow:0 0 0 3px rgba(46,110,213,.15)}
  input[type=search]{flex:1;min-width:240px}
  .tablewrap{background:var(--card);border:1px solid var(--line);border-radius:14px;overflow:auto;box-shadow:0 1px 3px rgba(0,0,0,.05)}
  table{border-collapse:collapse;width:100%;font-size:13.5px}
  thead th{position:sticky;top:0;background:#f3ede3;text-align:left;padding:10px 12px;font-size:11.5px;text-transform:uppercase;letter-spacing:.05em;color:#5b5548;z-index:2}
  tbody td{padding:9px 12px;border-top:1px solid var(--line);vertical-align:top}
  tbody tr:hover{background:#f6f9ff}
  .nm{font-weight:700;color:#15130f}
  .cat{font-size:11.5px;background:#eef4fc;color:#1954b3;padding:2px 8px;border-radius:999px;white-space:nowrap}
  .grp{font-size:11.5px;color:var(--muted);white-space:nowrap}
  .adr{color:var(--muted);font-size:12.5px}
  .muted{color:#b0aa9c}
  .tier{display:inline-block;width:22px;height:22px;line-height:22px;text-align:center;border-radius:6px;font-weight:900;font-size:11px}
  .tA{background:#1954b3;color:#fff}
  .tB{background:#ff8d07;color:#fff}
  .tC{background:#e6dfd2;color:#7c7466}
  a.mini{display:inline-block;font-size:11.5px;font-weight:700;text-decoration:none;color:#1954b3;border:1px solid #d8e6f9;background:#eef4fc;padding:2px 7px;border-radius:7px;margin:1px 3px 1px 0;white-space:nowrap}
  a.mini.wa{color:#15803d;border-color:#c7e8d1;background:#eafaf0}
  a.mini.fb{color:#1d4ed8;border-color:#c7d6ff;background:#eef2ff}
  .cnt{font-size:12.5px;color:var(--muted);margin:10px 2px}
  a.mini.g{color:#b35c00;border-color:#ffd48a;background:#fff7e6}
  a.mini.site{color:#8b1e1e;border-color:#f3c2c2;background:#fdeeee}
  .chk{width:16px;height:16px;cursor:pointer;accent-color:#1954b3}
  td.tk{padding-right:0;width:22px}
  tr.has-site{opacity:.45}
  tr.has-site .nm{text-decoration:line-through}
  @media print{header,.filters,.note{display:none}.tablewrap{overflow:visible}}
</style></head>
<body>
<header>
  <h1>Prospects sans site web — Alger & Médéa</h1>
  <p>Source : OpenStreetMap · filtré aux etablissements qui n'ont <b>aucun site web</b> declare</p>
</header>
<div class="wrap">
  <div class="cards">
    <div class="card"><b>__TOTAL__</b><span>etablissements sans site</span></div>
    <div class="card"><b>__ALGER__</b><span>Alger</span></div>
    <div class="card"><b>__MEDEA__</b><span>Médéa</span></div>
    <div class="card"><b>__PHONE__</b><span>avec téléphone</span></div>
    <div class="card"><b>__PRIO__</b><span>priorité haute (A)</span></div>
  </div>

  <div class="note">
    <b>Comment lire</b> — <span class="tier tA">A</span> = tres susceptible d'avoir besoin d'un site
    (dentiste, clinique, avocat, architecte, hotel, artisan, magasin specialise…)
    · <span class="tier tB">B</span> = commerce / restauration
    · <span class="tier tC">C</span> = autre.
    Cliquez sur <b>WhatsApp</b>, <b>Maps</b> ou <b>Facebook</b> pour contacter voir l'emplacement.
  </div>

  <div class="filters">
    <input type="search" id="q" placeholder="Rechercher : nom, metier, quartier, ville…">
    <select id="grp"><option value="">Tous les groupes</option>__GROUP_OPTS__</select>
    <select id="city"><option value="">Les 2 villes</option><option value="Alger">Alger</option><option value="Medea">Médéa</option></select>
    <select id="tier"><option value="">Toutes priorites</option><option value="A">Priorite A</option><option value="B">Priorite B</option><option value="C">Priorite C</option></select>
    <label class="chip" style="display:inline-flex;align-items:center;gap:6px;cursor:pointer;font-size:12.5px">
      <input type="checkbox" id="hide" style="width:auto"> masquer les "deja un site"
    </label>
    <label class="chip" style="display:inline-flex;align-items:center;gap:6px;cursor:pointer;font-size:12.5px;font-weight:700;color:#1954b3">
      <input type="checkbox" id="rec" style="width:auto"> recommandes seulement (dentistes, cliniques, hotels, architectes, avocats, auto-ecoles, quincailleries…)
    </label>
    <label class="chip" style="display:inline-flex;align-items:center;gap:6px;cursor:pointer;font-size:12.5px;font-weight:700;color:#15803d">
      <input type="checkbox" id="soc" style="width:auto"> actifs sur les reseaux sociaux (page Facebook / Instagram)
    </label>
  </div>

  <p class="cnt" id="cnt"></p>

  <div class="tablewrap">
    <table>
      <thead><tr><th class="tk" title="Cocher = ce business a deja un site">✓</th><th>P</th><th>Nom</th><th>Metier</th><th>Groupe</th><th>Contact</th><th>Adresse</th></tr></thead>
      <tbody id="tb">
__ROWS__
      </tbody>
    </table>
  </div>
</div>
<script>
(function(){
  var q=document.getElementById('q'),grp=document.getElementById('grp'),
      city=document.getElementById('city'),tier=document.getElementById('tier'),
      tb=document.getElementById('tb'),cnt=document.getElementById('cnt');
  var rows=Array.prototype.slice.call(tb.rows);
  function apply(){
    var term=(q.value||'').toLowerCase().trim(), g=grp.value, c=city.value, t=tier.value,
        onlyRec = rec && rec.checked, onlySoc = soc && soc.checked, n=0;
    rows.forEach(function(r){
      var ok=true;
      if(term && r.dataset.hay.indexOf(term)===-1) ok=false;
      if(g && r.dataset.group!==g) ok=false;
      if(c && r.dataset.city!==c) ok=false;
      if(t && r.dataset.tier!==t) ok=false;
      if(onlyRec && !r.dataset.rec) ok=false;
      if(onlySoc && !r.dataset.soc) ok=false;
      if(hide && hide.checked && r.classList.contains('has-site')) ok=false;
      r.style.display = ok ? '' : 'none';
      if(ok) n++;
    });
    cnt.textContent = n + ' etablissement(s) affiche(s)';
  }
  var chks=Array.prototype.slice.call(tb.querySelectorAll('.chk'));
  var marked={};
  try { marked = JSON.parse(localStorage.getItem('leads_has_site')||'{}'); } catch(e){ marked={}; }
  function saveMarked(){ try{ localStorage.setItem('leads_has_site', JSON.stringify(marked)); }catch(e){} }
  function paint(){
    chks.forEach(function(c){
      var tr=c.closest('tr'), k=tr.dataset.key;
      c.checked = !!marked[k];
      tr.classList.toggle('has-site', c.checked);
    });
  }
  chks.forEach(function(c){
    c.addEventListener('change', function(){
      var tr=c.closest('tr'), k=tr.dataset.key;
      if(c.checked) marked[k]=1; else delete marked[k];
      saveMarked(); paint(); apply();
    });
  });
  var hide = document.getElementById('hide');
  hide.addEventListener('change', apply);
  var rec = document.getElementById('rec');
  rec.addEventListener('change', apply);
  var soc = document.getElementById('soc');
  soc.addEventListener('change', apply);

  [q,grp,city,tier].forEach(function(el){ el.addEventListener('input',apply); el.addEventListener('change',apply); });
  paint(); apply();
})();
</script>
</body></html>"""

HTML = (HTML
        .replace("__TOTAL__", str(len(actionable)))
        .replace("__ALGER__", str(ccnt.get("Alger", 0)))
        .replace("__MEDEA__", str(ccnt.get("Medea", 0)))
        .replace("__PHONE__", str(phonable))
        .replace("__PRIO__", str(tier_cnt.get("A", 0)))
        .replace("__GROUP_OPTS__", group_opts)
        .replace("__ROWS__", "\n".join(TR)))

io.open("tools/LEADS.html", "w", encoding="utf-8").write(HTML)

print("prospects:", len(prospects), "| phone:", phonable)
print("by tier:", dict(tier_cnt))
print("by city:", dict(ccnt))
print("groups:", dict(gcnt))
print("written tools/LEADS.html + tools/leads_all.csv")

# ---- short markdown summary too (plain, no heavy markup) ----
md = ["# Prospects sans site web — Alger & Médéa",
      "",
      "Liste contactable : **%d** établissements (téléphone ou Facebook) dont **%d** en priorité A." % (
          len(actionable), tier_cnt.get("A", 0)),
      "Total sans site web dans la base : %d." % len(prospects),
      "",
      "> Ouvre `tools/LEADS.html` dans un navigateur (double-clic) pour la version exploitable :",
      "> recherche, filtres par métier / ville / priorité, boutons WhatsApp, Maps.",
      ""]
for g, n in gcnt.most_common():
    md.append("- %s : %d" % (g, n))
io.open("tools/README_PROSPECTS.md", "w", encoding="utf-8").write("\n".join(md))
print("written tools/README_PROSPECTS.md")