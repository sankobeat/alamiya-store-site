import os, shutil

b = "demo/reefak"
os.makedirs(b + "/public/img", exist_ok=True)
src = os.path.join(b, "img")
if os.path.isdir(src):
    for f in os.listdir(src):
        shutil.move(os.path.join(src, f), os.path.join(b, "public/img", f))
    os.rmdir(src)
for f in ("app.css", "index.html"):
    p = os.path.join(b, f)
    if os.path.exists(p):
        os.remove(p)
print(sorted(os.listdir(b)))
print("images:", len(os.listdir(b + "/public/img")))