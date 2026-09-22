"use client";

import { useEffect, useState } from "react";

/** A thin band a third of the way down the viewport decides the active section. */
const OBSERVER_OPTIONS: IntersectionObserverInit = {
  rootMargin: "-35% 0px -60% 0px",
  threshold: 0,
};

/** Returns the id of the section currently crossing the upper third of the viewport. */
export function useActiveSection(ids: readonly string[]): string | null {
  const [activeId, setActiveId] = useState<string | null>(null);
  const key = ids.join("|");

  useEffect(() => {
    const targets = key
      .split("|")
      .map((id) => document.getElementById(id))
      .filter((element): element is HTMLElement => element !== null);
    if (targets.length === 0) return;

    const visible = new Set<string>();
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) visible.add(entry.target.id);
        else visible.delete(entry.target.id);
      }
      const current = targets.find((target) => visible.has(target.id));
      setActiveId(current ? current.id : null);
    }, OBSERVER_OPTIONS);

    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, [key]);

  return activeId;
}
