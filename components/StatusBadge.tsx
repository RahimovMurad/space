export function StatusBadge({ status }: { status: string }) {
  const styles: Record<string, string> = {
    Active: "border-emerald-400/40 bg-emerald-500/15 text-emerald-300",
    "In Orbit": "border-emerald-400/40 bg-emerald-500/15 text-emerald-300",
    "On Mission": "border-emerald-400/40 bg-emerald-500/15 text-emerald-300",
    "In Progress": "border-cyan-400/40 bg-cyan-500/15 text-cyan-300",
    Upcoming: "border-indigo-400/40 bg-indigo-500/15 text-indigo-300",
    Available: "border-sky-400/40 bg-sky-500/15 text-sky-300",
    Completed: "border-slate-500/40 bg-slate-700/40 text-slate-200",
    Maintenance: "border-amber-400/40 bg-amber-500/15 text-amber-300",
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium ${
        styles[status] ?? "border-slate-600 bg-slate-800 text-slate-300"
      }`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {status}
    </span>
  );
}

export function ProgressBar({ value }: { value: number }) {
  const clamped = Math.max(0, Math.min(100, value));
  return (
    <div className="h-2 w-full overflow-hidden rounded-full bg-slate-800">
      <div
        className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-sky-400 transition-all"
        style={{ width: `${clamped}%` }}
      />
    </div>
  );
}
