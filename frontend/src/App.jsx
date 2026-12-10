import { useState } from "react";
import QrAccesoPrototipo from "./components/QrAccesoPrototipo";
import ColaTaller from "./components/ColaTaller";

export default function App() {
  const [vista, setVista] = useState("operador");

  return (
    <div className="min-h-screen bg-white text-black antialiased">
      {/* Selector*/}
      <div className="bg-[#F5F5F7] border-b border-neutral-200 px-4 py-2 flex justify-center gap-2">
        <button
          onClick={() => setVista("operador")}
          className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition ${
            vista === "operador"
              ? "bg-white text-black shadow-sm"
              : "text-neutral-500 hover:text-black"
          }`}
        >
          Operador (QR)
        </button>
        <button
          onClick={() => setVista("taller")}
          className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition ${
            vista === "taller"
              ? "bg-white text-black shadow-sm"
              : "text-neutral-500 hover:text-black"
          }`}
        >
          Encargado (Cola de Taller)
        </button>
      </div>

      {vista === "operador" ? <QrAccesoPrototipo /> : <ColaTaller />}
    </div>
  );
}
