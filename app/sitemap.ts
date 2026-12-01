import type { MetadataRoute } from "next";
import { locales } from "@/lib/content";
import { getSiteUrl } from "@/lib/site-url";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = getSiteUrl();
  if (!siteUrl) {
    return [];
  }

  const languages = Object.fromEntries(
    locales.map((locale) => [locale, new URL(`/${locale}`, siteUrl).toString()]),
  );
  languages["x-default"] = languages.en;

  return locales.map((locale) => ({
    url: languages[locale],
    alternates: { languages },
  }));
}
