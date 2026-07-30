"""
Ruta del Cacao Fino - Modelo financiero
========================================
Emprendimiento ficticio inspirado en la industria ecuatoriana de cacao fino
de aroma (modelo Pacari: comercio directo con productores, agregación de
valor, exportación de nicho + turismo vivencial).

Este script:
1. Define los supuestos del proyecto (INVENTADOS/SIMULADOS y así declarados,
   porque la empresa es ficticia; se apoyan en referencias públicas de
   contexto: tasas BCE, costo de crédito productivo BanEcuador, precios FOB
   de cacao fino de aroma).
2. Construye el flujo de caja libre a 5 años.
3. Calcula VAN, TIR, relación B/C, periodo de recuperación (simple y
   descontado).
4. Calcula WACC a partir de costo de deuda y costo de patrimonio (CAPM).
5. Calcula razones financieras proyectadas y sistema DuPont.
6. Corre escenarios (optimista/base/pesimista) y análisis de sensibilidad.
7. Estima el valor de la empresa por Flujo de Caja Descontado y por
   múltiplos comparables (EV/EBITDA de industria de alimentos/agroindustria).
8. Exporta todo a data/processed/financials.json para que el dashboard
   (Next.js) lo consuma.

Nota metodológica (para evidence/ y el informe): los datos de mercado real
(tasas del BCE, tasa de crédito productivo de BanEcuador, rango de precios
FOB de cacao fino de aroma) deben verificarse y citarse en el informe final;
aquí se dejan como parámetros editables con su fuente indicada en el
diccionario de datos.
"""

import json
import os
import numpy as np

OUT_PATH = os.path.join(os.path.dirname(__file__), "..", "..", "data", "processed", "financials.json")

# ---------------------------------------------------------------------------
# 1. SUPUESTOS (editar aquí; documentar fuente real en data/diccionario_datos.md)
# ---------------------------------------------------------------------------
ASSUMPTIONS = {
    "moneda": "USD",
    "horizonte_anios": 5,
    "inversion_inicial": {
        "centro_acopio_y_planta_semindustrial": 45000,
        "certificacion_organica_y_comercio_justo": 6000,
        "infraestructura_turistica_ruta_vivencial": 18000,
        "capital_de_trabajo_inicial": 12000,
        "total": 81000,  # se recalcula abajo, dejado explícito por trazabilidad
    },
    "ingresos": {
        "tours_vivenciales": {"anio1_visitantes": 600, "crecimiento_anual": 0.15, "precio_promedio": 28},
        "chocolate_artesanal_local": {"anio1_kg": 1800, "crecimiento_anual": 0.12, "precio_kg": 14},
        "exportacion_grano_fino_aroma": {"anio1_qq": 250, "crecimiento_anual": 0.10, "precio_qq_fob": 225},  # VERIFICADO: precio internacional $4,973/TM (Anecacao/El Universo, 24-jun-2026) / 22.05 qq/TM ≈ $225.5/qq
    },
    "costos": {
        "costos_variables_pct_ingresos": 0.42,
        "costos_fijos_anuales": 26000,
        "crecimiento_costos_fijos": 0.05,
    },
    "capital_de_trabajo_pct_ingresos_incremental": 0.08,
    "depreciacion_anual": 6000,  # línea recta sobre activos fijos, 10 años
    "valor_residual_activos": 15000,
    "impuesto_renta": 0.25,
    "financiamiento": {
        "opcion_a_credito_banecuador": {"monto": 60000, "tasa_nominal_anual": 0.0973, "plazo_anios": 5},  # VERIFICADO: Producción Sostenible Agrícola / Crédito Productivo BanEcuador, circular jun-2026 (9.73% nominal)
        "opcion_b_capital_propio": {"monto": 81000, "tasa_nominal_anual": 0.0, "plazo_anios": 0},
        "opcion_c_mixta": {"deuda": 40000, "tasa_nominal_anual": 0.105, "plazo_anios": 5, "capital_propio": 41000},
    },
    "costo_patrimonio_capm": {"tasa_libre_riesgo": 0.043, "beta_sector_agroindustria": 0.61, "prima_mercado": 0.065},  # VERIFICADO: beta apalancado promedio "Food Processing" = 0.61 (Damodaran, NYU Stern, ene-2026); tasa libre de riesgo: bono Tesoro EE.UU. 10 años ~3.95%-4.49% en 2026
    "multiplos_comparables_ev_ebitda": 10.01,  # VERIFICADO: EV/EBITDA promedio sector "Food Processing" = 10.01x (Damodaran, NYU Stern, ene-2026)
    "tasa_descuento_valor_terminal_g": 0.03,
}


