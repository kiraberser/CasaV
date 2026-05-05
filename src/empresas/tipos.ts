export type IdentidadVisual = {
  fondoPrincipal: string;
  fondoSecundario: string;
  textoSobreFondo: string;
  acento: string;
  acentoOscuro: string;
};

export type ToneSucursal = "brutalista" | "corporativo" | "retail";

export type MarcaDivision = {
  colores: {
    fondo: string;
    fondoSecundario?: string;
    texto: string;
    acento1: string;
    acento2?: string;
    acento3?: string;
  };
  tipografia: {
    wordmark: string;
    titulo: string;
    cuerpo: string;
  };
  tono: ToneSucursal;
  tagline: string;
  taglineSecundario?: string;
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
  marca?: MarcaDivision;
};
