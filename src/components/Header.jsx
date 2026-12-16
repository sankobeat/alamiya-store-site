import { useEffect, useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { useLanguage } from "../i18n/LanguageContext";
import { useStore } from "../store/StoreContext";
import { categories, formatPrice } from "../data/catalog";
import {
  IconMenu, IconClose, IconGlobe, IconCart, IconSearch, IconPhone, IconPin,
  IconDashboard, IconClock, IconTruck, IconWhatsapp, IconTag,
} from "./Icons";

const navItems = [
  { to: "/", key: "home" },
  { to: "/boutique", key: "shop" },
  { to: "/a-propos", key: "about" },
  { to: "/contact", key: "contact" },
];

export default function Header({ onOpenCart }) {
  const { t, lang, otherLangLabel, toggleLang } = useLanguage();
  const { count, subtotal } = useStore();
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => setOpen(false), [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  const submitSearch = (e) => {
    e.preventDefault();
    const term = q.trim();
    navigate(term ? `/boutique?q=${encodeURIComponent(term)}` : "/boutique");
  };

  const linkClass = ({ isActive }) =>
    "relative px-3 py-2 text-[0.8rem] font-bold uppercase tracking-[0.1em] transition-colors " +
    (isActive ? "text-brand-700" : "text-ink-600 hover:text-brand-600");

  return (
    <header className="sticky top-0 z-50">
      {/* Top utility bar */}
      <div className="hidden bg-brand-700 text-white sm:block">
        <div className="container-page flex h-9 items-center justify-between gap-4 text-[0.7rem]">
          <div className="flex items-center gap-5">
            <span className="inline-flex items-center gap-1.5 text-brand-100">
              <IconPin className="h-3.5 w-3.5 text-electric-300" />
              <span className="max-w-[220px] truncate">{t.meta.address}</span>
            </span>
            <span className="hidden items-center gap-1.5 text-brand-100 md:inline-flex">
              <IconClock className="h-3.5 w-3.5 text-electric-300" />
              <span>{t.contact.hoursValue}</span>
            </span>
          </div>
          <div className="flex items-center gap-4">
            <span className="hidden items-center gap-1.5 text-brand-100 md:inline-flex">
              <IconTruck className="h-3.5 w-3.5 text-electric-300" />
              {t.product.delivery}
            </span>
            <a
              href={`https://wa.me/${t.meta.phoneRaw.replace(/\s/g, "")}`}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-1.5 text-brand-100 hover:text-white"
            >
              <IconWhatsapp className="h-3.5 w-3.5 text-electric-300" />
              {t.common.whatsapp}
            </a>
            <a
              href={`tel:+${t.meta.phoneRaw.replace(/\s/g, "")}`}
              className="inline-flex items-center gap-1.5 font-bold text-white hover:text-electric-300"
            >
              <IconPhone className="h-3.5 w-3.5" />
              <span dir="ltr">{t.meta.phone}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main bar */}
      <div className="border-b border-ink-100 bg-white shadow-soft">
        <div className="container-page flex h-[74px] items-center gap-4">
          <Link to="/" className="flex shrink-0 items-center gap-2.5" aria-label={t.meta.siteName}>
            <span
              className="grid h-11 w-11 place-items-center rounded-xl bg-brand-600 font-heading text-xl font-black text-white shadow-soft"
              aria-hidden="true"
            >
              ع
            </span>
            <span className="flex flex-col leading-none">
              <span className="font-heading text-[1.05rem] font-black text-ink-900">{t.meta.shortName}</span>
              <span className="mt-1 hidden text-[0.58rem] font-bold uppercase tracking-[0.16em] text-brand-500 xl:block">
                {t.meta.category}
              </span>
            </span>
          </Link>

          <form onSubmit={submitSearch} className="hidden flex-1 md:block" role="search">
            <div className="relative mx-auto w-full max-w-2xl">
              <IconSearch className="pointer-events-none absolute start-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400" />
              <input
                type="search"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder={t.nav.search}
                className="w-full rounded-full border border-ink-200 bg-paper-2/60 py-2.5 ps-11 pe-4 text-sm text-ink-800 outline-none transition-colors placeholder:text-ink-400 focus:border-brand-400 focus:bg-white focus:ring-2 focus:ring-brand-100"
                aria-label={t.nav.search}
              />
            </div>
          </form>

          <div className="ms-auto flex items-center gap-2">
            <button
              type="button"
              onClick={toggleLang}
              className="inline-flex items-center gap-1.5 rounded-xl border border-ink-200 bg-white px-2.5 py-2 text-[0.68rem] font-black uppercase tracking-wide text-ink-700 transition-colors hover:border-brand-300 hover:bg-brand-50 hover:text-brand-700"
              aria-label={otherLangLabel}
              title={otherLangLabel}
            >
              <IconGlobe className="h-4 w-4" />
              <span className="hidden sm:inline">{otherLangLabel}</span>
            </button>

            <Link
              to="/admin"
              className="hidden h-10 w-10 place-items-center rounded-xl border border-ink-200 bg-white text-ink-700 transition-colors hover:border-brand-300 hover:bg-brand-50 hover:text-brand-700 sm:grid"
              aria-label={t.nav.admin}
              title={t.nav.admin}
            >
              <IconDashboard className="h-[18px] w-[18px]" />
            </Link>

            <button
              type="button"
              onClick={onOpenCart}
              className="relative inline-flex items-center gap-2.5 rounded-xl bg-brand-600 px-3.5 py-2.5 text-white shadow-soft transition-colors hover:bg-brand-700"
              aria-label={t.nav.cart}
            >
              <span className="relative">
                <IconCart className="h-[18px] w-[18px]" />
                {count > 0 && (
                  <span className="absolute -top-2 -end-2.5 grid h-4 min-w-4 place-items-center rounded-full bg-electric-400 px-1 text-[0.6rem] font-black text-white">
                    {count}
                  </span>
                )}
              </span>
              <span className="hidden flex-col items-start leading-none sm:flex">
                <span className="text-[0.58rem] font-bold uppercase tracking-wider text-brand-100">
                  {t.nav.cart}
                </span>
                <span className="mt-0.5 text-[0.78rem] font-black" dir="ltr">
                  {formatPrice(subtotal)} {t.common.currency}
                </span>
              </span>
            </button>

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className="grid h-10 w-10 place-items-center rounded-xl border border-ink-200 bg-white text-ink-700 lg:hidden"
              aria-label={open ? t.nav.close : t.nav.menu}
              aria-expanded={open}
            >
              {open ? <IconClose className="h-5 w-5" /> : <IconMenu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Category nav row */}
      <div className="hidden border-b border-ink-100 bg-white lg:block">
        <div className="container-page flex h-12 items-center gap-1">
          <nav className="flex items-center gap-0.5" aria-label={t.nav.menu}>
            {navItems.map((item) => (
              <NavLink key={item.to} to={item.to} className={linkClass} end={item.to === "/"}>
                {t.nav[item.key]}
              </NavLink>
            ))}
          </nav>

          <span className="mx-2 h-5 w-px bg-ink-100" aria-hidden="true" />

          <nav className="no-scrollbar flex flex-1 items-center gap-0.5 overflow-x-auto" aria-label={t.shop.categoriesLabel}>
            {categories.map((c) => (
              <Link
                key={c.id}
                to={`/boutique?cat=${c.id}`}
                className="whitespace-nowrap rounded-lg px-3 py-1.5 text-[0.78rem] font-bold text-ink-600 transition-colors hover:bg-brand-50 hover:text-brand-700"
              >
                {c.name[lang]}
              </Link>
            ))}
          </nav>

          <Link
            to="/boutique"
            className="ms-2 inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-electric-400/15 px-3 py-1.5 text-[0.76rem] font-black text-electric-500 transition-colors hover:bg-electric-400 hover:text-white"
          >
            <IconTag className="h-3.5 w-3.5" />
            {t.common.sale}
          </Link>
        </div>
      </div>

      {/* Mobile search */}
      <div className="border-b border-ink-100 bg-white px-4 pb-3 pt-1 md:hidden">
        <form onSubmit={submitSearch} role="search">
          <div className="relative w-full">
            <IconSearch className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400" />
            <input
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder={t.nav.search}
              className="w-full rounded-full border border-ink-200 bg-paper-2/60 py-2.5 ps-9 pe-4 text-sm outline-none placeholder:text-ink-400 focus:border-brand-400 focus:bg-white"
              aria-label={t.nav.search}
            />
          </div>
        </form>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="border-b border-ink-100 bg-white shadow-card lg:hidden">
          <nav className="container-page flex flex-col py-3" aria-label={t.nav.menu}>
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/"}
                className={({ isActive }) =>
                  "border-b border-ink-100 px-2 py-3 text-base font-bold uppercase tracking-wide " +
                  (isActive ? "text-brand-700" : "text-ink-700")
                }
              >
                {t.nav[item.key]}
              </NavLink>
            ))}
            <p className="mt-3 px-2 text-[0.66rem] font-bold uppercase tracking-widest text-ink-400">
              {t.shop.categoriesLabel}
            </p>
            <div className="mt-2 flex flex-wrap gap-2 px-2">
              {categories.map((c) => (
                <Link
                  key={c.id}
                  to={`/boutique?cat=${c.id}`}
                  className="rounded-full border border-ink-200 px-3 py-1.5 text-xs font-bold text-ink-600"
                >
                  {c.name[lang]}
                </Link>
              ))}
            </div>
            <Link to="/admin" className="mt-4 px-2 py-3 text-base font-black uppercase tracking-wide text-brand-700">
              {t.nav.admin}
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}