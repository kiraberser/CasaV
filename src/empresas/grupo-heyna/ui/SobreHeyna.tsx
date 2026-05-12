export function SobreHeyna() {
  return (
    <section
      id="sobre"
      className="relative bg-heyna-cream py-24 lg:py-32 overflow-hidden"
    >
      {/* Blueprint grid background */}
      <div className="absolute inset-0 heyna-blueprint pointer-events-none" aria-hidden />

      {/* Floating construction cone decoration */}
      <div
        className="absolute top-20 right-10 lg:right-20 opacity-[0.06] animate-float-gentle pointer-events-none"
        aria-hidden
      >
        <svg viewBox="0 0 80 100" fill="currentColor" className="w-16 h-20 lg:w-24 lg:h-28 text-heyna-orange">
          <polygon points="40,5 65,85 15,85" />
          <rect x="10" y="85" width="60" height="10" rx="3" />
          <rect x="25" y="30" width="30" height="6" rx="2" opacity="0.3" />
          <rect x="22" y="50" width="36" height="6" rx="2" opacity="0.3" />
        </svg>
      </div>

      {/* Floating hard hat decoration */}
      <div
        className="absolute bottom-24 left-6 lg:left-16 opacity-[0.05] animate-float-slow pointer-events-none"
        aria-hidden
      >
        <svg viewBox="0 0 100 80" fill="currentColor" className="w-20 h-16 lg:w-28 lg:h-22 text-heyna-slate">
          <ellipse cx="50" cy="60" rx="45" ry="12" />
          <path d="M15 60 C15 30, 30 10, 50 10 C70 10, 85 30, 85 60" />
          <rect x="10" y="55" width="80" height="10" rx="3" />
        </svg>
      </div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3 mb-8">
              <span className="h-1 w-12 bg-heyna-orange rounded-full" aria-hidden />
              <span className="font-heyna-body text-[10px] tracking-[0.4em] uppercase text-heyna-orange font-semibold">
                Capítulo 03 · Sobre Heyna
              </span>
            </div>
            <h2 className="font-heyna-display font-bold text-4xl lg:text-6xl uppercase leading-[0.95] tracking-tight text-heyna-slate">
              Industria pesada.
              <br />
              <span className="text-heyna-orange">Compromisos reales.</span>
            </h2>
          </div>

          <div className="lg:col-span-7 space-y-6 font-heyna-body font-light text-base lg:text-lg leading-relaxed text-heyna-steel">
            <p>
              Grupo Constructor Heyna nació para resolver un problema concreto: en
              obra, la maquinaria que no llega a tiempo o que llega descompuesta
              cuesta más que la maquinaria misma. Cuesta días, cuesta cuadrillas
              detenidas, cuesta penalizaciones contractuales.
            </p>
            <p>
              Nuestra flota se mantiene bajo un protocolo de revisión documentado.
              Nuestros operadores son certificados con revalidación anual.
              Nuestras cotizaciones son por escrito, con fechas de entrega reales
              y disponibilidad verificada en planta.
            </p>

            <ul className="grid sm:grid-cols-2 gap-x-8 gap-y-6 pt-8 mt-8 border-t border-heyna-orange/20">
              <Punto titulo="Revisión documentada" descripcion="Cada equipo con bitácora de mantenimiento al día." />
              <Punto titulo="Operadores certificados" descripcion="Capacitación STPS vigente, sin excepciones." />
              <Punto titulo="Cobertura regional" descripcion="Veracruz, Puebla y Estado de México con base propia." />
              <Punto titulo="Respuesta 24h" descripcion="Cotización formal en menos de un día hábil." />
            </ul>
          </div>
        </div>
      </div>

      {/* Hazard stripe bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-1.5 heyna-hazard-stripe opacity-40" aria-hidden />
    </section>
  );
}

function Punto({ titulo, descripcion }: { titulo: string; descripcion: string }) {
  return (
    <li className="flex gap-3">
      <div className="flex-shrink-0 mt-1">
        <div className="w-5 h-5 rounded-full bg-heyna-orange/10 flex items-center justify-center">
          <svg viewBox="0 0 16 16" fill="currentColor" className="w-3 h-3 text-heyna-orange">
            <path d="M13.78 4.22a.75.75 0 010 1.06l-7.25 7.25a.75.75 0 01-1.06 0L2.22 9.28a.75.75 0 111.06-1.06L6 10.94l6.72-6.72a.75.75 0 011.06 0z" />
          </svg>
        </div>
      </div>
      <div>
        <h3 className="font-heyna-display font-bold text-sm uppercase tracking-[0.1em] text-heyna-slate mb-1">
          {titulo}
        </h3>
        <p className="text-sm text-heyna-gray leading-relaxed">{descripcion}</p>
      </div>
    </li>
  );
}
