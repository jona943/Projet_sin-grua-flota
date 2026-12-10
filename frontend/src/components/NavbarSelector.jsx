export default function NavbarSelector({ vista, onCambiarVista }) {
  return (
    <div className="bg-[#F5F5F7] border-b border-neutral-200 px-4 py-2 flex justify-center gap-2">
      <button
        type="button"
        onClick={() => onCambiarVista("operador")}
        className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition ${
          vista === "operador"
            ? "bg-white text-black shadow-sm"
            : "text-neutral-500 hover:text-black"
        }`}
      >
        Operador (QR)
      </button>
      <button
        type="button"
        onClick={() => onCambiarVista("taller")}
        className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition ${
          vista === "taller"
            ? "bg-white text-black shadow-sm"
            : "text-neutral-500 hover:text-black"
        }`}
      >
        Encargado (Cola de Taller)
      </button>
    </div>
  );
}
