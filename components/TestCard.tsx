export function TestCard({
  label,
  title,
  meta,
  accent = "violet",
}: {
  label: string;
  title: string;
  meta: string;
  accent?: "violet" | "cyan" | "emerald";
}) {
  const ring = {
    violet: "from-violet-500/20 ring-violet-400/30",
    cyan: "from-cyan-500/20 ring-cyan-400/30",
    emerald: "from-emerald-500/20 ring-emerald-400/30",
  }[accent];

  return (
    <div
      className={`glass glass-hover bg-gradient-to-br ${ring} to-transparent p-4 ring-1 transition`}
    >
      <p className="text-xs uppercase tracking-wider text-slate-400">{label}</p>
      <p className="mt-1.5 font-medium text-white">{title}</p>
      <p className="mt-0.5 text-sm text-slate-400">{meta}</p>
    </div>
  );
}