def build_revenue_schedule(a):
    years = range(1, a["horizonte_anios"] + 1)
    rev = []
    for y in years:
        t = a["ingresos"]["tours_vivenciales"]
        c = a["ingresos"]["chocolate_artesanal_local"]
        e = a["ingresos"]["exportacion_grano_fino_aroma"]
        tours_rev = t["anio1_visitantes"] * ((1 + t["crecimiento_anual"]) ** (y - 1)) * t["precio_promedio"]
        choco_rev = c["anio1_kg"] * ((1 + c["crecimiento_anual"]) ** (y - 1)) * c["precio_kg"]
        export_rev = e["anio1_qq"] * ((1 + e["crecimiento_anual"]) ** (y - 1)) * e["precio_qq_fob"]
        rev.append({
            "anio": y,
            "tours": round(tours_rev, 2),
            "chocolate": round(choco_rev, 2),
            "exportacion": round(export_rev, 2),
            "total": round(tours_rev + choco_rev + export_rev, 2),
        })
    return rev


def npv(rate, cashflows):
    return sum(cf / ((1 + rate) ** i) for i, cf in enumerate(cashflows))


def irr(cashflows, guess=0.1):
    rate = guess
    for _ in range(200):
        f = npv(rate, cashflows)
        eps = 1e-6
        f_prime = (npv(rate + eps, cashflows) - f) / eps
        if abs(f_prime) < 1e-10:
            break
        new_rate = rate - f / f_prime
        if abs(new_rate - rate) < 1e-8:
            rate = new_rate
            break
        rate = new_rate
    return rate


def build_free_cash_flow(a, revenue_schedule, financing_key="opcion_a_credito_banecuador"):
    inv = a["inversion_inicial"]
    inv_total = (
        inv["centro_acopio_y_planta_semindustrial"]
        + inv["certificacion_organica_y_comercio_justo"]
        + inv["infraestructura_turistica_ruta_vivencial"]
        + inv["capital_de_trabajo_inicial"]
    )

    costos_var_pct = a["costos"]["costos_variables_pct_ingresos"]
    cf_fijos0 = a["costos"]["costos_fijos_anuales"]
    g_cf = a["costos"]["crecimiento_costos_fijos"]
    dep = a["depreciacion_anual"]
    tax = a["impuesto_renta"]
    wc_pct = a["capital_de_trabajo_pct_ingresos_incremental"]
    valor_residual = a["valor_residual_activos"]

    rows = []
    prev_rev = 0
    for r in revenue_schedule:
        y = r["anio"]
        ingresos = r["total"]
        costos_var = ingresos * costos_var_pct
        costos_fijos = cf_fijos0 * ((1 + g_cf) ** (y - 1))
        ebitda = ingresos - costos_var - costos_fijos
        ebit = ebitda - dep
        impuestos = max(ebit, 0) * tax
        utilidad_neta = ebit - impuestos
        delta_ingresos = ingresos - prev_rev
        variacion_kt = delta_ingresos * wc_pct
        fcl = utilidad_neta + dep - variacion_kt
        if y == a["horizonte_anios"]:
            fcl += valor_residual
        rows.append({
            "anio": y,
            "ingresos": round(ingresos, 2),
            "costos_variables": round(costos_var, 2),
            "costos_fijos": round(costos_fijos, 2),
            "ebitda": round(ebitda, 2),
            "depreciacion": dep,
            "ebit": round(ebit, 2),
            "impuestos": round(impuestos, 2),
            "utilidad_neta": round(utilidad_neta, 2),
            "variacion_capital_trabajo": round(variacion_kt, 2),
            "flujo_caja_libre": round(fcl, 2),
        })
        prev_rev = ingresos

    fcl_series = [-inv_total] + [row["flujo_caja_libre"] for row in rows]
    return inv_total, rows, fcl_series


