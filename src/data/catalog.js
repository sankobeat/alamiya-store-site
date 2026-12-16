/**
 * Mock catalog — محل العالمية (Al Alamiya Store)
 * Building materials, plumbing, lighting, renewable energy, household supplies.
 * Demo prices in Algerian dinars (DA) — replace with real ones.
 */

export const categories = [
  { id: "build", name: { ar: "مواد البناء", fr: "Matériaux de construction" }, icon: "layers", color: "brand" },
  { id: "plumbing", name: { ar: "السباكة والرصاص", fr: "Plomberie" }, icon: "wrench", color: "electric" },
  { id: "electric", name: { ar: "الكهرباء والإنارة", fr: "Électricité & Éclairage" }, icon: "bolt", color: "brand" },
  { id: "solar", name: { ar: "الطاقة المتجددة", fr: "Énergie renouvelable" }, icon: "spark", color: "electric" },
  { id: "home", name: { ar: "الأجهزة المنزلية", fr: "Électroménager" }, icon: "box", color: "brand" },
  { id: "tools", name: { ar: "العدة والطلاء", fr: "Outillage & Peinture" }, icon: "tag", color: "electric" },
];

import photos from "./photos.json";

const SKU = (s) => "AL-" + s.replace(/[^a-z0-9]/gi, "").slice(0, 7).toUpperCase();
const HAS_PHOTO = new Set(photos);

const row = (slug, category, price, oldPrice, stock, brand, img, nameAr, nameFr, descAr, descFr, badge, featured) => ({
  id: 0, slug, category, price, oldPrice: oldPrice || null, stock, brand, sku: SKU(slug),
  image: HAS_PHOTO.has(slug) ? "/products/" + slug + ".jpg" : "/products/" + img + ".svg",
  featured: Boolean(featured), badge: badge || null,
  name: { ar: nameAr, fr: nameFr }, description: { ar: descAr, fr: descFr },
});

