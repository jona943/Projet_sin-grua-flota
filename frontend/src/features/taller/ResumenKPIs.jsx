export default function ResumenKPIs({
  dineroProtegido,
  riesgoActivo,
  pendientesCount,
}) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 border-t border-b border-neutral-200 divide-y sm:divide-y-0 sm:divide-x divide-neutral-200">
      <div className="py-5 sm:pr-6">
        <p className="text-xs text-neutral-500">Dinero protegido</p>
        <p className="text-2xl font-mono font-semibold text-[#248A3D] mt-1">
          ${dineroProtegido.toLocaleString("es-MX")}
        </p>
        <p className="text-[11px] text-neutral-400 mt-1">
          Ahorro preventivo acumulado
        </p>
      </div>

      <div className="py-5 sm:px-6">
        <p className="text-xs text-neutral-500">Capital en riesgo activo</p>
        <p className="text-2xl font-mono font-semibold text-[#FF3B30] mt-1">
          ${riesgoActivo.toLocaleString("es-MX")}
        </p>
        <p className="text-[11px] text-neutral-400 mt-1">
          Correctivo + paro diario
        </p>
      </div>

      <div className="py-5 sm:pl-6">
        <p className="text-xs text-neutral-500">Unidades por atender</p>
        <p className="text-2xl font-mono font-semibold text-black mt-1">
          {pendientesCount}
        </p>
        <p className="text-[11px] text-neutral-400 mt-1">
          Ordenadas por impacto MXN
        </p>
      </div>
    </div>
  );
}
