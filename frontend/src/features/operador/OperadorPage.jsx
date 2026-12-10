import { useState } from "react";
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

function obtenerUnidadInicialDesdeUrl() {
  const params = new URLSearchParams(window.location.search);
  return obtenerUnidadPorId(params.get("unidad"));
}

export default function OperadorPage() {
  const unidades = listarUnidades();

  const [unidadActiva, setUnidadActiva] = useState(obtenerUnidadInicialDesdeUrl);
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

  const abrirUnidad = (id) => {
    setUnidadActiva(obtenerUnidadPorId(id));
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

  const registrarDictamen = (dictamen) => {
    const registro = crearReporte({
      unidad: unidadActiva,
      kilometraje,
      tieneFoto: Boolean(fotoPreview),
      dictamen,
    });
    setResultado({ ...registro, fotoUrl: fotoPreview });
    setPaso(3);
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
        {!unidadActiva && (
          <SelectorUnidadesQr
            unidades={unidades}
            onAbrirUnidad={abrirUnidad}
          />
        )}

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
