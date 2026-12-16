import { Link } from "react-router-dom";
import { useLanguage } from "../i18n/LanguageContext";
import { useStore } from "../store/StoreContext";
import { formatPrice } from "../data/catalog";
import { IconArrowLeft, IconArrowRight, IconCart, IconStar } from "./Icons";

/* ---------------- Section heading ---------------- */
export function SectionTitle({ eyebrow, title, lead, center = false, dark = false }) {
  return (
    <div className={(center ? "mx-auto text-center " : "") + "max-w-2xl"}>
      {eyebrow && (
        <p className={"rule-label " + (center ? "justify-center " : "") + (dark ? "text-brand-200" : "")}>
          {eyebrow}
        </p>
      )}
      <h2 className={"mt-3 text-2xl font-black md:text-4xl " + (dark ? "text-white" : "text-ink-900")}>
        {title}
      </h2>
      {lead && (
        <p className={"mt-3 text-base " + (dark ? "text-brand-100/80" : "text-ink-500")}>{lead}</p>
      )}
    </div>
  );
}

/* ---------------- Star rating ---------------- */
export function Stars({ value = 5, className = "h-3.5 w-3.5" }) {
  return (
    <span className="inline-flex items-center gap-0.5 text-electric-400" aria-label={`${value}/5`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <IconStar key={i} className={className + (i <= value ? "" : " opacity-20")} />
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
        "inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[0.62rem] font-bold uppercase tracking-wide " +
        (ok ? "bg-brand-50 text-brand-700" : "bg-ink-100 text-ink-400")
      }
    >
      <span className={"h-1.5 w-1.5 rounded-full " + (ok ? "bg-brand-500" : "bg-ink-300")} aria-hidden="true" />
      {ok ? t.common.inStock : t.common.outOfStock}
    </span>
  );
}

/* ---------------- Status pill (admin) ---------------- */
const STATUS_STYLES = {
  pending: "bg-electric-300/70 text-brand-900",
  confirmed: "bg-brand-100 text-brand-700",
  delivered: "bg-brand-600 text-white",
  cancelled: "bg-ink-100 text-ink-400",
  unread: "bg-electric-400 text-white",
  read: "bg-ink-100 text-ink-600",
  replied: "bg-brand-600 text-white",
};

export function StatusPill({ status, label }) {
  return (
    <span
      className={
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-[0.62rem] font-black uppercase tracking-wide " +
        (STATUS_STYLES[status] ?? "bg-ink-100 text-ink-600")
      }
    >
      {label ?? status}
    </span>
  );
}

/* ---------------- Product card ---------------- */
export function ProductCard({ product, index }) {
  const { t, lang, isRTL } = useLanguage();
  const { addToCart } = useStore();
  const Arrow = isRTL ? IconArrowLeft : IconArrowRight;

  const discount =
    product.oldPrice && product.oldPrice > product.price
      ? Math.round((1 - product.price / product.oldPrice) * 100)
      : null;

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-ink-100 bg-white transition-all duration-200 hover:-translate-y-1 hover:border-brand-200 hover:shadow-card">
      <div className="absolute start-3 top-3 z-10 flex flex-col items-start gap-1.5">
        {discount && (
          <span className="rounded-full bg-electric-400 px-2 py-0.5 text-[0.62rem] font-black text-white shadow-soft">
            -{discount}%
          </span>
        )}
        {product.badge === "new" && (
          <span className="rounded-full bg-brand-600 px-2 py-0.5 text-[0.62rem] font-black text-white shadow-soft">
            {t.common.new}
          </span>
        )}
        {product.badge === "top" && (
          <span className="rounded-full bg-brand-700 px-2 py-0.5 text-[0.62rem] font-black text-white shadow-soft">
            {t.common.top}
          </span>
        )}
      </div>

      <Link to={`/produit/${product.slug}`} className="block overflow-hidden bg-paper-2/60">
        <img
          src={product.image}
          alt={product.name[lang]}
          loading="lazy"
          className="aspect-square w-full object-cover transition-transform duration-500 group-hover:scale-[1.06]"
        />
      </Link>

      <div className="flex flex-1 flex-col p-4">
        <span className="text-[0.58rem] font-bold uppercase tracking-[0.18em] text-brand-500">
          {product.brand}
        </span>
        <h3 className="mt-1 line-clamp-2 text-[0.9rem] font-bold leading-snug text-ink-900">
          <Link to={`/produit/${product.slug}`} className="hover:text-brand-700">
            {product.name[lang]}
          </Link>
        </h3>

        <div className="mt-3 flex-1" />

        <div className="flex items-end justify-between gap-2 border-t border-ink-100 pt-3">
          <div className="flex flex-col">
            <span className="font-heading text-lg font-black leading-none text-brand-700">
              {formatPrice(product.price)}
              <span className="ms-1 text-[0.62rem] font-bold text-ink-400">{t.common.currency}</span>
            </span>
            {product.oldPrice && (
              <span className="mt-0.5 text-[0.66rem] text-ink-400 line-through">
                {formatPrice(product.oldPrice)} {t.common.currency}
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={() => addToCart(product, 1)}
            disabled={product.stock <= 0}
            className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-brand-600 text-white transition-colors hover:bg-brand-700 disabled:bg-ink-100 disabled:text-ink-300"
            aria-label={t.common.addToCart}
            title={t.common.addToCart}
          >
            <IconCart className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-3 flex items-center justify-between">
          <StockPill stock={product.stock} />
          <Link
            to={`/produit/${product.slug}`}
            className="inline-flex items-center gap-1 text-[0.68rem] font-bold text-ink-500 hover:text-brand-700"
          >
            {t.common.viewProduct}
            <Arrow className="h-3 w-3" />
          </Link>
        </div>
      </div>
    </article>
  );
}

/* ---------------- Review card ---------------- */
export function ReviewCard({ item }) {
  const { lang } = useLanguage();
  return (
    <figure className="flex h-full flex-col rounded-2xl border border-ink-100 bg-white p-6 shadow-soft">
      <Stars value={item.rating} />
      <blockquote className="mt-3 flex-1 text-sm leading-relaxed text-ink-600">
        “{item.text[lang]}”
      </blockquote>
      <figcaption className="mt-4 flex items-center gap-3 border-t border-ink-100 pt-4">
        <span className="grid h-10 w-10 place-items-center rounded-full bg-brand-100 text-sm font-black text-brand-700">
          {item.name[lang].charAt(0)}
        </span>
        <span className="flex flex-col leading-tight">
          <span className="text-sm font-bold text-ink-900">{item.name[lang]}</span>
          <span className="text-[0.66rem] uppercase tracking-wide text-ink-400">{item.city[lang]}</span>
        </span>
      </figcaption>
    </figure>
  );
}