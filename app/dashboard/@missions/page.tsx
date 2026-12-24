import Link from "next/link";
import { Rocket } from "lucide-react";
import SlotErrorTrigger from "@/components/SlotErrorTrigger";
import { ProgressBar, StatusBadge } from "@/components/StatusBadge";
import { getStreamingActiveMissions } from "@/lib/space-service";

export default async function MissionsSlotPage() {
  const { missions } = await getStreamingActiveMissions(800);

  return (
    <section className="space-y-4 rounded-xl border border-cyan-500/20 bg-[#0c182e] p-5">
      <div className="flex items-center justify-between gap-2">
        <h2 className="flex items-center gap-2 text-base font-bold text-white">
          <Rocket className="h-4 w-4 text-cyan-400" />
          Active Missions
        </h2>
        <SlotErrorTrigger slotName="missions" />
      </div>

      <div className="space-y-3">
        {missions.slice(0, 3).map((mission) => (
          <Link
            key={mission.id}
            href={`/missions/${mission.id}`}
            className="block space-y-2 rounded-lg border border-slate-800 bg-[#081224] p-3.5 transition-colors hover:border-cyan-400/50"
          >
            <div className="flex items-center justify-between gap-2">
              <p className="text-sm font-semibold text-white">{mission.name}</p>
              <StatusBadge status={mission.status} />
            </div>
            <p className="text-xs text-slate-400">{mission.goal}</p>
            <div className="flex items-center gap-2">
              <div className="flex-1">
                <ProgressBar value={mission.progress} />
              </div>
              <span className="text-xs font-semibold text-cyan-300">
                {mission.progress}%
              </span>
            </div>
            <p className="text-[11px] text-slate-400">
              Target: {mission.destination} · Launched: {mission.launchDate}
            </p>
          </Link>
        ))}
      </div>
    </section>
  );
}
