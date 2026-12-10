export default function AccesoUnidadForm({
  unidad,
  pin,
  kilometraje,
  errorAuth,
  onPinChange,
  onKilometrajeChange,
  onSubmit,
}) {
  const ultimoHistorial =
    unidad.historial?.[unidad.historial.length - 1] || null;

  return (
    <div className="max-w-sm mx-auto pt-6 space-y-7">
      <div className="space-y-1">
        <div className="flex items-center justify-between font-mono text-xs text-neutral-500">
          <span>
            {unidad.unidad_id} · {unidad.placas}
          </span>
          <span
            className={
              unidad.estado === "critico"
                ? "text-[#FF3B30] uppercase"
                : "text-[#248A3D] uppercase"
            }
          >
            {unidad.estado}
          </span>
        </div>
        <h1 className="text-2xl font-semibold tracking-tight text-black">
          {unidad.nombre} — {unidad.modelo}
        </h1>
        <p className="text-xs text-neutral-500">
          Año {unidad.anio} · Paro diario: $
          {unidad.costo_parada_diario_mxn.toLocaleString("es-MX")} MXN
        </p>
      </div>

      {ultimoHistorial && (
        <div className="border-l-2 border-neutral-300 pl-3.5 py-0.5 space-y-1">
          <p className="text-[11px] font-mono text-neutral-400">
            Último servicio ({ultimoHistorial.fecha} · {ultimoHistorial.taller})
          </p>
          <p className="text-xs text-neutral-700 leading-relaxed">
            {ultimoHistorial.notas}
          </p>
        </div>
      )}

      <form onSubmit={onSubmit} className="space-y-5">
        <div>
          <label className="block text-xs text-neutral-500 mb-1">
            PIN de operador
          </label>
          <input
            type="password"
            inputMode="numeric"
            maxLength={4}
            placeholder="•••• (1234)"
            value={pin}
            onChange={(e) => onPinChange(e.target.value)}
            className="w-full border-b-2 border-neutral-200 focus:border-black py-2.5 text-lg font-mono tracking-[0.3em] text-black outline-none transition bg-transparent"
          />
        </div>

        <div>
          <div className="flex justify-between text-xs text-neutral-500 mb-1">
            <label>Kilometraje actual</label>
            <span className="font-mono text-neutral-400">
              Previo: {unidad.kilometraje_actual.toLocaleString("es-MX")} km
            </span>
          </div>
          <div className="flex items-center border-b-2 border-neutral-200 focus-within:border-black transition">
            <input
              type="number"
              inputMode="numeric"
              placeholder={String(unidad.kilometraje_actual + 450)}
              value={kilometraje}
              onChange={(e) => onKilometrajeChange(e.target.value)}
              className="w-full py-2.5 text-base font-mono text-black outline-none bg-transparent"
            />
            <span className="text-xs font-mono text-neutral-400 pl-2">km</span>
          </div>
        </div>

        {errorAuth && <p className="text-xs text-[#FF3B30]">{errorAuth}</p>}

        <button
          type="submit"
          className="w-full py-3 bg-[#111111] hover:bg-neutral-800 text-white text-sm font-medium rounded-lg transition"
        >
          Confirmar e iniciar
        </button>
      </form>
    </div>
  );
}
