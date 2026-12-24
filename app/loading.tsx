import { MissionGridSkeleton } from "@/components/Skeletons";

export default function GlobalLoading() {
  return (
    <div className="space-y-6">
      <div className="h-10 w-64 animate-pulse rounded-lg bg-slate-800/80" />
      <MissionGridSkeleton count={6} />
    </div>
  );
}
