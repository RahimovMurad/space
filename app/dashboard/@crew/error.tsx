"use client";

export default function CrewSlotError({
  error,
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  return (
    <section className="space-y-3 rounded-xl border border-rose-500/40 bg-[#0c182e] p-5">
      <p className="text-xs font-semibold uppercase tracking-wide text-rose-400">
        @crew Slot Error
      </p>
      <p className="text-sm text-slate-200">{error.message}</p>
      <p className="text-xs text-slate-400">
        Other parallel slots continue working independently.
      </p>
      <button
        type="button"
        onClick={reset}
        className="rounded-lg bg-cyan-400 px-3 py-1.5 text-xs font-semibold text-slate-950 hover:bg-cyan-300"
      >
        Recover @crew Slot
      </button>
    </section>
  );
}
