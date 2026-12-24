import Link from "next/link";
import { ArrowRight, Rocket, Satellite, Users } from "lucide-react";
import { ProgressBar } from "@/components/StatusBadge";

export default function AboutPage() {
  return (
    <div className="space-y-8">
      <section className="rounded-2xl border border-cyan-500/25 bg-gradient-to-r from-[#07152b] via-[#0d274c] to-[#081224] p-8">
        <h1 className="text-3xl font-extrabold text-white sm:text-4xl">
          About <span className="text-cyan-400">SpaceTrack</span>
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-300">
          SpaceTrack is a space mission control web application for monitoring
          missions, astronauts, satellites, and live telemetry. Built with
          Next.js App Router, TypeScript, Tailwind CSS v4, Streaming Suspense,
          Parallel Routes, Cache Components, SQLite database persistence, and
          session-based authentication.
        </p>
      </section>

      <section className="grid gap-5 md:grid-cols-3">
        <div className="space-y-4 rounded-xl border border-cyan-500/20 bg-[#0c182e] p-5">
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-cyan-500/15 text-cyan-400">
            <Rocket className="h-5 w-5" />
          </span>
          <h2 className="text-lg font-bold text-white">Mission Tracking</h2>
          <p className="text-xs leading-relaxed text-slate-400">
            Follow live and upcoming space missions with status, timeline,
            spacecraft details, and progress tracking backed by SQLite.
          </p>
          <div className="rounded-lg border border-slate-800 bg-[#081224] p-3 space-y-1.5">
            <div className="flex justify-between text-xs">
              <span className="font-medium text-white">Artemis III</span>
              <span className="text-cyan-300">72%</span>
            </div>
            <ProgressBar value={72} />
          </div>
        </div>

        <div className="space-y-4 rounded-xl border border-cyan-500/20 bg-[#0c182e] p-5">
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-cyan-500/15 text-cyan-400">
            <Users className="h-5 w-5" />
          </span>
          <h2 className="text-lg font-bold text-white">Crew Management</h2>
          <p className="text-xs leading-relaxed text-slate-400">
            Explore astronaut profiles, roles, agencies, and current mission
            assignments with cached profiles and on-demand tag revalidation.
          </p>
          <div className="rounded-lg border border-slate-800 bg-[#081224] p-3">
            <p className="text-2xl font-bold text-white">8</p>
            <p className="text-xs text-slate-400">Active Astronauts</p>
          </div>
        </div>

        <div className="space-y-4 rounded-xl border border-cyan-500/20 bg-[#0c182e] p-5">
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-cyan-500/15 text-cyan-400">
            <Satellite className="h-5 w-5" />
          </span>
          <h2 className="text-lg font-bold text-white">Satellite Monitoring</h2>
          <p className="text-xs leading-relaxed text-slate-400">
            Track active orbital satellites, signal strength, altitude, and
            live uncached telemetry streamed independently under Suspense.
          </p>
          <div className="rounded-lg border border-slate-800 bg-[#081224] p-3">
            <p className="text-2xl font-bold text-white">6</p>
            <p className="text-xs text-slate-400">Tracked Orbital Assets</p>
          </div>
        </div>
      </section>

      <section className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-cyan-500/20 bg-[#0c182e] p-8 md:flex-row md:items-center">
        <div className="max-w-xl space-y-2">
          <h2 className="text-2xl font-bold text-white">Our Mission</h2>
          <p className="text-sm text-slate-300">
            To demonstrate modern full-stack Next.js architecture — combining
            Parallel Routes, Streaming Suspense, React use(), Cache Components,
            SQLite, and Authentication in one clean Mission Control platform.
          </p>
        </div>
        <Link
          href="/missions"
          className="inline-flex items-center gap-2 rounded-lg bg-cyan-400 px-5 py-2.5 text-sm font-semibold text-slate-950 hover:bg-cyan-300"
        >
          Explore Missions <ArrowRight className="h-4 w-4" />
        </Link>
      </section>
    </div>
  );
}
