"use client";

import { m } from "motion/react";
import { Container } from "@/components/container";
import type { NavLink } from "@/data/types";
import { cn } from "@/lib/utils";

const EASE = [0.16, 1, 0.3, 1] as const;

interface MobileMenuProps {
  links: NavLink[];
  activeId: string | null;
  reduceMotion: boolean;
  onNavigate: () => void;
}

/** Rendered inside AnimatePresence; sits directly under the 4rem navbar. */
export function MobileMenu({ links, activeId, reduceMotion, onNavigate }: MobileMenuProps) {
  const transition = { duration: reduceMotion ? 0 : 0.25, ease: EASE };

  return (
    <m.div
      key="mobile-menu"
      className="fixed inset-x-0 top-16 bottom-0 z-40 md:hidden"
      initial="hidden"
      animate="visible"
      exit="hidden"
      variants={{ hidden: { opacity: 0 }, visible: { opacity: 1 } }}
      transition={transition}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-background/60 backdrop-blur-sm"
        onClick={onNavigate}
      />
      <m.nav
        id="mobile-menu"
        aria-label="Primary"
        variants={{ hidden: { y: -8 }, visible: { y: 0 } }}
        transition={transition}
        className="relative border-b border-border bg-background shadow-card"
      >
        <Container className="py-3">
          <ul className="flex flex-col">
            {links.map((link, index) => {
              const active = link.href.slice(1) === activeId;
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={onNavigate}
                    aria-current={active ? "location" : undefined}
                    className={cn(
                      "flex items-center justify-between rounded-md px-2 py-3 text-base font-medium transition-colors hover:bg-muted",
                      active ? "text-foreground" : "text-muted-foreground",
                    )}
                  >
                    <span>{link.label}</span>
                    <span className="font-mono text-xs text-muted-foreground tabular-nums">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
        </Container>
      </m.nav>
    </m.div>
  );
}
