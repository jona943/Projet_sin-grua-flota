import { useState, useEffect } from "react";

const REPORTES_BASE = [
  {
    folio: "SG-2804",
    unidad_id: "camion-28",
    nombre: "Camión 28",
    placas: "TX-128-D",
    modelo: "Volvo VNL 760",
    kilometraje_actual: 371400,
    costo_parada_diario_mxn: 20500,
    diagnostico: "Patinaje intermitente en transmisión y testigo de motor",
    riesgo: "ROJO",
    hoy: 8750,
    ignorar: 48000,
    atendido: false,
    fecha: "2026-12-09T18:20:00.000Z",
  },
  {
    folio: "SG-1402",
    unidad_id: "camion-14",
    nombre: "Camión 14",
    placas: "TX-114-B",
    modelo: "Freightliner Cascadia",
    kilometraje_actual: 289100,
    costo_parada_diario_mxn: 17200,
    diagnostico: "Fuga menor en manguera de refrigerante",
    riesgo: "AMBAR",
    hoy: 1650,
    ignorar: 22000,
    atendido: false,
    fecha: "2026-12-09T19:05:00.000Z",
  },
  {
    folio: "SG-0911",
    unidad_id: "camion-09",
    nombre: "Camión 09",
    placas: "TX-109-C",
    modelo: "Kenworth T680",
    kilometraje_actual: 198400,
    costo_parada_diario_mxn: 15000,
    diagnostico: "Desgaste preventivo en sistema eléctrico / batería",
    riesgo: "AMBAR",
    hoy: 2800,
    ignorar: 9500,
    atendido: true,
    fecha: "2026-12-09T15:30:00.000Z",
  },
];

const ESTILOS_PUNTO = {
  ROJO: "bg-[#FF3B30]",
  AMBAR: "bg-[#FF9500]",
  VERDE: "bg-[#34C759]",
};

