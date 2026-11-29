import { notFound } from "next/navigation";
import { Age } from "@/components/age";
import { LanguageOverview } from "@/components/language-overview";
import { Reveal } from "@/components/reveal";
import { Arrow, Contact, ProjectCard, ProjectLogo, SectionHeading } from "@/components/site";
import { StackCarousel } from "@/components/stack-carousel";
import {
  copy,
  experienceDates,
  isLocale,
  projectContent,
  projects,
  projectType,
  type Locale,
} from "@/lib/content";

function ProjectStory({ locale, slug }: { locale: Locale; slug: string }) {
  const t = copy[locale];
  const content = projectContent(locale, slug);
  const project = projects.find((item) => item.slug === slug);
  return (
    <article id={slug} className={`case-study case-study-${slug}`} tabIndex={-1}>
      <Reveal className="case-study-layout" variant={slug === "erasmuscompass" ? "from-left" : "from-right"}>
        <div className={`case-study-art detail-${slug}`} aria-hidden="true">
          <ProjectLogo slug={slug} />
        </div>
        <div className="case-study-copy">
          <span className="project-kind">{projectType(locale, slug)}</span>
          <h3>{content.title}</h3>
          <div className="case-study-facts">
            <div>
              <h4>{t.problem}</h4>
              <p>{content.problem}</p>
            </div>
            <div>
              <h4>{t.solution}</h4>
              <p>{content.solution}</p>
            </div>
            <div>
              <h4>{t.contribution}</h4>
              <p>{content.role}</p>
            </div>
          </div>
          <p className="case-study-source">{content.source}</p>
          {project?.url && (
            <a className="text-link" href={project.url} target="_blank" rel="noopener noreferrer">
              {t.visit} <Arrow diagonal />
            </a>
          )}
        </div>
      </Reveal>
    </article>
  );
}

export default async function Home({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = copy[locale];
  const dates = experienceDates[locale];

  return (
    <>
      <section id="top" className="hero container" tabIndex={-1}>
        <div className="hero-copy">
          <p className="hero-role">{t.heroEyebrow}</p>
          <h1>
            <span>{t.heroLine1}</span>
            <br />
            <em>{t.heroLine2}</em>
          </h1>
          <p>{t.heroText}</p>
        </div>
        <div className="hero-visual" aria-hidden="true">
          <div className="hero-grid" />
          <div className="orbit orbit-outer" />
          <div className="orbit orbit-inner" />
          <div className="hero-object">
            <span className="object-a">A</span>
            <span className="object-sheen" />
          </div>
        </div>
      </section>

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
            <LanguageOverview languages={t.aboutLanguages} label={t.aboutLanguage} />
          </div>
        </Reveal>
      </section>

      <section id="experience" className="one-page-section container experience-section" tabIndex={-1}>
        <Reveal variant="from-right">
          <SectionHeading title={t.experienceTitle} />
        </Reveal>

        <div className="timeline">
          <Reveal as="article" className="timeline-entry timeline-group" variant="rise">
            <div className="timeline-date">{dates[1].split(" — ")[0]} — {t.present}</div>
            <div className="timeline-content">
              <h3>encoway GmbH · Bremen</h3>
              <ul className="timeline-subroles">
                <li>
                  <span className="mono">{dates[0]} — {t.present}</span>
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
              <p>University of Bremen</p>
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

      <section id="projects" className="one-page-section container projects-section" tabIndex={-1}>
        <Reveal variant="rise">
          <SectionHeading title={t.projectsTitle} />
          <div className="project-grid">
            <ProjectCard locale={locale} slug="erasmuscompass" />
            <ProjectCard locale={locale} slug="applai" />
          </div>
        </Reveal>
        <ProjectStory locale={locale} slug="erasmuscompass" />
        <ProjectStory locale={locale} slug="applai" />
      </section>

      <section id="stack" className="one-page-section container stack-section" tabIndex={-1}>
        <Reveal variant="fade">
          <SectionHeading title={t.stackTitle} text={t.stackSubtitle} />
          <div className="stack-contexts">
            {t.stackSlides.map((slide) => (
              <StackCarousel key={slide.id} slide={slide} />
            ))}
          </div>
        </Reveal>
      </section>

      <Reveal variant="scale">
        <Contact locale={locale} />
      </Reveal>
      <a className="back-to-top" href="#top" aria-label={t.backToTop}>
        ↑
      </a>
    </>
  );
}
