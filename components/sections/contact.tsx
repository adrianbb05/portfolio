import { Reveal } from "@/components/reveal";
import { Contact as ContactDetails } from "@/components/site";
import { copy, type Locale } from "@/lib/content";

export function Contact({ locale }: { locale: Locale }) {
  const t = copy[locale];
  return (
    <>
      <Reveal variant="scale">
        <ContactDetails locale={locale} />
      </Reveal>
      <a className="back-to-top" href="#top" aria-label={t.backToTop}>
        ↑
      </a>
    </>
  );
}
