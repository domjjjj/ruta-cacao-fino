# AGENTS.md — Sistema multiagente de "Ruta del Cacao Fino"

## 1. Objetivo general del sistema multiagente

Coordinar un conjunto de agentes especializados (ejecutados con **Claude Code**
en Visual Studio Code) para transformar el desafío de negocio —¿conviene
financiar la ampliación de "Ruta del Cacao Fino" con crédito productivo,
capital propio o un esquema mixto?— en un modelo financiero verificable, un
informe técnico y un dashboard interactivo desplegado en Vercel.

Cada agente tiene una responsabilidad acotada, entradas y salidas explícitas.
El **agente coordinador** dirige la secuencia; el **agente de riesgo y
auditoría** revisa el trabajo de todos los demás antes de que un resultado se
considere final. El estudiante (Vicente/[nombre del proyecto]) valida cada
entrega y toma las decisiones que un agente no puede tomar por sí mismo
(elegir la fuente de financiamiento recomendada, aprobar supuestos,
interpretar resultados ambiguos).

## 2. Función de cada agente

| Agente | Carpeta/archivo | Responsabilidad | Entradas | Producto esperado |
|---|---|---|---|---|
| Coordinador | `agents/coordinador.md` | Divide el problema en tareas, asigna a cada agente, resuelve conflictos entre resultados, verifica integración final | Enunciado de la tarea, este AGENTS.md | Plan de trabajo, bitácora de tareas asignadas |
| Investigación económica | `agents/investigador_economico.md` | Analiza entorno macroeconómico y sectorial (cacao fino de aroma, agroturismo, crédito productivo) | Fuentes públicas (BCE, Pro Ecuador, BanEcuador) | Sección de contexto económico para el informe |
| Datos | `agents/analista_datos.md` | Recolecta, limpia y documenta los datos usados por el modelo | Fuentes públicas + supuestos declarados | `data/raw/`, `data/processed/`, `data/diccionario_datos.md` |
| Financiero | `agents/analista_financiero.md` | Calcula flujo de caja, razones financieras, WACC, estructura de financiamiento | `data/processed/financials.json`, supuestos | Sección financiera del informe, validación de `src/models/financial_model.py` |
| Ingeniería económica | `agents/ingenieria_economica.md` | Calcula y valida VAN, TIR, B/C, periodo de recuperación, sensibilidad y escenarios | Flujo de caja libre | Tablas y gráficos de decisión de inversión |
| Valoración | `agents/valoracion.md` | Estima el valor de la empresa por DCF y por múltiplos comparables | Flujo de caja libre, EBITDA proyectado | Sección de valoración del informe |
| Riesgo y auditoría | `agents/auditor_riesgos.md` | Revisa fórmulas, supuestos, consistencia entre secciones y posibles errores | Todos los productos anteriores | Reporte de hallazgos (`evidence/auditoria.md`) |
| Visualización | `agents/visualizacion.md` | Construye y verifica el dashboard Next.js/Vercel | `data/processed/financials.json` | `app/`, `src/dashboard/`, build verificado |

## 3. Secuencia de trabajo

1. **Coordinador** desglosa el desafío en las 8 tareas de la tabla anterior y
   las registra en `evidence/registro_tareas.md`.
2. **Investigación económica** y **Datos** trabajan en paralelo: el primero
   redacta el contexto sectorial, el segundo consolida los supuestos y fuentes
   en `data/diccionario_datos.md`.
3. **Financiero** e **Ingeniería económica** consumen los datos consolidados
   y ejecutan `src/models/financial_model.py` para generar
   `data/processed/financials.json`.
4. **Valoración** toma el flujo de caja libre resultante y calcula DCF y
   múltiplos comparables.
5. **Auditoría** revisa el modelo completo: fórmulas, coherencia de
   unidades, supuestos no declarados, errores de signo, y deja constancia de
   lo aceptado, corregido o rechazado.
6. **Visualización** construye el dashboard a partir del JSON ya auditado y
   verifica que el `npm run build` no falle antes de desplegar en Vercel.
7. **Coordinador** cierra el ciclo verificando que informe, dashboard,
   repositorio y evidencia estén alineados entre sí.

## 4. Forma de comunicación entre agentes

- Cada agente **solo lee y escribe archivos**, no interactúa directamente con
  otro agente en tiempo real: la comunicación es asincrónica vía el
  repositorio (archivos en `data/`, `reports/`, `evidence/`).
- `data/processed/financials.json` es el **contrato de datos** entre el
  agente financiero/de ingeniería económica y el agente de visualización:
  cualquier cambio de esquema debe documentarse en
  `data/diccionario_datos.md` antes de tocar el dashboard.
- El agente de auditoría deja sus observaciones en `evidence/auditoria.md`
  con estado `aceptado`, `corregido` o `rechazado` por cada hallazgo.

## 5. Reglas para validar información

- Todo supuesto que reemplace un dato real (porque "Ruta del Cacao Fino" es
  un emprendimiento ficticio) debe marcarse explícitamente como **supuesto**
  en `data/diccionario_datos.md`, con su justificación.
- Las tasas de referencia (crédito productivo, tasa libre de riesgo) deben
  contrastarse contra una fuente pública antes de darse por definitivas en el
  informe final.
- Ningún agente puede presentar un cálculo (VAN, TIR, WACC, ratios) sin que
  el agente de auditoría lo haya revisado al menos una vez.

## 6. Criterios para resolver contradicciones

- Si dos agentes producen cifras distintas para el mismo indicador, el
  **agente coordinador** solicita al agente de auditoría un arbitraje técnico
  (recalcular desde `financial_model.py`, no desde memoria).
- Ante desacuerdo entre el resultado de un agente y el criterio del
  estudiante, prevalece el criterio del estudiante, quien es responsable
  final del proyecto (ver sección 8 del enunciado de la tarea).

## 7. Restricciones sobre fuentes, cálculos y datos

- No se inventan datos de empresas reales; "Ruta del Cacao Fino" es un
  emprendimiento ficticio inspirado en el modelo de negocio de la industria
  de cacao fino de aroma, y así debe quedar declarado en el dashboard y el
  informe.
- Los cálculos financieros deben ser reproducibles ejecutando
  `python3 src/models/financial_model.py`; ningún número del dashboard puede
  quedar "hardcodeado" sin trazabilidad al modelo.
- No se usa código con licencias incompatibles ni se reproduce contenido con
  derechos de autor de terceros en el informe o el dashboard.

## 8. Intervenciones y decisiones realizadas por el estudiante

Registrar en `evidence/decisiones_estudiante.md`, por ejemplo:
- Elección del emprendimiento ficticio y su empresa de referencia (Pacari →
  "Ruta del Cacao Fino").
- Aprobación de la alternativa de financiamiento recomendada.
- Ajustes manuales a supuestos que un agente propuso pero el estudiante
  modificó con criterio propio.
- Revisión final del informe y del dashboard antes de la entrega.
