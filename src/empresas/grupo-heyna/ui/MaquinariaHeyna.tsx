import Image from "next/image";

const maquinas = [
  {
    id: "retro-martillo",
    tipo: "Retroexcavadora B80C 4×4",
    modelo: "Martillo",
    imagen: "/imagenes/heyna/RetroExcavadoraB80C4X4MARTILLO.jpeg",
  },
  {
    id: "retro-extension",
    tipo: "Retroexcavadora B80C 4×4",
    modelo: "Extension",
    imagen: "/imagenes/heyna/RetroExcavadoraB80C4X4EXTENSION.jpeg",
  },
  {
    id: "mini-cargador",
    tipo: "Mini-Cargador",
    modelo: "318-E",
    imagen: "/imagenes/heyna/MiniCargador318-E.jpeg",
  },
  {
    id: "generador",
    tipo: "Generador de Luz",
    modelo: "GEN",
    imagen: "/imagenes/heyna/GeneradorDeLuxGEN.jpeg",
  },
  {
    id: "bailarina",
    tipo: "Bailarina Compactadora",
    modelo: "BA700H",
    imagen: "/imagenes/heyna/BailarinaCompactadoraBA700H.jpeg",
  },
  {
    id: "martillo-demoledor",
    tipo: "Martillo Demoledor",
    modelo: "D25980",
    imagen: "/imagenes/heyna/MartilloDemoledorD25980.jpeg",
  },
  {
    id: "resolvedora",
    tipo: "Resolvedora",
    modelo: "Ultra-10",
    imagen: "/imagenes/heyna/ResolvedoraUltra-10.jpeg",
  },
  {
    id: "kit-andamios",
    tipo: "Kit de Andamios",
    modelo: "Industrial",
    imagen: "/imagenes/heyna/KitDeAndamios.jpeg",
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

        {/* Grid 4+4 desktop, 2 tablet, 1 mobile */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-heyna-white/10 border border-heyna-white/10">
          {maquinas.map((m) => (
            <TarjetaMaquina key={m.id} maquina={m} />
          ))}
        </div>

        {/* CTA */}
        <div className="mt-12 flex items-center gap-6 flex-wrap">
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
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
        />
        {/* Overlay gradient bottom */}
        <div className="absolute inset-0 bg-gradient-to-t from-heyna-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>

      {/* Info */}
      <div className="p-5 border-t border-heyna-white/10">
        <p className="font-heyna-body text-[9px] tracking-[0.35em] uppercase opacity-50 mb-1">
          {maquina.tipo}
        </p>
        <h3 className="font-heyna-display font-bold text-xl lg:text-2xl uppercase tracking-tight leading-none group-hover:opacity-70 transition-opacity">
          {maquina.modelo}
        </h3>
      </div>

      {/* Corner accent */}
      <div
        className="absolute top-0 right-0 w-0 h-0 border-t-[36px] border-r-[36px] border-t-transparent border-r-heyna-white/10 group-hover:border-r-heyna-white/25 transition-colors"
        aria-hidden
      />
    </article>
  );
}
