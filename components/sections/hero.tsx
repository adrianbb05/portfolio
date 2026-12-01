import { BrandObject } from "@/components/brand-object";
import { copy, type Locale } from "@/lib/content";

export function Hero({ locale }: { locale: Locale }) {
  const t = copy[locale];
  return (
    <section id="top" className="hero container" tabIndex={-1}>
      <div className="hero-copy">
        <p className="hero-role">{t.heroEyebrow}</p>
        <h1>
          <span className="hero-name">Adrián Batista Beringer</span>
          <span>{t.heroLine1}</span>
          <br />
          <em>{t.heroLine2}</em>
        </h1>
        <p>{t.heroText}</p>
      </div>
      <div className="hero-visual">
        <BrandObject locale={locale} />
      </div>
    </section>
  );
}
