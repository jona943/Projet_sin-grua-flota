export const ESTILOS_RIESGO = {
  ROJO: {
    punto: "bg-[#FF3B30]",
    texto: "text-[#FF3B30]",
    etiqueta: "Detener unidad",
  },
  AMBAR: {
    punto: "bg-[#FF9500]",
    texto: "text-[#CC7700]",
    etiqueta: "Revisión al terminar ruta",
  },
  VERDE: {
    punto: "bg-[#34C759]",
    texto: "text-[#248A3D]",
    etiqueta: "Unidad en orden",
  },
};

export const ESTILOS_PUNTO = {
  ROJO: ESTILOS_RIESGO.ROJO.punto,
  AMBAR: ESTILOS_RIESGO.AMBAR.punto,
  VERDE: ESTILOS_RIESGO.VERDE.punto,
};
