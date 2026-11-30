import Image from "next/image";
import { LanguageSwitcher } from "@/components/language-switcher";
import { MobileMenu } from "@/components/mobile-menu";
import { SectionNav } from "@/components/section-nav";
import {
  copy,
  email,
  github,
  linkedin,
  projectContent,
  projectType,
  type Locale,
} from "@/lib/content";

export function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return <span aria-hidden="true">{diagonal ? "↗" : "→"}</span>;
}

export function Header({ locale }: { locale: Locale }) {
  const t = copy[locale];
  return (
    <header className="site-header">
      <div className="site-header-inner container">
        <a href="#top" className="wordmark" aria-label={`Adrian Batista · ${t.nav[0]}`}>
          <Image
            className="lambda-header-logo"
            src="/brand/adrian-lambda-expression.svg"
            alt=""
            width={515}
            height={92}
            unoptimized
            priority
          />
        </a>
        <SectionNav locale={locale} />
        <div className="header-actions">
          <LanguageSwitcher locale={locale} label={t.language} />
          <a className="header-contact" href={`mailto:${email}`}>
            {t.headerCta} <Arrow diagonal />
          </a>
        </div>
        <MobileMenu key={locale} locale={locale} />
      </div>
    </header>
  );
}

export function Footer({ locale }: { locale: Locale }) {
  const t = copy[locale];
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <div className="footer-brand">
            <Image
              className="lambda-footer-logo"
              src="/brand/adrian-lambda-symbol.svg"
              alt="Adrian Batista"
              width={440}
              height={92}
              unoptimized
            />
          </div>
        </div>
        <div className="footer-links">
          <a href={`mailto:${email}`}>
            {t.email} <Arrow diagonal />
          </a>
          <a href={linkedin} target="_blank" rel="noopener noreferrer">
            {t.linkedin} <Arrow diagonal />
          </a>
          <a href={github} target="_blank" rel="noopener noreferrer">
            {t.github} <Arrow diagonal />
          </a>
        </div>
        <div className="footer-bottom">
          <span>© 2026 Adrian Batista Beringer</span>
        </div>
      </div>
    </footer>
  );
}

export function SectionHeading({ title, text }: { title: string; text?: string }) {
  return (
    <div className="section-heading">
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  );
}

export function Contact({ locale }: { locale: Locale }) {
  const t = copy[locale];
  return (
    <section className="contact-section container" id="contact" tabIndex={-1}>
      <div className="contact-box">
        <div className="contact-main">
          <div>
            <h2>{t.contactTitle}</h2>
            <p>{t.contactText}</p>
          </div>
          <a className="button button-primary" href={`mailto:${email}`}>
            {t.email} <Arrow diagonal />
          </a>
        </div>
        <div className="contact-meta">
          <a href={`mailto:${email}`}>{email}</a>
          <div className="contact-meta-links">
            <a href={github} target="_blank" rel="noopener noreferrer">
              github.com/adrianbb05
            </a>
            <a href={linkedin} target="_blank" rel="noopener noreferrer">
              {t.linkedin} <Arrow diagonal />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ProjectCard({ locale, slug }: { locale: Locale; slug: string }) {
  const content = projectContent(locale, slug);
  return (
    <a href={`#${slug}`} className={`project-card project-card-compact project-${slug}`}>
      <div className="project-card-top">
        <span className="mono">{projectType(locale, slug)}</span>
        <span className="project-arrow" aria-hidden="true">
          ↓
        </span>
      </div>
      <div className="project-card-body">
        <h3>{content.title}</h3>
        <p>{content.short}</p>
      </div>
    </a>
  );
}

export function ProjectLogo({ slug }: { slug: string }) {
  const erasmus = slug === "erasmuscompass";
  return (
    <Image
      className={`project-logo project-logo-${slug}`}
      src={erasmus ? "/projects/erasmuscompass-logo.webp" : "/projects/applai-logo.svg"}
      alt=""
      width={erasmus ? 320 : 150}
      height={erasmus ? 299 : 246}
      sizes={erasmus ? "(max-width: 600px) 180px, 300px" : undefined}
      unoptimized={!erasmus}
    />
  );
}
