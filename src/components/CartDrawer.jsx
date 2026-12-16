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
      <button
        type="button"
        className="absolute inset-0 bg-brand-900/50 backdrop-blur-sm"
        onClick={onClose}
        aria-label={t.nav.close}
      />

      <aside
        className="relative flex h-full w-full max-w-md flex-col bg-paper shadow-lift"
        role="dialog"
        aria-modal="true"
        aria-label={t.cart.title}
      >
        <div className="flex items-center justify-between border-b border-ink-100 bg-white px-5 py-4">
          <h2 className="flex items-center gap-2 text-lg font-black text-ink-900">
            <IconCart className="h-5 w-5 text-brand-600" />
            {t.cart.title}
            {count > 0 && (
              <span className="rounded-full bg-brand-50 px-2 py-0.5 text-xs font-black text-brand-700">
                {count}
              </span>
            )}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="grid h-9 w-9 place-items-center rounded-xl border border-ink-200 text-ink-600 transition-colors hover:bg-brand-50 hover:text-brand-700"
            aria-label={t.nav.close}
          >
            <IconClose className="h-4 w-4" />
          </button>
        </div>

        {lines.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 px-6 text-center">
            <span className="grid h-16 w-16 place-items-center rounded-full bg-brand-50 text-brand-400">
              <IconCart className="h-8 w-8" />
            </span>
            <p className="text-sm text-ink-500">{t.cart.empty}</p>
            <Link to="/boutique" onClick={onClose} className="btn-primary">
              {t.cart.emptyCta}
            </Link>
          </div>
        ) : (
          <>
            <ul className="m-0 flex-1 list-none space-y-3 overflow-y-auto p-4">
              {lines.map((line) => (
                <li
                  key={line.id}
                  className="flex gap-3 rounded-2xl border border-ink-100 bg-white p-3 shadow-soft"
                >
                  <img
                    src={line.product.image}
                    alt={line.product.name[lang]}
                    className="h-16 w-16 shrink-0 rounded-xl object-cover"
                  />
                  <div className="flex flex-1 flex-col">
                    <Link
                      to={`/produit/${line.product.slug}`}
                      onClick={onClose}
                      className="line-clamp-2 text-sm font-bold text-ink-900 hover:text-brand-700"
                    >
                      {line.product.name[lang]}
                    </Link>
                    <span className="mt-1 text-xs text-ink-400">
                      {formatPrice(line.product.price)} {t.common.currency}
                    </span>

                    <div className="mt-2 flex items-center justify-between">
                      <div className="inline-flex items-center overflow-hidden rounded-xl border border-ink-200">
                        <button
                          type="button"
                          onClick={() => setCartQty(line.id, line.qty - 1)}
                          className="grid h-7 w-7 place-items-center text-ink-600 hover:bg-brand-50"
                          aria-label="-"
                        >
                          −
                        </button>
                        <span className="w-8 text-center text-sm font-black">{line.qty}</span>
                        <button
                          type="button"
                          onClick={() => setCartQty(line.id, line.qty + 1)}
                          className="grid h-7 w-7 place-items-center text-ink-600 hover:bg-brand-50"
                          aria-label="+"
                        >
                          +
                        </button>
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="text-sm font-black text-brand-700">
                          {formatPrice(line.lineTotal)} {t.common.currency}
                        </span>
                        <button
                          type="button"
                          onClick={() => removeFromCart(line.id)}
                          className="grid h-7 w-7 place-items-center rounded-lg text-ink-400 transition-colors hover:bg-red-50 hover:text-red-600"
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

            <div className="border-t border-ink-100 bg-white px-5 py-4">
              <div className="flex items-center justify-between text-sm">
                <span className="text-ink-500">{t.cart.subtotal}</span>
                <span className="font-bold text-ink-900">
                  {formatPrice(subtotal)} {t.common.currency}
                </span>
              </div>
              <div className="mt-1 flex items-center justify-between text-sm">
                <span className="text-ink-500">{t.cart.delivery}</span>
                <span className="font-bold text-brand-600">{t.cart.deliveryValue}</span>
              </div>
              <div className="mt-3 flex items-center justify-between border-t border-ink-100 pt-3 text-base">
                <span className="font-black text-ink-900">{t.cart.total}</span>
                <span className="font-heading text-lg font-black text-brand-700">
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