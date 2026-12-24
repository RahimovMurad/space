"use client";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="mx-auto max-w-lg rounded-2xl border border-rose-500/30 bg-[#0c182e] p-8 text-center">
      <p className="text-xs font-semibold uppercase tracking-widest text-rose-400">
        System Fault
      </p>
      <h1 className="mt-2 text-2xl font-bold text-white">
        Something went wrong
      </h1>
      <p className="mt-2 text-sm text-slate-400">{error.message}</p>
      <button
        type="button"
        onClick={reset}
        className="mt-5 rounded-lg bg-cyan-400 px-4 py-2 text-sm font-semibold text-slate-950 hover:bg-cyan-300"
      >
        Retry
      </button>
    </div>
  );
}
