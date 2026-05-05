const pasos = [
  {
    numero: "01",
    titulo: "Solicitud",
    descripcion:
      "Nos contactas por web, WhatsApp o teléfono. Respondemos en menos de 2 horas hábiles.",
  },
  {
    numero: "02",
    titulo: "Inspección",
    descripcion:
      "Visita técnica si aplica. Evaluamos el proyecto con tu equipo y cuantificamos lo necesario.",
  },
  {
    numero: "03",
    titulo: "Cotización",
    descripcion:
      "Cotización formal en menos de 24 horas, con desglose claro y condiciones explícitas.",
  },
  {
    numero: "04",
    titulo: "Operación",
    descripcion:
      "Entrega oportuna en obra, supervisión continua y soporte 24/7 mientras lo necesites.",
  },
  {
    numero: "05",
    titulo: "Cierre",
    descripcion:
      "Devolución, facturación electrónica y seguimiento postventa para futuros proyectos.",
  },
];

export function Proceso() {
  return (
    <section
      id="proceso"
      className="relative py-24 lg:py-40 bg-gcv-charcoal text-white overflow-hidden"
    >
      {/* Blueprint grid */}
      <div className="absolute inset-0 bg-blueprint opacity-20" aria-hidden />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex items-center gap-3 mb-12">
          <span className="h-px w-12 bg-gcv-green" aria-hidden />
          <span className="font-display text-[10px] tracking-[0.3em] uppercase text-gcv-green">
            Capítulo 04 · Cómo trabajamos
          </span>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 mb-20">
          <h2 className="lg:col-span-7 font-serif font-light text-5xl lg:text-7xl leading-[1.05] tracking-tightest text-white">
            Cinco pasos.
            <br />
            <span className="italic text-gcv-green">Cero sorpresas.</span>
          </h2>
          <p className="lg:col-span-5 lg:col-start-8 text-lg text-white/70 leading-relaxed self-end">
            Lo bueno de tener un proceso claro es que tú también puedes anticipar
            cada movimiento. Sabes qué pasa, cuándo pasa y qué se espera de ti.
          </p>
        </div>

        <ol className="grid md:grid-cols-2 lg:grid-cols-5 gap-px bg-white/10 rounded-3xl overflow-hidden">
          {pasos.map((paso, i) => (
            <li
              key={paso.numero}
              className="bg-gcv-charcoal p-8 lg:p-10 hover:bg-gcv-green/10 transition-colors group relative"
            >
              <div className="font-display text-5xl lg:text-6xl text-gcv-green mb-6 leading-none">
                {paso.numero}
              </div>
              <h3 className="font-serif text-2xl mb-3 text-white">
                {paso.titulo}
              </h3>
              <p className="text-sm text-white/70 leading-relaxed">
                {paso.descripcion}
              </p>

              {i < pasos.length - 1 && (
                <span
                  className="hidden lg:block absolute top-1/2 -right-3 w-6 h-px bg-gcv-green/40"
                  aria-hidden
                />
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
