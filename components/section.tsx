import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

interface SectionProps extends ComponentProps<"section"> {
  id: string;
}

/** Page section with consistent vertical rhythm; labelled by `${id}-heading`. */
export function Section({ id, className, ...props }: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className={cn("border-t border-border py-20 sm:py-24 lg:py-28", className)}
      {...props}
    />
  );
}
