export function calcularImpactoTotal(reporte) {
  return (reporte.ignorar || 0) + (reporte.costo_parada_diario_mxn || 0);
}

export function ordenarPorImpacto(reportes) {
  return [...reportes].sort(
    (a, b) => calcularImpactoTotal(b) - calcularImpactoTotal(a)
  );
}

export function filtrarReportes(reportes, filtro) {
  return reportes.filter((r) => {
    if (filtro === "pendientes") return !r.atendido && r.riesgo !== "VERDE";
    if (filtro === "criticos") return !r.atendido && r.riesgo === "ROJO";
    if (filtro === "atendidos") return r.atendido;
    return true;
  });
}

export function calcularKPIsTaller(reportes) {
  const dineroProtegido = reportes
    .filter((r) => r.atendido && r.riesgo !== "VERDE")
    .reduce((acc, r) => acc + Math.max(0, (r.ignorar || 0) - (r.hoy || 0)), 0);

  const riesgoActivo = reportes
    .filter((r) => !r.atendido && r.riesgo !== "VERDE")
    .reduce((acc, r) => acc + calcularImpactoTotal(r), 0);

  const pendientesCount = reportes.filter(
    (r) => !r.atendido && r.riesgo !== "VERDE"
  ).length;

  return { dineroProtegido, riesgoActivo, pendientesCount };
}
