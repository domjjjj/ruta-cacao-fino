"use client";

import {
  ResponsiveContainer,
  ComposedChart,
  BarChart,
  LineChart,
  Bar,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";

const COLORS = {
  ink: "#33201A",
  moss: "#5B6E4F",
  ochre: "#B8722C",
  gold: "#C9A227",
};

const fmtUSD = (v) => `$${Number(v).toLocaleString("es-EC", { maximumFractionDigits: 0 })}`;

const tooltipStyle = {
  background: "#FBF7EC",
  border: "1px solid rgba(51,32,26,0.15)",
  borderRadius: 2,
  fontFamily: "var(--font-mono)",
  fontSize: 12,
};

export function CashFlowChart({ data }) {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <ComposedChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="rgba(51,32,26,0.12)" />
        <XAxis dataKey="anio" tickFormatter={(v) => `Año ${v}`} tick={{ fontFamily: "var(--font-mono)", fontSize: 12 }} />
        <YAxis tickFormatter={fmtUSD} tick={{ fontFamily: "var(--font-mono)", fontSize: 11 }} width={80} />
        <Tooltip formatter={fmtUSD} contentStyle={tooltipStyle} />
        <Legend />
        <Bar dataKey="ebitda" name="EBITDA" fill={COLORS.gold} radius={[2, 2, 0, 0]} />
        <Line type="monotone" dataKey="flujo_caja_libre" name="Flujo de caja libre" stroke={COLORS.ochre} strokeWidth={3} dot={{ r: 4 }} />
      </ComposedChart>
    </ResponsiveContainer>
  );
}

export function RevenueBreakdownChart({ data }) {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="rgba(51,32,26,0.12)" />
        <XAxis dataKey="anio" tickFormatter={(v) => `Año ${v}`} tick={{ fontFamily: "var(--font-mono)", fontSize: 12 }} />
        <YAxis tickFormatter={fmtUSD} tick={{ fontFamily: "var(--font-mono)", fontSize: 11 }} width={80} />
        <Tooltip formatter={fmtUSD} contentStyle={tooltipStyle} />
        <Legend />
        <Bar dataKey="tours" name="Ruta vivencial" stackId="a" fill={COLORS.moss} />
        <Bar dataKey="chocolate" name="Chocolate artesanal" stackId="a" fill={COLORS.gold} />
        <Bar dataKey="exportacion" name="Exportación grano fino" stackId="a" fill={COLORS.ochre} />
      </BarChart>
    </ResponsiveContainer>
  );
}

export function ScenarioChart({ data }) {
  const rows = [
    { escenario: "Pesimista", VAN: data.pesimista.van, TIR: data.pesimista.tir_pct },
    { escenario: "Base", VAN: data.base.van, TIR: data.base.tir_pct },
    { escenario: "Optimista", VAN: data.optimista.van, TIR: data.optimista.tir_pct },
  ];
  return (
    <ResponsiveContainer width="100%" height={280}>
      <BarChart data={rows} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="rgba(51,32,26,0.12)" />
        <XAxis dataKey="escenario" tick={{ fontFamily: "var(--font-mono)", fontSize: 12 }} />
        <YAxis tickFormatter={fmtUSD} tick={{ fontFamily: "var(--font-mono)", fontSize: 11 }} width={80} />
        <Tooltip formatter={fmtUSD} contentStyle={tooltipStyle} />
        <Bar dataKey="VAN" fill={COLORS.moss} radius={[2, 2, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}

export function SensitivityChart({ dataPrecio, dataCostos }) {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <LineChart margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="rgba(51,32,26,0.12)" />
        <XAxis
          dataKey="variacion_pct"
          type="number"
          domain={["dataMin", "dataMax"]}
          tickFormatter={(v) => `${v}%`}
          tick={{ fontFamily: "var(--font-mono)", fontSize: 12 }}
          allowDuplicatedCategory={false}
        />
        <YAxis tickFormatter={fmtUSD} tick={{ fontFamily: "var(--font-mono)", fontSize: 11 }} width={80} />
        <Tooltip formatter={fmtUSD} labelFormatter={(v) => `Variación ${v}%`} contentStyle={tooltipStyle} />
        <Legend />
        <Line data={dataPrecio} dataKey="van" name="VAN vs. ingresos/ventas" stroke={COLORS.ochre} strokeWidth={2.5} dot={false} />
        <Line data={dataCostos} dataKey="van" name="VAN vs. costos" stroke={COLORS.moss} strokeWidth={2.5} dot={false} strokeDasharray="4 3" />
      </LineChart>
    </ResponsiveContainer>
  );
}
