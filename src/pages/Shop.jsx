import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { useLanguage } from "../i18n/LanguageContext";
import { useStore } from "../store/StoreContext";
import { categories, formatPrice } from "../data/catalog";
import { ProductCard, SectionTitle } from "../components/ui";
import { IconSearch, IconArrowLeft, IconArrowRight, IconClose } from "../components/Icons";

const SORTS = [
  { id: "newest", key: "sortNewest" },
  { id: "priceAsc", key: "sortPriceAsc" },
  { id: "priceDesc", key: "sortPriceDesc" },
  { id: "popular", key: "sortPopular" },
];

export default function Shop() {
  const { t, lang, isRTL } = useLanguage();
  const { products } = useStore();
  const [params, setParams] = useSearchParams();
  const [sort, setSort] = useState("newest");
  const [shown, setShown] = useState(12);
  const Arrow = isRTL ? IconArrowLeft : IconArrowRight;

  const activeCat = params.get("cat") || "all";
  const query = params.get("q") || "";

  const setCat = (id) => {
    const next = new URLSearchParams(params);
    if (id === "all") next.delete("cat");
    else next.set("cat", id);
    setParams(next, { replace: true });
  };

  const clearSearch = () => {
    const next = new URLSearchParams(params);
    next.delete("q");
    setParams(next, { replace: true });
  };

  const visible = useMemo(() => {
    let list = [...products];

    if (activeCat !== "all") list = list.filter((p) => p.category === activeCat);

    if (query.trim()) {
      const q = query.trim().toLowerCase();
      list = list.filter((p) =>
        [p.name.ar, p.name.fr, p.brand, p.sku, p.slug]
          .filter(Boolean)
          .some((v) => v.toLowerCase().includes(q))
      );
    }

    switch (sort) {
      case "priceAsc":
        list.sort((a, b) => a.price - b.price);
        break;
      case "priceDesc":
        list.sort((a, b) => b.price - a.price);
        break;
      case "popular":
        list.sort((a, b) => Number(b.featured) - Number(a.featured));
        break;
      default:
        list.sort((a, b) => b.id - a.id);
    }

    return list;
  }, [products, activeCat, query, sort]);

  useEffect(() => {
    setShown(12);
  }, [activeCat, query, sort]);

  const page = visible.slice(0, shown);

  return (
    <>
      {/* Header band */}
      <section className="relative overflow-hidden bg-circuit">
        <div className="glow-blue absolute -top-20 -start-20 h-56 w-56 rounded-full" aria-hidden="true" />
        <div className="container-page relative py-14 md:py-16">
          <p className="eyebrow text-brand-200">{t.nav.shop}</p>
          <h1 className="mt-3 text-3xl font-bold text-white md:text-4xl">{t.shop.title}</h1>
          <p className="mt-3 max-w-2xl text-base text-brand-100/80">{t.shop.lead}</p>
        </div>
      </section>

      <section className="section bg-slate-50">
        <div className="container-page grid gap-8 lg:grid-cols-[260px_1fr]">
          {/* Sidebar filters */}
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <div className="card p-5">
              <h2 className="text-sm font-bold uppercase tracking-wide text-slate-400">
                {t.shop.categoriesLabel}
              </h2>
              <ul className="m-0 mt-4 list-none space-y-1.5 p-0">
                <li>
                  <button
                    type="button"
                    onClick={() => setCat("all")}
                    className={
                      "w-full rounded-lg px-3 py-2 text-start text-sm font-bold transition-colors " +
                      (activeCat === "all"
                        ? "bg-brand-700 text-white"
                        : "text-slate-600 hover:bg-slate-100")
                    }
                  >
                    {t.common.all}
                  </button>
                </li>
                {categories.map((c) => {
                  const n = products.filter((p) => p.category === c.id).length;
                  return (
                    <li key={c.id}>
                      <button
                        type="button"
                        onClick={() => setCat(c.id)}
                        className={
                          "flex w-full items-center justify-between rounded-lg px-3 py-2 text-start text-sm font-bold transition-colors " +
                          (activeCat === c.id
                            ? "bg-brand-700 text-white"
                            : "text-slate-600 hover:bg-slate-100")
                        }
                      >
                        <span>{c.name[lang]}</span>
                        <span
                          className={
                            "rounded-full px-2 py-0.5 text-[0.68rem] " +
                            (activeCat === c.id ? "bg-white/20" : "bg-slate-100 text-slate-500")
                          }
                        >
                          {n}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>

              <div className="mt-5 border-t border-slate-100 pt-5">
                <h2 className="text-sm font-bold uppercase tracking-wide text-slate-400">
                  {t.shop.sortLabel}
                </h2>
                <select
                  value={sort}
                  onChange={(e) => setSort(e.target.value)}
                  className="field mt-3 py-2.5"
                  aria-label={t.shop.sortLabel}
                >
                  {SORTS.map((s) => (
                    <option key={s.id} value={s.id}>
                      {t.shop[s.key]}
                    </option>
                  ))}
                </select>
              </div>

              <Link
                to="/contact"
                className="btn-primary mt-5 w-full"
              >
                {t.home.ctaBtn}
              </Link>
            </div>
          </aside>

          {/* Results */}
          <div>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-sm font-bold text-slate-600">
                {visible.length} {t.shop.results}
              </p>

              {query.trim() && (
                <button
                  type="button"
                  onClick={clearSearch}
                  className="chip border-brand-200 bg-brand-50 text-brand-700 hover:bg-brand-100"
                >
                  <IconSearch className="h-3.5 w-3.5" />
                  <span className="max-w-[16rem] truncate">{query}</span>
                  <IconClose className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            {visible.length === 0 ? (
              <div className="mt-10 flex flex-col items-center gap-4 rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center">
                <span className="grid h-16 w-16 place-items-center rounded-full bg-slate-100 text-slate-400">
                  <IconSearch className="h-8 w-8" />
                </span>
                <p className="text-sm text-slate-500">{t.shop.noResults}</p>
                <button
                  type="button"
                  onClick={() => {
                    setCat("all");
                    clearSearch();
                  }}
                  className="btn-ghost"
                >
                  {t.shop.clearFilters}
                </button>
              </div>
            ) : (
              <>
                <div className="mt-6 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                  {page.map((p) => (
                    <ProductCard key={p.id} product={p} />
                  ))}
                </div>

                {shown < visible.length && (
                  <div className="mt-10 text-center">
                    <button
                      type="button"
                      onClick={() => setShown((n) => n + 12)}
                      className="btn-ghost"
                    >
                      {t.home.viewAll} ({visible.length - shown})
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </section>
    </>
  );
}