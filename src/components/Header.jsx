import { useEffect, useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { useLanguage } from "../i18n/LanguageContext";
import { useStore } from "../store/StoreContext";
import {
  IconMenu,
  IconClose,
  IconGlobe,
  IconCart,
  IconSearch,
  IconPhone,
  IconPin,
  IconFacebook,
  IconDashboard,
} from "./Icons";

const navItems = [
  { to: "/", key: "home" },
  { to: "/boutique", key: "shop" },
  { to: "/a-propos", key: "about" },
  { to: "/contact", key: "contact" },
];

export default function Header({ onOpenCart }) {
  const { t, otherLangLabel, toggleLang } = useLanguage();
  const { count } = useStore();
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => setOpen(false), [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const submitSearch = (e) => {
    e.preventDefault();
    const term = q.trim();
    navigate(term ? `/boutique?q=${encodeURIComponent(term)}` : "/boutique");
  };

  const linkClass = ({ isActive }) =>
    "relative rounded-lg px-3 py-2 text-sm font-bold transition-colors " +
    (isActive ? "text-brand-700" : "text-slate-600 hover:text-brand-700");

  return (
    <header className="sticky top-0 z-50">
      {/* Top utility bar */}
      <div className="bg-brand-950 text-brand-100">
        <div className="container-page flex h-9 items-center justify-between gap-4 text-[0.72rem]">
          <div className="hidden items-center gap-5 sm:flex">
            <span className="inline-flex items-center gap-1.5">
              <IconPin className="h-3.5 w-3.5 text-brand-300" />
              {t.meta.address}
            </span>
          </div>
          <div className="flex items-center gap-4">
            <a
              href={`tel:+${t.meta.phoneRaw.replace(/\s/g, "")}`}
              className="inline-flex items-center gap-1.5 font-bold text-electric-400 hover:text-electric-300"
            >
              <IconPhone className="h-3.5 w-3.5" />
              <span dir="ltr">{t.meta.phone}</span>
            </a>
          </div>
        </div>
      </div>

      <div className="border-b border-slate-200 bg-white/95 backdrop-blur-md">
        <div className="container-page flex h-[70px] items-center justify-between gap-4">
          {/* Brand */}
          <Link to="/" className="flex shrink-0 items-center gap-3" aria-label={t.meta.siteName}>
            <span
              className="grid h-11 w-11 place-items-center rounded-xl bg-brand-700 shadow-card"
              aria-hidden="true"
            >
              <svg viewBox="0 0 24 24" className="h-6 w-6 text-electric-400" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M13 2L4 14h7l-1 8 9-12h-7l1-8Z" />
              </svg>
            </span>
            <span className="flex flex-col leading-none">
              <span className="font-heading text-[1rem] font-bold text-slate-900">
                {t.meta.shortName}
              </span>
              <span className="mt-1 hidden text-[0.66rem] font-semibold text-slate-400 lg:block">
                {t.meta.tagline}
              </span>
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden items-center gap-1 lg:flex" aria-label={t.nav.menu}>
            {navItems.map((item) => (
              <NavLink key={item.to} to={item.to} className={linkClass} end={item.to === "/"}>
                {t.nav[item.key]}
              </NavLink>
            ))}
          </nav>

          {/* Search (desktop) */}
          <form onSubmit={submitSearch} className="hidden flex-1 md:flex md:max-w-xs" role="search">
            <div className="relative w-full">
              <IconSearch className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="search"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder={t.nav.search}
                className="field ps-9 py-2.5"
                aria-label={t.nav.search}
              />
            </div>
          </form>

          <div className="flex items-center gap-2">
            {/* Language */}
            <button
              type="button"
              onClick={toggleLang}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-2.5 py-2 text-xs font-bold text-slate-700 transition-colors hover:border-brand-300 hover:bg-brand-50 hover:text-brand-700"
              aria-label={otherLangLabel}
              title={otherLangLabel}
            >
              <IconGlobe className="h-4 w-4" />
              <span className="hidden sm:inline">{otherLangLabel}</span>
            </button>

            {/* Admin link */}
            <Link
              to="/admin"
              className="hidden h-10 w-10 place-items-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:border-brand-300 hover:bg-brand-50 hover:text-brand-700 sm:grid"
              aria-label={t.nav.admin}
              title={t.nav.admin}
            >
              <IconDashboard className="h-[18px] w-[18px]" />
            </Link>

            {/* Cart */}
            <button
              type="button"
              onClick={onOpenCart}
              className="relative inline-flex items-center gap-2 rounded-lg bg-brand-700 px-3.5 py-2.5 text-xs font-bold text-white transition-colors hover:bg-brand-800"
              aria-label={t.nav.cart}
            >
              <IconCart className="h-[18px] w-[18px]" />
              <span className="hidden sm:inline">{t.nav.cart}</span>
              {count > 0 && (
                <span className="absolute -top-1.5 -end-1.5 grid h-5 min-w-5 place-items-center rounded-full bg-electric-400 px-1 text-[0.65rem] font-bold text-brand-950">
                  {count}
                </span>
              )}
            </button>

            {/* Mobile menu */}
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className="grid h-10 w-10 place-items-center rounded-lg border border-slate-200 text-slate-700 lg:hidden"
              aria-label={open ? t.nav.close : t.nav.menu}
              aria-expanded={open}
            >
              {open ? <IconClose className="h-5 w-5" /> : <IconMenu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile search */}
        <div className="container-page pb-3 md:hidden">
          <form onSubmit={submitSearch} role="search">
            <div className="relative w-full">
              <IconSearch className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="search"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder={t.nav.search}
                className="field ps-9 py-2.5"
                aria-label={t.nav.search}
              />
            </div>
          </form>
        </div>
      </div>

      {/* Mobile drawer */}
      {open && (
        <div className="border-b border-slate-200 bg-white shadow-lift lg:hidden">
          <nav className="container-page flex flex-col gap-1 py-4" aria-label={t.nav.menu}>
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/"}
                className={({ isActive }) =>
                  "rounded-lg px-4 py-3 text-base font-bold transition-colors " +
                  (isActive ? "bg-brand-50 text-brand-700" : "text-slate-700 hover:bg-slate-50")
                }
              >
                {t.nav[item.key]}
              </NavLink>
            ))}
            <Link
              to="/admin"
              className="rounded-lg px-4 py-3 text-base font-bold text-brand-700 hover:bg-brand-50"
            >
              {t.nav.admin}
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}