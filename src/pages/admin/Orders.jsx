import { useMemo, useState } from "react";
import { useLanguage } from "../../i18n/LanguageContext";
import { useStore } from "../../store/StoreContext";
import { formatPrice } from "../../data/catalog";
import { StatusPill } from "../../components/ui";
import { useToast } from "../../components/Toast";
import { IconSearch, IconTrash, IconReceipt } from "../../components/Icons";

const STATUSES = ["pending", "confirmed", "delivered", "cancelled"];

function statusLabel(t, status) {
  return t.admin["status" + status.charAt(0).toUpperCase() + status.slice(1)];
}

export default function AdminOrders() {
  const { t, isRTL } = useLanguage();
  const { orders, setOrderStatus, deleteOrder } = useStore();
  const toast = useToast();

  const [q, setQ] = useState("");
  const [filter, setFilter] = useState("all");
  const [openId, setOpenId] = useState(null);

  const visible = useMemo(() => {
    let list = [...orders];
    if (filter !== "all") list = list.filter((o) => o.status === filter);
    if (q.trim()) {
      const term = q.trim().toLowerCase();
      list = list.filter((o) =>
        [o.id, o.customer, o.phone].filter(Boolean).some((v) => v.toLowerCase().includes(term))
      );
    }
    return list;
  }, [orders, filter, q]);

  const revenue = visible
    .filter((o) => o.status !== "cancelled")
    .reduce((sum, o) => sum + o.total, 0);

  const remove = (o) => {
    if (window.confirm(t.admin.confirmDelete)) {
      deleteOrder(o.id);
      toast.success(t.admin.toastOrderDeleted);
    }
  };

  const changeStatus = (id, status) => {
    setOrderStatus(id, status);
    toast.success(t.admin.toastOrderStatus);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">{t.admin.orders}</h1>
          <p className="mt-1 text-sm text-slate-500">
            {orders.length} {t.admin.statOrders}
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white px-5 py-3">
          <p className="text-[0.68rem] font-bold uppercase tracking-wide text-slate-400">
            {t.admin.statRevenue}
          </p>
          <p className="mt-1 font-heading text-lg font-bold text-brand-700">
            {formatPrice(revenue)} {t.common.currency}
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <div className="relative min-w-[220px] flex-1">
          <IconSearch className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder={t.admin.searchMessages}
            className="field ps-9 py-2.5"
          />
        </div>

        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setFilter("all")}
            className={
              "chip " +
              (filter === "all"
                ? "border-brand-700 bg-brand-700 text-white"
                : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50")
            }
          >
            {t.common.all}
          </button>
          {STATUSES.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setFilter(s)}
              className={
                "chip " +
                (filter === s
                  ? "border-brand-700 bg-brand-700 text-white"
                  : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50")
              }
            >
              {statusLabel(t, s)}
            </button>
          ))}
        </div>
      </div>

      {visible.length === 0 ? (
        <div className="card p-10 text-center">
          <IconReceipt className="mx-auto h-10 w-10 text-slate-300" />
          <p className="mt-4 text-sm text-slate-400">{t.admin.emptyOrders}</p>
        </div>
      ) : (
        <ul className="m-0 list-none space-y-3 p-0">
          {visible.map((o) => {
            const isOpen = openId === o.id;
            return (
              <li key={o.id} className="card overflow-hidden p-0">
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : o.id)}
                  className="flex w-full flex-wrap items-center justify-between gap-4 p-4 text-start hover:bg-slate-50"
                  aria-expanded={isOpen}
                >
                  <div className="min-w-0">
                    <p className="font-heading text-sm font-bold text-slate-900">{o.id}</p>
                    <p className="mt-0.5 text-xs text-slate-500">
                      {o.customer} — <span dir="ltr">{o.phone}</span>
                    </p>
                    <p className="mt-0.5 text-[0.68rem] text-slate-400">{o.date}</p>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="font-heading text-base font-bold text-brand-700">
                      {formatPrice(o.total)} {t.common.currency}
                    </span>
                    <StatusPill status={o.status} label={statusLabel(t, o.status)} />
                  </div>
                </button>

                {isOpen && (
                  <div className="border-t border-slate-100 p-4">
                    <div className="grid gap-5 lg:grid-cols-[1fr_260px]">
                      {/* items */}
                      <div>
                        <p className="text-xs font-bold uppercase tracking-wide text-slate-400">
                          {t.admin.items}
                        </p>
                        <ul className="m-0 mt-3 list-none space-y-2 p-0">
                          {o.items.map((it, i) => (
                            <li
                              key={i}
                              className="flex items-center justify-between gap-3 rounded-lg border border-slate-100 bg-slate-50 px-3 py-2 text-sm"
                            >
                              <span className="min-w-0 flex-1 truncate text-slate-700">
                                {it.name}
                              </span>
                              <span className="shrink-0 text-xs text-slate-400">
                                {it.qty} × {formatPrice(it.price)}
                              </span>
                              <span className="shrink-0 font-bold text-slate-900">
                                {formatPrice(it.qty * it.price)} {t.common.currency}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* actions */}
                      <div className="space-y-3">
                        <div>
                          <label
                            htmlFor={`status-${o.id}`}
                            className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-slate-400"
                          >
                            {t.admin.orderStatus}
                          </label>
                          <select
                            id={`status-${o.id}`}
                            value={o.status}
                            onChange={(e) => changeStatus(o.id, e.target.value)}
                            className="field py-2.5"
                          >
                            {STATUSES.map((s) => (
                              <option key={s} value={s}>
                                {statusLabel(t, s)}
                              </option>
                            ))}
                          </select>
                        </div>

                        <button
                          type="button"
                          onClick={() => remove(o)}
                          className="btn-ghost w-full text-red-600 hover:border-red-300 hover:bg-red-50 hover:text-red-700"
                        >
                          <IconTrash className="h-4 w-4" />
                          {t.admin.delete}
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}