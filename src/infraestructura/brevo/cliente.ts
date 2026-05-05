/**
 * ============================================================
 * INTEGRACIÓN CON BREVO — PENDIENTE DE IMPLEMENTACIÓN
 * ============================================================
 *
 * Brevo (antes Sendinblue) servirá para:
 *   1. Enviar correo de confirmación al prospecto que cotiza.
 *   2. Notificar al equipo comercial de Casa Vázquez.
 *   3. Agregar el contacto a una lista de email marketing.
 *   4. Disparar secuencias automatizadas (post-cotización).
 *
 * PASOS PARA ACTIVAR:
 *   1. Crear cuenta en https://www.brevo.com
 *   2. Obtener API key en: Settings → API Keys
 *   3. Verificar dominio remitente (cotizaciones@mycasavazquez.com)
 *   4. Crear plantillas transaccionales (IDs los configuraremos abajo)
 *   5. Crear listas:
 *        - "Prospectos Pinturas"
 *        - "Prospectos Maquinaria"
 *        - "Prospectos Ferretería"
 *   6. Llenar variables en .env.local:
 *        BREVO_API_KEY=xkeysib-...
 *        BREVO_SENDER_EMAIL=cotizaciones@mycasavazquez.com
 *        BREVO_SENDER_NAME=Casa Vázquez
 *   7. Instalar SDK: npm install @getbrevo/brevo
 *   8. Reemplazar los stubs de abajo por la implementación real.
 *
 * DOCUMENTACIÓN OFICIAL:
 *   https://developers.brevo.com/reference
 * ============================================================
 */

import type { SolicitudCotizacion } from "@/cotizaciones/tipos";

export type ResultadoEnvio =
  | { ok: true; messageId: string }
  | { ok: false; error: string };

/**
 * TODO: implementar envío del correo de confirmación al prospecto.
 * Usar plantilla transaccional ID #1 (a crear en Brevo).
 */
export async function enviarConfirmacionAlProspecto(
  _solicitud: SolicitudCotizacion
): Promise<ResultadoEnvio> {
  // TODO: integrar Brevo
  console.warn("[Brevo] Confirmación al prospecto: pendiente de implementar");
  return { ok: true, messageId: "stub-pendiente-brevo" };
}

/**
 * TODO: implementar notificación al equipo comercial.
 * Enviar a la dirección correspondiente según la división:
 *   - pinturas-prisa  → cotizaciones@mycasavazquez.com
 *   - grupo-heyna     → gch@mycasavazquez.com
 *   - disensa         → cotizaciones@mycasavazquez.com
 *   - general         → contacto@mycasavazquez.com
 */
export async function notificarAlEquipo(
  _solicitud: SolicitudCotizacion
): Promise<ResultadoEnvio> {
  // TODO: integrar Brevo
  console.warn("[Brevo] Notificación al equipo: pendiente de implementar");
  return { ok: true, messageId: "stub-pendiente-brevo" };
}

/**
 * TODO: agregar contacto a la lista correspondiente para email marketing.
 */
export async function agregarContactoALista(
  _solicitud: SolicitudCotizacion
): Promise<ResultadoEnvio> {
  // TODO: integrar Brevo
  console.warn("[Brevo] Agregar a lista: pendiente de implementar");
  return { ok: true, messageId: "stub-pendiente-brevo" };
}
