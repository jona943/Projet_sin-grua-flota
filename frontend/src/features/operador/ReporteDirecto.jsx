import AdjuntarFoto from "../../components/AdjuntarFoto";
import { FALLAS_DIRECTAS } from "../../data/triajeCatalogo";

export default function ReporteDirecto({
  notaExtra,
  fotoPreview,
  onNotaChange,
  onSeleccionarFoto,
  onQuitarFoto,
  onSeleccionarFalla,
  onVolverTriaje,
}) {
  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-xl font-semibold tracking-tight text-black">
          Reporte directo
        </h2>
        <p className="text-sm text-neutral-500 mt-0.5">
          Selecciona la falla identificada.
        </p>
      </div>

      <input
        type="text"
        placeholder="Ubicación o detalle opcional"
        value={notaExtra}
        onChange={(e) => onNotaChange(e.target.value)}
        className="w-full border-b border-neutral-300 focus:border-black py-2 text-sm text-black outline-none transition bg-transparent"
      />

      <AdjuntarFoto
        fotoPreview={fotoPreview}
        onSeleccionarFoto={onSeleccionarFoto}
        onQuitarFoto={onQuitarFoto}
        className="pt-1"
      />

      <div className="divide-y divide-neutral-200 border-t border-b border-neutral-200">
        {FALLAS_DIRECTAS.map((f) => (
          <button
            key={f.id}
            type="button"
            onClick={() => onSeleccionarFalla(f)}
            className="w-full py-4 flex items-center justify-between text-left hover:opacity-70 transition"
          >
            <span className="text-sm font-medium text-black">{f.label}</span>
            <span className="text-neutral-400 text-sm">→</span>
          </button>
        ))}
      </div>

      <button
        type="button"
        onClick={onVolverTriaje}
        className="text-xs text-neutral-500 hover:text-black transition"
      >
        ← Volver al triaje por síntomas
      </button>
    </div>
  );
}
