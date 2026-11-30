import { SectionHeading } from "@/components/site";
import { StackCarousel } from "@/components/technologies/stack-carousel";
import { copy, type Locale } from "@/lib/content";

export function Technologies({ locale }: { locale: Locale }) {
  const t = copy[locale];
  return (
    <section id="stack" className="one-page-section container stack-section" tabIndex={-1}>
      <SectionHeading title={t.stackTitle} text={t.stackSubtitle} />
      <div className="stack-contexts">
        {t.stackSlides.map((slide) => (
          <StackCarousel key={slide.id} slide={slide} />
        ))}
      </div>
    </section>
  );
}
