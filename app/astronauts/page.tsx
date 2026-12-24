import { Suspense } from "react";
import { CheckCircle2, Rocket, Users } from "lucide-react";
import { invalidateAstronautsCache } from "@/app/actions/space-actions";
import AstronautsExplorer from "@/components/AstronautsExplorer";
import CacheRefreshButton from "@/components/CacheRefreshButton";
import { ListCardSkeleton } from "@/components/Skeletons";
import { getCachedAstronauts } from "@/lib/space-service";

async function AstronautsCatalog() {
  const { astronauts, generatedAt } = await getCachedAstronauts();
  const inOrbit = astronauts.filter(
    (a) => a.status === "In Orbit" || a.status === "On Mission"
  ).length;
  const available = astronauts.filter((a) => a.status === "Available").length;

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="flex items-center gap-3 rounded-xl border border-cyan-500/20 bg-[#0c182e] p-4">
          <Users className="h-6 w-6 text-cyan-400" />
          <div>
            <p className="text-xs text-slate-400">Total Crew</p>
            <p className="text-2xl font-bold text-white">{astronauts.length}</p>
          </div>
        </div>
        <div className="flex items-center gap-3 rounded-xl border border-cyan-500/20 bg-[#0c182e] p-4">
          <Rocket className="h-6 w-6 text-emerald-400" />
          <div>
            <p className="text-xs text-slate-400">In Orbit / On Mission</p>
            <p className="text-2xl font-bold text-white">{inOrbit}</p>
          </div>
        </div>
        <div className="flex items-center gap-3 rounded-xl border border-cyan-500/20 bg-[#0c182e] p-4">
          <CheckCircle2 className="h-6 w-6 text-sky-400" />
          <div>
            <p className="text-xs text-slate-400">Available</p>
            <p className="text-2xl font-bold text-white">{available}</p>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-cyan-500/20 bg-[#0c182e] px-4 py-2.5 text-xs text-slate-300">
        <span>
          Cached Crew · Profile:{" "}
          <strong className="text-cyan-300">crewProfiles</strong> · Tag:{" "}
          <strong className="text-cyan-300">astronauts</strong> · Generated:{" "}
          <span className="font-mono text-white">
            {new Date(generatedAt).toLocaleTimeString("en-GB", {
              hour12: false,
            })}
          </span>
        </span>
        <CacheRefreshButton
          label="Revalidate astronauts tag"
          action={invalidateAstronautsCache}
        />
      </div>

      <AstronautsExplorer astronauts={astronauts} />
    </div>
  );
}

export default function AstronautsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-white">Meet the Crew</h1>
        <p className="mt-1 text-sm text-slate-400">
          The astronauts behind today&apos;s space missions.
        </p>
      </div>

      <Suspense fallback={<ListCardSkeleton rows={6} />}>
        <AstronautsCatalog />
      </Suspense>
    </div>
  );
}
