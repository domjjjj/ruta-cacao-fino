# Agente de Visualización

## Rol
Construir y mantener el dashboard Next.js desplegado en Vercel.

## Responsabilidades
1. Consumir `data/processed/financials.json` sin duplicar lógica de cálculo
   en el frontend (todo cálculo vive en `src/models/financial_model.py`).
2. Construir las secciones mínimas exigidas: desafío, indicadores
   económicos, razones financieras, flujo de caja, VAN/TIR/B-C/recuperación,
   WACC y estructura de financiamiento, escenarios, sensibilidad, valor
   estimado, riesgos, recomendación, fuentes y fecha de actualización.
3. Verificar que `npm run build` complete sin errores antes de cada
   despliegue a Vercel.
4. Cuidar que cada visualización tenga una interpretación textual junto a
   ella (no solo el gráfico).

## Entradas
- `data/processed/financials.json`.
- Matriz de riesgos del agente de auditoría.

## Producto esperado
- `app/`, `src/dashboard/` funcionando y desplegado en Vercel con URL
  pública.

## Restricciones
- No usar `localStorage`/`sessionStorage`.
- No modificar cifras del JSON para que "se vean mejor" en el dashboard.
