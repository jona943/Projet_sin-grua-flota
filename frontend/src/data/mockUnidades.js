export const MOCK_UNIDADES = {
  "camion-28": {
    unidad_id: "camion-28",
    nombre: "Camión 28",
    placas: "TX-128-D",
    modelo: "Volvo VNL 760",
    anio: 2019,
    kilometraje_actual: 371400,
    estado: "critico",
    costo_parada_diario_mxn: 20500,
    historial: [
      {
        id: "camion-28-mnt-04",
        fecha: "2026-05-14",
        kilometraje_servicio: 349200,
        tipo: "correctivo",
        servicios: [
          "Cambio de baterías",
          "Limpieza de terminales",
          "Reemplazo de relevador de arranque",
        ],
        costo_mxn: 8750,
        taller: "Centro de Servicio Bajío",
        tecnico: "Miguel Ángel Torres",
        notas:
          "ALERTA: Patinaje intermitente en transmisión y testigo de motor activo; riesgo elevado de quedar varado con carga.",
        proximo_servicio_fecha: "2026-08-12",
        proximo_servicio_km: 364200,
      },
    ],
  },
  "camion-01": {
    unidad_id: "camion-01",
    nombre: "Camión 01",
    placas: "TX-101-A",
    modelo: "Kenworth T680",
    anio: 2021,
    kilometraje_actual: 184200,
    estado: "optimo",
    costo_parada_diario_mxn: 16800,
    historial: [
      {
        id: "camion-01-mnt-03",
        fecha: "2026-04-20",
        kilometraje_servicio: 175000,
        tipo: "preventivo",
        servicios: [
          "Cambio de aceite",
          "Cambio de filtros",
          "Inspección de frenos",
        ],
        costo_mxn: 4800,
        taller: "Taller Central Norte",
        tecnico: "Luis Hernández",
        notas:
          "Unidad en condiciones normales. Próximo servicio programado a los 190,000 km.",
        proximo_servicio_fecha: "2026-07-20",
        proximo_servicio_km: 190000,
      },
    ],
  },
};
