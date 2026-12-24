import Link from "next/link";
import { Suspense } from "react";
import {
  ArrowRight,
  Calendar,
  Monitor,
  Rocket,
  Satellite,
  Target,
  Users,
} from "lucide-react";
import {
  ListCardSkeleton,
  MissionGridSkeleton,
  TelemetrySkeleton,
} from "@/components/Skeletons";
import { MissionBanner } from "@/components/SpaceVisuals";
import { ProgressBar, StatusBadge } from "@/components/StatusBadge";
import TelemetryPromiseReader from "@/components/TelemetryPromiseReader";
import {
  getLiveTelemetry,
  getStreamingActiveMissions,
  getStreamingAstronauts,
  getStreamingSatellites,
} from "@/lib/space-service";

async function ActiveMissionsStream() {
  const { missions, loadedAt } = await getStreamingActiveMissions(2000);
  const topThree = missions.slice(0, 3);

  return (
    <section className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="text-xl font-bold text-white">Active Missions</h2>
          <p className="text-xs text-slate-400">
            Streamed in 2s · Loaded{" "}
            {new Date(loadedAt).toLocaleTimeString("en-GB", { hour12: false })}
          </p>
        </div>
        <Link
          href="/missions"
          className="inline-flex items-center gap-1 text-sm font-medium text-cyan-400 hover:underline"
        >
          View All <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {topThree.map((mission) => (
          <Link
            key={mission.id}
            href={`/missions/${mission.id}`}
            className="group overflow-hidden rounded-xl border border-cyan-500/20 bg-[#0c182e] transition-colors hover:border-cyan-400/60"
          >
            <MissionBanner
              category={mission.category}
              accent={mission.accent}
            />
            <div className="space-y-3 p-4">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-base font-bold text-white group-hover:text-cyan-300">
                  {mission.name}
                </h3>
                <span className="text-xs font-semibold text-cyan-300">
                  {mission.progress}%
                </span>
              </div>
              <p className="line-clamp-2 text-xs text-slate-400">
                {mission.summary}
              </p>
              <ProgressBar value={mission.progress} />
              <div className="space-y-1 pt-1 text-xs text-slate-400">
                <p className="flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5 text-cyan-400" />
                  Launch: {mission.launchDate}
                </p>
                <p className="flex items-center gap-1.5">
                  <Target className="h-3.5 w-3.5 text-cyan-400" />
                  Goal: {mission.goal}
                </p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

async function AstronautsStream() {
  const { astronauts, loadedAt } = await getStreamingAstronauts(3000);

  return (
    <section className="space-y-3 rounded-xl border border-cyan-500/20 bg-[#0c182e] p-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-base font-bold text-white">Astronauts</h2>
          <p className="text-[11px] text-slate-400">
            Streamed in 3s ·{" "}
            {new Date(loadedAt).toLocaleTimeString("en-GB", { hour12: false })}
          </p>
        </div>
        <Link
          href="/astronauts"
          className="inline-flex items-center gap-1 text-xs font-medium text-cyan-400 hover:underline"
        >
          View All <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      <div className="grid grid-cols-3 gap-2.5">
        {astronauts.slice(0, 3).map((member) => (
          <div
            key={member.id}
            className="rounded-lg border border-slate-800 bg-[#081224] p-3 text-center"
          >
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-cyan-400/30 bg-cyan-500/15 text-sm font-bold text-cyan-300">
              {member.initials}
            </div>
            <p className="mt-2 truncate text-xs font-semibold text-white">
              {member.name}
            </p>
            <p className="text-[11px] text-slate-400">{member.agency}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

async function SatelliteInfoStream() {
  const { satellites, loadedAt } = await getStreamingSatellites(4000);

  return (
    <section className="space-y-3 rounded-xl border border-cyan-500/20 bg-[#0c182e] p-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-base font-bold text-white">Satellite Info</h2>
          <p className="text-[11px] text-slate-400">
            Streamed in 4s ·{" "}
            {new Date(loadedAt).toLocaleTimeString("en-GB", { hour12: false })}
          </p>
        </div>
        <Link
          href="/satellites"
          className="inline-flex items-center gap-1 text-xs font-medium text-cyan-400 hover:underline"
        >
          View All <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      <div className="space-y-2">
        {satellites.slice(0, 4).map((sat) => (
          <div
            key={sat.id}
            className="flex items-center justify-between rounded-lg border border-slate-800 bg-[#081224] px-3 py-2 text-xs"
          >
            <div>
              <p className="font-semibold text-white">{sat.name}</p>
              <p className="text-slate-400">
                {sat.orbitAltitudeKm} km · Signal {sat.signalStrength}%
              </p>
            </div>
            <StatusBadge status={sat.status} />
          </div>
        ))}
      </div>
    </section>
  );
}

function TelemetryStreamSection() {
  const telemetryPromise = getLiveTelemetry(6000);
  return <TelemetryPromiseReader telemetryPromise={telemetryPromise} />;
}

export default function HomePage() {
  const stats = [
    { label: "Active Missions", value: "12", delta: "+2", icon: Rocket },
    { label: "Astronauts", value: "8", delta: "+2", icon: Users },
    { label: "Satellites", value: "6", delta: "+1", icon: Satellite },
    { label: "Upcoming Launches", value: "5", delta: "2026", icon: Calendar },
  ];

  const upcomingLaunches = [
    {
      id: "starlink-12-10",
      name: "Starlink 12-10",
      meta: "Satellites · SpaceX",
      date: "Apr 28, 2026",
    },
    {
      id: "mars-sample-return",
      name: "Mars Sample Return (Phase 1)",
      meta: "Robotic · NASA / ESA",
      date: "Jun 15, 2026",
    },
    {
      id: "artemis-iv",
      name: "Artemis IV",
      meta: "Crewed · NASA",
      date: "Sep 28, 2027",
    },
  ];

  return (
    <div className="space-y-8">
      <section className="relative overflow-hidden rounded-2xl border border-cyan-500/25 bg-gradient-to-r from-[#07152b] via-[#0b2345] to-[#061224] p-8 sm:p-10">
        <div className="pointer-events-none absolute -right-12 -top-12 h-64 w-64 rounded-full bg-cyan-400/15 blur-3xl" />
        <div className="relative max-w-2xl space-y-4">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-3 py-1 text-xs font-medium text-cyan-300">
            Featured Mission · Artemis III
          </span>
          <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            Explore the future of space
          </h1>
          <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
            Track missions, crews, satellites, and upcoming launches in real
            time from our mission control platform powered by Next.js Streaming,
            Parallel Routes, Cache Components, and SQLite.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              href="/missions"
              className="inline-flex items-center gap-2 rounded-lg bg-cyan-400 px-5 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-cyan-300"
            >
              <Rocket className="h-4 w-4" />
              Explore Missions
            </Link>
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-2 rounded-lg border border-cyan-400/40 bg-slate-950/60 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:border-cyan-300 hover:bg-slate-900"
            >
              <Monitor className="h-4 w-4 text-cyan-400" />
              Mission Control
            </Link>
          </div>
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.label}
              className="flex items-center justify-between rounded-xl border border-cyan-500/20 bg-[#0c182e] p-4"
            >
              <div className="flex items-center gap-3.5">
                <span className="flex h-11 w-11 items-center justify-center rounded-lg border border-cyan-400/25 bg-cyan-500/10 text-cyan-400">
                  <Icon className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs text-slate-400">{item.label}</p>
                  <p className="text-2xl font-bold text-white">{item.value}</p>
                </div>
              </div>
              <span className="text-xs font-semibold text-emerald-400">
                {item.delta}
              </span>
            </div>
          );
        })}
      </section>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <Suspense fallback={<MissionGridSkeleton count={3} />}>
            <ActiveMissionsStream />
          </Suspense>

          <Suspense fallback={<TelemetrySkeleton />}>
            <TelemetryStreamSection />
          </Suspense>
        </div>

        <div className="space-y-6">
          <section className="space-y-3 rounded-xl border border-cyan-500/20 bg-[#0c182e] p-4">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-white">
                Upcoming Launches
              </h2>
              <Link
                href="/missions"
                className="inline-flex items-center gap-1 text-xs font-medium text-cyan-400 hover:underline"
              >
                View All <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
            <div className="space-y-2">
              {upcomingLaunches.map((launch) => (
                <Link
                  key={launch.id}
                  href={`/missions/${launch.id}`}
                  className="flex items-center justify-between rounded-lg border border-slate-800 bg-[#081224] px-3 py-2.5 transition-colors hover:border-cyan-400/40"
                >
                  <div>
                    <p className="text-sm font-semibold text-white">
                      {launch.name}
                    </p>
                    <p className="text-xs text-slate-400">{launch.meta}</p>
                  </div>
                  <span className="text-xs text-cyan-300">{launch.date}</span>
                </Link>
              ))}
            </div>
          </section>

          <Suspense fallback={<ListCardSkeleton rows={3} />}>
            <AstronautsStream />
          </Suspense>

          <Suspense fallback={<ListCardSkeleton rows={3} />}>
            <SatelliteInfoStream />
          </Suspense>
        </div>
      </div>
    </div>
  );
}
