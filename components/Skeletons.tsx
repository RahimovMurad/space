export function MissionGridSkeleton({ count = 3 }: { count?: number }) {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className="animate-pulse overflow-hidden rounded-xl border border-cyan-500/15 bg-[#0c182e]"
        >
          <div className="h-32 bg-slate-800/80" />
          <div className="space-y-3 p-4">
            <div className="h-5 w-2/3 rounded bg-slate-800" />
            <div className="h-3.5 w-full rounded bg-slate-800/70" />
            <div className="h-2 w-full rounded bg-slate-800" />
            <div className="h-8 w-full rounded bg-slate-800/60" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function ListCardSkeleton({ rows = 3 }: { rows?: number }) {
  return (
    <div className="animate-pulse space-y-3 rounded-xl border border-cyan-500/15 bg-[#0c182e] p-4">
      <div className="h-5 w-1/3 rounded bg-slate-800" />
      {Array.from({ length: rows }).map((_, i) => (
        <div
          key={i}
          className="flex items-center gap-3 rounded-lg border border-slate-800/80 bg-[#081224] p-3"
        >
          <div className="h-10 w-10 rounded-full bg-slate-800" />
          <div className="flex-1 space-y-2">
            <div className="h-4 w-1/2 rounded bg-slate-800" />
            <div className="h-3 w-1/3 rounded bg-slate-800/70" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function TelemetrySkeleton() {
  return (
    <div className="animate-pulse space-y-3 rounded-xl border border-cyan-500/15 bg-[#0c182e] p-4">
      <div className="flex items-center justify-between">
        <div className="h-5 w-36 rounded bg-slate-800" />
        <div className="h-5 w-20 rounded bg-slate-800" />
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        {Array.from({ length: 4 }).map((_, i) => (
          <div
            key={i}
            className="h-20 rounded-lg border border-slate-800 bg-[#081224] p-3"
          />
        ))}
      </div>
    </div>
  );
}

export function SlotSkeleton({ title }: { title: string }) {
  return (
    <div className="animate-pulse space-y-3 rounded-xl border border-cyan-500/15 bg-[#0c182e] p-5">
      <div className="text-xs font-medium text-cyan-400/70">
        Loading {title}...
      </div>
      <div className="h-16 rounded-lg bg-slate-800/70" />
      <div className="h-16 rounded-lg bg-slate-800/70" />
      <div className="h-16 rounded-lg bg-slate-800/70" />
    </div>
  );
}
