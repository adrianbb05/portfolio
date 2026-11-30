import { TechCard } from "@/components/technologies/tech-card";
import { type StackSlide } from "@/lib/content";

export function TechCards({
  slide,
  duplicate = false,
}: {
  slide: StackSlide;
  duplicate?: boolean;
}) {
  return (
    <ul className="tech-carousel-group" aria-hidden={duplicate || undefined}>
      {slide.items.map((item) => (
        <TechCard key={`${slide.id}-${duplicate ? "copy" : "main"}-${item.name}`} item={item} />
      ))}
    </ul>
  );
}
