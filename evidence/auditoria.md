# Auditoría de riesgo del modelo financiero

| Hallazgo | Agente/sección afectada | Estado | Justificación |
|---|---|---|---|
| El precio FOB de cacao fino de aroma y la tasa de crédito BanEcuador son supuestos, no datos verificados | Datos / Financiero | Aceptado con nota | Declarado explícitamente en data/diccionario_datos.md como "Verificar" |
| El WACC de la opción de capital propio no incluye deuda (peso_deuda=0) | Financiero | Aceptado | Es correcto por definición: sin deuda, WACC = costo de patrimonio |
| Los activos/patrimonio usados en DuPont y en razones de liquidez son estimaciones simplificadas (no un balance contable completo) | Financiero | Aceptado con nota | Declarado en el docstring de financial_model.py; es una limitación del proyecto ficticio a documentar en el informe |

> Completar con hallazgos reales a medida que el agente de auditoría revise
> el trabajo de los demás agentes durante el desarrollo.
