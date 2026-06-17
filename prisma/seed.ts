import "dotenv/config";
import bcrypt from "bcryptjs";
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";
import { PrismaClient } from "../app/generated/prisma/client";
import { BIOMARKERS } from "../lib/biomarkers";

const adapter = new PrismaBetterSqlite3({
  url: process.env.DATABASE_URL ?? "file:./dev.db",
});
const prisma = new PrismaClient({ adapter });

// Quarterly draw dates (oldest -> newest) and the lab-reported biological age
// for each. Anna is chronologically ~38; her biological age improves over time.
const DRAWS: { date: string; biologicalAge: number }[] = [
  { date: "2024-11-15", biologicalAge: 42 },
  { date: "2025-02-15", biologicalAge: 41 },
  { date: "2025-05-15", biologicalAge: 40 },
  { date: "2025-08-15", biologicalAge: 38.5 },
  { date: "2025-11-15", biologicalAge: 37 },
  { date: "2026-02-15", biologicalAge: 35.5 },
  { date: "2026-05-15", biologicalAge: 34 },
];

// [start, end] values, linearly interpolated across the draws so the trend
// charts tell a clear "health improving" story (several markers move into range).
const TRENDS: Record<string, [number, number]> = {
  // Complete Blood Count
  wbc: [6.9, 6.2],
  rbc: [4.9, 5.0],
  hemoglobin: [14.8, 15.2],
  hematocrit: [44, 46],
  mcv: [89, 88],
  mch: [29.5, 29.8],
  mchc: [33.5, 34.0],
  rdw: [13.8, 12.9],
  platelets: [250, 265],
  mpv: [9.0, 9.2],
  // WBC Differential %
  neutrophil_pct: [55, 52],
  lymphocyte_pct: [30, 34],
  monocyte_pct: [7, 6],
  eosinophil_pct: [3, 2],
  basophil_pct: [1, 1],
  // WBC Differential (Absolute)
  neutrophil_abs: [3.8, 3.4],
  lymphocyte_abs: [2.1, 2.3],
  monocyte_abs: [0.5, 0.45],
  eosinophil_abs: [0.2, 0.15],
  basophil_abs: [0.05, 0.05],
  // Metabolic
  glucose: [96, 88],
  hba1c: [5.5, 5.1],
  insulin: [12, 7],
  // Lipids
  cholesterol_total: [205, 185],
  hdl: [48, 62],
  ldl: [118, 92],
  triglycerides: [140, 95],
  // Inflammation
  crp: [3.4, 0.8],
  // Liver
  alt: [30, 22],
  ast: [26, 21],
  alp: [78, 72],
  albumin: [4.3, 4.6],
  // Kidney
  creatinine: [0.9, 0.85],
  // Thyroid
  tsh: [2.4, 2.0],
  // Vitamins
  vitamin_d: [24, 46],
};

function roundValue(v: number): number {
  return v >= 20 ? Math.round(v) : Math.round(v * 10) / 10;
}

function interpolate(key: string, i: number, n: number): number {
  const [start, end] = TRENDS[key];
  const t = n === 1 ? 0 : i / (n - 1);
  return roundValue(start + (end - start) * t);
}

async function main() {
  // Reset (idempotent demo seed).
  await prisma.reading.deleteMany();
  await prisma.testDate.deleteMany();
  await prisma.client.deleteMany();
  await prisma.user.deleteMany();
  await prisma.biomarker.deleteMany();

  // Biomarker catalog.
  await prisma.biomarker.createMany({
    data: BIOMARKERS.map((b, idx) => ({
      key: b.key,
      displayName: b.displayName,
      unit: b.unit,
      category: b.category,
      refLow: b.refLow,
      refHigh: b.refHigh,
      sortOrder: idx,
    })),
  });
  const biomarkers = await prisma.biomarker.findMany();
  const byKey = new Map(biomarkers.map((b) => [b.key, b]));

  // Admin user.
  await prisma.user.create({
    data: {
      email: "admin@demo.test",
      passwordHash: bcrypt.hashSync("admin1234", 10),
      role: "ADMIN",
    },
  });

  // Demo client "Anna".
  const anna = await prisma.user.create({
    data: {
      email: "anna@demo.test",
      passwordHash: bcrypt.hashSync("anna1234", 10),
      role: "CLIENT",
      client: {
        create: {
          fullName: "Anna Petrova",
          dob: new Date("1988-02-14"),
          sex: "FEMALE",
        },
      },
    },
    include: { client: true },
  });
  const clientId = anna.client!.id;

  // Historical quarterly draws with interpolated readings.
  for (let i = 0; i < DRAWS.length; i++) {
    const draw = DRAWS[i];
    await prisma.testDate.create({
      data: {
        clientId,
        collectedAt: new Date(draw.date),
        period: "QUARTERLY",
        biologicalAge: draw.biologicalAge,
        notes: i === DRAWS.length - 1 ? "Most recent panel." : null,
        readings: {
          create: BIOMARKERS.map((b) => ({
            biomarkerId: byKey.get(b.key)!.id,
            value: interpolate(b.key, i, DRAWS.length),
          })),
        },
      },
    });
  }

  console.log(
    `Seeded: ${biomarkers.length} biomarkers, admin + Anna, ${DRAWS.length} draws.`,
  );
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
