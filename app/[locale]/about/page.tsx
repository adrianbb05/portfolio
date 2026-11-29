import { notFound, redirect } from "next/navigation";
import { isLocale } from "@/lib/content";

export default async function LegacyRoute({ params }: PageProps<"/[locale]/about">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  redirect(`/${locale}#about`);
}
