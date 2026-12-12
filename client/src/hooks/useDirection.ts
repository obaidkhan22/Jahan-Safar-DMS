import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { languages, type LanguageCode } from "@/i18n/languages";


export function useDirection() {
  const { i18n } = useTranslation();
  const lng = (i18n.resolvedLanguage ?? "en") as LanguageCode;
  const dir = languages[lng]?.dir ?? "ltr";

  useEffect(() => {
    document.documentElement.lang = lng === "prs" ? "fa-AF" : lng;
    document.documentElement.dir = dir;
  }, [lng, dir]);

  return { lng, dir };
}