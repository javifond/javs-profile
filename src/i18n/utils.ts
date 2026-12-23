import { defaultLang, type Lang, languages } from "./ui";

export function getLangFromUrl(url: URL): Lang {
  const [, lang] = url.pathname.split("/");
  return lang in languages ? (lang as Lang) : defaultLang;
}
