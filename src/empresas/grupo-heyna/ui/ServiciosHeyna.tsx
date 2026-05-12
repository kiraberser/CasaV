import { grupoHeyna } from "@/empresas";

const serviciosCompletos = [
  {
    titulo: "Excavadoras y retroexcavadoras",
    descripcion: "Equipos pesados para movimiento de tierra, zanjas y cimentaciones profundas.",
    icono: "excavadora",
  },
  {
    titulo: "Montacargas y plataformas",
    descripcion: "Elevación y transporte de materiales en obra con capacidad industrial.",
    icono: "montacarga",
  },
  {
    titulo: "Equipo menor de obra",
    descripcion: "Cortadoras, compactadoras, generadores y herramienta eléctrica profesional.",
    icono: "herramienta",
  },
  {
    titulo: "Operadores certificados",
    descripcion: "Personal con capacitación STPS vigente y experiencia comprobable en campo.",
    icono: "operador",
  },
  {
    titulo: "Mantenimiento incluido",
    descripcion: "Bitácora de servicio al día. Si falla en obra, reponemos sin costo extra.",
    icono: "mantenimiento",
  },
  {
    titulo: "Logística y traslado",
    descripcion: "Entrega y recogida del equipo en tu obra. Cobertura regional garantizada.",
    icono: "logistica",
  },
];

