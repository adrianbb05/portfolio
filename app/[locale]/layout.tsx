import type { Metadata } from "next";
import { notFound } from "next/navigation";
import localFont from "next/font/local";
import { Footer, Header } from "@/components/site";
import { copy, isLocale, locales } from "@/lib/content";
import { getSiteUrl } from "@/lib/site-url";
import "../globals.css";
import "../ui-refinements.css";
import "../brand.css";

const heading = localFont({
  src: "../fonts/SpaceGrotesk.ttf",
  variable: "--font-heading",
  display: "swap",
});
const body = localFont({ src: "../fonts/Inter.ttf", variable: "--font-body", display: "swap" });
const mono = localFont({
  src: "../fonts/JetBrainsMono.ttf",
  variable: "--font-mono",
  display: "swap",
  preload: false,
});

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: LayoutProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) {
    notFound();
  }
  const siteUrl = getSiteUrl();
  const description = copy[locale].metadataDescription;
  const title = {
    en: "Adrián Batista Beringer | Software Developer",
    de: "Adrián Batista Beringer | Softwareentwickler",
    es: "Adrián Batista Beringer | Desarrollador de software",
  }[locale];
  const path = `/${locale}`;
  const languages = siteUrl
    ? Object.fromEntries(
        locales.map((language) => [language, new URL(`/${language}`, siteUrl).toString()]),
      )
    : undefined;
  const shareImage = new URL("/opengraph-image", siteUrl ?? "http://localhost:3000").toString();
  return {
    metadataBase: siteUrl ?? new URL("http://localhost:3000"),
    title,
    description,
    authors: [{ name: "Adrián Batista Beringer" }],
    creator: "Adrián Batista Beringer",
    verification: process.env.GOOGLE_SITE_VERIFICATION
      ? { google: process.env.GOOGLE_SITE_VERIFICATION }
      : undefined,
    alternates: siteUrl
      ? {
          canonical: new URL(path, siteUrl).toString(),
          languages: { ...languages, "x-default": new URL("/en", siteUrl).toString() },
        }
      : undefined,
    openGraph: {
      type: "website",
      title,
      description,
      siteName: "Adrián Batista Beringer",
      locale: { en: "en_US", de: "de_DE", es: "es_ES" }[locale],
      alternateLocale: locales
        .filter((language) => language !== locale)
        .map(
          (language) =>
            ({
              en: "en_US",
              de: "de_DE",
              es: "es_ES",
            })[language],
        ),
      url: siteUrl ? new URL(path, siteUrl).toString() : undefined,
      images: [{ url: shareImage, width: 1200, height: 630, alt: "Adrián Batista Beringer" }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [shareImage],
    },
    robots: { index: true, follow: true },
  };
}

export default async function LocaleLayout({ children, params }: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!isLocale(locale)) {
    notFound();
  }
  return (
    <html lang={locale} className={`${heading.variable} ${body.variable} ${mono.variable}`}>
      <body>
        <a className="skip-link" href="#main">
          {copy[locale].skip}
        </a>
        <Header locale={locale} />
        <main id="main">{children}</main>
        <Footer locale={locale} />
      </body>
    </html>
  );
}
