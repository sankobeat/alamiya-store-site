import { useEffect } from "react";
import { Link } from "react-router-dom";
import { useLanguage } from "../i18n/LanguageContext";
import { useStore } from "../store/StoreContext";
import { formatPrice } from "../data/catalog";
import { IconClose, IconCart, IconTrash, IconArrowRight, IconArrowLeft } from "./Icons";

export default function CartDrawer({ open, onClose }) {
  const { t, lang, isRTL } = useLanguage();
  const { lines, subtotal, count, setCartQty, removeFromCart } = useStore();
  const Arrow = isRTL ? IconArrowLeft : IconArrowRight;

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    if (open) window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[60] flex justify-end">
      {/* overlay */}
      <button
        type="button"
        className="absolute inset-0 bg-brand-950/50 backdrop-blur-sm"
        onClick={onClose}
        aria-label={t.nav.close}
      />

      <aside
        className="relative flex h-full w-full max-w-md flex-col bg-white shadow-lift"
        role="dialog"
        aria-modal="true"
        aria-label={t.cart.title}
      >
        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
          <h2 className="flex items-center gap-2 text-lg font-bold text-slate-900">
            <IconCart className="h-5 w-5 text-brand-700" />
            {t.cart.title}
            {count > 0 && (
              <span className="rounded-full bg-brand-50 px-2 py-0.5 text-xs font-bold text-brand-700">
                {count}
              </span>
            )}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="grid h-9 w-9 place-items-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50"
            aria-label={t.nav.close}
          >
            <IconClose className="h-4 w-4" />
          </button>
        </div>

        {lines.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 px-6 text-center">
            <span className="grid h-16 w-16 place-items-center rounded-full bg-slate-100 text-slate-400">
              <IconCart className="h-8 w-8" />
            </span>
            <p className="text-sm text-slate-500">{t.cart.empty}</p>
            <Link to="/boutique" onClick={onClose} className="btn-primary">
              {t.cart.emptyCta}
            </Link>
          </div>
        ) : (
          <>
            <ul className="flex-1 space-y-3 overflow-y-auto px-5 py-4">
              {lines.map((line) => (
                <li
                  key={line.id}
                  className="flex gap-3 rounded-xl border border-slate-200 p-3"
                >
                  <img
                    src={line.product.image}
                    alt={line.product.name[lang]}
                    className="h-16 w-16 shrink-0 rounded-lg object-cover"
                  />
                  <div className="flex flex-1 flex-col">
                    <Link
                      to={`/produit/${line.product.slug}`}
                      onClick={onClose}
                      className="line-clamp-2 text-sm font-bold text-slate-900 hover:text-brand-700"
                    >
                      {line.product.name[lang]}
                    </Link>
                    <span className="mt-1 text-xs text-slate-400">
                      {formatPrice(line.product.price)} {t.common.currency}
                    </span>

                    <div className="mt-2 flex items-center justify-between">
                      <div className="inline-flex items-center rounded-lg border border-slate-200">
                        <button
                          type="button"
                          onClick={() => setCartQty(line.id, line.qty - 1)}
                          className="grid h-7 w-7 place-items-center text-slate-600 hover:bg-slate-100"
                          aria-label="-"
                        >
                          −
                        </button>
                        <span className="w-8 text-center text-sm font-bold">{line.qty}</span>
                        <button
                          type="button"
                          onClick={() => setCartQty(line.id, line.qty + 1)}
                          className="grid h-7 w-7 place-items-center text-slate-600 hover:bg-slate-100"
                          aria-label="+"
                        >
                          +
                        </button>
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="text-sm font-bold text-brand-700">
                          {formatPrice(line.lineTotal)} {t.common.currency}
                        </span>
                        <button
                          type="button"
                          onClick={() => removeFromCart(line.id)}
                          className="grid h-7 w-7 place-items-center rounded-lg text-slate-400 hover:bg-red-50 hover:text-red-600"
                          aria-label={t.cart.remove}
                          title={t.cart.remove}
                        >
                          <IconTrash className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <div className="border-t border-slate-200 px-5 py-4">
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-500">{t.cart.subtotal}</span>
                <span className="font-bold text-slate-900">
                  {formatPrice(subtotal)} {t.common.currency}
                </span>
              </div>
              <div className="mt-1 flex items-center justify-between text-sm">
                <span className="text-slate-500">{t.cart.delivery}</span>
                <span className="font-bold text-green-600">{t.cart.deliveryValue}</span>
              </div>
              <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-3 text-base">
                <span className="font-bold text-slate-900">{t.cart.total}</span>
                <span className="font-heading text-lg font-bold text-brand-700">
                  {formatPrice(subtotal)} {t.common.currency}
                </span>
              </div>

              <Link to="/panier" onClick={onClose} className="btn-primary mt-4 w-full">
                {t.cart.checkout}
                <Arrow className="h-4 w-4" />
              </Link>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}