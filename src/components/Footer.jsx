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
    <footer className="mt-auto bg-brand-900 text-brand-100">
      <div className="h-1.5 w-full bar-electric" aria-hidden="true" />

      <div className="container-page grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-3">
            <span
              className="grid h-11 w-11 place-items-center rounded-xl bg-brand-500 font-heading text-lg font-black text-white shadow-soft"
              aria-hidden="true"
            >
              ع
            </span>
            <span className="font-heading text-lg font-black text-white">{t.meta.siteName}</span>
          </div>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-brand-100/75">{t.footer.about}</p>
          <p className="mt-4 text-xs text-brand-200/60">{t.footer.demoNote}</p>

          <div className="mt-5 flex gap-2">
            <a
              href={store.facebook}
              target="_blank"
              rel="noreferrer noopener"
              aria-label="Facebook"
              className="grid h-10 w-10 place-items-center rounded-xl bg-white/10 text-brand-100 transition-colors hover:bg-white hover:text-brand-700"
            >
              <IconFacebook className="h-5 w-5" />
            </a>
            <a
              href={store.instagram}
              target="_blank"
              rel="noreferrer noopener"
              aria-label="Instagram"
              className="grid h-10 w-10 place-items-center rounded-xl bg-white/10 text-brand-100 transition-colors hover:bg-white hover:text-brand-700"
            >
              <IconInstagram className="h-5 w-5" />
            </a>
            <a
              href={`https://wa.me/${t.meta.phoneRaw.replace(/\s/g, "")}`}
              target="_blank"
              rel="noreferrer noopener"
              aria-label="WhatsApp"
              className="grid h-10 w-10 place-items-center rounded-xl bg-white/10 text-brand-100 transition-colors hover:bg-white hover:text-brand-700"
            >
              <IconWhatsapp className="h-5 w-5" />
            </a>
          </div>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-black uppercase tracking-wider text-white">{t.footer.quickLinks}</h3>
          <ul className="m-0 list-none space-y-2.5 p-0">
            <li><Link to="/" className="text-sm text-brand-100/75 transition-colors hover:text-white">{t.nav.home}</Link></li>
            <li><Link to="/boutique" className="text-sm text-brand-100/75 transition-colors hover:text-white">{t.nav.shop}</Link></li>
            <li><Link to="/a-propos" className="text-sm text-brand-100/75 transition-colors hover:text-white">{t.nav.about}</Link></li>
            <li><Link to="/contact" className="text-sm text-brand-100/75 transition-colors hover:text-white">{t.nav.contact}</Link></li>
            <li><Link to="/admin" className="text-sm text-brand-100/75 transition-colors hover:text-white">{t.nav.admin}</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-black uppercase tracking-wider text-white">{t.footer.categories}</h3>
          <ul className="m-0 list-none space-y-2.5 p-0">
            {categories.map((c) => (
              <li key={c.id}>
                <Link to={`/boutique?cat=${c.id}`} className="text-sm text-brand-100/75 transition-colors hover:text-white">
                  {c.name[lang]}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-black uppercase tracking-wider text-white">{t.footer.contact}</h3>
          <ul className="m-0 list-none space-y-3.5 p-0">
            <li className="flex gap-3 text-sm text-brand-100/75">
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-white/10 text-electric-300">
                <IconPin className="h-4 w-4" />
              </span>
              <span className="pt-1">{t.meta.address}</span>
            </li>
            <li className="flex gap-3 text-sm text-brand-100/75">
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-white/10 text-electric-300">
                <IconPhone className="h-4 w-4" />
              </span>
              <a href={`tel:+${t.meta.phoneRaw.replace(/\s/g, "")}`} className="pt-1 hover:text-white" dir="ltr">
                {t.meta.phone}
              </a>
            </li>
            <li className="flex gap-3 text-sm text-brand-100/75">
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-white/10 text-electric-300">
                <IconClock className="h-4 w-4" />
              </span>
              <span className="pt-1">{t.contact.hoursValue}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-page flex flex-wrap items-center justify-between gap-2 py-5 text-xs text-brand-200/70">
          <span>© {year} {t.meta.siteName}. {t.footer.rights}</span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-brand-400" aria-hidden="true" />
            <span className="h-2 w-2 rounded-full bg-electric-400" aria-hidden="true" />
            <span className="h-2 w-2 rounded-full bg-white" aria-hidden="true" />
          </span>
        </div>
      </div>
    </footer>
  );
}