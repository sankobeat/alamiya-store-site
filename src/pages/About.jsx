import { Link } from "react-router-dom";
import { useLanguage } from "../i18n/LanguageContext";
import { store, brands } from "../data/catalog";
import { SectionTitle } from "../components/ui";
import {
  IconCheck,
  IconArrowLeft,
  IconArrowRight,
  IconPhone,
  IconPin,
  IconClock,
  IconFacebook,
  IconInstagram,
  IconWhatsapp,
  IconTruck,
  IconShield,
  IconHeadset,
} from "../components/Icons";

export default function About() {
  const { t, isRTL } = useLanguage();
  const Arrow = isRTL ? IconArrowLeft : IconArrowRight;

  return (
    <>
      <section className="grain border-b border-ink-100">
        <div className="container-page py-8 md:py-10">
          <nav className="flex items-center gap-2 text-xs text-ink-400" aria-label="breadcrumb">
            <Link to="/" className="hover:text-brand-700">{t.nav.home}</Link>
            <span aria-hidden="true">/</span>
            <span className="font-bold text-ink-700">{t.nav.about}</span>
          </nav>
          <h1 className="mt-3 text-2xl font-black text-ink-900 md:text-4xl">{t.about.title}</h1>
          <p className="mt-2 max-w-2xl text-sm text-ink-500 md:text-base">{t.about.lead}</p>
        </div>
      </section>

      {/* Story */}
      <section className="section bg-white">
        <div className="container-page grid items-center gap-10 lg:grid-cols-2">
          <div>
            <SectionTitle eyebrow={t.about.title} title={t.about.storyTitle} />
            <p className="mt-4 text-base leading-relaxed text-ink-500">{t.about.story}</p>
            <p className="mt-4 text-base leading-relaxed text-ink-500">{t.about.story2}</p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/boutique" className="btn-primary">
                {t.home.ctaShop}
                <Arrow className="h-4 w-4" />
              </Link>
              <Link to="/contact" className="btn-ghost">
                {t.common.call}
              </Link>
            </div>
          </div>

          <figure className="overflow-hidden rounded-3xl border border-ink-100 bg-white p-2 shadow-card">
            <img
              src="/shop-1.jpg"
              alt={t.meta.siteName}
              className="aspect-[4/3] w-full rounded-2xl object-cover"
            />
          </figure>
        </div>
      </section>

      {/* Values */}
      <section className="section grain border-y border-ink-100">
        <div className="container-page">
          <SectionTitle center eyebrow={t.about.valuesTitle} title={t.about.valuesTitle} />

          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            {t.about.values.map((v, i) => (
              <div
                key={i}
                className="flex items-start gap-4 rounded-2xl border border-ink-100 bg-white p-5 shadow-soft"
              >
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-600">
                  <IconCheck className="h-5 w-5" />
                </span>
                <p className="text-sm font-semibold leading-relaxed text-ink-700">{v}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-b border-ink-100 bg-white py-12">
        <div className="container-page">
          <SectionTitle center title={t.about.statsTitle} />
          <dl className="mt-8 grid grid-cols-2 gap-4 text-center sm:grid-cols-4">
            {[
              { value: store.stats.products, label: t.home.statProducts },
              { value: store.stats.brands, label: t.home.statBrands },
              { value: store.stats.years, label: t.home.statYears },
              { value: store.stats.clients, label: t.home.statClients },
            ].map((s, i) => (
              <div key={i} className="rounded-2xl border border-ink-100 bg-paper-2/40 py-5 shadow-soft">
                <dt className="font-heading text-3xl font-black text-brand-700">{s.value}</dt>
                <dd className="mt-1.5 text-xs font-bold text-ink-400">{s.label}</dd>
              </div>
            ))}
          </dl>

          <div className="marquee-mask mt-8">
            <div className="marquee gap-3">
              {[...brands, ...brands].map((b, i) => (
                <span
                  key={b.slug + i}
                  className="inline-flex h-14 min-w-[130px] items-center justify-center rounded-xl border border-ink-100 bg-white px-5 shadow-soft"
                >
                  <span className="font-heading text-sm font-black text-brand-700">{b.name}</span>
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Hours + contact */}
      <section className="section grain">
        <div className="container-page grid gap-6 lg:grid-cols-2">
          <div className="card p-7">
            <h2 className="flex items-center gap-2.5 text-lg font-black text-ink-900">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-50 text-brand-600">
                <IconClock className="h-5 w-5" />
              </span>
              {t.about.hoursTitle}
            </h2>
            <ul className="m-0 mt-5 list-none space-y-3 p-0">
              {t.about.hours.map((h, i) => (
                <li
                  key={i}
                  className="flex items-center justify-between rounded-xl border border-ink-100 bg-paper-2/40 px-4 py-3 text-sm"
                >
                  <span className="font-bold text-ink-700">{h.day}</span>
                  <span
                    className={
                      "font-black " + (h.time === "مغلق" || h.time === "Fermé" ? "text-red-600" : "text-brand-700")
                    }
                  >
                    {h.time}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <div className="flex items-center gap-3 rounded-xl border border-ink-100 p-3 text-sm text-ink-600">
                <IconTruck className="h-5 w-5 text-brand-600" />
                {t.product.delivery}
              </div>
              <div className="flex items-center gap-3 rounded-xl border border-ink-100 p-3 text-sm text-ink-600">
                <IconShield className="h-5 w-5 text-brand-600" />
                {t.product.warranty}
              </div>
            </div>
          </div>

          <div className="card p-7">
            <h2 className="text-lg font-black text-ink-900">{t.contact.infoTitle}</h2>
            <ul className="m-0 mt-5 list-none space-y-4 p-0">
              <li className="flex items-start gap-3 text-sm text-ink-600">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-600">
                  <IconPin className="h-4 w-4" />
                </span>
                <span className="pt-2">{t.meta.address}</span>
              </li>
              <li className="flex items-start gap-3 text-sm text-ink-600">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-600">
                  <IconPhone className="h-4 w-4" />
                </span>
                <a
                  href={`tel:+${t.meta.phoneRaw.replace(/\s/g, "")}`}
                  className="pt-2 font-bold hover:text-brand-700"
                  dir="ltr"
                >
                  {t.meta.phone}
                </a>
              </li>
              <li className="flex items-start gap-3 text-sm text-ink-600">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-600">
                  <IconHeadset className="h-4 w-4" />
                </span>
                <span className="pt-2">{t.contact.hoursValue}</span>
              </li>
            </ul>

            <div className="mt-6 flex gap-2">
              <a
                href={store.facebook}
                target="_blank"
                rel="noreferrer noopener"
                className="grid h-10 w-10 place-items-center rounded-xl border border-ink-200 text-ink-500 transition-colors hover:border-brand-300 hover:bg-brand-50 hover:text-brand-700"
                aria-label="Facebook"
              >
                <IconFacebook className="h-5 w-5" />
              </a>
              <a
                href={store.instagram}
                target="_blank"
                rel="noreferrer noopener"
                className="grid h-10 w-10 place-items-center rounded-xl border border-ink-200 text-ink-500 transition-colors hover:border-brand-300 hover:bg-brand-50 hover:text-brand-700"
                aria-label="Instagram"
              >
                <IconInstagram className="h-5 w-5" />
              </a>
              <a
                href={`https://wa.me/${t.meta.phoneRaw.replace(/\s/g, "")}`}
                target="_blank"
                rel="noreferrer noopener"
                className="grid h-10 w-10 place-items-center rounded-xl border border-ink-200 text-ink-500 transition-colors hover:border-brand-300 hover:bg-brand-50 hover:text-brand-700"
                aria-label="WhatsApp"
              >
                <IconWhatsapp className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="band-brick text-white">
        <div className="container-page flex flex-col items-center gap-5 py-16 text-center md:py-20">
          <span className="stripes h-1.5 w-28" aria-hidden="true" />
          <h2 className="max-w-2xl text-2xl font-black text-white md:text-3xl">{t.home.ctaTitle}</h2>
          <p className="max-w-xl text-sm text-brand-100/80">{t.home.ctaLead}</p>
          <Link to="/contact" className="btn-white mt-1">
            {t.home.ctaBtn}
            <Arrow className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  );
}