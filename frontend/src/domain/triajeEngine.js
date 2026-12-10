export function generarFolio() {
  return `SG-${Math.floor(1000 + Math.random() * 9000)}`;
}

export function evaluarTriaje(sintoma, momento) {
  if ((sintoma === "vibracion" || sintoma === "ruido") && momento === "Al frenar") {
    return {
      diagnostico: "Desgaste crítico en balatas o discos",
      riesgo: "ROJO",
      hoy: 2400,
      ignorar: 26000,
      msg: "Detén la unidad en lugar seguro. No continúes la ruta.",
    };
  }

  if (sintoma === "fuga" || sintoma === "testigo") {
    return {
      diagnostico: "Posible fuga de fluido o alerta de motor",
      riesgo: "ROJO",
      hoy: 1900,
      ignorar: 29000,
      msg: "Detén la unidad y verifica niveles antes de operar.",
    };
  }

  return {
    diagnostico: "Anomalía mecánica detectada en ruta",
    riesgo: "AMBAR",
    hoy: 1500,
    ignorar: 14000,
    msg: "Concluye la entrega actual y acude a taller hoy.",
  };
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
