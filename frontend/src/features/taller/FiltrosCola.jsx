const TABS = [
  { id: "pendientes", label: "Por atender" },
  { id: "criticos", label: "Solo críticos" },
  { id: "atendidos", label: "Atendidos" },
];

export default function FiltrosCola({ filtro, onCambiarFiltro }) {
  return (
    <div className="flex gap-5 border-b border-neutral-200 text-xs font-medium">
      {TABS.map((tab) => (
        <button
          key={tab.id}
          type="button"
          onClick={() => onCambiarFiltro(tab.id)}
          className={`pb-2.5 border-b-2 transition ${
            filtro === tab.id
              ? "border-black text-black"
              : "border-transparent text-neutral-400 hover:text-black"
          }`}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}
