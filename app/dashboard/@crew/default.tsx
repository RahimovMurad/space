import Link from "next/link";
import { Users } from "lucide-react";

export default function CrewSlotDefault() {
  return (
    <section className="space-y-3 rounded-xl border border-amber-400/30 bg-[#0c182e] p-5">
      <div className="flex items-center gap-2 text-amber-300">
        <Users className="h-4 w-4" />
        <h2 className="text-base font-bold">Crew Slot Fallback</h2>
      </div>
      <p className="text-xs leading-relaxed text-slate-300">
        Rendered by <code className="text-amber-300">@crew/default.tsx</code>{" "}
        after a hard refresh on <code>/dashboard/telemetry</code>. This prevents
        a 404 when a parallel slot has no matching route.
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
