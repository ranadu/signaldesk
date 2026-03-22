type Props = {
  label: string;
  value: string;
  subtitle: string;
};

export default function StatCard({ label, value, subtitle }: Props) {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 p-5 shadow-[0_0_40px_rgba(15,23,42,0.35)] backdrop-blur-xl">
      <p className="text-sm text-slate-400">{label}</p>
      <p className="mt-2 text-3xl font-semibold tracking-tight text-white">
        {value}
      </p>
      <p className="mt-2 text-sm text-slate-500">{subtitle}</p>
    </div>
  );
}