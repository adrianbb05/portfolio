import type { CSSProperties } from "react";
import { GitHubAnimatedNumber } from "@/components/github-animated-number";
import { Reveal } from "@/components/reveal";
import { Arrow, SectionHeading } from "@/components/site";
import { github, type Locale } from "@/lib/content";
import { getGitHubProfile, getPublicPullRequestStats, getRecentPublicCommits } from "@/lib/github";

const text = {
  en: {
    title: "On GitHub.",
    intro: "A snapshot of my public GitHub profile, searchable history, and latest commits.",
    repositories: "Public repositories",
    followers: "People following me",
    following: "Accounts I follow",
    totalCommits: "Public commits",
    createdPrs: "Pull requests opened",
    mergedPrs: "My PRs merged",
    prFlow: "Pull request flow",
    scope:
      "GitHub search counts public commits on default branches and public PRs across available history. Private, deleted, and GitLab work is excluded.",
    commits: "Recent commits on public default branches",
    view: "View GitHub profile",
    unavailable: "GitHub data is unavailable right now. You can still view my profile directly.",
    loading: "Loading GitHub activity…",
    empty: "No public commits to show right now.",
  },
  de: {
    title: "Auf GitHub.",
    intro:
      "Ein Einblick in mein öffentliches GitHub-Profil, die durchsuchbare Historie und neueste Commits.",
    repositories: "Öffentliche Repositories",
    followers: "Personen, die mir folgen",
    following: "Accounts, denen ich folge",
    totalCommits: "Öffentliche Commits",
    createdPrs: "Pull Requests erstellt",
    mergedPrs: "Meine PRs gemergt",
    prFlow: "Pull-Request-Verlauf",
    scope:
      "Die GitHub-Suche zählt öffentliche Commits auf Standard-Branches und öffentliche PRs über die verfügbare Historie. Private, gelöschte und GitLab-Arbeiten fehlen.",
    commits: "Neueste Commits auf öffentlichen Standard-Branches",
    view: "GitHub-Profil ansehen",
    unavailable: "GitHub-Daten sind gerade nicht verfügbar. Mein Profil kannst du direkt ansehen.",
    loading: "GitHub-Aktivität wird geladen…",
    empty: "Zurzeit sind keine öffentlichen Commits verfügbar.",
  },
  es: {
    title: "En GitHub.",
    intro:
      "Una vista de mi perfil público de GitHub, su historial consultable y mis últimos commits.",
    repositories: "Repositorios públicos",
    followers: "Personas que me siguen",
    following: "Cuentas que sigo",
    totalCommits: "Commits públicos",
    createdPrs: "Pull requests creadas",
    mergedPrs: "Mis PRs fusionadas",
    prFlow: "Recorrido de pull requests",
    scope:
      "La búsqueda de GitHub cuenta commits públicos en ramas predeterminadas y PR públicas de todo el historial disponible. Excluye trabajo privado, eliminado y de GitLab.",
    commits: "Commits recientes en ramas predeterminadas públicas",
    view: "Ver perfil de GitHub",
    unavailable:
      "Los datos de GitHub no están disponibles ahora. Puedes visitar mi perfil directamente.",
    loading: "Cargando la actividad de GitHub…",
    empty: "No hay commits públicos para mostrar ahora.",
  },
} as const;

function GitHubShell({ locale, children }: { locale: Locale; children: React.ReactNode }) {
  const t = text[locale];
  return (
    <section id="github" className="one-page-section container github-section" tabIndex={-1}>
      <div className="github-heading">
        <SectionHeading title={t.title} text={t.intro} />
        <a href={github} target="_blank" rel="noopener noreferrer" className="text-link">
          {t.view} <Arrow diagonal />
        </a>
      </div>
      {children}
    </section>
  );
}

export function GitHubActivityFallback({ locale }: { locale: Locale }) {
  return (
    <GitHubShell locale={locale}>
      <p className="github-notice">{text[locale].loading}</p>
    </GitHubShell>
  );
}

export async function GitHubActivity({ locale }: { locale: Locale }) {
  const t = text[locale];
  const [profile, commitSearch, pullRequests] = await Promise.all([
    getGitHubProfile(),
    getRecentPublicCommits(),
    getPublicPullRequestStats(),
  ]);
  const totalCommits = commitSearch?.total ?? null;
  const prMaximum = Math.max(pullRequests.created ?? 0, pullRequests.merged ?? 0, 1);
  const prStats: { label: string; count: number | null }[] = [
    { label: t.createdPrs, count: pullRequests.created },
    { label: t.mergedPrs, count: pullRequests.merged },
  ];
  const visiblePrStats = prStats.filter(
    (stat): stat is { label: string; count: number } => stat.count !== null,
  );
  const profileStats: { label: string; count: number | null }[] = [
    { label: t.repositories, count: profile?.publicRepos ?? null },
    { label: t.followers, count: profile?.followers ?? null },
    { label: t.following, count: profile?.following ?? null },
  ];
  const visibleProfileStats = profileStats.filter(
    (stat): stat is { label: string; count: number } => stat.count !== null,
  );
  const hasStats =
    totalCommits !== null || visiblePrStats.length > 0 || visibleProfileStats.length > 0;
  const dateFormat = new Intl.DateTimeFormat(locale, {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });

  return (
    <GitHubShell locale={locale}>
      {hasStats && (
        <>
          <Reveal className="github-dashboard" variant="fade">
            {totalCommits !== null && (
              <div className="github-total">
                <span className="github-metric-label">{t.totalCommits}</span>
                <strong>
                  <GitHubAnimatedNumber value={totalCommits} locale={locale} />
                </strong>
                <div className="github-total-rule" aria-hidden="true">
                  <span />
                </div>
              </div>
            )}
            {visiblePrStats.length > 0 && (
              <div className="github-pr-flow">
                <h3>{t.prFlow}</h3>
                {visiblePrStats.map(({ label, count }) => (
                  <div className="github-pr-row" key={label}>
                    <div className="github-pr-row-head">
                      <span>{label}</span>
                      <strong>
                        <GitHubAnimatedNumber value={count} locale={locale} />
                      </strong>
                    </div>
                    <div className="github-pr-track" aria-hidden="true">
                      <span
                        style={{ "--bar-width": `${(count / prMaximum) * 100}%` } as CSSProperties}
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </Reveal>
          {visibleProfileStats.length > 0 && (
            <Reveal className="github-profile-strip" variant="fade">
              <dl>
                {visibleProfileStats.map(({ label, count }) => (
                  <div key={label}>
                    <dt>{label}</dt>
                    <dd>
                      <GitHubAnimatedNumber value={count} locale={locale} />
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          )}
          <p className="github-scope">{t.scope}</p>
        </>
      )}
      <Reveal className="github-commits" variant="fade">
        <h3>{t.commits}</h3>
        {commitSearch?.commits.length ? (
          <ul>
            {commitSearch.commits.map((commit) => (
              <li key={commit.sha}>
                <a href={commit.url} target="_blank" rel="noopener noreferrer">
                  <span className="github-commit-message">{commit.message}</span>
                  <span className="github-commit-meta">
                    <span>{commit.repository}</span>
                    <time dateTime={commit.date}>{dateFormat.format(new Date(commit.date))}</time>
                    <span className="github-sha">{commit.sha.slice(0, 7)}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        ) : (
          <p className="github-notice">{commitSearch ? t.empty : t.unavailable}</p>
        )}
      </Reveal>
    </GitHubShell>
  );
}
