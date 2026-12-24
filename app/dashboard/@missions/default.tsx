import Link from "next/link";
import { Rocket } from "lucide-react";

export default function MissionsSlotDefault() {
  return (
    <section className="space-y-3 rounded-xl border border-amber-400/30 bg-[#0c182e] p-5">
      <div className="flex items-center gap-2 text-amber-300">
        <Rocket className="h-4 w-4" />
        <h2 className="text-base font-bold">Missions Slot Fallback</h2>
      </div>
      <p className="text-xs leading-relaxed text-slate-300">
        Rendered by <code className="text-amber-300">@missions/default.tsx</code>{" "}
        because <code>/dashboard/telemetry</code> was loaded via hard navigation
        (browser refresh or direct URL) and this slot has no matching sub-route.
      </p>
      <Link
        href="/dashboard"
        className="inline-block rounded-lg border border-cyan-400/40 bg-cyan-500/10 px-3 py-1.5 text-xs font-medium text-cyan-300 hover:bg-cyan-400 hover:text-slate-950"
      >
        Back to Overview
      </Link>
    </section>
  );
}
