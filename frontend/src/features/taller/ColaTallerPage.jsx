import { useState } from "react";
import {
  listarReportes,
  marcarReporteAtendido,
  reiniciarReportesDemo,
} from "../../services/reportesService";
import {
  ordenarPorImpacto,
  filtrarReportes,
  calcularKPIsTaller,
} from "../../domain/riesgoFinanciero";
import ResumenKPIs from "./ResumenKPIs";
import FiltrosCola from "./FiltrosCola";
import ReporteItem from "./ReporteItem";

export default function ColaTallerPage() {
  const [reportes, setReportes] = useState(listarReportes);
  const [filtro, setFiltro] = useState("pendientes");

  const marcarAtendido = (folio) => {
    setReportes(marcarReporteAtendido(folio));
  };

  const reiniciarDemo = () => {
    setReportes(reiniciarReportesDemo());
  };

  const ordenados = ordenarPorImpacto(reportes);
  const visibles = filtrarReportes(ordenados, filtro);
  const { dineroProtegido, riesgoActivo, pendientesCount } =
    calcularKPIsTaller(reportes);

  return (
    <div className="max-w-4xl mx-auto px-5 py-10 space-y-8 text-black antialiased">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-1">
          <p className="font-mono text-xs text-neutral-400 uppercase tracking-wider">
            Priorización financiera
          </p>
          <h1 className="text-2xl font-semibold tracking-tight text-black">
            Cola de Taller
          </h1>
        </div>
        <button
          type="button"
          onClick={reiniciarDemo}
          className="text-xs text-neutral-400 hover:text-black transition"
        >
          Restablecer datos demo
        </button>
      </div>

      <ResumenKPIs
        dineroProtegido={dineroProtegido}
        riesgoActivo={riesgoActivo}
        pendientesCount={pendientesCount}
      />

      <FiltrosCola filtro={filtro} onCambiarFiltro={setFiltro} />

      {visibles.length === 0 ? (
        <p className="text-sm text-neutral-400 py-8 text-center">
          No hay unidades en esta categoría.
        </p>
      ) : (
        <div className="divide-y divide-neutral-200 border-b border-neutral-200">
          {visibles.map((reporte, index) => (
            <ReporteItem
              key={reporte.folio}
              reporte={reporte}
              index={index}
              onMarcarAtendido={marcarAtendido}
            />
          ))}
        </div>
      )}
    </div>
  );
}
