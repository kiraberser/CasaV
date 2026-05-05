import { NextResponse } from "next/server";
import { validarSolicitud } from "@/cotizaciones/validacion";
import { enviarCotizacion } from "@/cotizaciones/casoDeUso";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const validacion = validarSolicitud(body);

    if (!validacion.ok || !validacion.data) {
      return NextResponse.json(
        { ok: false, errores: validacion.errores },
        { status: 400 }
      );
    }

    const resultado = await enviarCotizacion(validacion.data);

    if (!resultado.ok) {
      return NextResponse.json(
        { ok: false, error: resultado.error },
        { status: 500 }
      );
    }

    return NextResponse.json({ ok: true, id: resultado.id });
  } catch (error) {
    console.error("[API /cotizaciones]", error);
    return NextResponse.json(
      { ok: false, error: "Error interno del servidor" },
      { status: 500 }
    );
  }
}
