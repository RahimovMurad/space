import Link from "next/link";

export default function MissionNotFound() {
  return (
    <div className="mx-auto max-w-lg rounded-2xl border border-cyan-500/20 bg-[#0c182e] p-8 text-center">
      <p className="text-xs font-semibold uppercase tracking-widest text-cyan-400">
        Mission 404
      </p>
      <h1 className="mt-2 text-2xl font-bold text-white">Mission Not Found</h1>
      <p className="mt-2 text-sm text-slate-400">
        No mission with that ID exists in our SQLite catalog.
      </p>
      <Link
        href="/missions"
        className="mt-5 inline-block rounded-lg bg-cyan-400 px-5 py-2 text-sm font-semibold text-slate-950 hover:bg-cyan-300"
      >
        Back to All Missions
      </Link>
    </div>
  );
}
