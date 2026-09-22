import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  /** Matches the parent Section id; renders the `${id}-heading` anchor. */
  id: string;
  index: string;
  eyebrow: string;
  title: ReactNode;
  description?: string;
  align?: "start" | "center";
  className?: string;
}

export function SectionHeading({
  id,
  index,
  eyebrow,
  title,
  description,
  align = "start",
  className,
}: SectionHeadingProps) {
  const centered = align === "center";
  return (
    <div className={cn("max-w-2xl", centered && "mx-auto text-center", className)}>
      <p
        className={cn(
          "flex items-center gap-3 font-mono text-xs tracking-[0.18em] text-muted-foreground uppercase",
          centered && "justify-center",
        )}
      >
        <span className="text-accent">{index}</span>
        <span aria-hidden="true" className="h-px w-6 bg-border" />
        {eyebrow}
      </p>
      <h2
        id={`${id}-heading`}
        className="mt-4 text-3xl font-semibold tracking-tight text-balance sm:text-4xl"
      >
        {title}
      </h2>
      {description ? (
        <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
          {description}
        </p>
      ) : null}
    </div>
  );
}
