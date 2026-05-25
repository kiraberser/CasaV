import { BrevoClient } from "@getbrevo/brevo";
import type { SolicitudCotizacion, DivisionId } from "@/cotizaciones/tipos";

export type ResultadoEnvio =
  | { ok: true; messageId: string }
  | { ok: false; error: string };

function getClient(): BrevoClient | null {
  const apiKey = process.env.BREVO_API_KEY;
  if (!apiKey) return null;
  return new BrevoClient({ apiKey });
}

const EMAILS_EQUIPO: Record<DivisionId, string> = {
  "pinturas-prisa": "cotizaciones@mycasavazquez.com",
  "grupo-heyna": "gch@mycasavazquez.com",
  disensa: "cotizaciones@mycasavazquez.com",
  general: "contacto@mycasavazquez.com",
};

const NOMBRES_DIVISION: Record<DivisionId, string> = {
  "pinturas-prisa": "Pinturas Prisa",
  "grupo-heyna": "Grupo Constructor Heyna",
  disensa: "Disensa",
  general: "Casa Vázquez",
};

const LISTA_IDS: Record<DivisionId, number> = {
  "pinturas-prisa": 2,
  "grupo-heyna": 3,
  disensa: 4,
  general: 5,
};

export async function enviarConfirmacionAlProspecto(
  solicitud: SolicitudCotizacion
): Promise<ResultadoEnvio> {
  const client = getClient();
  if (!client) {
    console.warn("[Brevo] API key no configurada — confirmación omitida");
    return { ok: true, messageId: "brevo-no-configurado" };
  }

  try {
    const resp = await client.transactionalEmails.sendTransacEmail({
      sender: {
        email: process.env.BREVO_SENDER_EMAIL ?? "cotizaciones@mycasavazquez.com",
        name: process.env.BREVO_SENDER_NAME ?? "Casa Vázquez",
      },
      to: [{ email: solicitud.email, name: solicitud.nombre }],
      subject: `Recibimos tu solicitud — ${NOMBRES_DIVISION[solicitud.division]}`,
      htmlContent: `
        <h2>Hola ${solicitud.nombre},</h2>
        <p>Recibimos tu solicitud de cotización para <strong>${NOMBRES_DIVISION[solicitud.division]}</strong>.</p>
        <p>Nuestro equipo la revisará y te contactaremos a la brevedad.</p>
        <hr />
        <p><strong>Detalle:</strong></p>
        <ul>
          <li><strong>División:</strong> ${NOMBRES_DIVISION[solicitud.division]}</li>
          <li><strong>Mensaje:</strong> ${solicitud.mensaje}</li>
          ${solicitud.empresa ? `<li><strong>Empresa:</strong> ${solicitud.empresa}</li>` : ""}
        </ul>
        <p>Gracias por confiar en nosotros.</p>
        <p>— Grupo Comercial Casa Vázquez</p>
      `,
    });

    return { ok: true, messageId: resp.messageId ?? "enviado" };
  } catch (error) {
    console.error("[Brevo] Error confirmación:", error);
    return { ok: false, error: String(error) };
  }
}

export async function notificarAlEquipo(
  solicitud: SolicitudCotizacion
): Promise<ResultadoEnvio> {
  const client = getClient();
  if (!client) {
    console.warn("[Brevo] API key no configurada — notificación omitida");
    return { ok: true, messageId: "brevo-no-configurado" };
  }

  const destinatario = EMAILS_EQUIPO[solicitud.division];

  try {
    const resp = await client.transactionalEmails.sendTransacEmail({
      sender: {
        email: process.env.BREVO_SENDER_EMAIL ?? "cotizaciones@mycasavazquez.com",
        name: "Sistema de Cotizaciones",
      },
      to: [{ email: destinatario }],
      subject: `Nueva cotización — ${solicitud.nombre} (${NOMBRES_DIVISION[solicitud.division]})`,
      htmlContent: `
        <h2>Nueva solicitud de cotización</h2>
        <table border="1" cellpadding="8" cellspacing="0" style="border-collapse:collapse;">
          <tr><td><strong>Nombre</strong></td><td>${solicitud.nombre}</td></tr>
          <tr><td><strong>Email</strong></td><td>${solicitud.email}</td></tr>
          <tr><td><strong>Teléfono</strong></td><td>${solicitud.telefono}</td></tr>
          ${solicitud.empresa ? `<tr><td><strong>Empresa</strong></td><td>${solicitud.empresa}</td></tr>` : ""}
          <tr><td><strong>División</strong></td><td>${NOMBRES_DIVISION[solicitud.division]}</td></tr>
          <tr><td><strong>Mensaje</strong></td><td>${solicitud.mensaje}</td></tr>
          <tr><td><strong>Origen</strong></td><td>${solicitud.origen ?? "web"}</td></tr>
          <tr><td><strong>Fecha</strong></td><td>${solicitud.fechaISO ?? new Date().toISOString()}</td></tr>
        </table>
      `,
    });

    return { ok: true, messageId: resp.messageId ?? "enviado" };
  } catch (error) {
    console.error("[Brevo] Error notificación:", error);
    return { ok: false, error: String(error) };
  }
}

export async function agregarContactoALista(
  solicitud: SolicitudCotizacion
): Promise<ResultadoEnvio> {
  const client = getClient();
  if (!client) {
    console.warn("[Brevo] API key no configurada — contacto omitido");
    return { ok: true, messageId: "brevo-no-configurado" };
  }

  try {
    await client.contacts.createContact({
      email: solicitud.email,
      attributes: {
        NOMBRE: solicitud.nombre,
        TELEFONO: solicitud.telefono,
        EMPRESA: solicitud.empresa ?? "",
        DIVISION: NOMBRES_DIVISION[solicitud.division],
      },
      listIds: [LISTA_IDS[solicitud.division]],
      updateEnabled: true,
    });

    return { ok: true, messageId: "contacto-creado" };
  } catch (error) {
    console.error("[Brevo] Error agregar contacto:", error);
    return { ok: false, error: String(error) };
  }
}