const rows = [
  /* ============ MATÉRIAUX DE CONSTRUCTION (10) ============ */
  row("ciment-50kg", "build", 950, null, 400, "Lafarge", "plasterboard", "كيس إسمنت 50 كغ", "Ciment 50 kg", "إسمنت رمادي للمباني.", "Ciment gris pour maçonnerie.", "top", true),
  row("sable-m3", "build", 2200, null, 60, "Local", "conduit", "رمل (م³)", "Sable (m³)", "رمل نظيف للبناء.", "Sable propre pour construction.", null, false),
  row("gravier-m3", "build", 2600, null, 50, "Local", "conduit", "حصى (م³)", "Gravier (m³)", "حصى مغسول.", "Gravier lavé.", null, false),
  row("brique-8", "build", 28, null, 3000, "Local", "plasterboard", "طوب 8 ثقب", "Brique 8 trous", "طوب أحمر للجدران.", "Brique rouge pour murs.", null, false),
  row("hourdis", "build", 65, null, 1500, "Local", "plasterboard", "بلاطة هوردي", "Hourdis", "بلوك للأسقف.", "Bloc de plancher.", null, false),
  row("fer-12", "build", 1850, null, 200, "Tosyali", "tape", "حديد 12 مم (12 م)", "Fer à béton 12 mm (12 m)", "قضيب حديد للخرسانة.", "Barre d'acier pour béton.", "top", true),
  row("carrelage-60", "build", 1650, 1900, 300, "Ceramica", "plasterboard", "بلاط 60×60", "Carrelage 60×60", "بلاط بورتسلان.", "Carrelage grès cérame.", "sale", true),
  row("colle-carrelage", "build", 780, null, 250, "Ceramica", "junction-box", "غراء البلاط 25 كغ", "Colle carrelage 25 kg", "غراء جاهز للاستعمال.", "Colle prête à l'emploi.", null, false),
  row("placo-ba13", "build", 1650, null, 90, "Placo", "plasterboard", "لوح جبس BA13", "Plaque BA13 (2,5 m)", "جبس للأسقف والقواطع.", "Plâtre plafond et cloisons.", null, false),
  row("enduit-facade", "build", 890, null, 130, "Knauf", "junction-box", "طلاء خارجي 25 كغ", "Enduit façade 25 kg", "طبقة حماية للواجهات.", "Revêtement de façade.", null, false),

  /* ============ PLOMBERIE (10) ============ */
  row("tube-ppr-25", "plumbing", 480, null, 300, "Wavin", "conduit", "أنبوب PPR 25 مم", "Tube PPR 25 mm (4 m)", "أنبوب ماء ساخن وبارد.", "Tube eau chaude/froide.", "top", true),
  row("coude-ppr", "plumbing", 95, null, 600, "Wavin", "conduit", "كوع PPR 25", "Coude PPR 25", "كوع للأنابيب.", "Coude pour tube PPR.", null, false),
  row("robinet-mitigeur", "plumbing", 2600, 3100, 60, "Grohe", "socket", "خلاط مغسلة", "Mitigeur lavabo", "خلاط ماء بارد وساخن.", "Mitigeur eau chaude/froide.", "sale", true),
  row("robinet-cuisine", "plumbing", 3200, null, 45, "Grohe", "socket", "خلاط مطبخ", "Mitigeur cuisine", "خلاط عالي بخلفية قابلة للتدوير.", "Col de cygne orientable.", null, false),
  row("chauffe-eau-100", "plumbing", 14500, 16500, 14, "Sauter", "breaker", "سخان ماء 100 لتر", "Chauffe-eau 100 L", "سخان كهربائي مع ضمان.", "Chauffe-eau électrique garanti.", "sale", true),
  row("wc-complet", "plumbing", 8900, null, 22, "Ceramica", "plasterboard", "طقم مرحاض كامل", "WC complet", "مرحاض مع الصهريج.", "WC avec réservoir.", null, false),
  row("lavabo", "plumbing", 5400, null, 26, "Ceramica", "plasterboard", "مغسلة حمام", "Lavabo", "مغسلة سيراميك.", "Lavabo céramique.", null, false),
  row("douche", "plumbing", 4200, null, 30, "Grohe", "spotlight", "رأس دش مطري", "Pommeau de douche", "دش مطري عصري.", "Pommeau pluie moderne.", "new", true),
  row("siphon-evacuation", "plumbing", 320, null, 400, "Wavin", "conduit", "أنبوب تصريف 100 مم", "Tube évacuation 100 mm", "أنبوب PVC للتصريف.", "Tube PVC d'évacuation.", null, false),
  row("pompe-eau", "plumbing", 12500, 13900, 12, "Pedrollo", "breaker", "مضخة ماء 1 حصان", "Pompe à eau 1 CV", "مضخة ماء للاستعمال المنزلي.", "Pompe domestique.", "sale", true),

  /* ============ ÉLECTRICITÉ & ÉCLAIRAGE (10) ============ */
  row("cable-25", "electric", 4200, 4900, 48, "Tunisie Câble", "cable-cu", "سلك نحاسي 2.5 مم²", "Câble cuivre 2,5 mm² (50 m)", "سلك منزلي وصناعي.", "Câble domestique et industriel.", "sale", true),
  row("disjoncteur-32", "electric", 1250, null, 120, "Schneider", "breaker", "قاطع تلقائي 32 أمبير", "Disjoncteur 32 A", "حماية من التحميل الزائد.", "Protection surcharge.", "top", true),
  row("prise-2pt", "electric", 480, null, 200, "Legrand", "socket", "مأخذ تيار مزدوج", "Prise 2P+T", "مقبس بمعيار أوروبي.", "Prise standard européen.", null, false),
  row("interrupteur", "electric", 390, null, 180, "Legrand", "switch", "مفتاح إنارة", "Interrupteur simple", "مفتاح أبيض بسيط.", "Interrupteur blanc.", null, false),
  row("tableau-12", "electric", 5400, 6200, 18, "Hager", "breaker", "لوحة توزيع 12 وحدة", "Tableau électrique 12 modules", "لوحة توزيع جاهزة.", "Tableau prêt à poser.", "sale", true),
  row("ampoule-led-9w", "electric", 350, 450, 300, "Osram", "led-bulb", "مصباح LED 9 واط", "Ampoule LED 9 W", "ضوء أبيض موفّر للطاقة.", "Lumière blanche économe.", "sale", true),
  row("spot-led-7w", "electric", 950, 1150, 140, "Philips", "spotlight", "سبوت LED مدمج", "Spot encastrable LED", "سبوت دائري أبيض.", "Spot rond blanc.", null, false),
  row("bande-led", "electric", 2400, 2900, 75, "Osram", "led-strip", "شريط LED ملون 5 م", "Ruban LED RGB 5 m", "شريط ملون بجهاز تحكم.", "Ruban multicolore télécommandé.", "sale", true),
  row("projecteur-50", "electric", 3900, 4500, 34, "Philips", "spotlight", "كشاف LED 50 واط", "Projecteur LED 50 W", "كشاف خارجي مقاوم للماء.", "Projecteur extérieur étanche.", null, false),
  row("lustre-salon", "electric", 12500, 14900, 7, "Philips", "downlight", "ثريا للصالون", "Lustre pour salon", "ثريا أنيقة بخمسة أضواء.", "Lustre élégant à cinq lumières.", "sale", true),

  /* ============ ÉNERGIE RENOUVELABLE (8) ============ */
  row("panneau-550", "solar", 26000, 29500, 20, "Jinko", "led-strip", "لوح شمسي 550 واط", "Panneau solaire 550 W", "لوح أحادي البلورة.", "Panneau monocristallin.", "sale", true),
  row("panneau-300", "solar", 14500, null, 25, "Jinko", "led-strip", "لوح شمسي 300 واط", "Panneau solaire 300 W", "للاستعمال المنزلي.", "Pour usage domestique.", null, false),
  row("onduleur-3kw", "solar", 42000, 46000, 8, "Growatt", "breaker", "عاكس شمسي 3 كيلوواط", "Onduleur solaire 3 kW", "عاكس هجين مع شاشة.", "Onduleur hybride avec écran.", "sale", true),
  row("batterie-lithium", "solar", 68000, null, 5, "Pylontech", "breaker", "بطارية ليثيوم 5 كيلوواط/ساعة", "Batterie lithium 5 kWh", "بطارية تخزين للمنزل.", "Batterie de stockage maison.", "top", true),
  row("regulateur-mppt", "solar", 9800, null, 18, "Victron", "breaker", "منظم شمسي MPPT", "Régulateur MPPT 60 A", "منظم لشحن البطاريات.", "Régulateur de charge.", null, false),
  row("lampe-solaire", "solar", 3400, 3900, 28, "Philips", "spotlight", "مصباح بالطاقة الشمسية", "Lampe solaire extérieure", "مع لوح شمسي.", "Avec panneau solaire.", "sale", false),
  row("chauffe-eau-solaire", "solar", 54000, null, 9, "Sauter", "breaker", "سخان ماء شمسي", "Chauffe-eau solaire", "سخان بيئي بالسائل.", "Chauffe-eau à circulation.", null, false),
  row("pompe-solaire", "solar", 39000, null, 6, "Pedrollo", "breaker", "مضخة ماء شمسية", "Pompe solaire", "مضخة للبئر بالطاقة الشمسية.", "Pompe solaire pour puits.", "new", false),

  /* ============ ÉLECTROMÉNAGER (10) ============ */
  row("climatiseur-12000", "home", 59000, 66000, 9, "Condor", "downlight", "مكيف هواء 12000", "Climatiseur 12000 BTU", "مكيف سبليت بارد وساخن.", "Split chaud/froid.", "top", true),
  row("climatiseur-18000", "home", 78000, 86000, 6, "Condor", "downlight", "مكيف هواء 18000", "Climatiseur 18000 BTU", "أقوى للغرف الكبيرة.", "Pour grandes pièces.", "sale", true),
  row("refrigerateur-300", "home", 72000, null, 7, "Condor", "downlight", "ثلاجة 300 لتر", "Réfrigérateur 300 L", "ثلاجة بطابقين.", "Réfrigérateur deux portes.", null, false),
  row("congelateur", "home", 48000, 52000, 8, "Condor", "downlight", "مجمدة 200 لتر", "Congélateur 200 L", "مجمدة أفقية.", "Congélateur coffre.", "sale", false),
  row("machine-laver-8kg", "home", 42000, 46000, 10, "Condor", "downlight", "آلة غسيل 8 كغ", "Lave-linge 8 kg", "غسيل أمامي.", "Chargement frontal.", "sale", true),
  row("ventilateur-plafond", "home", 6900, null, 40, "Condor", "downlight", "مروحة سقف", "Ventilateur plafond", "مروحة بثلاث سرعات.", "Ventilateur trois vitesses.", null, false),
  row("chauffe-eau-30", "home", 8900, null, 30, "Sauter", "breaker", "سخان ماء 30 لتر", "Chauffe-eau 30 L", "للحمام الصغير.", "Pour petite salle d'eau.", null, false),
  row("cuisiniere-4", "home", 38000, null, 8, "Condor", "downlight", "طباخة 4 عيون", "Cuisinière 4 feux", "مع فرن.", "Avec four.", null, false),
  row("aspirateur", "home", 12900, 14900, 16, "Condor", "downlight", "مكنسة كهربائية", "Aspirateur", "شفط قوي.", "Aspiration puissante.", "sale", false),
  row("fer-vapeur", "home", 3900, null, 55, "Condor", "downlight", "مكواة بخار", "Fer à vapeur", "مكواة بخار سريعة.", "Fer rapide avec vapeur.", null, false),

  /* ============ OUTILLAGE & PEINTURE (10) ============ */
  row("perceuse-18v", "tools", 8900, 10500, 24, "Bosch", "drill-pack", "مثقابة 18 فولط", "Perceuse 18 V", "مع بطاريتين وشاحن.", "Avec deux batteries.", "sale", true),
  row("meuleuse-125", "tools", 6400, 7200, 18, "Bosch", "drill-pack", "جلّاخة 125 مم", "Meuleuse 125 mm", "قدرة 900 واط.", "Puissance 900 W.", "sale", true),
  row("tournevis-set", "tools", 1490, null, 130, "Stanley", "drill-pack", "طقم مفكات (6 قطع)", "Set tournevis 6 pièces", "مقابض مطاطية.", "Manches caoutchouc.", null, false),
  row("marteau", "tools", 980, null, 95, "Stanley", "drill-pack", "مطرقة نجار", "Marteau de charpentier", "مقبض خشبي.", "Manche en bois.", null, false),
  row("metre-ruban", "tools", 490, null, 170, "Stanley", "tape", "شريط قياس 5 م", "Mètre ruban 5 m", "مع قفل أوتوماتيكي.", "Blocage automatique.", null, false),
  row("peinture-blanc-25", "tools", 4200, 4800, 80, "Sipex", "junction-box", "طلاء أبيض 25 لتر", "Peinture blanche 25 L", "طلاء داخلي مطفي.", "Peinture intérieure mate.", "sale", true),
  row("peinture-facade-25", "tools", 5600, null, 60, "Sipex", "junction-box", "طلاء خارجي 25 لتر", "Peinture façade 25 L", "مقاوم للرطوبة.", "Résistante à l'humidité.", null, false),
  row("rouleau-peinture", "tools", 290, null, 250, "Stanley", "tape", "رول طلاء", "Rouleau peinture", "مع مقبض.", "Avec manche.", null, false),
  row("brouette", "tools", 4800, null, 45, "Local", "drill-pack", "عربة يدوية", "Brouette", "عربة بناء معدنية.", "Brouette métallique.", null, false),
  row("echafaudage", "tools", 14500, 16000, 12, "Local", "drill-pack", "سقالة معدنية", "Échafaudage", "سقالة قابلة للطي.", "Échafaudage pliable.", "sale", false),
];

