const fs = require('fs');
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.resolve(__dirname, '../.env') });

const { connectDB } = require('../db/connect');
const Unidad = require('../models/Unidad');
const Reporte = require('../models/Reporte');
const { REPORTES_DEMO } = require('../data/reportesDemo');

async function seed() {
  await connectDB();

  const historialDir = path.resolve(__dirname, '../historial');
  const archivos = fs
    .readdirSync(historialDir)
    .filter((f) => f.endsWith('.json'))
    .sort();

  for (const archivo of archivos) {
    const contenido = JSON.parse(
      fs.readFileSync(path.join(historialDir, archivo), 'utf8')
    );
    await Unidad.findOneAndUpdate(
      { unidad_id: contenido.unidad_id },
      contenido,
      { upsert: true, returnDocument: 'after', setDefaultsOnInsert: true }
    );
  }

  for (const reporte of REPORTES_DEMO) {
    await Reporte.findOneAndUpdate({ folio: reporte.folio }, reporte, {
      upsert: true,
      returnDocument: 'after',
      setDefaultsOnInsert: true,
    });
  }

  const totalUnidades = await Unidad.countDocuments();
  const totalReportes = await Reporte.countDocuments();

  console.log(
    `Seed completado: ${archivos.length} camiones procesados (${totalUnidades} en MongoDB) y ${REPORTES_DEMO.length} reportes demo (${totalReportes} en MongoDB).`
  );
}

seed()
  .catch((err) => {
    console.error('Error al ejecutar seed:', err.message);
    process.exitCode = 1;
  })
  .finally(async () => {
    if (mongoose.connection.readyState !== 0) {
      await mongoose.disconnect();
    }
  });
