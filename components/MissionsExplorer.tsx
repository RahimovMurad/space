"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Calendar, ChevronLeft, ChevronRight, Compass, Search } from "lucide-react";
import type { Mission } from "@/types/space";
import { MissionBanner } from "./SpaceVisuals";
import { ProgressBar, StatusBadge } from "./StatusBadge";

const PAGE_SIZE = 6;

export default function MissionsExplorer({ missions }: { missions: Mission[] }) {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("All");
  const [sortBy, setSortBy] = useState<"newest" | "oldest" | "progress">("newest");
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = missions.filter((m) => {
      const matchQuery =
        !q ||
        m.name.toLowerCase().includes(q) ||
        m.destination.toLowerCase().includes(q);
      const matchStatus = status === "All" || m.status === status;
      return matchQuery && matchStatus;
    });

    return [...list].sort((a, b) => {
      if (sortBy === "progress") {
        return b.progress - a.progress;
      }
      if (sortBy === "oldest") {
        return a.launchDate.localeCompare(b.launchDate);
      }
      return b.launchDate.localeCompare(a.launchDate);
    });
  }, [missions, query, status, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const start = (safePage - 1) * PAGE_SIZE;
  const pageItems = filtered.slice(start, start + PAGE_SIZE);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="relative flex-1 md:max-w-sm">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setPage(1);
            }}
            placeholder="Search missions..."
            className="w-full rounded-lg border border-cyan-500/20 bg-[#0c182e] py-2 pl-9 pr-3 text-sm text-white placeholder:text-slate-400 focus:border-cyan-400 focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          <select
            value={status}
            onChange={(e) => {
              setStatus(e.target.value);
              setPage(1);
            }}
            className="rounded-lg border border-cyan-500/20 bg-[#0c182e] px-3 py-2 text-sm text-slate-200 focus:border-cyan-400 focus:outline-none"
          >
            <option value="All">All statuses</option>
            <option value="Active">Active</option>
            <option value="Upcoming">Upcoming</option>
            <option value="Completed">Completed</option>
          </select>

          <select
            value={sortBy}
            onChange={(e) =>
              setSortBy(e.target.value as "newest" | "oldest" | "progress")
            }
            className="rounded-lg border border-cyan-500/20 bg-[#0c182e] px-3 py-2 text-sm text-slate-200 focus:border-cyan-400 focus:outline-none"
          >
            <option value="newest">Launch date (Newest)</option>
            <option value="oldest">Launch date (Oldest)</option>
            <option value="progress">Progress (High to Low)</option>
          </select>
        </div>
      </div>

      {pageItems.length === 0 ? (
        <div className="rounded-xl border border-cyan-500/20 bg-[#0c182e] p-10 text-center text-sm text-slate-400">
          No space missions match your current filter.
        </div>
      ) : (
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {pageItems.map((mission) => (
            <article
              key={mission.id}
              className="flex flex-col justify-between overflow-hidden rounded-xl border border-cyan-500/20 bg-[#0c182e] transition-colors hover:border-cyan-400/50"
            >
              <div>
                <MissionBanner
                  category={mission.category}
                  accent={mission.accent}
                />
                <div className="space-y-3 p-4">
                  <div className="flex items-start justify-between gap-2">
                    <h2 className="text-lg font-semibold text-white">
                      {mission.name}
                    </h2>
                    <StatusBadge status={mission.status} />
                  </div>

                  <div className="space-y-1.5 text-xs text-slate-300">
                    <p className="flex items-center gap-2">
                      <Compass className="h-3.5 w-3.5 text-cyan-400" />
                      Destination: {mission.destination}
                    </p>
                    <p className="flex items-center gap-2">
                      <Calendar className="h-3.5 w-3.5 text-cyan-400" />
                      Launch Date: {mission.launchDate}
                    </p>
                  </div>

                  <div className="space-y-1.5 pt-1">
                    <div className="flex justify-between text-xs text-slate-400">
                      <span>Mission Progress</span>
                      <span className="font-semibold text-cyan-300">
                        {mission.progress}%
                      </span>
                    </div>
                    <ProgressBar value={mission.progress} />
                  </div>
                </div>
              </div>

              <div className="px-4 pb-4">
                <Link
                  href={`/missions/${mission.id}`}
                  className="block w-full rounded-lg border border-cyan-400/40 bg-cyan-500/10 py-2 text-center text-sm font-medium text-cyan-300 transition-colors hover:bg-cyan-400 hover:text-slate-950"
                >
                  View Details
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-800 pt-4 text-xs text-slate-400">
        <span>
          Showing {filtered.length === 0 ? 0 : start + 1}–
          {Math.min(start + PAGE_SIZE, filtered.length)} of {filtered.length}{" "}
          missions
        </span>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            disabled={safePage <= 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            className="rounded-lg border border-slate-700 p-1.5 text-slate-300 hover:border-cyan-400/50 disabled:opacity-40"
            aria-label="Previous page"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          {Array.from({ length: totalPages }).map((_, i) => {
            const pageNum = i + 1;
            return (
              <button
                key={pageNum}
                type="button"
                onClick={() => setPage(pageNum)}
                className={`h-8 w-8 rounded-lg text-xs font-semibold ${
                  safePage === pageNum
                    ? "bg-cyan-400 text-slate-950"
                    : "border border-slate-700 text-slate-300 hover:border-cyan-400/50"
                }`}
              >
                {pageNum}
              </button>
            );
          })}
          <button
            type="button"
            disabled={safePage >= totalPages}
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            className="rounded-lg border border-slate-700 p-1.5 text-slate-300 hover:border-cyan-400/50 disabled:opacity-40"
            aria-label="Next page"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
