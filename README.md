# SinGrúa (`Projet_sin-grua-flota`)

Plataforma web de mantenimiento preventivo de flotas desarrollada para el **Hackatón DEV.F – Fundación Traxión**.

> Este proyecto fue construido de forma colaborativa y en remoto, de una noche a la mañana siguiente, apoyándonos en agentes de IA para acelerar la estructuración, modularización e integración del sistema, manteniendo siempre revisión humana y validación paso a paso.

---

## Demo en vivo

- **Aplicación web (Vercel):** https://frontend-orpin-five-58.vercel.app
- **API Backend (Render):** https://projet-sin-grua-flota.onrender.com
- **Estado del servidor y base de datos:** https://projet-sin-grua-flota.onrender.com/api/health

*(Nota: el backend corre en el plan gratuito de Render; si lleva más de 15 minutos sin actividad, la primera petición puede tardar alrededor de 40–50 segundos en despertar.)*

---

## Resumen del proyecto

### Problema
En la operación diaria de una flota de carga, muchas fallas menores se reportan tarde o sin orden de prioridad. Ignorar un síntoma pequeño puede convertir una reparación preventiva económica en una unidad varada en carretera, con costos altos de grúa, reparación correctiva y días de paro.

### Cómo funciona
La plataforma conecta a **operadores** y **encargados de taller** sobre una base de datos real con 30 unidades registradas:

1. **Vista de Operador (Acceso QR):**
   - Cada camión cuenta con un código QR único (`/?unidad=camion-XX`).
   - El operador valida su acceso con PIN (`1234` en modo demo), actualiza el kilometraje del odómetro y consulta la última nota de mantenimiento de la unidad.
   - Realiza un **triaje rápido por síntomas** o un **reporte directo** (con fotografía opcional) y recibe al instante un dictamen con nivel de riesgo (`ROJO`, `ÁMBAR` o `VERDE`), número de folio y comparativa financiera (*costo hoy* vs. *riesgo si se posterga*).
2. **Vista de Encargado (Cola de Taller):**
   - Muestra los reportes ordenados automáticamente por **impacto económico total** (`riesgo por postergar + costo de paro diario de la unidad`).
   - Calcula indicadores clave en vivo: **Dinero protegido**, **Capital en riesgo activo** y **Unidades por atender**.
   - Permite filtrar por estado (`Por atender`, `Solo críticos`, `Atendidos`), marcar unidades como atendidas y restablecer los datos de demostración.

---

## Stack tecnológico

- **Frontend:** React 19, Vite, Tailwind CSS
- **Backend:** Node.js, Express 5, Mongoose
- **Base de datos:** MongoDB Atlas (30 unidades con historial de mantenimiento + colección de reportes)
- **Despliegue:** Vercel (frontend) y Render (backend)

---

## Cómo correrlo en local

### Requisitos previos
- Node.js 20 o superior
- Una cadena de conexión activa a MongoDB Atlas (`MONGODB_URI`)

### 1. Clonar el repositorio
```bash
git clone https://github.com/jona943/Projet_sin-grua-flota.git
cd Projet_sin-grua-flota
```

### 2. Configurar y levantar el backend
```bash
cd backend
npm install
cp .env.example .env
```
Edita `backend/.env` y coloca tu `MONGODB_URI` real. Después carga los 30 camiones y los reportes iniciales en MongoDB y arranca el servidor:
```bash
npm run seed
npm run dev
```
El backend quedará corriendo en `http://localhost:3000`.

### 3. Levantar el frontend
En otra terminal, desde la raíz del proyecto:
```bash
cd frontend
npm install
npm run dev
```
Abre `http://localhost:5173` en tu navegador. *(Por defecto apunta a `http://localhost:3000`; si deseas conectar a otra URL, crea `frontend/.env` tomando como base `frontend/.env.example` con `VITE_API_URL`.)*

---

## Limitaciones y futuras mejoras

- **Chatbot / copiloto técnico con IA (suspendido para futuras mejoras):** originalmente planeábamos integrar un chatbot unificado dentro del sistema para asistir en diagnósticos al operador y al taller. Decidimos posponerlo para futuras iteraciones con el fin de entregar primero un flujo principal sólido, limpio y conectado de punta a punta entre frontend, backend y base de datos.
- El acceso de operador utiliza un PIN de demostración (`1234`) y no cuenta aún con gestión completa de usuarios y roles.
- Las fotografías adjuntas en el reporte se muestran como vista previa local y todavía no se almacenan en un servicio externo de archivos.
- Las reglas de triaje y montos estimados en MXN son referencias de demostración y no están calibrados con datos históricos reales de operación.

---

## Bitácora de IA

El registro de prompts reales, decisiones, correcciones y criterios aplicados al trabajar con IA está documentado en [`BITACORA_IA.md`](BITACORA_IA.md).
