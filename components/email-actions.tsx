"use client";

import { useEffect, useRef, useState, type ComponentProps, type MouseEvent } from "react";
import { decodeEmail } from "@/lib/email";

const COPIED_RESET_MS = 2000;

interface EmailLinkProps extends Omit<ComponentProps<"a">, "href"> {
  /** From `encodeEmail`; never the plain address. */
  encoded: string;
}

/**
 * Opens the visitor's mail app. The mailto URL is built only on click, so the
 * address isn't in the markup; without JavaScript the link falls back to the
 * contact section.
 */
export function EmailLink({ encoded, onClick, ...props }: EmailLinkProps) {
  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);
    if (event.defaultPrevented) return;
    event.preventDefault();
    window.location.href = `mailto:${decodeEmail(encoded)}`;
  };

  return <a href="#contact" onClick={handleClick} {...props} />;
}

interface CopyEmailButtonProps {
  encoded: string;
  className?: string;
}

/** Copies the address for visitors who use webmail instead of a mail app. */
export function CopyEmailButton({ encoded, className }: CopyEmailButtonProps) {
  const [copied, setCopied] = useState(false);
  const resetTimer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(resetTimer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(decodeEmail(encoded));
      setCopied(true);
      window.clearTimeout(resetTimer.current);
      resetTimer.current = window.setTimeout(() => setCopied(false), COPIED_RESET_MS);
    } catch {
      // Clipboard unavailable (insecure context or permission denied); "Send an email" still works.
    }
  };

  return (
    <button type="button" onClick={copy} className={className}>
      <span aria-live="polite">{copied ? "Copied" : "Copy address"}</span>
    </button>
  );
}
