export default function Section({ n, title, subtitle, children }) {
  return (
    <section className="border-t border-ink/15 py-10 first:border-t-0 first:pt-0">
      <div className="flex items-baseline gap-4 mb-6">
        <span className="ledger-number text-ochre text-sm">Partida {n}</span>
        <h2 className="font-display text-2xl md:text-3xl text-ink">{title}</h2>
      </div>
      {subtitle && <p className="text-ink/70 mb-6 max-w-3xl">{subtitle}</p>}
      {children}
    </section>
  );
}
