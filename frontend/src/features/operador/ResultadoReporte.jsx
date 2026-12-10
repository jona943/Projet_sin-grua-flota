import { ESTILOS_RIESGO } from "../../config/riskStyles";

export default function ResultadoReporte({ resultado, onNuevoReporte }) {
  const estiloActual = ESTILOS_RIESGO[resultado.riesgo];
  if (!estiloActual) return null;

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <div className="flex items-center justify-between text-xs font-medium">
          <div className="flex items-center gap-2">
            <span className={`w-2 h-2 rounded-full ${estiloActual.punto}`} />
            <span className={estiloActual.texto}>{estiloActual.etiqueta}</span>
          </div>
          <span className="font-mono text-neutral-500">
            Folio #{resultado.folio}
          </span>
        </div>
        <h2
          className={`text-2xl font-semibold tracking-tight leading-snug ${estiloActual.texto}`}
        >
          {resultado.msg}
        </h2>
      </div>

      {resultado.fotoUrl && (
        <div className="rounded-xl overflow-hidden border border-neutral-200">
          <img
            src={resultado.fotoUrl}
            alt="Evidencia"
            className="w-full h-40 object-cover"
          />
        </div>
      )}

      <div className="border-t border-b border-neutral-200 divide-y divide-neutral-200 text-sm">
        <div className="py-3.5 flex justify-between gap-4">
          <span className="text-neutral-500">Diagnóstico</span>
          <span className="font-medium text-right text-black">
            {resultado.diagnostico}
          </span>
        </div>
        <div className="py-3.5 flex justify-between">
          <span className="text-neutral-500">Odómetro registrado</span>
          <span className="font-mono font-medium text-black">
            {resultado.kilometraje_actual.toLocaleString("es-MX")} km
          </span>
        </div>
        <div className="py-3.5 flex justify-between">
          <span className="text-neutral-500">Paro diario de unidad</span>
          <span className="font-mono font-medium text-black">
            ${resultado.costo_parada_diario_mxn.toLocaleString("es-MX")}
          </span>
        </div>
        <div className="py-3.5 flex justify-between">
          <span className="text-neutral-500">Costo hoy</span>
          <span className="font-mono font-medium text-black">
            ${resultado.hoy.toLocaleString("es-MX")}
          </span>
        </div>
        <div className="py-3.5 flex justify-between">
          <span className="text-neutral-500">Riesgo si se posterga</span>
          <span
            className={`font-mono font-medium ${
              resultado.riesgo === "VERDE"
                ? "text-[#248A3D]"
                : "text-[#FF3B30]"
            }`}
          >
            ${resultado.ignorar.toLocaleString("es-MX")}
          </span>
        </div>
      </div>

      <p className="text-xs text-center text-neutral-400">
        Reporte guardado en el sistema para priorización de taller
      </p>

      <button
        type="button"
        onClick={onNuevoReporte}
        className="w-full py-3 bg-[#111111] hover:bg-neutral-800 text-white text-sm font-medium rounded-lg transition"
      >
        Nuevo reporte
      </button>
    </div>
  );
}
