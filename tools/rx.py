import io, re, collections
s = io.open(r"C:\Users\benla\AppData\Local\Temp\reefak.html", encoding="utf-8", errors="ignore").read()
o = []
o.append("TITLE " + str(re.findall(r"<title[^>]*>(.*?)</title>", s, re.S)[:1]))
imgs = list(dict.fromkeys(re.findall(r'<img[^>]+src="([^"]+)"', s)))
o.append("IMG %d" % len(imgs))
o += ["  I " + i[:150] for i in imgs[:40]]
o.append("CSS " + str(list(dict.fromkeys(re.findall(r'href="([^"]+\.css[^"]*)"', s)))[:8]))
o.append("COLORS " + str(collections.Counter(re.findall(r"#[0-9a-fA-F]{6}", s)).most_common(16)))
for m in re.finditer(r"<(h[1-4])[^>]*>([\s\S]*?)</\1>", s):
    t = re.sub(r"\s+", " ", re.sub(r"<[^>]+>", "", m.group(2))).strip()
    if t: o.append("%s| %s" % (m.group(1).upper(), t[:110]))
i = list(dict.fromkeys(re.findall(r"(?:\+213|0)\s?\d[\d\s.]{7,14}", s)))[:10]
o.append("TEL " + str(i))
o.append("MAIL " + str(list(dict.fromkeys(re.findall(r"[\w.+-]+@[\w-]+\.[\w.]+", s)))[:6]))
o.append("SOC " + str(list(dict.fromkeys(re.findall(r"https?://[^\"\s<]*(?:facebook|instagram)\.com/[^\"\s<]*", s)))[:8]))
b = re.sub(r"<(script|style)[\s\S]*?</\1>", "", s)
t = re.sub(r"<[^>]+>", "\n", b)
L = [re.sub(r"\s+", " ", x).strip() for x in t.split("\n")]
L = [x for x in L if len(x) > 3]
o.append("---- TEXT ----")
o += [x[:130] for x in L[:220]]
io.open("tools/reefak_extract.txt", "w", encoding="utf-8").write("\n".join(o))
print("ok", len(o))