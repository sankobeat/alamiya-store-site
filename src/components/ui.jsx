import { Link } from "react-router-dom";
import { useLanguage } from "../i18n/LanguageContext";
import { useStore } from "../store/StoreContext";
import { formatPrice } from "../data/catalog";
import { IconArrowLeft, IconArrowRight, IconCart, IconStar } from "./Icons";

/* ---------------- Section heading (catalogue-label style) ---------------- */
export function SectionTitle({ eyebrow, title, lead, center = false, dark = false }) {
  return (
    <div className={(center ? "mx-auto text-center " : "") + "max-w-2xl"}>
      {eyebrow && (
        <p className={"rule-label " + (center ? "justify-center " : "") + (dark ? "text-paper/60" : "")}>
          {eyebrow}
        </p>
      )}
      <h2 className={"mt-3 text-2xl font-black md:text-4xl " + (dark ? "text-paper" : "text-ink-900")}>
        {title}
      </h2>
      {lead && (
        <p className={"mt-3 text-base " + (dark ? "text-paper/70" : "text-ink-500")}>{lead}</p>
      )}
    </div>
  );
}

/* ---------------- Star rating ---------------- */
export function Stars({ value = 5, className = "h-3.5 w-3.5" }) {
  return (
    <span className="inline-flex items-center gap-0.5 text-electric-500" aria-label={`${value}/5`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <IconStar key={i} className={className + (i <= value ? "" : " opacity-25")} />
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
        "inline-flex items-center border-2 px-2 py-0.5 text-[0.62rem] font-bold uppercase tracking-wide " +
        (ok ? "border-ink-900 bg-white text-ink-900" : "border-ink-300 bg-ink-100 text-ink-400")
      }
    >
      {ok ? t.common.inStock : t.common.outOfStock}
    </span>
  );
}

/* ---------------- Status pill (admin) ---------------- */
const STATUS_STYLES = {
  pending: "bg-electric-300 text-ink-900 border-ink-900",
  confirmed: "bg-brand-100 text-brand-800 border-ink-900",
  delivered: "bg-brand-600 text-white border-ink-900",
  cancelled: "bg-ink-100 text-ink-400 border-ink-300",
  unread: "bg-brand-600 text-white border-ink-900",
  read: "bg-white text-ink-600 border-ink-900",
  replied: "bg-electric-400 text-ink-900 border-ink-900",
};

export function StatusPill({ status, label }) {
  return (
    <span
      className={
        "inline-flex items-center border-2 px-2 py-0.5 text-[0.62rem] font-black uppercase tracking-wide " +
        (STATUS_STYLES[status] ?? "bg-white text-ink-600 border-ink-900")
      }
    >
      {label ?? status}
    </span>
  );
}

/* ---------------- Product slip (catalogue card) ---------------- */
export function ProductCard({ product, index }) {
  const { t, lang, isRTL } = useLanguage();
  const { addToCart } = useStore();
  const Arrow = isRTL ? IconArrowLeft : IconArrowRight;

  const discount =
    product.oldPrice && product.oldPrice > product.price
      ? Math.round((1 - product.price / product.oldPrice) * 100)
      : null;

  return (
    <article className="group flex h-full flex-col border-2 border-ink-900 bg-white transition-shadow duration-150 hover:shadow-slip-sm">
      <div className="flex items-center justify-between border-b-2 border-ink-900 px-3 py-1.5">
        <span className="font-mono text-[0.6rem] font-bold uppercase tracking-widest text-ink-400">
          {index !== undefined ? String(index + 1).padStart(3, "0") : product.sku}
        </span>
        <span className="flex items-center gap-1">
          {discount && (
            <span className="bg-brand-600 px-1.5 py-0.5 text-[0.6rem] font-black text-white">
              -{discount}%
            </span>
          )}
          {product.badge === "new" && (
            <span className="bg-electric-400 px-1.5 py-0.5 text-[0.6rem] font-black text-ink-900">
              {t.common.new}
            </span>
          )}
          {product.badge === "top" && (
            <span className="bg-ink-900 px-1.5 py-0.5 text-[0.6rem] font-black text-paper">
              {t.common.top}
            </span>
          )}
        </span>
      </div>

      <Link to={`/produit/${product.slug}`} className="relative block overflow-hidden bg-paper-2">
        <img
          src={product.image}
          alt={product.name[lang]}
          loading="lazy"
          className="aspect-square w-full object-cover mix-blend-multiply transition-transform duration-500 group-hover:scale-[1.06]"
        />
      </Link>

      <div className="flex flex-1 flex-col p-4">
        <span className="text-[0.58rem] font-bold uppercase tracking-[0.2em] text-brand-700">
          {product.brand}
        </span>
        <h3 className="mt-1 line-clamp-2 text-[0.9rem] font-bold leading-snug text-ink-900">
          <Link to={`/produit/${product.slug}`} className="hover:underline">
            {product.name[lang]}
          </Link>
        </h3>

        <div className="mt-3 flex-1" />

        <div className="flex items-end justify-between gap-2 border-t-2 border-dashed border-ink-200 pt-3">
          <div className="flex flex-col">
            <span className="font-heading text-lg font-black leading-none text-ink-900">
              {formatPrice(product.price)}
              <span className="ms-1 text-[0.64rem] font-bold text-ink-400">{t.common.currency}</span>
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
            className="grid h-9 w-9 place-items-center border-2 border-ink-900 bg-ink-900 text-paper transition-transform hover:-translate-y-0.5 disabled:border-ink-200 disabled:bg-ink-100 disabled:text-ink-300"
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
            className="inline-flex items-center gap-1 text-[0.68rem] font-bold uppercase tracking-wide text-ink-900 hover:text-brand-700"
          >
            {t.common.viewProduct}
            <Arrow className="h-3 w-3" />
          </Link>
        </div>
      </div>
    </article>
  );
}

/* ---------------- Review (typed note style) ---------------- */
export function ReviewCard({ item }) {
  const { lang } = useLanguage();
  return (
    <figure className="flex h-full flex-col border-2 border-ink-900 bg-white p-6">
      <Stars value={item.rating} />
      <blockquote className="mt-3 flex-1 text-sm leading-relaxed text-ink-700">
        “{item.text[lang]}”
      </blockquote>
      <figcaption className="mt-4 flex items-center gap-3 border-t-2 border-dashed border-ink-200 pt-4">
        <span className="grid h-9 w-9 place-items-center bg-ink-900 text-xs font-black text-paper">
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
