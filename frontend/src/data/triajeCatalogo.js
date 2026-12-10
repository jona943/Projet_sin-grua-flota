export const SINTOMAS = [
  {
    id: "ok",
    label: "Sin fallas aparentes",
    desc: "Unidad en condiciones normales de operación",
  },
  {
    id: "ruido",
    label: "Ruido inusual",
    desc: "Golpeteo, chillido o zumbido",
  },
  {
    id: "vibracion",
    label: "Vibración",
    desc: "Volante, pedales o cabina",
  },
  {
    id: "fuga",
    label: "Fuga u olor",
    desc: "Líquidos visibles o aroma a quemado",
  },
  {
    id: "testigo",
    label: "Testigo en tablero",
    desc: "Luz de advertencia activa",
  },
  {
    id: "potencia",
    label: "Pérdida de fuerza",
    desc: "Respuesta lenta o jaloneos",
  },
];

export const MOMENTOS = [
  "Al frenar",
  "Al acelerar",
  "Al girar",
  "De forma continua",
];

export const FALLAS_DIRECTAS = [
  {
    id: "llanta",
    label: "Neumático dañado o bajo",
    riesgo: "ROJO",
    hoy: 1200,
    ignorar: 18000,
    msg: "Detén la unidad de inmediato. No circules con el neumático comprometido.",
  },
  {
    id: "bateria",
    label: "Sistema eléctrico / Batería",
    riesgo: "AMBAR",
    hoy: 2800,
    ignorar: 9500,
    msg: "Evita apagar el motor en ruta y pasa a revisión al concluir.",
  },
  {
    id: "manguera",
    label: "Manguera o conducto roto",
    riesgo: "ROJO",
    hoy: 1600,
    ignorar: 32000,
    msg: "Detén la unidad en un punto seguro para evitar daño térmico.",
  },
  {
    id: "banda",
    label: "Banda de accesorios",
    riesgo: "ROJO",
    hoy: 1400,
    ignorar: 24000,
    msg: "Suspende el trayecto; riesgo de pérdida de asistencia o carga.",
  },
];
