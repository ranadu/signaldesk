"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { STATUS_OPTIONS, statusLabelMap } from "@/types";

export default function AddUpdateForm({
  incidentId,
  currentStatus,
}: {
  incidentId: string;
  currentStatus: string;
}) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState(currentStatus);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!message.trim()) return;

    setLoading(true);

    try {
      const res = await fetch(`/api/incidents/${incidentId}/updates`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message,
          status,
        }),
      });

      if (!res.ok) {
        throw new Error("Failed to add update");
      }

      setMessage("");
      router.refresh();
    } catch (error) {
      console.error(error);
      alert("Could not post update.");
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
        <h3 className="text-lg font-semibold text-white">Post update</h3>
        <p className="mt-1 text-sm text-slate-400">
          Add a timeline event and optionally change incident status.
        </p>
      </div>

      <div className="grid gap-4">
        <textarea
          rows={5}
          placeholder="Example: Root cause narrowed to auth token refresh bug. Temporary mitigation deployed."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-white outline-none placeholder:text-slate-500 focus:border-cyan-400/40"
        />

        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-white outline-none focus:border-cyan-400/40"
        >
          {STATUS_OPTIONS.map((option) => (
            <option key={option} value={option}>
              {statusLabelMap[option]}
            </option>
          ))}
        </select>

        <button
          type="submit"
          disabled={loading}
          className="rounded-2xl bg-cyan-400 px-4 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? "Posting..." : "Post update"}
        </button>
      </div>
    </form>
  );
}