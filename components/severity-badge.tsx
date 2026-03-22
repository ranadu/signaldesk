import { SeverityValue, severityLabelMap } from "@/types";

const classes: Record<SeverityValue, string> = {
  SEV_1: "border-red-400/20 bg-red-400/10 text-red-300",
  SEV_2: "border-orange-400/20 bg-orange-400/10 text-orange-300",
  SEV_3: "border-yellow-400/20 bg-yellow-400/10 text-yellow-300",
  SEV_4: "border-slate-400/20 bg-slate-400/10 text-slate-300",
};

export default function SeverityBadge({
  severity,
}: {
  severity: SeverityValue;
}) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium ${classes[severity]}`}
    >
      {severityLabelMap[severity]}
    </span>
  );
}