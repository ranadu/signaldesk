import Link from "next/link";
import { ShieldAlert, Sparkles } from "lucide-react";

export default function TopBar() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/75 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link href="/" className="group flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-cyan-400/20 bg-cyan-400/10 shadow-[0_0_30px_rgba(34,211,238,0.12)]">
            <ShieldAlert className="h-5 w-5 text-cyan-300" />
          </div>

          <div>
            <p className="text-lg font-semibold tracking-tight text-white">
              SignalDesk
            </p>
            <p className="text-sm text-slate-400">
              Incident tracking for engineering teams
            </p>
          </div>
        </Link>

        <div className="hidden items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-2 text-sm text-slate-300 md:flex">
          <Sparkles className="h-4 w-4 text-violet-300" />
          Production-style portfolio project
        </div>
      </div>
    </header>
  );
}