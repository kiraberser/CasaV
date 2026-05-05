/**
 * Cliente de Google Sheets API.
 * Usa una Service Account para autenticarse.
 *
 * Estructura esperada de la hoja "Cotizaciones":
 * | A: ID | B: Fecha | C: División | D: Nombre | E: Email | F: Teléfono | G: Empresa | H: Mensaje | I: Origen |
 *
 * IMPORTANTE: comparte la hoja con el email de la Service Account
 * (el campo client_email del JSON descargado).
 */

import { google } from "googleapis";
import type { SolicitudCotizacion } from "@/cotizaciones/tipos";

const NOMBRE_HOJA = "Cotizaciones";
const RANGO_ESCRITURA = `${NOMBRE_HOJA}!A:I`;

function obtenerCliente() {
  const clientEmail = process.env.GOOGLE_SHEETS_CLIENT_EMAIL;
  const privateKey = process.env.GOOGLE_SHEETS_PRIVATE_KEY?.replace(/\\n/g, "\n");
  const spreadsheetId = process.env.GOOGLE_SHEETS_SPREADSHEET_ID;

  if (!clientEmail || !privateKey || !spreadsheetId) {
    throw new Error(
      "Faltan variables de entorno de Google Sheets. Revisa .env.local"
    );
  }

  const auth = new google.auth.JWT({
    email: clientEmail,
    key: privateKey,
    scopes: ["https://www.googleapis.com/auth/spreadsheets"],
  });

  const sheets = google.sheets({ version: "v4", auth });
  return { sheets, spreadsheetId };
}

function generarId(): string {
  const fecha = new Date();
  const aaaammdd = fecha.toISOString().slice(0, 10).replace(/-/g, "");
  const random = Math.random().toString(36).slice(2, 7).toUpperCase();
  return `CV-${aaaammdd}-${random}`;
}

export async function guardarCotizacion(
  solicitud: SolicitudCotizacion
): Promise<{ id: string }> {
  const { sheets, spreadsheetId } = obtenerCliente();
  const id = generarId();

  const fila = [
    id,
    solicitud.fechaISO ?? new Date().toISOString(),
    solicitud.division,
    solicitud.nombre,
    solicitud.email,
    solicitud.telefono,
    solicitud.empresa ?? "",
    solicitud.mensaje,
    solicitud.origen ?? "web",
  ];

  await sheets.spreadsheets.values.append({
    spreadsheetId,
    range: RANGO_ESCRITURA,
    valueInputOption: "USER_ENTERED",
    insertDataOption: "INSERT_ROWS",
    requestBody: { values: [fila] },
  });

  return { id };
}

/**
 * Inicializa la hoja con encabezados si está vacía.
 * Llamar una sola vez al hacer el setup inicial.
 */
export async function inicializarHoja(): Promise<void> {
  const { sheets, spreadsheetId } = obtenerCliente();

  const respuesta = await sheets.spreadsheets.values.get({
    spreadsheetId,
    range: `${NOMBRE_HOJA}!A1:I1`,
  });

  const tieneEncabezados =
    respuesta.data.values && respuesta.data.values.length > 0;

  if (!tieneEncabezados) {
    await sheets.spreadsheets.values.update({
      spreadsheetId,
      range: `${NOMBRE_HOJA}!A1:I1`,
      valueInputOption: "USER_ENTERED",
      requestBody: {
        values: [
          [
            "ID",
            "Fecha",
            "División",
            "Nombre",
            "Email",
            "Teléfono",
            "Empresa",
            "Mensaje",
            "Origen",
          ],
        ],
      },
    });
  }
}
