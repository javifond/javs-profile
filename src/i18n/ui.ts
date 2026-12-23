export const languages = {
  en: "English",
  es: "Español",
};

export const defaultLang = "en";

export type Lang = keyof typeof languages;

export const localePath: Record<Lang, string> = {
  en: "/",
  es: "/es/",
};
