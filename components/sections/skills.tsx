import { Container } from "@/components/container";
import { Reveal } from "@/components/motion/reveal";
import { Section } from "@/components/section";
import { SectionHeading } from "@/components/section-heading";
import { SkillGroup } from "@/components/sections/skill-group";
import { portfolio } from "@/data/portfolio";

export function Skills() {
  return (
    <Section id="skills">
      <Container>
        <Reveal>
          <SectionHeading
            id="skills"
            index="04"
            eyebrow="Skills"
            title="Tools I work with."
            description="The languages, frameworks and libraries I use day to day, grouped by where they sit in the stack."
          />
        </Reveal>
        <Reveal delay={0.05}>
          <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
            {portfolio.skills.map((group) => (
              <SkillGroup key={group.id} group={group} />
            ))}
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
