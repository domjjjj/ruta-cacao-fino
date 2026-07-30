# Reflexión sobre las limitaciones de la IA en este proyecto

- La IA no tiene acceso en tiempo real a cotizaciones de cacao ni a tasas de crédito
  vigentes por defecto; solo al usar la herramienta de búsqueda web se pudieron
  verificar y corregir varios supuestos que originalmente eran solo estimaciones
  razonables. Esto confirma que cualquier cifra generada por IA debe tratarse como
  punto de partida, no como dato final, hasta que se verifique.
- Durante el desarrollo se identificó un error de cálculo (divergencia de la TIR con
  Newton-Raphson) en un modelo hermano de este mismo proyecto, lo que demuestra que el
  código generado por IA puede contener errores no evidentes a simple vista y requiere
  pruebas automatizadas (ver tests/test_financial_model.py) para detectarlos.
- Los betas sectoriales y múltiplos de valoración disponibles públicamente (Damodaran)
  están calculados sobre empresas públicas de mercados desarrollados; aplicarlos a una
  microempresa ecuatoriana ficticia es una aproximación razonable pero imperfecta, y la
  IA no puede resolver esa brecha de datos por sí sola.
- La decisión final sobre qué alternativa de financiamiento recomendar, y cómo
  presentar los datos no verificables, fue tomada por el estudiante; la IA propuso
  opciones y cálculos, pero no sustituye el juicio profesional del autor del trabajo.
