import { Link } from "react-router-dom";
import { useLanguage } from "../i18n/LanguageContext";
import { useStore } from "../store/StoreContext";
import { formatPrice } from "../data/catalog";
import {
  IconArrowLeft,
  IconArrowRight,
  IconCart,
  IconStar,
  IconQuote,
} from "./Icons";

/* ---------------- Section heading ---------------- */
export function SectionTitle({ eyebrow, title, lead, center = false, dark = false }) {
  return (
    <div className={(center ? "mx-auto text-center " : "") + "max-w-2xl"}>
      {eyebrow && (
        <p className={"eyebrow " + (dark ? "text-brand-200" : "text-brand-700")}>{eyebrow}</p>
      )}
      <h2
        className={
          "mt-2 text-2xl font-bold md:text-3xl " + (dark ? "text-white" : "text-slate-900")
        }
      >
        {title}
      </h2>
      {lead && (
        <p className={"mt-3 text-base " + (dark ? "text-brand-100/80" : "text-slate-500")}>
          {lead}
        </p>
      )}
    </div>
  );
}

/* ---------------- Star rating ---------------- */
export function Stars({ value = 5, className = "h-4 w-4" }) {
  return (
    <span className="inline-flex items-center gap-0.5 text-electric-400" aria-label={`${value}/5`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <IconStar
          key={i}
          className={className + (i <= value ? " opacity-100" : " opacity-25")}
        />
      ))}
    </span>
  );
}

/* ---------------- Stock pill ---------------- */
export function StockPill({ stock }) {
  const { t } = useLanguage();
  const ok = stock > 0;
  return (
    <span
      className={
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[0.7rem] font-bold " +
        (ok ? "bg-green-50 text-green-700" : "bg-red-50 text-red-700")
      }
    >
      <span className={"h-1.5 w-1.5 rounded-full " + (ok ? "bg-green-500" : "bg-red-500")} />
      {ok ? t.common.inStock : t.common.outOfStock}
    </span>
  );
}

/* ---------------- Product card ---------------- */
export function ProductCard({ product }) {
  const { t, lang, isRTL } = useLanguage();
  const { addToCart } = useStore();
  const Arrow = isRTL ? IconArrowLeft : IconArrowRight;

  const discount =
    product.oldPrice && product.oldPrice > product.price
      ? Math.round((1 - product.price / product.oldPrice) * 100)
      : null;

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-card transition-all duration-200 hover:-translate-y-1 hover:border-brand-200 hover:shadow-lift">
      <Link to={`/produit/${product.slug}`} className="relative block overflow-hidden bg-brand-950">
        <img
          src={product.image}
          alt={product.name[lang]}
          loading="lazy"
          className="aspect-square w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-x-0 bottom-0 h-1 bar-electric" aria-hidden="true" />

        <div className="absolute top-2.5 start-2.5 flex flex-col gap-1.5">
          {discount && (
            <span className="rounded-full bg-red-500 px-2.5 py-1 text-[0.68rem] font-bold text-white shadow">
              -{discount}%
            </span>
          )}
          {product.badge === "new" && (
            <span className="rounded-full bg-electric-400 px-2.5 py-1 text-[0.68rem] font-bold text-brand-950 shadow">
              {t.common.new}
            </span>
          )}
          {product.badge === "top" && (
            <span className="rounded-full bg-brand-600 px-2.5 py-1 text-[0.68rem] font-bold text-white shadow">
              {t.common.top}
            </span>
          )}
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-4">
        <span className="text-[0.68rem] font-bold uppercase tracking-wide text-slate-400">
          {product.brand}
        </span>

        <h3 className="mt-1 line-clamp-2 text-sm font-bold leading-snug text-slate-900 transition-colors group-hover:text-brand-700">
          <Link to={`/produit/${product.slug}`}>{product.name[lang]}</Link>
        </h3>

        <div className="mt-3 flex-1" />

        <div className="flex items-end justify-between gap-2">
          <div className="flex flex-col">
            <span className="font-heading text-lg font-bold leading-none text-brand-700">
              {formatPrice(product.price)}
              <span className="ms-1 text-xs font-bold text-slate-400">{t.common.currency}</span>
            </span>
            {product.oldPrice && (
              <span className="mt-1 text-xs text-slate-400 line-through">
                {formatPrice(product.oldPrice)} {t.common.currency}
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={() => addToCart(product, 1)}
            disabled={product.stock <= 0}
            className="grid h-10 w-10 place-items-center rounded-xl bg-brand-700 text-white transition-all hover:-translate-y-0.5 hover:bg-brand-800 disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-400"
            aria-label={t.common.addToCart}
            title={t.common.addToCart}
          >
            <IconCart className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-3">
          <StockPill stock={product.stock} />
          <Link
            to={`/produit/${product.slug}`}
            className="inline-flex items-center gap-1 text-xs font-bold text-brand-700 hover:text-brand-900"
          >
            {t.common.viewProduct}
            <Arrow className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}

/* ---------------- Testimonial card ---------------- */
export function ReviewCard({ item }) {
  const { lang } = useLanguage();
  return (
    <figure className="flex h-full flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-card">
      <div className="flex items-start justify-between">
        <IconQuote className="h-6 w-6 text-brand-200" />
        <Stars value={item.rating} />
      </div>
      <blockquote className="flex-1 text-sm leading-relaxed text-slate-600">
        {item.text[lang]}
      </blockquote>
      <figcaption className="flex items-center gap-3 border-t border-slate-100 pt-4">
        <span className="grid h-10 w-10 place-items-center rounded-full bg-brand-700 text-sm font-bold text-white">
          {item.name[lang].charAt(0)}
        </span>
        <span className="flex flex-col leading-tight">
          <span className="text-sm font-bold text-slate-900">{item.name[lang]}</span>
          <span className="text-xs text-slate-400">{item.city[lang]}</span>
        </span>
      </figcaption>
    </figure>
  );
}

/* ---------------- Status pill (admin) ---------------- */
const STATUS_STYLES = {
  pending: "bg-amber-50 text-amber-700 border-amber-200",
  confirmed: "bg-brand-50 text-brand-700 border-brand-200",
  delivered: "bg-green-50 text-green-700 border-green-200",
  cancelled: "bg-red-50 text-red-700 border-red-200",
  unread: "bg-red-50 text-red-700 border-red-200",
  read: "bg-slate-100 text-slate-600 border-slate-200",
  replied: "bg-green-50 text-green-700 border-green-200",
};

export function StatusPill({ status, label }) {
  return (
    <span
      className={
        "inline-flex items-center rounded-full border px-2.5 py-1 text-[0.7rem] font-bold " +
        (STATUS_STYLES[status] ?? "bg-slate-100 text-slate-600 border-slate-200")
      }
    >
      {label ?? status}
    </span>
  );
}