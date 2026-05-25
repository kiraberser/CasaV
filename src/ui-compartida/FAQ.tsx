"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";

const preguntas = [
  {
    pregunta: "¿Cuánto tarda una cotización formal?",
    respuesta:
      "Respondemos cotizaciones en un máximo de 24 horas hábiles. Solo necesitamos los datos de tu proyecto: tipo de obra, cantidades estimadas y ubicación de entrega. Para pedidos de materiales estándar la respuesta suele ser el mismo día.",
  },
  {
    pregunta: "¿La maquinaria incluye operador y mantenimiento?",
    respuesta:
      "Sí. Toda la maquinaria de Grupo Constructor Heyna se renta con operador certificado ante la STPS y el mantenimiento preventivo está incluido en la tarifa. No hay costos ocultos por servicio ni combustible dentro del horario contratado.",
  },
  {
    pregunta: "¿Qué métodos de pago aceptan?",
    respuesta:
      "Aceptamos transferencia bancaria, depósito en efectivo, tarjeta de débito y crédito, y cheque empresarial (sujeto a verificación). Para clientes recurrentes manejamos líneas de crédito con plazos de 15 a 30 días. Emitimos factura CFDI al momento.",
  },
  {
    pregunta: "¿Cubren toda la región o solo cierta zona?",
    respuesta:
      "Nuestra cobertura principal es Martínez de la Torre y municipios aledaños: Tlapacoyan, Misantla, San Rafael, Nautla y Papantla. Para proyectos de mayor volumen podemos coordinar entregas en toda la zona norte de Veracruz. Consulta disponibilidad con tu asesor.",
  },
  {
    pregunta: "¿Emiten facturación electrónica al momento?",
    respuesta:
      "Sí. Generamos CFDI 4.0 al momento de la compra o dentro de las 24 horas siguientes. Solo necesitamos tu Constancia de Situación Fiscal vigente. También emitimos complementos de pago para operaciones en parcialidades.",
  },
];

export function FAQ() {
  const [abierto, setAbierto] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="relative py-24 lg:py-40 bg-gcv-cream text-gcv-charcoal"
    >
      <div className="max-w-5xl mx-auto px-6 lg:px-12">
        <div className="flex items-center gap-3 mb-12">
          <span className="h-px w-12 bg-gcv-green" aria-hidden />
          <span className="font-display text-[10px] tracking-[0.3em] uppercase text-gcv-green">
            Capítulo 07 · Preguntas frecuentes
          </span>
        </div>

        <h2 className="font-serif font-light text-5xl lg:text-7xl leading-[1.05] tracking-tightest mb-16 max-w-3xl text-gcv-charcoal">
          Resolvemos las
          <br />
          <span className="italic text-gcv-green">dudas obvias primero.</span>
        </h2>

        <ul className="divide-y divide-gcv-charcoal/10 border-y border-gcv-charcoal/10">
          {preguntas.map((p, i) => {
            const isOpen = abierto === i;
            return (
              <li key={i}>
                <button
                  onClick={() => setAbierto(isOpen ? null : i)}
                  className="w-full text-left py-6 lg:py-8 flex items-start justify-between gap-6 group"
                  aria-expanded={isOpen}
                >
                  <span className="font-serif text-xl lg:text-2xl leading-tight text-gcv-charcoal group-hover:text-gcv-green transition-colors">
                    {p.pregunta}
                  </span>
                  <span className="shrink-0 mt-1 text-gcv-green" aria-hidden>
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
                    <p className="text-base lg:text-lg text-gcv-graphite leading-relaxed pr-12">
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
