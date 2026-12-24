import Link from "next/link";
import { Orbit } from "lucide-react";

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-cyan-500/15 bg-[#060d1b]">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-6 text-xs text-slate-400 sm:flex-row sm:px-6">
        <div className="flex items-center gap-2">
          <Orbit className="h-4 w-4 text-cyan-400" />
          <span className="font-semibold text-white">SpaceTrack</span>
          <span>| Space Mission Control</span>
        </div>
        <div className="flex flex-wrap items-center gap-4">
          <Link href="/" className="hover:text-cyan-300">
            Home
          </Link>
          <Link href="/missions" className="hover:text-cyan-300">
            Missions
          </Link>
          <Link href="/astronauts" className="hover:text-cyan-300">
            Astronauts
          </Link>
          <Link href="/satellites" className="hover:text-cyan-300">
            Satellites
          </Link>
          <Link href="/dashboard" className="hover:text-cyan-300">
            Dashboard
          </Link>
          <Link href="/about" className="hover:text-cyan-300">
            About
          </Link>
        </div>
      </div>
    </footer>
  );
}
