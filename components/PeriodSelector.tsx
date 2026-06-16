import Link from "next/link";
import { PERIOD_OPTIONS, type PeriodKey } from "@/lib/periods";

// Server component — renders links so no client JS or Suspense boundary is
// needed. The active period is read from the URL by the page.
export function PeriodSelector({
  active,
  basePath = "/results",
}: {
  active: PeriodKey;
  basePath?: string;
}) {
  return (
    <div className="inline-flex rounded-xl border border-white/10 bg-white/5 p-1">
      {PERIOD_OPTIONS.map((o) => {
        const isActive = o.key === active;
        return (
          <Link
            key={o.key}
            href={`${basePath}?period=${o.key}`}
            scroll={false}
            className={`rounded-lg px-3 py-1.5 text-sm transition ${
              isActive
                ? "bg-gradient-to-r from-violet-600 to-cyan-500 text-white"
                : "text-slate-400 hover:text-slate-200"
            }`}
          >
            {o.label}
          </Link>
        );
      })}
    </div>
  );
}
