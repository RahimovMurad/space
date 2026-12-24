import { Suspense } from "react";
import { Orbit, Radio, Satellite, Wrench } from "lucide-react";
import { invalidateSatellitesCache } from "@/app/actions/space-actions";
import CacheRefreshButton from "@/components/CacheRefreshButton";
import { ListCardSkeleton } from "@/components/Skeletons";
import { OrbitVisualization } from "@/components/SpaceVisuals";
import { ProgressBar, StatusBadge } from "@/components/StatusBadge";
import { getCachedSatellites } from "@/lib/space-service";

async function SatellitesNetworkContent() {
  const { satellites, generatedAt } = await getCachedSatellites();
  const activeCount = satellites.filter((s) => s.status === "Active").length;
  const maintenanceCount = satellites.filter(
    (s) => s.status === "Maintenance"
  ).length;
  const avgSignal = Math.round(
    satellites.reduce((acc, s) => acc + s.signalStrength, 0) / satellites.length
  );
  const avgAltitude = Math.round(
    satellites.reduce((acc, s) => acc + s.orbitAltitudeKm, 0) / satellites.length
  );

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="flex items-center gap-3 rounded-xl border border-cyan-500/20 bg-[#0c182e] p-4">
          <Satellite className="h-6 w-6 text-cyan-400" />
          <div>
            <p className="text-xs text-slate-400">Active Satellites</p>
            <p className="text-2xl font-bold text-white">{activeCount}</p>
          </div>
        </div>
        <div className="flex items-center gap-3 rounded-xl border border-cyan-500/20 bg-[#0c182e] p-4">
          <Radio className="h-6 w-6 text-emerald-400" />
          <div>
            <p className="text-xs text-slate-400">Signal Strength</p>
            <p className="text-2xl font-bold text-white">{avgSignal}%</p>
          </div>
        </div>
        <div className="flex items-center gap-3 rounded-xl border border-cyan-500/20 bg-[#0c182e] p-4">
          <Orbit className="h-6 w-6 text-sky-400" />
          <div>
            <p className="text-xs text-slate-400">In Orbit</p>
            <p className="text-2xl font-bold text-white">{satellites.length}</p>
          </div>
        </div>
        <div className="flex items-center gap-3 rounded-xl border border-cyan-500/20 bg-[#0c182e] p-4">
          <Wrench className="h-6 w-6 text-amber-400" />
          <div>
            <p className="text-xs text-slate-400">Maintenance</p>
            <p className="text-2xl font-bold text-white">{maintenanceCount}</p>
          </div>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-5">
        <section className="space-y-4 rounded-xl border border-cyan-500/20 bg-[#0c182e] p-5 lg:col-span-2">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base font-bold text-white">
                Orbit Visualization
              </h2>
              <p className="text-xs text-slate-400">
                Live satellite positions around Earth
              </p>
            </div>
            <StatusBadge status="Active" />
          </div>

          <OrbitVisualization codes={satellites.map((s) => s.code)} />

          <div className="grid grid-cols-3 gap-2 rounded-lg border border-slate-800 bg-[#081224] p-3 text-center text-xs">
            <div>
              <p className="text-slate-400">Altitude (avg)</p>
              <p className="font-semibold text-white">{avgAltitude} km</p>
            </div>
            <div>
              <p className="text-slate-400">Orbital Period</p>
              <p className="font-semibold text-white">95.2 min</p>
            </div>
            <div>
              <p className="text-slate-400">Coverage</p>
              <p className="font-semibold text-cyan-300">Global</p>
            </div>
          </div>
        </section>

        <section className="space-y-4 rounded-xl border border-cyan-500/20 bg-[#0c182e] p-5 lg:col-span-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-base font-bold text-white">
                Satellites ({satellites.length})
              </h2>
              <p className="font-mono text-[11px] text-slate-400">
                Cached:{" "}
                {new Date(generatedAt).toLocaleTimeString("en-GB", {
                  hour12: false,
                })}
              </p>
            </div>
            <CacheRefreshButton
              label="Refresh Cache"
              action={invalidateSatellitesCache}
            />
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-800 text-slate-400">
                  <th className="pb-2 font-medium">Satellite</th>
                  <th className="pb-2 font-medium">Orbit Altitude</th>
                  <th className="pb-2 font-medium">Signal</th>
                  <th className="pb-2 font-medium">Progress</th>
                  <th className="pb-2 font-medium">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/80">
                {satellites.map((sat) => (
                  <tr key={sat.id}>
                    <td className="py-3 pr-3">
                      <p className="font-semibold text-white">{sat.name}</p>
                      <p className="text-[11px] text-slate-400">{sat.purpose}</p>
                    </td>
                    <td className="py-3 pr-3 text-slate-200">
                      {sat.orbitAltitudeKm} km
                    </td>
                    <td className="py-3 pr-3 text-cyan-300">
                      {sat.signalStrength}%
                    </td>
                    <td className="py-3 pr-4">
                      <div className="flex items-center gap-2">
                        <div className="w-20">
                          <ProgressBar value={sat.progress} />
                        </div>
                        <span className="text-slate-300">{sat.progress}%</span>
                      </div>
                    </td>
                    <td className="py-3">
                      <StatusBadge status={sat.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
}

export default function SatellitesPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-white">Satellite Network</h1>
        <p className="mt-1 text-sm text-slate-400">
          Monitor orbital altitude, signal strength, and operational health.
        </p>
      </div>

      <Suspense fallback={<ListCardSkeleton rows={6} />}>
        <SatellitesNetworkContent />
      </Suspense>
    </div>
  );
}
