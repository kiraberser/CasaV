import Image from "next/image";

export function HeroHeyna() {
  return (
    <section
      id="inicio"
      className="relative min-h-screen flex flex-col justify-center overflow-hidden"
      style={{
        background: "linear-gradient(135deg, #FF3D00 0%, #D63400 50%, #0F172A 100%)",
      }}
    >
      {/* Hazard stripe top bar */}
      <div
        className="absolute top-0 left-0 right-0 h-2 heyna-hazard-stripe z-10"
        aria-hidden
      />

      {/* Blueprint grid overlay */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.08]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.4) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
        aria-hidden
      />

      {/* Gear decoration - top right */}
      <div
        className="absolute -top-20 -right-20 lg:top-10 lg:right-10 w-[200px] h-[200px] lg:w-[300px] lg:h-[300px] opacity-[0.08] animate-gear-spin pointer-events-none"
        aria-hidden
      >
        <GearSVG />
      </div>

      {/* Gear decoration - bottom left */}
      <div
        className="absolute -bottom-16 -left-16 w-[160px] h-[160px] lg:w-[220px] lg:h-[220px] opacity-[0.06] animate-gear-spin-reverse pointer-events-none"
        aria-hidden
      >
        <GearSVG />
      </div>

      {/* Excavator silhouette - right side */}
      <div
        className="absolute bottom-12 right-0 w-[300px] h-[200px] lg:w-[500px] lg:h-[300px] opacity-[0.07] pointer-events-none"
        aria-hidden
      >
        <ExcavatorSVG />
      </div>

      {/* Dust particles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden>
        <div className="absolute bottom-0 left-[10%] w-2 h-2 bg-white/30 rounded-full animate-dust-1" />
        <div className="absolute bottom-0 left-[30%] w-1.5 h-1.5 bg-white/20 rounded-full animate-dust-2" />
        <div className="absolute bottom-0 left-[55%] w-1 h-1 bg-white/25 rounded-full animate-dust-3" />
        <div className="absolute bottom-0 left-[75%] w-2 h-2 bg-white/15 rounded-full animate-dust-1" style={{ animationDelay: "3s" }} />
        <div className="absolute bottom-0 left-[90%] w-1.5 h-1.5 bg-white/20 rounded-full animate-dust-2" style={{ animationDelay: "5s" }} />
      </div>

      {/* Main content - two column layout */}
      <div className="relative max-w-7xl mx-auto px-6 lg:px-12 w-full pt-32 pb-24 lg:pt-40 lg:pb-32">
        <div className="flex items-center gap-3 mb-12 lg:mb-16">
          <span className="h-px w-12 bg-white/60" aria-hidden />
          <span className="font-heyna-body text-[10px] tracking-[0.4em] uppercase text-white/70">
            División · Maquinaria Pesada
          </span>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left column - text content */}
          <div>
            <h1 className="font-heyna-display font-bold text-4xl sm:text-5xl lg:text-7xl leading-[0.95] tracking-tight mb-8 uppercase text-white">
              Maquinaria lista.
              <br />
              <span className="text-white/60">Obra que avanza.</span>
            </h1>
            <p className="font-heyna-body font-light text-base lg:text-xl leading-relaxed text-white/80 max-w-xl mb-10">
              Renta de maquinaria pesada y equipo menor para obra civil, vivienda
              e infraestructura. Flota verificada, operadores certificados,
              respuesta medible.
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href="#contacto"
                className="inline-flex items-center gap-3 px-8 py-4 bg-white text-heyna-orange font-heyna-display font-bold text-sm uppercase tracking-[0.2em] hover:bg-heyna-cream transition-colors rounded-lg shadow-lg"
              >
                Cotizar equipo
                <span aria-hidden>→</span>
              </a>
              <a
                href="#maquinaria"
                className="inline-flex items-center gap-3 px-8 py-4 border-2 border-white/40 text-white font-heyna-display font-medium text-sm uppercase tracking-[0.2em] hover:border-white hover:bg-white/10 transition-colors rounded-lg"
              >
                Ver flota
              </a>
            </div>
          </div>

          {/* Right column - logo */}
          <div className="flex justify-center lg:justify-end">
            <Image
              src="/logos/GrupoHeyna.webp"
              alt="Grupo Constructor Heyna"
              width={280}
              height={280}
              className="object-contain rounded-2xl shadow-2xl w-[200px] h-[200px] lg:w-[280px] lg:h-[280px]"
              priority
            />
          </div>
        </div>

        {/* Stats bar */}
        <div className="mt-16 lg:mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 pt-8 border-t-2 border-white/20">
          <Stat numero="20+" label="Obras servidas" />
          <Stat numero="24h" label="Tiempo de respuesta" />
          <Stat numero="100%" label="Operadores certificados" />
          <Stat numero="8" label="Equipos en flota" />
        </div>
      </div>

      {/* Road divider at bottom */}
      <div className="absolute bottom-0 left-0 right-0" aria-hidden>
        <div className="h-3 bg-gray-600" />
        <div className="h-1 bg-gray-500 flex overflow-hidden">
          <div className="heyna-road-dashes h-full w-[200%] flex-shrink-0" />
        </div>
        <div className="h-3 bg-gray-600" />
      </div>
    </section>
  );
}