def wacc(a, financing_key):
    fin = a["financiamiento"][financing_key]
    capm = a["costo_patrimonio_capm"]
    ke = capm["tasa_libre_riesgo"] + capm["beta_sector_agroindustria"] * capm["prima_mercado"]
    kd = fin["tasa_nominal_anual"]
    tax = a["impuesto_renta"]

    if financing_key == "opcion_a_credito_banecuador":
        deuda, patrimonio = fin["monto"], 21000  # capital propio remanente estimado (KT no cubierto por crédito)
    elif financing_key == "opcion_b_capital_propio":
        deuda, patrimonio = 0, fin["monto"]
    else:
        deuda, patrimonio = fin["deuda"], fin["capital_propio"]

    total = deuda + patrimonio
    if total == 0:
        return {"wacc": ke, "ke": ke, "kd_after_tax": 0, "peso_deuda": 0, "peso_patrimonio": 1}
    peso_d = deuda / total
    peso_e = patrimonio / total
    kd_after_tax = kd * (1 - tax)
    w = peso_d * kd_after_tax + peso_e * ke
    return {
        "wacc": round(w, 4),
        "ke": round(ke, 4),
        "kd_after_tax": round(kd_after_tax, 4),
        "peso_deuda": round(peso_d, 4),
        "peso_patrimonio": round(peso_e, 4),
    }


def payback_periods(fcl_series):
    cum = 0
    simple_pb = None
    for i, cf in enumerate(fcl_series):
        cum += cf
        if cum >= 0 and simple_pb is None and i > 0:
            prev_cum = cum - cf
            simple_pb = (i - 1) + (-prev_cum / cf)
            break
    return simple_pb


def discounted_payback(fcl_series, rate):
    disc = [cf / ((1 + rate) ** i) for i, cf in enumerate(fcl_series)]
    cum = 0
    dpb = None
    for i, cf in enumerate(disc):
        cum += cf
        if cum >= 0 and dpb is None and i > 0:
            prev_cum = cum - cf
            dpb = (i - 1) + (-prev_cum / cf)
            break
    return dpb


def benefit_cost_ratio(fcl_series, rate):
    inflows = [cf for cf in fcl_series[1:]]
    pv_inflows = sum(cf / ((1 + rate) ** (i + 1)) for i, cf in enumerate(inflows) if cf > 0)
    initial_outflow = -fcl_series[0]
    return round(pv_inflows / initial_outflow, 3) if initial_outflow else None


def run_scenario(a, financing_key, multiplier_ingresos=1.0, multiplier_costos=1.0):
    a2 = json.loads(json.dumps(a))  # deep copy
    for k in a2["ingresos"]:
        a2["ingresos"][k]["precio_promedio"] = a2["ingresos"][k].get("precio_promedio", 0) * multiplier_ingresos if "precio_promedio" in a2["ingresos"][k] else a2["ingresos"][k].get("precio_promedio", 0)
    # más simple: escalar precios/ventas vía multiplicador directo sobre ingresos totales luego de calcular
    revenue = build_revenue_schedule(a2)
    for r in revenue:
        for key in ["tours", "chocolate", "exportacion", "total"]:
            r[key] = round(r[key] * multiplier_ingresos, 2)
    a2["costos"]["costos_variables_pct_ingresos"] *= multiplier_costos
    a2["costos"]["costos_fijos_anuales"] *= multiplier_costos
    inv_total, rows, fcl_series = build_free_cash_flow(a2, revenue, financing_key)
    w = wacc(a2, financing_key)
    rate = w["wacc"]
    van = round(npv(rate, fcl_series), 2)
    tir = round(irr(fcl_series) * 100, 2)
    return {"van": van, "tir_pct": tir, "flujo_neto_total": round(sum(fcl_series[1:]), 2)}


