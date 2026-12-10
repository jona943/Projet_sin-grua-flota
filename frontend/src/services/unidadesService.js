import { apiFetch } from "../config/api";

const DEMO_PIN = "1234";

export async function listarUnidades() {
  return apiFetch("/api/unidades");
}

export async function obtenerUnidadPorId(unidadId) {
  if (!unidadId) return null;
  return apiFetch(`/api/unidades/${encodeURIComponent(unidadId)}`);
}

export function validarPinOperador(pin) {
  return pin === DEMO_PIN;
}
