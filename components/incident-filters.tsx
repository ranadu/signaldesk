import Link from "next/link";
import { Search, RotateCcw } from "lucide-react";
import { SEVERITY_OPTIONS, STATUS_OPTIONS, severityLabelMap, statusLabelMap } from "@/types";

type Props = {
  q: string;
  status: string;
  severity: string;
};

export default function IncidentFilters({ q, status, severity }: Props) {
  return (
    <form
      method="GET"
      className="rounded-3xl border border-white/10 bg-white/5 p-4 backdrop-blur-xl"
    >
      <div className="grid gap-3 lg:grid-cols-[1.4fr_0.8fr_0.8fr_auto_auto]">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-3.5 h-4 w-4 text-slate-500" />
          <input
            type="text"
            name="q"
            defaultValue={q}
            placeholder="Search title, service, owner..."
            className="w-full rounded-2xl border border-white/10 bg-slate-950/70 px-10 py-3 text-sm text-white outline-none ring-0 placeholder:text-slate-500 focus:border-cyan-400/40"
          />
        </div>

        <select
          name="status"
          defaultValue={status}
          className="rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-sm text-white outline-none focus:border-cyan-400/40"
        >
          <option value="ALL">All statuses</option>
          {STATUS_OPTIONS.map((item) => (
            <option key={item} value={item}>
              {statusLabelMap[item]}
            </option>
          ))}
        </select>

        <select
          name="severity"
          defaultValue={severity}
          className="rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-sm text-white outline-none focus:border-cyan-400/40"
        >
          <option value="ALL">All severities</option>
          {SEVERITY_OPTIONS.map((item) => (
            <option key={item} value={item}>
              {severityLabelMap[item]}
            </option>
          ))}
        </select>

        <button
          type="submit"
          className="rounded-2xl border border-cyan-400/20 bg-cyan-400/10 px-4 py-3 text-sm font-medium text-cyan-200 transition hover:bg-cyan-400/15"
        >
          Apply
        </button>

        <Link
          href="/"
          className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-300 transition hover:bg-white/10"
        >
          <RotateCcw className="h-4 w-4" />
          Reset
        </Link>
      </div>
    </form>
  );
}