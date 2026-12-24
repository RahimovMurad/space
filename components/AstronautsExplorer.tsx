"use client";

import { useMemo, useState } from "react";
import { Search, Shield } from "lucide-react";
import type { Astronaut } from "@/types/space";
import { StatusBadge } from "./StatusBadge";

export default function AstronautsExplorer({
  astronauts,
}: {
  astronauts: Astronaut[];
}) {
  const [query, setQuery] = useState("");
  const [role, setRole] = useState("All");

  const roles = useMemo(() => {
    return ["All", ...Array.from(new Set(astronauts.map((a) => a.role)))];
  }, [astronauts]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return astronauts.filter((a) => {
      const matchQuery =
        !q ||
        a.name.toLowerCase().includes(q) ||
        a.country.toLowerCase().includes(q) ||
        a.agency.toLowerCase().includes(q);
      const matchRole = role === "All" || a.role === role;
      return matchQuery && matchRole;
    });
  }, [astronauts, query, role]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1 sm:max-w-sm">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search astronauts..."
            className="w-full rounded-lg border border-cyan-500/20 bg-[#0c182e] py-2 pl-9 pr-3 text-sm text-white placeholder:text-slate-400 focus:border-cyan-400 focus:outline-none"
          />
        </div>

        <select
          value={role}
          onChange={(e) => setRole(e.target.value)}
          className="rounded-lg border border-cyan-500/20 bg-[#0c182e] px-3 py-2 text-sm text-slate-200 focus:border-cyan-400 focus:outline-none"
        >
          {roles.map((r) => (
            <option key={r} value={r}>
              {r === "All" ? "All Roles" : r}
            </option>
          ))}
        </select>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((member) => (
          <article
            key={member.id}
            className="flex items-center gap-4 rounded-xl border border-cyan-500/20 bg-[#0c182e] p-4 transition-colors hover:border-cyan-400/50"
          >
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl border border-cyan-400/30 bg-gradient-to-br from-cyan-500/20 to-blue-900/60 text-lg font-bold text-cyan-200">
              {member.initials}
            </div>
            <div className="min-w-0 flex-1 space-y-1">
              <h2 className="truncate text-base font-semibold text-white">
                {member.name}
              </h2>
              <p className="text-xs text-slate-300">
                {member.flag} · {member.country} ({member.agency})
              </p>
              <p className="flex items-center gap-1 text-xs text-cyan-300">
                <Shield className="h-3.5 w-3.5 shrink-0" />
                {member.role}
              </p>
              <div className="pt-1">
                <StatusBadge status={member.status} />
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
