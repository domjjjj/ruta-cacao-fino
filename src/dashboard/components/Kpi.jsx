export default function Kpi({ label, value, hint, tone = "ink" }) {
  const toneClass = {
    ink: "text-ink",
    moss: "text-moss",
    ochre: "text-ochre",
    gold: "text-gold",
  }[tone];

  return (
    <div className="bg-panel border border-ink/10 rounded-sm p-5 flex flex-col gap-1">
      <span className="eyebrow text-ink/50">{label}</span>
      <span className={`ledger-number text-3xl font-semibold ${toneClass}`}>{value}</span>
      {hint && <span className="text-xs text-ink/60">{hint}</span>}
    </div>
  );
}
