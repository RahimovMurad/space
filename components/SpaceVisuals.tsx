import { Orbit, Rocket, Satellite } from "lucide-react";
import type { MissionCategory } from "@/types/space";

export function MissionBanner({
  category,
  accent,
  label,
}: {
  category: MissionCategory;
  accent: string;
  label?: string;
}) {
  const Icon =
    category === "Crewed"
      ? Rocket
      : category === "Orbital"
        ? Orbit
        : Satellite;

  return (
    <div
      className={`relative flex h-36 items-end justify-between overflow-hidden rounded-t-xl bg-gradient-to-br ${accent} p-4`}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-25"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 25%, #22d3ee 1px, transparent 1px), radial-gradient(circle at 75% 40%, #ffffff 1px, transparent 1px), radial-gradient(circle at 55% 75%, #38bdf8 1px, transparent 1px)",
          backgroundSize: "90px 90px",
        }}
      />
      <div className="pointer-events-none absolute -right-6 -top-6 h-28 w-28 rounded-full border border-cyan-300/20 bg-cyan-400/10 blur-xs" />
      <span className="relative rounded-full border border-cyan-300/30 bg-slate-950/60 px-2.5 py-0.5 text-xs font-medium text-cyan-300">
        {label ?? category}
      </span>
      <Icon className="relative h-10 w-10 text-cyan-300/80" />
    </div>
  );
}

export function Sparkline({
  values,
  color = "#22d3ee",
}: {
  values: number[];
  color?: string;
}) {
  if (values.length < 2) {
    return null;
  }
  const min = Math.min(...values);
  const max = Math.max(...values);
  const range = max - min || 1;
  const width = 180;
  const height = 44;

  const points = values
    .map((v, i) => {
      const x = (i / (values.length - 1)) * width;
      const y = height - ((v - min) / range) * (height - 10) - 5;
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(" ");

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className="h-11 w-full max-w-[180px]"
      aria-hidden="true"
    >
      <polyline
        fill="none"
        stroke={color}
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        points={points}
      />
    </svg>
  );
}

export function OrbitVisualization({ codes }: { codes: string[] }) {
  const positions = [
    { x: 64, y: 74 },
    { x: 256, y: 68 },
    { x: 294, y: 158 },
    { x: 46, y: 164 },
    { x: 76, y: 248 },
    { x: 262, y: 252 },
  ];

  return (
    <div className="relative overflow-hidden rounded-xl border border-cyan-500/20 bg-[#060f20] p-4">
      <svg viewBox="0 0 360 300" className="mx-auto h-64 w-full max-w-sm">
        <defs>
          <radialGradient id="earthGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.9" />
            <stop offset="55%" stopColor="#1d4ed8" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#082f49" stopOpacity="0.95" />
          </radialGradient>
        </defs>
        <ellipse
          cx="180"
          cy="150"
          rx="145"
          ry="84"
          fill="none"
          stroke="#22d3ee"
          strokeOpacity="0.28"
          strokeWidth="1.2"
          transform="rotate(-18 180 150)"
        />
        <ellipse
          cx="180"
          cy="150"
          rx="138"
          ry="92"
          fill="none"
          stroke="#38bdf8"
          strokeOpacity="0.22"
          strokeWidth="1.2"
          transform="rotate(22 180 150)"
        />
        <circle cx="180" cy="150" r="64" fill="url(#earthGlow)" />
        <circle
          cx="180"
          cy="150"
          r="66"
          fill="none"
          stroke="#67e8f9"
          strokeOpacity="0.45"
          strokeWidth="1.5"
        />
        {codes.slice(0, 6).map((code, idx) => {
          const pos = positions[idx];
          return (
            <g key={code}>
              <circle cx={pos.x} cy={pos.y} r="4.5" fill="#22d3ee" />
              <rect
                x={pos.x - 24}
                y={pos.y - 24}
                width="48"
                height="18"
                rx="4"
                fill="#0b172c"
                stroke="#22d3ee"
                strokeOpacity="0.5"
              />
              <text
                x={pos.x}
                y={pos.y - 12}
                textAnchor="middle"
                fill="#e2e8f0"
                fontSize="9"
                fontWeight="600"
              >
                {code}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
