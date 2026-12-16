import { useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { useLanguage } from "../i18n/LanguageContext";
import { useStore } from "../store/StoreContext";
import { useToast } from "./Toast";
import {
  IconDashboard,
  IconBox,
  IconMessage,
  IconReceipt,
  IconSettings,
  IconLogout,
  IconArrowRight,
  IconArrowLeft,
  IconGlobe,
  IconUser,
} from "./Icons";

const AUTH_KEY = "alamiya-admin";

/* Demo credentials — displayed on the login screen. */
export const DEMO_EMAIL = "admin@alamiya.dz";
export const DEMO_PASSWORD = "alamiya";

export default function AdminLayout() {
  const { t, otherLangLabel, toggleLang, isRTL } = useLanguage();
  const { messages, orders } = useStore();
  const toast = useToast();
  const location = useLocation();

  const [authed, setAuthed] = useState(() => {
    try {
      return window.localStorage.getItem(AUTH_KEY) === "1";
    } catch {
      return false;
    }
  });

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");

  const login = (e) => {
    e.preventDefault();
    const okEmail = email.trim().toLowerCase() === DEMO_EMAIL;
    const okPass = password === DEMO_PASSWORD;
    if (!okEmail || !okPass) {
      setLoginError(t.admin.wrongCreds);
      toast.error(t.admin.wrongCreds);
      return;
    }
    try {
      window.localStorage.setItem(AUTH_KEY, "1");
    } catch {
      /* noop */
    }
    setLoginError("");
    setAuthed(true);
    toast.success(t.admin.loggedIn);
  };

  const fillDemo = () => {
    setEmail(DEMO_EMAIL);
    setPassword(DEMO_PASSWORD);
    setLoginError("");
  };

  const logout = () => {
    try {
      window.localStorage.removeItem(AUTH_KEY);
    } catch {
      /* noop */
    }
    setAuthed(false);
    toast.info(t.admin.loggedOut);
  };

  const unread = messages.filter((m) => m.status === "unread").length;
  const pending = orders.filter((o) => o.status === "pending").length;

  const Arrow = isRTL ? IconArrowLeft : IconArrowRight;

  if (!authed) {
    return (
      <section className="flex min-h-[70vh] items-center justify-center bg-circuit px-5 py-16">
        <form onSubmit={login} className="w-full max-w-sm rounded-2xl border border-white/10 bg-white p-8 shadow-lift">
          <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-brand-700 text-electric-400">
            <IconUser className="h-7 w-7" />
          </span>
          <h1 className="mt-5 text-center text-xl font-bold text-slate-900">{t.admin.loginTitle}</h1>
          <p className="mt-2 text-center text-xs text-slate-500">{t.admin.loginSub}</p>

          {/* demo credentials card */}
          <div className="mt-5 rounded-xl border border-brand-200 bg-brand-50 p-4">
            <p className="text-[0.68rem] font-bold uppercase tracking-widest text-brand-700">
              {t.admin.demoCreds}
            </p>
            <dl className="mt-2 space-y-1 text-xs" dir="ltr">
              <div className="flex items-center justify-between gap-3">
                <dt className="text-slate-500">Email</dt>
                <dd className="font-mono font-bold text-brand-800">{DEMO_EMAIL}</dd>
              </div>
              <div className="flex items-center justify-between gap-3">
                <dt className="text-slate-500">Password</dt>
                <dd className="font-mono font-bold text-brand-800">{DEMO_PASSWORD}</dd>
              </div>
            </dl>
            <button
              type="button"
              onClick={fillDemo}
              className="mt-3 w-full rounded-lg border border-brand-300 bg-white px-3 py-2 text-xs font-bold text-brand-700 transition-colors hover:bg-brand-100"
            >
              {t.admin.loginBtn} →
            </button>
          </div>

          {loginError && (
            <p className="mt-4 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs font-bold text-red-700">
              {loginError}
            </p>
          )}

          <div className="mt-5 space-y-4">
            <div>
              <label htmlFor="aemail" className="mb-1.5 block text-sm font-bold text-slate-700">
                {t.admin.loginEmail}
              </label>
              <input
                id="aemail"
                type="email"
                dir="ltr"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="field"
              />
            </div>
            <div>
              <label htmlFor="apass" className="mb-1.5 block text-sm font-bold text-slate-700">
                {t.admin.loginPassword}
              </label>
              <input
                id="apass"
                type="password"
                dir="ltr"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="field"
              />
            </div>
          </div>

          <button type="submit" className="btn-primary mt-6 w-full">
            {t.admin.loginBtn}
            <Arrow className="h-4 w-4" />
          </button>

          <Link
            to="/"
            className="mt-4 block text-center text-xs font-bold text-slate-400 hover:text-brand-700"
          >
            {t.admin.backToStore}
          </Link>
        </form>
      </section>
    );
  }

  const navItems = [
    { to: "/admin", key: "dashboard", icon: IconDashboard, end: true },
    { to: "/admin/produits", key: "products", icon: IconBox },
    { to: "/admin/messages", key: "messages", icon: IconMessage, badge: unread },
    { to: "/admin/commandes", key: "orders", icon: IconReceipt, badge: pending },
    { to: "/admin/parametres", key: "settings", icon: IconSettings },
  ];

  return (
    <div className="min-h-[80vh] bg-slate-50">
      <div className="container-page py-8">
        <div className="grid gap-6 lg:grid-cols-[248px_1fr]">
          {/* Sidebar */}
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-card">
              <div className="border-b border-slate-100 bg-brand-950 px-5 py-4">
                <p className="text-[0.68rem] font-bold uppercase tracking-widest text-brand-300">
                  {t.meta.shortName}
                </p>
                <p className="mt-1 font-heading text-base font-bold text-white">{t.admin.title}</p>
              </div>

              <nav className="p-2">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      end={item.end}
                      className={({ isActive }) =>
                        "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-bold transition-colors " +
                        (isActive
                          ? "bg-brand-50 text-brand-700"
                          : "text-slate-600 hover:bg-slate-50")
                      }
                    >
                      <Icon className="h-[18px] w-[18px]" />
                      <span className="flex-1">{t.admin[item.key]}</span>
                      {item.badge > 0 && (
                        <span className="grid h-5 min-w-5 place-items-center rounded-full bg-red-500 px-1 text-[0.65rem] font-bold text-white">
                          {item.badge}
                        </span>
                      )}
                    </NavLink>
                  );
                })}
              </nav>

              <div className="border-t border-slate-100 p-2">
                <Link
                  to="/"
                  className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-bold text-slate-600 hover:bg-slate-50"
                >
                  <IconArrowLeft className="h-4 w-4" />
                  {t.admin.backToStore}
                </Link>
                <button
                  type="button"
                  onClick={toggleLang}
                  className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-bold text-slate-600 hover:bg-slate-50"
                >
                  <IconGlobe className="h-4 w-4" />
                  {otherLangLabel}
                </button>
                <button
                  type="button"
                  onClick={logout}
                  className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-bold text-red-600 hover:bg-red-50"
                >
                  <IconLogout className="h-4 w-4" />
                  {t.admin.logout}
                </button>
              </div>
            </div>

            <p className="mt-4 px-2 text-[0.68rem] leading-relaxed text-slate-400">
              {t.admin.demoNote}
            </p>
          </aside>

          {/* Content */}
          <main key={location.pathname} className="animate-fade-up">
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  );
}