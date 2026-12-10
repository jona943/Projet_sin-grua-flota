## Bitácora de IA — Ema (`feature/EmaRama`)

### Prompt 1: Definición del concepto y flujo de triaje
* **Prompt:** Solicitud de una propuesta para el eje de Mantenimiento de Flota que evitara ser un CRUD genérico y resolviera la fricción real del operador en ruta y el impacto financiero del taller.
* **Respuesta de la IA:** Un flujo de triaje guiado por síntomas en 3 toques con instrucción operativa inmediata (*Detener unidad* vs. *Terminar ruta*) y una Cola de Taller ordenada por dinero en riesgo.
* **Qué se corrigió o rechazó:** Se ajustó la propuesta para no limitar al operador experimentado; se rechazó dejar un solo camino y se agregó una ruta secundaria de **Reporte directo** para fallas ya identificadas.

### Prompt 2: Prototipo QR en React y rediseño visual
* **Prompt:** Creación del componente `QrAccesoPrototipo.jsx` en React y Tailwind con acceso por código QR, validación con PIN, kilometraje y estética minimalista estilo Apple.
* **Respuesta de la IA:** Una primera interfaz con tarjetas de colores saturados y emojis en los botones, seguida de una propuesta minimalista en blanco puro mal realizada.
* **Qué se corrigió o rechazó:** Se rechazó el diseño inicial con emojis por verse genérico y mal hecho; se forzó `text-black` en títulos `h2` que heredaban gris, se agregó el estado **VERDE** (*Sin fallas aparentes*) y se corrigió el título final que estaba fijo en rojo para que cambiara dinámicamente (`ROJO`, `AMBAR`, `VERDE`).

### Prompt 3: Alineación con el esquema real y validaciones UX
* **Prompt:** Adaptación de `SelectorUnidadesQr.jsx`, `AccesoUnidadForm.jsx` y creación de `CopilotPanel.jsx` usando el esquema JSON real de las 30 unidades generado(`unidad_id`, `placas`, `kilometraje_actual`, `costo_parada_diario_mxn`, `historial`).
* **Respuesta de la IA:** Buscador y filtros por estado para las 30 unidades, validación de odómetro, historial desplegable y un panel visual de copiloto técnico con respuestas mockdata.
* **Qué se corrigió o rechazó:** Se restringieron los cambios únicamente a componentes de interfaz (`features/operador` y `features/copilot`), evitando tocar `services/` o `backend/` para no generar conflictos con el equipo, y se añadió la limpieza automática de mensajes de error al editar el PIN o kilometraje.
