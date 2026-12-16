import { Link } from "react-router-dom";
import { useLanguage } from "../i18n/LanguageContext";
import { useStore } from "../store/StoreContext";
import { categories, testimonials, store } from "../data/catalog";
import { SectionTitle, ProductCard, ReviewCard, Stars } from "../components/ui";
import ProductMarquee from "../components/ProductMarquee";
import BrandMarquee from "../components/BrandMarquee";
import {
  IconArrowLeft, IconArrowRight, IconPhone, IconWhatsapp, IconFacebook,
  IconTruck, IconTag, IconShield, IconHeadset,
} from "../components/Icons";

export default function Home() {
  const { t, lang, isRTL } = useLanguage();
  const { products } = useStore();
  const Arrow = isRTL ? IconArrowLeft : IconArrowRight;

  const featured = products.filter((p) => p.featured).slice(0, 4);
  const catalogue = products.slice(0, 28);
  const whyIcons = [IconTag, IconShield, IconTruck, IconHeadset];

  const ledger = [
    { n: "01", value: store.stats.products, label: t.home.statProducts },
    { n: "02", value: store.stats.brands, label: t.home.statBrands },
    { n: "03", value: store.stats.years, label: t.home.statYears },
    { n: "04", value: store.stats.clients, label: t.home.statClients },
  ];

  return (
    <>
      {/* ================= MASTHEAD HERO ================= */}
      <section className="grain border-b-2 border-ink-900">
        <div className="container-page grid gap-10 py-12 md:py-16 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <span className="stripes h-7 w-24" aria-hidden="true" />
              <span className="text-[0.68rem] font-black uppercase tracking-[0.22em] text-ink-700">
                {t.home.badge}
              </span>
            </div>

            <h1 className="mt-6 text-4xl font-black leading-[1.08] text-ink-900 md:text-6xl">
              {t.home.heroTitleA}{" "}
              <span className="bg-electric-400 px-2">{t.home.heroTitleB}</span>{" "}
              <span className="text-brand-600">{t.home.heroTitleC}</span>
            </h1>

            <p className="mt-6 max-w-xl text-base text-ink-600 md:text-lg">{t.home.heroLead}</p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/boutique" className="btn-primary">
                {t.home.ctaShop}
                <Arrow className="h-4 w-4" />
              </Link>
              <a href={`tel:+${t.meta.phoneRaw.replace(/\s/g, "")}`} className="btn-ghost">
                <IconPhone className="h-4 w-4" />
                {t.home.ctaCall}
              </a>
            </div>

            <dl className="mt-10 grid grid-cols-2 gap-x-6 border-t-2 border-ink-900 pt-4 sm:grid-cols-4">
              {ledger.map((row) => (
                <div key={row.n} className="flex items-baseline gap-2">
                  <dt className="font-mono text-[0.62rem] font-bold text-brand-600">{row.n}</dt>
                  <dd className="flex flex-col">
                    <span className="font-heading text-2xl font-black leading-none text-ink-900">{row.value}</span>
                    <span className="mt-1 text-[0.64rem] uppercase tracking-wide text-ink-400">{row.label}</span>
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="relative">
            <figure className="relative border-2 border-ink-900 bg-white p-2 shadow-slip">
              <img src="/cover.jpg" alt={t.meta.siteName} className="aspect-[4/3] w-full object-cover" />
              <figcaption className="mt-2 flex items-center justify-between px-1 pb-1">
                <span className="font-mono text-[0.6rem] uppercase tracking-widest text-ink-400">fig. 01</span>
                <span className="text-[0.62rem] font-bold text-ink-700">{t.meta.shortName}</span>
              </figcaption>
            </figure>

            <figure className="absolute -bottom-14 -start-6 hidden w-[45%] rotate-[-4deg] border-2 border-ink-900 bg-white p-1.5 shadow-slip sm:block">
              <img src="/shop-1.jpg" alt={t.meta.siteName} className="aspect-square w-full object-cover" />
            </figure>

            <span className="absolute -top-3 end-4 rotate-3 border-2 border-ink-900 bg-electric-400 px-3 py-1 text-[0.62rem] font-black uppercase tracking-widest text-ink-900">
              {t.meta.followers}
            </span>
          </div>
        </div>
      </section>

      {/* ================= CATEGORY INDEX ================= */}
      <section className="border-b-2 border-ink-900 bg-white">
        <div className="container-page py-12 md:py-16">
          <SectionTitle eyebrow={t.home.categoriesTitle} title={t.home.categoriesTitle} lead={t.home.categoriesLead} />

          <ul className="mt-8 grid list-none gap-x-12 gap-y-0 p-0 sm:grid-cols-2">
            {categories.map((c, i) => {
              const count = products.filter((p) => p.category === c.id).length;
              return (
                <li key={c.id} className="border-b-2 border-ink-100">
                  <Link
                    to={`/boutique?cat=${c.id}`}
                    className="group flex items-center gap-4 py-4 transition-colors hover:bg-paper"
                  >
                    <span className="font-mono text-xs font-bold text-brand-600">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="flex-1 text-lg font-black text-ink-900 group-hover:text-brand-700">
                      {c.name[lang]}
                    </span>
                    <span className="border-2 border-ink-900 px-2 py-0.5 text-[0.64rem] font-bold">
                      {count} {t.shop.results}
                    </span>
                    <Arrow className="h-4 w-4 text-ink-900 transition-transform group-hover:translate-x-1" />
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* ================= AUTO TICKER ================= */}
      <section className="band-ink text-paper">
        <div className="container-page py-12 md:py-16">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="rule-label text-paper/60">{t.home.categoriesTitle}</p>
              <h2 className="mt-2 text-2xl font-black text-paper md:text-4xl">{t.home.viewAll}</h2>
            </div>
            <Link to="/boutique" className="btn-accent">
              {t.home.ctaShop}
              <Arrow className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8">
            <ProductMarquee products={catalogue} />
          </div>
        </div>
      </section>

      {/* ================= FEATURED 4 ================= */}
      <section className="grain border-b-2 border-ink-900">
        <div className="container-page py-12 md:py-16">
          <SectionTitle eyebrow={t.home.featuredTitle} title={t.home.featuredTitle} lead={t.home.featuredLead} />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ================= WHY US ================= */}
      <section className="border-b-2 border-ink-900 bg-white">
        <div className="container-page py-12 md:py-16">
          <SectionTitle eyebrow={t.home.whyTitle} title={t.home.whyTitle} lead={t.home.whyLead} />

          <ol className="mt-10 list-none divide-y-2 divide-ink-900 border-y-2 border-ink-900 p-0">
            {t.home.why.map((w, i) => {
              const Icon = whyIcons[i % whyIcons.length];
              return (
                <li key={i} className="flex flex-col gap-3 py-5 sm:flex-row sm:items-center sm:gap-6">
                  <span className="font-heading text-3xl font-black text-electric-500 sm:w-16">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="grid h-10 w-10 shrink-0 place-items-center border-2 border-ink-900 bg-electric-400 text-ink-900">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="w-full max-w-xs text-base font-black text-ink-900">{w.title}</span>
                  <span className="flex-1 text-sm text-ink-600">{w.text}</span>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      <BrandMarquee title={t.home.brandsTitle} />

      {/* ================= SHOWROOM ================= */}
      <section className="grain border-y-2 border-ink-900">
        <div className="container-page grid items-center gap-10 py-14 md:py-20 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="relative">
            <figure className="border-2 border-ink-900 bg-white p-2 shadow-slip">
              <img src="/shop-3.jpg" alt={t.meta.siteName} className="aspect-[4/3] w-full object-cover" />
            </figure>
            <figure className="absolute -bottom-10 -end-4 w-[42%] rotate-2 border-2 border-ink-900 bg-white p-1.5 shadow-slip">
              <img src="/shop-5.jpg" alt={t.meta.siteName} className="aspect-square w-full object-cover" />
            </figure>
          </div>

          <div className="pt-6 lg:pt-0">
            <p className="rule-label">{t.about.title}</p>
            <h2 className="mt-3 text-2xl font-black md:text-4xl">{t.about.storyTitle}</h2>
            <p className="mt-4 text-base text-ink-600">{t.about.story}</p>

            <ul className="m-0 mt-6 list-none space-y-2 p-0">
              {t.about.values.slice(0, 3).map((v, i) => (
                <li key={i} className="flex gap-3 text-sm text-ink-700">
                  <span className="font-mono text-xs font-bold text-brand-600">+</span>
                  <span>{v}</span>
                </li>
              ))}
            </ul>

            <Link to="/a-propos" className="btn-ghost mt-7">
              {t.common.backToShop}
              <Arrow className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ================= REVIEWS ================= */}
      <section className="border-b-2 border-ink-900 bg-white">
        <div className="container-page py-12 md:py-16">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionTitle eyebrow={t.home.reviewsTitle} title={t.home.reviewsTitle} lead={t.home.reviewsLead} />
            <span className="flex items-center gap-2 border-2 border-ink-900 px-3 py-1.5">
              <Stars value={5} />
              <span className="text-[0.66rem] font-black uppercase tracking-widest">4.8 / 5</span>
            </span>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {testimonials.map((r) => (
              <ReviewCard key={r.id} item={r} />
            ))}
          </div>
        </div>
      </section>

      {/* ================= CTA ================= */}
      <section className="band-brick">
        <div className="container-page flex flex-col items-center gap-5 py-16 text-center md:py-20">
          <span className="stripes h-2 w-32" aria-hidden="true" />
          <h2 className="max-w-2xl text-2xl font-black text-paper md:text-4xl">{t.home.ctaTitle}</h2>
          <p className="max-w-xl text-sm text-paper/70">{t.home.ctaLead}</p>

          <div className="mt-2 flex flex-wrap justify-center gap-3">
            <Link to="/contact" className="btn-accent">
              {t.home.ctaBtn}
              <Arrow className="h-4 w-4" />
            </Link>
            <a
              href={`https://wa.me/${t.meta.phoneRaw.replace(/\s/g, "")}`}
              target="_blank"
              rel="noreferrer noopener"
              className="btn border-2 border-paper bg-transparent text-paper hover:bg-paper hover:text-ink-900"
            >
              <IconWhatsapp className="h-4 w-4" />
              {t.common.whatsapp}
            </a>
          </div>

          <a
            href={store.facebook}
            target="_blank"
            rel="noreferrer noopener"
            className="mt-2 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-electric-400 hover:text-electric-300"
          >
            <IconFacebook className="h-4 w-4" />
            {t.meta.followers}
          </a>
        </div>
      </section>
    </>
  );
}
