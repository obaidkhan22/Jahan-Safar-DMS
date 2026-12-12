export const languages = {
    en:  { label: "English", nativeLabel: "English", dir: "ltr", intl: "en-US" },
    prs: { label: "Dari",    nativeLabel: "دری",      dir: "rtl", intl: "fa-AF" },
    ps:  { label: "Pashto",  nativeLabel: "پښتو",     dir: "rtl", intl: "ps-AF" },
  } as const;
  
  export type LanguageCode = keyof typeof languages;
  export const supportedLngs = Object.keys(languages) as LanguageCode[];
  export const defaultLanguage: LanguageCode = "en";