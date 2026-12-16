import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useLanguage } from "../i18n/LanguageContext";
import { useStore } from "../store/StoreContext";
import { formatPrice } from "../data/catalog";
import { IconCart, IconTrash, IconCheck, IconArrowLeft, IconArrowRight } from "../components/Icons";

export default function Cart() {
  const { t, lang, isRTL } = useLanguage();
  const { lines, subtotal, count, setCartQty, removeFromCart, clearCart, createOrder } = useStore();
  const navigate = useNavigate();

  const [form, setForm] = useState({ name: "", phone: "", note: "" });
  const [errors, setErrors] = useState({});
  const [placed, setPlaced] = useState(false);

  const Arrow = isRTL ? IconArrowLeft : IconArrowRight;

  const update = (field) => (e) => {
    setForm((f) => ({ ...f, [field]: e.target.value }));
    setErrors((er) => ({ ...er, [field]: undefined }));
  };

  const submit = (e) => {
    e.preventDefault();
    const next = {};
    if (!form.name.trim()) next.name = t.contact.required;
    if (!form.phone.trim()) next.phone = t.contact.required;
    setErrors(next);
    if (Object.keys(next).length > 0 || lines.length === 0) return;

    createOrder({
      customer: form.name.trim(),
      phone: form.phone.trim(),
      note: form.note.trim(),
      total: subtotal,
      items: lines.map((l) => ({
        name: l.product.name[lang],
        qty: l.qty,
        price: l.product.price,
      })),
    });

    clearCart();
    setPlaced(true);
  };

  if (placed) {
    return (
      <section className="section">
        <div className="container-page max-w-lg text-center">
          <span className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-green-50 text-green-600">
            <IconCheck className="h-10 w-10" />
          </span>
          <h1 className="mt-6 text-2xl font-bold text-slate-900">{t.cart.orderPlaced}</h1>
          <p className="mt-3 text-sm text-slate-500">{t.cart.checkoutNote}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link to="/boutique" className="btn-primary">
              {t.cart.continueShopping}
            </Link>
            <Link to="/" className="btn-ghost">
              {t.nav.home}
            </Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <>
      <section className="relative overflow-hidden bg-circuit">
        <div className="glow-blue absolute -top-20 -start-20 h-56 w-56 rounded-full" aria-hidden="true" />
        <div className="container-page relative py-14 md:py-16">
          <p className="eyebrow text-brand-200">{t.nav.cart}</p>
          <h1 className="mt-3 text-3xl font-bold text-white md:text-4xl">{t.cart.title}</h1>
          <p className="mt-3 max-w-2xl text-base text-brand-100/80">{t.cart.lead}</p>
        </div>
      </section>

      <section className="section bg-slate-50">
        <div className="container-page">
          {lines.length === 0 ? (
            <div className="mx-auto flex max-w-md flex-col items-center gap-5 rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center">
              <span className="grid h-20 w-20 place-items-center rounded-full bg-slate-100 text-slate-400">
                <IconCart className="h-10 w-10" />
              </span>
              <p className="text-base font-bold text-slate-700">{t.cart.empty}</p>
              <Link to="/boutique" className="btn-primary">
                {t.cart.emptyCta}
              </Link>
            </div>
          ) : (
            <div className="grid gap-8 lg:grid-cols-[1.5fr_1fr]">
              {/* Lines */}
              <div className="card overflow-hidden p-0">
                <table className="w-full text-sm">
                  <thead className="bg-slate-50 text-xs font-bold uppercase tracking-wide text-slate-400">
                    <tr>
                      <th className="p-4 text-start">{t.cart.item}</th>
                      <th className="hidden p-4 text-start sm:table-cell">{t.cart.unitPrice}</th>
                      <th className="p-4 text-center">{t.cart.qty}</th>
                      <th className="p-4 text-end">{t.cart.lineTotal}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {lines.map((line) => (
                      <tr key={line.id} className="border-t border-slate-100">
                        <td className="p-4">
                          <div className="flex items-center gap-3">
                            <img
                              src={line.product.image}
                              alt={line.product.name[lang]}
                              className="h-14 w-14 shrink-0 rounded-lg object-cover"
                            />
                            <div className="min-w-0">
                              <Link
                                to={`/produit/${line.product.slug}`}
                                className="line-clamp-2 font-bold text-slate-900 hover:text-brand-700"
                              >
                                {line.product.name[lang]}
                              </Link>
                              <span className="mt-0.5 block text-xs text-slate-400">
                                {line.product.brand}
                              </span>
                            </div>
                          </div>
                        </td>

                        <td className="hidden p-4 text-slate-600 sm:table-cell">
                          {formatPrice(line.product.price)} {t.common.currency}
                        </td>

                        <td className="p-4">
                          <div className="mx-auto inline-flex items-center rounded-lg border border-slate-200">
                            <button
                              type="button"
                              onClick={() => setCartQty(line.id, line.qty - 1)}
                              className="grid h-8 w-8 place-items-center text-slate-600 hover:bg-slate-100"
                              aria-label="-"
                            >
                              −
                            </button>
                            <span className="w-9 text-center font-bold">{line.qty}</span>
                            <button
                              type="button"
                              onClick={() => setCartQty(line.id, line.qty + 1)}
                              className="grid h-8 w-8 place-items-center text-slate-600 hover:bg-slate-100"
                              aria-label="+"
                            >
                              +
                            </button>
                          </div>
                        </td>

                        <td className="p-4 text-end">
                          <div className="flex items-center justify-end gap-2">
                            <span className="font-bold text-brand-700">
                              {formatPrice(line.lineTotal)} {t.common.currency}
                            </span>
                            <button
                              type="button"
                              onClick={() => removeFromCart(line.id)}
                              className="grid h-8 w-8 place-items-center rounded-lg text-slate-400 hover:bg-red-50 hover:text-red-600"
                              aria-label={t.cart.remove}
                              title={t.cart.remove}
                            >
                              <IconTrash className="h-4 w-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Checkout */}
              <div>
                <form onSubmit={submit} noValidate className="card p-6">
                  <h2 className="text-lg font-bold text-slate-900">{t.cart.summary}</h2>

                  <div className="mt-5 space-y-2 text-sm">
                    <div className="flex items-center justify-between">
                      <span className="text-slate-500">{t.cart.subtotal}</span>
                      <span className="font-bold text-slate-900">
                        {formatPrice(subtotal)} {t.common.currency}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-slate-500">{t.cart.delivery}</span>
                      <span className="font-bold text-green-600">{t.cart.deliveryValue}</span>
                    </div>
                    <div className="flex items-center justify-between border-t border-slate-100 pt-3 text-base">
                      <span className="font-bold text-slate-900">{t.cart.total}</span>
                      <span className="font-heading text-lg font-bold text-brand-700">
                        {formatPrice(subtotal)} {t.common.currency}
                      </span>
                    </div>
                  </div>

                  <div className="mt-6 space-y-4">
                    <div>
                      <label htmlFor="cname" className="mb-1.5 block text-sm font-bold text-slate-700">
                        {t.contact.name}
                      </label>
                      <input
                        id="cname"
                        type="text"
                        value={form.name}
                        onChange={update("name")}
                        placeholder={t.contact.placeholders.name}
                        className={"field " + (errors.name ? "border-red-300" : "")}
                      />
                      {errors.name && (
                        <p className="mt-1 text-xs font-semibold text-red-600">{errors.name}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="cphone" className="mb-1.5 block text-sm font-bold text-slate-700">
                        {t.contact.phone}
                      </label>
                      <input
                        id="cphone"
                        type="tel"
                        dir="ltr"
                        value={form.phone}
                        onChange={update("phone")}
                        placeholder={t.contact.placeholders.phone}
                        className={"field " + (errors.phone ? "border-red-300" : "")}
                      />
                      {errors.phone && (
                        <p className="mt-1 text-xs font-semibold text-red-600">{errors.phone}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="cnote" className="mb-1.5 block text-sm font-bold text-slate-700">
                        {t.contact.message}
                      </label>
                      <textarea
                        id="cnote"
                        rows={3}
                        value={form.note}
                        onChange={update("note")}
                        placeholder={t.contact.placeholders.message}
                        className="field resize-y"
                      />
                    </div>
                  </div>

                  <button type="submit" className="btn-primary mt-6 w-full">
                    {t.cart.checkout}
                    <Arrow className="h-4 w-4" />
                  </button>

                  <p className="mt-3 text-center text-xs text-slate-400">{t.cart.checkoutNote}</p>
                </form>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}