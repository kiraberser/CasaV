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
    id: "disensa-1",
    titulo: "Cemento y agregados",
    imagen: "/imagenes/disensa/cemento-agregados.jpeg",
    categoria: "Materiales",
  },
  {
    id: "disensa-2",
    titulo: "Herramientas profesionales",
    imagen: "/imagenes/disensa/herramientas.jpeg",
    categoria: "Herramienta",
  },
  {
    id: "disensa-3",
    titulo: "Material eléctrico",
    imagen: "/imagenes/disensa/material-electrico.jpeg",
    categoria: "Eléctrico",
  },
  {
    id: "disensa-4",
    titulo: "Plomería completa",
    imagen: "/imagenes/disensa/plomeria.jpeg",
    categoria: "Plomería",
  },
  {
    id: "disensa-5",
    titulo: "Entrega a obra",
    imagen: "/imagenes/disensa/entrega-obra.jpeg",
    categoria: "Servicio",
  },
  {
    id: "disensa-6",
    titulo: "Nuestro almacén",
    imagen: "/imagenes/disensa/almacen.jpeg",
    categoria: "Tienda",
  },
];

export function GaleriaDisensa() {
  return (
    <section
      id="galeria"
      className="relative bg-disensa-white py-24 lg:py-32 overflow-hidden"
    >
      {/* Block grid background */}
      <div className="absolute inset-0 disensa-block-grid pointer-events-none" aria-hidden />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex items-center gap-3 mb-6">
          <span className="h-1 w-12 bg-disensa-red rounded-full" aria-hidden />
          <span className="font-disensa-body font-bold text-[10px] tracking-[0.4em] uppercase text-disensa-red">
            Capítulo 04 · Galería
          </span>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 mb-16">
          <h2 className="lg:col-span-7 font-disensa-display font-black text-4xl lg:text-6xl leading-[1.05] text-disensa-red">
            lo que encuentras
            <br />
            <span className="text-disensa-yellowDeep">en nuestra tienda.</span>
          </h2>
          <p className="lg:col-span-4 lg:col-start-9 font-disensa-body text-base lg:text-lg leading-relaxed text-disensa-red/70 self-end">
            Conoce nuestro catálogo, instalaciones y la calidad de servicio que
            nos distingue.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {fotos.map((foto) => (
            <TarjetaFoto key={foto.id} foto={foto} />
          ))}
        </div>
      </div>

      {/* Yellow bar at bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-disensa-yellow" aria-hidden />
    </section>
  );
}

function TarjetaFoto({ foto }: { foto: FotoGaleria }) {
  return (
    <article className="group relative rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 bg-white">
      {/* Yellow accent top bar */}
      <div className="h-1 bg-disensa-yellow" aria-hidden />

      {/* Image */}
      <div className="relative aspect-[4/3] overflow-hidden bg-disensa-red/5">
        <Image
          src={foto.imagen}
          alt={foto.titulo}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />

        {/* Category badge */}
        <div className="absolute top-3 left-3 px-3 py-1 bg-disensa-red text-disensa-white text-[10px] font-disensa-body font-bold uppercase tracking-wider rounded-full shadow-sm">
          {foto.categoria}
        </div>
      </div>

      {/* Title */}
      <div className="p-5">
        <h3 className="font-disensa-display font-bold text-base leading-tight text-disensa-red">
          {foto.titulo}
        </h3>
      </div>
    </article>
  );
}
