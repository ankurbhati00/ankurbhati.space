import { Disclosure } from "@/components/disclosure";
import { Badge } from "@/components/ui/badge";
import type { ProfessionalProject as ProfessionalProjectData } from "@/data/types";

interface ProfessionalProjectProps {
  project: ProfessionalProjectData;
  index: number;
  defaultOpen?: boolean;
}

/** One company project inside the experience timeline; expands to show contributions. */
export function ProfessionalProject({ project, index, defaultOpen = false }: ProfessionalProjectProps) {
  const number = String(index + 1).padStart(2, "0");

  return (
    <Disclosure
      defaultOpen={defaultOpen}
      className="border-b border-border py-5"
      summary={
        <span className="flex gap-4 sm:gap-6">
          <span className="w-6 shrink-0 font-mono text-xs leading-7 text-muted-foreground tabular-nums">
            {number}
          </span>
          <span className="block min-w-0 flex-1">
            <span className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <span className="text-lg font-medium tracking-tight">{project.name}</span>
              <span className="text-sm text-muted-foreground">{project.category}</span>
            </span>
            <span className="mt-1.5 block text-sm leading-relaxed text-muted-foreground">
              {project.summary}
            </span>
          </span>
        </span>
      }
    >
      <div className="pl-10 sm:pl-12">
        <p className="font-mono text-[11px] tracking-[0.16em] text-muted-foreground uppercase">
          What I built
        </p>
        <ul className="mt-3 space-y-2.5">
          {project.contributions.map((contribution) => (
            <li
              key={contribution}
              className="flex gap-3 text-[0.9375rem] leading-relaxed text-foreground/85"
            >
              <span aria-hidden="true" className="mt-[0.6em] size-1.5 shrink-0 rounded-full bg-accent" />
              {contribution}
            </li>
          ))}
        </ul>
        <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technologies">
          {project.technologies.map((technology) => (
            <li key={technology}>
              <Badge>{technology}</Badge>
            </li>
          ))}
        </ul>
      </div>
    </Disclosure>
  );
}
