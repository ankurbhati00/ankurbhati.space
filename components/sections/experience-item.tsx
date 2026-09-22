import { MapPin } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import { ProfessionalProject } from "@/components/sections/professional-project";
import type { Experience } from "@/data/types";
import { formatDateRange } from "@/lib/dates";

interface ExperienceItemProps {
  experience: Experience;
}

export function ExperienceItem({ experience }: ExperienceItemProps) {
  return (
    <Reveal>
      <article className="grid gap-8 border-t border-border pt-8 lg:grid-cols-12 lg:gap-12">
        <div className="min-w-0 lg:col-span-4">
          <div className="lg:sticky lg:top-24">
            <p className="font-mono text-xs tracking-[0.16em] text-muted-foreground uppercase">
              {formatDateRange(experience.startDate, experience.endDate)}
            </p>
            <h3 className="mt-3 text-2xl font-semibold tracking-tight">{experience.role}</h3>
            <p className="mt-1 text-base text-foreground/80">{experience.company}</p>
            <p className="mt-2 flex items-center gap-1.5 text-sm text-muted-foreground">
              <MapPin aria-hidden="true" className="size-3.5 shrink-0" />
              {experience.location}
            </p>
          </div>
        </div>

        <div className="min-w-0 lg:col-span-8">
          <p className="text-base leading-relaxed text-muted-foreground sm:text-[1.0625rem]">
            {experience.summary}
          </p>
          <ul className="mt-6 space-y-3">
            {experience.highlights.map((highlight) => (
              <li
                key={highlight}
                className="flex gap-3 text-[0.9375rem] leading-relaxed text-foreground/85"
              >
                <span aria-hidden="true" className="mt-[0.6em] size-1.5 shrink-0 rounded-full bg-accent" />
                {highlight}
              </li>
            ))}
          </ul>

          <div className="mt-10">
            <p className="font-mono text-xs tracking-[0.16em] text-muted-foreground uppercase">
              Projects at {experience.companyShort}
            </p>
            <div className="mt-4 border-t border-border">
              {experience.projects.map((project, index) => (
                <ProfessionalProject
                  key={project.id}
                  project={project}
                  index={index}
                  defaultOpen={index === 0}
                />
              ))}
            </div>
          </div>
        </div>
      </article>
    </Reveal>
  );
}
