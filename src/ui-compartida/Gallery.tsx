import Image from "next/image";

const fotos = [
  { src: "/gallery/DisensaSucursal.webp", alt: "Fachada sucursal Disensa", span: "md:col-span-2 md:row-span-2" },
  { src: "/gallery/CamionGrupoHeyna.webp", alt: "Camión de flota Grupo Heyna", span: "" },
  { src: "/gallery/EscabadoraAmarilla.webp", alt: "Excavadora en obra", span: "" },
  { src: "/gallery/PinturasPrisaAdentro.webp", alt: "Interior sucursal Pinturas Prisa", span: "md:col-span-2" },
  { src: "/gallery/LadrillosDisensa.webp", alt: "Ladrillos y materiales Disensa", span: "" },
  { src: "/gallery/DisensaSucursalAdentro.webp", alt: "Interior sucursal Disensa", span: "" },
  { src: "/gallery/EventoSantaCruz.webp", alt: "Evento Santa Cruz — Grupo Heyna", span: "md:col-span-2" },
];

export function Gallery() {
  return (
    <section id="galeria" className="py-24 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex items-center gap-3 mb-6">
          <span className="h-px w-12 bg-gcv-green" aria-hidden />
          <span className="font-display text-[10px] tracking-[0.3em] uppercase text-gcv-green">
            Galería
          </span>
        </div>

        <h2 className="font-serif font-light text-4xl lg:text-6xl leading-[1.05] tracking-tightest mb-14 max-w-3xl text-gcv-charcoal">
          Nuestro trabajo{" "}
          <span className="italic text-gcv-green">habla por sí mismo.</span>
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 auto-rows-[180px] md:auto-rows-[220px]">
          {fotos.map((f) => (
            <div
              key={f.src}
              className={`relative overflow-hidden rounded-2xl group ${f.span}`}
            >
              <Image
                src={f.src}
                alt={f.alt}
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                unoptimized
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <span className="absolute bottom-3 left-4 text-white text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300 drop-shadow-md">
                {f.alt}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
