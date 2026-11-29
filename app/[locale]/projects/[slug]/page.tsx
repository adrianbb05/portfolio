import { notFound, redirect } from "next/navigation";
import { isLocale, locales, projects } from "@/lib/content";

export function generateStaticParams() {
  return locales.flatMap(locale => projects.map(project => ({ locale, slug: project.slug })));
}

export default async function LegacyProject({ params }: PageProps<"/[locale]/projects/[slug]">) {
  const { locale, slug } = await params;
  if (!isLocale(locale) || !projects.some(project => project.slug === slug)) notFound();
  redirect(`/${locale}#${slug}`);
}
