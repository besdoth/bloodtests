import Link from "next/link";
import { notFound } from "next/navigation";
import { DashboardView } from "@/components/DashboardView";
import { TrendsView } from "@/components/TrendsView";
import { getClientBundle } from "@/lib/data";
import { isPeriodKey, type PeriodKey } from "@/lib/periods";

export default async function AdminClientPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ period?: string }>;
}) {
  const { id } = await params;
  const client = await getClientBundle(id);
  if (!client) notFound();

  const { period } = await searchParams;
  const active: PeriodKey = isPeriodKey(period) ? period : "yearly";

  const headerAction = (
    <div className="flex flex-wrap gap-2">
      <Link
        href={`/admin/clients/${id}/results/new`}
        className="rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 px-4 py-2 text-sm font-medium text-white transition hover:opacity-90"
      >
        + Add results
      </Link>
      <Link
        href="/admin"
        className="rounded-xl border border-white/15 px-4 py-2 text-sm text-slate-300 transition hover:border-violet-400/50 hover:text-white"
      >
        ← Back to admin
      </Link>
    </div>
  );

  return (
    <div className="space-y-8">
      <DashboardView client={client} headerAction={headerAction} />
      <TrendsView client={client} period={active} basePath={`/admin/clients/${id}`} />
    </div>
  );
}
