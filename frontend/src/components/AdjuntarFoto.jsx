export default function AdjuntarFoto({
  fotoPreview,
  onSeleccionarFoto,
  onQuitarFoto,
  className = "",
}) {
  return (
    <div className={`flex items-center justify-between ${className}`.trim()}>
      <label className="text-xs font-medium text-black border border-neutral-300 hover:border-black px-3 py-1.5 rounded-lg cursor-pointer transition">
        {fotoPreview ? "Cambiar fotografía" : "Adjuntar foto (opcional)"}
        <input
          type="file"
          accept="image/*"
          capture="environment"
          onChange={onSeleccionarFoto}
          className="hidden"
        />
      </label>

      {fotoPreview && (
        <div className="flex items-center gap-2">
          <img
            src={fotoPreview}
            alt="Vista previa"
            className="w-8 h-8 rounded object-cover border"
          />
          <button
            type="button"
            onClick={onQuitarFoto}
            className="text-xs text-neutral-400 hover:text-black"
          >
            Quitar
          </button>
        </div>
      )}
    </div>
  );
}