export default function ColaTaller() {
  const [reportes, setReportes] = useState([]);
  const [filtro, setFiltro] = useState("pendientes");

  useEffect(() => {
    const guardados = JSON.parse(localStorage.getItem("singrua_reportes") || "[]");
    const combinados = [...guardados, ...REPORTES_BASE].filter(
      (item, idx, self) => idx === self.findIndex((t) => t.folio === item.folio)
    );
    setReportes(combinados);
  }, []);

  const marcarAtendido = (folio) => {
    const actualizados = reportes.map((r) =>
      r.folio === folio ? { ...r, atendido: true } : r
    );
    setReportes(actualizados);

    // Sincronizar también los generados por QR en localStorage
    const guardados = JSON.parse(localStorage.getItem("singrua_reportes") || "[]");
    const guardadosAct = guardados.map((r) =>
      r.folio === folio ? { ...r, atendido: true } : r
    );
    localStorage.setItem("singrua_reportes", JSON.stringify(guardadosAct));
  };

  const reiniciarDemo = () => {
    localStorage.removeItem("singrua_reportes");
    setReportes(REPORTES_BASE);
  };

  // Ordenar por impacto económico total (riesgo si se ignora + 1 día de unidad parada)
  const ordenados = [...reportes].sort((a, b) => {
    const impactoA = (a.ignorar || 0) + (a.costo_parada_diario_mxn || 0);
    const impactoB = (b.ignorar || 0) + (b.costo_parada_diario_mxn || 0);
    return impactoB - impactoA;
  });

  const visibles = ordenados.filter((r) => {
    if (filtro === "pendientes") return !r.atendido && r.riesgo !== "VERDE";
    if (filtro === "criticos") return !r.atendido && r.riesgo === "ROJO";
    if (filtro === "atendidos") return r.atendido;
    return true;
  });

  const dineroProtegido = reportes
    .filter((r) => r.atendido && r.riesgo !== "VERDE")
    .reduce((acc, r) => acc + Math.max(0, (r.ignorar || 0) - (r.hoy || 0)), 0);

  const riesgoActivo = reportes
    .filter((r) => !r.atendido && r.riesgo !== "VERDE")
    .reduce((acc, r) => acc + (r.ignorar || 0) + (r.costo_parada_diario_mxn || 0), 0);

  const pendientesCount = reportes.filter((r) => !r.atendido && r.riesgo !== "VERDE").length;

  return (
    <div className="max-w-4xl mx-auto px-5 py-10 space-y-8 text-black antialiased">
      {/* Encabezado */}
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
          onClick={reiniciarDemo}
          className="text-xs text-neutral-400 hover:text-black transition"
        >
          Restablecer datos demo
        </button>
      </div>

      {/* KPIs principales */}
      <div className="grid grid-cols-1 sm:grid-cols-3 border-t border-b border-neutral-200 divide-y sm:divide-y-0 sm:divide-x divide-neutral-200">
        <div className="py-5 sm:pr-6">
          <p className="text-xs text-neutral-500">Dinero protegido</p>
          <p className="text-2xl font-mono font-semibold text-[#248A3D] mt-1">
            ${dineroProtegido.toLocaleString("es-MX")}
          </p>
          <p className="text-[11px] text-neutral-400 mt-1">Ahorro preventivo acumulado</p>
        </div>

        <div className="py-5 sm:px-6">
          <p className="text-xs text-neutral-500">Capital en riesgo activo</p>
          <p className="text-2xl font-mono font-semibold text-[#FF3B30] mt-1">
            ${riesgoActivo.toLocaleString("es-MX")}
          </p>
          <p className="text-[11px] text-neutral-400 mt-1">Correctivo + paro diario</p>
        </div>

        <div className="py-5 sm:pl-6">
          <p className="text-xs text-neutral-500">Unidades por atender</p>
          <p className="text-2xl font-mono font-semibold text-black mt-1">
            {pendientesCount}
          </p>
          <p className="text-[11px] text-neutral-400 mt-1">Ordenadas por impacto MXN</p>
        </div>
      </div>

      {/* Filtros minimalistas */}
      <div className="flex gap-5 border-b border-neutral-200 text-xs font-medium">
        {[
          { id: "pendientes", label: "Por atender" },
          { id: "criticos", label: "Solo críticos" },
          { id: "atendidos", label: "Atendidos" },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setFiltro(tab.id)}
            className={`pb-2.5 border-b-2 transition ${
              filtro === tab.id
                ? "border-black text-black"
                : "border-transparent text-neutral-400 hover:text-black"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Lista priorizada */}
      {visibles.length === 0 ? (
        <p className="text-sm text-neutral-400 py-8 text-center">
          No hay unidades en esta categoría.
        </p>
      ) : (
        <div className="divide-y divide-neutral-200 border-b border-neutral-200">
          {visibles.map((u, index) => {
            const impactoTotal = (u.ignorar || 0) + (u.costo_parada_diario_mxn || 0);
            return (
              <div
                key={u.folio}
                className="py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2.5">
                    {!u.atendido && (
                      <span className="font-mono text-xs text-neutral-400">#{index + 1}</span>
                    )}
                    <span className={`w-2 h-2 rounded-full ${ESTILOS_PUNTO[u.riesgo] || "bg-neutral-400"}`} />
                    <span className="font-semibold text-sm text-black">
                      {u.nombre} · {u.modelo}
                    </span>
                    <span className="font-mono text-xs text-neutral-400">{u.placas}</span>
                  </div>

                  <p className="text-sm text-neutral-700">{u.diagnostico}</p>

                  <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-neutral-400 font-mono">
                    <span>Folio #{u.folio}</span>
                    <span>{Number(u.kilometraje_actual || 0).toLocaleString("es-MX")} km</span>
                    <span>Paro/día: ${(u.costo_parada_diario_mxn || 0).toLocaleString("es-MX")}</span>
                    {u.tieneFoto && <span className="text-black">Con foto adjunta</span>}
                  </div>
                </div>

                <div className="flex sm:flex-col items-center sm:items-end justify-between gap-3 shrink-0">
                  <div className="sm:text-right">
                    <p className="text-[11px] text-neutral-400">
                      Hoy: <span className="font-mono text-black">${(u.hoy || 0).toLocaleString("es-MX")}</span>
                    </p>
                    <p className="text-sm font-mono font-semibold text-[#FF3B30]">
                      Riesgo: ${impactoTotal.toLocaleString("es-MX")}
                    </p>
                  </div>

                  {!u.atendido ? (
                    <button
                      onClick={() => marcarAtendido(u.folio)}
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
          })}
        </div>
      )}
    </div>
  );
}
