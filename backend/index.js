require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

const { connectDB } = require('./db/connect');
const Unidad = require('./models/Unidad');
const Reporte = require('./models/Reporte');
const { REPORTES_DEMO } = require('./data/reportesDemo');

const app = express();
const PORT = process.env.PORT || 3000;

const corsOrigin = process.env.CORS_ORIGIN || '*';
app.use(
  cors({
    origin: corsOrigin === '*' ? '*' : corsOrigin.split(',').map((o) => o.trim()),
  })
);
app.use(express.json());

function generarFolio() {
  return `SG-${Math.floor(1000 + Math.random() * 9000)}`;
}

async function asegurarDB(req, res, next) {
  try {
    await connectDB();
    next();
  } catch (err) {
    res.status(503).json({
      ok: false,
      error: 'No se pudo conectar a MongoDB Atlas',
      detalle: err.message,
    });
  }
}

app.get('/', (req, res) => {
  res.json({
    ok: true,
    message: 'Servidor backend SinGrúa funcionando',
  });
});

app.get('/api/health', async (req, res) => {
  try {
    await connectDB();
    res.json({
      ok: true,
      db: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected',
      timestamp: new Date().toISOString(),
    });
  } catch (err) {
    res.status(503).json({
      ok: false,
      db: 'disconnected',
      error: err.message,
      timestamp: new Date().toISOString(),
    });
  }
});

app.get('/api/unidades', asegurarDB, async (req, res) => {
  try {
    const unidades = await Unidad.find().sort({ unidad_id: 1 }).lean();
    res.json(unidades);
  } catch (err) {
    res.status(500).json({ ok: false, error: err.message });
  }
});

app.get('/api/unidades/:id', asegurarDB, async (req, res) => {
  try {
    const unidad = await Unidad.findOne({ unidad_id: req.params.id }).lean();
    if (!unidad) {
      return res.status(404).json({ ok: false, error: 'Unidad no encontrada' });
    }
    res.json(unidad);
  } catch (err) {
    res.status(500).json({ ok: false, error: err.message });
  }
});

app.get('/api/reportes', asegurarDB, async (req, res) => {
  try {
    const reportes = await Reporte.find().sort({ fecha: -1 }).lean();
    res.json(reportes);
  } catch (err) {
    res.status(500).json({ ok: false, error: err.message });
  }
});

app.post('/api/reportes', asegurarDB, async (req, res) => {
  try {
    const body = req.body || {};
    if (!body.unidad_id || !body.diagnostico) {
      return res.status(400).json({
        ok: false,
        error: 'Se requieren unidad_id y diagnostico para crear un reporte',
      });
    }

    const unidad = await Unidad.findOne({ unidad_id: body.unidad_id }).lean();

    const nuevoReporte = await Reporte.create({
      folio: body.folio || generarFolio(),
      unidad_id: body.unidad_id,
      nombre: body.nombre || unidad?.nombre || body.unidad_id,
      placas: body.placas || unidad?.placas || 'N/A',
      modelo: body.modelo || unidad?.modelo || 'N/A',
      kilometraje_actual: Number(
        body.kilometraje_actual ?? unidad?.kilometraje_actual ?? 0
      ),
      costo_parada_diario_mxn: Number(
        body.costo_parada_diario_mxn ?? unidad?.costo_parada_diario_mxn ?? 0
      ),
      diagnostico: body.diagnostico,
      riesgo: body.riesgo || 'AMBAR',
      hoy: Number(body.hoy || 0),
      ignorar: Number(body.ignorar || 0),
      msg: body.msg || '',
      tieneFoto: Boolean(body.tieneFoto),
      atendido: false,
      fecha: body.fecha ? new Date(body.fecha) : new Date(),
    });

    if (
      unidad &&
      Number(body.kilometraje_actual) > Number(unidad.kilometraje_actual)
    ) {
      await Unidad.updateOne(
        { unidad_id: unidad.unidad_id },
        { $set: { kilometraje_actual: Number(body.kilometraje_actual) } }
      );
    }

    res.status(201).json(nuevoReporte);
  } catch (err) {
    res.status(500).json({ ok: false, error: err.message });
  }
});

app.patch('/api/reportes/:folio/atender', asegurarDB, async (req, res) => {
  try {
    const actualizado = await Reporte.findOneAndUpdate(
      { folio: req.params.folio },
      { $set: { atendido: true } },
      { returnDocument: 'after' }
    ).lean();

    if (!actualizado) {
      return res.status(404).json({ ok: false, error: 'Reporte no encontrado' });
    }

    res.json(actualizado);
  } catch (err) {
    res.status(500).json({ ok: false, error: err.message });
  }
});

app.post('/api/reportes/reset-demo', asegurarDB, async (req, res) => {
  try {
    await Reporte.deleteMany({});
    const insertados = await Reporte.insertMany(REPORTES_DEMO);
    res.json(insertados);
  } catch (err) {
    res.status(500).json({ ok: false, error: err.message });
  }
});

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Servidor escuchando en http://localhost:${PORT}`);
  });
}

module.exports = app;
