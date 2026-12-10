import { useState, useEffect } from "react";

const UNIDADES = {
  "camion-28": {
    unidad_id: "camion-28",
    nombre: "Camión 28",
    placas: "TX-128-D",
    modelo: "Volvo VNL 760",
    anio: 2019,
    kilometraje_actual: 371400,
    estado: "critico",
    costo_parada_diario_mxn: 20500,
    historial: [
      {
        id: "camion-28-mnt-04",
        fecha: "2026-05-14",
        kilometraje_servicio: 349200,
        tipo: "correctivo",
        servicios: ["Cambio de baterías", "Limpieza de terminales", "Reemplazo de relevador de arranque"],
        costo_mxn: 8750,
        taller: "Centro de Servicio Bajío",
        tecnico: "Miguel Ángel Torres",
        notas: "ALERTA: Patinaje intermitente en transmisión y testigo de motor activo; riesgo elevado de quedar varado con carga.",
        proximo_servicio_fecha: "2026-08-12",
        proximo_servicio_km: 364200,
      },
    ],
  },
  "camion-01": {
    unidad_id: "camion-01",
    nombre: "Camión 01",
    placas: "TX-101-A",
    modelo: "Kenworth T680",
    anio: 2021,
    kilometraje_actual: 184200,
    estado: "optimo",
    costo_parada_diario_mxn: 16800,
    historial: [
      {
        id: "camion-01-mnt-03",
        fecha: "2026-04-20",
        kilometraje_servicio: 175000,
        tipo: "preventivo",
        servicios: ["Cambio de aceite", "Cambio de filtros", "Inspección de frenos"],
        costo_mxn: 4800,
        taller: "Taller Central Norte",
        tecnico: "Luis Hernández",
        notas: "Unidad en condiciones normales. Próximo servicio programado a los 190,000 km.",
        proximo_servicio_fecha: "2026-07-20",
        proximo_servicio_km: 190000,
      },
    ],
  },
};

const SINTOMAS = [
  { id: "ok", label: "Sin fallas aparentes", desc: "Unidad en condiciones normales de operación" },
  { id: "ruido", label: "Ruido inusual", desc: "Golpeteo, chillido o zumbido" },
  { id: "vibracion", label: "Vibración", desc: "Volante, pedales o cabina" },
  { id: "fuga", label: "Fuga u olor", desc: "Líquidos visibles o aroma a quemado" },
  { id: "testigo", label: "Testigo en tablero", desc: "Luz de advertencia activa" },
  { id: "potencia", label: "Pérdida de fuerza", desc: "Respuesta lenta o jaloneos" },
];

const MOMENTOS = ["Al frenar", "Al acelerar", "Al girar", "De forma continua"];

const FALLAS_DIRECTAS = [
  { id: "llanta", label: "Neumático dañado o bajo", riesgo: "ROJO", hoy: 1200, ignorar: 18000, msg: "Detén la unidad de inmediato. No circules con el neumático comprometido." },
  { id: "bateria", label: "Sistema eléctrico / Batería", riesgo: "AMBAR", hoy: 2800, ignorar: 9500, msg: "Evita apagar el motor en ruta y pasa a revisión al concluir." },
  { id: "manguera", label: "Manguera o conducto roto", riesgo: "ROJO", hoy: 1600, ignorar: 32000, msg: "Detén la unidad en un punto seguro para evitar daño térmico." },
  { id: "banda", label: "Banda de accesorios", riesgo: "ROJO", hoy: 1400, ignorar: 24000, msg: "Suspende el trayecto; riesgo de pérdida de asistencia o carga." },
];

const ESTILOS_RIESGO = {
  ROJO: {
    punto: "bg-[#FF3B30]",
    texto: "text-[#FF3B30]",
    etiqueta: "Detener unidad",
  },
  AMBAR: {
    punto: "bg-[#FF9500]",
    texto: "text-[#CC7700]",
    etiqueta: "Revisión al terminar ruta",
  },
  VERDE: {
    punto: "bg-[#34C759]",
    texto: "text-[#248A3D]",
    etiqueta: "Unidad en orden",
  },
};

