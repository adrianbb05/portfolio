import { Reveal } from "@/components/reveal";
import { ProjectCard, SectionHeading } from "@/components/site";
import { ProjectStory } from "@/components/sections/project-story";
import { copy, type Locale } from "@/lib/content";

export function Projects({ locale }: { locale: Locale }) {
  const t = copy[locale];
  return (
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
  );
}
