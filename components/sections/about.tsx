import { Age } from "@/components/age";
import { DotPortrait } from "@/components/dot-portrait";
import { LanguageOverview } from "@/components/language-overview";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/site";
import { copy, type Locale } from "@/lib/content";

export function About({ locale }: { locale: Locale }) {
  const t = copy[locale];
  return (
    <section id="about" className="one-page-section container about-section" tabIndex={-1}>
      <Reveal variant="from-left">
        <SectionHeading title={t.aboutTitle} />
        <div className="about-layout">
          <div className="about-narrative">
            <p className="large-copy">{t.aboutBody}</p>
            <p className="about-secondary">{t.aboutSecondary}</p>
            <div className="about-personal">
              <Age label={t.aboutAgeUnit} />
            </div>
          </div>
          <DotPortrait alt={t.aboutPortraitAlt} />
          <LanguageOverview languages={t.aboutLanguages} label={t.aboutLanguage} />
        </div>
      </Reveal>
    </section>
  );
}
