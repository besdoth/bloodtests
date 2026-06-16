import { Avatar } from "@/components/Avatar";
import { BioAgeGauge } from "@/components/BioAgeGauge";
import { TestCard } from "@/components/TestCard";
import { TrendChart, type TrendPoint } from "@/components/TrendChart";
import { type ClientBundle, nextDrawDate } from "@/lib/data";
import {
  ageFromDob,
  firstName,
  formatDate,
  formatShortDate,
  greeting,
  statusFor,
} from "@/lib/ui";

export function DashboardView({
  client,
  greetingName,
  headerAction,
}: {
  client: ClientBundle;
  greetingName?: string;
  headerAction?: React.ReactNode;
}) {
  const chronologicalAge = ageFromDob(new Date(client.dob));
  const draws = client.testDates;
  const latest = draws[draws.length - 1];
  const name = greetingName ?? firstName(client.fullName);

  const bioSeries: TrendPoint[] = draws
    .filter((d) => d.biologicalAge != null)
    .map((d) => ({
      label: formatShortDate(d.collectedAt),
      value: d.biologicalAge as number,
    }));

  const latestBioAge = latest?.biologicalAge ?? null;

  // Latest panel: how many markers sit inside their reference range.
  const latestReadings = latest?.readings ?? [];
  const inRange = latestReadings.filter((r) => {
    const lo = r.refLow ?? r.biomarker.refLow;
    const hi = r.refHigh ?? r.biomarker.refHigh;
    return statusFor(r.value, lo, hi) === "normal";
  }).length;

  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-sm text-slate-400">{greeting()},</p>
          <h1 className="text-3xl font-semibold text-white md:text-4xl">
            <span className="text-gradient">{name}</span>
          </h1>
          <p className="mt-1 text-sm text-slate-400">
            Here is the latest on your blood health.
          </p>
        </div>
        {headerAction}
      </header>

      {!latest ? (
        <div className="glass p-8 text-center text-slate-400">
          No test results yet. Once a panel is recorded, your dashboard will
          light up here.
        </div>
      ) : (
        <>
          <div className="grid gap-4 lg:grid-cols-3">
            {/* Centerpiece avatar */}
            <div className="glass relative flex items-center justify-center overflow-hidden p-6">
              <Avatar />
              <span className="absolute bottom-4 left-1/2 -translate-x-1/2 text-xs uppercase tracking-widest text-slate-500">
                Vitalis profile
              </span>
            </div>

            {/* Biological age gauge */}
            <div className="glass flex items-center justify-center p-6">
              {latestBioAge != null ? (
                <BioAgeGauge
                  biologicalAge={latestBioAge}
                  chronologicalAge={chronologicalAge}
                />
              ) : (
                <p className="text-center text-sm text-slate-400">
                  Biological age not recorded for the latest panel.
                </p>
              )}
            </div>

            {/* Test cards */}
            <div className="flex flex-col gap-4">
              <TestCard
                label="Most recent panel"
                title={formatDate(latest.collectedAt)}
                meta={`${latestReadings.length} biomarkers measured`}
                accent="violet"
              />
              <TestCard
                label="Markers in range"
                title={`${inRange} / ${latestReadings.length}`}
                meta="within reference limits"
                accent="emerald"
              />
              <TestCard
                label="Next recommended draw"
                title={formatDate(nextDrawDate(new Date(latest.collectedAt)))}
                meta="quarterly cadence"
                accent="cyan"
              />
            </div>
          </div>

          {/* Biological age over time */}
          {bioSeries.length > 1 && (
            <div className="glass p-6">
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <h2 className="font-medium text-white">Biological age over time</h2>
                  <p className="text-sm text-slate-400">
                    Lab-reported, across {bioSeries.length} panels
                  </p>
                </div>
              </div>
              <TrendChart data={bioSeries} unit="yrs" color="#67e8f9" height={200} />
            </div>
          )}

          <p className="text-xs leading-relaxed text-slate-500">
            Biological age is reported by your testing laboratory and is provided
            for informational and educational purposes only. It is not medical
            advice or a diagnosis.
          </p>
        </>
      )}
    </div>
  );
}
