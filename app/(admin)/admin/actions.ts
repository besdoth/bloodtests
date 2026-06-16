"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import bcrypt from "bcryptjs";
import { z } from "zod";
import { auth } from "@/auth";
import { prisma } from "@/lib/db";

async function requireAdmin() {
  const session = await auth();
  if (session?.user.role !== "ADMIN") throw new Error("Unauthorized");
}

export type ActionState = { error?: string } | undefined;

const clientSchema = z.object({
  fullName: z.string().min(2, "Name is required"),
  email: z.string().email("Valid email required"),
  dob: z.string().min(1, "Date of birth required"),
  sex: z.enum(["MALE", "FEMALE", "OTHER"]),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export async function createClientAction(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  await requireAdmin();

  const parsed = clientSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Invalid input." };
  }
  const { fullName, email, dob, sex, password } = parsed.data;

  const existing = await prisma.user.findUnique({
    where: { email: email.toLowerCase() },
  });
  if (existing) return { error: "A user with that email already exists." };

  const user = await prisma.user.create({
    data: {
      email: email.toLowerCase(),
      passwordHash: bcrypt.hashSync(password, 10),
      role: "CLIENT",
      client: { create: { fullName, dob: new Date(dob), sex } },
    },
    include: { client: true },
  });

  revalidatePath("/admin");
  redirect(`/admin/clients/${user.client!.id}`);
}

const drawSchema = z.object({
  collectedAt: z.string().min(1, "Collection date required"),
  period: z.enum(["QUARTERLY", "SEMIANNUAL", "ANNUAL"]),
});

export async function addTestDateAction(
  clientId: string,
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  await requireAdmin();

  const parsed = drawSchema.safeParse({
    collectedAt: formData.get("collectedAt"),
    period: formData.get("period"),
  });
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Invalid input." };
  }

  const bioAgeRaw = formData.get("biologicalAge");
  const biologicalAge =
    bioAgeRaw && String(bioAgeRaw).trim() !== "" ? Number(bioAgeRaw) : null;
  if (biologicalAge !== null && !Number.isFinite(biologicalAge)) {
    return { error: "Biological age must be a number." };
  }

  const notesRaw = formData.get("notes");
  const notes = notesRaw && String(notesRaw).trim() !== "" ? String(notesRaw) : null;

  // Collect any biomarker values that were filled in.
  const biomarkers = await prisma.biomarker.findMany();
  const readings: { biomarkerId: string; value: number }[] = [];
  for (const b of biomarkers) {
    const raw = formData.get(`bm_${b.key}`);
    if (raw == null || String(raw).trim() === "") continue;
    const value = Number(raw);
    if (Number.isFinite(value)) readings.push({ biomarkerId: b.id, value });
  }

  if (readings.length === 0 && biologicalAge === null) {
    return { error: "Enter at least one biomarker value or a biological age." };
  }

  await prisma.testDate.create({
    data: {
      clientId,
      collectedAt: new Date(parsed.data.collectedAt),
      period: parsed.data.period,
      biologicalAge,
      notes,
      readings: { create: readings },
    },
  });

  revalidatePath(`/admin/clients/${clientId}`);
  redirect(`/admin/clients/${clientId}`);
}
