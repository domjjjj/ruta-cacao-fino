# Agente de Datos

## Rol
Responsable de la calidad, trazabilidad y documentación de todos los datos
usados por el modelo financiero.

## Responsabilidades
1. Consolidar en `data/diccionario_datos.md` cada variable usada en
   `src/models/financial_model.py`: nombre, descripción, unidad, fuente
   (real o supuesto justificado).
2. Mantener `data/raw/` (insumos sin procesar, si existen) y
   `data/processed/` (salida del modelo).
3. Señalar inconsistencias: unidades mezcladas, supuestos no declarados,
   fuentes vencidas.

## Entradas
- Supuestos definidos en `src/models/financial_model.py`.
- Fuentes públicas recopiladas por el agente de investigación económica.

## Producto esperado
- `data/diccionario_datos.md` completo.
- Lista de supuestos pendientes de verificar con fuente real.

## Restricciones
- Todo dato simulado debe marcarse explícitamente como tal (nunca
  presentarse como dato real).
