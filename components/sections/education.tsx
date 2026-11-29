import { Section } from "@/components/section";
import { portfolio } from "@/data/portfolio";
import type { Education as EducationEntry } from "@/data/types";
import { formatYearRange } from "@/lib/dates";

function formatPeriod({ startDate, endDate }: EducationEntry): string {
  return startDate ? formatYearRange(startDate, endDate) : "In progress";
}

export function Education() {
  return (
    <Section id="education" title="Education" delay={0.24}>
      <ul className="space-y-4">
        {portfolio.education.map((entry) => (
          <li
            key={entry.degree}
            className="flex flex-wrap items-baseline justify-between gap-x-4"
          >
            <div className="min-w-0">
              <p className="leading-6 font-medium">{entry.degree}</p>
              <p className="text-sm leading-6 text-muted-foreground">
                {entry.location ? `${entry.institution}, ${entry.location}` : entry.institution}
              </p>
            </div>
            <p className="text-sm text-muted-foreground tabular-nums">{formatPeriod(entry)}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
