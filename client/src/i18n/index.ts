import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";

import en from "./locales/en.json";
import prs from "./locales/prs.json";
import ps from "./locales/ps.json";
import { defaultLanguage, supportedLngs } from "./languages";

export const resources = {
  en:  { translation: en },
  prs: { translation: prs },
  ps:  { translation: ps },
} as const;

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: defaultLanguage,
    supportedLngs,
    nonExplicitSupportedLngs: false,
    interpolation: { escapeValue: false }, // React already escapes
    detection: {
      order: ["localStorage", "navigator"],
      lookupLocalStorage: "app-language",
      caches: ["localStorage"],
    },
  });

export default i18n;