# Bitácora de Uso de IA — SinGrúa (`Projet_sin-grua-flota`)

En este documento se registran los principales prompts utilizados por los integrantes del equipo con herramientas de IA durante el desarrollo del proyecto, detallando qué devolvió la IA, qué se ajustó y qué se descartó.

---

## Parte 1 — Jonathan (`feature/Jonathan` y `main`)

### Prompt 1 — Estructura inicial del repositorio y separación de stack
**Prompt:** "Vamos a estructurar primero el proyecto conforme al ejemplo. Por el momento crearemos solo dos carpetas `frontend` y `backend` en la raíz del repositorio; luego dame las indicaciones para inicializar mi frontend con React y mi backend con Vite. Revisa el `.gitignore` y agrega solo los archivos existentes que no se tienen que subir."

**Qué devolvió:** Inicialmente propuso una app web estática simple (HTML/CSS/JS vanilla) similar al repositorio de ejemplo. Tras indicar la separación en `frontend` y `backend`, aclaró que Vite es la herramienta de desarrollo para el frontend con React (no para backend), sugirió Node.js + Express para el backend y configuró `.gitignore` únicamente con `node_modules/`.

**Qué corregimos:** Ajustamos la idea inicial de usar Vite en backend y lo usamos para inicializar React en `frontend/`, dejando Node.js + Express en `backend/` para poder trabajar en paralelo entre integrantes del equipo.

**Qué rechazamos:** Rechazamos crear una estructura monolítica vanilla y descartamos agregar reglas genéricas o archivos extra fuera del `.gitignore` antes de necesitarlos; además mantuvimos las credenciales de MongoDB Atlas y las notas internas fuera del repositorio Git.

---

### Prompt 2 — Modularización del frontend y control de alcance
**Prompt:** "Desde mi rama quiero ver cómo podemos modularizar el frontend en módulos. No vas a construir hasta que te lo indique, cada cambio pequeño e importante se hará por pasos y los commits los hago yo. Antes de seguir, ¿esto es solo modularización o estás agregando más de lo que había? Ya que solo es modularizar lo que hay."

**Qué devolvió:** Un plan de 5 pasos para dividir los dos componentes grandes (`QrAccesoPrototipo.jsx` de 595 líneas y `ColaTaller.jsx` de 244 líneas) en capas separadas (`config/`, `data/`, `domain/`, `services/`, `components/` y `features/`), incluyendo además dos ajustes técnicos menores (quitar warnings de `oxlint` y persistir en `localStorage` el estado "Atendido" de los reportes demo).

**Qué corregimos:** Validamos cada uno de los 5 pasos por separado con `npm run lint`, `npm run build` y `git status` antes de hacer cada commit, confirmando que el comportamiento visible y los datos se mantuvieran intactos.

**Qué rechazamos:** Rechazamos construir todo de golpe en un solo cambio y descartamos agregar pantallas, botones o lógica nueva durante la refactorización, para no mezclar tareas ni romper el prototipo del equipo.

---

## Parte 2 — Ema (`feature/EmaRama`)

### Prompt 1: Definición del concepto y flujo de triaje
* **Prompt:** Solicitud de una propuesta para el eje de Mantenimiento de Flota que evitara ser un CRUD genérico y resolviera la fricción real del operador en ruta y el impacto financiero del taller.
* **Respuesta de la IA:** Un flujo de triaje guiado por síntomas en 3 toques con instrucción operativa inmediata (*Detener unidad* vs. *Terminar ruta*) y una Cola de Taller ordenada por dinero en riesgo.
* **Qué se corrigió o rechazó:** Se ajustó la propuesta para no limitar al operador experimentado; se rechazó dejar un solo camino y se agregó una ruta secundaria de **Reporte directo** para fallas ya identificadas.

### Prompt 2: Prototipo QR en React y rediseño visual
* **Prompt:** Creación del componente `QrAccesoPrototipo.jsx` en React y Tailwind con acceso por código QR, validación con PIN, kilometraje y estética minimalista estilo Apple.
* **Respuesta de la IA:** Una primera interfaz con tarjetas de colores saturados y emojis en los botones, seguida de una propuesta minimalista en blanco puro mal realizada.
* **Qué se corrigió o rechazó:** Se rechazó el diseño inicial con emojis por verse genérico y mal hecho; se forzó `text-black` en títulos `h2` que heredaban gris, se agregó el estado **VERDE** (*Sin fallas aparentes*) y se corrigió el título final que estaba fijo en rojo para que cambiara dinámicamente (`ROJO`, `AMBAR`, `VERDE`).

