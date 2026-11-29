import { Section } from "@/components/section";
import { portfolio } from "@/data/portfolio";

export function Skills() {
  return (
    <Section id="skills" title="Skills" delay={0.18}>
      <dl className="space-y-3 text-[0.9375rem] sm:space-y-1.5">
        {portfolio.skills.map((group) => (
          <div key={group.id} className="grid sm:grid-cols-[7rem_minmax(0,1fr)] sm:gap-4">
            <dt className="leading-6 font-medium">{group.label}</dt>
            <dd className="leading-6 text-muted-foreground">{group.skills.join(", ")}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
