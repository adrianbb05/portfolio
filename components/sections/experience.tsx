import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/site";
import { copy, experienceDates, type Locale } from "@/lib/content";

export function Experience({ locale }: { locale: Locale }) {
  const t = copy[locale];
  const dates = experienceDates[locale];
  return (
    <section
      id="experience"
      className="one-page-section container experience-section"
      tabIndex={-1}
    >
      <Reveal variant="from-right">
        <SectionHeading title={t.experienceTitle} />
      </Reveal>

      <div className="timeline">
        <Reveal as="article" className="timeline-entry timeline-group" variant="rise">
          <div className="timeline-date">
            {dates[1].split(" — ")[0]} — {t.present}
          </div>
          <div className="timeline-content">
            <h3>encoway GmbH · Bremen</h3>
            <ul className="timeline-subroles">
              <li>
                <span className="mono">
                  {dates[0]} — {t.present}
                </span>
                <strong>{t.exp1}</strong>
              </li>
              <li>
                <span className="mono">{dates[1]}</span>
                <strong>{t.exp2}</strong>
              </li>
            </ul>
            <p className="timeline-summary">{t.encowaySummary}</p>
          </div>
        </Reveal>

        <Reveal as="article" className="timeline-entry" variant="rise" delay={70}>
          <div className="timeline-date">{dates[2]}</div>
          <div className="timeline-content">
            <h3>{t.exp3}</h3>
            <p>team neusta Unternehmensgruppe · Bremen</p>
          </div>
        </Reveal>

        <Reveal as="div" className="timeline-entry timeline-earlier" variant="rise" delay={140}>
          <div className="timeline-date">{t.earlierRoles}</div>
          <div className="timeline-content">
            <ul className="earlier-roles-list">
              <li>
                <span className="mono">{dates[3]}</span>
                <span>
                  <strong>{t.exp4}</strong> · THE CAMP DE MAR Hotel &amp; Resort
                </span>
              </li>
              <li>
                <span className="mono">{dates[4]}</span>
                <span>
                  <strong>{t.exp5}</strong> · ABOREA Resort
                </span>
              </li>
            </ul>
          </div>
        </Reveal>
      </div>

      <div className="education-block">
        <Reveal>
          <h3>{t.eduTitle}</h3>
        </Reveal>
        <div className="education-grid">
          <Reveal as="article" variant="rise">
            <span className="mono">2026 — 2029</span>
            <h4>{t.edu1}</h4>
            <p>{t.university}</p>
            <small>{t.edu1Note}</small>
          </Reveal>
          <Reveal as="article" variant="rise" delay={90}>
            <span className="mono">2023 — 2026</span>
            <h4>{t.edu2}</h4>
            <p>Schulzentrum SII Utbremen Bremen</p>
            <small>{t.edu2Note}</small>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
