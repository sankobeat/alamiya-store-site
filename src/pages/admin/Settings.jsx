import { useState } from "react";
import { useLanguage } from "../../i18n/LanguageContext";
import { useStore } from "../../store/StoreContext";
import { useToast } from "../../components/Toast";
import { IconCheck, IconTrash } from "../../components/Icons";

export default function AdminSettings() {
  const { t } = useLanguage();
  const { settings, saveSettings, resetDemo } = useStore();
  const toast = useToast();

  const [form, setForm] = useState({
    store: settings?.store ?? t.meta.siteName,
    phone: settings?.phone ?? t.meta.phone,
    address: settings?.address ?? t.meta.address,
  });
  const [saved, setSaved] = useState(false);

  const update = (field) => (e) => {
    setForm((f) => ({ ...f, [field]: e.target.value }));
    setSaved(false);
  };

  const submit = (e) => {
    e.preventDefault();
    saveSettings(form);
    setSaved(true);
    toast.success(t.admin.toastSettingsSaved);
    setTimeout(() => setSaved(false), 3000);
  };

  const reset = () => {
    if (window.confirm(t.admin.confirmDelete)) {
      resetDemo();
      toast.info(t.admin.toastReset);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">{t.admin.settingsTitle}</h1>
        <p className="mt-1 text-sm text-slate-500">{t.admin.subtitle}</p>
      </div>

      <form onSubmit={submit} className="card max-w-2xl p-6">
        {saved && (
          <div className="mb-5 flex items-start gap-3 rounded-xl border border-green-200 bg-green-50 p-4">
            <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-green-600 text-white">
              <IconCheck className="h-3.5 w-3.5" />
            </span>
            <p className="text-sm font-semibold text-green-800">{t.admin.settingsSaved}</p>
          </div>
        )}

        <div className="space-y-5">
          <div>
            <label htmlFor="sstore" className="mb-1.5 block text-sm font-bold text-slate-700">
              {t.admin.settingsStore}
            </label>
            <input
              id="sstore"
              type="text"
              value={form.store}
              onChange={update("store")}
              className="field"
            />
          </div>

          <div>
            <label htmlFor="sphone" className="mb-1.5 block text-sm font-bold text-slate-700">
              {t.admin.settingsPhone}
            </label>
            <input
              id="sphone"
              type="tel"
              dir="ltr"
              value={form.phone}
              onChange={update("phone")}
              className="field"
            />
          </div>

          <div>
            <label htmlFor="saddr" className="mb-1.5 block text-sm font-bold text-slate-700">
              {t.admin.settingsAddress}
            </label>
            <textarea
              id="saddr"
              rows={2}
              value={form.address}
              onChange={update("address")}
              className="field resize-y"
            />
          </div>
        </div>

        <button type="submit" className="btn-primary mt-6">
          <IconCheck className="h-4 w-4" />
          {t.admin.save}
        </button>
      </form>

      {/* Danger zone */}
      <div className="card max-w-2xl border-red-200 p-6">
        <h2 className="text-base font-bold text-red-700">{t.admin.demoNote}</h2>
        <p className="mt-2 text-sm text-slate-500">
          {t.admin.settingsSaved}
        </p>
        <button
          type="button"
          onClick={reset}
          className="btn-ghost mt-4 text-red-600 hover:border-red-300 hover:bg-red-50 hover:text-red-700"
        >
          <IconTrash className="h-4 w-4" />
          {t.admin.delete}
        </button>
      </div>
    </div>
  );
}