"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

type Incident = {
  service: string;
  severity: "SEV_1" | "SEV_2" | "SEV_3" | "SEV_4";
};

export default function IncidentChart({
  incidents,
}: {
  incidents: Incident[];
}) {
  const data = incidents.map((i) => ({
    name: i.service,
    severity:
      i.severity === "SEV_1"
        ? 4
        : i.severity === "SEV_2"
        ? 3
        : i.severity === "SEV_3"
        ? 2
        : 1,
  }));

  return (
    <div className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-4">
      <h3 className="mb-3 text-sm text-slate-400">
        Incident Severity Overview
      </h3>

      <ResponsiveContainer width="100%" height={220}>
        <LineChart data={data}>
          <XAxis dataKey="name" stroke="#64748b" />
          <YAxis stroke="#64748b" />
          <Tooltip />
          <Line
            type="monotone"
            dataKey="severity"
            stroke="#22d3ee"
            strokeWidth={2}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}