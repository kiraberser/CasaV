import type { SolicitudCotizacion } from "./tipos";

const REGEX_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const REGEX_TELEFONO = /^[\d\s\-+()]{7,20}$/;

export function validarSolicitud(input: unknown): {
  ok: boolean;
  errores: string[];
  data?: SolicitudCotizacion;
} {
  const errores: string[] = [];

  if (typeof input !== "object" || input === null) {
    return { ok: false, errores: ["Datos inválidos"] };
  }

  const d = input as Record<string, unknown>;

  const nombre = String(d.nombre ?? "").trim();
  const email = String(d.email ?? "").trim();
  const telefono = String(d.telefono ?? "").trim();
  const empresa = String(d.empresa ?? "").trim();
  const division = String(d.division ?? "general").trim();
  const mensaje = String(d.mensaje ?? "").trim();
  const origen = String(d.origen ?? "").trim();

  if (nombre.length < 2) errores.push("El nombre es obligatorio");
  if (!REGEX_EMAIL.test(email)) errores.push("Correo electrónico inválido");
  if (!REGEX_TELEFONO.test(telefono)) errores.push("Teléfono inválido");
  if (mensaje.length < 5) errores.push("El mensaje es muy corto");

  const divisionesValidas = ["pinturas-prisa", "grupo-heyna", "disensa", "general"];
  if (!divisionesValidas.includes(division)) {
    errores.push("División inválida");
  }

  if (errores.length > 0) {
    return { ok: false, errores };
  }

  return {
    ok: true,
    errores: [],
    data: {
      nombre,
      email,
      telefono,
      empresa: empresa || undefined,
      division: division as SolicitudCotizacion["division"],
      mensaje,
      origen: origen || undefined,
      fechaISO: new Date().toISOString(),
    },
  };
}
