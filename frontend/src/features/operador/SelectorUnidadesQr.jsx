import { useState } from "react";

const FILTROS_ESTADO = [
  { id: "todos", label: "Todos" },
  { id: "critico", label: "Crítico" },
  { id: "en_riesgo", label: "En riesgo" },
  { id: "optimo", label: "Óptimo" },
];

const BADGE_ESTADO = {
  critico: { dot: "bg-[#FF3B30]", texto: "Crítico" },
  en_riesgo: { dot: "bg-[#FF9500]", texto: "En riesgo" },
  optimo: { dot: "bg-[#34C759]", texto: "Óptimo" },
};

export default function SelectorUnidadesQr({ unidades = [], onAbrirUnidad }) {
  const [busqueda, setBusqueda] = useState("");
  const [estadoFiltro, setEstadoFiltro] = useState("todos");

  const termino = busqueda.trim().toLowerCase();

  const unidadesFiltradas = unidades.filter((u) => {
    const coincideEstado =
      estadoFiltro === "todos" || u.estado === estadoFiltro;
    const coincideTexto =
      !termino ||
      u.nombre?.toLowerCase().includes(termino) ||
      u.placas?.toLowerCase().includes(termino);
    return coincideEstado && coincideTexto;
  });

  const limpiarFiltros = () => {
    setBusqueda("");
    setEstadoFiltro("todos");
  };

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="text-2xl font-semibold tracking-tight text-black">
          Acceso por unidad
        </h1>
        <p className="text-sm text-neutral-500">
          Escanea el código de la unidad o ábrela directamente para iniciar el
          diagnóstico.
        </p>
      </div>

      {/* Buscador y filtros por estado */}
      <div className="space-y-3">
        <input
          type="text"
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
          placeholder="Buscar por nombre o placas (ej. Camión 28 o TX-128-D)"
          className="w-full bg-[#F5F5F7] border border-transparent focus:border-black focus:bg-white rounded-xl px-4 py-2.5 text-sm text-black outline-none transition"
        />

        <div className="flex flex-wrap gap-2">
          {FILTROS_ESTADO.map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setEstadoFiltro(f.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition ${
                estadoFiltro === f.id
                  ? "bg-[#111111] text-white"
                  : "bg-[#F5F5F7] text-neutral-600 hover:text-black"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* Resultados o estado vacío */}
      {unidadesFiltradas.length === 0 ? (
        <div className="rounded-2xl border border-neutral-200 p-8 text-center space-y-3">
          <p className="text-sm font-medium text-black">
            Ningún camión coincide con tu búsqueda o filtro.
          </p>
          <p className="text-xs text-neutral-500">
            Prueba con otro nombre, placa o cambia el filtro de estado.
          </p>
          <button
            type="button"
            onClick={limpiarFiltros}
            className="px-4 py-2 text-xs font-medium text-black border border-neutral-300 hover:border-black rounded-lg transition"
          >
            Mostrar todas las unidades
          </button>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 gap-6">
          {unidadesFiltradas.map((u) => {
            const urlQr = `${window.location.origin}/?unidad=${u.unidad_id}`;
            const infoEstado = BADGE_ESTADO[u.estado] || {
              dot: "bg-neutral-400",
              texto: u.estado,
            };

            return (
              <div
                key={u.unidad_id}
                className="rounded-2xl border border-neutral-200 overflow-hidden flex flex-col justify-between"
              >
                <div className="bg-[#111113] text-white p-5 flex justify-between items-start">
                  <div>
                    <p className="font-mono text-xs text-neutral-400">
                      {u.nombre} · {u.anio}
                    </p>
                    <h2 className="font-medium text-base mt-0.5 text-white">
                      {u.modelo}
                    </h2>
                  </div>
                  <div className="text-right space-y-1">
                    <span className="font-mono text-xs text-neutral-400 block">
                      {u.placas}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-[11px] text-neutral-300">
                      <span className={`w-1.5 h-1.5 rounded-full ${infoEstado.dot}`} />
                      {infoEstado.texto}
                    </span>
                  </div>
                </div>

                <div className="p-6 flex flex-col items-center gap-5 bg-white">
                  <img
                    src={`https://api.qrserver.com/v1/create-qr-code/?size=160x160&data=${encodeURIComponent(urlQr)}`}
                    alt={`QR ${u.unidad_id}`}
                    className="w-36 h-36"
                  />
                  <button
                    type="button"
                    onClick={() => onAbrirUnidad(u.unidad_id)}
                    className="w-full py-2.5 text-sm font-medium text-black border border-neutral-300 hover:border-black rounded-lg transition"
                  >
                    Abrir unidad
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
