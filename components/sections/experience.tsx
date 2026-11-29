import { Section } from "@/components/section";
import { portfolio } from "@/data/portfolio";
import { formatDateRange } from "@/lib/dates";

export function Experience() {
  return (
    <Section id="experience" title="Experience" delay={0.06}>
      <div className="space-y-8">
        {portfolio.experience.map((job) => (
          <article key={job.id}>
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5">
              <h3 className="leading-6 font-medium">
                {job.role} at {job.company}
              </h3>
              <p className="text-sm text-muted-foreground tabular-nums">
                {formatDateRange(job.startDate, job.endDate)}
              </p>
            </div>
            <ul className="mt-3 list-disc space-y-2 pl-4 text-[0.9375rem] leading-relaxed text-foreground/80 marker:text-muted-foreground/60">
              {job.highlights.map((highlight) => (
                <li key={highlight} className="pl-1">
                  {highlight}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </Section>
  );
}
