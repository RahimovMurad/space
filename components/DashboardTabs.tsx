"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function DashboardTabs() {
  const pathname = usePathname();
  const isTelemetry = pathname === "/dashboard/telemetry";

  return (
    <div className="flex flex-wrap items-center gap-2 border-b border-slate-800 pb-4">
      <Link
        href="/dashboard"
        className={`rounded-lg px-4 py-2 text-sm font-semibold transition-colors ${
          !isTelemetry
            ? "bg-cyan-400 text-slate-950"
            : "border border-slate-700 bg-[#0c182e] text-slate-300 hover:border-cyan-400/50 hover:text-white"
        }`}
      >
        Overview
      </Link>
      <Link
        href="/dashboard/telemetry"
        className={`rounded-lg px-4 py-2 text-sm font-semibold transition-colors ${
          isTelemetry
            ? "bg-cyan-400 text-slate-950"
            : "border border-slate-700 bg-[#0c182e] text-slate-300 hover:border-cyan-400/50 hover:text-white"
        }`}
      >
        Telemetry
      </Link>
      <span className="ml-auto text-xs text-slate-400">
        Soft nav preserves @missions &amp; @crew · Hard refresh on Telemetry triggers default.tsx
      </span>
    </div>
  );
}
