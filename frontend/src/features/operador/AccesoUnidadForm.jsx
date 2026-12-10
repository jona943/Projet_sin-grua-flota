import { useState } from "react";

export default function AccesoUnidadForm({
  unidad,
  pin,
  kilometraje,
  errorAuth,
  onPinChange,
  onKilometrajeChange,
  onSubmit,
}) {
  const [errorLocal, setErrorLocal] = useState("");
  const [ocultarErrorExterno, setOcultarErrorExterno] = useState(false);
  const [verHistorial, setVerHistorial] = useState(false);

  const historial = unidad.historial || [];
  const ultimoHistorial = historial[historial.length - 1] || null;
  const historialOrdenado = [...historial].reverse();

  const manejarPin = (valor) => {
    setErrorLocal("");
    setOcultarErrorExterno(true);
    onPinChange(valor);
  };

  const manejarKilometraje = (valor) => {
    setErrorLocal("");
    setOcultarErrorExterno(true);
    onKilometrajeChange(valor);
  };

  const manejarSubmit = (e) => {
    e.preventDefault();
    setOcultarErrorExterno(false);

    const kmIngresado = Number(kilometraje);
    if (!kilometraje || kmIngresado <= 0) {
      setErrorLocal("Ingresa el kilometraje actual del odómetro.");
      return;
    }

    if (kmIngresado < unidad.kilometraje_actual) {
      setErrorLocal(
        `El kilometraje no puede ser menor al último registrado (${unidad.kilometraje_actual.toLocaleString("es-MX")} km).`
      );
      return;
    }

    setErrorLocal("");
    onSubmit(e);
  };

  const mensajeError = errorLocal || (!ocultarErrorExterno ? errorAuth : "");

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
                : unidad.estado === "en_riesgo"
                  ? "text-[#CC7700] uppercase"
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

      {/* Último servicio y botón desplegable para historial completo */}
      {ultimoHistorial && (
        <div className="space-y-3">
          <div className="border-l-2 border-neutral-300 pl-3.5 py-0.5 space-y-1">
            <p className="text-[11px] font-mono text-neutral-400">
              Último servicio ({ultimoHistorial.fecha} · {ultimoHistorial.taller})
            </p>
            <p className="text-xs text-neutral-700 leading-relaxed">
              {ultimoHistorial.notas}
            </p>
          </div>

          {historial.length > 1 && (
            <div>
              <button
                type="button"
                onClick={() => setVerHistorial((prev) => !prev)}
                className="text-xs font-medium text-neutral-600 hover:text-black underline transition"
              >
                {verHistorial
                  ? "Ocultar historial completo"
                  : `Ver historial completo (${historial.length} registros)`}
              </button>

              {verHistorial && (
                <div className="mt-3 border border-neutral-200 rounded-xl divide-y divide-neutral-200 max-h-60 overflow-y-auto bg-[#FAFAFA]">
                  {historialOrdenado.map((item) => (
                    <div key={item.id} className="p-3.5 space-y-1 text-xs">
                      <div className="flex justify-between font-mono text-[11px] text-neutral-500">
                        <span>{item.fecha} · {item.tipo}</span>
                        <span>{item.kilometraje_servicio.toLocaleString("es-MX")} km</span>
                      </div>
                      <p className="font-medium text-black">
                        {item.servicios?.join(", ")}
                      </p>
                      <p className="text-neutral-600 leading-relaxed">{item.notas}</p>
                      <div className="flex justify-between text-[11px] text-neutral-400 pt-1">
                        <span>{item.taller}</span>
                        <span className="font-mono text-black">
                          ${item.costo_mxn?.toLocaleString("es-MX")} MXN
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      )}

      <form onSubmit={manejarSubmit} className="space-y-5">
        <div>
          <label className="block text-xs text-neutral-500 mb-1">
            PIN de operador
          </label>
          <input
            type="password"
            inputMode="numeric"
            maxLength={4}
            placeholder="••••"
            value={pin}
            onChange={(e) => manejarPin(e.target.value)}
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
              onChange={(e) => manejarKilometraje(e.target.value)}
              className="w-full py-2.5 text-base font-mono text-black outline-none bg-transparent"
            />
            <span className="text-xs font-mono text-neutral-400 pl-2">km</span>
          </div>
        </div>

        {mensajeError && <p className="text-xs text-[#FF3B30]">{mensajeError}</p>}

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
