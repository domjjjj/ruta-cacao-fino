const fmtUSD = (v) => `$${Number(v).toLocaleString("es-EC", { maximumFractionDigits: 0 })}`;

const LABELS = {
  opcion_a_credito_banecuador: "A. Crédito BanEcuador",
  opcion_b_capital_propio: "B. Capital propio",
  opcion_c_mixta: "C. Financiamiento mixto",
};

export function FinancingTable({ opciones, recomendada }) {
  return (
    <div className="overflow-x-auto border border-ink/10 rounded-sm">
      <table className="w-full text-sm">
        <thead>
          <tr className="bg-cacao text-parchment eyebrow">
            <th className="text-left px-4 py-3">Alternativa</th>
            <th className="text-right px-4 py-3">WACC</th>
            <th className="text-right px-4 py-3">VAN</th>
            <th className="text-right px-4 py-3">TIR</th>
            <th className="text-right px-4 py-3">B/C</th>
            <th className="text-right px-4 py-3">Recuperación</th>
            <th className="text-right px-4 py-3">Recup. descontada</th>
          </tr>
        </thead>
        <tbody>
          {Object.entries(opciones).map(([key, v]) => (
            <tr
              key={key}
              className={`ledger-number border-t border-ink/10 ${key === recomendada ? "bg-gold/20" : "bg-panel"}`}
            >
              <td className="px-4 py-3 font-body">
                {LABELS[key] || key}
                {key === recomendada && (
                  <span className="ml-2 text-[10px] uppercase tracking-wider text-ochre font-body align-middle">
                    recomendada
                  </span>
                )}
              </td>
              <td className="text-right px-4 py-3">{(v.wacc.wacc * 100).toFixed(2)}%</td>
              <td className="text-right px-4 py-3">{fmtUSD(v.van)}</td>
              <td className="text-right px-4 py-3">{v.tir_pct}%</td>
              <td className="text-right px-4 py-3">{v.relacion_beneficio_costo ?? "—"}</td>
              <td className="text-right px-4 py-3">
                {v.periodo_recuperacion_anios ? `${v.periodo_recuperacion_anios} años` : "—"}
              </td>
              <td className="text-right px-4 py-3">
                {v.periodo_recuperacion_descontado_anios ? `${v.periodo_recuperacion_descontado_anios} años` : "—"}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function RatiosTable({ dupont, liquidez }) {
  const rows = [
    ["Margen neto", `${(dupont.margen_neto * 100).toFixed(1)}%`],
    ["Rotación de activos", dupont.rotacion_activos.toFixed(2) + "x"],
    ["Multiplicador de capital", dupont.multiplicador_capital.toFixed(2) + "x"],
    ["ROA (DuPont)", `${(dupont.roa * 100).toFixed(1)}%`],
    ["ROE (DuPont)", `${(dupont.roe * 100).toFixed(1)}%`],
    ["Razón corriente (liquidez)", liquidez.razon_corriente ?? "—"],
    ["Endeudamiento total", `${(liquidez.endeudamiento_total * 100).toFixed(1)}%`],
    ["Cobertura de intereses", liquidez.cobertura_intereses ? `${liquidez.cobertura_intereses}x` : "—"],
  ];
  return (
    <div className="border border-ink/10 rounded-sm overflow-hidden">
      <table className="w-full text-sm">
        <tbody>
          {rows.map(([label, value], i) => (
            <tr key={label} className={i % 2 === 0 ? "bg-panel" : "bg-parchment"}>
              <td className="px-4 py-2.5 text-ink/80">{label}</td>
              <td className="px-4 py-2.5 text-right ledger-number font-medium">{value}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const RISKS = [
  { riesgo: "Volatilidad del precio internacional del cacao fino de aroma", tipo: "Económico", prob: "Media", impacto: "Alto" },
  { riesgo: "Estacionalidad de visitantes en la ruta vivencial", tipo: "Operativo", prob: "Alta", impacto: "Medio" },
  { riesgo: "Retraso o incumplimiento de certificación orgánica", tipo: "Operativo", prob: "Media", impacto: "Alto" },
  { riesgo: "Incremento de la tasa de interés del crédito productivo", tipo: "Financiero", prob: "Baja", impacto: "Medio" },
  { riesgo: "Plagas o pérdida de cosecha (monilla, escoba de bruja)", tipo: "Operativo", prob: "Media", impacto: "Alto" },
  { riesgo: "Apreciación del dólar frente a mercados de destino (competitividad exportadora)", tipo: "Económico", prob: "Media", impacto: "Medio" },
];

const badge = (level, kind) => {
  const map = {
    prob: { Baja: "bg-moss/20 text-moss", Media: "bg-gold/25 text-ochre", Alta: "bg-ochre/25 text-ochre" },
    imp: { Bajo: "bg-moss/20 text-moss", Medio: "bg-gold/25 text-ochre", Alto: "bg-ochre/30 text-ink" },
  };
  return `px-2 py-0.5 rounded-full text-xs font-medium ${map[kind][level]}`;
};

export function RisksTable() {
  return (
    <div className="overflow-x-auto border border-ink/10 rounded-sm">
      <table className="w-full text-sm">
        <thead>
          <tr className="bg-cacao text-parchment eyebrow">
            <th className="text-left px-4 py-3">Riesgo</th>
            <th className="text-left px-4 py-3">Tipo</th>
            <th className="text-left px-4 py-3">Probabilidad</th>
            <th className="text-left px-4 py-3">Impacto</th>
          </tr>
        </thead>
        <tbody>
          {RISKS.map((r, i) => (
            <tr key={r.riesgo} className={`border-t border-ink/10 ${i % 2 === 0 ? "bg-panel" : "bg-parchment"}`}>
              <td className="px-4 py-3 max-w-md">{r.riesgo}</td>
              <td className="px-4 py-3 text-ink/70">{r.tipo}</td>
              <td className="px-4 py-3">
                <span className={badge(r.prob, "prob")}>{r.prob}</span>
              </td>
              <td className="px-4 py-3">
                <span className={badge(r.impacto, "imp")}>{r.impacto}</span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