function evaluarTriaje(sintoma, momento) {
  if ((sintoma === "vibracion" || sintoma === "ruido") && momento === "Al frenar") {
    return {
      diagnostico: "Desgaste crítico en balatas o discos",
      riesgo: "ROJO",
      hoy: 2400,
      ignorar: 26000,
      msg: "Detén la unidad en lugar seguro. No continúes la ruta.",
    };
  }
  if (sintoma === "fuga" || sintoma === "testigo") {
    return {
      diagnostico: "Posible fuga de fluido o alerta de motor",
      riesgo: "ROJO",
      hoy: 1900,
      ignorar: 29000,
      msg: "Detén la unidad y verifica niveles antes de operar.",
    };
  }
  return {
    diagnostico: "Anomalía mecánica detectada en ruta",
    riesgo: "AMBAR",
    hoy: 1500,
    ignorar: 14000,
    msg: "Concluye la entrega actual y acude a taller hoy.",
  };
}

export default function QrAccesoPrototipo() {
  const [unidadActiva, setUnidadActiva] = useState(null);
  const [autenticado, setAutenticado] = useState(false);
  const [pin, setPin] = useState("");
  const [kilometraje, setKilometraje] = useState("");
  const [errorAuth, setErrorAuth] = useState("");

  const [modoDirecto, setModoDirecto] = useState(false);
  const [paso, setPaso] = useState(1);
  const [sintoma, setSintoma] = useState("");
  const [notaExtra, setNotaExtra] = useState("");
  const [fotoPreview, setFotoPreview] = useState(null);
  const [resultado, setResultado] = useState(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const id = params.get("unidad");
    if (id && UNIDADES[id]) {
      setUnidadActiva(UNIDADES[id]);
    }
  }, []);

  const abrirUnidad = (id) => {
    setUnidadActiva(UNIDADES[id]);
    setAutenticado(false);
    setPin("");
    setKilometraje("");
    setErrorAuth("");
    setModoDirecto(false);
    setPaso(1);
    setFotoPreview(null);
    setResultado(null);
  };

  const validarAcceso = (e) => {
    e.preventDefault();
    if (pin !== "1234") {
      setErrorAuth("PIN incorrecto (demo: 1234)");
      return;
    }
    if (!kilometraje || Number(kilometraje) <= 0) {
      setErrorAuth("Ingresa el kilometraje actual del odómetro.");
      return;
    }
    setAutenticado(true);
    setErrorAuth("");
  };

  const manejarFoto = (e) => {
    const archivo = e.target.files?.[0];
    if (!archivo) return;
    setFotoPreview(URL.createObjectURL(archivo));
  };

  const guardarReporte = (datos) => {
    const folio = `SG-${Math.floor(1000 + Math.random() * 9000)}`;
    const registro = {
      folio,
      unidad_id: unidadActiva.unidad_id,
      nombre: unidadActiva.nombre,
      placas: unidadActiva.placas,
      modelo: unidadActiva.modelo,
      kilometraje_actual: Number(kilometraje),
      costo_parada_diario_mxn: unidadActiva.costo_parada_diario_mxn,
      tieneFoto: Boolean(fotoPreview),
      fecha: new Date().toISOString(),
      ...datos,
    };

    try {
      const previos = JSON.parse(localStorage.getItem("singrua_reportes") || "[]");
      localStorage.setItem("singrua_reportes", JSON.stringify([registro, ...previos]));
    } catch (err) {
      console.error("No se pudo guardar en localStorage:", err);
    }

    setResultado({ ...registro, fotoUrl: fotoPreview });
    setPaso(3);
  };

  const seleccionarSintoma = (id) => {
    if (id === "ok") {
      guardarReporte({
        diagnostico: "Sin novedades reportadas en inspección",
        riesgo: "VERDE",
        hoy: 0,
        ignorar: 0,
        msg: "Unidad lista para operar. Puedes iniciar o continuar tu ruta.",
      });
      return;
    }
    setSintoma(id);
    setPaso(2);
  };

  const finalizarTriaje = (momento) => {
    guardarReporte(evaluarTriaje(sintoma, momento));
  };

  const finalizarDirecto = (falla) => {
    guardarReporte({
      diagnostico: falla.label + (notaExtra ? ` · ${notaExtra}` : ""),
      riesgo: falla.riesgo,
      hoy: falla.hoy,
      ignorar: falla.ignorar,
      msg: falla.msg,
    });
  };

  const reiniciarReporte = () => {
    setPaso(1);
    setModoDirecto(false);
    setNotaExtra("");
    setFotoPreview(null);
    setResultado(null);
  };

  const ultimoHistorial = unidadActiva?.historial?.[unidadActiva.historial.length - 1] || null;
  const estiloActual = resultado ? ESTILOS_RIESGO[resultado.riesgo] : null;

  return (
    <div className="min-h-screen bg-white text-black antialiased flex flex-col">
      {/* Barra superior */}
      <header className="sticky top-0 z-10 bg-white/80 backdrop-blur-md border-b border-neutral-200/80">
        <div className="max-w-3xl mx-auto px-5 h-14 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="w-2 h-2 rounded-full bg-black" />
            <span className="font-semibold text-sm tracking-tight text-black">SinGrúa</span>
          </div>
          {unidadActiva && (
            <button
              onClick={() => setUnidadActiva(null)}
              className="text-xs font-medium text-neutral-500 hover:text-black transition"
            >
              Volver a unidades
            </button>
          )}
        </div>
      </header>

      <main className="flex-1 max-w-3xl w-full mx-auto px-5 py-10">
        {/* V0: PASE QR */}
        {!unidadActiva && (
          <div className="space-y-8">
            <div className="space-y-1">
              <h1 className="text-2xl font-semibold tracking-tight text-black">Acceso por unidad</h1>
              <p className="text-sm text-neutral-500">
                Escanea el código de la unidad o ábrela directamente para iniciar el diagnóstico.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-6">
              {Object.values(UNIDADES).map((u) => {
                const urlQr = `${window.location.origin}/?unidad=${u.unidad_id}`;
                return (
                  <div
                    key={u.unidad_id}
                    className="rounded-2xl border border-neutral-200 overflow-hidden flex flex-col justify-between"
                  >
                    <div className="bg-[#111113] text-white p-5 flex justify-between items-start">
                      <div>
                        <p className="font-mono text-xs text-neutral-400">{u.nombre} · {u.anio}</p>
                        <h2 className="font-medium text-base mt-0.5 text-white">{u.modelo}</h2>
                      </div>
                      <span className="font-mono text-xs text-neutral-400">{u.placas}</span>
                    </div>

                    <div className="p-6 flex flex-col items-center gap-5 bg-white">
                      <img
                        src={`https://api.qrserver.com/v1/create-qr-code/?size=160x160&data=${encodeURIComponent(urlQr)}`}
                        alt={`QR ${u.unidad_id}`}
                        className="w-36 h-36"
                      />
                      <button
                        onClick={() => abrirUnidad(u.unidad_id)}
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
        )}

        {/* V1: AUTENTICACIÓN + ÚLTIMA NOTA DEL HISTORIAL + KILOMETRAJE */}
        {unidadActiva && !autenticado && (
          <div className="max-w-sm mx-auto pt-6 space-y-7">
            <div className="space-y-1">
              <div className="flex items-center justify-between font-mono text-xs text-neutral-500">
                <span>{unidadActiva.unidad_id} · {unidadActiva.placas}</span>
                <span className={unidadActiva.estado === "critico" ? "text-[#FF3B30] uppercase" : "text-[#248A3D] uppercase"}>
                  {unidadActiva.estado}
                </span>
              </div>
              <h1 className="text-2xl font-semibold tracking-tight text-black">
                {unidadActiva.nombre} — {unidadActiva.modelo}
              </h1>
              <p className="text-xs text-neutral-500">
                Año {unidadActiva.anio} · Paro diario: ${unidadActiva.costo_parada_diario_mxn.toLocaleString("es-MX")} MXN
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

            <form onSubmit={validarAcceso} className="space-y-5">
              <div>
                <label className="block text-xs text-neutral-500 mb-1">PIN de operador</label>
                <input
                  type="password"
                  inputMode="numeric"
                  maxLength={4}
                  placeholder="•••• (1234)"
                  value={pin}
                  onChange={(e) => setPin(e.target.value)}
                  className="w-full border-b-2 border-neutral-200 focus:border-black py-2.5 text-lg font-mono tracking-[0.3em] text-black outline-none transition bg-transparent"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs text-neutral-500 mb-1">
                  <label>Kilometraje actual</label>
                  <span className="font-mono text-neutral-400">
                    Previo: {unidadActiva.kilometraje_actual.toLocaleString("es-MX")} km
                  </span>
                </div>
                <div className="flex items-center border-b-2 border-neutral-200 focus-within:border-black transition">
                  <input
                    type="number"
                    inputMode="numeric"
                    placeholder={String(unidadActiva.kilometraje_actual + 450)}
                    value={kilometraje}
                    onChange={(e) => setKilometraje(e.target.value)}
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
        )}

        {/* V2 Y 3: TRIAJE - REPORTE DIRECTO - RESULTADO */}
        {unidadActiva && autenticado && (
          <div className="max-w-md mx-auto pt-4 space-y-6">
            <div className="flex items-center justify-between text-xs text-neutral-500 pb-4 border-b border-neutral-200">
              <span className="font-mono text-black">
                {unidadActiva.nombre} · {Number(kilometraje).toLocaleString("es-MX")} km
              </span>
              <span className="font-mono">{unidadActiva.placas}</span>
            </div>

            {paso === 3 && resultado && estiloActual ? (
              <div className="space-y-6">
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs font-medium">
                    <div className="flex items-center gap-2">
                      <span className={`w-2 h-2 rounded-full ${estiloActual.punto}`} />
                      <span className={estiloActual.texto}>{estiloActual.etiqueta}</span>
                    </div>
                    <span className="font-mono text-neutral-500">Folio #{resultado.folio}</span>
                  </div>
                  <h2 className={`text-2xl font-semibold tracking-tight leading-snug ${estiloActual.texto}`}>
                    {resultado.msg}
                  </h2>
                </div>

                {resultado.fotoUrl && (
                  <div className="rounded-xl overflow-hidden border border-neutral-200">
                    <img src={resultado.fotoUrl} alt="Evidencia" className="w-full h-40 object-cover" />
                  </div>
                )}

                <div className="border-t border-b border-neutral-200 divide-y divide-neutral-200 text-sm">
                  <div className="py-3.5 flex justify-between gap-4">
                    <span className="text-neutral-500">Diagnóstico</span>
                    <span className="font-medium text-right text-black">{resultado.diagnostico}</span>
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
                    <span className={`font-mono font-medium ${resultado.riesgo === "VERDE" ? "text-[#248A3D]" : "text-[#FF3B30]"}`}>
                      ${resultado.ignorar.toLocaleString("es-MX")}
                    </span>
                  </div>
                </div>

                <p className="text-xs text-center text-neutral-400">
                  Reporte guardado en el sistema para priorización de taller
                </p>

                <button
                  onClick={reiniciarReporte}
                  className="w-full py-3 bg-[#111111] hover:bg-neutral-800 text-white text-sm font-medium rounded-lg transition"
                >
                  Nuevo reporte
                </button>
              </div>
            ) : modoDirecto ? (
              <div className="space-y-5">
                <div>
                  <h2 className="text-xl font-semibold tracking-tight text-black">Reporte directo</h2>
                  <p className="text-sm text-neutral-500 mt-0.5">Selecciona la falla identificada.</p>
                </div>

                <input
                  type="text"
                  placeholder="Ubicación o detalle opcional"
                  value={notaExtra}
                  onChange={(e) => setNotaExtra(e.target.value)}
                  className="w-full border-b border-neutral-300 focus:border-black py-2 text-sm text-black outline-none transition bg-transparent"
                />

                <div className="flex items-center justify-between pt-1">
                  <label className="text-xs font-medium text-black border border-neutral-300 hover:border-black px-3 py-1.5 rounded-lg cursor-pointer transition">
                    {fotoPreview ? "Cambiar fotografía" : "Adjuntar foto (opcional)"}
                    <input
                      type="file"
                      accept="image/*"
                      capture="environment"
                      onChange={manejarFoto}
                      className="hidden"
                    />
                  </label>
                  {fotoPreview && (
                    <div className="flex items-center gap-2">
                      <img src={fotoPreview} alt="Vista previa" className="w-8 h-8 rounded object-cover border" />
                      <button onClick={() => setFotoPreview(null)} className="text-xs text-neutral-400 hover:text-black">
                        Quitar
                      </button>
                    </div>
                  )}
                </div>

                <div className="divide-y divide-neutral-200 border-t border-b border-neutral-200">
                  {FALLAS_DIRECTAS.map((f) => (
                    <button
                      key={f.id}
                      onClick={() => finalizarDirecto(f)}
                      className="w-full py-4 flex items-center justify-between text-left hover:opacity-70 transition"
                    >
                      <span className="text-sm font-medium text-black">{f.label}</span>
                      <span className="text-neutral-400 text-sm">→</span>
                    </button>
                  ))}
                </div>

                <button
                  onClick={() => setModoDirecto(false)}
                  className="text-xs text-neutral-500 hover:text-black transition"
                >
                  ← Volver al triaje por síntomas
                </button>
              </div>
            ) : paso === 1 ? (
              <div className="space-y-5">
                <div>
                  <p className="font-mono text-xs text-neutral-400">01 / 02</p>
                  <h2 className="text-xl font-semibold tracking-tight mt-1 text-black">¿Qué percibes en la unidad?</h2>
                </div>

                <div className="divide-y divide-neutral-200 border-t border-b border-neutral-200">
                  {SINTOMAS.map((s) => (
                    <button
                      key={s.id}
                      onClick={() => seleccionarSintoma(s.id)}
                      className="w-full py-4 flex items-center justify-between text-left hover:opacity-70 transition"
                    >
                      <div>
                        <p className="text-sm font-medium text-black">{s.label}</p>
                        <p className="text-xs text-neutral-500 mt-0.5">{s.desc}</p>
                      </div>
                      <span className="text-neutral-400 text-sm">→</span>
                    </button>
                  ))}
                </div>

                <button
                  onClick={() => setModoDirecto(true)}
                  className="text-xs text-neutral-500 hover:text-black transition"
                >
                  Ya conozco la falla exacta →
                </button>
              </div>
            ) : (
              <div className="space-y-5">
                <div>
                  <p className="font-mono text-xs text-neutral-400">02 / 02</p>
                  <h2 className="text-xl font-semibold tracking-tight mt-1 text-black">¿Cuándo ocurre?</h2>
                </div>

                <div className="flex items-center justify-between">
                  <label className="text-xs font-medium text-black border border-neutral-300 hover:border-black px-3 py-1.5 rounded-lg cursor-pointer transition">
                    {fotoPreview ? "Cambiar fotografía" : "Adjuntar foto (opcional)"}
                    <input
                      type="file"
                      accept="image/*"
                      capture="environment"
                      onChange={manejarFoto}
                      className="hidden"
                    />
                  </label>
                  {fotoPreview && (
                    <div className="flex items-center gap-2">
                      <img src={fotoPreview} alt="Vista previa" className="w-8 h-8 rounded object-cover border" />
                      <button onClick={() => setFotoPreview(null)} className="text-xs text-neutral-400 hover:text-black">
                        Quitar
                      </button>
                    </div>
                  )}
                </div>

                <div className="divide-y divide-neutral-200 border-t border-b border-neutral-200">
                  {MOMENTOS.map((m) => (
                    <button
                      key={m}
                      onClick={() => finalizarTriaje(m)}
                      className="w-full py-4 flex items-center justify-between text-left hover:opacity-70 transition"
                    >
                      <span className="text-sm font-medium text-black">{m}</span>
                      <span className="text-neutral-400 text-sm">→</span>
                    </button>
                  ))}
                </div>

                <button
                  onClick={() => setPaso(1)}
                  className="text-xs text-neutral-500 hover:text-black transition"
                >
                  ← Cambiar síntoma
                </button>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
