import { useState, useEffect, useCallback } from "react";
import {
  listarUnidades,
  obtenerUnidadPorId,
  validarPinOperador,
} from "../../services/unidadesService";
import { crearReporte } from "../../services/reportesService";
import {
  evaluarTriaje,
  crearDictamenSinNovedad,
  crearDictamenDirecto,
} from "../../domain/triajeEngine";
import SelectorUnidadesQr from "./SelectorUnidadesQr";
import AccesoUnidadForm from "./AccesoUnidadForm";
import TriajeSintomas from "./TriajeSintomas";
import ReporteDirecto from "./ReporteDirecto";
import ResultadoReporte from "./ResultadoReporte";

export default function OperadorPage() {
  const [unidades, setUnidades] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [guardando, setGuardando] = useState(false);
  const [errorApi, setErrorApi] = useState("");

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

  const cargarUnidades = useCallback(async () => {
    setCargando(true);
    setErrorApi("");
    try {
      const lista = await listarUnidades();
      setUnidades(lista);

      const params = new URLSearchParams(window.location.search);
      const idUrl = params.get("unidad");
      if (idUrl) {
        const encontrada = lista.find((u) => u.unidad_id === idUrl) || null;
        if (encontrada) {
          setUnidadActiva(encontrada);
        }
      }
    } catch (err) {
      setErrorApi(err.message || "No se pudieron cargar las unidades.");
    } finally {
      setCargando(false);
    }
  }, []);

  useEffect(() => {
    let activo = true;
    listarUnidades()
      .then((lista) => {
        if (!activo) return;
        setUnidades(lista);
        const params = new URLSearchParams(window.location.search);
        const idUrl = params.get("unidad");
        if (idUrl) {
          const encontrada = lista.find((u) => u.unidad_id === idUrl) || null;
          if (encontrada) {
            setUnidadActiva(encontrada);
          }
        }
      })
      .catch((err) => {
        if (!activo) return;
        setErrorApi(err.message || "No se pudieron cargar las unidades.");
      })
      .finally(() => {
        if (activo) setCargando(false);
      });

    return () => {
      activo = false;
    };
  }, []);

  const abrirUnidad = async (id) => {
    const local = unidades.find((u) => u.unidad_id === id);
    let seleccionada = local || null;

    if (!seleccionada) {
      try {
        seleccionada = await obtenerUnidadPorId(id);
      } catch (err) {
        setErrorApi(err.message || "No se pudo cargar la unidad.");
        return;
      }
    }

    setUnidadActiva(seleccionada);
    setAutenticado(false);
    setPin("");
    setKilometraje("");
    setErrorAuth("");
    setErrorApi("");
    setModoDirecto(false);
    setPaso(1);
    setFotoPreview(null);
    setResultado(null);
  };

  const validarAcceso = (e) => {
    e.preventDefault();
    if (!validarPinOperador(pin)) {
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

  const registrarDictamen = async (dictamen) => {
    if (guardando) return;
    setGuardando(true);
    setErrorApi("");
    try {
      const registro = await crearReporte({
        unidad: unidadActiva,
        kilometraje,
        tieneFoto: Boolean(fotoPreview),
        dictamen,
      });

      const kmNuevo = Number(kilometraje);
      if (kmNuevo > Number(unidadActiva.kilometraje_actual)) {
        setUnidadActiva((prev) =>
          prev ? { ...prev, kilometraje_actual: kmNuevo } : prev
        );
        setUnidades((prev) =>
          prev.map((u) =>
            u.unidad_id === unidadActiva.unidad_id
              ? { ...u, kilometraje_actual: kmNuevo }
              : u
          )
        );
      }

      setResultado({ ...registro, fotoUrl: fotoPreview });
      setPaso(3);
    } catch (err) {
      setErrorApi(err.message || "No se pudo guardar el reporte.");
    } finally {
      setGuardando(false);
    }
  };

  const seleccionarSintoma = (id) => {
    if (id === "ok") {
      registrarDictamen(crearDictamenSinNovedad());
      return;
    }
    setSintoma(id);
    setPaso(2);
  };

  const finalizarTriaje = (momento) => {
    registrarDictamen(evaluarTriaje(sintoma, momento));
  };

  const finalizarDirecto = (falla) => {
    registrarDictamen(crearDictamenDirecto(falla, notaExtra));
  };

  const reiniciarReporte = () => {
    setPaso(1);
    setModoDirecto(false);
    setNotaExtra("");
    setFotoPreview(null);
    setResultado(null);
    setErrorApi("");
  };

  return (
    <div className="min-h-screen bg-white text-black antialiased flex flex-col">
      <header className="sticky top-0 z-10 bg-white/80 backdrop-blur-md border-b border-neutral-200/80">
        <div className="max-w-3xl mx-auto px-5 h-14 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="w-2 h-2 rounded-full bg-black" />
            <span className="font-semibold text-sm tracking-tight text-black">
              SinGrúa
            </span>
          </div>
          {unidadActiva && (
            <button
              type="button"
              onClick={() => setUnidadActiva(null)}
              className="text-xs font-medium text-neutral-500 hover:text-black transition"
            >
              Volver a unidades
            </button>
          )}
        </div>
      </header>

      <main className="flex-1 max-w-3xl w-full mx-auto px-5 py-10">
        {errorApi && (
          <div className="mb-6 rounded-lg border border-red-200 bg-red-50 px-4 py-3 flex items-center justify-between gap-4 text-xs text-[#FF3B30]">
            <span>{errorApi}</span>
            <button
              type="button"
              onClick={cargarUnidades}
              className="font-medium underline shrink-0"
            >
              Reintentar
            </button>
          </div>
        )}

        {!unidadActiva &&
          (cargando ? (
            <p className="text-sm text-neutral-400 py-12 text-center">
              Cargando unidades desde el servidor...
            </p>
          ) : (
            <SelectorUnidadesQr
              unidades={unidades}
              onAbrirUnidad={abrirUnidad}
            />
          ))}

        {unidadActiva && !autenticado && (
          <AccesoUnidadForm
            unidad={unidadActiva}
            pin={pin}
            kilometraje={kilometraje}
            errorAuth={errorAuth}
            onPinChange={setPin}
            onKilometrajeChange={setKilometraje}
            onSubmit={validarAcceso}
          />
        )}

        {unidadActiva && autenticado && (
          <div className="max-w-md mx-auto pt-4 space-y-6">
            <div className="flex items-center justify-between text-xs text-neutral-500 pb-4 border-b border-neutral-200">
              <span className="font-mono text-black">
                {unidadActiva.nombre} ·{" "}
                {Number(kilometraje).toLocaleString("es-MX")} km
              </span>
              <span className="font-mono">{unidadActiva.placas}</span>
            </div>

            {guardando && (
              <p className="text-xs text-neutral-500 text-center">
                Guardando reporte en el servidor...
              </p>
            )}

            {paso === 3 && resultado ? (
              <ResultadoReporte
                resultado={resultado}
                onNuevoReporte={reiniciarReporte}
              />
            ) : modoDirecto ? (
              <ReporteDirecto
                notaExtra={notaExtra}
                fotoPreview={fotoPreview}
                onNotaChange={setNotaExtra}
                onSeleccionarFoto={manejarFoto}
                onQuitarFoto={() => setFotoPreview(null)}
                onSeleccionarFalla={finalizarDirecto}
                onVolverTriaje={() => setModoDirecto(false)}
              />
            ) : (
              <TriajeSintomas
                paso={paso}
                fotoPreview={fotoPreview}
                onSeleccionarSintoma={seleccionarSintoma}
                onFinalizarTriaje={finalizarTriaje}
                onIrModoDirecto={() => setModoDirecto(true)}
                onVolverPaso1={() => setPaso(1)}
                onSeleccionarFoto={manejarFoto}
                onQuitarFoto={() => setFotoPreview(null)}
              />
            )}
          </div>
        )}
      </main>
    </div>
  );
}
