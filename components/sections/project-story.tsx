import { Reveal } from "@/components/reveal";
import { Arrow, ProjectLogo } from "@/components/site";
import { copy, projectContent, projects, projectType, type Locale } from "@/lib/content";

export function ProjectStory({ locale, slug }: { locale: Locale; slug: string }) {
  const t = copy[locale];
  const content = projectContent(locale, slug);
  const project = projects.find((item) => item.slug === slug);
  return (
    <article id={slug} className={`case-study case-study-${slug}`} tabIndex={-1}>
      <Reveal
        className="case-study-layout"
        variant={slug === "erasmuscompass" ? "from-left" : "from-right"}
      >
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
