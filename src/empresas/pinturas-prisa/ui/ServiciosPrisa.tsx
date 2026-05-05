import { pinturasPrisa } from "@/empresas";

const swatches = ["#E30613", "#F25C3D", "#F39200", "#FFB81C", "#FFFFFF"];

export function ServiciosPrisa() {
  return (
    <section
      id="servicios"
      className="relative bg-prisa-navy text-prisa-white py-24 lg:py-32 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex items-center justify-center gap-3 mb-12 lg:mb-16">
          <span className="h-px w-12 bg-prisa-yellow" aria-hidden />
          <span className="font-prisa-body text-[10px] tracking-[0.5em] uppercase text-prisa-yellow">
            Capítulo 02 · Línea de productos
          </span>
          <span className="h-px w-12 bg-prisa-yellow" aria-hidden />
        </div>

        <div className="grid lg:grid-cols-12 gap-8 mb-16 lg:mb-20 items-end">
          <h2 className="lg:col-span-7 font-prisa-display font-extrabold text-4xl lg:text-6xl uppercase leading-[1.05]">
            Color que dura.
            <br />
            <span className="text-prisa-yellow">Acabados que se notan.</span>
          </h2>
          <p className="lg:col-span-5 font-prisa-body text-base lg:text-lg leading-relaxed text-prisa-white/80">
            Línea completa para residencial, comercial e industrial: del primer
            sellador hasta el acabado decorativo final.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {pinturasPrisa.servicios.map((servicio, idx) => (
            <Tarjeta
              key={servicio}
              numero={String(idx + 1).padStart(2, "0")}
              titulo={servicio}
              swatch={swatches[idx % swatches.length]}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function Tarjeta({
  numero,
  titulo,
  swatch,
}: {
  numero: string;
  titulo: string;
  swatch: string;
}) {
  return (
    <article className="group relative bg-prisa-white/[0.04] border border-prisa-white/10 rounded-2xl p-8 hover:bg-prisa-white/[0.08] transition-colors">
      <div className="flex items-start justify-between mb-8">
        <span className="font-prisa-display font-extrabold text-prisa-yellow text-sm tracking-[0.3em]">
          {numero}
        </span>
        <div
          className="w-12 h-12 rounded-full ring-4 ring-prisa-white/10 group-hover:ring-prisa-white/30 transition-all"
          style={{ background: swatch }}
          aria-hidden
        />
      </div>
      <h3 className="font-prisa-display font-bold text-xl lg:text-2xl uppercase leading-tight tracking-tight">
        {titulo}
      </h3>
    </article>
  );
}
