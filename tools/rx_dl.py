import io, os, urllib.request

os.makedirs("demo/reefak/img", exist_ok=True)
BASE = "https://reefakelfeth.com/storage/"
FILES = {
    "slide1.jpg": "revslider/slider-ar/slide1-1.jpg",
    "slide2.jpg": "revslider/slider-ar/slide2.jpg",
    "slide3.jpg": "revslider/slider-ar/slide3.jpg",
    "slide4.jpg": "revslider/slider-ar/slide4.jpg",
    "slide5.jpg": "revslider/slider-ar/slide5.jpg",
    "slide6.jpg": "revslider/slider-ar/slide6.jpg",
    "slide7.jpg": "revslider/slider-ar/slide7.jpg",
    "slide8.jpg": "revslider/slider-ar/slide8.jpg",
    "slide9.jpg": "revslider/slider-ar/slide9.jpg",
    "slide10.jpg": "revslider/slider-ar/slide10.jpg",
    "doctors.jpg": "2024/10/doctors.jpg",
    "header.png": "2015/12/header.png",
    "heart.png": "2019/09/heart.png",
}
for name, path in FILES.items():
    dest = "demo/reefak/img/" + name
    if os.path.exists(dest) and os.path.getsize(dest) > 500:
        print("skip", name); continue
    try:
        req = urllib.request.Request(BASE + path, headers={"User-Agent": "Mozilla/5.0"})
        data = urllib.request.urlopen(req, timeout=40).read()
        io.open(dest, "wb").write(data)
        print("ok", name, len(data))
    except Exception as e:
        print("fail", name, str(e)[:60])