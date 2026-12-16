import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useLanguage } from "../i18n/LanguageContext";
import { useStore } from "../store/StoreContext";
import { formatPrice, categories } from "../data/catalog";
import { ProductCard, Stars, StockPill } from "../components/ui";
import {
  IconArrowLeft,
  IconArrowRight,
  IconCart,
  IconCheck,
  IconShield,
  IconTruck,
  IconPhone,
} from "../components/Icons";

export default function ProductDetail() {
  const { slug } = useParams();
  const { t, lang, isRTL } = useLanguage();
  const { products, addToCart } = useStore();
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const [view, setView] = useState(0);
  const Arrow = isRTL ? IconArrowLeft : IconArrowRight;
  const Back = isRTL ? IconArrowRight : IconArrowLeft;

  const product = products.find((p) => p.slug === slug);

  if (!product) {
    return (
      <section className="section">
        <div className="container-page text-center">
          <p className="font-heading text-6xl font-bold text-brand-200">404</p>
          <h1 className="mt-4 text-2xl font-bold text-slate-900">{t.shop.noResults}</h1>
          <Link to="/boutique" className="btn-primary mt-6">
            {t.product.back}
          </Link>
        </div>
      </section>
    );
  }

  const category = categories.find((c) => c.id === product.category);
  const related = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const discount =
    product.oldPrice && product.oldPrice > product.price
      ? Math.round((1 - product.price / product.oldPrice) * 100)
      : null;

  const handleAdd = () => {
    addToCart(product, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  return (
    <>
      {/* breadcrumb */}
      <div className="border-b border-slate-200 bg-white">
        <div className="container-page flex items-center gap-2 py-4 text-xs text-slate-400">
          <Link to="/" className="hover:text-brand-700">{t.nav.home}</Link>
          <span>/</span>
          <Link to="/boutique" className="hover:text-brand-700">{t.nav.shop}</Link>
          {category && (
            <>
              <span>/</span>
              <Link to={`/boutique?cat=${category.id}`} className="hover:text-brand-700">
                {category.name[lang]}
              </Link>
            </>
          )}
          <span>/</span>
          <span className="truncate font-bold text-slate-600">{product.name[lang]}</span>
        </div>
      </div>

      <section className="section bg-slate-50">
        <div className="container-page">
          <div className="grid gap-10 lg:grid-cols-2">
            {/* image + gallery */}
            <div>
              <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-brand-950 shadow-lift">
                <img
                  src={product.image}
                  alt={product.name[lang]}
                  className="aspect-square w-full object-cover transition-transform duration-500"
                  style={{
                    transform:
                      view === 0
                        ? "scale(1)"
                        : view === 1
                        ? "scale(1.45) translate(8%, 6%)"
                        : "scale(1.3) translate(-10%, -8%)",
                  }}
                />
                <div className="absolute inset-x-0 bottom-0 h-1.5 bar-electric" aria-hidden="true" />
                <div className="absolute top-4 start-4 flex flex-col gap-2">
                {discount && (
                  <span className="rounded-full bg-red-500 px-3 py-1.5 text-xs font-bold text-white shadow">
                    -{discount}%
                  </span>
                )}
                {product.badge === "new" && (
                  <span className="rounded-full bg-electric-400 px-3 py-1.5 text-xs font-bold text-brand-950 shadow">
                    {t.common.new}
                  </span>
                )}
                  {product.badge === "top" && (
                    <span className="rounded-full bg-brand-600 px-3 py-1.5 text-xs font-bold text-white shadow">
                      {t.common.top}
                    </span>
                  )}
                </div>
              </div>

              {/* thumbnails */}
              <div className="mt-4 grid grid-cols-3 gap-3">
                {[0, 1, 2].map((i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setView(i)}
                    className={
                      "relative overflow-hidden rounded-xl border-2 bg-brand-950 transition-all " +
                      (view === i
                        ? "border-brand-600 ring-2 ring-brand-200"
                        : "border-slate-200 hover:border-brand-300")
                    }
                    aria-label={t.product.share + " " + (i + 1)}
                  >
                    <img
                      src={product.image}
                      alt=""
                      className="aspect-square w-full object-cover"
                      style={{
                        transform:
                          i === 0
                            ? "scale(1)"
                            : i === 1
                            ? "scale(1.45) translate(8%, 6%)"
                            : "scale(1.3) translate(-10%, -8%)",
                      }}
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* details */}
            <div>
              <span className="text-xs font-bold uppercase tracking-wide text-brand-600">
                {product.brand}
              </span>

              <h1 className="mt-2 text-2xl font-bold leading-tight text-slate-900 md:text-3xl">
                {product.name[lang]}
              </h1>

              <div className="mt-3 flex flex-wrap items-center gap-3">
                <Stars value={4.8} />
                <span className="text-xs text-slate-400">{product.sku}</span>
              </div>

              <div className="mt-6 flex flex-wrap items-end gap-3">
                <span className="font-heading text-3xl font-bold text-brand-700">
                  {formatPrice(product.price)}
                  <span className="ms-1.5 text-sm font-bold text-slate-400">
                    {t.common.currency}
                  </span>
                </span>
                {product.oldPrice && (
                  <span className="text-base text-slate-400 line-through">
                    {formatPrice(product.oldPrice)} {t.common.currency}
                  </span>
                )}
              </div>

              <div className="mt-4">
                <StockPill stock={product.stock} />
              </div>

              <p className="mt-5 text-base leading-relaxed text-slate-600">
                {product.description[lang]}
              </p>

              {/* quantity + add */}
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <div className="inline-flex items-center rounded-xl border border-slate-200 bg-white">
                  <button
                    type="button"
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                    className="grid h-11 w-11 place-items-center text-lg font-bold text-slate-600 hover:bg-slate-100"
                    aria-label="-"
                  >
                    −
                  </button>
                  <input
                    type="number"
                    min="1"
                    max={product.stock}
                    value={qty}
                    onChange={(e) =>
                      setQty(Math.max(1, Math.min(product.stock || 1, Number(e.target.value) || 1)))
                    }
                    className="w-14 border-x border-slate-200 py-2.5 text-center text-sm font-bold outline-none"
                    aria-label={t.product.quantity}
                  />
                  <button
                    type="button"
                    onClick={() => setQty((q) => Math.min(product.stock || 99, q + 1))}
                    className="grid h-11 w-11 place-items-center text-lg font-bold text-slate-600 hover:bg-slate-100"
                    aria-label="+"
                  >
                    +
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleAdd}
                  disabled={product.stock <= 0}
                  className="btn-primary flex-1 min-w-[200px] disabled:cursor-not-allowed disabled:bg-slate-300"
                >
                  {added ? (
                    <>
                      <IconCheck className="h-4 w-4" />
                      {t.common.added}
                    </>
                  ) : (
                    <>
                      <IconCart className="h-4 w-4" />
                      {t.common.addToCart}
                    </>
                  )}
                </button>

                <a
                  href={`tel:+${t.meta.phoneRaw.replace(/\s/g, "")}`}
                  className="btn-ghost"
                  title={t.common.call}
                >
                  <IconPhone className="h-4 w-4" />
                </a>
              </div>

              {/* assurances */}
              <ul className="m-0 mt-8 grid list-none gap-3 p-0 sm:grid-cols-2">
                <li className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-3 text-sm text-slate-600">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-brand-50 text-brand-700">
                    <IconTruck className="h-4 w-4" />
                  </span>
                  {t.product.delivery}
                </li>
                <li className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-3 text-sm text-slate-600">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-brand-50 text-brand-700">
                    <IconShield className="h-4 w-4" />
                  </span>
                  {t.product.warranty}
                </li>
              </ul>

              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  to="/boutique"
                  className="inline-flex items-center gap-2 text-sm font-bold text-brand-700 hover:text-brand-900"
                >
                  <Back className="h-4 w-4" />
                  {t.product.back}
                </Link>
              </div>
            </div>
          </div>

          {/* specs */}
          <div className="card mt-12 p-6">
            <h2 className="text-lg font-bold text-slate-900">{t.product.specs}</h2>
            <dl className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div>
                <dt className="text-xs font-bold uppercase tracking-wide text-slate-400">
                  {t.product.brand}
                </dt>
                <dd className="mt-1 text-sm font-bold text-slate-800">{product.brand}</dd>
              </div>
              <div>
                <dt className="text-xs font-bold uppercase tracking-wide text-slate-400">
                  {t.product.sku}
                </dt>
                <dd className="mt-1 text-sm font-bold text-slate-800">{product.sku}</dd>
              </div>
              <div>
                <dt className="text-xs font-bold uppercase tracking-wide text-slate-400">
                  {t.admin.formCategory}
                </dt>
                <dd className="mt-1 text-sm font-bold text-slate-800">
                  {category ? category.name[lang] : "—"}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-bold uppercase tracking-wide text-slate-400">
                  {t.product.availability}
                </dt>
                <dd className="mt-1 text-sm font-bold text-slate-800">
                  {product.stock} {t.admin.stock}
                </dd>
              </div>
            </dl>
          </div>

          {/* related */}
          {related.length > 0 && (
            <div className="mt-14">
              <div className="flex items-end justify-between gap-4">
                <h2 className="text-xl font-bold text-slate-900 md:text-2xl">
                  {t.product.related}
                </h2>
                <Link
                  to={`/boutique?cat=${product.category}`}
                  className="inline-flex items-center gap-2 text-sm font-bold text-brand-700 hover:text-brand-900"
                >
                  {t.home.viewAll}
                  <Arrow className="h-4 w-4" />
                </Link>
              </div>

              <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {related.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}