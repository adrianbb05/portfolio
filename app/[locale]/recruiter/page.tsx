import { notFound, redirect } from "next/navigation";
import { isLocale } from "@/lib/content";

export default async function LegacyRoute({ params }: PageProps<"/[locale]/recruiter">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  redirect(`/${locale}#experience`);
}
