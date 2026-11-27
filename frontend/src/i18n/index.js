import { createContext, useContext, useEffect, useState } from "react";
import { it as itLocale, enGB, de as deLocale, es as esLocale, fr as frLocale } from "date-fns/locale";
import it from "@/i18n/it";
import en from "@/i18n/en";
import de from "@/i18n/de";
import es from "@/i18n/es";
import fr from "@/i18n/fr";

export const LANGS = [
  { code: "it", dict: it, locale: itLocale },
  { code: "en", dict: en, locale: enGB },
  { code: "de", dict: de, locale: deLocale },
  { code: "es", dict: es, locale: esLocale },
  { code: "fr", dict: fr, locale: frLocale },
];

const STORAGE_KEY = "villabirds-lang";
const initialLang = () => {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (LANGS.some((l) => l.code === saved)) return saved;
  const browser = (navigator.language || "it").slice(0, 2);
  return LANGS.some((l) => l.code === browser) ? browser : "it";
};

const LangContext = createContext(null);

export const LangProvider = ({ children }) => {
  const [lang, setLang] = useState(initialLang);
  const current = LANGS.find((l) => l.code === lang);
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, lang);
    document.documentElement.lang = lang;
    document.title = current.dict.meta.title;
  }, [lang, current]);
  return (
    <LangContext.Provider value={{ lang, setLang, t: current.dict, locale: current.locale }}>
      {children}
    </LangContext.Provider>
  );
};

export const useLang = () => useContext(LangContext);
