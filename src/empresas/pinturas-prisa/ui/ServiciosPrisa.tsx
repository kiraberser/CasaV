import { pinturasPrisa } from "@/empresas";

const serviciosCompletos = [
  {
    titulo: "Pinturas para interiores y exteriores",
    descripcion:
      "Vinílicas, acrílicas y esmaltes de alta cobertura. Colores a medida con sistema tintométrico.",
    icono: "brocha",
    color: "#E30613",
  },
  {
    titulo: "Impermeabilizantes acrílicos y elastoméricos",
    descripcion:
      "Protección contra filtraciones con garantía de 3 a 10 años. Aplicación y supervisión técnica.",
    icono: "escudo",
    color: "#F25C3D",
  },
  {
    titulo: "Acabados decorativos y texturas",
    descripcion:
      "Texturizados, estucados y acabados especiales que transforman cualquier superficie.",
    icono: "textura",
    color: "#F39200",
  },
  {
    titulo: "Asesoría técnica en obra",
    descripcion:
      "Acompañamiento desde la selección del producto hasta la aplicación final en campo.",
    icono: "asesoria",
    color: "#FFB81C",
  },
  {
    titulo: "Entrega a obra",
    descripcion:
      "Coordinación de entregas según avance, sin paro de cuadrillas por falta de material.",
    icono: "entrega",
    color: "#E30613",
  },
];

export function ServiciosPrisa() {
  return (
    <section
      id="servicios"
      className="relative bg-prisa-navy text-prisa-white py-24 lg:py-32 overflow-hidden"
    >
      {/* Paint splatter pattern */}
      <div className="absolute inset-0 prisa-paint-splatter pointer-events-none" aria-hidden />

      {/* Decorative paint brush - top right */}
      <div
        className="absolute -top-8 -right-8 w-[140px] h-[140px] opacity-[0.04] animate-tool-spin pointer-events-none"
        aria-hidden
      >
        <PaintBrushSVG />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex items-center gap-3 mb-6">
          <span className="h-1 w-12 bg-prisa-yellow rounded-full" aria-hidden />
          <span className="font-prisa-body text-[10px] tracking-[0.5em] uppercase text-prisa-yellow font-semibold">
            Capítulo 02 · Línea de productos
          </span>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 mb-16 lg:mb-20 items-end">
          <h2 className="lg:col-span-7 font-prisa-display font-extrabold text-4xl lg:text-6xl uppercase leading-[1.05] text-prisa-white">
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
          {serviciosCompletos.map((servicio, idx) => (
            <FichaServicio
              key={servicio.titulo}
              numero={String(idx + 1).padStart(2, "0")}
              titulo={servicio.titulo}
              descripcion={servicio.descripcion}
              icono={servicio.icono}
              color={servicio.color}
            />
          ))}
        </div>

        {/* CTA */}
        <div className="mt-14 flex items-center gap-6 flex-wrap">
          <a
            href="#contacto"
            className="inline-flex items-center gap-3 px-8 py-4 bg-prisa-yellow text-prisa-navy font-prisa-display font-bold text-sm uppercase tracking-widest hover:bg-prisa-orange transition-colors rounded-full shadow-lg shadow-prisa-yellow/20"
          >
            Cotizar productos
            <span aria-hidden>→</span>
          </a>
          <span className="font-prisa-body text-xs text-prisa-white/60 tracking-widest uppercase">
            Asesoría sin costo
          </span>
        </div>
      </div>

      {/* Color bar divider */}
      <div className="absolute bottom-0 left-0 right-0 h-1.5 prisa-color-bar" aria-hidden />
    </section>
  );
}

function FichaServicio({
  numero,
  titulo,
  descripcion,
  icono,
  color,
}: {
  numero: string;
  titulo: string;
  descripcion: string;
  icono: string;
  color: string;
}) {
  return (
    <div className="group relative bg-prisa-white/[0.04] border border-prisa-white/10 rounded-2xl p-8 hover:bg-prisa-white/[0.08] hover:border-prisa-yellow/30 transition-all duration-300 overflow-hidden">
      <div className="flex items-center justify-between mb-6">
        <div
          className="w-12 h-12 rounded-full flex items-center justify-center shadow-md"
          style={{ background: color, boxShadow: `0 4px 12px ${color}33` }}
        >
          <span className="font-prisa-display font-bold text-sm text-white">{numero}</span>
        </div>
        <div className="w-10 h-10 flex items-center justify-center text-prisa-yellow opacity-60 group-hover:opacity-100 transition-opacity">
          <ServiceIcon tipo={icono} />
        </div>
      </div>

      <h3 className="font-prisa-display font-bold text-lg lg:text-xl uppercase leading-tight tracking-tight text-prisa-white mb-3">
        {titulo}
      </h3>
      <p className="font-prisa-body text-sm leading-relaxed text-prisa-white/70">
        {descripcion}
      </p>

      {/* Bottom accent bar on hover */}
      <div
        className="absolute bottom-0 left-0 right-0 h-1 scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300"
        style={{ background: color }}
        aria-hidden
      />
    </div>
  );
}

function ServiceIcon({ tipo }: { tipo: string }) {
  switch (tipo) {
    case "brocha":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-7 h-7">
          <path d="M18 4V3a1 1 0 00-1-1H7a1 1 0 00-1 1v1" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="6" y="4" width="12" height="8" rx="1" />
          <path d="M10 12v2a2 2 0 004 0v-2" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="11" y="14" width="2" height="8" rx="0.5" />
        </svg>
      );
    case "escudo":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-7 h-7">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M9 12l2 2 4-4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "textura":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-7 h-7">
          <rect x="3" y="3" width="18" height="18" rx="2" />
          <path d="M3 9h18M3 15h18M9 3v18M15 3v18" strokeLinecap="round" opacity="0.5" />
        </svg>
      );
    case "asesoria":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-7 h-7">
          <path d="M6 18v-1a6 6 0 0112 0v1" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="12" cy="8" r="4" />
          <path d="M20 8h1M3 8h1M12 2v1" strokeLinecap="round" opacity="0.5" />
        </svg>
      );
    case "entrega":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-7 h-7">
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

function PaintBrushSVG() {
  return (
    <svg viewBox="0 0 100 100" fill="currentColor" className="w-full h-full text-prisa-yellow">
      <rect x="42" y="50" width="16" height="45" rx="3" />
      <rect x="38" y="45" width="24" height="8" rx="2" />
      <path d="M35 5 C35 5, 30 25, 35 45 L65 45 C70 25, 65 5, 65 5 Z" />
      <line x1="42" y1="15" x2="42" y2="40" stroke="white" strokeWidth="2" opacity="0.2" />
      <line x1="50" y1="10" x2="50" y2="40" stroke="white" strokeWidth="2" opacity="0.2" />
      <line x1="58" y1="15" x2="58" y2="40" stroke="white" strokeWidth="2" opacity="0.2" />
    </svg>
  );
}
