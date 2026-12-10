import { useState } from "react";
import NavbarSelector from "./components/NavbarSelector";
import OperadorPage from "./features/operador/OperadorPage";
import ColaTallerPage from "./features/taller/ColaTallerPage";

export default function App() {
  const [vista, setVista] = useState("operador");

  return (
    <div className="min-h-screen bg-white text-black antialiased">
      <NavbarSelector vista={vista} onCambiarVista={setVista} />
      {vista === "operador" ? <OperadorPage /> : <ColaTallerPage />}
    </div>
  );
}