function Stat({ numero, label }: { numero: string; label: string }) {
  return (
    <div className="relative pl-4 border-l-2 border-white/30">
      <div className="font-heyna-display font-bold text-3xl lg:text-5xl leading-none mb-2 text-white">
        {numero}
      </div>
      <div className="font-heyna-body text-[10px] uppercase tracking-[0.3em] text-white/60">
        {label}
      </div>
    </div>
  );
}

function GearSVG() {
  return (
    <svg viewBox="0 0 100 100" fill="currentColor" className="w-full h-full text-white">
      <path d="M50 30a20 20 0 1 0 0 40 20 20 0 0 0 0-40zm0 30a10 10 0 1 1 0-20 10 10 0 0 1 0 20z" />
      <path d="M54 4h-8v12.1a26.1 26.1 0 0 0-10.4 4.3L27.1 12 21.4 20l8.5 8.5A26 26 0 0 0 24 38.9H12v8h12a26 26 0 0 0 5.9 10.4L21.4 66 27 71.6l8.5-8.5a26.1 26.1 0 0 0 10.5 4.3V80h8V67.4a26.1 26.1 0 0 0 10.4-4.3L73 71.6 78.6 66l-8.5-8.5A26 26 0 0 0 76 47h12v-8H76a26 26 0 0 0-5.9-10.4L78.6 20 73 14.4l-8.5 8.5A26.1 26.1 0 0 0 54 18.6V4z" />
    </svg>
  );
}

function ExcavatorSVG() {
  return (
    <svg viewBox="0 0 500 300" fill="currentColor" className="w-full h-full text-white">
      <rect x="20" y="200" width="200" height="60" rx="8" />
      <rect x="40" y="160" width="120" height="50" rx="6" />
      <rect x="50" y="170" width="40" height="30" rx="2" opacity="0.5" />
      <circle cx="60" cy="280" r="30" />
      <circle cx="60" cy="280" r="18" opacity="0.3" />
      <circle cx="140" cy="280" r="30" />
      <circle cx="140" cy="280" r="18" opacity="0.3" />
      <circle cx="180" cy="280" r="20" />
      <circle cx="180" cy="280" r="12" opacity="0.3" />
      <rect x="130" y="100" width="16" height="70" rx="4" transform="rotate(-30 138 135)" />
      <rect x="160" y="30" width="12" height="90" rx="3" transform="rotate(15 166 75)" />
      <rect x="190" y="10" width="50" height="14" rx="3" transform="rotate(15 215 17)" />
    </svg>
  );
}
