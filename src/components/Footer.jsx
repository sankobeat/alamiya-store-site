import { Link } from "react-router-dom";
import { useLanguage } from "../i18n/LanguageContext";
import { categories, store } from "../data/catalog";
import {
  IconFacebook,
  IconInstagram,
  IconPhone,
  IconPin,
  IconClock,
  IconWhatsapp,
} from "./Icons";

export default function Footer() {
  const { t, lang } = useLanguage();
  const year = new Date().getFullYear();

  return (
    <footer className="mt-auto bg-brand-950 text-brand-100">
      <div className="h-1 w-full bar-electric" aria-hidden="true" />

      <div className="container-page grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-700" aria-hidden="true">
              <svg viewBox="0 0 24 24" className="h-6 w-6 text-electric-400" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M13 2L4 14h7l-1 8 9-12h-7l1-8Z" />
              </svg>
            </span>
            <span className="font-heading text-lg font-bold text-white">
              {t.meta.siteName}
            </span>
          </div>
          <p className="mt-4 max-w-sm text-sm text-brand-100/75">{t.footer.about}</p>
          <p className="mt-3 text-xs text-brand-300/60">{t.footer.demoNote}</p>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-bold text-white">{t.footer.quickLinks}</h3>
          <ul className="m-0 list-none space-y-2 p-0">
            <li><Link to="/" className="text-sm text-brand-100/75 hover:text-white">{t.nav.home}</Link></li>
            <li><Link to="/boutique" className="text-sm text-brand-100/75 hover:text-white">{t.nav.shop}</Link></li>
            <li><Link to="/a-propos" className="text-sm text-brand-100/75 hover:text-white">{t.nav.about}</Link></li>
            <li><Link to="/contact" className="text-sm text-brand-100/75 hover:text-white">{t.nav.contact}</Link></li>
            <li><Link to="/admin" className="text-sm text-brand-100/75 hover:text-white">{t.nav.admin}</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-bold text-white">{t.footer.categories}</h3>
          <ul className="m-0 list-none space-y-2 p-0">
            {categories.map((c) => (
              <li key={c.id}>
                <Link to={`/boutique?cat=${c.id}`} className="text-sm text-brand-100/75 hover:text-white">
                  {c.name[lang]}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-bold text-white">{t.footer.contact}</h3>
          <ul className="m-0 list-none space-y-3 p-0">
            <li className="flex gap-3 text-sm text-brand-100/75">
              <IconPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-300" />
              <span>{t.meta.address}</span>
            </li>
            <li className="flex gap-3 text-sm text-brand-100/75">
              <IconPhone className="mt-0.5 h-4 w-4 shrink-0 text-brand-300" />
              <a href={`tel:+${t.meta.phoneRaw.replace(/\s/g, "")}`} className="hover:text-white" dir="ltr">
                {t.meta.phone}
              </a>
            </li>
            <li className="flex gap-3 text-sm text-brand-100/75">
              <IconClock className="mt-0.5 h-4 w-4 shrink-0 text-brand-300" />
              <span>{t.contact.hoursValue}</span>
            </li>
          </ul>

          <div className="mt-5 flex gap-2">
            <a
              href={store.facebook}
              target="_blank"
              rel="noreferrer noopener"
              aria-label="Facebook"
              className="grid h-10 w-10 place-items-center rounded-xl border border-white/15 text-brand-100 transition-all hover:-translate-y-0.5 hover:border-white/40 hover:bg-white/10 hover:text-white"
            >
              <IconFacebook className="h-5 w-5" />
            </a>
            <a
              href={store.instagram}
              target="_blank"
              rel="noreferrer noopener"
              aria-label="Instagram"
              className="grid h-10 w-10 place-items-center rounded-xl border border-white/15 text-brand-100 transition-all hover:-translate-y-0.5 hover:border-white/40 hover:bg-white/10 hover:text-white"
            >
              <IconInstagram className="h-5 w-5" />
            </a>
            <a
              href={`https://wa.me/${t.meta.phoneRaw.replace(/\s/g, "")}`}
              target="_blank"
              rel="noreferrer noopener"
              aria-label="WhatsApp"
              className="grid h-10 w-10 place-items-center rounded-xl border border-white/15 text-brand-100 transition-all hover:-translate-y-0.5 hover:border-white/40 hover:bg-white/10 hover:text-white"
            >
              <IconWhatsapp className="h-5 w-5" />
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-page flex flex-wrap items-center justify-between gap-2 py-5 text-xs text-brand-300/70">
          <span>© {year} {t.meta.siteName}. {t.footer.rights}</span>
          <span className="inline-flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-brand-400" aria-hidden="true" />
            <span className="h-2 w-2 rounded-full bg-electric-400" aria-hidden="true" />
            <span className="h-2 w-2 rounded-full bg-white" aria-hidden="true" />
          </span>
        </div>
      </div>
    </footer>
  );
}