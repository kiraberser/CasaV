const testimonios = [
  {
    cita:
      "Hemos rentado maquinaria con Heyna durante tres obras consecutivas. Cumplen tiempos, los operadores son profesionales y el mantenimiento nunca falla.",
    autor: "Ing. Roberto Méndez",
    cargo: "Director de obra · Constructora MR",
  },
  {
    cita:
      "La pintura que recomendó Prisa en nuestro hospital aguantó dos años sin un solo retoque. Eso es lo que un cliente serio necesita.",
    autor: "Arq. Lucía Hernández",
    cargo: "Coordinadora de mantenimiento · Sector salud",
  },
  {
    cita:
      "Disensa nos surte materiales todos los lunes a primera hora. Sin retrasos. Para nosotros eso vale más que cualquier descuento.",
    autor: "Mario Torres",
    cargo: "Maestro de obra · Vivienda residencial",
  },
];

export function Testimonios() {
  return (
    <section
      id="testimonios"
      className="relative py-24 lg:py-40 bg-white text-gcv-charcoal"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex items-center gap-3 mb-12">
          <span className="h-px w-12 bg-gcv-green" aria-hidden />
          <span className="font-display text-[10px] tracking-[0.3em] uppercase text-gcv-green">
            Capítulo 05 · Lo dicen ellos
          </span>
        </div>

        <h2 className="font-serif font-light text-5xl lg:text-7xl leading-[1.05] tracking-tightest mb-16 max-w-4xl text-gcv-charcoal">
          La mejor publicidad
          <br />
          <span className="italic text-gcv-green">es la palabra cumplida.</span>
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonios.map((t, i) => (
            <figure
              key={i}
              className="bg-gcv-charcoal text-white p-8 lg:p-10 rounded-3xl flex flex-col justify-between min-h-[320px] group hover:bg-gcv-green transition-colors"
            >
              <blockquote>
                <span
                  className="font-serif text-6xl text-gcv-green group-hover:text-white/50 transition-colors leading-none block mb-4"
                  aria-hidden
                >
                  &ldquo;
                </span>
                <p className="text-base lg:text-lg leading-relaxed text-white/90">
                  {t.cita}
                </p>
              </blockquote>
              <figcaption className="mt-8 pt-6 border-t border-white/10">
                <div className="font-medium text-white">{t.autor}</div>
                <div className="text-sm text-white/60 mt-1">{t.cargo}</div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
