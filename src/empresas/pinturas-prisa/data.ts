import type { Empresa } from "../tipos";

export const pinturasPrisa: Empresa = {
  id: "pinturas-prisa",
  nombre: "Pinturas Prisa",
  giro: "Pinturas, impermeabilizantes y acabados",
  descripcionCorta: "Color que dura. Acabados que se notan.",
  descripcionLarga:
    "Distribución y aplicación de pinturas, impermeabilizantes y acabados profesionales para obra residencial, comercial e industrial. Asesoría técnica directa, entrega oportuna y garantía respaldada en cada cubeta.",
  telefono: "232 148 0361",
  telefonoFormatoLink: "+522321480361",
  whatsapp: "5212321480361",
  email: "cotizaciones@mycasavazquez.com",
  logo: "/logos/PinturasPrisa.webp",
  identidad: {
    fondoPrincipal: "#15366B",
    fondoSecundario: "#0E2451",
    textoSobreFondo: "#FFFFFF",
    acento: "#E30613",
    acentoOscuro: "#F39200",
  },
  servicios: [
    "Pinturas para interiores y exteriores",
    "Impermeabilizantes acrílicos y elastoméricos",
    "Acabados decorativos y texturas",
    "Asesoría técnica en obra",
    "Entrega a obra",
  ],
  marca: {
    colores: {
      fondo: "#15366B",
      fondoSecundario: "#0E2451",
      texto: "#FFFFFF",
      acento1: "#E30613",
      acento2: "#F25C3D",
      acento3: "#F39200",
    },
    tipografia: {
      wordmark: "font-prisa-display",
      titulo: "font-prisa-display",
      cuerpo: "font-prisa-body",
    },
    tono: "corporativo",
    tagline: "PINTA BIEN TU VIDA",
    taglineSecundario: "Color que dura. Acabados que se notan.",
  },
};
