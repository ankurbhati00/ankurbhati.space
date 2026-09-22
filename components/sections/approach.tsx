import { Blocks, Braces, Database, Gauge, GitBranch, MonitorSmartphone } from "lucide-react";
import type { ComponentType, SVGProps } from "react";
import { Container } from "@/components/container";
import { Reveal } from "@/components/motion/reveal";
import { Section } from "@/components/section";
import { SectionHeading } from "@/components/section-heading";
import { portfolio } from "@/data/portfolio";
import type { ApproachIcon } from "@/data/types";

const icons: Record<ApproachIcon, ComponentType<SVGProps<SVGSVGElement>>> = {
  components: Blocks,
  "server-state": Database,
  "client-state": Braces,
  rendering: Gauge,
  responsive: MonitorSmartphone,
  monorepo: GitBranch,
};

export function Approach() {
  return (
    <Section id="approach">
      <Container>
        <Reveal>
          <SectionHeading
            id="approach"
            index="05"
            eyebrow="Approach"
            title="How I think about frontend work."
            description="Patterns I keep coming back to, drawn from the products above."
          />
        </Reveal>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {portfolio.approach.map((item, index) => {
            const Icon = icons[item.icon];
            return (
              <Reveal key={item.id} delay={index * 0.05} className="h-full">
                <article className="h-full rounded-xl border border-border bg-card p-6 transition-[border-color,transform,box-shadow] duration-300 hover:-translate-y-0.5 hover:border-foreground/20 hover:shadow-card">
                  <span className="inline-flex size-9 items-center justify-center rounded-lg border border-border bg-subtle text-foreground">
                    <Icon aria-hidden="true" className="size-4" />
                  </span>
                  <h3 className="mt-5 font-medium tracking-tight">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}
