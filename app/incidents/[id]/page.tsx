import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { formatDistanceToNow } from "date-fns";
import { ArrowLeft, CalendarClock, Layers3, User2 } from "lucide-react";
import StatusBadge from "@/components/status-badge";
import SeverityBadge from "@/components/severity-badge";
import UpdateIncidentForm from "@/components/update-incident-form";
import AddUpdateForm from "@/components/add-update-form";

type Props = {
  params: Promise<{ id: string }>;
};

export default async function IncidentDetailPage({ params }: Props) {
  const { id } = await params;

  const incident = await prisma.incident.findUnique({
    where: { id },
    include: {
      updates: {
        orderBy: {
          createdAt: "desc",
        },
      },
    },
  });

  if (!incident) {
    notFound();
  }

  return (
    <main className="mx-auto max-w-7xl px-6 py-10">
      <Link
        href="/"
        className="mb-6 inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-300 transition hover:bg-white/10"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to dashboard
      </Link>

      <div className="grid gap-6 xl:grid-cols-[1.3fr_0.7fr]">
        <div className="space-y-6">
          <section className="rounded-[28px] border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
            <div className="mb-4 flex flex-wrap items-center gap-2">
              <SeverityBadge severity={incident.severity} />
              <StatusBadge status={incident.status} />
              <span className="rounded-full border border-white/10 bg-slate-950/70 px-3 py-1 text-xs text-slate-400">
                {incident.service}
              </span>
            </div>

            <h1 className="text-3xl font-semibold tracking-tight text-white">
              {incident.title}
            </h1>

            <p className="mt-4 max-w-3xl text-base leading-7 text-slate-300">
              {incident.description}
            </p>

            <div className="mt-6 grid gap-4 md:grid-cols-3">
              <div className="rounded-2xl border border-white/10 bg-slate-950/70 p-4">
                <p className="text-sm text-slate-500">Owner</p>
                <p className="mt-2 inline-flex items-center gap-2 text-white">
                  <User2 className="h-4 w-4 text-slate-400" />
                  {incident.owner}
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-slate-950/70 p-4">
                <p className="text-sm text-slate-500">Created</p>
                <p className="mt-2 inline-flex items-center gap-2 text-white">
                  <CalendarClock className="h-4 w-4 text-slate-400" />
                  {formatDistanceToNow(new Date(incident.createdAt), {
                    addSuffix: true,
                  })}
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-slate-950/70 p-4">
                <p className="text-sm text-slate-500">Updates</p>
                <p className="mt-2 inline-flex items-center gap-2 text-white">
                  <Layers3 className="h-4 w-4 text-slate-400" />
                  {incident.updates.length}
                </p>
              </div>
            </div>
          </section>

          <AddUpdateForm
            incidentId={incident.id}
            currentStatus={incident.status}
          />

          <section className="rounded-[28px] border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
            <div className="mb-5">
              <h2 className="text-xl font-semibold text-white">Incident timeline</h2>
              <p className="mt-1 text-sm text-slate-400">
                Chronological updates captured during mitigation and recovery.
              </p>
            </div>

            <div className="space-y-4">
              {incident.updates.map((update) => (
                <div
                  key={update.id}
                  className="rounded-2xl border border-white/10 bg-slate-950/70 p-4"
                >
                  <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                    <p className="text-sm font-medium text-white">
                      {update.status ? `Status: ${update.status}` : "Timeline update"}
                    </p>
                    <p className="text-xs text-slate-500">
                      {formatDistanceToNow(new Date(update.createdAt), {
                        addSuffix: true,
                      })}
                    </p>
                  </div>

                  <p className="text-sm leading-6 text-slate-300">
                    {update.message}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </div>

        <div>
          <UpdateIncidentForm
            incident={{
              id: incident.id,
              title: incident.title,
              service: incident.service,
              owner: incident.owner,
              description: incident.description,
              severity: incident.severity,
              status: incident.status,
            }}
          />
        </div>
      </div>
    </main>
  );
}