def dupont(rows, inv_total):
    last = rows[-1]
    activos_estimados = inv_total * 0.9  # activos netos aprox al año 5 (simplificación declarada)
    patrimonio_estimado = inv_total * 0.55
    margen_neto = last["utilidad_neta"] / last["ingresos"] if last["ingresos"] else 0
    rotacion_activos = last["ingresos"] / activos_estimados if activos_estimados else 0
    multiplicador_capital = activos_estimados / patrimonio_estimado if patrimonio_estimado else 0
    roe = margen_neto * rotacion_activos * multiplicador_capital
    roa = margen_neto * rotacion_activos
    return {
        "margen_neto": round(margen_neto, 4),
        "rotacion_activos": round(rotacion_activos, 4),
        "multiplicador_capital": round(multiplicador_capital, 4),
        "roe": round(roe, 4),
        "roa": round(roa, 4),
    }


def liquidity_leverage_ratios(rows, inv_total, financing_key, a):
    fin = a["financiamiento"][financing_key]
    last = rows[-1]
    activo_corriente_est = a["inversion_inicial"]["capital_de_trabajo_inicial"] + last["variacion_capital_trabajo"] * 3
    pasivo_corriente_est = last["costos_fijos"] * 0.25
    deuda_lp = fin.get("monto", fin.get("deuda", 0)) * 0.4  # saldo remanente aprox al año 5
    patrimonio_est = inv_total * 0.55
    return {
        "razon_corriente": round(activo_corriente_est / pasivo_corriente_est, 2) if pasivo_corriente_est else None,
        "endeudamiento_total": round(deuda_lp / (deuda_lp + patrimonio_est), 4) if (deuda_lp + patrimonio_est) else 0,
        "cobertura_intereses": round(last["ebit"] / (fin.get("monto", fin.get("deuda", 1)) * fin["tasa_nominal_anual"]), 2) if fin["tasa_nominal_anual"] else None,
    }


def dcf_valuation(fcl_series, rate, g):
    explicit_pv = sum(fcl_series[i] / ((1 + rate) ** i) for i in range(1, len(fcl_series)))
    last_fcf = fcl_series[-1]
    terminal_value = last_fcf * (1 + g) / (rate - g)
    pv_terminal = terminal_value / ((1 + rate) ** (len(fcl_series) - 1))
    return {
        "van_flujos_explicitos": round(explicit_pv, 2),
        "valor_terminal": round(terminal_value, 2),
        "vp_valor_terminal": round(pv_terminal, 2),
        "valor_empresa_dcf": round(explicit_pv + pv_terminal, 2),
    }


def comparables_valuation(rows, multiple):
    ebitda_promedio_ultimos_2 = (rows[-1]["ebitda"] + rows[-2]["ebitda"]) / 2
    return {
        "ebitda_referencia": round(ebitda_promedio_ultimos_2, 2),
        "multiplo_ev_ebitda": multiple,
        "valor_empresa_multiplos": round(ebitda_promedio_ultimos_2 * multiple, 2),
    }


