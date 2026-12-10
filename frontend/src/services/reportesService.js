import { REPORTES_BASE } from "../data/mockReportes";
import { generarFolio } from "../domain/triajeEngine";

const STORAGE_KEY = "singrua_reportes";

function leerGuardados() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch (err) {
    console.error("No se pudo leer reportes desde localStorage:", err);
    return [];
  }
}

function escribirGuardados(lista) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(lista));
  } catch (err) {
    console.error("No se pudo guardar reportes en localStorage:", err);
  }
}

function combinarSinDuplicados(guardados) {
  return [...guardados, ...REPORTES_BASE].filter(
    (item, idx, self) => idx === self.findIndex((t) => t.folio === item.folio)
  );
}

export function listarReportes() {
  return combinarSinDuplicados(leerGuardados());
}

export function crearReporte({ unidad, kilometraje, tieneFoto, dictamen }) {
  const registro = {
    folio: generarFolio(),
    unidad_id: unidad.unidad_id,
    nombre: unidad.nombre,
    placas: unidad.placas,
    modelo: unidad.modelo,
    kilometraje_actual: Number(kilometraje),
    costo_parada_diario_mxn: unidad.costo_parada_diario_mxn,
    tieneFoto: Boolean(tieneFoto),
    atendido: false,
    fecha: new Date().toISOString(),
    ...dictamen,
  };

  const previos = leerGuardados();
  escribirGuardados([registro, ...previos]);
  return registro;
}

export function marcarReporteAtendido(folio) {
  const guardados = leerGuardados();
  const existeEnGuardados = guardados.some((r) => r.folio === folio);

  let guardadosActualizados;
  if (existeEnGuardados) {
    guardadosActualizados = guardados.map((r) =>
      r.folio === folio ? { ...r, atendido: true } : r
    );
  } else {
    const base = REPORTES_BASE.find((r) => r.folio === folio);
    guardadosActualizados = base
      ? [{ ...base, atendido: true }, ...guardados]
      : guardados;
  }

  escribirGuardados(guardadosActualizados);
  return combinarSinDuplicados(guardadosActualizados);
}

export function reiniciarReportesDemo() {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (err) {
    console.error("No se pudo limpiar localStorage:", err);
  }
  return [...REPORTES_BASE];
}
