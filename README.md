# SinGrúa Flota (`Projet_sin-grua-flota`)

Plataforma de mantenimiento preventivo y priorización financiera para flotas de transporte pesado con acceso QR por unidad, triaje guiado de síntomas, cálculo de **dinero en riesgo** y cola de taller priorizada por impacto económico.

> Proyecto desarrollado para el **Hackatón DEV.F – Fundación Traxión**.

---

## 1. Problema

En las operaciones de transporte de carga, la mayoría de las fallas mecánicas se atienden de forma **reactiva**: un síntoma menor reportado por WhatsApp o de palabra se posterga hasta que la unidad queda varada en carretera.

Esto genera tres costos simultáneos:
1. **Reparación correctiva multiplicada:** atender una balata, manguera o sensor a tiempo cuesta entre $1,500 y $4,800 MXN; ignorarlo hasta la falla mayor eleva la factura entre $18,000 y $52,000 MXN.
2. **Paro operativo diario:** cada tractocamión detenido representa entre **$13,500 y $21,000 MXN diarios** en ingresos perdidos, penalizaciones de entrega y renta de grúa.
3. **Falta de priorización en taller:** sin visibilidad del impacto económico real ni del historial reciente de cada unidad, el taller atiende reportes por orden de llegada en lugar de atender primero los que ponen más dinero en riesgo.

---

## 2. Para quién está dirigido

- **Operadores de tractocamión en ruta:** necesitan reportar anomalías en menos de 60 segundos desde el celular, sin jerga mecánica compleja y sabiendo de inmediato si deben detenerse o pueden terminar el viaje.
- **Jefes y técnicos de taller:** necesitan una cola priorizada automáticamente por riesgo financiero y acceso rápido al historial de mantenimiento de cada unidad.
- **Gerentes de flota y logística:** necesitan métricas claras de **riesgo activo** vs. **dinero protegido** para justificar mantenimiento preventivo y reducir paros no programados.

---

## 3. Cómo funciona

1. **Acceso por QR autenticado por unidad:** el operador escanea el QR de la unidad (o la selecciona en el demo, por ejemplo `?unidad=camion-28`), ingresa su PIN y registra el kilometraje actual del odómetro. Al autenticarse visualiza el estado y último servicio de la unidad.
2. **Triaje guiado de síntomas o reporte directo:**
   - **Modo guiado (2 pasos):** elige qué percibe (`ruido`, `vibracion`, `fuga`, `testigo`, `potencia` o `ok`) y cuándo ocurre (`Al frenar`, `Al acelerar`, `Al girar`, `De forma continua`), con opción a adjuntar fotografía.
   - **Motor de reglas puro (`frontend/src/domain/triajeEngine.js`):** evalúa las 20 combinaciones de síntoma × momento y genera un dictamen estructurado con diagnóstico probable, semáforo de riesgo (`ROJO`, `AMBAR`, `VERDE`), instrucción inmediata y comparativa de costo **atender hoy vs. ignorar**.
   - **Modo directo:** si el operador ya conoce la falla exacta (llanta, batería, manguera, banda), puede registrarla directamente con notas adicionales.
3. **Cola de Taller priorizada por impacto financiero:** cada reporte genera un folio (`SG-XXXX`) y entra a `ColaTaller`, donde se ordena de mayor a menor según `impacto_total = costo_ignorar + costo_parada_diario_mxn`. Permite filtrar por *Pendientes*, *Solo críticos*, *Atendidos* o *Todos*, y calcula los KPIs de **Riesgo activo** y **Dinero protegido**.
4. **Backend y base de datos de flota (`backend/`):**
   - Servidor REST en Node.js + Express (`backend/index.js`).
   - Registro histórico completo de **30 unidades** (`backend/historial/camion-01.json` a `camion-30.json`) con placas, modelo, año, kilometraje actual, costo de paro diario, estado (`operativo`, `en_riesgo`, `critico`, `en_taller`) e historial de mantenimientos preventivos y correctivos.
   - Archivo semilla de reportes iniciales (`backend/data/reportes-seed.json`) con 8 reportes realistas vinculados a unidades existentes y validados contra el esquema de `ColaTaller`.
   - En la integración con `main`, el backend expone endpoints REST (`/api/health`, `/api/unidades`, `/api/reportes`, `/api/reportes/:folio/atender`, `/api/reportes/reset-demo`) con persistencia en MongoDB Atlas mediante Mongoose y script de carga inicial (`npm run seed`).

