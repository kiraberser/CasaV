export type DivisionId = "pinturas-prisa" | "grupo-heyna" | "disensa" | "general";

export type SolicitudCotizacion = {
  nombre: string;
  email: string;
  telefono: string;
  empresa?: string;
  division: DivisionId;
  mensaje: string;
  origen?: string;
  fechaISO?: string;
};

export type RespuestaCotizacion =
  | { ok: true; id: string }
  | { ok: false; error: string };
