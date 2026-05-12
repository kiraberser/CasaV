import Image from "next/image";

type FotoGaleria = {
  id: string;
  titulo: string;
  imagen: string;
  categoria: string;
};

const fotos: FotoGaleria[] = [
  // Placeholder entries — replace images with real photos
  {
    id: "prisa-1",
    titulo: "Fachada residencial",
    imagen: "/imagenes/prisa/fachada-residencial.jpeg",
    categoria: "Exteriores",
  },
  {
    id: "prisa-2",
    titulo: "Acabado interior",
    imagen: "/imagenes/prisa/acabado-interior.jpeg",
    categoria: "Interiores",
  },
  {
    id: "prisa-3",
    titulo: "Impermeabilización de azotea",
    imagen: "/imagenes/prisa/impermeabilizacion.jpeg",
    categoria: "Impermeabilizantes",
  },
  {
    id: "prisa-4",
    titulo: "Texturizado decorativo",
    imagen: "/imagenes/prisa/texturizado.jpeg",
    categoria: "Texturas",
  },
  {
    id: "prisa-5",
    titulo: "Pintura comercial",
    imagen: "/imagenes/prisa/pintura-comercial.jpeg",
    categoria: "Exteriores",
  },
  {
    id: "prisa-6",
    titulo: "Aplicación profesional",
    imagen: "/imagenes/prisa/aplicacion-profesional.jpeg",
    categoria: "Interiores",
  },
];

export function GaleriaPrisa() {
  return (
    <section
      id="galeria"
      className="relative bg-prisa-white py-24 lg:py-32 overflow-hidden"
    >
      {/* Subtle paint pattern */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage:
            "radial-gradient(circle, #15366B 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
        aria-hidden
      />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex items-center gap-3 mb-6">
          <span className="h-1 w-12 bg-prisa-navy rounded-full" aria-hidden />
          <span className="font-prisa-body text-[10px] tracking-[0.5em] uppercase text-prisa-navy font-semibold">
            Capítulo 04 · Galería
          </span>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 mb-16">
          <h2 className="lg:col-span-7 font-prisa-display font-extrabold text-4xl lg:text-6xl uppercase leading-[1.05] text-prisa-navy">
            Nuestro trabajo
            <br />
            <span className="text-prisa-red">habla por sí solo.</span>
          </h2>
          <p className="lg:col-span-4 lg:col-start-9 font-prisa-body text-base lg:text-lg leading-relaxed text-prisa-navy/70 self-end">
            Proyectos reales con productos que distribuimos. Cada foto es un
            resultado verificado en campo.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {fotos.map((foto) => (
            <TarjetaFoto key={foto.id} foto={foto} />
          ))}
        </div>
      </div>

      {/* Color bar at bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-1 prisa-color-bar" aria-hidden />
    </section>
  );
}

function TarjetaFoto({ foto }: { foto: FotoGaleria }) {
  return (
    <article className="group relative rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100 hover:-translate-y-1 bg-white">
      {/* Color accent top bar */}
      <div className="h-1 bg-gradient-to-r from-prisa-red via-prisa-coral to-prisa-yellow" aria-hidden />

      {/* Image */}
      <div className="relative aspect-[4/3] overflow-hidden bg-prisa-navy/5">
        <Image
          src={foto.imagen}
          alt={foto.titulo}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />

        {/* Category badge */}
        <div className="absolute top-3 left-3 px-3 py-1 bg-prisa-navy text-prisa-white text-[10px] font-prisa-body font-bold uppercase tracking-wider rounded-full shadow-sm">
          {foto.categoria}
        </div>
      </div>

      {/* Title */}
      <div className="p-5">
        <h3 className="font-prisa-display font-bold text-base uppercase tracking-tight leading-tight text-prisa-navy">
          {foto.titulo}
        </h3>
      </div>
    </article>
  );
}
