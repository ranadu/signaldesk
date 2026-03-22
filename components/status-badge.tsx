import { StatusValue, statusLabelMap } from "@/types";

const classes: Record<StatusValue, string> = {
  INVESTIGATING: "border-amber-400/20 bg-amber-400/10 text-amber-300",
  IDENTIFIED: "border-rose-400/20 bg-rose-400/10 text-rose-300",
  MONITORING: "border-sky-400/20 bg-sky-400/10 text-sky-300",
  RESOLVED: "border-emerald-400/20 bg-emerald-400/10 text-emerald-300",
};

export default function StatusBadge({ status }: { status: StatusValue }) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium ${classes[status]}`}
    >
      {statusLabelMap[status]}
    </span>
  );
}