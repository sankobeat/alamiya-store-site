import io, urllib.parse, webbrowser

msg = (
    "Bonjour Clinique Reefak El Feth, je m'appelle [TON NOM], developpeur web a Alger.\n"
    "J'ai vu votre site et votre page Facebook : j'ai refait votre site en version moderne "
    "(plus rapide, adapte au mobile, avec bouton WhatsApp pour les rendez-vous).\n\n"
    "Vous pouvez le voir ici : https://clinique-reefak.pages.dev\n"
    "(c'est une demonstration, pas le site officiel - vos photos et textes sont respectes)\n\n"
    "Si cela vous plait, je mets cette version en ligne sur votre domaine reefakelfeth.com "
    "en 48h, avec la version arabe, puis je gere les mises a jour chaque mois.\n\n"
    "Tarif : 35 000 DA la mise en place + 4 000 DA/mois (hebergement, domaine, modifications).\n"
    "Je peux passer 10 minutes a la clinique cette semaine pour vous montrer ?"
)

url = "https://wa.me/213555080749?text=" + urllib.parse.quote(msg)
io.open("tools/WHATSAPP_LINK.txt", "w", encoding="utf-8").write(url + "\n")
print("link length:", len(url))
webbrowser.open(url)