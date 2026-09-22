import { GraduationCap } from "lucide-react";
import { Container } from "@/components/container";
import { Reveal } from "@/components/motion/reveal";
import { Section } from "@/components/section";
import { SectionHeading } from "@/components/section-heading";
import { portfolio } from "@/data/portfolio";
import { formatYearRange } from "@/lib/dates";

export function About() {
  const { profile, quickFacts, education } = portfolio;
  const [degree] = education;

  return (
    <Section id="about">
      <Container className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="min-w-0 lg:col-span-7">
          <Reveal>
            <SectionHeading
              id="about"
              index="01"
              eyebrow="About"
              title="I build the interfaces that make complex platforms usable."
            />
          </Reveal>
          <Reveal delay={0.05}>
            <div className="mt-8 space-y-5 text-base leading-relaxed text-muted-foreground sm:text-[1.0625rem]">
              {profile.about.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="min-w-0 lg:col-span-5 lg:pt-8">
          <dl className="grid gap-3 sm:grid-cols-2">
            {quickFacts.map((fact) => (
              <div key={fact.label} className="rounded-xl border border-border bg-card p-5">
                <dt className="font-mono text-[11px] tracking-[0.16em] text-muted-foreground uppercase">
                  {fact.label}
                </dt>
                <dd className="mt-2 text-lg font-medium tracking-tight">{fact.value}</dd>
              </div>
            ))}
          </dl>
          {degree ? (
            <div className="mt-3 flex items-start gap-4 rounded-xl border border-border p-5">
              <GraduationCap
                aria-hidden="true"
                className="mt-0.5 size-4 shrink-0 text-muted-foreground"
              />
              <div className="min-w-0">
                <p className="font-mono text-[11px] tracking-[0.16em] text-muted-foreground uppercase">
                  Education
                </p>
                <p className="mt-2 font-medium tracking-tight">{degree.degree}</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  {degree.institution}, {degree.location} ·{" "}
                  {formatYearRange(degree.startDate, degree.endDate)}
                </p>
              </div>
            </div>
          ) : null}
        </Reveal>
      </Container>
    </Section>
  );
}
