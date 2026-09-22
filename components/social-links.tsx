import { Mail } from "lucide-react";
import type { ComponentType, SVGProps } from "react";
import { GitHubIcon, LinkedInIcon } from "@/components/icons/brand-icons";
import type { SocialId, SocialLink } from "@/data/types";
import { cn } from "@/lib/utils";

const icons: Record<SocialId, ComponentType<SVGProps<SVGSVGElement>>> = {
  github: GitHubIcon,
  linkedin: LinkedInIcon,
  mail: Mail,
};

interface SocialLinksProps {
  links: SocialLink[];
  /** "icon" renders icon-only buttons; "text" renders icon + label. */
  variant?: "icon" | "text";
  className?: string;
}

export function SocialLinks({ links, variant = "icon", className }: SocialLinksProps) {
  const iconOnly = variant === "icon";
  return (
    <ul className={cn("flex items-center", iconOnly ? "gap-1" : "gap-5", className)}>
      {links.map((link) => {
        const Icon = icons[link.id];
        const external = !link.href.startsWith("mailto:");
        return (
          <li key={link.id}>
            <a
              href={link.href}
              target={external ? "_blank" : undefined}
              rel={external ? "noopener noreferrer" : undefined}
              aria-label={iconOnly ? link.label : undefined}
              className={cn(
                "transition-colors",
                iconOnly
                  ? "inline-flex size-9 items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground"
                  : "inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground",
              )}
            >
              <Icon className="size-4" aria-hidden="true" />
              {iconOnly ? null : link.label}
            </a>
          </li>
        );
      })}
    </ul>
  );
}
