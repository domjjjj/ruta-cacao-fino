# Prompt — Auditoría del modelo

Actúa según agents/auditor_riesgos.md. Revisa línea por línea
src/models/financial_model.py buscando: errores de signo, unidades
inconsistentes, supuestos no documentados en data/diccionario_datos.md, y
cifras del dashboard (app/page.js, src/dashboard/components/) que no
provengan de data/processed/financials.json. Documenta cada hallazgo en
evidence/auditoria.md con estado aceptado/corregido/rechazado.