export const initialProducts = rows.map((r, i) => ({ ...r, id: i + 1 }));

export const brands = [
  { slug: "lafarge", name: "Lafarge", domain: "lafarge.com" },
  { slug: "placo", name: "Placo", domain: "placo.fr" },
  { slug: "knauf", name: "Knauf", domain: "knauf.com" },
  { slug: "ceramica", name: "Ceramica", domain: "ceramica.com" },
  { slug: "grohe", name: "Grohe", domain: "grohe.com" },
  { slug: "sauter", name: "Sauter", domain: "sauter.com" },
  { slug: "wavin", name: "Wavin", domain: "wavin.com" },
  { slug: "schneider", name: "Schneider", domain: "schneider-electric.com" },
  { slug: "legrand", name: "Legrand", domain: "legrand.com" },
  { slug: "philips", name: "Philips", domain: "philips.com" },
  { slug: "osram", name: "Osram", domain: "osram.com" },
  { slug: "bosch", name: "Bosch", domain: "bosch.com" },
  { slug: "jinko", name: "Jinko", domain: "jinkosolar.com" },
  { slug: "growatt", name: "Growatt", domain: "growatt.com" },
  { slug: "condor", name: "Condor", domain: "condor.dz" },
  { slug: "sipex", name: "Sipex", domain: "sipex.com" },
];