export function ServiciosHeyna() {
  return (
    <section
      id="servicios"
      className="relative bg-white py-24 lg:py-32 overflow-hidden"
    >
      {/* Decorative gear - top left */}
      <div
        className="absolute -top-12 -left-12 w-[180px] h-[180px] opacity-[0.04] animate-gear-spin pointer-events-none"
        aria-hidden
      >
        <svg viewBox="0 0 100 100" fill="currentColor" className="w-full h-full text-heyna-orange">
          <path d="M50 30a20 20 0 1 0 0 40 20 20 0 0 0 0-40zm0 30a10 10 0 1 1 0-20 10 10 0 0 1 0 20z" />
          <path d="M54 4h-8v12.1a26.1 26.1 0 0 0-10.4 4.3L27.1 12 21.4 20l8.5 8.5A26 26 0 0 0 24 38.9H12v8h12a26 26 0 0 0 5.9 10.4L21.4 66 27 71.6l8.5-8.5a26.1 26.1 0 0 0 10.5 4.3V80h8V67.4a26.1 26.1 0 0 0 10.4-4.3L73 71.6 78.6 66l-8.5-8.5A26 26 0 0 0 76 47h12v-8H76a26 26 0 0 0-5.9-10.4L78.6 20 73 14.4l-8.5 8.5A26.1 26.1 0 0 0 54 18.6V4z" />
        </svg>
      </div>

      {/* Decorative gear - bottom right */}
      <div
        className="absolute -bottom-16 -right-16 w-[220px] h-[220px] opacity-[0.03] animate-gear-spin-reverse pointer-events-none"
        aria-hidden
      >
        <svg viewBox="0 0 100 100" fill="currentColor" className="w-full h-full text-heyna-slate">
          <path d="M50 30a20 20 0 1 0 0 40 20 20 0 0 0 0-40zm0 30a10 10 0 1 1 0-20 10 10 0 0 1 0 20z" />
          <path d="M54 4h-8v12.1a26.1 26.1 0 0 0-10.4 4.3L27.1 12 21.4 20l8.5 8.5A26 26 0 0 0 24 38.9H12v8h12a26 26 0 0 0 5.9 10.4L21.4 66 27 71.6l8.5-8.5a26.1 26.1 0 0 0 10.5 4.3V80h8V67.4a26.1 26.1 0 0 0 10.4-4.3L73 71.6 78.6 66l-8.5-8.5A26 26 0 0 0 76 47h12v-8H76a26 26 0 0 0-5.9-10.4L78.6 20 73 14.4l-8.5 8.5A26.1 26.1 0 0 0 54 18.6V4z" />
        </svg>
      </div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex items-center gap-3 mb-6">
          <span className="h-1 w-12 bg-heyna-orange rounded-full" aria-hidden />
          <span className="font-heyna-body text-[10px] tracking-[0.4em] uppercase text-heyna-orange font-semibold">
            Capítulo 02 · Servicios
          </span>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 mb-16 lg:mb-20">
          <h2 className="lg:col-span-7 font-heyna-display font-bold text-4xl lg:text-6xl uppercase leading-[0.95] tracking-tight text-heyna-slate">
            Equipo verificado.
            <br />
            <span className="text-heyna-orange">Sin sorpresas en obra.</span>
          </h2>
          <p className="lg:col-span-5 lg:col-start-8 font-heyna-body font-light text-base lg:text-lg leading-relaxed text-heyna-gray self-end">
            Cada máquina pasa por revisión antes de salir. Cada operador tiene
            certificación vigente. Cada cotización trae fechas reales de
            disponibilidad.
          </p>
        </div>

        {/* Service cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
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
      </div>

      {/* Road divider at bottom */}
      <div className="mt-24 lg:mt-32" aria-hidden>
        <div className="h-3 bg-gray-400" />
        <div className="h-[3px] bg-gray-300 overflow-hidden">
          <div className="heyna-road-dashes h-full w-[200%] flex-shrink-0" />
        </div>
        <div className="h-3 bg-gray-400" />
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
    <div className="group relative bg-heyna-gray-light rounded-xl p-8 hover:bg-white hover:shadow-lg transition-all duration-300 border border-transparent hover:border-heyna-orange/20 overflow-hidden">
      {/* Number */}
      <div className="flex items-center justify-between mb-6">
        <div className="w-12 h-12 rounded-full bg-heyna-orange flex items-center justify-center shadow-md shadow-heyna-orange/20">
          <span className="font-heyna-display font-bold text-sm text-white">{numero}</span>
        </div>
        <div className="w-10 h-10 flex items-center justify-center text-heyna-orange opacity-60 group-hover:opacity-100 transition-opacity">
          <ServiceIcon tipo={icono} />
        </div>
      </div>

      <h3 className="font-heyna-display font-bold text-lg lg:text-xl uppercase leading-tight tracking-tight text-heyna-slate mb-3">
        {titulo}
      </h3>
      <p className="font-heyna-body text-sm leading-relaxed text-heyna-gray">
        {descripcion}
      </p>

      {/* Bottom accent bar on hover */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-heyna-orange scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300" aria-hidden />
    </div>
  );
}

function ServiceIcon({ tipo }: { tipo: string }) {
  switch (tipo) {
    case "excavadora":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-7 h-7">
          <path d="M3 20h4l2-4h6l2 4h4" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="7" y="12" width="10" height="4" rx="1" />
          <path d="M14 12V6l4-3v3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "montacarga":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-7 h-7">
          <rect x="2" y="10" width="14" height="8" rx="2" />
          <circle cx="6" cy="20" r="2" />
          <circle cx="12" cy="20" r="2" />
          <path d="M18 18V4h4v2h-2v12" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M18 8h4" strokeLinecap="round" />
        </svg>
      );
    case "herramienta":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-7 h-7">
          <path d="M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94l-6.91 6.91a2.12 2.12 0 01-3-3l6.91-6.91a6 6 0 017.94-7.94l-3.76 3.76z" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "operador":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-7 h-7">
          <path d="M6 18v-1a6 6 0 0112 0v1" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M12 14a4 4 0 100-8" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M8 6h8a2 2 0 012 2H6a2 2 0 012-2z" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M6 8V6" strokeLinecap="round" />
          <path d="M18 8V6" strokeLinecap="round" />
        </svg>
      );
    case "mantenimiento":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-7 h-7">
          <circle cx="12" cy="12" r="3" />
          <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "logistica":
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
