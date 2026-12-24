import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-lg rounded-2xl border border-cyan-500/20 bg-[#0c182e] p-8 text-center">
      <p className="text-sm font-semibold uppercase tracking-widest text-cyan-400">
        404 · Lost in Orbit
      </p>
      <h1 className="mt-2 text-3xl font-bold text-white">Page Not Found</h1>
      <p className="mt-2 text-sm text-slate-400">
        The requested mission or route does not exist in SpaceTrack telemetry.
      </p>
      <Link
        href="/"
        className="mt-6 inline-block rounded-lg bg-cyan-400 px-5 py-2.5 text-sm font-semibold text-slate-950 hover:bg-cyan-300"
      >
        Return to Mission Control
      </Link>
    </div>
  );
}
