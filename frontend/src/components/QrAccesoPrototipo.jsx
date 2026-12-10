import { useState, useEffect } from "react";

const UNIDADES = {
  "U-104": {
    id: "U-104",
    modelo: "Kenworth T370",
    placas: "LF-4829-A",
    operador: "Carlos Méndez",
    ultimoServicio: "11,400 km",
    paroDiario: 8500,
  },
  "U-208": {
    id: "U-208",
    modelo: "Isuzu ELF 400",
    placas: "HG-9031-B",
    operador: "Luis Ramírez",
    ultimoServicio: "6,200 km",
    paroDiario: 4200,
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
  const [errorPin, setErrorPin] = useState("");

  const [modoDirecto, setModoDirecto] = useState(false);
  const [paso, setPaso] = useState(1);
  const [sintoma, setSintoma] = useState("");
  const [notaExtra, setNotaExtra] = useState("");
  const [resultado, setResultado] = useState(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const id = params.get("unidad");
    if (id && UNIDADES[id]) setUnidadActiva(UNIDADES[id]);
  }, []);

  const abrirUnidad = (id) => {
    setUnidadActiva(UNIDADES[id]);
    setAutenticado(false);
    setPin("");
    setErrorPin("");
    setModoDirecto(false);
    setPaso(1);
    setResultado(null);
  };

  const validarPin = (e) => {
    e.preventDefault();
    if (pin === "1234") {
      setAutenticado(true);
      setErrorPin("");
    } else {
      setErrorPin("PIN incorrecto (demo: 1234)");
    }
  };

  const seleccionarSintoma = (id) => {
    if (id === "ok") {
      setResultado({
        diagnostico: "Sin novedades reportadas en inspección",
        riesgo: "VERDE",
        hoy: 0,
        ignorar: 0,
        msg: "Unidad lista para operar. Puedes iniciar o continuar tu ruta.",
      });
      setPaso(3);
      return;
    }
    setSintoma(id);
    setPaso(2);
  };

  const finalizarTriaje = (momento) => {
    setResultado(evaluarTriaje(sintoma, momento));
    setPaso(3);
  };

  const finalizarDirecto = (falla) => {
    setResultado({
      diagnostico: falla.label + (notaExtra ? ` · ${notaExtra}` : ""),
      riesgo: falla.riesgo,
      hoy: falla.hoy,
      ignorar: falla.ignorar,
      msg: falla.msg,
    });
    setPaso(3);
  };

  const estiloActual = resultado ? ESTILOS_RIESGO[resultado.riesgo] : null;

  return (
    <div className="min-h-screen bg-white text-black antialiased flex flex-col">
      {/* Barra superior */}
      <header className="sticky top-0 z-10 bg-white/80 backdrop-blur-md border-b border-neutral-200/80">
        <div className="max-w-3xl mx-auto px-5 h-14 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="w-2 h-2 rounded-full bg-black" />
            <span className="font-semibold text-sm tracking-tight text-black">Traxión</span>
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
                const urlQr = `${window.location.origin}/?unidad=${u.id}`;
                return (
                  <div
                    key={u.id}
                    className="rounded-2xl border border-neutral-200 overflow-hidden flex flex-col justify-between"
                  >
                    <div className="bg-[#111113] text-white p-5 flex justify-between items-start">
                      <div>
                        <p className="font-mono text-xs text-neutral-400">{u.id}</p>
                        <h2 className="font-medium text-base mt-0.5 text-white">{u.modelo}</h2>
                      </div>
                      <span className="font-mono text-xs text-neutral-400">{u.placas}</span>
                    </div>

                    <div className="p-6 flex flex-col items-center gap-5 bg-white">
                      <img
                        src={`https://api.qrserver.com/v1/create-qr-code/?size=160x160&data=${encodeURIComponent(urlQr)}`}
                        alt={`QR ${u.id}`}
                        className="w-36 h-36"
                      />
                      <button
                        onClick={() => abrirUnidad(u.id)}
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

        {/* V1: AUTENTICACIÓN LIMPIA */}
        {unidadActiva && !autenticado && (
          <div className="max-w-sm mx-auto pt-8 space-y-8">
            <div className="space-y-1">
              <p className="font-mono text-xs text-neutral-500">{unidadActiva.id} · {unidadActiva.placas}</p>
              <h1 className="text-2xl font-semibold tracking-tight text-black">{unidadActiva.modelo}</h1>
              <p className="text-sm text-neutral-500">
                Operador asignado: {unidadActiva.operador}
              </p>
            </div>

            <form onSubmit={validarPin} className="space-y-4">
              <div>
                <input
                  type="password"
                  inputMode="numeric"
                  maxLength={4}
                  placeholder="PIN de acceso (1234)"
                  value={pin}
                  onChange={(e) => setPin(e.target.value)}
                  className="w-full border-b-2 border-neutral-200 focus:border-black py-3 text-lg font-mono tracking-[0.3em] text-black outline-none transition bg-transparent"
                />
                {errorPin && <p className="text-xs text-[#FF3B30] mt-2">{errorPin}</p>}
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-[#111111] hover:bg-neutral-800 text-white text-sm font-medium rounded-lg transition"
              >
                Confirmar identidad
              </button>
            </form>
          </div>
        )}

        {/* V2 Y 3: TRIAJE - REPORTE DIRECTO - RESULTADO */}
        {unidadActiva && autenticado && (
          <div className="max-w-md mx-auto pt-4 space-y-6">
            <div className="flex items-center justify-between text-xs text-neutral-500 pb-4 border-b border-neutral-200">
              <span className="font-mono text-black">{unidadActiva.id}</span>
              <span>{unidadActiva.operador}</span>
            </div>

            {paso === 3 && resultado && estiloActual ? (
              <div className="space-y-6">
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-xs font-medium">
                    <span className={`w-2 h-2 rounded-full ${estiloActual.punto}`} />
                    <span className={estiloActual.texto}>{estiloActual.etiqueta}</span>
                  </div>
                  <h2 className={`text-2xl font-semibold tracking-tight leading-snug ${estiloActual.texto}`}>
                    {resultado.msg}
                  </h2>
                </div>

                <div className="border-t border-b border-neutral-200 divide-y divide-neutral-200 text-sm">
                  <div className="py-3.5 flex justify-between gap-4">
                    <span className="text-neutral-500">Diagnóstico</span>
                    <span className="font-medium text-right text-black">{resultado.diagnostico}</span>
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

                <button
                  onClick={() => { setPaso(1); setModoDirecto(false); setResultado(null); }}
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
