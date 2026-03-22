import { prisma } from "@/lib/prisma";
import { IncidentStatus, Prisma, Severity } from "@prisma/client";
import { AlertTriangle, CheckCircle2, Clock3, Siren } from "lucide-react";
import StatCard from "@/components/stat-card";
import IncidentFilters from "@/components/incident-filters";
import IncidentListItem from "@/components/incident-list-item";
import CreateIncidentModal from "@/components/create-incident-modal";
import IncidentChart from "@/components/incident-chart";

type Props = {
  searchParams?: Promise<{
    q?: string;
    status?: string;
    severity?: string;
  }>;
};

export default async function Home({ searchParams }: Props) {
  const params = (await searchParams) ?? {};
  const q = params.q ?? "";
  const status = params.status ?? "ALL";
  const severity = params.severity ?? "ALL";

  const where: Prisma.IncidentWhereInput = {};

  if (q.trim()) {
    where.OR = [
      { title: { contains: q.trim() } },
      { service: { contains: q.trim() } },
      { owner: { contains: q.trim() } },
      { description: { contains: q.trim() } },
    ];
  }

  if (status !== "ALL") {
    where.status = status as IncidentStatus;
  }

  if (severity !== "ALL") {
    where.severity = severity as Severity;
  }

  const [incidents, totalOpen, criticalOpen, resolvedIncidents] = await Promise.all([
    prisma.incident.findMany({
      where,
      orderBy: [{ updatedAt: "desc" }],
    }),
    prisma.incident.count({
      where: {
        status: {
          not: IncidentStatus.RESOLVED,
        },
      },
    }),
    prisma.incident.count({
      where: {
        severity: Severity.SEV_1,
        status: {
          not: IncidentStatus.RESOLVED,
        },
      },
    }),
    prisma.incident.findMany({
      where: {
        status: IncidentStatus.RESOLVED,
      },
      select: {
        createdAt: true,
        updatedAt: true,
      },
    }),
  ]);

  const startOfToday = new Date();
  startOfToday.setHours(0, 0, 0, 0);

  const resolvedToday = resolvedIncidents.filter(
    (incident) => incident.updatedAt >= startOfToday
  ).length;

  const avgResolveHours =
    resolvedIncidents.length === 0
      ? 0
      : resolvedIncidents.reduce((acc, incident) => {
          return (
            acc +
            (incident.updatedAt.getTime() - incident.createdAt.getTime()) /
              (1000 * 60 * 60)
          );
        }, 0) / resolvedIncidents.length;

  return (
    <main className="relative">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-[-120px] top-8 h-72 w-72 rounded-full bg-cyan-500/10 blur-3xl" />
        <div className="absolute right-[-120px] top-24 h-80 w-80 rounded-full bg-violet-500/10 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 py-10">
        <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-300">
              <Siren className="h-3.5 w-3.5 text-cyan-300" />
              Engineering operations dashboard
            </div>

            <h1 className="text-4xl font-semibold tracking-tight text-white md:text-5xl">
              Incident command, without the clutter.
            </h1>

            <p className="mt-3 max-w-2xl text-base text-slate-400">
              Track outages, assign owners, post timeline updates, and keep
              system status visible with a clean, production-style workflow.
            </p>
          </div>

          <CreateIncidentModal />
        </div>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          <div className="relative">
            <StatCard
              label="Open Incidents"
              value={String(totalOpen)}
              subtitle="All active incidents across services"
            />
            <AlertTriangle className="pointer-events-none absolute right-5 top-5 h-5 w-5 text-amber-300" />
          </div>

          <div className="relative">
            <StatCard
              label="Critical Open"
              value={String(criticalOpen)}
              subtitle="SEV-1 incidents requiring immediate focus"
            />
            <Siren className="pointer-events-none absolute right-5 top-5 h-5 w-5 text-red-300" />
          </div>

          <div className="relative">
            <StatCard
              label="Resolved Today"
              value={String(resolvedToday)}
              subtitle="Incidents closed since midnight"
            />
            <CheckCircle2 className="pointer-events-none absolute right-5 top-5 h-5 w-5 text-emerald-300" />
          </div>

          <div className="relative">
            <StatCard
              label="Avg Resolution"
              value={`${avgResolveHours.toFixed(1)}h`}
              subtitle="Average time from creation to resolution"
            />
            <Clock3 className="pointer-events-none absolute right-5 top-5 h-5 w-5 text-sky-300" />
          </div>
        </div>

        <div className="mt-8">
          <IncidentFilters q={q} status={status} severity={severity} />
        </div>

        <IncidentChart incidents={incidents} />

        <section className="mt-8">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="text-xl font-semibold text-white">Incidents</h2>
              <p className="mt-1 text-sm text-slate-400">
                Review active work, recent changes, and service ownership.
              </p>
            </div>
            <div className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-sm text-slate-400">
              {incidents.length} result{incidents.length === 1 ? "" : "s"}
            </div>
          </div>

          <div className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-4">
            <h3 className="text-lg font-semibold mb-2">System Health</h3>

            <div className="flex gap-4">
              <div className="text-green-400">Auth Service: Healthy</div>
              <div className="text-yellow-400">Payments: Degraded</div>
              <div className="text-red-400">API Gateway: Incident</div>
            </div>
          </div>

          {incidents.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-white/10 bg-white/5 p-10 text-center">
              <p className="text-lg font-medium text-white">No incidents found</p>
              <p className="mt-2 text-sm text-slate-400">
                Try resetting filters or create a new incident to populate the dashboard.
              </p>
            </div>
          ) : (
            <div className="grid gap-4">
              {incidents.map((incident) => (
                <IncidentListItem
                  key={incident.id}
                  incident={{
                    ...incident,
                    status: incident.status,
                    severity: incident.severity,
                  }}
                />
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}