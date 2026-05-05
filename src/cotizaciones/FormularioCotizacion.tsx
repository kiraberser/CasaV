"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { divisiones } from "@/empresas";

type Estado = "idle" | "enviando" | "exito" | "error";

export function FormularioCotizacion() {
  const [estado, setEstado] = useState<Estado>("idle");
  const [mensajeRespuesta, setMensajeRespuesta] = useState("");
  const [errores, setErrores] = useState<string[]>([]);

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
      origen: "landing-principal",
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
    >
      <div className="grid md:grid-cols-2 gap-6">
        <Field label="Nombre" name="nombre" required />
        <Field
          label="Empresa (opcional)"
          name="empresa"
          required={false}
        />
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <Field label="Correo" name="email" type="email" required />
        <Field label="Teléfono" name="telefono" type="tel" required />
      </div>

      <div>
        <label
          htmlFor="division"
          className="block text-xs font-display tracking-widest uppercase text-cv-paper/60 mb-3"
        >
          ¿Qué división te interesa? *
        </label>
        <select
          id="division"
          name="division"
          required
          className="w-full bg-transparent border border-cv-paper/20 px-4 py-3.5 rounded-xl text-cv-paper focus:border-cv-ember focus:outline-none transition-colors"
        >
          <option value="general" className="bg-cv-obsidian">
            No estoy seguro / Información general
          </option>
          {divisiones.map((d) => (
            <option key={d.id} value={d.id} className="bg-cv-obsidian">
              {d.nombre} — {d.giro}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label
          htmlFor="mensaje"
          className="block text-xs font-display tracking-widest uppercase text-cv-paper/60 mb-3"
        >
          Cuéntanos sobre tu proyecto *
        </label>
        <textarea
          id="mensaje"
          name="mensaje"
          required
          rows={5}
          placeholder="Describe brevemente lo que necesitas: tipo de obra, fechas, ubicación, cantidades…"
          className="w-full bg-transparent border border-cv-paper/20 px-4 py-3.5 rounded-xl text-cv-paper placeholder:text-cv-paper/30 focus:border-cv-ember focus:outline-none transition-colors resize-none"
        />
      </div>

      {errores.length > 0 && (
        <ul
          className="bg-red-500/10 border border-red-500/30 rounded-xl p-4 text-sm text-red-200 space-y-1"
          role="alert"
        >
          {errores.map((e) => (
            <li key={e}>• {e}</li>
          ))}
        </ul>
      )}

      {estado === "exito" && (
        <p
          className="bg-green-500/10 border border-green-500/30 rounded-xl p-4 text-sm text-green-200"
          role="status"
        >
          {mensajeRespuesta}
        </p>
      )}

      {estado === "error" && mensajeRespuesta && (
        <p
          className="bg-red-500/10 border border-red-500/30 rounded-xl p-4 text-sm text-red-200"
          role="alert"
        >
          {mensajeRespuesta}
        </p>
      )}

      <button
        type="submit"
        disabled={estado === "enviando"}
        className="w-full md:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 bg-cv-ember text-cv-obsidian font-semibold rounded-full hover:bg-cv-paper transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {estado === "enviando" ? "Enviando…" : "Enviar solicitud"}
        {estado !== "enviando" && <span aria-hidden>→</span>}
      </button>

      <p className="text-xs text-cv-paper/40 leading-relaxed">
        Al enviar este formulario aceptas nuestro{" "}
        <a href="/aviso-de-privacidad" className="underline hover:text-cv-paper">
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
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label
        htmlFor={name}
        className="block text-xs font-display tracking-widest uppercase text-cv-paper/60 mb-3"
      >
        {label} {required && "*"}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        className="w-full bg-transparent border border-cv-paper/20 px-4 py-3.5 rounded-xl text-cv-paper placeholder:text-cv-paper/30 focus:border-cv-ember focus:outline-none transition-colors"
      />
    </div>
  );
}
