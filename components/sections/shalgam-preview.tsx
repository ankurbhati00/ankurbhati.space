"use client";

import { ArrowUpRight } from "lucide-react";
import { AnimatePresence, m, useReducedMotion } from "motion/react";
import { useState, type KeyboardEvent, type ReactNode } from "react";
import { getHost } from "@/lib/site";
import { cn } from "@/lib/utils";

export interface PreviewView {
  id: string;
  label: string;
  url: string;
  /** Server-rendered illustration; passed in so this client component stays small. */
  panel: ReactNode;
}

interface ShalgamPreviewProps {
  views: PreviewView[];
  caption?: string;
}

const tabId = (id: string) => `shalgam-tab-${id}`;
const panelId = (id: string) => `shalgam-panel-${id}`;

/** Browser-frame preview with Storefront / Admin tabs. */
export function ShalgamPreview({
  views,
  caption = "Illustrative interface, not a screenshot",
}: ShalgamPreviewProps) {
  const [activeId, setActiveId] = useState(views[0]?.id ?? "");
  const reduceMotion = useReducedMotion();
  const active = views.find((view) => view.id === activeId) ?? views[0];
  if (!active) return null;

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    const index = views.findIndex((view) => view.id === active.id);
    const offset = event.key === "ArrowRight" ? 1 : -1;
    const next = views[(index + offset + views.length) % views.length];
    if (!next) return;
    setActiveId(next.id);
    document.getElementById(tabId(next.id))?.focus();
  };

  return (
    <div className="rounded-2xl border border-border bg-subtle p-2 sm:p-3">
      <div className="flex flex-wrap items-center justify-between gap-3 px-1 pt-1 pb-3">
        <div
          role="tablist"
          aria-label="Shalgam preview"
          onKeyDown={onKeyDown}
          className="inline-flex rounded-lg border border-border bg-background p-0.5"
        >
          {views.map((view) => {
            const selected = view.id === active.id;
            return (
              <button
                key={view.id}
                type="button"
                role="tab"
                id={tabId(view.id)}
                aria-selected={selected}
                aria-controls={panelId(view.id)}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActiveId(view.id)}
                className={cn(
                  "rounded-md px-3 py-1.5 text-xs font-medium transition-colors",
                  selected
                    ? "bg-foreground text-background"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                {view.label}
              </button>
            );
          })}
        </div>
        <p className="font-mono text-[11px] text-muted-foreground">{caption}</p>
      </div>

      <div className="overflow-hidden rounded-xl border border-border bg-background shadow-card">
        <div className="flex items-center gap-3 border-b border-border bg-subtle px-3 py-2">
          <span aria-hidden="true" className="flex gap-1.5">
            <span className="size-2.5 rounded-full bg-border" />
            <span className="size-2.5 rounded-full bg-border" />
            <span className="size-2.5 rounded-full bg-border" />
          </span>
          <span className="flex min-w-0 flex-1 justify-center">
            <span className="truncate rounded-md border border-border bg-background px-3 py-1 font-mono text-[11px] text-muted-foreground">
              {getHost(active.url)}
            </span>
          </span>
          <a
            href={active.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs text-muted-foreground transition-colors hover:text-foreground"
          >
            Open
            <span className="sr-only"> {active.label} in a new tab</span>
            <ArrowUpRight aria-hidden="true" className="size-3.5" />
          </a>
        </div>

        <div
          role="tabpanel"
          id={panelId(active.id)}
          aria-labelledby={tabId(active.id)}
          tabIndex={0}
          className="relative"
        >
          <AnimatePresence mode="wait" initial={false}>
            <m.div
              key={active.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.18 }}
            >
              {active.panel}
            </m.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