### Estructura principal del proyecto

```text
Projet_sin-grua-flota/
├── backend/
│   ├── data/
│   │   └── reportes-seed.json      # 8 reportes semilla validados contra las 30 unidades
│   ├── historial/
│   │   └── camion-01.json ... 30   # Historial de mantenimiento y costos de 30 tractocamiones
│   ├── index.js                    # Servidor Express (endpoints API y healthcheck)
│   └── package.json                # Scripts start / dev y dependencias
├── frontend/
│   └── src/
│       ├── data/                   # Catálogo de síntomas, momentos y fallas directas
│       ├── domain/
│       │   ├── triajeEngine.js     # Motor puro de evaluación de triaje (20 reglas explícitas)
│       │   └── riesgoFinanciero.js # Cálculo de impacto total, ordenamiento y KPIs
│       ├── features/
│       │   ├── operador/           # Flujo QR, autenticación, triaje y resultado
│       │   └── taller/             # Cola priorizada, filtros y tablero de KPIs
│       └── services/               # Capa de acceso a unidades y reportes
├── BITACORA_IA.md                  # Registro transparente del uso de IA en el desarrollo
└── README.md
```

---

## 4. Cómo probar la aplicación en local

### Requisitos previos
- **Node.js** v20+ (probado en v24.11.0)
- **npm** v10+

### 1. Clonar el repositorio
```bash
git clone https://github.com/jona943/Projet_sin-grua-flota.git
cd Projet_sin-grua-flota
```

### 2. Levantar el Backend
```bash
cd backend
npm install
```

- Si deseas correr el servidor básico en modo desarrollo:
  ```bash
  npm run dev
  ```
  El servidor quedará escuchando en `http://localhost:3000`.
- *(Cuando se usa la integración con MongoDB Atlas en `main`)*: crea un archivo `backend/.env` basado en `backend/.env.example` con tu `MONGODB_URI`, carga los datos iniciales con `npm run seed` y verifica `GET http://localhost:3000/api/health`.

### 3. Levantar el Frontend
En otra terminal, desde la raíz del proyecto:
```bash
cd frontend
npm install
npm run dev
```

Abre la URL local que muestre Vite (normalmente `http://localhost:5173`).

### Flujo sugerido de prueba rápida
1. En la vista **Operador**, selecciona una unidad (o abre directamente `/?unidad=camion-28`).
2. Ingresa el **PIN de demo:** `1234` y un kilometraje mayor a `0` (por ejemplo, `371850`).
3. Prueba combinaciones en el triaje (por ejemplo, **Pérdida de fuerza → Al acelerar** o **Vibración → Al girar**) y verifica el dictamen y el costo estimado **Hoy vs. Ignorar**.
4. Cambia a la vista **Cola de Taller** en la barra superior, observa cómo las unidades se priorizan por riesgo financiero total y haz clic en **Marcar atendido** para ver actualizarse el KPI de **Dinero protegido**.

---

## 5. Impacto esperado

