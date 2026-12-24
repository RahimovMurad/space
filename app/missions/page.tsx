import { Suspense } from "react";
import { invalidateMissionsCache } from "@/app/actions/space-actions";
import CacheRefreshButton from "@/components/CacheRefreshButton";
import MissionsExplorer from "@/components/MissionsExplorer";
import { MissionGridSkeleton } from "@/components/Skeletons";
import { getCachedMissions } from "@/lib/space-service";

async function MissionsCatalog() {
  const { missions, generatedAt } = await getCachedMissions();

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-cyan-500/20 bg-[#0c182e] px-4 py-2.5 text-xs text-slate-300">
        <span>
          Cached Catalog · Profile:{" "}
          <strong className="text-cyan-300">spaceCatalog</strong> · Tag:{" "}
          <strong className="text-cyan-300">missions</strong> · Generated:{" "}
          <span className="font-mono text-white">
            {new Date(generatedAt).toLocaleTimeString("en-GB", {
              hour12: false,
            })}
          </span>
        </span>
        <CacheRefreshButton
          label="Invalidate missions tag"
          action={invalidateMissionsCache}
        />
      </div>

      <MissionsExplorer missions={missions} />
    </div>
  );
}

export default function MissionsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-white">Space Missions</h1>
        <p className="mt-1 text-sm text-slate-400">
          Track, explore, and monitor space missions across the solar system.
        </p>
      </div>

      <Suspense fallback={<MissionGridSkeleton count={6} />}>
        <MissionsCatalog />
      </Suspense>
    </div>
  );
}
