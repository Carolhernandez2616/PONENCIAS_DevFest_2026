// Textos de interfaz. Español es el idioma por defecto.
export type Lang = "es" | "en";
export type L = { es: string; en: string }; // texto localizado

export const UI: Record<Lang, Record<string, string>> = {
  es: {
    brand: "DevFest · Informes", home: "Inicio", sessions: "Sesiones", conclusions: "Conclusiones",
    heroTitle: "Agentes de IA: lo que aprendimos en DevFest",
    heroText: "Cuatro informes técnicos sobre cómo construir, conectar, proteger y enseñar a agentes.",
    read: "Leer informe", summary: "De qué trató", concepts: "Conceptos clave", takeaways: "Lo que me llevo 💖",
    stack: "Tecnologías", code: "Ejemplo de código", prev: "Anterior", next: "Siguiente",
    slotImage: "Espacio para imagen", slotVideo: "Espacio para video", slotHint: "Elige un archivo para ver una vista previa",
    choose: "Elegir archivo", close: "Cerrar", concTitle: "Qué conecta las cuatro sesiones", footer: "Creado por Carol Hernandez y Camila Ortiz 💖 ", talk: "Ponencia", lang: "EN",
  },
  en: {
    brand: "DevFest · Reports", home: "Home", sessions: "Sessions", conclusions: "Conclusions",
    heroTitle: "AI agents: what we learned at DevFest",
    heroText: "Four technical reports on how to build, connect, secure and teach agents.",
    read: "Read report", summary: "What it was about", concepts: "Key concepts", takeaways: "What I take with me 💖",
    stack: "Technologies", code: "Code sample", prev: "Previous", next: "Next",
    slotImage: "Image slot", slotVideo: "Video slot", slotHint: "Pick a file to preview it",
    choose: "Choose file", close: "Close", concTitle: "What ties the four sessions together", footer: "Created by Carol Hernandez and Camila Ortiz 💖", talk: "Talk", lang: "ES",
  },
};
