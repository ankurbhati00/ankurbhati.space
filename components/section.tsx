import type { ReactNode } from "react";
import { Reveal } from "@/components/motion/reveal";

interface SectionProps {
  id: string;
  title: string;
  children: ReactNode;
  /** Seconds; staggers the single page-load reveal. */
  delay?: number;
}

/**
 * Page section with its title in a narrow left gutter from `sm` up, stacked
 * above the content on phones. Labelled by `${id}-heading`.
 */
export function Section({ id, title, children, delay = 0 }: SectionProps) {
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className="py-8 sm:py-10">
      <Reveal
        trigger="mount"
        delay={delay}
        className="grid gap-3 sm:grid-cols-[7rem_minmax(0,1fr)] sm:gap-8"
      >
        <h2 id={`${id}-heading`} className="text-sm leading-6 font-medium text-muted-foreground">
          {title}
        </h2>
        <div className="min-w-0">{children}</div>
      </Reveal>
    </section>
  );
}
