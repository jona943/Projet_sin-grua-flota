const REGLAS_TRIAJE = {
  ruido: {
    "Al frenar": {
      diagnostico: "Desgaste crítico en balatas o discos de freno",
      riesgo: "ROJO",
      hoy: 2400,
      ignorar: 26000,
      msg: "Detén la unidad en lugar seguro. No continúes la ruta.",
    },
    "Al acelerar": {
      diagnostico: "Desgaste en crucetas, flecha cardán o fuga de presión en turbo",
      riesgo: "AMBAR",
      hoy: 3200,
      ignorar: 34000,
      msg: "Evita aceleraciones bruscas, concluye la entrega y acude a taller hoy.",
    },
    "Al girar": {
      diagnostico: "Holgura en rótulas, terminales de dirección o baleros de rueda",
      riesgo: "AMBAR",
      hoy: 2600,
      ignorar: 19500,
      msg: "Modera la velocidad en curvas y agenda revisión de dirección hoy mismo.",
    },
    "De forma continua": {
      diagnostico: "Posible falla en balero de maza, diferencial o polea tensora",
      riesgo: "ROJO",
      hoy: 3800,
      ignorar: 42000,
      msg: "Detén la unidad en un punto seguro; riesgo de amarre o falla mayor.",
    },
  },
  vibracion: {
    "Al frenar": {
      diagnostico: "Desgaste crítico en balatas o discos/tambores alabeados",
      riesgo: "ROJO",
      hoy: 2400,
      ignorar: 26000,
      msg: "Detén la unidad en lugar seguro. No continúes la ruta.",
    },
    "Al acelerar": {
      diagnostico: "Desbalanceo en flecha cardán, soportes de motor o transmisión",
      riesgo: "AMBAR",
      hoy: 3500,
      ignorar: 28000,
      msg: "Reduce carga de aceleración y lleva la unidad a taller al terminar el tramo.",
    },
    "Al girar": {
      diagnostico: "Desgaste en terminales de dirección, pernos rey o suspensión delantera",
      riesgo: "AMBAR",
      hoy: 2900,
      ignorar: 22000,
      msg: "Conduce a velocidad moderada y pasa a revisión de dirección y suspensión hoy.",
    },
    "De forma continua": {
      diagnostico: "Desbalanceo de llantas, bolsas de aire dañadas o amortiguadores vencidos",
      riesgo: "AMBAR",
      hoy: 2200,
      ignorar: 18500,
      msg: "Evita superar 75 km/h y acude a taller al concluir la entrega.",
    },
  },
  fuga: {
    "Al frenar": {
      diagnostico: "Fuga en línea de frenos de aire o sobrecalentamiento de balatas",
      riesgo: "ROJO",
      hoy: 2100,
      ignorar: 35000,
      msg: "Detén la unidad de inmediato y revisa presión de aire y frenos.",
    },
    "Al acelerar": {
      diagnostico: "Fuga en manguera de turbo, escape o línea de combustible bajo presión",
      riesgo: "ROJO",
      hoy: 2800,
      ignorar: 44000,
      msg: "Detén la unidad en lugar seguro; riesgo de daño térmico o incendio.",
    },
    "Al girar": {
      diagnostico: "Fuga en sistema de dirección hidráulica o caja de dirección",
      riesgo: "ROJO",
      hoy: 2300,
      ignorar: 27000,
      msg: "Detén la unidad y verifica nivel de fluido; riesgo de perder asistencia al volante.",
    },
    "De forma continua": {
      diagnostico: "Fuga activa de anticongelante, aceite de motor o sello de diferencial",
      riesgo: "ROJO",
      hoy: 1900,
      ignorar: 38000,
      msg: "Detén la unidad y verifica niveles antes de operar para evitar daño severo.",
    },
  },
  testigo: {
    "Al frenar": {
      diagnostico: "Alerta de sistema ABS, presión de aire baja o desgaste de frenos",
      riesgo: "ROJO",
      hoy: 2500,
      ignorar: 31000,
      msg: "Detén la unidad en lugar seguro y valida manómetros de aire antes de avanzar.",
    },
    "Al acelerar": {
      diagnostico: "Alerta de motor (Check Engine) por presión de turbo, inyección o DPF",
      riesgo: "ROJO",
      hoy: 3100,
      ignorar: 36000,
      msg: "Detén la unidad si el testigo parpadea y solicita diagnóstico con escáner.",
    },
    "Al girar": {
      diagnostico: "Alerta en sensor de velocidad de rueda (ABS) o control de estabilidad",
      riesgo: "AMBAR",
      hoy: 2200,
      ignorar: 17500,
      msg: "Conduce con precaución en curvas y pasa a escaneo en taller hoy.",
    },
    "De forma continua": {
      diagnostico: "Alerta permanente de motor, temperatura o baja presión de aceite",
      riesgo: "ROJO",
      hoy: 1900,
      ignorar: 29000,
      msg: "Detén la unidad y verifica niveles y temperatura antes de operar.",
    },
  },
  potencia: {
    "Al frenar": {
      diagnostico: "Posible falla en freno de motor, válvula moduladora o sensor de pedal",
      riesgo: "AMBAR",
      hoy: 2700,
      ignorar: 21000,
      msg: "Mantén distancia extra de frenado y acude a revisión en taller hoy.",
    },
    "Al acelerar": {
      diagnostico: "Obstrucción en filtro de diésel/DPF, inyectores o patinaje de transmisión",
      riesgo: "ROJO",
      hoy: 4200,
      ignorar: 46000,
      msg: "No fuerces el motor en pendientes; detén la unidad en zona segura y reporta a taller.",
    },
    "Al girar": {
      diagnostico: "Intervención anómala de control de tracción o baja presión hidráulica",
      riesgo: "AMBAR",
      hoy: 2400,
      ignorar: 16500,
      msg: "Modera la velocidad en maniobras y programa revisión hoy al cerrar ruta.",
    },
    "De forma continua": {
      diagnostico: "Modo de protección de motor por falla en turbo, EGR o sistema de combustible",
      riesgo: "ROJO",
      hoy: 4800,
      ignorar: 52000,
      msg: "Detén la unidad en lugar seguro; alto riesgo de quedar varado con carga.",
    },
  },
};

const DIAGNOSTICO_GENERICO = {
  diagnostico: "Anomalía mecánica detectada en ruta",
  riesgo: "AMBAR",
  hoy: 1500,
  ignorar: 14000,
  msg: "Concluye la entrega actual y acude a taller hoy.",
};

export function generarFolio() {
  return `SG-${Math.floor(1000 + Math.random() * 9000)}`;
}

export function evaluarTriaje(sintoma, momento) {
  if (sintoma === "ok") {
    return crearDictamenSinNovedad();
  }

  const regla = REGLAS_TRIAJE[sintoma]?.[momento];
  if (regla) {
    return { ...regla };
  }

  return { ...DIAGNOSTICO_GENERICO };
}

export function crearDictamenSinNovedad() {
  return {
    diagnostico: "Sin novedades reportadas en inspección",
    riesgo: "VERDE",
    hoy: 0,
    ignorar: 0,
    msg: "Unidad lista para operar. Puedes iniciar o continuar tu ruta.",
  };
}

export function crearDictamenDirecto(falla, notaExtra = "") {
  const notaLimpia = notaExtra.trim();
  return {
    diagnostico: falla.label + (notaLimpia ? ` · ${notaLimpia}` : ""),
    riesgo: falla.riesgo,
    hoy: falla.hoy,
    ignorar: falla.ignorar,
    msg: falla.msg,
  };
}
