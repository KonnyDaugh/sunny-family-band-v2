import type { MetadataRoute } from "next";
import { languageAlternates, languageUrls } from "@/i18n/urls";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return Object.values(languageUrls).map((url) => ({
    url,
    alternates: {
      languages: languageAlternates,
    },
  }));
}
