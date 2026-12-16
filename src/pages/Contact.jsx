import { useState } from "react";
import { useLanguage } from "../i18n/LanguageContext";
import { useStore } from "../store/StoreContext";
import { store } from "../data/catalog";
import {
  IconPhone,
  IconPin,
  IconClock,
  IconFacebook,
  IconInstagram,
  IconWhatsapp,
  IconCheck,
  IconMessage,
} from "../components/Icons";

const EMPTY = { name: "", phone: "", subject: "", message: "" };

export default function Contact() {
  const { t } = useLanguage();
  const { addMessage } = useStore();
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const update = (field) => (e) => {
    setForm((f) => ({ ...f, [field]: e.target.value }));
    setErrors((er) => ({ ...er, [field]: undefined }));
  };

  const submit = (e) => {
    e.preventDefault();
    const next = {};
    if (!form.name.trim()) next.name = t.contact.required;
    if (!form.phone.trim()) next.phone = t.contact.required;
    if (!form.message.trim()) next.message = t.contact.required;
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    addMessage({
      name: form.name.trim(),
      phone: form.phone.trim(),
      subject: form.subject.trim() || "—",
      message: form.message.trim(),
    });

    setSent(true);
    setForm(EMPTY);
    setTimeout(() => setSent(false), 5000);
  };

  return (
    <>
      <section className="relative overflow-hidden bg-circuit">
        <div className="glow-blue absolute -top-20 -start-20 h-56 w-56 rounded-full" aria-hidden="true" />
        <div className="container-page relative py-14 md:py-16">
          <p className="eyebrow text-brand-200">{t.nav.contact}</p>
          <h1 className="mt-3 text-3xl font-bold text-white md:text-4xl">{t.contact.title}</h1>
          <p className="mt-3 max-w-2xl text-base text-brand-100/80">{t.contact.lead}</p>
        </div>
      </section>

      <section className="section bg-slate-50">
        <div className="container-page grid gap-8 lg:grid-cols-[1.4fr_1fr]">
          {/* Form */}
          <form onSubmit={submit} noValidate className="card p-7">
            {sent && (
              <div className="mb-6 flex items-start gap-3 rounded-xl border border-green-200 bg-green-50 p-4">
                <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-green-600 text-white">
                  <IconCheck className="h-3.5 w-3.5" />
                </span>
                <p className="text-sm font-semibold text-green-800">{t.contact.success}</p>
              </div>
            )}

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className="mb-1.5 block text-sm font-bold text-slate-700">
                  {t.contact.name}
                </label>
                <input
                  id="name"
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
                <label htmlFor="phone" className="mb-1.5 block text-sm font-bold text-slate-700">
                  {t.contact.phone}
                </label>
                <input
                  id="phone"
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
            </div>

            <div className="mt-5">
              <label htmlFor="subject" className="mb-1.5 block text-sm font-bold text-slate-700">
                {t.contact.subject}
              </label>
              <input
                id="subject"
                type="text"
                value={form.subject}
                onChange={update("subject")}
                placeholder={t.contact.placeholders.subject}
                className="field"
              />
            </div>

            <div className="mt-5">
              <label htmlFor="message" className="mb-1.5 block text-sm font-bold text-slate-700">
                {t.contact.message}
              </label>
              <textarea
                id="message"
                rows={6}
                value={form.message}
                onChange={update("message")}
                placeholder={t.contact.placeholders.message}
                className={"field resize-y " + (errors.message ? "border-red-300" : "")}
              />
              {errors.message && (
                <p className="mt-1 text-xs font-semibold text-red-600">{errors.message}</p>
              )}
            </div>

            <button type="submit" className="btn-primary mt-6 w-full sm:w-auto">
              <IconMessage className="h-4 w-4" />
              {t.contact.send}
            </button>
          </form>

          {/* Info */}
          <aside className="space-y-5">
            <div className="card p-6">
              <h2 className="text-lg font-bold text-slate-900">{t.contact.infoTitle}</h2>
              <ul className="m-0 mt-5 list-none space-y-4 p-0">
                <li className="flex items-start gap-3 text-sm text-slate-600">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-brand-50 text-brand-700">
                    <IconPin className="h-4 w-4" />
                  </span>
                  <span>{t.meta.address}</span>
                </li>
                <li className="flex items-start gap-3 text-sm text-slate-600">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-brand-50 text-brand-700">
                    <IconPhone className="h-4 w-4" />
                  </span>
                  <a
                    href={`tel:+${t.meta.phoneRaw.replace(/\s/g, "")}`}
                    className="font-bold hover:text-brand-700"
                    dir="ltr"
                  >
                    {t.meta.phone}
                  </a>
                </li>
                <li className="flex items-start gap-3 text-sm text-slate-600">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-brand-50 text-brand-700">
                    <IconClock className="h-4 w-4" />
                  </span>
                  <span>{t.contact.hoursValue}</span>
                </li>
              </ul>
            </div>

            <div className="card p-6">
              <h2 className="text-sm font-bold text-slate-900">{t.contact.socialLabel}</h2>
              <div className="mt-4 flex gap-2">
                <a
                  href={store.facebook}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label="Facebook"
                  className="grid h-10 w-10 place-items-center rounded-xl border border-slate-200 text-slate-500 hover:border-brand-300 hover:bg-brand-50 hover:text-brand-700"
                >
                  <IconFacebook className="h-5 w-5" />
                </a>
                <a
                  href={store.instagram}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label="Instagram"
                  className="grid h-10 w-10 place-items-center rounded-xl border border-slate-200 text-slate-500 hover:border-brand-300 hover:bg-brand-50 hover:text-brand-700"
                >
                  <IconInstagram className="h-5 w-5" />
                </a>
                <a
                  href={`https://wa.me/${t.meta.phoneRaw.replace(/\s/g, "")}`}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label="WhatsApp"
                  className="grid h-10 w-10 place-items-center rounded-xl border border-slate-200 text-slate-500 hover:border-brand-300 hover:bg-brand-50 hover:text-brand-700"
                >
                  <IconWhatsapp className="h-5 w-5" />
                </a>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}