### Supuestos utilizados
Para estimar el impacto en una flota de **30 unidades** (como la modelada en `backend/historial/`):
- **Costo promedio de paro operativo diario:** ~$18,500 MXN/día por unidad (rango real en los JSON: $13,500 a $21,000 MXN/día).
- **Costo promedio de intervención preventiva oportuna (`hoy`):** ~$3,000 MXN.
- **Costo promedio de falla correctiva mayor (`ignorar`) + 1 día de paro:** ~$29,000 MXN de reparación + $18,500 MXN de paro = **$47,500 MXN por incidente**.
- **Frecuencia estimada:** al menos **3 fallas críticas prevenibles por mes** en una flota de 30 tractocamiones (consistente con las 4 unidades en estado `critico` y 7 `en_riesgo` del inventario semilla).

### Resultado proyectado
- **Ahorro directo por evento prevenido:** ~$44,500 MXN (`$47,500 - $3,000`).
- **Ahorro mensual estimado (3 eventos evitados/mes):** **~$133,500 MXN/mes**.
- **Ahorro anual proyectado por cada 30 unidades:** **~$1,600,000 MXN/año**, además de reducción de retrasos en entregas (SLA) y menor riesgo de accidentes viales por fallas de frenos o dirección.

---

## 6. Limitaciones actuales

- **Autenticación demostrativa:** el acceso del operador usa un PIN estático de demo (`1234`) en lugar de autenticación con usuarios reales, roles (operador/taller/admin) y tokens JWT.
- **Motor basado en reglas deterministas:** `triajeEngine.js` cubre las 20 combinaciones del catálogo con reglas fijas; aún no incorpora telemetría OBD-II en tiempo real ni análisis automático de imágenes o audio.
- **Almacenamiento de evidencia fotográfica:** las fotos adjuntadas en el triaje se previsualizan localmente en el navegador (`URL.createObjectURL`) y todavía no se suben a un servicio de almacenamiento en la nube (S3 / Cloudinary).
- **Datos simulados de flota:** los 30 historiales de `backend/historial/` y los 8 reportes de `backend/data/reportes-seed.json` son datos sintéticos diseñados para demostración.
- **Estandarización de estados de unidad:** los 30 JSON utilizan 4 estados (`operativo`, `en_riesgo`, `critico`, `en_taller`), por lo que al conectar validaciones estrictas de base de datos o nuevos filtros en frontend debe mantenerse alineado ese catálogo de estados.

---

## 7. Visión e ideas innovadoras a futuro

### Copiloto Predictivo Multimodal + "Taller en Ruta" (Zero-Breakdown Dispatch)
Como evolución de alto impacto para flotas medianas y grandes, proponemos transformar SinGrúa en un **sistema preventivo autónomo**:

1. **Diagnóstico Acústico y Visual con IA Multimodal:** en lugar de solo seleccionar botones, el operador podría grabar **10 segundos de audio del motor o frenos** y tomar una foto del tablero o fuga. Un modelo multimodal analizaría la firma sonora (golpeteos metálicos, silbidos de turbo, chirrido de balero) y la cruzaría con el historial completo del camión.
2. **Integración con Telemetría OBD-II / CAN-BUS:** lectura automática de códigos DTC, temperatura de refrigerante, presión de aceite y odómetro real para detectar degradación antes de que el operador perciba el síntoma y calcular un **Índice de Probabilidad de Varada en los próximos 500 km**.
3. **Despacho Anticipado de Refacciones y Bahía ("Pit-Stop Inteligente"):** al detectar un riesgo `AMBAR` o `ROJO` en carretera, el sistema consulta la ubicación GPS de la unidad, identifica el taller aliado más cercano sobre la misma ruta, **reserva automáticamente la refacción necesaria y una bahía libre**, y avisa al operador y al área de logística para minimizar el tiempo de paro de días a horas.
4. **Alertas por WhatsApp / Voz Manos Libres:** canal conversacional por nota de voz para operadores en carretera y notificaciones automáticas al jefe de taller cuando el dinero en riesgo supere un umbral configurado.

---

## 8. Bitácora de uso de IA

El registro transparente de prompts, respuestas obtenidas, ajustes aplicados y decisiones descartadas durante el desarrollo está documentado en:

- [BITACORA_IA.md](./BITACORA_IA.md)
