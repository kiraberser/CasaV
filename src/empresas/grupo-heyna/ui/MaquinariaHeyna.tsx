import Image from "next/image";

const maquinas = [
  {
    id: "generador",
    tipo: "Generador de Luz",
    modelo: "GEN 2310173A0105",
    imagen: "/imagenes/heyna/generador.jpeg",
  },
  {
    id: "retro-martillo",
    tipo: "Retroexcavadora B80C 4×4",
    modelo: "Martillo",
    imagen: "/imagenes/heyna/retroexcavadora-martillo.jpeg",
  },
  {
    id: "retro-extension",
    tipo: "Retroexcavadora B80C 4×4",
    modelo: "Extension",
    imagen: "/imagenes/heyna/retroexcavadora-extension.jpeg",
  },
  {
    id: "mini-cargador",
    tipo: "Mini-Cargador",
    modelo: "318-E",
    imagen: "/imagenes/heyna/mini-cargador.jpeg",
  },
  {
    id: "bailarina",
    tipo: "Bailarina Compactadora",
    modelo: "BA700H",
    imagen: "/imagenes/heyna/bailarina.jpeg",
  },
];

export function MaquinariaHeyna() {
  return (
    <section
      id="maquinaria"
      className="bg-heyna-black text-heyna-white py-24 lg:py-32 border-t border-heyna-white/10"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="flex items-center gap-3 mb-12 lg:mb-16">
          <span className="h-px w-12 bg-heyna-white" aria-hidden />
          <span className="font-heyna-body text-[10px] tracking-[0.4em] uppercase opacity-70">
            Capítulo 03 · Flota disponible
          </span>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 mb-16">
          <h2 className="lg:col-span-7 font-heyna-display font-bold text-4xl lg:text-6xl uppercase leading-[0.95] tracking-tight">
            Maquinaria lista.
            <br />
            <span className="opacity-40">Lista para tu obra.</span>
          </h2>
          <p className="lg:col-span-4 lg:col-start-9 font-heyna-body font-light text-base lg:text-lg leading-relaxed opacity-60 self-end">
            Flota propia verificada. Cada equipo sale a obra con operador
            certificado, bitácora de mantenimiento al día y disponibilidad
            confirmada.
          </p>
        </div>

        {/* Grid 3+2 */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-heyna-white/10 border border-heyna-white/10">
          {maquinas.map((m) => (
            <TarjetaMaquina key={m.id} maquina={m} />
          ))}
        </div>

        {/* CTA */}
        <div className="mt-12 flex items-center gap-6">
          <a
            href="#contacto"
            className="inline-flex items-center gap-3 px-8 py-4 border border-heyna-white text-heyna-white font-heyna-display font-bold text-sm uppercase tracking-widest hover:bg-heyna-white hover:text-heyna-black transition-colors"
          >
            [ Cotizar equipo ]
          </a>
          <span className="font-heyna-body text-xs opacity-40 tracking-widest uppercase">
            Respuesta en menos de 24 h
          </span>
        </div>
      </div>
    </section>
  );
}

function TarjetaMaquina({
  maquina,
}: {
  maquina: (typeof maquinas)[0];
}) {
  return (
    <article className="group relative bg-heyna-black overflow-hidden">
      {/* Image */}
      <div className="relative aspect-square overflow-hidden">
        <Image
          src={maquina.imagen}
          alt={`${maquina.tipo} ${maquina.modelo}`}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
        {/* Dark overlay on hover */}
        <div className="absolute inset-0 bg-heyna-black/0 group-hover:bg-heyna-black/30 transition-colors duration-300" />
      </div>

      {/* Info */}
      <div className="p-6 border-t border-heyna-white/10">
        <p className="font-heyna-body text-[10px] tracking-[0.35em] uppercase opacity-50 mb-1">
          {maquina.tipo}
        </p>
        <h3 className="font-heyna-display font-bold text-2xl lg:text-3xl uppercase tracking-tight leading-none group-hover:opacity-70 transition-opacity">
          {maquina.modelo}
        </h3>
      </div>

      {/* Corner accent */}
      <div
        className="absolute top-0 right-0 w-0 h-0 border-t-[40px] border-r-[40px] border-t-transparent border-r-heyna-white/10 group-hover:border-r-heyna-white/20 transition-colors"
        aria-hidden
      />
    </article>
  );
}
