"use client";

import { useState } from "react";
import type { FormEvent, CSSProperties } from "react";
import { divisiones } from "@/empresas";
import type { DivisionId } from "@/cotizaciones/tipos";

type Estado = "idle" | "enviando" | "exito" | "error";

type Props = {
  divisionInicial?: DivisionId;
  origen?: string;
  /** Color del texto de labels, inputs y placeholders (hex). Default: #1A1A1A */
  colorTexto?: string;
  /** Color del botón de envío y focus de inputs (hex). Default: #1B7A3D */
  colorAccento?: string;
};

export function FormularioCotizacion({
  divisionInicial = "general",
  origen = "landing-principal",
  colorTexto = "#1A1A1A",
  colorAccento = "#1B7A3D",
}: Props = {}) {
  const [estado, setEstado] = useState<Estado>("idle");
  const [mensajeRespuesta, setMensajeRespuesta] = useState("");
  const [errores, setErrores] = useState<string[]>([]);

  const labelStyle: CSSProperties = {
    color: colorTexto,
    opacity: 0.6,
  };
  const inputStyle: CSSProperties = {
    color: colorTexto,
    borderColor: `${colorTexto}33`,
    outlineColor: colorAccento,
  };
  const placeholderClass = "placeholder:opacity-40";
  const inputBase =
    "w-full bg-transparent border px-4 py-3.5 rounded-xl focus:outline-none focus:ring-2 transition-colors " +
    placeholderClass;
  const btnStyle: CSSProperties = {
    background: colorAccento,
    color: "#FFFFFF",
  };

  async function manejarEnvio(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setEstado("enviando");
    setErrores([]);
    setMensajeRespuesta("");

    const formData = new FormData(e.currentTarget);
    const payload = {
      nombre: formData.get("nombre"),
      email: formData.get("email"),
      telefono: formData.get("telefono"),
      empresa: formData.get("empresa"),
      division: formData.get("division") || "general",
      mensaje: formData.get("mensaje"),
      origen,
    };

    try {
      const res = await fetch("/api/cotizaciones", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (!res.ok || !data.ok) {
        if (Array.isArray(data.errores)) {
          setErrores(data.errores);
        } else {
          setMensajeRespuesta(
            data.error ?? "Ocurrió un error. Por favor inténtalo de nuevo."
          );
        }
        setEstado("error");
        return;
      }

      setMensajeRespuesta(
        `¡Listo! Tu solicitud fue registrada con folio ${data.id}. Te contactaremos en menos de 24 horas hábiles.`
      );
      setEstado("exito");
      (e.target as HTMLFormElement).reset();
    } catch {
      setEstado("error");
      setMensajeRespuesta(
        "No pudimos conectar con el servidor. Verifica tu internet y vuelve a intentar."
      );
    }
  }

  return (
    <form
      onSubmit={manejarEnvio}
      className="space-y-6"
      aria-label="Formulario de cotización"
      style={{ color: colorTexto }}
    >
      <div className="grid md:grid-cols-2 gap-6">
        <Field label="Nombre" name="nombre" required labelStyle={labelStyle} inputStyle={inputStyle} inputBase={inputBase} />
        <Field label="Empresa (opcional)" name="empresa" required={false} labelStyle={labelStyle} inputStyle={inputStyle} inputBase={inputBase} />
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <Field label="Correo" name="email" type="email" required labelStyle={labelStyle} inputStyle={inputStyle} inputBase={inputBase} />
        <Field label="Teléfono" name="telefono" type="tel" required labelStyle={labelStyle} inputStyle={inputStyle} inputBase={inputBase} />
      </div>

      <div>
        <label htmlFor="division" className="block text-xs font-display tracking-widest uppercase mb-3" style={labelStyle}>
          ¿Qué división te interesa? *
        </label>
        <select
          id="division"
          name="division"
          required
          defaultValue={divisionInicial}
          className={inputBase}
          style={inputStyle}
        >
          <option value="general" className="bg-gcv-charcoal text-white">
            No estoy seguro / Información general
          </option>
          {divisiones.map((d) => (
            <option key={d.id} value={d.id} className="bg-gcv-charcoal text-white">
              {d.nombre} — {d.giro}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="mensaje" className="block text-xs font-display tracking-widest uppercase mb-3" style={labelStyle}>
          Cuéntanos sobre tu proyecto *
        </label>
        <textarea
          id="mensaje"
          name="mensaje"
          required
          rows={5}
          placeholder="Describe brevemente lo que necesitas: tipo de obra, fechas, ubicación, cantidades…"
          className={`${inputBase} resize-none`}
          style={inputStyle}
        />
      </div>

      {errores.length > 0 && (
        <ul
          className="bg-red-500/10 border border-red-500/30 rounded-xl p-4 text-sm text-red-400 space-y-1"
          role="alert"
        >
          {errores.map((e) => (
            <li key={e}>• {e}</li>
          ))}
        </ul>
      )}

      {estado === "exito" && (
        <p
          className="border rounded-xl p-4 text-sm"
          style={{ borderColor: `${colorAccento}50`, background: `${colorAccento}15`, color: colorAccento }}
          role="status"
        >
          {mensajeRespuesta}
        </p>
      )}

      {estado === "error" && mensajeRespuesta && (
        <p className="bg-red-500/10 border border-red-500/30 rounded-xl p-4 text-sm text-red-400" role="alert">
          {mensajeRespuesta}
        </p>
      )}

      <button
        type="submit"
        disabled={estado === "enviando"}
        className="w-full md:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 font-semibold rounded-full transition-opacity hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed"
        style={btnStyle}
      >
        {estado === "enviando" ? "Enviando…" : "Enviar solicitud"}
        {estado !== "enviando" && <span aria-hidden>→</span>}
      </button>

      <p className="text-xs opacity-50 leading-relaxed" style={{ color: colorTexto }}>
        Al enviar este formulario aceptas nuestro{" "}
        <a href="/aviso-de-privacidad" className="underline">
          aviso de privacidad
        </a>{" "}
        conforme a la LFPDPPP. No compartimos tus datos con terceros.
      </p>
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  required = true,
  labelStyle,
  inputStyle,
  inputBase,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  labelStyle: CSSProperties;
  inputStyle: CSSProperties;
  inputBase: string;
}) {
  return (
    <div>
      <label
        htmlFor={name}
        className="block text-xs font-display tracking-widest uppercase mb-3"
        style={labelStyle}
      >
        {label} {required && "*"}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        className={inputBase}
        style={inputStyle}
      />
    </div>
  );
}
