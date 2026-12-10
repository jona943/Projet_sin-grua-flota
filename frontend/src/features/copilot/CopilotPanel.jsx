import { useState } from "react";

const ACCIONES_RAPIDAS = [
  {
    id: "ruta",
    pregunta: "¿Puede terminar la ruta?",
    respuesta: (unidad, reporte) =>
      reporte?.riesgo === "ROJO"
        ? `No se recomienda continuar. El diagnóstico (${reporte?.diagnostico || "falla crítica"}) más el costo de paro diario ($${(unidad?.costo_parada_diario_mxn || 0).toLocaleString("es-MX")} MXN) implican alto riesgo de varada.`
        : `Puede concluir la entrega actual bajo monitoreo, pero debe ingresar a revisión hoy mismo para evitar agravar la falla.`,
  },
  {
    id: "historial",
    pregunta: "Posibles causas según historial",
    respuesta: (unidad) => {
      const ultimo = unidad?.historial?.[unidad.historial.length - 1];
      return ultimo
        ? `En el último servicio (${ultimo.fecha}, ${ultimo.taller}) se registró: "${ultimo.notas}". Conviene revisar si el síntoma actual deriva de ese antecedente.`
        : `No hay antecedentes críticos previos registrados; se sugiere inspección física directa del componente reportado.`;
    },
  },
  {
    id: "inspeccion",
    pregunta: "Pasos de inspección en campo",
    respuesta: () =>
      `1. Estacionar en superficie plana con freno de estacionamiento activo. 2. Verificar visualmente fugas, mangueras o desgaste irregular. 3. Confirmar códigos activos en tablero antes de mover la unidad.`,
  },
  {
    id: "refacciones",
    pregunta: "Refacciones probables",
    respuesta: (unidad, reporte) =>
      `Para ${unidad?.modelo || "la unidad"} con reporte "${reporte?.diagnostico || "general"}": revisar consumibles de desgaste inmediato, abrazaderas/sellos y kit de servicio preventivo si supera el próximo km programado.`,
  },
];

export default function CopilotPanel({ unidad, reporte, onCerrar }) {
  const ultimoHistorial = unidad?.historial?.[unidad.historial.length - 1] || null;

  const [mensajes, setMensajes] = useState([
    {
      autor: "copilot",
      texto: `Análisis inicial para ${unidad?.nombre || "la unidad"} (${unidad?.modelo || "sin modelo"}). ${
        reporte?.diagnostico
          ? `Falla reportada: ${reporte.diagnostico}.`
          : "Selecciona una consulta rápida o escribe una pregunta técnica."
      }`,
    },
  ]);
  const [consulta, setConsulta] = useState("");

  const ejecutarAccion = (accion) => {
    const respuestaTexto = accion.respuesta(unidad, reporte);
    setMensajes((prev) => [
      ...prev,
      { autor: "usuario", texto: accion.pregunta },
      { autor: "copilot", texto: respuestaTexto },
    ]);
  };

  const enviarConsulta = (e) => {
    e.preventDefault();
    const textoLimpio = consulta.trim();
    if (!textoLimpio) return;

    const respuestaMock = `Recomendación preliminar para ${unidad?.nombre || "unidad"}: validar ${
      ultimoHistorial?.servicios?.[0] || "componentes críticos"
    } y documentar evidencia antes de autorizar orden de taller.`;

    setMensajes((prev) => [
      ...prev,
      { autor: "usuario", texto: textoLimpio },
      { autor: "copilot", texto: respuestaMock },
    ]);
    setConsulta("");
  };

  return (
    <aside className="bg-white border border-neutral-200 rounded-2xl overflow-hidden flex flex-col max-w-md w-full text-black antialiased">
      {/* Header */}
      <div className="px-5 py-4 border-b border-neutral-200 flex items-center justify-between">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-wider text-neutral-400">
            Copiloto Técnico
          </p>
          <h3 className="text-sm font-semibold text-black mt-0.5">
            {unidad?.nombre || "Unidad"} · {unidad?.placas || "Sin placas"}
          </h3>
        </div>
        {onCerrar && (
          <button
            onClick={onCerrar}
            className="text-xs font-medium text-neutral-500 hover:text-black transition"
          >
            Cerrar
          </button>
        )}
      </div>

      {/* Contexto historial */}
      {ultimoHistorial && (
        <div className="px-5 py-3 bg-[#F5F5F7] border-b border-neutral-200 text-xs space-y-0.5">
          <p className="font-mono text-[11px] text-neutral-500">
            Último antecedente ({ultimoHistorial.fecha})
          </p>
          <p className="text-neutral-700 leading-relaxed">{ultimoHistorial.notas}</p>
        </div>
      )}

      {/* Conversación */}
      <div className="p-5 space-y-3 max-h-72 overflow-y-auto text-sm">
        {mensajes.map((m, i) => (
          <div
            key={i}
            className={`flex ${m.autor === "usuario" ? "justify-end" : "justify-start"}`}
          >
            <div
              className={`max-w-[85%] rounded-xl px-3.5 py-2.5 text-xs leading-relaxed ${
                m.autor === "usuario"
                  ? "bg-[#111111] text-white"
                  : "bg-[#F5F5F7] text-black"
              }`}
            >
              {m.texto}
            </div>
          </div>
        ))}
      </div>

      {/* Acciones rápidas */}
      <div className="px-5 pb-3 flex flex-wrap gap-1.5">
        {ACCIONES_RAPIDAS.map((a) => (
          <button
            key={a.id}
            type="button"
            onClick={() => ejecutarAccion(a)}
            className="text-[11px] font-medium text-black border border-neutral-300 hover:border-black px-2.5 py-1 rounded-lg transition"
          >
            {a.pregunta}
          </button>
        ))}
      </div>

      {/* Entrada */}
      <form onSubmit={enviarConsulta} className="p-4 border-t border-neutral-200 flex gap-2">
        <input
          type="text"
          placeholder="Pregunta técnica sobre la falla..."
          value={consulta}
          onChange={(e) => setConsulta(e.target.value)}
          className="flex-1 text-xs bg-[#F5F5F7] rounded-lg px-3 py-2 text-black outline-none focus:ring-1 focus:ring-black"
        />
        <button
          type="submit"
          className="px-3.5 py-2 bg-[#111111] hover:bg-neutral-800 text-white text-xs font-medium rounded-lg transition"
        >
          Consultar
        </button>
      </form>
    </aside>
  );
}
