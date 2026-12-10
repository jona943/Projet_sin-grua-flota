import { ESTILOS_PUNTO } from "../../config/riskStyles";
import { calcularImpactoTotal } from "../../domain/riesgoFinanciero";

export default function ReporteItem({ reporte, index, onMarcarAtendido }) {
  const impactoTotal = calcularImpactoTotal(reporte);

  return (
    <div className="py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div className="space-y-1.5">
        <div className="flex items-center gap-2.5">
          {!reporte.atendido && (
            <span className="font-mono text-xs text-neutral-400">
              #{index + 1}
            </span>
          )}
          <span
            className={`w-2 h-2 rounded-full ${
              ESTILOS_PUNTO[reporte.riesgo] || "bg-neutral-400"
            }`}
          />
          <span className="font-semibold text-sm text-black">
            {reporte.nombre} · {reporte.modelo}
          </span>
          <span className="font-mono text-xs text-neutral-400">
            {reporte.placas}
          </span>
        </div>

        <p className="text-sm text-neutral-700">{reporte.diagnostico}</p>

        <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-neutral-400 font-mono">
          <span>Folio #{reporte.folio}</span>
          <span>
            {Number(reporte.kilometraje_actual || 0).toLocaleString("es-MX")} km
          </span>
          <span>
            Paro/día: $
            {(reporte.costo_parada_diario_mxn || 0).toLocaleString("es-MX")}
          </span>
          {reporte.tieneFoto && (
            <span className="text-black">Con foto adjunta</span>
          )}
        </div>
      </div>

      <div className="flex sm:flex-col items-center sm:items-end justify-between gap-3 shrink-0">
        <div className="sm:text-right">
          <p className="text-[11px] text-neutral-400">
            Hoy:{" "}
            <span className="font-mono text-black">
              ${(reporte.hoy || 0).toLocaleString("es-MX")}
            </span>
          </p>
          <p className="text-sm font-mono font-semibold text-[#FF3B30]">
            Riesgo: ${impactoTotal.toLocaleString("es-MX")}
          </p>
        </div>

        {!reporte.atendido ? (
          <button
            type="button"
            onClick={() => onMarcarAtendido(reporte.folio)}
            className="px-3.5 py-1.5 text-xs font-medium text-black border border-neutral-300 hover:border-black rounded-lg transition"
          >
            Marcar atendido
          </button>
        ) : (
          <span className="text-xs font-medium text-[#248A3D]">Atendido</span>
        )}
      </div>
    </div>
  );
}
