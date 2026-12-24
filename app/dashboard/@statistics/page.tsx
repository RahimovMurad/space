import { BarChart3, CheckCircle2, Rocket, Users, XCircle } from "lucide-react";
import SlotErrorTrigger from "@/components/SlotErrorTrigger";
import { getCachedAstronauts, getCachedMissions } from "@/lib/space-service";

export default async function StatisticsSlotPage() {
  const [{ missions }, { astronauts }] = await Promise.all([
    getCachedMissions(),
    getCachedAstronauts(),
  ]);

  const completed = missions.filter((m) => m.status === "Completed").length;
  const active = missions.filter((m) => m.status === "Active").length;
  const monthlyLaunches = [2, 3, 4, 3, 5, 4, 6, 5, 4, 7, 6, 5];

  return (
    <section className="space-y-4 rounded-xl border border-cyan-500/20 bg-[#0c182e] p-5">
      <div className="flex items-center justify-between gap-2">
        <h2 className="flex items-center gap-2 text-base font-bold text-white">
          <BarChart3 className="h-4 w-4 text-cyan-400" />
          Mission Statistics
        </h2>
        <SlotErrorTrigger slotName="statistics" />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="rounded-lg border border-slate-800 bg-[#081224] p-3">
          <Rocket className="h-4 w-4 text-cyan-400" />
          <p className="mt-1 text-xs text-slate-400">Total Missions</p>
          <p className="text-xl font-bold text-white">{missions.length}</p>
        </div>
        <div className="rounded-lg border border-slate-800 bg-[#081224] p-3">
          <CheckCircle2 className="h-4 w-4 text-emerald-400" />
          <p className="mt-1 text-xs text-slate-400">Active / Done</p>
          <p className="text-xl font-bold text-white">
            {active} / {completed}
          </p>
        </div>
        <div className="rounded-lg border border-slate-800 bg-[#081224] p-3">
          <XCircle className="h-4 w-4 text-rose-400" />
          <p className="mt-1 text-xs text-slate-400">Failed</p>
          <p className="text-xl font-bold text-white">0</p>
        </div>
        <div className="rounded-lg border border-slate-800 bg-[#081224] p-3">
          <Users className="h-4 w-4 text-sky-400" />
          <p className="mt-1 text-xs text-slate-400">Total Crew</p>
          <p className="text-xl font-bold text-white">{astronauts.length}</p>
        </div>
      </div>

      <div className="rounded-lg border border-slate-800 bg-[#081224] p-3.5">
        <div className="mb-3 flex items-center justify-between text-xs">
          <span className="font-semibold text-white">Launch Activity</span>
          <span className="text-cyan-300">93.8% Success</span>
        </div>
        <div className="flex h-24 items-end gap-1.5">
          {monthlyLaunches.map((val, idx) => (
            <div
              key={idx}
              className="flex-1 rounded-t bg-gradient-to-t from-cyan-600 to-cyan-300"
              style={{ height: `${(val / 7) * 100}%` }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
