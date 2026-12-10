import AdjuntarFoto from "../../components/AdjuntarFoto";
import { SINTOMAS, MOMENTOS } from "../../data/triajeCatalogo";

export default function TriajeSintomas({
  paso,
  fotoPreview,
  onSeleccionarSintoma,
  onFinalizarTriaje,
  onIrModoDirecto,
  onVolverPaso1,
  onSeleccionarFoto,
  onQuitarFoto,
}) {
  if (paso === 1) {
    return (
      <div className="space-y-5">
        <div>
          <p className="font-mono text-xs text-neutral-400">01 / 02</p>
          <h2 className="text-xl font-semibold tracking-tight mt-1 text-black">
            ¿Qué percibes en la unidad?
          </h2>
        </div>

        <div className="divide-y divide-neutral-200 border-t border-b border-neutral-200">
          {SINTOMAS.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => onSeleccionarSintoma(s.id)}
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
          type="button"
          onClick={onIrModoDirecto}
          className="text-xs text-neutral-500 hover:text-black transition"
        >
          Ya conozco la falla exacta →
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <div>
        <p className="font-mono text-xs text-neutral-400">02 / 02</p>
        <h2 className="text-xl font-semibold tracking-tight mt-1 text-black">
          ¿Cuándo ocurre?
        </h2>
      </div>

      <AdjuntarFoto
        fotoPreview={fotoPreview}
        onSeleccionarFoto={onSeleccionarFoto}
        onQuitarFoto={onQuitarFoto}
      />

      <div className="divide-y divide-neutral-200 border-t border-b border-neutral-200">
        {MOMENTOS.map((m) => (
          <button
            key={m}
            type="button"
            onClick={() => onFinalizarTriaje(m)}
            className="w-full py-4 flex items-center justify-between text-left hover:opacity-70 transition"
          >
            <span className="text-sm font-medium text-black">{m}</span>
            <span className="text-neutral-400 text-sm">→</span>
          </button>
        ))}
      </div>

      <button
        type="button"
        onClick={onVolverPaso1}
        className="text-xs text-neutral-500 hover:text-black transition"
      >
        ← Cambiar síntoma
      </button>
    </div>
  );
}
