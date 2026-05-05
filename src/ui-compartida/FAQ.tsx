"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";

const preguntas = [
  {
    pregunta: "¿Trabajan con dependencias de gobierno?",
    respuesta:
      "Sí. Casa Vázquez está dada de alta como proveedor en padrones públicos y cumple con la documentación requerida para licitaciones (RFC, opinión positiva del SAT, IMSS e INFONAVIT, certificaciones aplicables). Solicítanos la lista completa por correo.",
  },
  {
    pregunta: "¿Cuánto tarda una cotización formal?",
    respuesta:
      "Menos de 24 horas hábiles para casos estándar. Para proyectos que requieren visita técnica, agendamos en las siguientes 48 horas y entregamos cotización dentro de las 72 horas posteriores a la visita.",
  },
  {
    pregunta: "¿La maquinaria incluye operador y mantenimiento?",
    respuesta:
      "Depende de la modalidad. Ofrecemos renta seca (solo equipo) y renta con operador certificado. El mantenimiento preventivo está incluido en ambas modalidades; el correctivo durante la renta lo cubrimos nosotros si la falla no es por mal uso.",
  },
  {
    pregunta: "¿Qué métodos de pago aceptan?",
    respuesta:
      "Transferencia bancaria, depósito en ventanilla, cheque y tarjeta. Para clientes recurrentes con buen historial trabajamos con líneas de crédito a 15 o 30 días previa autorización.",
  },
  {
    pregunta: "¿Cubren toda la región o solo cierta zona?",
    respuesta:
      "Operamos principalmente en la zona centro y atendemos proyectos en estados vecinos según volumen y duración. Para obras fuera de cobertura habitual cotizamos el flete por separado.",
  },
  {
    pregunta: "¿Emiten facturación electrónica al momento?",
    respuesta:
      "Sí, todas nuestras operaciones se facturan electrónicamente con CFDI 4.0. Te enviamos el XML y el PDF al correo en cuanto se confirma el pago.",
  },
];

export function FAQ() {
  const [abierto, setAbierto] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="relative py-24 lg:py-40 bg-cv-paper text-cv-obsidian"
    >
      <div className="max-w-5xl mx-auto px-6 lg:px-12">
        <div className="flex items-center gap-3 mb-12">
          <span className="h-px w-12 bg-cv-ember" aria-hidden />
          <span className="font-display text-[10px] tracking-[0.3em] uppercase text-cv-rust">
            Capítulo 07 · Preguntas frecuentes
          </span>
        </div>

        <h2 className="font-serif font-light text-5xl lg:text-7xl leading-[1.05] tracking-tightest mb-16 max-w-3xl">
          Resolvemos las
          <br />
          <span className="italic">dudas obvias primero.</span>
        </h2>

        <ul className="divide-y divide-cv-obsidian/10 border-y border-cv-obsidian/10">
          {preguntas.map((p, i) => {
            const isOpen = abierto === i;
            return (
              <li key={i}>
                <button
                  onClick={() => setAbierto(isOpen ? null : i)}
                  className="w-full text-left py-6 lg:py-8 flex items-start justify-between gap-6 group"
                  aria-expanded={isOpen}
                >
                  <span className="font-serif text-xl lg:text-2xl leading-tight group-hover:text-cv-rust transition-colors">
                    {p.pregunta}
                  </span>
                  <span
                    className="shrink-0 mt-1 text-cv-rust"
                    aria-hidden
                  >
                    {isOpen ? <Minus size={24} /> : <Plus size={24} />}
                  </span>
                </button>
                <div
                  className={`grid transition-all duration-300 ${
                    isOpen
                      ? "grid-rows-[1fr] opacity-100 pb-6 lg:pb-8"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="text-base lg:text-lg text-cv-steel leading-relaxed pr-12">
                      {p.respuesta}
                    </p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
