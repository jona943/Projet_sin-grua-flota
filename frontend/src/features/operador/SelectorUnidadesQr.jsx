export default function SelectorUnidadesQr({ unidades, onAbrirUnidad }) {
  return (
    <div className="space-y-8">
      <div className="space-y-1">
        <h1 className="text-2xl font-semibold tracking-tight text-black">
          Acceso por unidad
        </h1>
        <p className="text-sm text-neutral-500">
          Escanea el código de la unidad o ábrela directamente para iniciar el
          diagnóstico.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 gap-6">
        {unidades.map((u) => {
          const urlQr = `${window.location.origin}/?unidad=${u.unidad_id}`;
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
                <span className="font-mono text-xs text-neutral-400">
                  {u.placas}
                </span>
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
    </div>
  );
}
