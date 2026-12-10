# Bitácora de Uso de IA — SinGrúa Flota

En este documento se registran los principales prompts utilizados con herramientas de IA durante el desarrollo de la rama `feature/Victor` (datos de flota, servidor backend, datos semilla de reportes y motor de triaje), detallando qué entregó la IA, qué se ajustó manualmente y qué se descartó.

---

## Prompt 1 — Generación de los 29 archivos JSON de camiones a partir de una plantilla base

### Prompt original
> "Ya armé el primer archivo `backend/historial/camion-01.json` con la estructura que necesitamos para los camiones (unidad_id, nombre, placas, modelo, anio, kilometraje_actual, estado, costo_parada_diario_mxn e historial de mantenimientos con fechas, costos y proximo_servicio_km). A partir de ese primer JSON, ayúdame a generar los otros 29 archivos (`camion-02.json` hasta `camion-30.json`) con datos realistas de una flota de tractocamiones en México, variando modelos, kilometrajes, talleres, servicios preventivos/correctivos y estados para tener casos operativos, en riesgo, críticos y en taller."

### Respuesta obtenida de la IA
- Generó los 29 archivos restantes (`camion-02.json` a `camion-30.json`) replicando exactamente las 9 llaves raíz y las 11 llaves internas de cada entrada en `historial[]` definidas en `camion-01.json`.
- Distribuyó marcas y modelos realistas de transporte pesado (Kenworth T680, Volvo VNL 760, Freightliner Cascadia, Mercedes-Benz Actros, Scania R450, Hino Serie 500, Isuzu Forward 800), con costos de paro diario acordes al tipo de unidad ($13,500 a $21,000 MXN/día).
- Creó notas técnicas realistas en los últimos mantenimientos (por ejemplo, alertas de sobrecalentamiento, patinaje de transmisión, ruidos en frenos y fugas en diferencial) coherentes con el estado asignado a cada unidad.

### Qué se corrigió o ajustó
- Se ejecutó una auditoría automatizada con Node.js sobre los 30 archivos para comprobar:
  - Consistencia total de campos en raíz y en cada objeto de `historial[]`.
  - Formato uniforme de fechas `YYYY-MM-DD` en orden cronológico estricto.
  - Coherencia de kilometrajes crecientes entre servicios y relación con `kilometraje_actual` y `proximo_servicio_km`.
- Se verificó que la distribución de estados quedara balanceada para demostración (`17 operativo`, `7 en_riesgo`, `4 critico`, `2 en_taller`).

### Qué se descartó o rechazó y por qué
- Se descartó consolidar los 30 camiones en un único archivo monolítico grande desde el inicio; se mantuvieron archivos individuales por unidad (`camion-01.json` … `camion-30.json`) para facilitar la revisión por unidad, los diffs en Git y la futura migración por lotes a MongoDB.
- Se descartó renombrar de inmediato los estados `operativo` y `en_taller` a `optimo` porque el frontend actual (`AccesoUnidadForm.jsx`) los renderiza sin errores y los 4 estados reflejan mejor la operación real de una flota; se dejó documentado para alinear con el esquema final de MongoDB si el equipo decide cerrarlo a 3 valores.

---

## Prompt 2 — Creación del servidor básico en Express

### Prompt original
> "Por ahora vamos a trabajar en esta rama en la carpeta backend. ¿Puedes poner un servidor básico js? ¿Será necesario un script de inicio?"

### Respuesta obtenida de la IA
- Creó `backend/index.js` en CommonJS usando las dependencias ya declaradas en `backend/package.json` (`express`, `cors`, `dotenv`), escuchando en `process.env.PORT || 3000` y exponiendo un endpoint base `GET /` con respuesta JSON de estado.
- Agregó los scripts `"start": "node index.js"` y `"dev": "node --watch index.js"` en `backend/package.json` aprovechando el modo watch nativo de Node 24.
- Explicó que no era necesario instalar `node_modules` todavía mientras solo se avanzaba en código y que no hacía falta crear archivos externos de arranque.

### Qué se corrigió o ajustó
- Se validó la sintaxis de `backend/index.js` con `node --check` antes de hacer commit.
- Se mantuvo la configuración mínima y limpia para evitar conflictos al integrarse posteriormente con los modelos de MongoDB y endpoints REST que otro integrante del equipo preparaba en `main`.

### Qué se descartó o rechazó y por qué
- Se descartó instalar `nodemon` como dependencia adicional porque la versión local de Node.js (v24) ya soporta `node --watch` de forma nativa.
- Se descartó crear scripts externos (`.bat` o `.sh`) de arranque porque los scripts estándar de `package.json` (`npm start` y `npm run dev`) cubren tanto el entorno local como despliegues en la nube.

---

## Prompt 3 — Auditoría de los 30 JSON y creación de datos semilla de reportes (`backend/data/reportes-seed.json`)

