export default function DashboardPage() {
  return (
    <div className="rounded-xl border border-cyan-500/15 bg-[#0c182e]/70 px-4 py-2.5 text-xs text-slate-300">
      Active Route: <code className="text-cyan-300">/dashboard</code> — Showing
      Overview across <code className="text-cyan-300">@missions</code>,{" "}
      <code className="text-cyan-300">@crew</code>, and{" "}
      <code className="text-cyan-300">@statistics</code> slots.
    </div>
  );
}
