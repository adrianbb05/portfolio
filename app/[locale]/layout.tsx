import type { Metadata } from "next";
import { notFound } from "next/navigation";
import localFont from "next/font/local";
import { Footer, Header } from "@/components/site";
import { copy, isLocale, locales } from "@/lib/content";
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
});

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: LayoutProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) {
    notFound();
  }
  return {
    title: { default: "Adrian Batista Beringer", template: "%s | Adrian Batista Beringer" },
    description: copy[locale].metadataDescription,
    robots: { index: false, follow: false },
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
