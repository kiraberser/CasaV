import type { Empresa } from "../tipos";

export const disensa: Empresa = {
  id: "disensa",
  nombre: "Disensa",
  giro: "Ferretería y materiales para construcción",
  descripcionCorta: "Todo el material. Una sola parada.",
  descripcionLarga:
    "Ferretería profesional y centro de materiales para construcción. Catálogo amplio, precios competitivos para mayoreo y obra, entrega a domicilio y atención técnica especializada para contratistas y maestros de obra.",
  telefono: "232 144 0137",
  telefonoFormatoLink: "+522321440137",
  whatsapp: "5212321440137",
  email: "cotizaciones@mycasavazquez.com",
  logo: "/logos/disensa.webp",
  identidad: {
    fondoPrincipal: "#E63946",
    fondoSecundario: "#C2293A",
    textoSobreFondo: "#FFFFFF",
    acento: "#FFD500",
    acentoOscuro: "#F9C80E",
  },
  servicios: [
    "Cemento, varilla y agregados",
    "Herramienta manual y eléctrica",
    "Plomería y eléctrico",
    "Ferretería en general",
    "Entrega a obra",
  ],
  marca: {
    colores: {
      fondo: "#E63946",
      fondoSecundario: "#C2293A",
      texto: "#FFFFFF",
      acento1: "#FFD500",
      acento2: "#F9C80E",
    },
    tipografia: {
      wordmark: "font-disensa-display",
      titulo: "font-disensa-display",
      cuerpo: "font-disensa-body",
    },
    tono: "retail",
    tagline: "todo lo que necesitas para construir",
    taglineSecundario: "HOLCIM",
  },
};
