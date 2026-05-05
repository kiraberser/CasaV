import { disensa } from "@/empresas";

const iconos: Record<number, string> = {
  0: "🧱",
  1: "🔧",
  2: "🚿",
  3: "🔩",
  4: "🚚",
};

export function ServiciosDisensa() {
  return (
    <section
      id="servicios"
      className="bg-disensa-redDeep text-disensa-white py-24 lg:py-32"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="text-center mb-12 lg:mb-16">
          <div className="inline-flex items-center gap-3 mb-6">
            <span className="h-px w-12 bg-disensa-yellow" aria-hidden />
            <span className="font-disensa-body font-bold text-[10px] tracking-[0.4em] uppercase text-disensa-yellow">
              Capítulo 02 · Lo que vendemos
            </span>
            <span className="h-px w-12 bg-disensa-yellow" aria-hidden />
          </div>
          <h2 className="font-disensa-display font-black text-4xl lg:text-6xl leading-[1.05]">
            todo el material.
            <br />
            <span className="text-disensa-yellow">una sola parada.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {disensa.servicios.map((servicio, idx) => (
            <Categoria
              key={servicio}
              icono={iconos[idx] ?? "📦"}
              titulo={servicio}
              numero={String(idx + 1).padStart(2, "0")}
            />
          ))}
        </div>

        <div className="mt-16 lg:mt-20 text-center">
          <p className="font-disensa-body text-sm tracking-wider opacity-80 mb-6">
            ¿No encuentras algo? Pregúntanos directo.
          </p>
          <a
            href="#contacto"
            className="inline-flex items-center gap-3 px-8 py-4 bg-disensa-yellow text-disensa-red font-disensa-display font-extrabold text-sm rounded-full hover:bg-disensa-yellowDeep transition-colors"
          >
            Pedir cotización personalizada →
          </a>
        </div>
      </div>
    </section>
  );
}

function Categoria({
  icono,
  titulo,
  numero,
}: {
  icono: string;
  titulo: string;
  numero: string;
}) {
  return (
    <article className="group bg-disensa-white text-disensa-red rounded-3xl p-8 hover:scale-[1.02] transition-transform shadow-xl shadow-disensa-shadow/30">
      <div className="flex items-start justify-between mb-6">
        <div
          className="w-16 h-16 rounded-2xl bg-disensa-yellow flex items-center justify-center text-4xl"
          aria-hidden
        >
          {icono}
        </div>
        <span className="font-disensa-display font-extrabold text-disensa-red/30 text-2xl">
          {numero}
        </span>
      </div>
      <h3 className="font-disensa-display font-extrabold text-xl lg:text-2xl leading-tight mb-3">
        {titulo}
      </h3>
      <p className="font-disensa-body text-sm text-disensa-red/70 tracking-wide">
        Disponibilidad inmediata · Precios de mayoreo
      </p>
    </article>
  );
}