export const testimonials = [
  { id: 1, name: { ar: "عبد الرحمان", fr: "Abderrahmane" }, city: { ar: "المدينة", fr: "La ville" }, rating: 5,
    text: { ar: "أسعار جيدة وكل ما أحتاجه للمنزل في مكان واحد. نصيحة صادقة.", fr: "Bons prix et tout pour la maison au même endroit. Conseils sincères." } },
  { id: 2, name: { ar: "يوسف", fr: "Youssef" }, city: { ar: "المدينة", fr: "La ville" }, rating: 4,
    text: { ar: "اشتريت نظام طاقة شمسية وشرحوا لي كل شيء بالتفصيل. خدمة ممتازة.", fr: "Système solaire acheté ici, très bonne explication. Excellent service." } },
  { id: 3, name: { ar: "سارة", fr: "Sara" }, city: { ar: "المدينة", fr: "La ville" }, rating: 5,
    text: { ar: "المستلزمات المنزلية الحديثة متوفرة والأسعار مناسبة.", fr: "Électroménager moderne disponible à prix correct." } },
  { id: 4, name: { ar: "محمد الأمين", fr: "Mohamed Amine" }, city: { ar: "المدينة", fr: "La ville" }, rating: 5,
    text: { ar: "محل موثوق لمواد البناء، توصيل في الوقت.", fr: "Magasin fiable pour les matériaux, livraison à l'heure." } },
];

