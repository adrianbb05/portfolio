"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { type Locale } from "@/lib/content";

export function LanguageSwitcher({
  locale,
  label,
  mobile = false,
}: {
  locale: Locale;
  label: string;
  mobile?: boolean;
}) {
  const [hash, setHash] = useState("");
  useEffect(() => {
    const update = () => setHash(window.location.hash);
    update();
    window.addEventListener("hashchange", update);
    return () => window.removeEventListener("hashchange", update);
  }, []);
  return (
    <nav className={mobile ? "mobile-languages" : "locale-switch"} aria-label={label}>
      {(["en", "de", "es"] as const).map((language) => (
        <Link
          key={language}
          href={`/${language}${hash}`}
          hrefLang={language}
          lang={language}
          aria-current={locale === language ? "page" : undefined}
        >
          {language.toUpperCase()}
        </Link>
      ))}
    </nav>
  );
}
