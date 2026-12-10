const mongoose = require('mongoose');

const reporteSchema = new mongoose.Schema(
  {
    folio: { type: String, required: true, unique: true, index: true },
    unidad_id: { type: String, required: true, index: true },
    nombre: { type: String, required: true },
    placas: { type: String, required: true },
    modelo: { type: String, required: true },
    kilometraje_actual: { type: Number, default: 0 },
    costo_parada_diario_mxn: { type: Number, default: 0 },
    diagnostico: { type: String, required: true },
    riesgo: {
      type: String,
      enum: ['ROJO', 'AMBAR', 'VERDE'],
      default: 'AMBAR',
    },
    hoy: { type: Number, default: 0 },
    ignorar: { type: Number, default: 0 },
    msg: { type: String, default: '' },
    tieneFoto: { type: Boolean, default: false },
    atendido: { type: Boolean, default: false },
    fecha: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

module.exports =
  mongoose.models.Reporte ||
  mongoose.model('Reporte', reporteSchema, 'reportes');
