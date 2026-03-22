import Link from "next/link";
import { formatDistanceToNow } from "date-fns";
import StatusBadge from "@/components/status-badge";
import SeverityBadge from "@/components/severity-badge";
import { ChevronRight, User2 } from "lucide-react";
import { SeverityValue, StatusValue } from "@/types";

type Props = {
  incident: {
    id: string;
    title: string;
    service: string;
    description: string;
    owner: string;
    status: StatusValue;
    severity: SeverityValue;
    updatedAt: Date;
  };
};

export default function IncidentListItem({ incident }: Props) {
  return (
    <Link
      href={`/incidents/${incident.id}`}
      className="group block rounded-3xl border border-white/10 bg-white/[0.04] p-5 transition hover:-translate-y-0.5 hover:border-cyan-400/20 hover:bg-white/[0.06]"
    >
      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div className="min-w-0 flex-1">
          <div className="mb-3 flex flex-wrap items-center gap-2">
            <SeverityBadge severity={incident.severity} />
            <StatusBadge status={incident.status} />
            <span className="rounded-full border border-white/10 bg-slate-950/70 px-3 py-1 text-xs text-slate-400">
              {incident.service}
            </span>
          </div>

          <h3 className="text-lg font-semibold tracking-tight text-white">
            {incident.title}
          </h3>

          <p className="mt-2 line-clamp-2 max-w-3xl text-sm text-slate-400">
            {incident.description}
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-slate-500">
            <span className="inline-flex items-center gap-2">
              <User2 className="h-4 w-4" />
              {incident.owner}
            </span>
            <span>
              Updated{" "}
              {formatDistanceToNow(new Date(incident.updatedAt), {
                addSuffix: true,
              })}
            </span>
          </div>
        </div>

        <div className="flex items-center text-slate-500 transition group-hover:text-cyan-300">
          <ChevronRight className="h-5 w-5" />
        </div>
      </div>
    </Link>
  );
}