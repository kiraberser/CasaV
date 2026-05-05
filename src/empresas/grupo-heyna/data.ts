import type { Empresa } from "../tipos";

export const grupoHeyna: Empresa = {
  id: "grupo-heyna",
  nombre: "Grupo Constructor Heyna",
  giro: "Renta de maquinaria y equipo menor",
  descripcionCorta: "Maquinaria lista. Obra que avanza.",
  descripcionLarga:
    "Renta de maquinaria pesada y equipo menor para obra civil, vivienda e infraestructura. Flota verificada, operadores certificados y disponibilidad real en planta. Cobertura regional con tiempos de respuesta medibles.",
  telefono: "232 104 2956",
  telefonoFormatoLink: "+522321042956",
  whatsapp: "5212321042956",
  email: "gch@mycasavazquez.com",
  logo: "/logos/GrupoHeyna.jpeg",
  identidad: {
    fondoPrincipal: "#0A0A0A",
    fondoSecundario: "#1A1A1A",
    textoSobreFondo: "#FFFFFF",
    acento: "#FFFFFF",
    acentoOscuro: "#8A8A8A",
  },
  servicios: [
    "Excavadoras y retroexcavadoras",
    "Montacargas y plataformas",
    "Equipo menor de obra",
    "Operadores certificados",
    "Mantenimiento incluido",
  ],
  marca: {
    colores: {
      fondo: "#0A0A0A",
      fondoSecundario: "#1A1A1A",
      texto: "#FFFFFF",
      acento1: "#FFFFFF",
      acento2: "#8A8A8A",
    },
    tipografia: {
      wordmark: "font-heyna-display",
      titulo: "font-heyna-display",
      cuerpo: "font-heyna-body",
    },
    tono: "brutalista",
    tagline: "MAQUINARIA LISTA. OBRA QUE AVANZA.",
    taglineSecundario: "GRUPO CONSTRUCTOR HEYNA S. DE R.L. DE C.V.",
  },
};
