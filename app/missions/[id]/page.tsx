import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import {
  Calendar,
  CheckCircle2,
  Circle,
  Clock,
  Compass,
  Layers,
  Radio,
  Rocket,
  Users,
} from "lucide-react";
import { ListCardSkeleton } from "@/components/Skeletons";
import { ProgressBar, StatusBadge } from "@/components/StatusBadge";
import {
  getCachedMissionById,
  getMissionCrewAsync,
  getMissionUpdatesAsync,
  getRelatedMissionsAsync,
} from "@/lib/space-service";

async function MissionCrewSection({ missionId }: { missionId: string }) {
  const crew = await getMissionCrewAsync(missionId);

  return (
    <section className="space-y-4 rounded-xl border border-cyan-500/20 bg-[#0c182e] p-5">
      <h2 className="flex items-center gap-2 text-base font-bold text-white">
        <Users className="h-4 w-4 text-cyan-400" />
        Crew ({crew.length})
      </h2>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {crew.map((member) => (
          <div
            key={member.id}
            className="rounded-lg border border-slate-800 bg-[#081224] p-3 text-center"
          >
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-cyan-400/30 bg-cyan-500/15 text-sm font-bold text-cyan-200">
              {member.initials}
            </div>
            <p className="mt-2 truncate text-xs font-semibold text-white">
              {member.name}
            </p>
            <p className="truncate text-[11px] text-slate-400">{member.role}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

async function MissionUpdatesSection({ missionId }: { missionId: string }) {
  const updates = await getMissionUpdatesAsync(missionId);

  return (
    <section className="space-y-4 rounded-xl border border-cyan-500/20 bg-[#0c182e] p-5">
      <h2 className="flex items-center gap-2 text-base font-bold text-white">
        <Radio className="h-4 w-4 text-cyan-400" />
        Mission Updates
      </h2>
      <div className="space-y-3">
        {updates.map((update) => (
          <div
            key={update.title}
            className="flex items-start justify-between gap-4 border-l-2 border-cyan-400/50 pl-3"
          >
            <div>
              <p className="text-sm font-semibold text-white">{update.title}</p>
              <p className="text-xs text-slate-400">{update.detail}</p>
            </div>
            <span className="shrink-0 text-[11px] text-slate-400">
              {update.timestamp}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}

async function RelatedMissionsSection({ missionId }: { missionId: string }) {
  const related = await getRelatedMissionsAsync(missionId);

  return (
    <section className="space-y-4 rounded-xl border border-cyan-500/20 bg-[#0c182e] p-5">
      <h2 className="flex items-center gap-2 text-base font-bold text-white">
        <Layers className="h-4 w-4 text-cyan-400" />
        Related Missions
      </h2>
      <div className="grid gap-3 sm:grid-cols-3">
        {related.map((item) => (
          <Link
            key={item.id}
            href={`/missions/${item.id}`}
            className="rounded-lg border border-slate-800 bg-[#081224] p-3 transition-colors hover:border-cyan-400/50"
          >
            <div className="flex items-center justify-between gap-2">
              <p className="truncate text-sm font-semibold text-white">
                {item.name}
              </p>
              <StatusBadge status={item.status} />
            </div>
            <p className="mt-1 line-clamp-2 text-xs text-slate-400">
              {item.goal}
            </p>
            <p className="mt-2 text-[11px] text-cyan-300">{item.launchDate}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}

async function MissionDetailBody({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const { mission, generatedAt } = await getCachedMissionById(id);

  if (!mission) {
    notFound();
  }

  return (
    <div className="space-y-6">
      <nav className="flex items-center gap-2 text-xs text-slate-400">
        <Link href="/" className="hover:text-cyan-300">
          Home
        </Link>
        <span>/</span>
        <Link href="/missions" className="hover:text-cyan-300">
          Missions
        </Link>
        <span>/</span>
        <span className="text-white">{mission.name}</span>
      </nav>

      <section
        className={`rounded-2xl border border-cyan-500/25 bg-gradient-to-r ${mission.accent} p-6 sm:p-8`}
      >
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-3">
              <h1 className="text-3xl font-extrabold text-white sm:text-4xl">
                {mission.name}
              </h1>
              <StatusBadge status={mission.status} />
            </div>
            <p className="max-w-2xl text-sm text-slate-200">{mission.summary}</p>
            <div className="flex flex-wrap gap-4 pt-1 text-xs text-slate-300">
              <span className="flex items-center gap-1.5">
                <Compass className="h-4 w-4 text-cyan-400" />
                {mission.destination}
              </span>
              <span className="flex items-center gap-1.5">
                <Calendar className="h-4 w-4 text-cyan-400" />
                Launch: {mission.launchDate}
              </span>
              <span className="font-mono text-slate-400">
                Cached:{" "}
                {new Date(generatedAt).toLocaleTimeString("en-GB", {
                  hour12: false,
                })}
              </span>
            </div>
          </div>

          <div className="w-full max-w-xs space-y-1.5">
            <div className="flex justify-between text-xs">
              <span className="text-slate-300">Mission Progress</span>
              <span className="font-bold text-cyan-300">{mission.progress}%</span>
            </div>
            <ProgressBar value={mission.progress} />
          </div>
        </div>
      </section>

      <div className="grid gap-6 lg:grid-cols-3">
        <section className="space-y-3 rounded-xl border border-cyan-500/20 bg-[#0c182e] p-5">
          <h2 className="flex items-center gap-2 text-base font-bold text-white">
            <Rocket className="h-4 w-4 text-cyan-400" />
            Spacecraft
          </h2>
          <div className="rounded-lg border border-slate-800 bg-[#081224] p-4 space-y-2">
            <h3 className="text-lg font-bold text-cyan-300">
              {mission.spacecraft.name}
            </h3>
            <dl className="grid grid-cols-2 gap-2 text-xs text-slate-300">
              <div>
                <dt className="text-slate-400">Crew</dt>
                <dd className="font-semibold text-white">
                  {mission.spacecraft.crewCapacity}
                </dd>
              </div>
              <div>
                <dt className="text-slate-400">Operator</dt>
                <dd className="font-semibold text-white">
                  {mission.spacecraft.operator}
                </dd>
              </div>
              <div>
                <dt className="text-slate-400">Height</dt>
                <dd className="font-semibold text-white">
                  {mission.spacecraft.height}
                </dd>
              </div>
              <div>
                <dt className="text-slate-400">Diameter</dt>
                <dd className="font-semibold text-white">
                  {mission.spacecraft.diameter}
                </dd>
              </div>
            </dl>
          </div>
          <p className="text-xs leading-relaxed text-slate-300">
            {mission.spacecraft.description}
          </p>
        </section>

        <section className="space-y-4 rounded-xl border border-cyan-500/20 bg-[#0c182e] p-5 lg:col-span-2">
          <h2 className="flex items-center gap-2 text-base font-bold text-white">
            <Calendar className="h-4 w-4 text-cyan-400" />
            Mission Timeline
          </h2>
          <div className="space-y-3">
            {mission.timeline.map((step) => (
              <div
                key={step.stage}
                className="flex items-center justify-between gap-3 rounded-lg border border-slate-800 bg-[#081224] px-4 py-3"
              >
                <div className="flex items-center gap-3">
                  {step.status === "Completed" ? (
                    <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                  ) : step.status === "In Progress" ? (
                    <Clock className="h-4 w-4 text-cyan-400" />
                  ) : (
                    <Circle className="h-4 w-4 text-slate-500" />
                  )}
                  <div>
                    <p className="text-sm font-semibold text-white">
                      {step.stage}
                    </p>
                    <p className="text-xs text-slate-400">{step.date}</p>
                  </div>
                </div>
                <StatusBadge status={step.status} />
              </div>
            ))}
          </div>
        </section>
      </div>

      <Suspense fallback={<ListCardSkeleton rows={2} />}>
        <MissionCrewSection missionId={mission.id} />
      </Suspense>

      <div className="grid gap-6 lg:grid-cols-2">
        <Suspense fallback={<ListCardSkeleton rows={3} />}>
          <MissionUpdatesSection missionId={mission.id} />
        </Suspense>

        <Suspense fallback={<ListCardSkeleton rows={3} />}>
          <RelatedMissionsSection missionId={mission.id} />
        </Suspense>
      </div>
    </div>
  );
}

export default function MissionDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense fallback={<ListCardSkeleton rows={4} />}>
      <MissionDetailBody params={params} />
    </Suspense>
  );
}
