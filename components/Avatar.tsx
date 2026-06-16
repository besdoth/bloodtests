// Lightweight stylized centerpiece — an animated glowing orb with orbiting
// rings. Pure SVG/CSS (no three.js) so it never blocks first paint.
export function Avatar({ size = 220 }: { size?: number }) {
  return (
    <div
      className="relative flex items-center justify-center"
      style={{ width: size, height: size }}
    >
      <div className="absolute inset-0 animate-[spin_24s_linear_infinite]">
        <svg viewBox="0 0 200 200" className="h-full w-full">
          <ellipse
            cx="100"
            cy="100"
            rx="92"
            ry="34"
            fill="none"
            stroke="rgba(167,139,250,0.45)"
            strokeWidth="1"
          />
          <circle cx="192" cy="100" r="3" fill="#c4b5fd" />
        </svg>
      </div>
      <div className="absolute inset-0 rotate-[60deg] animate-[spin_18s_linear_infinite_reverse]">
        <svg viewBox="0 0 200 200" className="h-full w-full">
          <ellipse
            cx="100"
            cy="100"
            rx="88"
            ry="40"
            fill="none"
            stroke="rgba(34,211,238,0.4)"
            strokeWidth="1"
          />
          <circle cx="100" cy="60" r="2.5" fill="#67e8f9" />
        </svg>
      </div>

      <div
        className="relative rounded-full bg-gradient-to-br from-violet-400 via-fuchsia-500 to-cyan-400"
        style={{
          width: size * 0.5,
          height: size * 0.5,
          boxShadow:
            "0 0 60px 4px rgba(124,58,237,0.6), inset 0 0 40px rgba(255,255,255,0.25)",
        }}
      >
        <div className="absolute inset-2 rounded-full bg-gradient-to-tr from-white/30 to-transparent blur-sm" />
      </div>
    </div>
  );
}
