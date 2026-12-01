import { siteConfig } from "@/config/site";
import { languages, type Locale } from "./locales";

export const languageUrls: Record<Locale, string> = {
  en: new URL(languages.en.href, siteConfig.url).href,
  hr: new URL(languages.hr.href, siteConfig.url).href,
};

export const languageAlternates = {
  ...languageUrls,
  "x-default": languageUrls.en,
};
