import Link from "next/link";
import { prisma } from "@/lib/db";
import { ageFromDob, formatDate } from "@/lib/ui";

export default async function AdminClientsPage() {
  const clients = await prisma.client.findMany({
    orderBy: { fullName: "asc" },
    include: {
      user: true,
      testDates: { orderBy: { collectedAt: "desc" }, take: 1 },
      _count: { select: { testDates: true } },
    },
  });

  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-white">Clients</h1>
          <p className="text-sm text-slate-400">
            {clients.length} client{clients.length === 1 ? "" : "s"}
          </p>
        </div>
        <Link
          href="/admin/clients/new"
          className="rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 px-4 py-2.5 text-sm font-medium text-white transition hover:opacity-90"
        >
          + Add client
        </Link>
      </header>

      {clients.length === 0 ? (
        <div className="glass p-8 text-center text-slate-400">
          No clients yet. Add your first client to get started.
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {clients.map((c) => {
            const last = c.testDates[0];
            return (
              <Link
                key={c.id}
                href={`/admin/clients/${c.id}`}
                className="glass glass-hover block p-5 transition"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-cyan-400 font-semibold text-white">
                    {c.fullName.charAt(0)}
                  </div>
                  <div className="min-w-0">
                    <p className="truncate font-medium text-white">{c.fullName}</p>
                    <p className="truncate text-sm text-slate-400">{c.user.email}</p>
                  </div>
                </div>
                <div className="mt-4 grid grid-cols-3 gap-2 text-center">
                  <div>
                    <p className="text-lg font-semibold text-white">
                      {ageFromDob(new Date(c.dob))}
                    </p>
                    <p className="text-xs text-slate-500">age</p>
                  </div>
                  <div>
                    <p className="text-lg font-semibold text-white">
                      {c._count.testDates}
                    </p>
                    <p className="text-xs text-slate-500">panels</p>
                  </div>
                  <div>
                    <p className="text-lg font-semibold text-cyan-300">
                      {last?.biologicalAge ?? "—"}
                    </p>
                    <p className="text-xs text-slate-500">bio age</p>
                  </div>
                </div>
                <p className="mt-4 text-xs text-slate-500">
                  {last
                    ? `Last panel ${formatDate(last.collectedAt)}`
                    : "No panels yet"}
                </p>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
