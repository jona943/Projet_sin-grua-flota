import { useState, useEffect, useCallback } from "react";
import {
  listarReportes,
  marcarReporteAtendido,
  reiniciarReportesDemo,
} from "../../services/reportesService";
import {
  ordenarPorImpacto,
  filtrarReportes,
  calcularKPIsTaller,
} from "../../domain/riesgoFinanciero";
import ResumenKPIs from "./ResumenKPIs";
import FiltrosCola from "./FiltrosCola";
import ReporteItem from "./ReporteItem";

export default function ColaTallerPage() {
  const [reportes, setReportes] = useState([]);
  const [filtro, setFiltro] = useState("pendientes");
  const [cargando, setCargando] = useState(true);
  const [errorApi, setErrorApi] = useState("");

  const cargarReportes = useCallback(async () => {
    setCargando(true);
    setErrorApi("");
    try {
      const lista = await listarReportes();
      setReportes(lista);
    } catch (err) {
      setErrorApi(err.message || "No se pudieron cargar los reportes.");
    } finally {
      setCargando(false);
    }
  }, []);

  useEffect(() => {
    let activo = true;
    listarReportes()
      .then((lista) => {
        if (activo) setReportes(lista);
      })
      .catch((err) => {
        if (activo) {
          setErrorApi(err.message || "No se pudieron cargar los reportes.");
        }
      })
      .finally(() => {
        if (activo) setCargando(false);
      });

    return () => {
      activo = false;
    };
  }, []);

  const marcarAtendido = async (folio) => {
    setErrorApi("");
    try {
      const actualizado = await marcarReporteAtendido(folio);
      setReportes((prev) =>
        prev.map((r) => (r.folio === folio ? actualizado : r))
      );
    } catch (err) {
      setErrorApi(err.message || "No se pudo actualizar el reporte.");
    }
  };

  const reiniciarDemo = async () => {
    setCargando(true);
    setErrorApi("");
    try {
      const demo = await reiniciarReportesDemo();
      setReportes(demo);
    } catch (err) {
      setErrorApi(err.message || "No se pudieron restablecer los datos demo.");
    } finally {
      setCargando(false);
    }
  };

  const ordenados = ordenarPorImpacto(reportes);
  const visibles = filtrarReportes(ordenados, filtro);
  const { dineroProtegido, riesgoActivo, pendientesCount } =
    calcularKPIsTaller(reportes);

  return (
    <div className="max-w-4xl mx-auto px-5 py-10 space-y-8 text-black antialiased">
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
          type="button"
          onClick={reiniciarDemo}
          className="text-xs text-neutral-400 hover:text-black transition"
        >
          Restablecer datos demo
        </button>
      </div>

      {errorApi && (
        <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 flex items-center justify-between gap-4 text-xs text-[#FF3B30]">
          <span>{errorApi}</span>
          <button
            type="button"
            onClick={cargarReportes}
            className="font-medium underline shrink-0"
          >
            Reintentar
          </button>
        </div>
      )}

      <ResumenKPIs
        dineroProtegido={dineroProtegido}
        riesgoActivo={riesgoActivo}
        pendientesCount={pendientesCount}
      />

      <FiltrosCola filtro={filtro} onCambiarFiltro={setFiltro} />

      {cargando ? (
        <p className="text-sm text-neutral-400 py-8 text-center">
          Cargando cola de taller...
        </p>
      ) : visibles.length === 0 ? (
        <p className="text-sm text-neutral-400 py-8 text-center">
          No hay unidades en esta categoría.
        </p>
      ) : (
        <div className="divide-y divide-neutral-200 border-b border-neutral-200">
          {visibles.map((reporte, index) => (
            <ReporteItem
              key={reporte.folio}
              reporte={reporte}
              index={index}
              onMarcarAtendido={marcarAtendido}
            />
          ))}
        </div>
      )}
    </div>
  );
}
