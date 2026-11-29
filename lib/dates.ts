const MONTH_YEAR = new Intl.DateTimeFormat("en", {
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

/** Parses "YYYY-MM" or "YYYY-MM-DD" as a UTC date. */
export function parseIsoDate(value: string): Date {
  const [year, month = "1", day = "1"] = value.split("-");
  return new Date(Date.UTC(Number(year), Number(month) - 1, Number(day)));
}

export function formatMonthYear(value: string): string {
  return MONTH_YEAR.format(parseIsoDate(value));
}

export function formatDateRange(start: string, end: string | null): string {
  return `${formatMonthYear(start)} – ${end ? formatMonthYear(end) : "Present"}`;
}

export function formatYearRange(start: string, end: string | null): string {
  const startYear = parseIsoDate(start).getUTCFullYear();
  const endYear = end ? parseIsoDate(end).getUTCFullYear() : "Present";
  return `${startYear} – ${endYear}`;
}

/**
 * Years of experience since `start`, rounded to the nearest whole year
 * (34 months → 3), with a minimum of 1.
 */
export function getExperienceYears(start: string, now: Date = new Date()): number {
  const startDate = parseIsoDate(start);
  const months =
    (now.getUTCFullYear() - startDate.getUTCFullYear()) * 12 +
    (now.getUTCMonth() - startDate.getUTCMonth());
  return Math.max(1, Math.round(months / 12));
}

/** "~3 years", "~4 years", … */
export function formatExperienceLabel(start: string, now?: Date): string {
  const years = getExperienceYears(start, now);
  return `~${years} ${years === 1 ? "year" : "years"}`;
}
