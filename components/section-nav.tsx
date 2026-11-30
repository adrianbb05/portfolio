"use client";

import { useEffect, useState } from "react";
import { copy, sectionIds, type Locale } from "@/lib/content";

export function SectionNav({ locale, mobile = false }: { locale: Locale; mobile?: boolean }) {
  const [active, setActive] = useState<string>("top");

  useEffect(() => {
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
          setActive("contact");
          return;
        }
        const threshold = Math.min(window.innerHeight * 0.35, 260);
        let current = "top";
        for (const id of sectionIds) {
          const section = document.getElementById(id);
          if (section && section.getBoundingClientRect().top <= threshold) {
            current = id;
          }
        }
        setActive(current);
      });
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("hashchange", update);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
      window.removeEventListener("hashchange", update);
    };
  }, []);

  const t = copy[locale];
  return (
    <nav className={mobile ? "mobile-section-nav" : "desktop-nav"} aria-label={t.navLabel}>
      {sectionIds.map((id, index) => (
        <a key={id} href={`#${id}`} aria-current={active === id ? "location" : undefined}>
          {t.nav[index]}
        </a>
      ))}
    </nav>
  );
}
