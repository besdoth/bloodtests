"use client";

import {
  Line,
  LineChart,
  ReferenceArea,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

export type TrendPoint = { label: string; value: number };

export function TrendChart({
  data,
  refLow,
  refHigh,
  unit,
  color = "#a78bfa",
  height = 160,
}: {
  data: TrendPoint[];
  refLow?: number | null;
  refHigh?: number | null;
  unit?: string;
  color?: string;
  height?: number;
}) {
  const values = data.map((d) => d.value);
  const lo = refLow ?? Infinity;
  const hi = refHigh ?? -Infinity;
  const min = Math.min(...values, lo === Infinity ? Math.min(...values) : lo);
  const max = Math.max(...values, hi === -Infinity ? Math.max(...values) : hi);
  const pad = (max - min || 1) * 0.15;

  return (
    <ResponsiveContainer width="100%" height={height}>
      <LineChart data={data} margin={{ top: 8, right: 8, bottom: 0, left: -16 }}>
        {refLow != null && refHigh != null && (
          <ReferenceArea
            y1={refLow}
            y2={refHigh}
            fill="#34d399"
            fillOpacity={0.08}
            stroke="#34d399"
            strokeOpacity={0.18}
          />
        )}
        <XAxis
          dataKey="label"
          tick={{ fill: "#94a3b8", fontSize: 11 }}
          axisLine={{ stroke: "rgba(255,255,255,0.08)" }}
          tickLine={false}
        />
        <YAxis
          domain={[Math.floor(min - pad), Math.ceil(max + pad)]}
          tick={{ fill: "#94a3b8", fontSize: 11 }}
          axisLine={false}
          tickLine={false}
          width={40}
        />
        <Tooltip
          contentStyle={{
            background: "#0d1222",
            border: "1px solid rgba(255,255,255,0.12)",
            borderRadius: 12,
            color: "#e2e8f0",
          }}
          labelStyle={{ color: "#94a3b8" }}
          formatter={(v) =>
            [`${v}${unit ? ` ${unit}` : ""}`, "Value"] as [string, string]
          }
        />
        <Line
          type="monotone"
          dataKey="value"
          stroke={color}
          strokeWidth={2.5}
          dot={{ r: 3, fill: color }}
          activeDot={{ r: 5 }}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}
