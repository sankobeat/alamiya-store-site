import { Link } from "react-router-dom";
import { useLanguage } from "../i18n/LanguageContext";
import { useStore } from "../store/StoreContext";
import { categories, testimonials, brands } from "../data/catalog";
import { SectionTitle, ProductCard, ReviewCard, Stars } from "../components/ui";
import {
  IconArrowLeft, IconArrowRight, IconPhone, IconWhatsapp,
  IconTruck, IconShield, IconHeadset, IconTag, IconLayers, IconWrench,
  IconBolt, IconBox, IconCheck,
} from "../components/Icons";

const CAT_ICONS = {
  layers: IconLayers,
  wrench: IconWrench,
  bolt: IconBolt,
  spark: IconBolt,
  box: IconBox,
  tag: IconTag,
};

const TRUST_ICONS = [IconTruck, IconTag, IconShield, IconHeadset];

const CAT_IMAGES = {
  build: "/shop-1.jpg",
  plumbing: "/shop-3.jpg",
  electric: "/shop-4.jpg",
  solar: "/shop-5.jpg",
  home: "/shop-6.jpg",
  tools: "/shop-1.jpg",
};

export default function Home() {
  const { t, lang, isRTL } = useLanguage();
  const { products } = useStore();
  const Arrow = isRTL ? IconArrowLeft : IconArrowRight;

  const featured = products.filter((p) => p.featured).slice(0, 8);
  const bestSellers = products.filter((p) => p.badge === "sale").slice(0, 8);

  return (
    <>
      {/* ================= HERO ================= */}
      <section className="grain">
        <div className="container-page grid items-center gap-10 py-10 md:py-14 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <span className="eyebrow">
              <span className="stripes h-1.5 w-10" aria-hidden="true" />
              {t.home.badge.split("•")[0]}
            </span>

            <h1 className="mt-4 text-[2.1rem] font-black leading-[1.08] text-ink-900 md:text-5xl">
              {t.home.heroTitleA}{" "}
              <span className="text-brand-600">{t.home.heroTitleB}</span>{" "}
              {t.home.heroTitleC}
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-500">{t.home.heroLead}</p>

            <div className="mt-7 flex flex-wrap gap-3">
              <Link to="/boutique" className="btn-primary">
                {t.home.ctaShop}
                <Arrow className="h-4 w-4" />
              </Link>
              <a href={`tel:+${t.meta.phoneRaw.replace(/\s/g, "")}`} className="btn-ghost">
                <IconPhone className="h-4 w-4" />
                {t.home.ctaCall}
              </a>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3">
              <div className="flex flex-col">
                <span className="font-heading text-2xl font-black text-ink-900">{storeStats(products).total}</span>
                <span className="text-[0.7rem] font-bold uppercase tracking-wide text-ink-400">
                  {t.home.statProducts}
                </span>
              </div>
              <div className="flex flex-col">
                <span className="font-heading text-2xl font-black text-ink-900">{brands.length}</span>
                <span className="text-[0.7rem] font-bold uppercase tracking-wide text-ink-400">
                  {t.home.statBrands}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Stars value={5} />
                <span className="text-xs font-bold text-ink-500">4.8/5</span>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="overflow-hidden rounded-3xl border border-ink-100 bg-white p-2 shadow-lift">
              <img src="/cover.jpg" alt={t.meta.siteName} className="aspect-[4/3] w-full rounded-2xl object-cover" />
            </div>

            <div className="absolute -bottom-6 start-6 hidden w-[46%] rounded-2xl border border-ink-100 bg-white p-1.5 shadow-card sm:block">
              <img src="/shop-1.jpg" alt="" className="aspect-square w-full rounded-xl object-cover" />
            </div>

            <span className="absolute -top-3 end-5 rotate-2 rounded-full bg-electric-400 px-3 py-1 text-[0.62rem] font-black uppercase tracking-widest text-white shadow-soft">
              {t.meta.followers}
            </span>
          </div>
        </div>
      </section>

      {/* ================= TRUST STRIP ================= */}
      <section className="border-y border-ink-100 bg-white">
        <div className="container-page grid gap-5 py-7 sm:grid-cols-2 lg:grid-cols-4">
          {t.home.trust.map((item, i) => {
            const Icon = TRUST_ICONS[i % TRUST_ICONS.length];
            return (
              <div key={i} className="flex items-center gap-3.5">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-600">
                  <Icon className="h-5 w-5" />
                </span>
                <span className="flex flex-col leading-tight">
                  <span className="text-sm font-black text-ink-900">{item.title}</span>
                  <span className="mt-0.5 text-[0.72rem] text-ink-400">{item.text}</span>
                </span>
              </div>
            );
          })}
        </div>
      </section>

      {/* ================= CATEGORIES ================= */}
      <section className="section">
        <div className="container-page">
          <SectionTitle eyebrow={t.home.categoriesTitle} title={t.home.categoriesTitle} lead={t.home.categoriesLead} />

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((c) => {
              const Icon = CAT_ICONS[c.icon] ?? IconBox;
              const count = products.filter((p) => p.category === c.id).length;
              return (
                <Link
                  key={c.id}
                  to={`/boutique?cat=${c.id}`}
                  className="group relative flex h-36 items-end overflow-hidden rounded-2xl border border-ink-100 bg-paper-2 shadow-soft transition-all duration-200 hover:-translate-y-1 hover:shadow-card"
                >
                  <img
                    src={CAT_IMAGES[c.id] ?? "/cover.jpg"}
                    alt=""
                    className="absolute inset-0 h-full w-full object-cover opacity-25 transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute inset-0 bg-gradient-to-t from-brand-900/85 via-brand-900/40 to-transparent" />

                  <span className="relative flex w-full items-end justify-between gap-3 p-4">
                    <span className="flex flex-col">
                      <span className="flex items-center gap-2">
                        <span className="grid h-8 w-8 place-items-center rounded-lg bg-white/15 text-electric-300">
                          <Icon className="h-4 w-4" />
                        </span>
                        <span className="text-[0.68rem] font-bold uppercase tracking-wide text-brand-100">
                          {count} {t.shop.results}
                        </span>
                      </span>
                      <span className="mt-2 font-heading text-lg font-black text-white">
                        {c.name[lang]}
                      </span>
                    </span>
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white text-brand-700 transition-transform group-hover:translate-x-1">
                      <Arrow className="h-4 w-4" />
                    </span>
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= FEATURED ================= */}
      <section className="grain border-y border-ink-100">
        <div className="container-page py-14 md:py-16">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionTitle eyebrow={t.home.featuredTitle} title={t.home.featuredTitle} lead={t.home.featuredLead} />
            <Link to="/boutique" className="btn-ghost">
              {t.home.viewAll}
              <Arrow className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>

      {/* ================= BEST SELLERS ================= */}
      <section className="section bg-white">
        <div className="container-page">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionTitle eyebrow={t.home.newArrivalsTitle} title={t.home.newArrivalsTitle} lead={t.home.newArrivalsLead} />
            <Link to="/boutique" className="btn-ghost">
              {t.home.viewAll}
              <Arrow className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {bestSellers.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>

      {/* ================= ADVICE ================= */}
      <section className="grain border-y border-ink-100">
        <div className="container-page py-14 md:py-16">
          <SectionTitle eyebrow={t.home.adviceTitle} title={t.home.adviceTitle} lead={t.home.adviceLead} />

          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {t.home.advice.map((item, i) => (
              <div key={i} className="card p-6">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-50 text-brand-600">
                  <IconCheck className="h-5 w-5" />
                </span>
                <h3 className="mt-4 text-base font-black text-ink-900">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-500">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= WHY US ================= */}
      <section className="section bg-white">
        <div className="container-page">
          <SectionTitle eyebrow={t.home.whyTitle} title={t.home.whyTitle} lead={t.home.whyLead} />

          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            {t.home.why.map((w, i) => (
              <div key={i} className="flex items-start gap-4 rounded-2xl border border-ink-100 bg-white p-5 shadow-soft">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-brand-600 font-heading text-sm font-black text-white">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="flex flex-col">
                  <span className="text-base font-black text-ink-900">{w.title}</span>
                  <span className="mt-1 text-sm leading-relaxed text-ink-500">{w.text}</span>
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= BRANDS ================= */}
      <section className="border-y border-ink-100 bg-paper-2/60">
        <div className="container-page py-12">
          <p className="mb-6 text-center text-[0.7rem] font-bold uppercase tracking-[0.22em] text-ink-400">
            {t.home.brandsTitle}
          </p>
          <div className="marquee-mask">
            <div className="marquee gap-4">
              {[...brands, ...brands].map((b, i) => (
                <span
                  key={b.slug + i}
                  className="inline-flex h-16 min-w-[150px] items-center justify-center rounded-xl border border-ink-100 bg-white px-6 shadow-soft"
                >
                  <span className="font-heading text-base font-black text-brand-700">{b.name}</span>
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================= REVIEWS ================= */}
      <section className="section">
        <div className="container-page">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionTitle eyebrow={t.home.reviewsTitle} title={t.home.reviewsTitle} lead={t.home.reviewsLead} />
            <span className="flex items-center gap-2 rounded-full border border-ink-100 bg-white px-3.5 py-1.5 shadow-soft">
              <Stars value={5} />
              <span className="text-[0.66rem] font-black uppercase tracking-widest text-ink-700">4.8 / 5</span>
            </span>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {testimonials.map((r) => (
              <ReviewCard key={r.id} item={r} />
            ))}
          </div>
        </div>
      </section>

      {/* ================= FAQ ================= */}
      <section className="grain border-t border-ink-100">
        <div className="container-page py-14 md:py-16">
          <SectionTitle center eyebrow={t.home.faqTitle} title={t.home.faqTitle} />

          <div className="mx-auto mt-8 max-w-3xl space-y-3">
            {t.home.faq.map((item, i) => (
              <details
                key={i}
                className="group rounded-2xl border border-ink-100 bg-white p-5 shadow-soft open:shadow-card"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-start text-sm font-black text-ink-900">
                  {item.q}
                  <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-brand-50 text-brand-600 transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-ink-500">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ================= CTA ================= */}
      <section className="band-ink text-white">
        <div className="container-page flex flex-col items-center gap-5 py-16 text-center md:py-20">
          <span className="stripes h-1.5 w-28" aria-hidden="true" />
          <h2 className="max-w-2xl text-2xl font-black text-white md:text-4xl">{t.home.ctaTitle}</h2>
          <p className="max-w-xl text-sm text-brand-100/80">{t.home.ctaLead}</p>

          <div className="mt-2 flex flex-wrap justify-center gap-3">
            <Link to="/contact" className="btn-white">
              {t.home.ctaBtn}
              <Arrow className="h-4 w-4" />
            </Link>
            <a
              href={`https://wa.me/${t.meta.phoneRaw.replace(/\s/g, "")}`}
              target="_blank"
              rel="noreferrer noopener"
              className="btn border-2 border-white/40 bg-transparent text-white hover:border-white hover:bg-white/10"
            >
              <IconWhatsapp className="h-4 w-4" />
              {t.common.whatsapp}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}

function storeStats(products) {
  return { total: products.length };
}