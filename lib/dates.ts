const MONTH_YEAR = new Intl.DateTimeFormat("en", {
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

const MONTHS_PER_HALF_YEAR = 6;

/** Parses "YYYY-MM" or "YYYY-MM-DD" as a UTC date. */
export function parseIsoDate(value: string): Date {
  const [year, month = "1", day = "1"] = value.split("-");
  return new Date(Date.UTC(Number(year), Number(month) - 1, Number(day)));
}

export function formatMonthYear(value: string): string {
  return MONTH_YEAR.format(parseIsoDate(value));
}

export function formatDateRange(start: string, end: string | null): string {
  return `${formatMonthYear(start)} — ${end ? formatMonthYear(end) : "Present"}`;
}

export function formatYearRange(start: string, end: string | null): string {
  const startYear = parseIsoDate(start).getUTCFullYear();
  const endYear = end ? parseIsoDate(end).getUTCFullYear() : "Present";
  return `${startYear} — ${endYear}`;
}

/**
 * Years of experience since `start`, floored to the nearest half year so the
 * figure is never rounded up (32 months → 2.5).
 */
export function getExperienceYears(start: string, now: Date = new Date()): number {
  const startDate = parseIsoDate(start);
  const months =
    (now.getUTCFullYear() - startDate.getUTCFullYear()) * 12 +
    (now.getUTCMonth() - startDate.getUTCMonth());
  return Math.floor(months / MONTHS_PER_HALF_YEAR) / 2;
}

/** "2.5+ years", "3+ years", … */
export function formatExperienceLabel(start: string, now?: Date): string {
  return `${getExperienceYears(start, now)}+ years`;
}