### Prompt 3: Alineación con el esquema real y validaciones UX
* **Prompt:** Adaptación de `SelectorUnidadesQr.jsx`, `AccesoUnidadForm.jsx` y creación de `CopilotPanel.jsx` usando el esquema JSON real de las 30 unidades generado (`unidad_id`, `placas`, `kilometraje_actual`, `costo_parada_diario_mxn`, `historial`).
* **Respuesta de la IA:** Buscador y filtros por estado para las 30 unidades, validación de odómetro, historial desplegable y un panel visual de copiloto técnico con respuestas mockdata.
* **Qué se corrigió o rechazó:** Se restringieron los cambios únicamente a componentes de interfaz (`features/operador` y `features/copilot`), evitando tocar `services/` o `backend/` para no generar conflictos con el equipo, y se añadió la limpieza automática de mensajes de error al editar el PIN o kilometraje.

---

## Parte 3 — Víctor (`feature/Victor`)

### Prompt 1 — Generación de los 29 archivos JSON de camiones a partir de una plantilla base

#### Prompt original
> "Ya armé el primer archivo `backend/historial/camion-01.json` con la estructura que necesitamos para los camiones (unidad_id, nombre, placas, modelo, anio, kilometraje_actual, estado, costo_parada_diario_mxn e historial de mantenimientos con fechas, costos y proximo_servicio_km). A partir de ese primer JSON, ayúdame a generar los otros 29 archivos (`camion-02.json` hasta `camion-30.json`) con datos realistas de una flota de tractocamiones en México, variando modelos, kilometrajes, talleres, servicios preventivos/correctivos y estados para tener casos operativos, en riesgo, críticos y en taller."

#### Respuesta obtenida de la IA
- Generó los 29 archivos restantes (`camion-02.json` a `camion-30.json`) replicando exactamente las 9 llaves raíz y las 11 llaves internas de cada entrada en `historial[]` definidas en `camion-01.json`.
- Distribuyó marcas y modelos realistas de transporte pesado (Kenworth T680, Volvo VNL 760, Freightliner Cascadia, Mercedes-Benz Actros, Scania R450, Hino Serie 500, Isuzu Forward 800), con costos de paro diario acordes al tipo de unidad ($13,500 a $21,000 MXN/día).
- Creó notas técnicas realistas en los últimos mantenimientos (por ejemplo, alertas de sobrecalentamiento, patinaje de transmisión, ruidos en frenos y fugas en diferencial) coherentes con el estado asignado a cada unidad.

#### Qué se corrigió o ajustó
- Se ejecutó una auditoría automatizada con Node.js sobre los 30 archivos para comprobar consistencia total de campos en raíz y en cada objeto de `historial[]`, formato uniforme de fechas `YYYY-MM-DD` en orden cronológico estricto y coherencia de kilometrajes crecientes entre servicios.
- Se verificó que la distribución de estados quedara balanceada para demostración (`17 operativo`, `7 en_riesgo`, `4 critico`, `2 en_taller`).

#### Qué se descartó o rechazó y por qué
- Se descartó consolidar los 30 camiones en un único archivo monolítico grande desde el inicio; se mantuvieron archivos individuales por unidad (`camion-01.json` … `camion-30.json`) para facilitar la revisión por unidad, los diffs en Git y la migración por lotes a MongoDB.
- Se descartó renombrar de inmediato los estados `operativo` y `en_taller` a `optimo` porque el frontend los renderiza sin errores y los 4 estados reflejan mejor la operación real de una flota.

---

### Prompt 2 — Creación del servidor básico en Express

#### Prompt original
> "Por ahora vamos a trabajar en esta rama en la carpeta backend. ¿Puedes poner un servidor básico js? ¿Será necesario un script de inicio?"

#### Respuesta obtenida de la IA
- Creó `backend/index.js` en CommonJS usando las dependencias ya declaradas en `backend/package.json` (`express`, `cors`, `dotenv`), escuchando en `process.env.PORT || 3000` y exponiendo un endpoint base `GET /` con respuesta JSON de estado.
- Agregó los scripts `"start": "node index.js"` y `"dev": "node --watch index.js"` en `backend/package.json` aprovechando el modo watch nativo de Node 24.

#### Qué se corrigió o ajustó
- Se validó la sintaxis de `backend/index.js` con `node --check` antes de hacer commit.
- Se mantuvo la configuración mínima y limpia para evitar conflictos al integrarse posteriormente con los modelos de MongoDB y endpoints REST en `main`.

