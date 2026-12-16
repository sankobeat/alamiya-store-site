import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { translations } from "./translations";

const STORAGE_KEY = "alamiya-lang";
const LanguageContext = createContext(null);

export const LANGS = {
  ar: { code: "ar", dir: "rtl", label: "العربية", short: "ع" },
  fr: { code: "fr", dir: "ltr", label: "Français", short: "FR" },
};

function getInitialLang() {
  if (typeof window === "undefined") return "ar";
  const saved = window.localStorage.getItem(STORAGE_KEY);
  if (saved && translations[saved]) return saved;
  return "ar";
}

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(getInitialLang);
  const meta = LANGS[lang] ?? LANGS.ar;

  useEffect(() => {
    const root = document.documentElement;
    root.lang = meta.code;
    root.dir = meta.dir;
    window.localStorage.setItem(STORAGE_KEY, lang);
  }, [lang, meta.code, meta.dir]);

  const changeLang = useCallback((next) => {
    if (translations[next]) setLang(next);
  }, []);

  const toggleLang = useCallback(() => {
    setLang((prev) => (prev === "ar" ? "fr" : "ar"));
  }, []);

  const value = useMemo(() => {
    const other = lang === "ar" ? "fr" : "ar";
    return {
      lang,
      dir: meta.dir,
      isRTL: meta.dir === "rtl",
      otherLang: other,
      otherLangLabel: LANGS[other].label,
      changeLang,
      toggleLang,
      t: translations[lang] ?? translations.ar,
    };
  }, [lang, meta.dir, changeLang, toggleLang]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used inside <LanguageProvider>");
  return ctx;
}

export default LanguageContext;