const serviciosCompletos = [
  {
    titulo: "Cemento, varilla y agregados",
    descripcion:
      "Cemento Holcim, varilla corrugada, grava, arena y block. Todo lo esencial para cimentación y estructura.",
    icono: "cemento",
  },
  {
    titulo: "Herramienta manual y eléctrica",
    descripcion:
      "Taladros, rotomartillos, cortadoras, nivel láser y herramienta de mano profesional.",
    icono: "herramienta",
  },
  {
    titulo: "Plomería y eléctrico",
    descripcion:
      "Tubería, conexiones, cable, interruptores, centros de carga y accesorios completos.",
    icono: "plomeria",
  },
  {
    titulo: "Ferretería en general",
    descripcion:
      "Tornillería, adhesivos, selladores, cintas, abrasivos y todo lo que necesitas para terminar la obra.",
    icono: "ferreteria",
  },
  {
    titulo: "Entrega a obra",
    descripcion:
      "Logística propia con entrega a domicilio. Coordinamos según el avance de tu proyecto.",
    icono: "entrega",
  },
];

export function ServiciosDisensa() {
  return (
    <section
      id="servicios"
      className="relative bg-disensa-redDeep text-disensa-white py-24 lg:py-32 overflow-hidden"
    >
      {/* Brick pattern */}
      <div className="absolute inset-0 disensa-brick-pattern pointer-events-none" aria-hidden />

      {/* Decorative wrench - top right */}
      <div
        className="absolute -top-8 -right-8 w-[120px] h-[120px] opacity-[0.04] animate-tool-spin pointer-events-none"
        aria-hidden
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-full h-full text-disensa-yellow">
          <path d="M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94l-6.91 6.91a2.12 2.12 0 01-3-3l6.91-6.91a6 6 0 017.94-7.94l-3.76 3.76z" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex items-center gap-3 mb-6">
          <span className="h-1 w-12 bg-disensa-yellow rounded-full" aria-hidden />
          <span className="font-disensa-body font-bold text-[10px] tracking-[0.4em] uppercase text-disensa-yellow">
            Capítulo 02 · Lo que vendemos
          </span>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 mb-16 lg:mb-20 items-end">
          <h2 className="lg:col-span-7 font-disensa-display font-black text-4xl lg:text-6xl leading-[1.05] text-disensa-white">
            todo el material.
            <br />
            <span className="text-disensa-yellow">una sola parada.</span>
          </h2>
          <p className="lg:col-span-5 font-disensa-body text-base lg:text-lg leading-relaxed text-disensa-white/80">
            Catálogo completo respaldado por Holcim. Precios de mayoreo, stock
            garantizado y entrega a tu obra sin pretextos.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {serviciosCompletos.map((servicio, idx) => (
            <FichaServicio
              key={servicio.titulo}
              numero={String(idx + 1).padStart(2, "0")}
              titulo={servicio.titulo}
              descripcion={servicio.descripcion}
              icono={servicio.icono}
            />
          ))}
        </div>

        {/* CTA */}
        <div className="mt-14 flex items-center gap-6 flex-wrap">
          <a
            href="#contacto"
            className="inline-flex items-center gap-3 px-8 py-4 bg-disensa-yellow text-disensa-red font-disensa-display font-extrabold text-sm uppercase tracking-widest hover:bg-disensa-yellowDeep transition-colors rounded-lg shadow-lg shadow-disensa-shadow/30"
          >
            Pedir cotización
            <span aria-hidden>→</span>
          </a>
          <span className="font-disensa-body font-bold text-xs text-disensa-white/60 tracking-widest uppercase">
            Precios de mayoreo disponibles
          </span>
        </div>
      </div>

      {/* Yellow construction bar at bottom */}
      <div className="absolute bottom-0 left-0 right-0" aria-hidden>
        <div className="h-2 bg-disensa-yellow" />
      </div>
    </section>
  );
}

function FichaServicio({
  numero,
  titulo,
  descripcion,
  icono,
}: {
  numero: string;
  titulo: string;
  descripcion: string;
  icono: string;
}) {
  return (
    <div className="group relative bg-disensa-white text-disensa-red rounded-2xl p-8 hover:scale-[1.02] transition-all duration-300 shadow-xl shadow-disensa-shadow/20 overflow-hidden">
      <div className="flex items-start justify-between mb-6">
        <div className="w-14 h-14 rounded-xl bg-disensa-yellow flex items-center justify-center shadow-sm">
          <ServiceIcon tipo={icono} />
        </div>
        <span className="font-disensa-display font-extrabold text-disensa-red/20 text-2xl">
          {numero}
        </span>
      </div>
      <h3 className="font-disensa-display font-extrabold text-xl lg:text-2xl leading-tight mb-3 text-disensa-red">
        {titulo}
      </h3>
      <p className="font-disensa-body text-sm text-disensa-red/70 leading-relaxed">
        {descripcion}
      </p>

      {/* Bottom accent on hover */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-disensa-yellow scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300" aria-hidden />
    </div>
  );
}

function ServiceIcon({ tipo }: { tipo: string }) {
  switch (tipo) {
    case "cemento":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="#E63946" strokeWidth="1.5" className="w-7 h-7">
          <rect x="4" y="8" width="16" height="14" rx="1" />
          <path d="M8 8V5a4 4 0 018 0v3" strokeLinecap="round" />
          <path d="M4 14h16" strokeLinecap="round" opacity="0.5" />
          <path d="M12 14v8" strokeLinecap="round" opacity="0.5" />
        </svg>
      );
    case "herramienta":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="#E63946" strokeWidth="1.5" className="w-7 h-7">
          <path d="M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94l-6.91 6.91a2.12 2.12 0 01-3-3l6.91-6.91a6 6 0 017.94-7.94l-3.76 3.76z" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "plomeria":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="#E63946" strokeWidth="1.5" className="w-7 h-7">
          <path d="M6 12h4v8H6zM14 8h4v12h-4z" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M10 16h4" strokeLinecap="round" />
          <path d="M4 12h2M18 8h2" strokeLinecap="round" />
          <path d="M8 4v8M16 4v4" strokeLinecap="round" />
        </svg>
      );
    case "ferreteria":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="#E63946" strokeWidth="1.5" className="w-7 h-7">
          <circle cx="12" cy="12" r="3" />
          <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "entrega":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="#E63946" strokeWidth="1.5" className="w-7 h-7">
          <rect x="1" y="6" width="15" height="10" rx="1" />
          <path d="M16 10h4l3 3v3h-7V10z" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="5.5" cy="18.5" r="2.5" />
          <circle cx="18.5" cy="18.5" r="2.5" />
        </svg>
      );
    default:
      return null;
  }
}
