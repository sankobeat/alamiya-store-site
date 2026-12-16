import { useState } from "react";
import { Link } from "react-router-dom";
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
      <section className="grain border-b border-ink-100">
        <div className="container-page py-8 md:py-10">
          <nav className="flex items-center gap-2 text-xs text-ink-400" aria-label="breadcrumb">
            <Link to="/" className="hover:text-brand-700">{t.nav.home}</Link>
            <span aria-hidden="true">/</span>
            <span className="font-bold text-ink-700">{t.nav.contact}</span>
          </nav>
          <h1 className="mt-3 text-2xl font-black text-ink-900 md:text-4xl">{t.contact.title}</h1>
          <p className="mt-2 max-w-2xl text-sm text-ink-500 md:text-base">{t.contact.lead}</p>
        </div>
      </section>

      <section className="section bg-paper-2/40">
        <div className="container-page grid gap-6 lg:grid-cols-[1.4fr_1fr]">
          {/* Form */}
          <form onSubmit={submit} noValidate className="card p-6 md:p-7">
            {sent && (
              <div className="mb-6 flex items-start gap-3 rounded-2xl border border-brand-200 bg-brand-50 p-4">
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-brand-600 text-white">
                  <IconCheck className="h-4 w-4" />
                </span>
                <p className="text-sm font-semibold text-brand-800">{t.contact.success}</p>
              </div>
            )}

            <h2 className="text-lg font-black text-ink-900">{t.contact.title}</h2>
            <p className="mt-1 text-sm text-ink-400">{t.contact.lead}</p>

            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className="mb-1.5 block text-sm font-bold text-ink-700">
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
                <label htmlFor="phone" className="mb-1.5 block text-sm font-bold text-ink-700">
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
              <label htmlFor="subject" className="mb-1.5 block text-sm font-bold text-ink-700">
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
              <label htmlFor="message" className="mb-1.5 block text-sm font-bold text-ink-700">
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
              <h2 className="text-lg font-black text-ink-900">{t.contact.infoTitle}</h2>
              <ul className="m-0 mt-5 list-none space-y-4 p-0">
                <li className="flex items-start gap-3 text-sm text-ink-600">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-600">
                    <IconPin className="h-4 w-4" />
                  </span>
                  <span className="pt-2">{t.meta.address}</span>
                </li>
                <li className="flex items-start gap-3 text-sm text-ink-600">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-600">
                    <IconPhone className="h-4 w-4" />
                  </span>
                  <a
                    href={`tel:+${t.meta.phoneRaw.replace(/\s/g, "")}`}
                    className="pt-2 font-bold hover:text-brand-700"
                    dir="ltr"
                  >
                    {t.meta.phone}
                  </a>
                </li>
                <li className="flex items-start gap-3 text-sm text-ink-600">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-600">
                    <IconClock className="h-4 w-4" />
                  </span>
                  <span className="pt-2">{t.contact.hoursValue}</span>
                </li>
              </ul>

              <a
                href={`https://wa.me/${t.meta.phoneRaw.replace(/\s/g, "")}`}
                target="_blank"
                rel="noreferrer noopener"
                className="btn-accent mt-5 w-full"
              >
                <IconWhatsapp className="h-4 w-4" />
                {t.common.whatsapp}
              </a>
            </div>

            <div className="card p-6">
              <h2 className="text-sm font-black text-ink-900">{t.contact.socialLabel}</h2>
              <div className="mt-4 flex gap-2">
                <a
                  href={store.facebook}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label="Facebook"
                  className="grid h-10 w-10 place-items-center rounded-xl border border-ink-200 text-ink-500 transition-colors hover:border-brand-300 hover:bg-brand-50 hover:text-brand-700"
                >
                  <IconFacebook className="h-5 w-5" />
                </a>
                <a
                  href={store.instagram}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label="Instagram"
                  className="grid h-10 w-10 place-items-center rounded-xl border border-ink-200 text-ink-500 transition-colors hover:border-brand-300 hover:bg-brand-50 hover:text-brand-700"
                >
                  <IconInstagram className="h-5 w-5" />
                </a>
                <a
                  href={`https://wa.me/${t.meta.phoneRaw.replace(/\s/g, "")}`}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label="WhatsApp"
                  className="grid h-10 w-10 place-items-center rounded-xl border border-ink-200 text-ink-500 transition-colors hover:border-brand-300 hover:bg-brand-50 hover:text-brand-700"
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