const posts = [
  {
    fecha: "Marzo 2026",
    categoria: "Maquinaria",
    titulo: "Cómo elegir la excavadora correcta para cada tipo de obra",
    extracto:
      "Una guía práctica para distinguir cuándo conviene una retroexcavadora, una mini-excavadora o una excavadora de oruga grande según el tipo de proyecto.",
    minutos: 6,
  },
  {
    fecha: "Febrero 2026",
    categoria: "Pinturas",
    titulo: "Impermeabilización en climas extremos: lo que sí funciona",
    extracto:
      "Comparativa real entre impermeabilizantes acrílicos y elastoméricos en zonas con cambios bruscos de temperatura. Resultados después de 18 meses.",
    minutos: 5,
  },
  {
    fecha: "Enero 2026",
    categoria: "Construcción",
    titulo: "Normativas STPS para operación de maquinaria pesada",
    extracto:
      "Resumen claro de las normas oficiales mexicanas aplicables a la operación de maquinaria en obra y los certificados que tu equipo debe tener.",
    minutos: 8,
  },
];

export function Blog() {
  return (
    <section
      id="blog"
      className="relative py-24 lg:py-40 bg-gcv-charcoal text-white"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex items-end justify-between flex-wrap gap-6 mb-16">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <span className="h-px w-12 bg-gcv-green" aria-hidden />
              <span className="font-display text-[10px] tracking-[0.3em] uppercase text-gcv-green">
                Capítulo 06 · Lo que sabemos
              </span>
            </div>
            <h2 className="font-serif font-light text-5xl lg:text-7xl leading-[1.05] tracking-tightest max-w-3xl text-white">
              Conocimiento{" "}
              <span className="italic text-gcv-green">aplicado.</span>
            </h2>
          </div>
          <a
            href="#"
            className="text-sm text-white/70 hover:text-white underline underline-offset-4 decoration-gcv-green"
          >
            Ver todos los artículos →
          </a>
        </div>

        <div className="grid md:grid-cols-3 gap-px bg-white/10 rounded-3xl overflow-hidden">
          {posts.map((post, i) => (
            <article
              key={i}
              className="bg-gcv-charcoal p-8 lg:p-10 hover:bg-gcv-green/10 transition-colors group cursor-pointer"
            >
              <div className="flex items-center gap-3 mb-6 text-xs text-white/50">
                <span className="font-display tracking-widest uppercase text-gcv-green">
                  {post.categoria}
                </span>
                <span aria-hidden>·</span>
                <span>{post.fecha}</span>
                <span aria-hidden>·</span>
                <span>{post.minutos} min</span>
              </div>

              <h3 className="font-serif text-2xl lg:text-3xl mb-4 leading-tight text-white group-hover:text-gcv-green transition-colors">
                {post.titulo}
              </h3>
              <p className="text-sm text-white/60 leading-relaxed mb-6">
                {post.extracto}
              </p>

              <span className="text-sm text-white/80 group-hover:text-gcv-green transition-colors inline-flex items-center gap-2">
                Leer artículo
                <span
                  className="transition-transform group-hover:translate-x-1"
                  aria-hidden
                >
                  →
                </span>
              </span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
