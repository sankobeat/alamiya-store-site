import { useEffect, useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { useLanguage } from "../i18n/LanguageContext";
import { useStore } from "../store/StoreContext";
import {
  IconMenu, IconClose, IconGlobe, IconCart, IconSearch, IconPhone, IconPin, IconDashboard,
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
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  const submitSearch = (e) => {
    e.preventDefault();
    const term = q.trim();
    navigate(term ? `/boutique?q=${encodeURIComponent(term)}` : "/boutique");
  };

  const linkClass = ({ isActive }) =>
    "relative px-3 py-2 text-[0.8rem] font-black uppercase tracking-[0.12em] transition-colors " +
    (isActive ? "bg-ink-900 text-paper" : "text-ink-700 hover:text-brand-700");

  return (
    <header className="sticky top-0 z-50">
      <div className="bg-ink-900 text-paper">
        <div className="container-page flex h-9 items-center justify-between gap-4 text-[0.7rem]">
          <span className="hidden items-center gap-2 sm:inline-flex">
            <IconPin className="h-3.5 w-3.5 text-electric-400" />
            <span className="truncate">{t.meta.address}</span>
          </span>
          <a
            href={`tel:+${t.meta.phoneRaw.replace(/\s/g, "")}`}
            className="inline-flex items-center gap-1.5 font-black tracking-wide text-electric-400 hover:text-electric-300"
          >
            <IconPhone className="h-3.5 w-3.5" />
            <span dir="ltr">{t.meta.phone}</span>
          </a>
        </div>
      </div>

      <div className="border-b-2 border-ink-900 bg-paper">
        <div className="container-page flex h-[66px] items-center justify-between gap-3">
          <Link to="/" className="flex shrink-0 items-center gap-2.5" aria-label={t.meta.siteName}>
            <span className="grid h-10 w-10 place-items-center border-2 border-ink-900 bg-electric-400 font-heading text-lg font-black text-ink-900" aria-hidden="true">
              ع
            </span>
            <span className="flex flex-col leading-none">
              <span className="font-heading text-[0.98rem] font-black text-ink-900">{t.meta.shortName}</span>
              <span className="mt-0.5 hidden text-[0.6rem] font-bold uppercase tracking-[0.18em] text-ink-400 lg:block">
                {t.meta.category}
              </span>
            </span>
          </Link>

          <nav className="hidden items-center gap-0.5 lg:flex" aria-label={t.nav.menu}>
            {navItems.map((item) => (
              <NavLink key={item.to} to={item.to} className={linkClass} end={item.to === "/"}>
                {t.nav[item.key]}
              </NavLink>
            ))}
          </nav>

          <form onSubmit={submitSearch} className="hidden flex-1 md:flex md:max-w-[220px]" role="search">
            <div className="relative w-full">
              <IconSearch className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400" />
              <input
                type="search"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder={t.nav.search}
                className="field ps-9 py-2"
                aria-label={t.nav.search}
              />
            </div>
          </form>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleLang}
              className="inline-flex items-center gap-1.5 border-2 border-ink-900 bg-white px-2.5 py-2 text-[0.68rem] font-black uppercase tracking-wide text-ink-900 transition-colors hover:bg-electric-400"
              aria-label={otherLangLabel}
              title={otherLangLabel}
            >
              <IconGlobe className="h-4 w-4" />
              <span className="hidden sm:inline">{otherLangLabel}</span>
            </button>

            <Link
              to="/admin"
              className="hidden h-9 w-9 place-items-center border-2 border-ink-900 bg-white text-ink-900 transition-colors hover:bg-electric-400 sm:grid"
              aria-label={t.nav.admin}
              title={t.nav.admin}
            >
              <IconDashboard className="h-[18px] w-[18px]" />
            </Link>

            <button
              type="button"
              onClick={onOpenCart}
              className="relative inline-flex items-center gap-2 border-2 border-ink-900 bg-ink-900 px-3 py-2 text-[0.7rem] font-black uppercase tracking-wide text-paper transition-colors hover:bg-brand-600"
              aria-label={t.nav.cart}
            >
              <IconCart className="h-[18px] w-[18px]" />
              <span className="hidden sm:inline">{t.nav.cart}</span>
              {count > 0 && (
                <span className="absolute -top-2 -end-2 grid h-5 min-w-5 place-items-center border-2 border-ink-900 bg-electric-400 px-1 text-[0.62rem] font-black text-ink-900">
                  {count}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className="grid h-9 w-9 place-items-center border-2 border-ink-900 bg-white text-ink-900 lg:hidden"
              aria-label={open ? t.nav.close : t.nav.menu}
              aria-expanded={open}
            >
              {open ? <IconClose className="h-5 w-5" /> : <IconMenu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        <div className="container-page pb-3 md:hidden">
          <form onSubmit={submitSearch} role="search">
            <div className="relative w-full">
              <IconSearch className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400" />
              <input
                type="search"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder={t.nav.search}
                className="field ps-9 py-2"
                aria-label={t.nav.search}
              />
            </div>
          </form>
        </div>
      </div>

      {open && (
        <div className="border-b-2 border-ink-900 bg-paper lg:hidden">
          <nav className="container-page flex flex-col py-3" aria-label={t.nav.menu}>
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/"}
                className={({ isActive }) =>
                  "border-b-2 border-ink-100 px-2 py-3 text-base font-black uppercase tracking-wide " +
                  (isActive ? "text-brand-700" : "text-ink-700")
                }
              >
                {t.nav[item.key]}
              </NavLink>
            ))}
            <Link to="/admin" className="px-2 py-3 text-base font-black uppercase tracking-wide text-brand-700">
              {t.nav.admin}
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
