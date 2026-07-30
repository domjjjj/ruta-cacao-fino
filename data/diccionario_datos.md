# Diccionario de datos — Ruta del Cacao Fino

> "Ruta del Cacao Fino" es un emprendimiento **ficticio** creado con fines
> académicos, inspirado en el modelo de negocio de la industria ecuatoriana
> de cacao fino de aroma (comercio directo, agregación de valor, exportación
> de nicho). Como la empresa no existe, la mayoría de los datos operativos
> son **supuestos declarados**. Las variables de contexto de mercado (tasas,
> precios de referencia) deben verificarse contra fuentes reales antes de
> presentarse como definitivas en el informe.

| Variable | Descripción | Unidad | Valor usado | Estado | Fuente / justificación |
|---|---|---|---|---|---|
| `inversion_inicial.centro_acopio_y_planta_semindustrial` | Inversión en infraestructura de acopio y planta de procesamiento semiindustrial | USD | 45,000 | Supuesto | Estimado por comparación con proyectos agroindustriales similares de pequeña escala; **verificar** con cotizaciones reales antes del informe final |
| `inversion_inicial.certificacion_organica_y_comercio_justo` | Costo de certificación orgánica y de comercio justo | USD | 6,000 | Supuesto | Referencia de costos de certificadoras internacionales para pequeños productores |
| `inversion_inicial.infraestructura_turistica_ruta_vivencial` | Infraestructura para recibir visitantes (senderos, área de degustación, señalética) | USD | 18,000 | Supuesto | Estimado |
| `inversion_inicial.capital_de_trabajo_inicial` | Capital de trabajo inicial | USD | 12,000 | Supuesto | Estimado como ~2 meses de costos operativos |
| `ingresos.tours_vivenciales.anio1_visitantes` | Visitantes año 1 | personas | 600 | Supuesto | Basado en capacidad estimada de la ruta (aprox. 50 visitantes/mes) |
| `ingresos.tours_vivenciales.precio_promedio` | Precio promedio del tour | USD/persona | 28 | Supuesto | Comparable con tours de agroturismo en la costa ecuatoriana |
| `ingresos.chocolate_artesanal_local.anio1_kg` | Ventas de chocolate artesanal año 1 | kg | 1,800 | Supuesto | Estimado |
| `ingresos.chocolate_artesanal_local.precio_kg` | Precio de venta local | USD/kg | 14 | Supuesto | Comparable con chocolate artesanal de origen en Ecuador |
| `ingresos.exportacion_grano_fino_aroma.anio1_qq` | Exportación de grano en quintales, año 1 | qq | 250 | Supuesto | Estimado según capacidad de acopio |
| `ingresos.exportacion_grano_fino_aroma.precio_qq_fob` | Precio FOB de cacao fino de aroma | USD/qq | 225 | **Verificado** | Precio internacional del cacao: $4,973/TM al 24-jun-2026 (Anecacao, vía El Universo) ÷ 22.05 qq/TM ≈ $225.5/qq |
| `costos.costos_variables_pct_ingresos` | Costos variables como % de ingresos | % | 42% | Supuesto | Estimado para agroindustria de procesamiento ligero |
| `costos.costos_fijos_anuales` | Costos fijos anuales (nómina, mantenimiento, administración) | USD | 26,000 | Supuesto | Estimado |
| `financiamiento.opcion_a_credito_banecuador.tasa_nominal_anual` | Tasa de crédito productivo | % anual | 9.73% | **Verificado** | Tasa "Producción Sostenible Agrícola" / Crédito Productivo, circular BanEcuador de junio 2026 |
| `costo_patrimonio_capm.tasa_libre_riesgo` | Tasa libre de riesgo (CAPM) | % | 4.3% | **Verificado** | Rendimiento del bono del Tesoro de EE.UU. a 10 años, rango 3.95%–4.49% durante 2026 (Bloomberg/Investing.com); se usa el punto medio |
| `costo_patrimonio_capm.beta_sector_agroindustria` | Beta del sector agroindustria/alimentos | — | 1.15 | Supuesto | Referencia de betas sectoriales publicadas para agroindustria de mercados emergentes |
| `costo_patrimonio_capm.prima_mercado` | Prima de riesgo de mercado | % | 6.5% | Supuesto | Rango típico usado en valoración para mercados emergentes |
| `multiplos_comparables_ev_ebitda` | Múltiplo EV/EBITDA de referencia | x | 6.5 | Supuesto | Referencia de agroindustria/alimentos de nicho; **verificar** con múltiplos de transacciones comparables reales |
| `impuesto_renta` | Tasa de impuesto a la renta | % | 25% | Real | Tasa general de impuesto a la renta para sociedades en Ecuador (verificar vigencia con el SRI a la fecha del informe) |

## Reglas de uso

1. Toda variable marcada **Verificar** debe contrastarse con una fuente
   pública (Banco Central del Ecuador, BanEcuador, SRI, Pro Ecuador) antes de
   entregarse como definitiva.
2. Ningún valor de esta tabla puede cambiarse directamente en el dashboard:
   los cambios se hacen en `src/models/financial_model.py` y se regeneran
   con `python3 src/models/financial_model.py`.
3. El archivo de salida `data/processed/financials.json` **no se edita a
   mano**; es siempre el resultado de correr el modelo.
