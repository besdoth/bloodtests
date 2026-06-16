// Period selector for the trends view. Each option chooses how far back to
// show results, matching the quarterly / 6-monthly / yearly testing cadence.

export type PeriodKey = "quarterly" | "semiannual" | "yearly";

export const PERIOD_OPTIONS: {
  key: PeriodKey;
  label: string;
  short: string;
  months: number | null; // null = all time
}[] = [
  { key: "quarterly", label: "Quarterly", short: "12M", months: 12 },
  { key: "semiannual", label: "6-Monthly", short: "24M", months: 24 },
  { key: "yearly", label: "Yearly", short: "All", months: null },
];

export function isPeriodKey(value: string | undefined): value is PeriodKey {
  return value === "quarterly" || value === "semiannual" || value === "yearly";
}

export function cutoffDate(months: number | null, now = new Date()): Date | null {
  if (months === null) return null;
  const d = new Date(now);
  d.setMonth(d.getMonth() - months);
  return d;
}
