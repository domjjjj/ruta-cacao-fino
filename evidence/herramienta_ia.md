# Herramienta de IA utilizada

- **Herramienta:** Claude (Anthropic), modalidad de chat conversacional (claude.ai), no la
  variante de terminal "Claude Code". El trabajo se organizó igualmente bajo el esquema
  de agentes especializados descrito en AGENTS.md, pero ejecutado como una conversación
  guiada con roles y tareas explícitas en lugar de procesos independientes en VS Code.
- **Modelo:** Claude Sonnet 4.6 (según información del asistente al momento del trabajo).
- **Alcance de uso:**
  - Diseño y redacción de `src/models/financial_model.py` (flujo de caja, VAN, TIR,
    WACC, razones financieras, escenarios, sensibilidad, valoración).
  - Búsqueda y verificación de datos de mercado contra fuentes públicas reales (Banco
    Central del Ecuador, BanEcuador, Anecacao/El Universo, Damodaran/NYU Stern).
  - Construcción del dashboard (Next.js) y del informe técnico (Word, formato APA).
  - Acompañamiento paso a paso en la publicación del repositorio en GitHub y el
    despliegue en Vercel, incluyendo la depuración de errores reales (carpeta duplicada
    al extraer el ZIP, identidad de Git no configurada, remoto con credenciales de otra
    cuenta de GitHub).
