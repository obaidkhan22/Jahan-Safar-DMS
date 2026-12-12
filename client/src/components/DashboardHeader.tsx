import { languages, type LanguageCode } from "@/i18n/languages";
import { useTranslation } from "react-i18next";

export function DashboardHeader({ name }: { name: string; count: number }) {
  const { t, i18n } = useTranslation();
  const intl = languages[ i18n.resolvedLanguage as LanguageCode].intl;

  return (
    <header>
      <h1>{t("dashboard.welcome", { name })}</h1>
     
      <p>{new Intl.NumberFormat(intl, { style: "currency", currency: "USD" }).format(1250)}</p>
      <p>{new Intl.DateTimeFormat(intl).format(new Date())}</p>
    </header>
  );
}