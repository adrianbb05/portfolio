import { notFound } from "next/navigation";
import { Suspense } from "react";
import { About } from "@/components/sections/about";
import { Contact } from "@/components/sections/contact";
import { Experience } from "@/components/sections/experience";
import { Hero } from "@/components/sections/hero";
import { LambdaStory } from "@/components/sections/lambda-story";
import { GitHubActivity, GitHubActivityFallback } from "@/components/sections/github-activity";
import { Projects } from "@/components/sections/projects";
import { Technologies } from "@/components/sections/technologies";
import { github, isLocale, linkedin } from "@/lib/content";
import { getSiteUrl } from "@/lib/site-url";

export default async function Home({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  if (!isLocale(locale)) {
    notFound();
  }

  const siteUrl = getSiteUrl();
  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Adrián Batista Beringer",
    alternateName: ["Adrián Batista", "Adrian Batista", "Adrian Batista Beringer"],
    url: siteUrl ? new URL(`/${locale}`, siteUrl).toString() : undefined,
    jobTitle: {
      en: "Software developer",
      de: "Softwareentwickler",
      es: "Desarrollador de software",
    }[locale],
    sameAs: [github, linkedin],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, "\\u003c") }}
      />
      <Hero locale={locale} />
      <LambdaStory locale={locale} />
      <About locale={locale} />
      <Experience locale={locale} />
      <Projects locale={locale} />
      <Technologies locale={locale} />
      <Suspense fallback={<GitHubActivityFallback locale={locale} />}>
        <GitHubActivity locale={locale} />
      </Suspense>
      <Contact locale={locale} />
    </>
  );
}
