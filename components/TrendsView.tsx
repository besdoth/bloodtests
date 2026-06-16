import { PeriodSelector } from "@/components/PeriodSelector";
import { StatusBadge } from "@/components/StatusBadge";
import { TrendChart, type TrendPoint } from "@/components/TrendChart";
import { CATEGORY_ORDER } from "@/lib/biomarkers";
import { type ClientBundle } from "@/lib/data";
import { cutoffDate, PERIOD_OPTIONS, type PeriodKey } from "@/lib/periods";
import { formatShortDate, STATUS_COLOR, statusFor } from "@/lib/ui";

type Series = {
  id: string;
  name: string;
  unit: string;
  category: string;
  sortOrder: number;
  refLow: number | null;
  refHigh: number | null;
  points: TrendPoint[];
  latest: number | null;
};

export function TrendsView({
  client,
  period,
  basePath,
}: {
  client: ClientBundle;
  period: PeriodKey;
  basePath: string;
}) {
  const months = PERIOD_OPTIONS.find((o) => o.key === period)?.months ?? null;
  const cutoff = cutoffDate(months);

  const draws = client.testDates.filter(
    (d) => cutoff === null || new Date(d.collectedAt) >= cutoff,
  );

  // Build one series per biomarker across the visible draws.
  const byId = new Map<string, Series>();
  for (const draw of draws) {
    const label = formatShortDate(draw.collectedAt);
    for (const r of draw.readings) {
      const b = r.biomarker;
      let s = byId.get(b.id);
      if (!s) {
        s = {
          id: b.id,
          name: b.displayName,
          unit: b.unit,
          category: b.category,
          sortOrder: b.sortOrder,
          refLow: r.refLow ?? b.refLow,
          refHigh: r.refHigh ?? b.refHigh,
          points: [],
          latest: null,
        };
        byId.set(b.id, s);
      }
      s.points.push({ label, value: r.value });
      s.latest = r.value;
    }
  }

  const allSeries = [...byId.values()].sort((a, b) => a.sortOrder - b.sortOrder);
  const categories = CATEGORY_ORDER.filter((c) =>
    allSeries.some((s) => s.category === c),
  );

  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-white">Trends</h1>
          <p className="text-sm text-slate-400">
            {draws.length} panel{draws.length === 1 ? "" : "s"} shown · compare
            results over time
          </p>
        </div>
        <PeriodSelector active={period} basePath={basePath} />
      </header>

      {draws.length === 0 ? (
        <div className="glass p-8 text-center text-slate-400">
          No panels in this period. Try a wider range.
        </div>
      ) : (
        categories.map((category) => (
          <section key={category} className="space-y-3">
            <h2 className="text-sm font-medium uppercase tracking-wider text-slate-400">
              {category}
            </h2>
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {allSeries
                .filter((s) => s.category === category)
                .map((s) => {
                  const status =
                    s.latest != null
                      ? statusFor(s.latest, s.refLow, s.refHigh)
                      : "unknown";
                  return (
                    <div key={s.id} className="glass p-4">
                      <div className="mb-2 flex items-start justify-between gap-2">
                        <div>
                          <p className="font-medium text-white">{s.name}</p>
                          <p className="text-xs text-slate-400">
                            {s.refLow != null && s.refHigh != null
                              ? `Range ${s.refLow}–${s.refHigh} ${s.unit}`
                              : s.unit}
                          </p>
                        </div>
                        <div className="text-right">
                          <p
                            className="text-lg font-semibold"
                            style={{ color: STATUS_COLOR[status] }}
                          >
                            {s.latest}
                          </p>
                          <StatusBadge status={status} />
                        </div>
                      </div>
                      <TrendChart
                        data={s.points}
                        refLow={s.refLow}
                        refHigh={s.refHigh}
                        unit={s.unit}
                        color={STATUS_COLOR[status]}
                      />
                    </div>
                  );
                })}
            </div>
          </section>
        ))
      )}
    </div>
  );
}
