import { Users } from "lucide-react";
import SlotErrorTrigger from "@/components/SlotErrorTrigger";
import { StatusBadge } from "@/components/StatusBadge";
import { getStreamingAstronauts } from "@/lib/space-service";

export default async function CrewSlotPage() {
  const { astronauts } = await getStreamingAstronauts(1100);

  return (
    <section className="space-y-4 rounded-xl border border-cyan-500/20 bg-[#0c182e] p-5">
      <div className="flex items-center justify-between gap-2">
        <h2 className="flex items-center gap-2 text-base font-bold text-white">
          <Users className="h-4 w-4 text-cyan-400" />
          Crew Status
        </h2>
        <SlotErrorTrigger slotName="crew" />
      </div>

      <div className="space-y-3">
        {astronauts.slice(0, 4).map((member) => (
          <div
            key={member.id}
            className="flex items-center justify-between gap-3 rounded-lg border border-slate-800 bg-[#081224] p-3"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full border border-cyan-400/30 bg-cyan-500/15 text-xs font-bold text-cyan-200">
                {member.initials}
              </div>
              <div>
                <p className="text-sm font-semibold text-white">{member.name}</p>
                <p className="text-xs text-slate-400">{member.role}</p>
              </div>
            </div>
            <StatusBadge status={member.status} />
          </div>
        ))}
      </div>

      <div className="rounded-lg border border-cyan-500/20 bg-gradient-to-r from-[#07152b] to-[#0a203e] p-3.5 text-xs">
        <p className="font-semibold text-cyan-300">ISS (Zarya)</p>
        <p className="mt-1 text-slate-300">
          Altitude: 408 km · Speed: 7.66 km/s · Orbit: LEO
        </p>
      </div>
    </section>
  );
}
