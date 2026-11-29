import { Container } from "@/components/container";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import type { NavLink } from "@/data/types";

interface NavbarProps {
  links: NavLink[];
}

/** Section links and the theme toggle. The page is short, so the bar doesn't stick. */
export function Navbar({ links }: NavbarProps) {
  return (
    <header>
      <Container className="flex min-h-16 items-center justify-between gap-4">
        <nav aria-label="Primary">
          <ul className="-ml-2 flex flex-wrap items-center">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="rounded-md px-2 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <ThemeToggle className="-mr-2" />
      </Container>
    </header>
  );
}
