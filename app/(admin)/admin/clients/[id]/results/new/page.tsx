import Link from "next/link";
import { notFound } from "next/navigation";
import { ResultsEntryForm } from "@/components/ResultsEntryForm";
import { prisma } from "@/lib/db";

export default async function NewResultsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const client = await prisma.client.findUnique({ where: { id } });
  if (!client) notFound();

  return (
    <div className="space-y-6">
      <header>
        <Link
          href={`/admin/clients/${id}`}
          className="text-sm text-slate-400 hover:text-slate-200"
        >
          ← Back to {client.fullName}
        </Link>
        <h1 className="mt-2 text-2xl font-semibold text-white">
          New panel for {client.fullName}
        </h1>
        <p className="text-sm text-slate-400">
          Enter the biological age and any biomarker values from the lab report.
          Leave fields blank if not measured.
        </p>
      </header>
      <ResultsEntryForm clientId={id} />
    </div>
  );
}
