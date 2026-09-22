"use client";

import { m, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

const EASE = [0.16, 1, 0.3, 1] as const;
const HIDDEN = { opacity: 0, y: 14 };
const VISIBLE = { opacity: 1, y: 0 };
const VIEWPORT = { once: true, margin: "0px 0px -64px 0px" };

interface RevealProps {
  children: ReactNode;
  className?: string;
  /** Seconds. Use small increments (0.05) to stagger siblings. */
  delay?: number;
  /** "view" animates when scrolled into view; "mount" animates immediately. */
  trigger?: "view" | "mount";
}

/**
 * Fade + slight upward reveal.
 *
 * Always renders the same motion element on the server and the client. Swapping
 * to a plain div under reduced motion would leave the server-rendered
 * `opacity: 0` in place after hydration, so reduced motion instead snaps
 * straight to the visible state.
 */
export function Reveal({ children, className, delay = 0, trigger = "view" }: RevealProps) {
  const instant = useReducedMotion() === true;
  const transition = instant ? { duration: 0 } : { duration: 0.5, delay, ease: EASE };
  const target =
    instant || trigger === "mount"
      ? { animate: VISIBLE }
      : { whileInView: VISIBLE, viewport: VIEWPORT };

  return (
    <m.div
      data-reveal=""
      className={className}
      initial={HIDDEN}
      transition={transition}
      {...target}
    >
      {children}
    </m.div>
  );
}
