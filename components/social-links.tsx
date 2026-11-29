import { Mail } from "lucide-react";
import type { ComponentType, SVGProps } from "react";
import { EmailLink } from "@/components/email-actions";
import { GitHubIcon, LinkedInIcon } from "@/components/icons/brand-icons";
import type { SocialId, SocialLink } from "@/data/types";
import { cn } from "@/lib/utils";

const icons: Record<SocialId, ComponentType<SVGProps<SVGSVGElement>>> = {
  github: GitHubIcon,
  linkedin: LinkedInIcon,
};

interface SocialLinksProps {
  links: SocialLink[];
  /** From `encodeEmail`; adds an email entry that never puts the address in the HTML. */
  email?: string;
  /** "icon" renders icon-only buttons; "text" renders icon + label. */
  variant?: "icon" | "text";
  className?: string;
}

export function SocialLinks({ links, email, variant = "icon", className }: SocialLinksProps) {
  const iconOnly = variant === "icon";
  const itemClassName = cn(
    "transition-colors",
    iconOnly
      ? "inline-flex size-9 items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground"
      : "inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground",
  );

  return (
    <ul className={cn("flex items-center", iconOnly ? "gap-1" : "gap-5", className)}>
      {links.map((link) => {
        const Icon = icons[link.id];
        return (
          <li key={link.id}>
            <a
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={iconOnly ? link.label : undefined}
              className={itemClassName}
            >
              <Icon className="size-4" aria-hidden="true" />
              {iconOnly ? null : link.label}
            </a>
          </li>
        );
      })}
      {email ? (
        <li>
          <EmailLink
            encoded={email}
            aria-label={iconOnly ? "Email" : undefined}
            className={itemClassName}
          >
            <Mail className="size-4" aria-hidden="true" />
            {iconOnly ? null : "Email"}
          </EmailLink>
        </li>
      ) : null}
    </ul>
  );
}
