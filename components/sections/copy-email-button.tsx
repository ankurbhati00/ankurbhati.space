"use client";

import { Check, Copy } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const RESET_DELAY_MS = 2000;

interface CopyEmailButtonProps {
  email: string;
}

/** Shows the address as a mailto link with a one-click copy action beside it. */
export function CopyEmailButton({ email }: CopyEmailButtonProps) {
  const [copied, setCopied] = useState(false);
  const resetTimer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(resetTimer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.clearTimeout(resetTimer.current);
      resetTimer.current = window.setTimeout(() => setCopied(false), RESET_DELAY_MS);
    } catch {
      // Clipboard unavailable (insecure context or permission denied); the mailto link still works.
    }
  };

  return (
    <div className="inline-flex max-w-full flex-wrap items-center justify-center gap-1 rounded-lg border border-border bg-card p-1 pl-3">
      <a
        href={`mailto:${email}`}
        className="font-mono text-xs text-foreground transition-colors hover:text-accent sm:text-sm"
      >
        {email}
      </a>
      <button
        type="button"
        onClick={copy}
        className="inline-flex h-8 items-center gap-1.5 rounded-md px-2.5 text-xs font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
      >
        {copied ? (
          <Check aria-hidden="true" className="size-3.5 text-success" />
        ) : (
          <Copy aria-hidden="true" className="size-3.5" />
        )}
        <span aria-live="polite">{copied ? "Copied" : "Copy"}</span>
      </button>
    </div>
  );
}