export const store = {
  facebook: "https://www.facebook.com/profile.php?id=100089607173294",
  instagram: "",
  phone: "+213 659 37 71 25",
  phoneRaw: "213659377125",
  maps: "https://maps.app.goo.gl/XeiQ8CL4DvxCqx126",
  address: { ar: "محل العالمية — موقع المحل على خرائط جوجل", fr: "Magasin Al Alamiya — voir la carte" },
  stats: { products: "58", brands: "16", years: "5+", clients: "6K+" },
};

export const initialOrders = [
  { id: "ORD-1041", customer: "أمين بوزيد", phone: "0551 22 33 44", date: "2026-12-15", status: "pending", total: 11100,
    items: [{ name: "كيس إسمنت 50 كغ", qty: 10, price: 950 }, { name: "قرص LED 9 واط", qty: 4, price: 350 }] },
  { id: "ORD-1042", customer: "Karim Zerrouki", phone: "0662 11 55 77", date: "2026-12-15", status: "confirmed", total: 26000,
    items: [{ name: "لوح شمسي 550 واط", qty: 1, price: 26000 }] },
  { id: "ORD-1043", customer: "Sara Belkacem", phone: "0770 44 66 88", date: "2026-12-14", status: "delivered", total: 59000,
    items: [{ name: "مكيف هواء 12000", qty: 1, price: 59000 }] },
  { id: "ORD-1044", customer: "يوسف حمدان", phone: "0540 99 12 34", date: "2026-12-14", status: "cancelled", total: 4200,
    items: [{ name: "طلاء أبيض 25 لتر", qty: 1, price: 4200 }] },
];

export const initialMessages = [
  { id: 1, name: "Amine Bouzid", phone: "0551 22 33 44", subject: "عرض سعر للطاقة الشمسية", message: "السلام عليكم، أريد عرض سعر لنظام طاقة شمسية لمنزل 4 غرف. شكرًا.", date: "2026-12-15 14:22", status: "unread", replies: [] },
  { id: 2, name: "Karim Zerrouki", phone: "0662 11 55 77", subject: "التوفر والتوصيل", message: "هل لديكم توصيل لكميات كبيرة من الإسمنت؟ وما هو السعر؟", date: "2026-12-15 09:10", status: "read", replies: [] },
  { id: 3, name: "Sara Belkacem", phone: "0770 44 66 88", subject: "تركيب المكيف", message: "هل تقومون بتركيب المكيفات؟ وهل هناك ضمان على التركيب؟", date: "2026-12-14 18:45", status: "replied", replies: [{ date: "2026-12-14 19:05", text: "مرحبًا سارة، نعم لدينا خدمة التركيب مع ضمان. نتواصل معك لتحديد الموعد." }] },
  { id: 4, name: "يوسف حمدان", phone: "0540 99 12 34", subject: "سؤال عن منتج", message: "هل يتوفر لديكم أشكال مختلفة من البلاط 60×60؟", date: "2026-12-13 11:30", status: "unread", replies: [] },
];

export function formatPrice(value) {
  return new Intl.NumberFormat("fr-DZ", { maximumFractionDigits: 0 }).format(value);
}