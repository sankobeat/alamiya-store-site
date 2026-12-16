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
} from "../components/Icons";

export default function About() {
  const { t, isRTL } = useLanguage();
  const Arrow = isRTL ? IconArrowLeft : IconArrowRight;

  return (
    <>
      <section className="relative overflow-hidden bg-circuit">
        <div className="glow-blue absolute -top-20 -start-20 h-56 w-56 rounded-full" aria-hidden="true" />
        <div className="container-page relative py-14 md:py-16">
          <p className="eyebrow text-brand-200">{t.nav.about}</p>
          <h1 className="mt-3 text-3xl font-bold text-white md:text-4xl">{t.about.title}</h1>
          <p className="mt-3 max-w-2xl text-base text-brand-100/80">{t.about.lead}</p>
        </div>
      </section>

      {/* Story */}
      <section className="section bg-white">
        <div className="container-page grid items-center gap-10 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">{t.about.storyTitle}</h2>
            <p className="mt-4 text-base text-slate-600">{t.about.story}</p>
            <p className="mt-4 text-base text-slate-600">{t.about.story2}</p>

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

          <figure className="overflow-hidden rounded-3xl border border-slate-200 shadow-lift">
            <img
              src="/shop-1.jpg"
              alt={t.meta.siteName}
              className="aspect-[4/3] w-full object-cover"
            />
          </figure>
        </div>
      </section>

      {/* Values */}
      <section className="section bg-slate-50">
        <div className="container-page">
          <SectionTitle
            center
            eyebrow={t.about.valuesTitle}
            title={t.about.valuesTitle}
          />

          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {t.about.values.map((v, i) => (
              <div
                key={i}
                className="flex items-start gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-card"
              >
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-700">
                  <IconCheck className="h-5 w-5" />
                </span>
                <p className="text-sm font-semibold text-slate-700">{v}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-y border-slate-200 bg-white py-12">
        <div className="container-page">
          <SectionTitle center title={t.about.statsTitle} />
          <dl className="mt-10 grid grid-cols-2 gap-6 text-center sm:grid-cols-4">
            {[
              { value: store.stats.products, label: t.home.statProducts },
              { value: store.stats.brands, label: t.home.statBrands },
              { value: store.stats.years, label: t.home.statYears },
              { value: store.stats.clients, label: t.home.statClients },
            ].map((s, i) => (
              <div key={i}>
                <dt className="font-heading text-3xl font-bold text-brand-700">{s.value}</dt>
                <dd className="mt-2 text-xs text-slate-400">{s.label}</dd>
              </div>
            ))}
          </dl>

          <div className="marquee-mask mt-10">
            <div className="marquee gap-3">
              {[...brands, ...brands].map((b, i) => (
                <span
                  key={b.slug + i}
                  className="inline-flex h-14 min-w-[130px] items-center justify-center rounded-xl border border-slate-200 bg-white px-5"
                >
                  <img
                    src={`https://logo.clearbit.com/${b.domain}?size=200`}
                    alt={b.name}
                    className="max-h-7 max-w-[100px] object-contain"
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                    }}
                  />
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Hours + contact */}
      <section className="section bg-slate-50">
        <div className="container-page grid gap-8 lg:grid-cols-2">
          <div className="card p-7">
            <h2 className="flex items-center gap-2 text-lg font-bold text-slate-900">
              <IconClock className="h-5 w-5 text-brand-700" />
              {t.about.hoursTitle}
            </h2>
            <ul className="m-0 mt-5 list-none space-y-3 p-0">
              {t.about.hours.map((h, i) => (
                <li
                  key={i}
                  className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50 px-4 py-3 text-sm"
                >
                  <span className="font-bold text-slate-700">{h.day}</span>
                  <span
                    className={
                      "font-bold " + (h.time === "مغلق" || h.time === "Fermé" ? "text-red-600" : "text-brand-700")
                    }
                  >
                    {h.time}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="card p-7">
            <h2 className="text-lg font-bold text-slate-900">{t.contact.infoTitle}</h2>
            <ul className="m-0 mt-5 list-none space-y-4 p-0">
              <li className="flex items-start gap-3 text-sm text-slate-600">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-brand-50 text-brand-700">
                  <IconPin className="h-4 w-4" />
                </span>
                <span>{t.meta.address}</span>
              </li>
              <li className="flex items-start gap-3 text-sm text-slate-600">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-brand-50 text-brand-700">
                  <IconPhone className="h-4 w-4" />
                </span>
                <a
                  href={`tel:+${t.meta.phoneRaw.replace(/\s/g, "")}`}
                  className="font-bold hover:text-brand-700"
                  dir="ltr"
                >
                  {t.meta.phone}
                </a>
              </li>
            </ul>

            <div className="mt-6 flex gap-2">
              <a
                href={store.facebook}
                target="_blank"
                rel="noreferrer noopener"
                className="grid h-10 w-10 place-items-center rounded-xl border border-slate-200 text-slate-500 hover:border-brand-300 hover:bg-brand-50 hover:text-brand-700"
                aria-label="Facebook"
              >
                <IconFacebook className="h-5 w-5" />
              </a>
              <a
                href={store.instagram}
                target="_blank"
                rel="noreferrer noopener"
                className="grid h-10 w-10 place-items-center rounded-xl border border-slate-200 text-slate-500 hover:border-brand-300 hover:bg-brand-50 hover:text-brand-700"
                aria-label="Instagram"
              >
                <IconInstagram className="h-5 w-5" />
              </a>
              <a
                href={`https://wa.me/${t.meta.phoneRaw.replace(/\s/g, "")}`}
                target="_blank"
                rel="noreferrer noopener"
                className="grid h-10 w-10 place-items-center rounded-xl border border-slate-200 text-slate-500 hover:border-brand-300 hover:bg-brand-50 hover:text-brand-700"
                aria-label="WhatsApp"
              >
                <IconWhatsapp className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden bg-circuit">
        <div className="glow-yellow absolute -bottom-20 -end-10 h-64 w-64 rounded-full" aria-hidden="true" />
        <div className="container-page relative flex flex-col items-center gap-6 py-16 text-center">
          <h2 className="max-w-2xl text-2xl font-bold text-white md:text-3xl">{t.home.ctaTitle}</h2>
          <Link to="/contact" className="btn-accent">
            {t.home.ctaBtn}
            <Arrow className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  );
}