#### Qué se descartó o rechazó y por qué
- Se descartó instalar `nodemon` como dependencia adicional porque Node.js v24 ya soporta `node --watch` de forma nativa.
- Se descartó crear scripts externos (`.bat` o `.sh`) de arranque porque los scripts estándar de `package.json` (`npm start` y `npm run dev`) cubren tanto el entorno local como despliegues en la nube.

---

### Prompt 3 — Auditoría de los 30 JSON y creación de datos semilla de reportes (`backend/data/reportes-seed.json`)

#### Prompt original
> "Ayúdame a revisar los 30 archivos JSON de `backend/historial/` para confirmar que no tengan errores en fechas, kilometrajes o campos, y a partir de esos camiones crea `backend/data/reportes-seed.json` con 6 a 8 reportes iniciales realistas que respeten exactamente el esquema que usa `ColaTaller` (folio, unidad_id, nombre, placas, modelo, kilometraje_actual, costo_parada_diario_mxn, diagnostico, riesgo, hoy, ignorar, atendido y fecha)."

#### Respuesta obtenida de la IA
- Auditó los 30 archivos de `backend/historial/` mediante script de validación y confirmó 0 errores en fechas, kilometrajes y esquema.
- Creó `backend/data/reportes-seed.json` con **8 reportes iniciales** vinculados directamente a 8 unidades existentes (`camion-28`, `camion-22`, `camion-12`, `camion-10`, `camion-25`, `camion-08`, `camion-15`, `camion-09`), redactando diagnósticos consistentes con las notas reales del historial de cada camión.

#### Qué se corrigió o ajustó
- Se ejecutó un script de validación cruzada para comprobar que cada reporte en `reportes-seed.json` coincidiera campo por campo (`unidad_id`, `nombre`, `placas`, `modelo`, `kilometraje_actual`, `costo_parada_diario_mxn`) con su archivo correspondiente en `backend/historial/`, obteniendo 0 discrepancias.
- Se incluyeron reportes en distintos estados (`3 ROJO pendientes`, `2 AMBAR pendientes`, `2 atendidos con ahorro financiero` y `1 VERDE sin novedades`).

#### Qué se descartó o rechazó y por qué
- Se descartó copiar directamente los datos de prueba de `frontend/src/data/mockReportes.js`, ya que algunos camiones tenían kilometrajes y modelos distintos a los archivos reales de `backend/historial/`.
- Se descartó incluir campos extra fuera del contrato de `ColaTaller` para mantener compatibilidad directa con la vista actual y con el modelo de MongoDB.

---

### Prompt 4 — Ampliación del motor de reglas de triaje (`frontend/src/domain/triajeEngine.js`)

#### Prompt original
> "En `frontend/src/domain/triajeEngine.js` revisa las combinaciones actuales de `evaluarTriaje(sintoma, momento)` porque solo cubre frenado, fuga y testigo. Agrégale reglas explícitas y costos estimados realistas en MXN (`hoy` vs `ignorar`) para el resto de combinaciones relevantes (como potencia + Al acelerar, vibración + Al girar, ruido + De forma continua, etc.), manteniendo la función pura sin dependencias de React ni llamadas de red y conservando el retorno `{ diagnostico, riesgo, hoy, ignorar, msg }`."

#### Respuesta obtenida de la IA
- Revisó `frontend/src/data/triajeCatalogo.js` para identificar el universo exacto de 5 síntomas de falla × 4 momentos = **20 combinaciones**.
- Refactorizó `evaluarTriaje(sintoma, momento)` reemplazando los `if` parciales por una tabla declarativa `REGLAS_TRIAJE` que cubre explícitamente las 20 combinaciones con diagnósticos de mecánica de tractocamión, niveles de riesgo (`ROJO`/`AMBAR`), costos en MXN (`hoy` vs `ignorar`) e instrucciones claras para el operador, devolviendo copias inmutables.

#### Qué se corrigió o ajustó
- Se agregó manejo explícito para `sintoma === "ok"` (delegando a `crearDictamenSinNovedad()`) y se conservó el respaldo `DIAGNOSTICO_GENERICO` para entradas desconocidas.
- Se corrió una prueba automatizada en Node.js validando las 20 combinaciones, regla `ignorar > hoy`, fallback e inmutabilidad (20/20 exitosas, 0 errores).

#### Qué se descartó o rechazó y por qué
- Se descartó dejar combinaciones secundarias cayendo en el diagnóstico genérico, dado que el catálogo tiene un universo finito de 20 combinaciones.
- Se descartó conectar `evaluarTriaje` a una API externa o a un LLM en tiempo real dentro de esta función para preservar su pureza, respuesta instantánea sin latencia y funcionamiento offline en carretera.
