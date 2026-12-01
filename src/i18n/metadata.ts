import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { dictionaries } from "./dictionaries";
import type { Locale } from "./locales";
import { languageAlternates, languageUrls } from "./urls";

const openGraphLocales: Record<Locale, string> = {
  en: "en_US",
  hr: "hr_HR",
};

export function getLocalizedMetadata(locale: Locale): Metadata {
  const { title, description, imageAlt } = dictionaries[locale].metadata;
  const metadataBase = new URL(siteConfig.url);
  const socialImage = {
    url: new URL("/images/social-preview.jpg", metadataBase).href,
    width: 1200,
    height: 630,
    alt: imageAlt,
  };

  return {
    metadataBase,
    title,
    description,
    openGraph: {
      title,
      description,
      url: languageUrls[locale],
      siteName: siteConfig.name,
      type: "website",
      locale: openGraphLocales[locale],
      alternateLocale: [openGraphLocales[locale === "en" ? "hr" : "en"]],
      images: [socialImage],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [socialImage],
    },
    alternates: {
      canonical: languageUrls[locale],
      languages: languageAlternates,
    },
  };
}
