import data from "../data/processed/financials.json";
import Section from "../src/dashboard/components/Section";
import Kpi from "../src/dashboard/components/Kpi";
import {
  CashFlowChart,
  RevenueBreakdownChart,
  ScenarioChart,
  SensitivityChart,
} from "../src/dashboard/components/Charts";
import { FinancingTable, RatiosTable, RisksTable } from "../src/dashboard/components/Tables";

const fmtUSD = (v) => `$${Number(v).toLocaleString("es-EC", { maximumFractionDigits: 0 })}`;

export default function Page() {
  const chosen = data.opcion_recomendada_preliminar;
  const chosenResult = data.opciones_financiamiento[chosen];
  const dcf = data.valoracion.flujo_caja_descontado;
  const mult = data.valoracion.multiplos_comparables;

  return (
    <main className="max-w-6xl mx-auto px-6 md:px-10">
      {/* HERO */}
      <header className="pt-14 pb-10">
        <span className="eyebrow text-ochre">Proyecto integrador · Finanzas corporativas e ingeniería económica</span>
        <h1 className="font-display text-4xl md:text-6xl leading-[1.05] mt-3 text-ink">
          Ruta del Cacao Fino
        </h1>
        <p className="mt-5 max-w-2xl text-ink/75 text-lg">
          Emprendimiento ficticio de agroturismo y exportación de cacao fino de aroma,
          inspirado en el modelo de comercio directo y valor agregado de la industria
          ecuatoriana de cacao fino. Este dashboard resume la evaluación económica y
          financiera de la decisión de inversión.
        </p>
        <div className="mt-6 bg-panel border border-ink/10 rounded-sm p-5 max-w-3xl">
          <span className="eyebrow text-ink/50">Pregunta del desafío</span>
          <p className="font-display text-xl mt-1 text-ink">
            ¿Es económica y financieramente viable invertir en la ampliación de capacidad
            (centro de acopio, certificación orgánica y ruta turística) financiada mediante
            crédito productivo de BanEcuador, frente a capital propio o financiamiento mixto,
            en un horizonte de 5 años?
          </p>
        </div>
      </header>

      {/* KPIs */}
      <Section n="01" title="Indicadores clave">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Kpi label="VAN (5 años)" value={fmtUSD(chosenResult.van)} tone="moss" hint={`WACC ${(chosenResult.wacc.wacc * 100).toFixed(2)}%`} />
          <Kpi label="TIR" value={`${chosenResult.tir_pct}%`} tone="ochre" hint="vs. WACC como tasa de corte" />
          <Kpi label="Relación B/C" value={chosenResult.relacion_beneficio_costo} tone="gold" />
          <Kpi
            label="Recuperación"
            value={`${chosenResult.periodo_recuperacion_anios} años`}
            hint={`Descontada: ${chosenResult.periodo_recuperacion_descontado_anios} años`}
          />
        </div>
      </Section>

      {/* Flujo de caja */}
      <Section n="02" title="Flujo de caja proyectado" subtitle="EBITDA y flujo de caja libre a 5 años, opción de financiamiento recomendada (crédito BanEcuador).">
        <CashFlowChart data={data.flujo_de_caja_libre} />
      </Section>

      {/* Ingresos por línea de negocio */}
      <Section n="03" title="Ingresos por línea de negocio" subtitle="Ruta vivencial, chocolate artesanal local y exportación de grano fino de aroma.">
        <RevenueBreakdownChart data={data.flujo_de_ingresos} />
      </Section>

      {/* Financiamiento */}
      <Section n="04" title="Alternativas de financiamiento" subtitle="Comparación de crédito productivo, capital propio y esquema mixto, cada uno con su propio WACC.">
        <FinancingTable opciones={data.opciones_financiamiento} recomendada={chosen} />
      </Section>

      {/* Escenarios y sensibilidad */}
      <Section n="05" title="Escenarios y análisis de sensibilidad" subtitle="El VAN se recalcula bajo escenarios pesimista, base y optimista, y ante variaciones en ingresos y en costos.">
        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <p className="eyebrow text-ink/50 mb-2">Escenarios</p>
            <ScenarioChart data={data.escenarios} />
          </div>
          <div>
            <p className="eyebrow text-ink/50 mb-2">Sensibilidad del VAN</p>
            <SensitivityChart dataPrecio={data.sensibilidad_precio_ventas} dataCostos={data.sensibilidad_costos} />
          </div>
        </div>
        <p className="mt-4 text-sm text-ink/70 ledger-number">
          Punto de equilibrio en ingresos: {fmtUSD(data.punto_equilibrio_ingresos_anuales)} / año
        </p>
      </Section>

      {/* Razones financieras */}
      <Section n="06" title="Razones financieras y sistema DuPont" subtitle="Estimadas sobre el balance proyectado al año 5 del emprendimiento.">
        <RatiosTable dupont={data.razones_financieras.dupont} liquidez={data.razones_financieras.liquidez_endeudamiento} />
      </Section>

      {/* Valoración */}
      <Section n="07" title="Valoración de la empresa" subtitle="Método principal (flujo de caja descontado) y método de contraste (múltiplos comparables de agroindustria/alimentos de nicho).">
        <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-panel border border-ink/10 rounded-sm p-5">
            <p className="eyebrow text-ink/50 mb-3">Flujo de caja descontado</p>
            <p className="ledger-number text-3xl text-moss font-semibold">{fmtUSD(dcf.valor_empresa_dcf)}</p>
            <p className="text-sm text-ink/60 mt-2">
              VP flujos explícitos: {fmtUSD(dcf.van_flujos_explicitos)} · VP valor terminal: {fmtUSD(dcf.vp_valor_terminal)}
            </p>
          </div>
          <div className="bg-panel border border-ink/10 rounded-sm p-5">
            <p className="eyebrow text-ink/50 mb-3">Múltiplos comparables</p>
            <p className="ledger-number text-3xl text-ochre font-semibold">{fmtUSD(mult.valor_empresa_multiplos)}</p>
            <p className="text-sm text-ink/60 mt-2">
              EBITDA de referencia: {fmtUSD(mult.ebitda_referencia)} · Múltiplo EV/EBITDA: {mult.multiplo_ev_ebitda}x
            </p>
          </div>
        </div>
        <p className="mt-4 text-sm text-ink/70 max-w-3xl">
          La diferencia entre ambos métodos refleja que el DCF captura el crecimiento
          específico del modelo de tres líneas de ingreso (turismo, chocolate, exportación),
          mientras que los múltiplos comparables reflejan el promedio del sector y no el
          perfil de crecimiento particular del proyecto.
        </p>
      </Section>

      {/* Riesgos */}
      <Section n="08" title="Principales riesgos" subtitle="Matriz de riesgos económicos, financieros y operativos identificados.">
        <RisksTable />
      </Section>

      {/* Recomendación */}
      <Section n="09" title="Recomendación final">
        <div className="bg-cacao text-parchment rounded-sm p-6 md:p-8">
          <p className="font-display text-2xl mb-3">
            Se recomienda proceder con la inversión financiada mediante crédito productivo de BanEcuador.
          </p>
          <p className="text-parchment/80 max-w-3xl">
            Con un VAN positivo de {fmtUSD(chosenResult.van)} y una TIR de {chosenResult.tir_pct}%,
            muy por encima del WACC de {(chosenResult.wacc.wacc * 100).toFixed(2)}%, el proyecto
            crea valor incluso en el escenario pesimista. El financiamiento con crédito productivo
            aprovecha una tasa preferencial y evita comprometer la totalidad del capital propio,
            manteniendo un margen de maniobra financiero para imprevistos operativos (clima,
            plagas, estacionalidad turística).
          </p>
        </div>
      </Section>

      {/* Fuentes */}
      <footer className="border-t border-ink/15 py-8 mt-4 text-sm text-ink/60">
        <p className="eyebrow text-ink/40 mb-2">Fuentes de información</p>
        <ul className="space-y-1">
          <li>Banco Central del Ecuador — tasas de referencia e indicadores macroeconómicos.</li>
          <li>BanEcuador — condiciones de crédito productivo/agrícola.</li>
          <li>Pro Ecuador / Superintendencia de Compañías — referencias sectoriales de agroindustria y exportación de cacao fino de aroma.</li>
          <li className="text-ochre">
            {data.meta.nota}
          </li>
        </ul>
        <p className="mt-4 ledger-number">Fecha de actualización: {data.meta.fecha_actualizacion}</p>
      </footer>
    </main>
  );
}
