import { MOCK_UNIDADES } from "../data/mockUnidades";

const DEMO_PIN = "1234";

export function listarUnidades() {
  return Object.values(MOCK_UNIDADES);
}

export function obtenerUnidadPorId(unidadId) {
  if (!unidadId) return null;
  return MOCK_UNIDADES[unidadId] || null;
}

export function validarPinOperador(pin) {
  return pin === DEMO_PIN;
}
