import { useState } from "react";
import { CLINIC, SPECIALTIES, SERVICES, DOCTORS, T } from "./data";

const wa = (msg) =>
  "https://wa.me/" + CLINIC.phoneRaw + (msg ? "?text=" + encodeURIComponent(msg) : "");

export default function App() {
  const [lang, setLang] = useState("fr");
  const t = T[lang];
  const isAr = lang === "ar";

  return (
    <div dir={t.dir} className={isAr ? "font-[Cairo]" : ""}>
      {/* top bar */}
      <div className="bg-brand-800 text-[13px] text-brand-100">
        <div className="wrap flex flex-wrap items-center justify-between gap-4 py-2.5">
          <span>
            {isAr ? CLINIC.addressAr : CLINIC.address} &nbsp;|&nbsp;
            <b className="text-white">{t.urgent}</b>
          </span>
          <span className="flex items-center gap-4">
            <a href={"tel:" + CLINIC.phoneRaw} className="font-bold text-white hover:underline" dir="ltr">
              {CLINIC.phone}
            </a>
            <a href={"mailto:" + CLINIC.email} className="hover:text-white">{CLINIC.email}</a>
          </span>
        </div>
      </div>

      {/* nav */}
      <header className="sticky top-0 z-50 border-b border-[#e3e6f2] bg-white shadow-[0_6px_22px_-18px_rgba(18,23,43,.45)]">
        <div className="wrap flex h-[74px] items-center gap-4">
          <a href="#top" className="flex shrink-0 items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-brand-600 to-brand-400 text-xl font-black text-white">ع</span>
            <span className="flex flex-col leading-tight">
              <b className="text-base font-black">{isAr ? CLINIC.nameAr : CLINIC.name}</b>
              <small className="text-[11.5px] font-semibold uppercase tracking-wide text-[#5b6480]">
                {isAr ? "عيادة متعددة التخصصات" : "Clinique pluridisciplinaire"}
              </small>
            </span>
          </a>

          <nav className="ms-auto hidden items-center gap-0.5 lg:flex">
            <a href="#specialites" className="rounded-lg px-3 py-2 text-sm font-semibold text-[#39406a] hover:bg-brand-50 hover:text-brand-600">
              {isAr ? "التخصصات" : "Specialites"}
            </a>
            <a href="#services" className="rounded-lg px-3 py-2 text-sm font-semibold text-[#39406a] hover:bg-brand-50 hover:text-brand-600">
              {isAr ? "الخدمات" : "Services"}
            </a>
            <a href="#medecins" className="rounded-lg px-3 py-2 text-sm font-semibold text-[#39406a] hover:bg-brand-50 hover:text-brand-600">
              {isAr ? "أطباؤنا" : "Nos medecins"}
            </a>
            <a href="#clinique" className="rounded-lg px-3 py-2 text-sm font-semibold text-[#39406a] hover:bg-brand-50 hover:text-brand-600">
              {isAr ? "العيادة" : "La clinique"}
            </a>
            <a href="#contact" className="rounded-lg px-3 py-2 text-sm font-semibold text-[#39406a] hover:bg-brand-50 hover:text-brand-600">
              {isAr ? "اتصل بنا" : "Contact"}
            </a>
          </nav>

          <button
            type="button"
            onClick={() => setLang(isAr ? "fr" : "ar")}
            className="rounded-[10px] border border-brand-200 bg-brand-50 px-3 py-2 text-xs font-black text-brand-600 hover:bg-brand-100"
          >
            {isAr ? "FR" : "ع"}
          </button>

          <a href={"tel:" + CLINIC.phoneRaw} className="inline-flex items-center gap-2 rounded-[11px] bg-rose-600 px-4 py-3 text-sm font-bold text-white shadow-lg shadow-rose-600/25 hover:bg-rose-700">
            {t.call}
          </a>
        </div>
      </header>

      {/* hero */}
      <section id="top" className="relative flex min-h-[600px] items-center overflow-hidden bg-[#0b1030]">
        <img src="/img/slide1.jpg" alt="" className="absolute inset-0 h-full w-full object-cover opacity-50" />
        <div className="absolute inset-0 bg-[linear-gradient(100deg,rgba(11,16,48,.95)_8%,rgba(28,36,101,.86)_48%,rgba(28,36,101,.3)_100%)]" />
        <div className="wrap relative py-20">
          <span className="inline-flex items-center gap-2.5 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-[12px] font-extrabold uppercase tracking-[0.1em] text-brand-100">
            <i className="h-2 w-2 rounded-full bg-green-500 ring-4 ring-green-500/25" />
            {t.heroKicker}
          </span>
          <h1 className="mt-6 max-w-[840px] text-4xl font-black leading-[1.1] text-white md:text-[54px]">
            {t.heroTitle}
            <em className="mt-3 block text-[0.52em] font-bold not-italic text-brand-200">
              {t.heroSub}
            </em>
          </h1>
          <p className="mt-4 max-w-[640px] text-base text-brand-100/80 md:text-lg">{t.heroLead}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={"tel:" + CLINIC.phoneRaw} className="btn-urg btn-lg">{t.callUrg}</a>
            <a href={wa(isAr ? "مرحبا، أريد حجز موعد في عيادة رفاق الفتح" : "Bonjour, je souhaite prendre rendez-vous")}
               target="_blank" rel="noopener noreferrer" className="btn-ok btn-lg">
              {t.whatsapp}
            </a>
            <a href="#specialites" className="btn-ghost btn-lg">{t.seeSpecs}</a>
          </div>
          <div className="mt-10 flex flex-wrap gap-9 border-t border-white/15 pt-6">
            {[
              [CLINIC.since, t.stat1],
              ["24/7", t.stat2],
              [DOCTORS.length, t.stat3],
              ["6+", t.stat4],
            ].map(([v, l]) => (
              <div key={l}>
                <b className="block text-[27px] font-black leading-none text-white">{v}</b>
                <span className="text-[12.5px] font-semibold text-brand-200">{l}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* specialties */}
      <section id="specialites" className="py-16 md:py-20">
        <div className="wrap">
          <span className="eyebrow">{t.specEyebrow}</span>
          <h2 className="mt-3 text-3xl font-black md:text-[36px]">
            {t.specTitle1} <span className="text-brand-600">{t.specTitle2}</span>
          </h2>
          <p className="sub">{t.specLead}</p>
          <div className="mt-11 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {SPECIALTIES.map((s) => {
              const [title, desc] = s[lang];
              return (
                <article key={title} className="card">
                  <div className="ico">{s.icon}</div>
                  <h3 className="text-[17.5px] font-extrabold">{title}</h3>
                  <p className="mt-2 text-[14.5px] text-[#5b6480]">{desc}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* services */}
      <section id="services" className="bg-white py-16 md:py-20">
        <div className="wrap">
          <span className="eyebrow">{t.servEyebrow}</span>
          <h2 className="mt-3 text-3xl font-black md:text-[36px]">
            {t.servTitle1} <span className="text-brand-600">{t.servTitle2}</span>
          </h2>
          <p className="sub">{t.servLead}</p>
          <div className="mt-11 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {SERVICES.map((s, i) => {
              const [title, desc] = s[lang];
              return (
                <article key={title} className="card">
                  <div className="ico">{["H", "R", "L", "B", "N", "G", "C", "U"][i]}</div>
                  <h3 className="text-[17.5px] font-extrabold">{title}</h3>
                  <p className="mt-2 text-[14.5px] text-[#5b6480]">{desc}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* doctors */}
      <section id="medecins" className="py-16 md:py-20">
        <div className="wrap">
          <span className="eyebrow">{t.docEyebrow}</span>
          <h2 className="mt-3 text-3xl font-black md:text-[36px]">
            {t.docTitle1} <span className="text-brand-600">{t.docTitle2}</span>
          </h2>
          <p className="sub">{t.docLead}</p>
          <div className="mt-10 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
            {DOCTORS.map(([name, frRole, arRole, tel]) => (
              <div key={name} className="doc">
                <b className="block text-[15px] font-extrabold">{name}</b>
                <span className="text-[13px] text-[#5b6480]">{isAr ? arRole : frRole}</span>
                {tel && (
                  <a href={"tel:" + tel} className="mt-2 block text-[12.5px] font-extrabold text-brand-600">
                    {t.rdv} <span dir="ltr">{tel.replace("+213", "0")}</span>
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* about */}
      <section id="clinique" className="bg-white py-16 md:py-20">
        <div className="wrap grid items-center gap-11 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <span className="eyebrow">{t.aboutEyebrow}</span>
            <h2 className="mt-3 text-3xl font-black md:text-[36px]">
              {t.aboutTitle1} <span className="text-brand-600">{t.aboutTitle2}</span>
            </h2>
            <p className="mt-4 text-[#5b6480]">{t.aboutP}</p>
            <ul className="mt-5 list-none space-y-0 p-0">
              {t.aboutList.map((x) => (
                <li key={x} className="flex gap-3 border-b border-dashed border-[#e3e6f2] py-2.5 text-[15px]">
                  <span className="font-black text-teal-500">✓</span>
                  <span>{x}</span>
                </li>
              ))}
            </ul>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href={"tel:" + CLINIC.phoneRaw} className="btn-urg">{t.call}</a>
              <a href={wa(isAr ? "مرحبا" : "Bonjour")} target="_blank" rel="noopener noreferrer" className="btn-ok">
                WhatsApp
              </a>
            </div>
          </div>
          <img src="/img/doctors.jpg" alt="" className="rounded-[20px] shadow-[0_30px_60px_-30px_rgba(28,36,101,.55)]" />
        </div>
      </section>

      {/* contact */}
      <section id="contact" className="py-16 md:py-20">
        <div className="wrap">
          <span className="eyebrow">{t.contactEyebrow}</span>
          <h2 className="mt-3 text-3xl font-black md:text-[36px]">{t.contactTitle}</h2>
          <p className="sub">{t.contactLead}</p>
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <div className="card">
              <h3 className="text-[17px] font-extrabold">{t.coord}</h3>
              <div className="mt-3 space-y-0 text-[14.5px]">
                <p className="flex gap-2 border-b border-dashed border-[#e3e6f2] py-2.5">
                  <b>{t.phoneL}</b> <a href={"tel:" + CLINIC.phoneRaw} dir="ltr" className="text-brand-600 hover:underline">{CLINIC.phone}</a>
                </p>
                <p className="flex gap-2 border-b border-dashed border-[#e3e6f2] py-2.5">
                  <b>{t.emailL}</b> <a href={"mailto:" + CLINIC.email} className="text-brand-600 hover:underline">{CLINIC.email}</a>
                </p>
                <p className="flex gap-2 border-b border-dashed border-[#e3e6f2] py-2.5">
                  <b>{t.addrL}</b> <span>{isAr ? CLINIC.addressAr : CLINIC.address}</span>
                </p>
                <p className="flex gap-2 py-2.5"><b>{t.urgL}</b> <span>24h/24 — 7j/7</span></p>
              </div>
            </div>
            <div className="card">
              <h3 className="text-[17px] font-extrabold">{t.rdvTitle}</h3>
              <p className="mt-2 text-[14.5px] text-[#5b6480]">{t.rdvLead}</p>
              <div className="mt-4 flex flex-wrap gap-3">
                <a href={wa(isAr ? "مرحبا، أريد حجز موعد" : "Bonjour, je souhaite prendre rendez-vous")}
                   target="_blank" rel="noopener noreferrer" className="btn-ok">{t.waBtn}</a>
                <a href={"tel:" + CLINIC.phoneRaw} className="btn-urg">{t.call}</a>
              </div>
              <p className="mt-4 text-sm text-[#5b6480]">{t.vaccine}</p>
            </div>
          </div>
        </div>
      </section>

      {/* footer */}
      <footer className="bg-brand-800 py-11 text-brand-100">
        <div className="wrap flex flex-wrap justify-between gap-5 text-sm">
          <div>
            <b className="text-white">{isAr ? CLINIC.nameAr : CLINIC.name}</b>
            <br />
            {isAr ? CLINIC.addressAr : CLINIC.address}
          </div>
          <div>
            <a href={"tel:" + CLINIC.phoneRaw} className="block hover:text-white" dir="ltr">{CLINIC.phone}</a>
            <a href={"mailto:" + CLINIC.email} className="hover:text-white">{CLINIC.email}</a>
          </div>
          <div className="flex gap-4">
            <a href={CLINIC.facebook} target="_blank" rel="noopener noreferrer" className="hover:text-white">Facebook</a>
            <a href={CLINIC.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-white">Instagram</a>
          </div>
        </div>
        <p className="wrap mt-6 border-t border-white/10 pt-4 text-center text-[12.5px] text-brand-200/70">
          © {CLINIC.since}–{new Date().getFullYear()} {isAr ? CLINIC.nameAr : CLINIC.name} — {t.rights}
          <br />
          {t.demoNote}
        </p>
      </footer>
    </div>
  );
}