/**
 * Decorative, fixed background: a faint grid with a soft light drifting
 * slowly behind it. CSS only (see globals.css); the light holds still when the
 * visitor prefers reduced motion.
 */
export function BackgroundGrid() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="grid-glow absolute top-0 left-0" />
      <div className="grid-lines absolute inset-0" />
    </div>
  );
}
