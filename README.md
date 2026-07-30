# Ruta del Cacao Fino

Proyecto integrador de análisis económico, financiero y de ingeniería
económica con inteligencia artificial. Emprendimiento **ficticio** de
agroturismo y exportación de cacao fino de aroma, inspirado en el modelo de
negocio de la industria ecuatoriana de cacao fino de aroma (comercio directo,
agregación de valor, exportación de nicho).

- **Estudiante:** [completar]
- **Modalidad del desafío:** B — Emprendimiento
- **Pregunta del desafío:** ¿Es económica y financieramente viable invertir
  en la ampliación de capacidad (centro de acopio, certificación orgánica y
  ruta turística) financiada mediante crédito productivo de BanEcuador,
  frente a capital propio o financiamiento mixto, en un horizonte de 5 años?

## Estructura del repositorio

```
ruta-cacao-fino/
├── AGENTS.md                  # Sistema multiagente: roles, secuencia, reglas
├── agents/                    # Instrucciones específicas de cada agente
├── prompts/                   # Prompts usados con Claude Code
├── evidence/                  # Evidencia del proceso agéntico y decisiones del estudiante
├── src/models/                # Modelo financiero (Python) — fuente de verdad de todos los cálculos
├── data/                      # Datos crudos, procesados y diccionario de datos
├── src/dashboard/             # Componentes del dashboard (Next.js)
├── app/                       # Next.js App Router (páginas, layout, estilos)
├── tests/                     # Pruebas automatizadas del modelo financiero
├── reports/                   # Informe técnico (PDF) y anexos
├── notebooks/                 # Exploración adicional (opcional)
└── docs/                      # Documentación complementaria
```

## Cómo reproducir el modelo financiero

```bash
pip install -r requirements.txt --break-system-packages
python3 src/models/financial_model.py
```

Esto regenera `data/processed/financials.json`, que es el único origen de
datos que consume el dashboard (ningún número está "hardcodeado" en el
frontend).

Para validar el modelo:

```bash
python3 tests/test_financial_model.py
```

## Cómo correr el dashboard localmente

```bash
npm install
npm run dev
```

Abrir http://localhost:3000

## Cómo desplegar en Vercel

1. Subir este repositorio a GitHub.
2. En [vercel.com](https://vercel.com), importar el repositorio (framework
   detectado automáticamente: Next.js).
3. Deploy. No se requieren variables de entorno.
4. Cada vez que cambien los supuestos del modelo, correr
   `python3 src/models/financial_model.py`, hacer commit del nuevo
   `data/processed/financials.json`, y volver a desplegar (o dejar que
   Vercel despliegue automáticamente con cada push).

## Sistema multiagente

Ver [`AGENTS.md`](./AGENTS.md) para el detalle completo de los agentes,
su secuencia de trabajo y las reglas de validación de información. Las
instrucciones específicas de cada agente están en [`agents/`](./agents), y
los prompts usados en [`prompts/`](./prompts).

## Nota metodológica

Este es un emprendimiento ficticio con fines académicos. Los datos
operativos (inversión inicial, ventas proyectadas) son supuestos declarados
en [`data/diccionario_datos.md`](./data/diccionario_datos.md). Las
referencias de mercado (tasa de crédito productivo, precio FOB de cacao fino
de aroma, tasa libre de riesgo) están marcadas como **"Verificar"** en ese
mismo documento y deben contrastarse con fuentes públicas (Banco Central del
Ecuador, BanEcuador, Pro Ecuador) antes de presentarse como definitivas en el
informe técnico final.

## Licencia

MIT — ver [LICENSE](./LICENSE).
