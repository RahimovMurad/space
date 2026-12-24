import { Suspense } from "react";
import { Clock, Radio, Rocket, Users } from "lucide-react";
import DashboardTabs from "@/components/DashboardTabs";

export default function DashboardLayout({
  children,
  missions,
  crew,
  statistics,
}: {
  children: React.ReactNode;
  missions: React.ReactNode;
  crew: React.ReactNode;
  statistics: React.ReactNode;
}) {
  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-cyan-500/25 bg-gradient-to-r from-[#07152b] via-[#0c2345] to-[#081224] p-6 sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-widest text-cyan-400">
          Mission Control · Parallel Routes
        </p>
        <h1 className="mt-1 text-2xl font-extrabold text-white sm:text-3xl">
          SpaceTrack — Mission Control
        </h1>
        <p className="mt-1 text-sm text-slate-300">
          Track missions, crew, statistics, and live telemetry in independent
          parallel route slots.
        </p>

        <div className="mt-5 flex flex-wrap gap-6 text-xs text-slate-300">
          <span className="flex items-center gap-2">
            <Radio className="h-4 w-4 text-cyan-400" />
            <strong className="text-white">28</strong> In Orbit Assets
          </span>
          <span className="flex items-center gap-2">
            <Rocket className="h-4 w-4 text-cyan-400" />
            <strong className="text-white">3</strong> Active Missions
          </span>
          <span className="flex items-center gap-2">
            <Users className="h-4 w-4 text-cyan-400" />
            <strong className="text-white">8</strong> Crew Members
          </span>
          <span className="flex items-center gap-2">
            <Clock className="h-4 w-4 text-cyan-400" />
            <strong className="text-emerald-400">99.8%</strong> Uptime
          </span>
        </div>
      </section>

      <Suspense
        fallback={<div className="h-12 border-b border-slate-800 pb-4" />}
      >
        <DashboardTabs />
      </Suspense>

      {children}

      <div className="grid gap-6 lg:grid-cols-3">
        <div>{missions}</div>
        <div>{crew}</div>
        <div>{statistics}</div>
      </div>
    </div>
  );
}
