"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  SEVERITY_OPTIONS,
  STATUS_OPTIONS,
  severityLabelMap,
  statusLabelMap,
} from "@/types";

type Props = {
  incident: {
    id: string;
    title: string;
    service: string;
    owner: string;
    description: string;
    severity: string;
    status: string;
  };
};

export default function UpdateIncidentForm({ incident }: Props) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    title: incident.title,
    service: incident.service,
    owner: incident.owner,
    description: incident.description,
    severity: incident.severity,
    status: incident.status,
  });

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch(`/api/incidents/${incident.id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      if (!res.ok) {
        throw new Error("Failed to update incident");
      }

      router.refresh();
    } catch (error) {
      console.error(error);
      alert("Could not update incident.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form
      onSubmit={onSubmit}
      className="rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl"
    >
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-white">Incident settings</h3>
        <p className="mt-1 text-sm text-slate-400">
          Update metadata, assignment, and lifecycle state.
        </p>
      </div>

      <div className="grid gap-4">
        <input
          value={form.title}
          onChange={(e) =>
            setForm((prev) => ({ ...prev, title: e.target.value }))
          }
          className="rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-white outline-none placeholder:text-slate-500 focus:border-cyan-400/40"
        />

        <input
          value={form.service}
          onChange={(e) =>
            setForm((prev) => ({ ...prev, service: e.target.value }))
          }
          className="rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-white outline-none placeholder:text-slate-500 focus:border-cyan-400/40"
        />

        <input
          value={form.owner}
          onChange={(e) =>
            setForm((prev) => ({ ...prev, owner: e.target.value }))
          }
          className="rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-white outline-none placeholder:text-slate-500 focus:border-cyan-400/40"
        />

        <div className="grid gap-4 md:grid-cols-2">
          <select
            value={form.severity}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, severity: e.target.value }))
            }
            className="rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-white outline-none focus:border-cyan-400/40"
          >
            {SEVERITY_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {severityLabelMap[option]}
              </option>
            ))}
          </select>

          <select
            value={form.status}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, status: e.target.value }))
            }
            className="rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-white outline-none focus:border-cyan-400/40"
          >
            {STATUS_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {statusLabelMap[option]}
              </option>
            ))}
          </select>
        </div>

        <textarea
          rows={5}
          value={form.description}
          onChange={(e) =>
            setForm((prev) => ({ ...prev, description: e.target.value }))
          }
          className="rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-white outline-none placeholder:text-slate-500 focus:border-cyan-400/40"
        />

        <button
          type="submit"
          disabled={loading}
          className="rounded-2xl bg-white px-4 py-3 text-sm font-semibold text-slate-950 transition hover:bg-slate-200 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? "Saving..." : "Save changes"}
        </button>
      </div>
    </form>
  );
}