import { Link } from "react-router-dom";
import { useLanguage } from "../i18n/LanguageContext";
import { useStore } from "../store/StoreContext";
import { categories, testimonials, store } from "../data/catalog";
import { SectionTitle, ProductCard, ReviewCard } from "../components/ui";
import ProductCarousel from "../components/ProductCarousel";
import BrandMarquee from "../components/BrandMarquee";
import {
  IconArrowLeft,
  IconArrowRight,
  IconPhone,
  IconTruck,
  IconTag,
  IconShield,
  IconHeadset,
  IconCheck,
  IconWhatsapp,
  IconFacebook,
} from "../components/Icons";

export default function Home() {
  const { t, lang, isRTL } = useLanguage();
  const { products } = useStore();
  const Arrow = isRTL ? IconArrowLeft : IconArrowRight;

  const featured = products.filter((p) => p.featured).slice(0, 8);
  const whyIcons = [IconTag, IconShield, IconTruck, IconHeadset];

  const stats = [
    { value: store.stats.products, label: t.home.statProducts },
    { value: store.stats.brands, label: t.home.statBrands },
    { value: store.stats.years, label: t.home.statYears },
    { value: store.stats.clients, label: t.home.statClients },
  ];

  return (
    <>
      {/* ================= HERO ================= */}
      <section className="relative overflow-hidden bg-circuit">
        <div className="glow-blue absolute -top-24 -start-24 h-72 w-72 rounded-full" aria-hidden="true" />
        <div className="glow-yellow absolute -bottom-28 end-10 h-72 w-72 rounded-full" aria-hidden="true" />

        <div className="container-page relative grid items-center gap-12 py-16 md:py-24 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="animate-fade-up">
            <p className="inline-flex items-center gap-2 rounded-full border border-brand-400/30 bg-brand-800/40 px-4 py-2 text-xs font-bold text-brand-100 backdrop-blur-sm">
              <span className="h-2 w-2 rounded-full bg-electric-400" aria-hidden="true" />
              {t.home.badge}
            </p>

            <h1 className="mt-6 text-3xl font-bold leading-[1.2] text-white md:text-5xl">
              {t.home.heroTitleA}{" "}
              <span className="text-electric-400">{t.home.heroTitleB}</span>{" "}
              <span className="text-brand-300">{t.home.heroTitleC}</span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-brand-100/80 md:text-lg">
              {t.home.heroLead}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/boutique" className="btn-accent">
                {t.home.ctaShop}
                <Arrow className="h-4 w-4" />
              </Link>
              <a
                href={`tel:+${t.meta.phoneRaw.replace(/\s/g, "")}`}
                className="btn border border-white/20 bg-white/10 text-white backdrop-blur-sm hover:bg-white/20"
              >
                <IconPhone className="h-4 w-4" />
                {t.home.ctaCall}
              </a>
            </div>

            <dl className="mt-12 grid grid-cols-2 gap-6 border-t border-white/10 pt-7 sm:grid-cols-4">
              {stats.map((s, i) => (
                <div key={i}>
                  <dt className="font-heading text-2xl font-bold leading-none text-electric-400 md:text-3xl">
                    {s.value}
                  </dt>
                  <dd className="mt-2 text-[0.7rem] leading-snug text-brand-200/70">{s.label}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="relative animate-fade-up">
            <div className="relative overflow-hidden rounded-3xl border border-brand-400/20 bg-brand-900/60 p-2 shadow-lift backdrop-blur-sm">
              <img
                src="/cover.jpg"
                alt={t.meta.siteName}
                className="aspect-[4/3] w-full rounded-2xl object-cover"
              />
              <div className="absolute inset-x-2 bottom-2 h-1.5 rounded-full bar-electric" aria-hidden="true" />
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-[0.72rem] font-bold text-brand-50 backdrop-blur-sm">
                <span className="h-1.5 w-1.5 rounded-full bg-electric-400" aria-hidden="true" />
                {t.meta.category}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ================= CATEGORIES ================= */}
      <section className="section bg-white">
        <div className="container-page">
          <SectionTitle
            center
            eyebrow={t.home.categoriesTitle}
            title={t.home.categoriesTitle}
            lead={t.home.categoriesLead}
          />

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map((c, i) => {
              const Icon = [IconTag, IconHeadset, IconShield, IconTruck][i % 4];
              const count = products.filter((p) => p.category === c.id).length;
              return (
                <Link
                  key={c.id}
                  to={`/boutique?cat=${c.id}`}
                  className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-card transition-all duration-200 hover:-translate-y-1.5 hover:border-brand-300 hover:shadow-lift"
                >
                  <span
                    className={
                      "grid h-14 w-14 place-items-center rounded-2xl transition-transform duration-300 group-hover:scale-110 " +
                      (i % 2 === 0 ? "bg-brand-50 text-brand-700" : "bg-electric-400/20 text-electric-500")
                    }
                  >
                    <Icon className="h-7 w-7" />
                  </span>
                  <h3 className="mt-4 text-lg font-bold text-slate-900">{c.name[lang]}</h3>
                  <p className="mt-1 text-sm text-slate-400">
                    {count} {t.shop.results}
                  </p>
                  <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-bold text-brand-700">
                    {t.home.ctaShop}
                    <Arrow className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= FEATURED PRODUCTS ================= */}
      <section className="section bg-slate-50">
        <div className="container-page">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionTitle
              eyebrow={t.home.featuredTitle}
              title={t.home.featuredTitle}
              lead={t.home.featuredLead}
            />
            <Link
              to="/boutique"
              className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-white px-4 py-2 text-sm font-bold text-brand-700 transition-colors hover:border-brand-400 hover:bg-brand-50"
            >
              {t.home.viewAll}
              <Arrow className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featured.slice(0, 8).map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>

      {/* ================= NEW ARRIVALS CAROUSEL ================= */}
      <section className="section bg-white">
        <div className="container-page">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionTitle
              eyebrow={t.home.newArrivalsTitle}
              title={t.home.newArrivalsTitle}
              lead={t.home.newArrivalsLead}
            />
            <Link
              to="/boutique"
              className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-white px-4 py-2 text-sm font-bold text-brand-700 transition-colors hover:border-brand-400 hover:bg-brand-50"
            >
              {t.home.viewAll}
              <Arrow className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8">
            <ProductCarousel products={products} />
          </div>
        </div>
      </section>

      {/* ================= WHY US ================= */}
      <section className="section bg-circuit">
        <div className="container-page">
          <SectionTitle
            center
            dark
            eyebrow={t.home.whyTitle}
            title={t.home.whyTitle}
            lead={t.home.whyLead}
          />

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {t.home.why.map((w, i) => {
              const Icon = whyIcons[i % whyIcons.length];
              return (
                <article
                  key={i}
                  className="relative overflow-hidden rounded-2xl border border-white/10 bg-brand-900/50 p-6 backdrop-blur-sm transition-transform duration-300 hover:-translate-y-1"
                >
                  <span className="grid h-12 w-12 place-items-center rounded-xl bg-electric-400 text-brand-950">
                    <Icon className="h-6 w-6" />
                  </span>
                  <h3 className="mt-4 text-base font-bold text-white">{w.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-brand-100/75">{w.text}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= BRANDS MARQUEE ================= */}
      <BrandMarquee title={t.home.brandsTitle} />

      {/* ================= SHOWROOM ================= */}
      <section className="section bg-slate-50">
        <div className="container-page grid items-center gap-10 lg:grid-cols-2">
          <figure className="overflow-hidden rounded-3xl border border-slate-200 shadow-lift">
            <img
              src="/shop-1.jpg"
              alt={t.meta.siteName}
              className="aspect-[4/3] w-full object-cover"
            />
          </figure>

          <div>
            <SectionTitle
              eyebrow={t.about.title}
              title={t.about.storyTitle}
              lead={t.about.lead}
            />
            <p className="mt-4 text-base text-slate-600">{t.about.story}</p>

            <ul className="m-0 mt-6 list-none space-y-3 p-0">
              {t.about.values.slice(0, 3).map((v, i) => (
                <li key={i} className="flex gap-3 text-sm text-slate-600">
                  <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-brand-50 text-brand-700">
                    <IconCheck className="h-3.5 w-3.5" />
                  </span>
                  <span>{v}</span>
                </li>
              ))}
            </ul>

            <Link to="/a-propos" className="btn-primary mt-7">
              {t.common.backToShop}
              <Arrow className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ================= REVIEWS ================= */}
      <section className="section bg-white">
        <div className="container-page">
          <SectionTitle
            center
            eyebrow={t.home.reviewsTitle}
            title={t.home.reviewsTitle}
            lead={t.home.reviewsLead}
          />

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {testimonials.map((r) => (
              <ReviewCard key={r.id} item={r} />
            ))}
          </div>
        </div>
      </section>

      {/* ================= CTA ================= */}
      <section className="relative overflow-hidden bg-circuit">
        <div className="glow-yellow absolute -bottom-20 -end-10 h-64 w-64 rounded-full" aria-hidden="true" />
        <div className="container-page relative flex flex-col items-center gap-6 py-20 text-center">
          <h2 className="max-w-2xl text-2xl font-bold text-white md:text-4xl">
            {t.home.ctaTitle}
          </h2>
          <p className="max-w-xl text-sm text-brand-100/80">{t.home.ctaLead}</p>

          <div className="flex flex-wrap justify-center gap-3">
            <Link to="/contact" className="btn-accent">
              {t.home.ctaBtn}
              <Arrow className="h-4 w-4" />
            </Link>
            <a
              href={`https://wa.me/${t.meta.phoneRaw.replace(/\s/g, "")}`}
              target="_blank"
              rel="noreferrer noopener"
              className="btn border border-white/20 bg-white/10 text-white backdrop-blur-sm hover:bg-white/20"
            >
              <IconWhatsapp className="h-4 w-4" />
              {t.common.whatsapp}
            </a>
          </div>

          <a
            href={store.facebook}
            target="_blank"
            rel="noreferrer noopener"
            className="mt-2 inline-flex items-center gap-2 text-sm font-bold text-brand-200 hover:text-white"
          >
            <IconFacebook className="h-4 w-4" />
            {t.meta.followers}
          </a>
        </div>
      </section>
    </>
  );
}