export default function DashboardTelemetryPage() {
  return (
    <div className="rounded-xl border border-cyan-500/20 bg-cyan-500/10 px-4 py-2.5 text-xs text-cyan-200">
      Active Route: <code className="font-semibold">/dashboard/telemetry</code>{" "}
      — Telemetry is active in <code>@statistics</code>. On hard refresh (F5),{" "}
      <code>@missions</code> and <code>@crew</code> render their{" "}
      <code>default.tsx</code> fallback.
    </div>
  );
}
