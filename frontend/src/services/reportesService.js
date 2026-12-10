import { apiFetch } from "../config/api";

export async function listarReportes() {
  return apiFetch("/api/reportes");
}

export async function crearReporte({ unidad, kilometraje, tieneFoto, dictamen }) {
  return apiFetch("/api/reportes", {
    method: "POST",
    body: JSON.stringify({
      unidad_id: unidad.unidad_id,
      nombre: unidad.nombre,
      placas: unidad.placas,
      modelo: unidad.modelo,
      kilometraje_actual: Number(kilometraje),
      costo_parada_diario_mxn: unidad.costo_parada_diario_mxn,
      tieneFoto: Boolean(tieneFoto),
      ...dictamen,
    }),
  });
}

export async function marcarReporteAtendido(folio) {
  return apiFetch(`/api/reportes/${encodeURIComponent(folio)}/atender`, {
    method: "PATCH",
  });
}

export async function reiniciarReportesDemo() {
  return apiFetch("/api/reportes/reset-demo", {
    method: "POST",
  });
}
