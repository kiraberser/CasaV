export type IdentidadVisual = {
  fondoPrincipal: string;
  fondoSecundario: string;
  textoSobreFondo: string;
  acento: string;
  acentoOscuro: string;
};

export type Empresa = {
  id: string;
  nombre: string;
  giro: string;
  descripcionCorta: string;
  descripcionLarga: string;
  telefono: string;
  telefonoFormatoLink: string;
  whatsapp: string;
  email: string;
  logo: string;
  identidad: IdentidadVisual;
  servicios: string[];
};
