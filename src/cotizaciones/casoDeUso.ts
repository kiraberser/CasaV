/**
 * Caso de uso: el usuario envía una cotización desde el formulario.
 *
 * Flujo:
 *   1. Validar datos (ya hecho en la API route, este archivo asume datos válidos).
 *   2. Guardar en Google Sheets (base de datos).
 *   3. Notificar al equipo (Brevo, pendiente).
 *   4. Confirmar al prospecto (Brevo, pendiente).
 *   5. Agregar a lista de email marketing (Brevo, pendiente).
 */

import type { SolicitudCotizacion, RespuestaCotizacion } from "./tipos";
import { guardarCotizacion } from "@/infra/google-sheets/cliente";
import {
  enviarConfirmacionAlProspecto,
  notificarAlEquipo,
  agregarContactoALista,
} from "@/infra/brevo/cliente";

export async function enviarCotizacion(
  solicitud: SolicitudCotizacion
): Promise<RespuestaCotizacion> {
  try {
    // 1. Persistir en Google Sheets
    const { id } = await guardarCotizacion(solicitud);

    // 2. Disparar acciones de Brevo en paralelo (no bloquean si fallan)
    //    En cuanto se implemente Brevo, estos llamados se vuelven productivos.
    Promise.allSettled([
      notificarAlEquipo(solicitud),
      enviarConfirmacionAlProspecto(solicitud),
      agregarContactoALista(solicitud),
    ]).catch(() => {
      // No interrumpe el flujo: la cotización ya fue persistida.
    });

    return { ok: true, id };
  } catch (error) {
    console.error("[enviarCotizacion] Error:", error);
    return {
      ok: false,
      error:
        "No pudimos registrar tu solicitud en este momento. Por favor inténtalo de nuevo o llámanos directamente.",
    };
  }
}