### Prompt original
> "Ayúdame a revisar los 30 archivos JSON de `backend/historial/` para confirmar que no tengan errores en fechas, kilometrajes o campos, y a partir de esos camiones crea `backend/data/reportes-seed.json` con 6 a 8 reportes iniciales realistas que respeten exactamente el esquema que usa `ColaTaller` (folio, unidad_id, nombre, placas, modelo, kilometraje_actual, costo_parada_diario_mxn, diagnostico, riesgo, hoy, ignorar, atendido y fecha)."

### Respuesta obtenida de la IA
- Auditó los 30 archivos de `backend/historial/` mediante script de validación y confirmó 0 errores en fechas, kilometrajes y esquema.
- Inspeccionó los componentes del frontend (`mockReportes.js`, `ReporteItem.jsx`, `ColaTallerPage.jsx` y `riesgoFinanciero.js`) para alinear 100% los nombres de campos, tipos de datos, formato ISO de fecha y valores de riesgo (`ROJO`, `AMBAR`, `VERDE`).
- Creó `backend/data/reportes-seed.json` con **8 reportes iniciales** vinculados directamente a 8 unidades existentes (`camion-28`, `camion-22`, `camion-12`, `camion-10`, `camion-25`, `camion-08`, `camion-15`, `camion-09`), redactando diagnósticos consistentes con las notas reales del historial de cada camión.

### Qué se corrigió o ajustó
- Se ejecutó un script de validación cruzada para comprobar que cada reporte en `reportes-seed.json` coincidiera campo por campo (`unidad_id`, `nombre`, `placas`, `modelo`, `kilometraje_actual`, `costo_parada_diario_mxn`) con su archivo correspondiente en `backend/historial/`, obteniendo 0 discrepancias.
- Se incluyeron reportes en distintos estados (`3 ROJO pendientes`, `2 AMBAR pendientes`, `2 atendidos con ahorro financiero` y `1 VERDE sin novedades`) para que todos los filtros y KPIs de `ColaTaller` muestren datos útiles desde el primer arranque.

### Qué se descartó o rechazó y por qué
- Se descartó copiar directamente los datos de prueba de `frontend/src/data/mockReportes.js`, ya que en ese mock algunos camiones (`camion-14` y `camion-09`) tenían kilometrajes y modelos distintos a los archivos reales de `backend/historial/`.
- Se descartó incluir campos extra fuera del contrato de `ColaTaller` (como objetos anidados de taller o URLs ficticias de imágenes) para mantener compatibilidad directa con la vista actual y con el modelo de MongoDB.

---

## Prompt 4 — Ampliación del motor de reglas de triaje (`frontend/src/domain/triajeEngine.js`)

### Prompt original
> "En `frontend/src/domain/triajeEngine.js` revisa las combinaciones actuales de `evaluarTriaje(sintoma, momento)` porque solo cubre frenado, fuga y testigo. Agrégale reglas explícitas y costos estimados realistas en MXN (`hoy` vs `ignorar`) para el resto de combinaciones relevantes (como potencia + Al acelerar, vibración + Al girar, ruido + De forma continua, etc.), manteniendo la función pura sin dependencias de React ni llamadas de red y conservando el retorno `{ diagnostico, riesgo, hoy, ignorar, msg }`."

### Respuesta obtenida de la IA
- Primero sincronizó `feature/Victor` con `origin/main` para trabajar sobre la estructura modularizada más reciente del frontend.
- Revisó `frontend/src/data/triajeCatalogo.js` para identificar el universo exacto de 5 síntomas de falla × 4 momentos = **20 combinaciones**.
- Refactorizó `evaluarTriaje(sintoma, momento)` reemplazando los `if` parciales por una tabla declarativa `REGLAS_TRIAJE` que cubre explícitamente las 20 combinaciones con diagnósticos de mecánica de tractocamión, niveles de riesgo (`ROJO`/`AMBAR`), costos en MXN (`hoy` vs `ignorar`) e instrucciones claras para el operador, devolviendo copias inmutables (`{ ...regla }`).

### Qué se corrigió o ajustó
- Se agregó manejo explícito para `sintoma === "ok"` (delegando a `crearDictamenSinNovedad()`) y se conservó el respaldo `DIAGNOSTICO_GENERICO` para entradas desconocidas.
- Se corrió una prueba automatizada en Node.js importando directamente `triajeCatalogo.js` y `triajeEngine.js` para validar las 20 combinaciones, tipos de datos, regla `ignorar > hoy`, manejo de fallback e inmutabilidad del objeto retornado (20/20 exitosas, 0 errores).

### Qué se descartó o rechazó y por qué
- Se descartó dejar combinaciones secundarias (como `potencia + Al girar` o `vibracion + De forma continua`) cayendo en el diagnóstico genérico, ya que el catálogo tiene un conjunto pequeño y finito (20 combinaciones) donde cubrir todas mejora notablemente la experiencia de demostración.
- Se descartó conectar `evaluarTriaje` a una API externa o a un LLM en tiempo real dentro de esta función para preservar su pureza, respuesta instantánea sin latencia y funcionamiento offline en carretera.
