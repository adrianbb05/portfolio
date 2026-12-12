import { BrandMark } from "@/components/brand-mark";
import type { Locale } from "@/lib/content";

const story = {
  en: {
    title: "Why the lambda?",
    description:
      "With my Java experience, λ feels like a fitting mark: a concise way to express what code does. It reminds me to keep the solution clear and the person using it in mind.",
    steps: ["Problem", "Code", "Practical solution"],
  },
  de: {
    title: "Warum das Lambda?",
    description:
      "Durch meine Erfahrung mit Java ist λ für mich ein passendes Zeichen: Es drückt prägnant aus, was Code tut. Es erinnert mich daran, Lösungen klar zu halten und die Menschen im Blick zu behalten, die sie nutzen.",
    steps: ["Problem", "Code", "Praktische Lösung"],
  },
  es: {
    title: "¿Por qué lambda?",
    description:
      "Por mi experiencia con Java, λ me parece un símbolo adecuado: una forma concisa de expresar lo que hace el código. Me recuerda que debo crear soluciones claras pensando en quienes las usan.",
    steps: ["Problema", "Código", "Solución práctica"],
  },
} as const;

export function LambdaStory({ locale }: { locale: Locale }) {
  const t = story[locale];

  return (
    <section className="lambda-story container" aria-labelledby="lambda-story-title">
      <BrandMark className="lambda-story-symbol" />
      <div className="lambda-story-copy">
        <h2 id="lambda-story-title">{t.title}</h2>
        <p>{t.description}</p>
      </div>
      <ol className="lambda-story-steps">
        {t.steps.map((step) => (
          <li key={step}>{step}</li>
        ))}
      </ol>
    </section>
  );
}
