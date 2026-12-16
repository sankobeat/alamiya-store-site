import { useMemo, useState } from "react";
import { useLanguage } from "../../i18n/LanguageContext";
import { useStore } from "../../store/StoreContext";
import { categories, formatPrice } from "../../data/catalog";
import { StatusPill } from "../../components/ui";
import { useToast } from "../../components/Toast";
import {
  IconPlus,
  IconEdit,
  IconTrash,
  IconClose,
  IconSearch,
  IconCheck,
} from "../../components/Icons";

const BLANK = {
  id: null,
  name: { ar: "", fr: "" },
  description: { ar: "", fr: "" },
  category: "electric",
  price: "",
  oldPrice: "",
  stock: "",
  brand: "",
  sku: "",
  image: "/products/_placeholder.svg",
  featured: false,
  badge: "",
};

export default function AdminProducts() {
  const { t, lang } = useLanguage();
  const { products, saveProduct, deleteProduct } = useStore();
  const toast = useToast();

  const [q, setQ] = useState("");
  const [cat, setCat] = useState("all");
  const [editing, setEditing] = useState(null);

  const visible = useMemo(() => {
    let list = [...products];
    if (cat !== "all") list = list.filter((p) => p.category === cat);
    if (q.trim()) {
      const term = q.trim().toLowerCase();
      list = list.filter((p) =>
        [p.name.ar, p.name.fr, p.brand, p.sku]
          .filter(Boolean)
          .some((v) => v.toLowerCase().includes(term))
      );
    }
    return list;
  }, [products, cat, q]);

  const openNew = () => setEditing({ ...BLANK });
  const openEdit = (p) =>
    setEditing({
      ...p,
      price: String(p.price),
      oldPrice: p.oldPrice ? String(p.oldPrice) : "",
      stock: String(p.stock),
      badge: p.badge ?? "",
    });

  const save = (e) => {
    e.preventDefault();
    if (!editing.name.ar.trim() && !editing.name.fr.trim()) return;

    const isEdit = Boolean(editing.id);
    saveProduct({
      ...editing,
      price: Number(editing.price) || 0,
      oldPrice: editing.oldPrice ? Number(editing.oldPrice) : null,
      stock: Number(editing.stock) || 0,
      badge: editing.badge || null,
    });
    setEditing(null);
    toast.success(isEdit ? t.admin.toastUpdated : t.admin.toastAdded);
  };

  const remove = (p) => {
    if (window.confirm(t.admin.confirmDelete)) {
      deleteProduct(p.id);
      toast.success(t.admin.toastDeleted);
    }
  };

  const setField = (field, value) =>
    setEditing((ed) => ({ ...ed, [field]: value }));

  const setLocalized = (field, loc, value) =>
    setEditing((ed) => ({ ...ed, [field]: { ...ed[field], [loc]: value } }));

  return (
    <div className="space-y-6">
      {/* header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">{t.admin.products}</h1>
          <p className="mt-1 text-sm text-slate-500">
            {products.length} {t.admin.statProducts}
          </p>
        </div>
        <button type="button" onClick={openNew} className="btn-primary">
          <IconPlus className="h-4 w-4" />
          {t.admin.addProduct}
        </button>
      </div>

      {/* filters */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="relative min-w-[220px] flex-1">
          <IconSearch className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder={t.admin.searchProducts}
            className="field ps-9 py-2.5"
          />
        </div>

        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setCat("all")}
            className={
              "chip " +
              (cat === "all"
                ? "border-brand-700 bg-brand-700 text-white"
                : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50")
            }
          >
            {t.common.all}
          </button>
          {categories.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setCat(c.id)}
              className={
                "chip " +
                (cat === c.id
                  ? "border-brand-700 bg-brand-700 text-white"
                  : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50")
              }
            >
              {c.name[lang]}
            </button>
          ))}
        </div>
      </div>

      {/* table */}
      <div className="card overflow-hidden p-0">
        {visible.length === 0 ? (
          <p className="p-10 text-center text-sm text-slate-400">{t.admin.emptyProducts}</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-slate-50 text-xs font-bold uppercase tracking-wide text-slate-400">
                <tr>
                  <th className="p-4 text-start">{t.admin.formName}</th>
                  <th className="hidden p-4 text-start md:table-cell">{t.admin.formCategory}</th>
                  <th className="p-4 text-end">{t.admin.formPrice}</th>
                  <th className="hidden p-4 text-center sm:table-cell">{t.admin.stock}</th>
                  <th className="p-4 text-end">—</th>
                </tr>
              </thead>
              <tbody>
                {visible.map((p) => (
                  <tr key={p.id} className="border-t border-slate-100 hover:bg-slate-50/60">
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={p.image}
                          alt={p.name[lang]}
                          className="h-12 w-12 shrink-0 rounded-lg object-cover"
                        />
                        <div className="min-w-0">
                          <p className="line-clamp-2 font-bold text-slate-900">{p.name[lang]}</p>
                          <p className="mt-0.5 text-xs text-slate-400">{p.brand}</p>
                        </div>
                      </div>
                    </td>

                    <td className="hidden p-4 md:table-cell">
                      <StatusPill
                        status="read"
                        label={categories.find((c) => c.id === p.category)?.name[lang] ?? p.category}
                      />
                    </td>

                    <td className="p-4 text-end font-bold text-brand-700">
                      {formatPrice(p.price)} {t.common.currency}
                    </td>

                    <td className="hidden p-4 text-center sm:table-cell">
                      <span
                        className={
                          "font-bold " + (p.stock > 0 ? "text-green-600" : "text-red-600")
                        }
                      >
                        {p.stock}
                      </span>
                    </td>

                    <td className="p-4">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          type="button"
                          onClick={() => openEdit(p)}
                          className="grid h-9 w-9 place-items-center rounded-lg border border-slate-200 text-slate-500 hover:border-brand-300 hover:bg-brand-50 hover:text-brand-700"
                          aria-label={t.admin.edit}
                          title={t.admin.edit}
                        >
                          <IconEdit className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => remove(p)}
                          className="grid h-9 w-9 place-items-center rounded-lg border border-slate-200 text-slate-500 hover:border-red-300 hover:bg-red-50 hover:text-red-600"
                          aria-label={t.admin.delete}
                          title={t.admin.delete}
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
        )}
      </div>

      {/* modal */}
      {editing && (
        <div className="fixed inset-0 z-[70] flex items-start justify-center overflow-y-auto bg-brand-950/60 p-4 backdrop-blur-sm">
          <form
            onSubmit={save}
            className="my-8 w-full max-w-2xl rounded-2xl bg-white shadow-lift"
          >
            <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
              <h2 className="text-lg font-bold text-slate-900">
                {editing.id ? t.admin.editProduct : t.admin.newProduct}
              </h2>
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="grid h-9 w-9 place-items-center rounded-lg border border-slate-200 text-slate-500 hover:bg-slate-50"
                aria-label={t.admin.cancel}
              >
                <IconClose className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-5 px-6 py-6">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-sm font-bold text-slate-700">
                    {t.admin.formName} (AR)
                  </label>
                  <input
                    type="text"
                    value={editing.name.ar}
                    onChange={(e) => setLocalized("name", "ar", e.target.value)}
                    className="field"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-sm font-bold text-slate-700">
                    {t.admin.formNameFr}
                  </label>
                  <input
                    type="text"
                    dir="ltr"
                    value={editing.name.fr}
                    onChange={(e) => setLocalized("name", "fr", e.target.value)}
                    className="field"
                  />
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-3">
                <div>
                  <label className="mb-1.5 block text-sm font-bold text-slate-700">
                    {t.admin.formCategory}
                  </label>
                  <select
                    value={editing.category}
                    onChange={(e) => setField("category", e.target.value)}
                    className="field"
                  >
                    {categories.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name[lang]}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-bold text-slate-700">
                    {t.admin.formPrice}
                  </label>
                  <input
                    type="number"
                    min="0"
                    value={editing.price}
                    onChange={(e) => setField("price", e.target.value)}
                    className="field"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-bold text-slate-700">
                    {t.admin.stock}
                  </label>
                  <input
                    type="number"
                    min="0"
                    value={editing.stock}
                    onChange={(e) => setField("stock", e.target.value)}
                    className="field"
                  />
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-3">
                <div>
                  <label className="mb-1.5 block text-sm font-bold text-slate-700">
                    {t.admin.formNameFr.split(" ")[0]} (old)
                  </label>
                  <input
                    type="number"
                    min="0"
                    value={editing.oldPrice}
                    onChange={(e) => setField("oldPrice", e.target.value)}
                    className="field"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-sm font-bold text-slate-700">
                    {t.product.brand}
                  </label>
                  <input
                    type="text"
                    value={editing.brand}
                    onChange={(e) => setField("brand", e.target.value)}
                    className="field"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-sm font-bold text-slate-700">
                    {t.product.sku}
                  </label>
                  <input
                    type="text"
                    dir="ltr"
                    value={editing.sku}
                    onChange={(e) => setField("sku", e.target.value)}
                    className="field"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-bold text-slate-700">
                  {t.admin.formImage}
                </label>
                <input
                  type="text"
                  dir="ltr"
                  value={editing.image}
                  onChange={(e) => setField("image", e.target.value)}
                  className="field"
                />
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-sm font-bold text-slate-700">
                    {t.admin.formDescription} (AR)
                  </label>
                  <textarea
                    rows={3}
                    value={editing.description.ar}
                    onChange={(e) => setLocalized("description", "ar", e.target.value)}
                    className="field resize-y"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-sm font-bold text-slate-700">
                    {t.admin.formDescriptionFr}
                  </label>
                  <textarea
                    rows={3}
                    dir="ltr"
                    value={editing.description.fr}
                    onChange={(e) => setLocalized("description", "fr", e.target.value)}
                    className="field resize-y"
                  />
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-5">
                <label className="inline-flex cursor-pointer items-center gap-2 text-sm font-bold text-slate-700">
                  <input
                    type="checkbox"
                    checked={Boolean(editing.featured)}
                    onChange={(e) => setField("featured", e.target.checked)}
                    className="h-4 w-4 accent-brand-700"
                  />
                  {t.common.top}
                </label>

                <div className="flex items-center gap-2">
                  <span className="text-sm font-bold text-slate-700">Badge</span>
                  <select
                    value={editing.badge || ""}
                    onChange={(e) => setField("badge", e.target.value)}
                    className="field py-2"
                  >
                    <option value="">—</option>
                    <option value="new">{t.common.new}</option>
                    <option value="sale">{t.common.sale}</option>
                    <option value="top">{t.common.top}</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap justify-end gap-3 border-t border-slate-200 px-6 py-4">
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="btn-ghost"
              >
                {t.admin.cancel}
              </button>
              <button type="submit" className="btn-primary">
                <IconCheck className="h-4 w-4" />
                {t.admin.save}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}