def main():
    a = ASSUMPTIONS
    revenue = build_revenue_schedule(a)
    inv_total, rows, fcl_base = build_free_cash_flow(a, revenue, "opcion_a_credito_banecuador")

    results = {"opciones_financiamiento": {}}
    for key in a["financiamiento"]:
        _, rows_k, fcl_k = build_free_cash_flow(a, revenue, key)
        w = wacc(a, key)
        rate = w["wacc"]
        van = round(npv(rate, fcl_k), 2)
        tir = round(irr(fcl_k) * 100, 2)
        pb = payback_periods(fcl_k)
        dpb = discounted_payback(fcl_k, rate)
        bc = benefit_cost_ratio(fcl_k, rate)
        results["opciones_financiamiento"][key] = {
            "wacc": w,
            "van": van,
            "tir_pct": tir,
            "periodo_recuperacion_anios": round(pb, 2) if pb else None,
            "periodo_recuperacion_descontado_anios": round(dpb, 2) if dpb else None,
            "relacion_beneficio_costo": bc,
            "flujo_caja_libre_serie": fcl_k,
        }

    chosen = "opcion_a_credito_banecuador"
    w_chosen = wacc(a, chosen)
    rate_chosen = w_chosen["wacc"]

    escenarios = {
        "pesimista": run_scenario(a, chosen, multiplier_ingresos=0.85, multiplier_costos=1.10),
        "base": run_scenario(a, chosen, multiplier_ingresos=1.00, multiplier_costos=1.00),
        "optimista": run_scenario(a, chosen, multiplier_ingresos=1.20, multiplier_costos=0.95),
    }

    sensibilidad_precio_export = []
    for delta in [-0.15, -0.10, -0.05, 0, 0.05, 0.10, 0.15]:
        s = run_scenario(a, chosen, multiplier_ingresos=1 + delta, multiplier_costos=1.0)
        sensibilidad_precio_export.append({"variacion_pct": round(delta * 100, 1), **s})

    sensibilidad_costos = []
    for delta in [-0.10, -0.05, 0, 0.05, 0.10, 0.15]:
        s = run_scenario(a, chosen, multiplier_ingresos=1.0, multiplier_costos=1 + delta)
        sensibilidad_costos.append({"variacion_pct": round(delta * 100, 1), **s})

    ingresos_totales = rows[-1]["ingresos"]
    costos_fijos = rows[-1]["costos_fijos"]
    margen_contribucion_pct = 1 - a["costos"]["costos_variables_pct_ingresos"]
    punto_equilibrio_ingresos = costos_fijos / margen_contribucion_pct

    valuation_dcf = dcf_valuation(results["opciones_financiamiento"][chosen]["flujo_caja_libre_serie"], rate_chosen, a["tasa_descuento_valor_terminal_g"])
    valuation_mult = comparables_valuation(rows, a["multiplos_comparables_ev_ebitda"])

    output = {
        "meta": {
            "proyecto": "Ruta del Cacao Fino",
            "inspirado_en": "Modelo de cacao fino de aroma / comercio directo (referencia sectorial: Pacari)",
            "nota": "Emprendimiento FICTICIO creado con fines académicos. Datos de mercado (tasas, precios FOB) son supuestos editables; deben contrastarse con fuentes reales (BCE, BanEcuador, Pro Ecuador) antes de citarlos como definitivos en el informe.",
            "fecha_actualizacion": "2026-07-21",
        },
        "supuestos": a,
        "flujo_de_ingresos": revenue,
        "flujo_de_caja_libre": rows,
        "inversion_inicial_total": inv_total,
        "opciones_financiamiento": results["opciones_financiamiento"],
        "opcion_recomendada_preliminar": chosen,
        "escenarios": escenarios,
        "sensibilidad_precio_ventas": sensibilidad_precio_export,
        "sensibilidad_costos": sensibilidad_costos,
        "punto_equilibrio_ingresos_anuales": round(punto_equilibrio_ingresos, 2),
        "razones_financieras": {
            "dupont": dupont(rows, inv_total),
            "liquidez_endeudamiento": liquidity_leverage_ratios(rows, inv_total, chosen, a),
        },
        "valoracion": {
            "flujo_caja_descontado": valuation_dcf,
            "multiplos_comparables": valuation_mult,
        },
    }

    os.makedirs(os.path.dirname(OUT_PATH), exist_ok=True)
    with open(OUT_PATH, "w", encoding="utf-8") as f:
        json.dump(output, f, ensure_ascii=False, indent=2)

    print(f"OK -> {OUT_PATH}")
    print(f"VAN (opción crédito BanEcuador, WACC={rate_chosen:.2%}): ${results['opciones_financiamiento'][chosen]['van']:,}")
    print(f"TIR: {results['opciones_financiamiento'][chosen]['tir_pct']}%")


if __name__ == "__main__":
    main()
