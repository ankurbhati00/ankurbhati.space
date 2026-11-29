import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

/** Underlined inline link; external URLs open in a new tab. */
export function TextLink({ href, className, ...props }: ComponentProps<"a">) {
  const external = href?.startsWith("http") ?? false;
  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className={cn(
        "rounded-sm underline decoration-border decoration-1 underline-offset-4 transition-colors hover:text-foreground hover:decoration-current",
        className,
      )}
      {...props}
    />
  );
}
