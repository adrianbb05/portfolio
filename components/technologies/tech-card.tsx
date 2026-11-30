import { type StackTechItem } from "@/lib/content";

export function TechCard({ item }: { item: StackTechItem }) {
  return (
    <li className="stack-tech-card">
      <span className="mono">{item.role}</span>
      <h4>{item.name}</h4>
      <p>{item.detail}</p>
    </li>
  );
}
