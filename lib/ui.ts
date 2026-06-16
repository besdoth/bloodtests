// Small presentation helpers shared across components.

export function greeting(date = new Date()): string {
  const h = date.getHours();
  if (h < 12) return "Good morning";
  if (h < 18) return "Good afternoon";
  return "Good evening";
}

export function firstName(fullName: string): string {
  return fullName.trim().split(/\s+/)[0] ?? fullName;
}

export function ageFromDob(dob: Date, now = new Date()): number {
  let age = now.getFullYear() - dob.getFullYear();
  const m = now.getMonth() - dob.getMonth();
  if (m < 0 || (m === 0 && now.getDate() < dob.getDate())) age--;
  return age;
}

export type ReadingStatus = "low" | "normal" | "high" | "unknown";

export function statusFor(
  value: number,
  refLow: number | null,
  refHigh: number | null,
): ReadingStatus {
  if (refLow === null && refHigh === null) return "unknown";
  if (refLow !== null && value < refLow) return "low";
  if (refHigh !== null && value > refHigh) return "high";
  return "normal";
}

export const STATUS_COLOR: Record<ReadingStatus, string> = {
  low: "#38bdf8", // sky
  normal: "#34d399", // emerald
  high: "#fb7185", // rose
  unknown: "#94a3b8", // slate
};

export const STATUS_LABEL: Record<ReadingStatus, string> = {
  low: "Below range",
  normal: "In range",
  high: "Above range",
  unknown: "No range",
};

export function formatDate(d: Date | string): string {
  const date = typeof d === "string" ? new Date(d) : d;
  return date.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export function formatShortDate(d: Date | string): string {
  const date = typeof d === "string" ? new Date(d) : d;
  return date.toLocaleDateString("en-GB", { month: "short", year: "2-digit" });
}
