import { BrandMark } from "@/components/brand-mark";
import type { Locale } from "@/lib/content";

const concept = {
  en: {
    title: "From a problem to code to a product people use",
    steps: ["Problem", "Code", "Product people use"],
  },
  de: {
    title: "Vom Problem über Code zum Produkt, das Menschen nutzen",
    steps: ["Problem", "Code", "Produkt, das Menschen nutzen"],
  },
  es: {
    title: "Del problema al código y a un producto que la gente usa",
    steps: ["Problema", "Código", "Producto que la gente usa"],
  },
} as const;

export function BrandObject({ locale }: { locale: Locale }) {
  const t = concept[locale];
  return (
    <div className="brand-display">
      <div className="brand-identity">
        <div className="brand-logo-frame" aria-hidden="true">
          <BrandMark className="brand-hero-mark" />
        </div>
        <ol className="brand-concept" aria-label={t.title}>
          {t.steps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      </div>
    </div>
  );
}
