import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { useLanguage } from "../i18n/LanguageContext";
import { useStore } from "../store/StoreContext";
import { categories } from "../data/catalog";
import { ProductCard } from "../components/ui";
import { IconSearch, IconClose, IconArrowLeft, IconArrowRight, IconLayers } from "../components/Icons";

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
  const [brandsFilter, setBrandsFilter] = useState([]);
  const Arrow = isRTL ? IconArrowLeft : IconArrowRight;

  const activeCat = params.get("cat") || "all";
  const query = params.get("q") || "";

  const setCat = (id) => {
    const next = new URLSearchParams(params);
    if (id === "all") next.delete("cat");
    else next.set("cat", id);
    setParams(next, { replace: true });
  };

  const setQuery = (value) => {
    const next = new URLSearchParams(params);
    if (value) next.set("q", value);
    else next.delete("q");
    setParams(next, { replace: true });
  };

  const toggleBrand = (name) =>
    setBrandsFilter((list) =>
      list.includes(name) ? list.filter((b) => b !== name) : [...list, name]
    );

  const allBrands = useMemo(() => {
    const set = new Set(products.map((p) => p.brand).filter(Boolean));
    return [...set].sort();
  }, [products]);

  const visible = useMemo(() => {
    let list = [...products];

    if (activeCat !== "all") list = list.filter((p) => p.category === activeCat);
    if (brandsFilter.length > 0) list = list.filter((p) => brandsFilter.includes(p.brand));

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
  }, [products, activeCat, brandsFilter, query, sort]);

  useEffect(() => {
    setShown(12);
  }, [activeCat, query, sort, brandsFilter]);

  const page = visible.slice(0, shown);
  const activeCatObj = categories.find((c) => c.id === activeCat);
  const hasFilters = activeCat !== "all" || brandsFilter.length > 0 || query.trim();

  return (
    <>
      {/* Header band */}
      <section className="grain border-b border-ink-100">
        <div className="container-page py-8 md:py-10">
          <nav className="flex flex-wrap items-center gap-2 text-xs text-ink-400" aria-label="breadcrumb">
            <Link to="/" className="hover:text-brand-700">{t.nav.home}</Link>
            <span aria-hidden="true">/</span>
            {activeCatObj ? (
              <>
                <Link to="/boutique" className="hover:text-brand-700">{t.nav.shop}</Link>
                <span aria-hidden="true">/</span>
                <span className="font-bold text-ink-700">{activeCatObj.name[lang]}</span>
              </>
            ) : (
              <span className="font-bold text-ink-700">{t.nav.shop}</span>
            )}
          </nav>

          <h1 className="mt-3 text-2xl font-black text-ink-900 md:text-4xl">
            {activeCatObj ? activeCatObj.name[lang] : t.shop.title}
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-ink-500 md:text-base">{t.shop.lead}</p>
        </div>
      </section>

      <section className="section bg-paper-2/40">
        <div className="container-page grid gap-6 lg:grid-cols-[260px_1fr]">
          {/* Sidebar filters */}
          <aside className="lg:sticky lg:top-32 lg:self-start">
            <div className="space-y-4">
              {/* search */}
              <div className="card p-4">
                <label htmlFor="shop-search" className="mb-2 block text-[0.7rem] font-bold uppercase tracking-wide text-ink-400">
                  {t.nav.search}
                </label>
                <div className="relative">
                  <IconSearch className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400" />
                  <input
                    id="shop-search"
                    type="search"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder={t.nav.search}
                    className="w-full rounded-xl border border-ink-200 bg-white py-2.5 ps-9 pe-3 text-sm outline-none placeholder:text-ink-300 focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
                  />
                </div>
              </div>

              {/* categories */}
              <div className="card p-4">
                <h2 className="text-[0.7rem] font-bold uppercase tracking-wide text-ink-400">
                  {t.shop.categoriesLabel}
                </h2>
                <ul className="m-0 mt-3 list-none space-y-1 p-0">
                  <li>
                    <button
                      type="button"
                      onClick={() => setCat("all")}
                      className={
                        "flex w-full items-center justify-between gap-2 rounded-xl px-3 py-2 text-start text-sm font-bold transition-colors " +
                        (activeCat === "all"
                          ? "bg-brand-600 text-white"
                          : "text-ink-600 hover:bg-brand-50 hover:text-brand-700")
                      }
                    >
                      <span className="inline-flex items-center gap-2">
                        <IconLayers className="h-4 w-4 opacity-70" />
                        {t.common.all}
                      </span>
                      <span className={"rounded-full px-2 py-0.5 text-[0.66rem] " + (activeCat === "all" ? "bg-white/20" : "bg-ink-100 text-ink-500")}>
                        {products.length}
                      </span>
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
                            "flex w-full items-center justify-between gap-2 rounded-xl px-3 py-2 text-start text-sm font-bold transition-colors " +
                            (activeCat === c.id
                              ? "bg-brand-600 text-white"
                              : "text-ink-600 hover:bg-brand-50 hover:text-brand-700")
                          }
                        >
                          <span>{c.name[lang]}</span>
                          <span className={"rounded-full px-2 py-0.5 text-[0.66rem] " + (activeCat === c.id ? "bg-white/20" : "bg-ink-100 text-ink-500")}>
                            {n}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>

              {/* brands */}
              <div className="card p-4">
                <h2 className="text-[0.7rem] font-bold uppercase tracking-wide text-ink-400">
                  {t.product.brand}
                </h2>
                <ul className="m-0 mt-3 list-none space-y-1.5 p-0">
                  {allBrands.map((b) => (
                    <li key={b}>
                      <label className="flex cursor-pointer items-center gap-2.5 rounded-lg px-2 py-1.5 text-sm text-ink-600 transition-colors hover:bg-brand-50">
                        <input
                          type="checkbox"
                          checked={brandsFilter.includes(b)}
                          onChange={() => toggleBrand(b)}
                          className="h-4 w-4 rounded border-ink-300 accent-brand-600"
                        />
                        <span className="font-semibold">{b}</span>
                      </label>
                    </li>
                  ))}
                </ul>
              </div>

              <Link to="/contact" className="btn-primary w-full">
                {t.home.ctaBtn}
              </Link>
            </div>
          </aside>

          {/* Results */}
          <div>
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-ink-100 bg-white px-4 py-3 shadow-soft">
              <p className="text-sm font-bold text-ink-600">
                <span className="text-brand-700">{visible.length}</span> {t.shop.results}
              </p>

              <div className="flex flex-wrap items-center gap-2">
                {hasFilters && (
                  <button
                    type="button"
                    onClick={() => {
                      setCat("all");
                      setQuery("");
                      setBrandsFilter([]);
                    }}
                    className="chip border-electric-400/40 bg-electric-400/10 text-electric-500"
                  >
                    <IconClose className="h-3.5 w-3.5" />
                    {t.shop.clearFilters}
                  </button>
                )}

                <label className="sr-only" htmlFor="shop-sort">{t.shop.sortLabel}</label>
                <select
                  id="shop-sort"
                  value={sort}
                  onChange={(e) => setSort(e.target.value)}
                  className="rounded-xl border border-ink-200 bg-white px-3 py-2 text-xs font-bold text-ink-700 outline-none focus:border-brand-500"
                >
                  {SORTS.map((s) => (
                    <option key={s.id} value={s.id}>
                      {t.shop[s.key]}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {visible.length === 0 ? (
              <div className="mt-6 flex flex-col items-center gap-4 rounded-2xl border border-dashed border-ink-200 bg-white p-12 text-center">
                <span className="grid h-16 w-16 place-items-center rounded-full bg-brand-50 text-brand-500">
                  <IconSearch className="h-8 w-8" />
                </span>
                <p className="text-sm text-ink-500">{t.shop.noResults}</p>
                <button
                  type="button"
                  onClick={() => {
                    setCat("all");
                    setQuery("");
                    setBrandsFilter([]);
                  }}
                  className="btn-ghost"
                >
                  {t.shop.clearFilters}
                </button>
              </div>
            ) : (
              <>
                <div className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                  {page.map((p) => (
                    <ProductCard key={p.id} product={p} />
                  ))}
                </div>

                {shown < visible.length && (
                  <div className="mt-8 text-center">
                    <button
                      type="button"
                      onClick={() => setShown((n) => n + 12)}
                      className="btn-ghost"
                    >
                      {t.home.viewAll} ({visible.length - shown})
                      <Arrow className="h-4 w-4" />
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