import { wellnessPercent } from "@/lib/data";

export function BioAgeGauge({
  biologicalAge,
  chronologicalAge,
  size = 240,
}: {
  biologicalAge: number;
  chronologicalAge: number;
  size?: number;
}) {
  const pct = wellnessPercent(biologicalAge, chronologicalAge);
  const delta = Math.round((chronologicalAge - biologicalAge) * 10) / 10;
  const stroke = 16;
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const dash = (pct / 100) * c;

  const deltaLabel =
    delta > 0
      ? `${delta} yrs younger`
      : delta < 0
        ? `${Math.abs(delta)} yrs older`
        : "on par with your age";

  return (
    <div className="flex flex-col items-center">
      <div className="relative" style={{ width: size, height: size }}>
        <svg width={size} height={size} className="-rotate-90">
          <defs>
            <linearGradient id="gauge" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#a78bfa" />
              <stop offset="100%" stopColor="#22d3ee" />
            </linearGradient>
          </defs>
          <circle
            cx={size / 2}
            cy={size / 2}
            r={r}
            fill="none"
            stroke="rgba(255,255,255,0.08)"
            strokeWidth={stroke}
          />
          <circle
            cx={size / 2}
            cy={size / 2}
            r={r}
            fill="none"
            stroke="url(#gauge)"
            strokeWidth={stroke}
            strokeLinecap="round"
            strokeDasharray={`${dash} ${c}`}
            style={{ filter: "drop-shadow(0 0 8px rgba(124,58,237,0.6))" }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-xs uppercase tracking-widest text-slate-400">
            Biological age
          </span>
          <span className="text-5xl font-semibold text-white">
            {Math.round(biologicalAge)}
          </span>
          <span className="text-sm text-slate-400">years</span>
        </div>
      </div>

      <div className="mt-4 text-center">
        <p className="text-sm text-slate-400">
          Actual age <span className="text-slate-200">{chronologicalAge}</span>
        </p>
        <p
          className={`mt-1 text-sm font-medium ${
            delta > 0 ? "text-emerald-300" : delta < 0 ? "text-rose-300" : "text-slate-300"
          }`}
        >
          {deltaLabel} · {pct}% wellness
        </p>
      </div>
    </div>
  );
}
