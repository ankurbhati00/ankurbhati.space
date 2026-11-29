import { Container } from "@/components/container";
import { SocialLinks } from "@/components/social-links";
import type { SocialLink } from "@/data/types";

interface FooterProps {
  name: string;
  links: SocialLink[];
  /** From `encodeEmail`. */
  email: string;
}

export function Footer({ name, links, email }: FooterProps) {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-border">
      <Container className="flex flex-col gap-4 py-8 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-muted-foreground">
          © {year} {name}
        </p>
        <SocialLinks links={links} email={email} variant="text" />
      </Container>
    </footer>
  );
}
