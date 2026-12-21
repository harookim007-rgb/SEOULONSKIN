// Every storefront language, in the order the language picker lists them.
// Adding a language: add it here, add src/i18n/locales/<code>.ts (same keys as the others)
// and register it in src/i18n/locales/index.ts. Product, category, menu and banner texts are
// not part of these files: they live in the database (translations column) per language.

export const LANGUAGES = [
  { code: "en", native: "English", english: "English", locale: "en-US" },
  { code: "es", native: "Español", english: "Spanish", locale: "es-ES" },
  { code: "de", native: "Deutsch", english: "German", locale: "de-DE" },
  { code: "fr", native: "Français", english: "French", locale: "fr-FR" },
  { code: "pt", native: "Português", english: "Portuguese", locale: "pt-BR" },
  { code: "it", native: "Italiano", english: "Italian", locale: "it-IT" },
  { code: "ja", native: "日本語", english: "Japanese", locale: "ja-JP" },
  { code: "zh", native: "中文 (简体)", english: "Chinese (Simplified)", locale: "zh-CN" },
  { code: "sv", native: "Svenska", english: "Swedish", locale: "sv-SE" },
  { code: "no", native: "Norsk", english: "Norwegian", locale: "nb-NO" },
  { code: "da", native: "Dansk", english: "Danish", locale: "da-DK" },
  { code: "ru", native: "Русский", english: "Russian", locale: "ru-RU" },
] as const;

export type Language = (typeof LANGUAGES)[number]["code"];

export const LANGUAGE_CODES: Language[] = LANGUAGES.map(l => l.code);

export const isLanguage = (v: unknown): v is Language => LANGUAGE_CODES.includes(v as Language);

/** BCP-47 locale for dates, numbers and country names. */
export const localeOf = (lang: string): string =>
  LANGUAGES.find(l => l.code === lang)?.locale || "en-US";
