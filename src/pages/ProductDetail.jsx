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
  IconWhatsapp,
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
          <p className="font-heading text-6xl font-black text-brand-200">404</p>
          <h1 className="mt-4 text-2xl font-black text-ink-900">{t.shop.noResults}</h1>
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

  const views = [
    "scale(1)",
    "scale(1.4) translate(8%, 6%)",
    "scale(1.28) translate(-10%, -8%)",
  ];

  return (
    <>
      {/* breadcrumb */}
      <div className="border-b border-ink-100 bg-white">
        <div className="container-page flex flex-wrap items-center gap-2 py-4 text-xs text-ink-400">
          <Link to="/" className="hover:text-brand-700">{t.nav.home}</Link>
          <span aria-hidden="true">/</span>
          <Link to="/boutique" className="hover:text-brand-700">{t.nav.shop}</Link>
          {category && (
            <>
              <span aria-hidden="true">/</span>
              <Link to={`/boutique?cat=${category.id}`} className="hover:text-brand-700">
                {category.name[lang]}
              </Link>
            </>
          )}
          <span aria-hidden="true">/</span>
          <span className="truncate font-bold text-ink-700">{product.name[lang]}</span>
        </div>
      </div>

      <section className="section bg-paper-2/40">
        <div className="container-page">
          <div className="grid gap-8 lg:grid-cols-[1fr_1fr]">
            {/* image + gallery */}
            <div>
              <div className="relative overflow-hidden rounded-3xl border border-ink-100 bg-white p-2 shadow-card">
                <div className="relative overflow-hidden rounded-2xl bg-paper-2/60">
                  <img
                    src={product.image}
                    alt={product.name[lang]}
                    className="aspect-square w-full object-cover transition-transform duration-500"
                    style={{ transform: views[view] }}
                  />
                  <div className="absolute start-4 top-4 flex flex-col gap-2">
                    {discount && (
                      <span className="rounded-full bg-electric-400 px-3 py-1.5 text-xs font-black text-white shadow-soft">
                        -{discount}%
                      </span>
                    )}
                    {product.badge === "new" && (
                      <span className="rounded-full bg-brand-600 px-3 py-1.5 text-xs font-black text-white shadow-soft">
                        {t.common.new}
                      </span>
                    )}
                    {product.badge === "top" && (
                      <span className="rounded-full bg-brand-700 px-3 py-1.5 text-xs font-black text-white shadow-soft">
                        {t.common.top}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-3 gap-3">
                {[0, 1, 2].map((i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setView(i)}
                    className={
                      "relative overflow-hidden rounded-2xl border-2 bg-white p-1 transition-all " +
                      (view === i ? "border-brand-500 shadow-soft" : "border-ink-100 hover:border-brand-200")
                    }
                    aria-label={t.product.share + " " + (i + 1)}
                  >
                    <img
                      src={product.image}
                      alt=""
                      className="aspect-square w-full rounded-xl object-cover"
                      style={{ transform: views[i] }}
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* details */}
            <div>
              <span className="text-[0.7rem] font-bold uppercase tracking-[0.18em] text-brand-500">
                {product.brand}
              </span>

              <h1 className="mt-2 text-2xl font-black leading-tight text-ink-900 md:text-3xl">
                {product.name[lang]}
              </h1>

              <div className="mt-3 flex flex-wrap items-center gap-3">
                <Stars value={4.8} />
                <span className="text-xs text-ink-400">{product.sku}</span>
              </div>

              <div className="mt-6 flex flex-wrap items-end gap-3">
                <span className="font-heading text-3xl font-black text-brand-700">
                  {formatPrice(product.price)}
                  <span className="ms-1.5 text-sm font-bold text-ink-400">{t.common.currency}</span>
                </span>
                {product.oldPrice && (
                  <span className="text-base text-ink-400 line-through">
                    {formatPrice(product.oldPrice)} {t.common.currency}
                  </span>
                )}
              </div>

              <div className="mt-4">
                <StockPill stock={product.stock} />
              </div>

              <p className="mt-5 text-base leading-relaxed text-ink-500">
                {product.description[lang]}
              </p>

              {/* quantity + add */}
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <div className="inline-flex items-center overflow-hidden rounded-xl border border-ink-200 bg-white">
                  <button
                    type="button"
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                    className="grid h-12 w-11 place-items-center text-lg font-bold text-ink-600 hover:bg-brand-50"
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
                    className="w-14 border-x border-ink-100 py-2.5 text-center text-sm font-black outline-none"
                    aria-label={t.product.quantity}
                  />
                  <button
                    type="button"
                    onClick={() => setQty((q) => Math.min(product.stock || 99, q + 1))}
                    className="grid h-12 w-11 place-items-center text-lg font-bold text-ink-600 hover:bg-brand-50"
                    aria-label="+"
                  >
                    +
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleAdd}
                  disabled={product.stock <= 0}
                  className="btn-primary h-12 flex-1 min-w-[200px] disabled:cursor-not-allowed disabled:bg-ink-200 disabled:text-ink-400 disabled:shadow-none"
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
                  href={`https://wa.me/${t.meta.phoneRaw.replace(/\s/g, "")}?text=${encodeURIComponent(product.name[lang])}`}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="grid h-12 w-12 place-items-center rounded-xl border border-ink-200 bg-white text-[#25D366] transition-colors hover:border-[#25D366] hover:bg-[#25D366]/10"
                  aria-label={t.common.whatsapp}
                  title={t.common.whatsapp}
                >
                  <IconWhatsapp className="h-5 w-5" />
                </a>
              </div>

              {/* assurances */}
              <ul className="m-0 mt-8 grid list-none gap-3 p-0 sm:grid-cols-2">
                <li className="flex items-center gap-3 rounded-2xl border border-ink-100 bg-white p-3.5 text-sm text-ink-600 shadow-soft">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-600">
                    <IconTruck className="h-5 w-5" />
                  </span>
                  {t.product.delivery}
                </li>
                <li className="flex items-center gap-3 rounded-2xl border border-ink-100 bg-white p-3.5 text-sm text-ink-600 shadow-soft">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-600">
                    <IconShield className="h-5 w-5" />
                  </span>
                  {t.product.warranty}
                </li>
              </ul>

              <a
                href={`tel:+${t.meta.phoneRaw.replace(/\s/g, "")}`}
                className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-brand-700 hover:text-brand-800"
              >
                <IconPhone className="h-4 w-4" />
                {t.common.call}
              </a>

              <div className="mt-5">
                <Link
                  to="/boutique"
                  className="inline-flex items-center gap-2 text-sm font-bold text-ink-500 hover:text-brand-700"
                >
                  <Back className="h-4 w-4" />
                  {t.product.back}
                </Link>
              </div>
            </div>
          </div>

          {/* specs */}
          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            <div className="card p-6 lg:col-span-2">
              <h2 className="text-lg font-black text-ink-900">{t.product.specs}</h2>
              <dl className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <div>
                  <dt className="text-[0.68rem] font-bold uppercase tracking-wide text-ink-400">
                    {t.product.brand}
                  </dt>
                  <dd className="mt-1 text-sm font-black text-ink-900">{product.brand}</dd>
                </div>
                <div>
                  <dt className="text-[0.68rem] font-bold uppercase tracking-wide text-ink-400">
                    {t.product.sku}
                  </dt>
                  <dd className="mt-1 text-sm font-black text-ink-900">{product.sku}</dd>
                </div>
                <div>
                  <dt className="text-[0.68rem] font-bold uppercase tracking-wide text-ink-400">
                    {t.admin.formCategory}
                  </dt>
                  <dd className="mt-1 text-sm font-black text-ink-900">
                    {category ? category.name[lang] : "—"}
                  </dd>
                </div>
                <div>
                  <dt className="text-[0.68rem] font-bold uppercase tracking-wide text-ink-400">
                    {t.product.availability}
                  </dt>
                  <dd className="mt-1 text-sm font-black text-ink-900">
                    {product.stock} {t.admin.stock}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="rounded-2xl bg-brand-700 p-6 text-white shadow-card">
              <p className="text-[0.7rem] font-bold uppercase tracking-[0.2em] text-brand-200">
                {t.contact.infoTitle}
              </p>
              <h3 className="mt-2 font-heading text-lg font-black text-white">{t.home.ctaTitle}</h3>
              <p className="mt-2 text-sm text-brand-100/80">{t.home.ctaLead}</p>
              <Link to="/contact" className="btn-white mt-4 w-full">
                {t.home.ctaBtn}
                <Arrow className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* related */}
          {related.length > 0 && (
            <div className="mt-14">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <h2 className="text-xl font-black text-ink-900 md:text-2xl">{t.product.related}</h2>
                <Link
                  to={`/boutique?cat=${product.category}`}
                  className="inline-flex items-center gap-2 text-sm font-bold text-brand-700 hover:text-brand-800"
                >
                  {t.home.viewAll}
                  <Arrow className="h-4 w-4" />
                </Link>
              </div>

              <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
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