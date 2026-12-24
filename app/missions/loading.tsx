import { MissionGridSkeleton } from "@/components/Skeletons";

export default function MissionsLoading() {
  return (
    <div className="space-y-6">
      <div className="h-9 w-56 animate-pulse rounded-lg bg-slate-800" />
      <MissionGridSkeleton count={6} />
    </div>
  );
}
