import { Container } from "@/components/container";
import { Reveal } from "@/components/motion/reveal";
import { Section } from "@/components/section";
import { SectionHeading } from "@/components/section-heading";
import { ExperienceItem } from "@/components/sections/experience-item";
import { portfolio } from "@/data/portfolio";

export function Experience() {
  return (
    <Section id="experience">
      <Container>
        <Reveal>
          <SectionHeading
            id="experience"
            index="02"
            eyebrow="Experience"
            title="Where I've been building."
          />
        </Reveal>
        <div className="mt-12 space-y-16 sm:mt-16">
          {portfolio.experience.map((item) => (
            <ExperienceItem key={item.id} experience={item} />
          ))}
        </div>
      </Container>
    </Section>
  );
}
