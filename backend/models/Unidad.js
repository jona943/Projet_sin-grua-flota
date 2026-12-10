const mongoose = require('mongoose');

const mantenimientoSchema = new mongoose.Schema(
  {
    id: { type: String, required: true },
    fecha: { type: String, required: true },
    kilometraje_servicio: { type: Number, required: true },
    tipo: { type: String, required: true },
    servicios: { type: [String], default: [] },
    costo_mxn: { type: Number, default: 0 },
    taller: { type: String, default: '' },
    tecnico: { type: String, default: '' },
    notas: { type: String, default: '' },
    proximo_servicio_fecha: { type: String, default: '' },
    proximo_servicio_km: { type: Number, default: 0 },
  },
  { _id: false }
);

const unidadSchema = new mongoose.Schema(
  {
    unidad_id: { type: String, required: true, unique: true, index: true },
    nombre: { type: String, required: true },
    placas: { type: String, required: true },
    modelo: { type: String, required: true },
    anio: { type: Number, required: true },
    kilometraje_actual: { type: Number, required: true },
    estado: { type: String, required: true },
    costo_parada_diario_mxn: { type: Number, required: true },
    historial: { type: [mantenimientoSchema], default: [] },
  },
  { timestamps: true }
);

module.exports =
  mongoose.models.Unidad || mongoose.model('Unidad', unidadSchema, 'unidades');
