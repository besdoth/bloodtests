import { prisma } from "@/lib/db";

// Full data bundle for a client: profile + every draw (oldest first) with all
// readings and their biomarker definitions.
export async function getClientBundle(clientId: string) {
  return prisma.client.findUnique({
    where: { id: clientId },
    include: {
      testDates: {
        orderBy: { collectedAt: "asc" },
        include: {
          readings: {
            include: { biomarker: true },
          },
        },
      },
    },
  });
}

export type ClientBundle = NonNullable<Awaited<ReturnType<typeof getClientBundle>>>;
export type Draw = ClientBundle["testDates"][number];

// Wellness % shown in the gauge: 50% means biological age == chronological age;
// every year younger adds ~6 points (capped 3–99).
export function wellnessPercent(biologicalAge: number, chronologicalAge: number) {
  const delta = chronologicalAge - biologicalAge;
  return Math.max(3, Math.min(99, Math.round(50 + delta * 6)));
}

// Next recommended draw: 3 months after the most recent one.
export function nextDrawDate(last: Date): Date {
  const d = new Date(last);
  d.setMonth(d.getMonth() + 3);
  return d;
}
