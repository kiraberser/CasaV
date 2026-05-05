import type { Empresa } from "../tipos";

export const casaVazquez: Empresa = {
  id: "casa-vazquez",
  nombre: "Casa Vázquez",
  giro: "Grupo industrial de construcción",
  descripcionCorta:
    "Tres divisiones especializadas. Una sola palabra empeñada: cumplimos.",
  descripcionLarga:
    "Casa Vázquez es un grupo industrial con tres divisiones especializadas que cubren toda la cadena de la construcción: pinturas y acabados, renta de maquinaria, ferretería y materiales. Trabajamos con constructoras, gobierno, contratistas y particulares en toda la región.",
  telefono: "232 148 0361",
  telefonoFormatoLink: "+522321480361",
  whatsapp: "5212321480361",
  email: "contacto@mycasavazquez.com",
  logo: "/logos/casa-vazquez.svg",
  identidad: {
    fondoPrincipal: "#0A0E13",
    fondoSecundario: "#1F2937",
    textoSobreFondo: "#F4F1EB",
    acento: "#E5572B",
    acentoOscuro: "#B84118",
  },
  servicios: [
    "Pinturas e impermeabilizantes",
    "Renta de maquinaria",
    "Ferretería y materiales",
  ],
};
