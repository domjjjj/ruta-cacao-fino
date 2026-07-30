"""
Pruebas de coherencia del modelo financiero de Ruta del Cacao Fino.
Ejecutar con: python3 -m pytest tests/ -v   (o simplemente python3 tests/test_financial_model.py)
"""
import json
import os
import sys

sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "src", "models"))
import financial_model as fm  # noqa: E402


def test_revenue_schedule_grows_each_year():
    a = fm.ASSUMPTIONS
    revenue = fm.build_revenue_schedule(a)
    for i in range(1, len(revenue)):
        assert revenue[i]["total"] > revenue[i - 1]["total"], "Los ingresos totales deben crecer año a año bajo los supuestos base"


def test_npv_zero_at_irr():
    a = fm.ASSUMPTIONS
    revenue = fm.build_revenue_schedule(a)
    _, _, fcl = fm.build_free_cash_flow(a, revenue, "opcion_a_credito_banecuador")
    rate = fm.irr(fcl)
    van_at_irr = fm.npv(rate, fcl)
    assert abs(van_at_irr) < 1.0, f"El VAN calculado a la TIR debería ser ~0, fue {van_at_irr}"


def test_wacc_between_cost_of_debt_and_equity():
    a = fm.ASSUMPTIONS
    w = fm.wacc(a, "opcion_a_credito_banecuador")
    assert w["kd_after_tax"] <= w["wacc"] <= w["ke"] + 1e-6, "El WACC debe estar entre el costo de deuda después de impuestos y el costo de patrimonio"


def test_output_json_matches_recommended_option():
    path = os.path.join(os.path.dirname(__file__), "..", "data", "processed", "financials.json")
    with open(path) as f:
        data = json.load(f)
    chosen = data["opcion_recomendada_preliminar"]
    assert chosen in data["opciones_financiamiento"], "La opción recomendada debe existir entre las opciones calculadas"
    assert data["opciones_financiamiento"][chosen]["van"] > 0, "La opción recomendada debería tener VAN positivo bajo los supuestos base"


if __name__ == "__main__":
    test_revenue_schedule_grows_each_year()
    test_npv_zero_at_irr()
    test_wacc_between_cost_of_debt_and_equity()
    test_output_json_matches_recommended_option()
    print("Todas las pruebas pasaron correctamente.")
