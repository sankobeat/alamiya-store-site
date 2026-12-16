import { Link } from "react-router-dom";
import { useLanguage } from "../../i18n/LanguageContext";
import { useStore } from "../../store/StoreContext";
import { formatPrice } from "../../data/catalog";
import { StatusPill } from "../../components/ui";
import {
  IconBox,
  IconMessage,
  IconReceipt,
  IconTrending,
  IconArrowLeft,
  IconArrowRight,
} from "../../components/Icons";

export default function Dashboard() {
  const { t, isRTL } = useLanguage();
  const { products, messages, orders } = useStore();
  const Arrow = isRTL ? IconArrowLeft : IconArrowRight;

  const revenue = orders
    .filter((o) => o.status !== "cancelled")
    .reduce((sum, o) => sum + o.total, 0);

  const stats = [
    { icon: IconBox, value: products.length, label: t.admin.statProducts, tone: "bg-brand-50 text-brand-600" },
    { icon: IconMessage, value: messages.length, label: t.admin.statMessages, tone: "bg-electric-400/15 text-electric-500" },
    { icon: IconReceipt, value: orders.length, label: t.admin.statOrders, tone: "bg-emerald-50 text-emerald-600" },
    {
      icon: IconTrending,
      value: formatPrice(revenue),
      label: t.admin.statRevenue,
      tone: "bg-brand-600 text-white",
    },
  ];

  const recentMessages = messages.slice(0, 4);
  const recentOrders = orders.slice(0, 4);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="band-ink overflow-hidden rounded-2xl p-7 text-white shadow-card">
        <span className="stripes mb-4 block h-1.5 w-24" aria-hidden="true" />
        <h1 className="text-2xl font-black text-white">{t.admin.welcome}</h1>
        <p className="mt-2 max-w-xl text-sm text-brand-100/85">{t.admin.welcomeSub}</p>
      </div>

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s, i) => {
          const Icon = s.icon;
          return (
            <div key={i} className="card flex items-center gap-4 p-5 transition-transform hover:-translate-y-0.5">
              <span className={"grid h-12 w-12 shrink-0 place-items-center rounded-xl shadow-soft " + s.tone}>
                <Icon className="h-6 w-6" />
              </span>
              <div>
                <p className="font-heading text-xl font-black leading-none text-ink-900">
                  {s.value}
                </p>
                <p className="mt-1.5 text-xs font-semibold text-ink-400">{s.label}</p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Recent messages */}
        <section className="card p-6">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-base font-bold text-slate-900">{t.admin.recentMessages}</h2>
            <Link
              to="/admin/messages"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-700 hover:text-brand-900"
            >
              {t.admin.viewAll}
              <Arrow className="h-3.5 w-3.5" />
            </Link>
          </div>

          {recentMessages.length === 0 ? (
            <p className="mt-6 text-sm text-slate-400">{t.admin.emptyMessages}</p>
          ) : (
            <ul className="m-0 mt-4 list-none space-y-3 p-0">
              {recentMessages.map((m) => (
                <li
                  key={m.id}
                  className="flex items-start gap-3 rounded-xl border border-slate-100 bg-slate-50 p-3"
                >
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-brand-700 text-xs font-bold text-white">
                    {m.name.charAt(0)}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-sm font-bold text-slate-900">{m.name}</span>
                      <StatusPill status={m.status} label={t.admin[m.status]} />
                    </div>
                    <p className="mt-0.5 truncate text-xs text-slate-500">{m.subject}</p>
                    <p className="mt-1 line-clamp-2 text-xs text-slate-400">{m.message}</p>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>

        {/* Recent orders */}
        <section className="card p-6">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-base font-bold text-slate-900">{t.admin.recentOrders}</h2>
            <Link
              to="/admin/commandes"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-700 hover:text-brand-900"
            >
              {t.admin.viewAll}
              <Arrow className="h-3.5 w-3.5" />
            </Link>
          </div>

          {recentOrders.length === 0 ? (
            <p className="mt-6 text-sm text-slate-400">{t.admin.emptyOrders}</p>
          ) : (
            <ul className="m-0 mt-4 list-none space-y-3 p-0">
              {recentOrders.map((o) => (
                <li
                  key={o.id}
                  className="flex items-center justify-between gap-3 rounded-xl border border-slate-100 bg-slate-50 p-3"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-slate-900">{o.customer}</p>
                    <p className="mt-0.5 text-xs text-slate-400">
                      {o.id} — {o.date}
                    </p>
                  </div>
                  <div className="flex flex-col items-end gap-1.5">
                    <span className="text-sm font-bold text-brand-700">
                      {formatPrice(o.total)} {t.common.currency}
                    </span>
                    <StatusPill status={o.status} label={t.admin["status" + o.status.charAt(0).toUpperCase() + o.status.slice(1)]} />
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}