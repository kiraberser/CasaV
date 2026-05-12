import Image from "next/image";

export function HeroDisensa() {
  return (
    <section
      id="inicio"
      className="relative min-h-screen flex flex-col justify-center overflow-hidden"
      style={{
        background:
          "linear-gradient(135deg, #E63946 0%, #C2293A 50%, #1A1A2E 100%)",
      }}
    >
      {/* Brick pattern overlay */}
      <div className="absolute inset-0 disensa-brick-pattern pointer-events-none" aria-hidden />

      {/* Measure tape top bar */}
      <div
        className="absolute top-0 left-0 right-0 h-2 overflow-hidden"
        aria-hidden
      >
        <div className="disensa-measure-tape h-full w-[200%] animate-measure-slide" />
      </div>

      {/* Wrench decoration - top right */}
      <div
        className="absolute -top-16 -right-16 lg:top-10 lg:right-10 w-[180px] h-[180px] lg:w-[260px] lg:h-[260px] opacity-[0.07] animate-tool-spin pointer-events-none"
        aria-hidden
      >
        <WrenchSVG />
      </div>

      {/* Hammer decoration - bottom left */}
      <div
        className="absolute -bottom-12 -left-12 w-[140px] h-[140px] lg:w-[200px] lg:h-[200px] opacity-[0.05] animate-tool-spin-reverse pointer-events-none"
        aria-hidden
      >
        <HammerSVG />
      </div>

      {/* Building silhouette - right side */}
      <div
        className="absolute bottom-8 right-0 w-[250px] h-[200px] lg:w-[420px] lg:h-[300px] opacity-[0.06] pointer-events-none"
        aria-hidden
      >
        <BuildingSVG />
      </div>

      {/* Floating dust/cement particles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden>
        <div className="absolute bottom-0 left-[12%] w-2 h-2 bg-disensa-yellow/30 rounded-full animate-dust-1" />
        <div className="absolute bottom-0 left-[28%] w-1.5 h-1.5 bg-white/20 rounded-full animate-dust-2" />
        <div className="absolute bottom-0 left-[52%] w-1 h-1 bg-disensa-yellow/25 rounded-full animate-dust-3" />
        <div className="absolute bottom-0 left-[78%] w-2 h-2 bg-white/15 rounded-full animate-dust-1" style={{ animationDelay: "3s" }} />
        <div className="absolute bottom-0 left-[88%] w-1.5 h-1.5 bg-disensa-yellow/20 rounded-full animate-dust-2" style={{ animationDelay: "5s" }} />
      </div>

      {/* Main content - two column layout */}
      <div className="relative max-w-7xl mx-auto px-6 lg:px-12 w-full pt-32 pb-24 lg:pt-40 lg:pb-32">
        <div className="flex items-center gap-3 mb-12 lg:mb-16">
          <span className="h-px w-12 bg-disensa-yellow" aria-hidden />
          <span className="font-disensa-body font-bold text-[10px] tracking-[0.4em] uppercase text-disensa-yellow">
            División · Materiales
          </span>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left column - text content */}
          <div>
            <h1 className="font-disensa-display font-black text-4xl sm:text-5xl lg:text-7xl leading-[0.95] tracking-tight mb-8 text-disensa-white">
              todo lo que necesitas
              <br />
              <span className="text-disensa-yellow">para construir.</span>
            </h1>
            <p className="font-disensa-body text-base lg:text-xl leading-relaxed text-disensa-white/80 max-w-xl mb-10">
              Ferretería profesional y centro de materiales para construcción.
              Catálogo amplio, precios competitivos para mayoreo y obra, entrega a
              domicilio y atención técnica especializada para contratistas y
              maestros de obra.
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href="#contacto"
                className="inline-flex items-center gap-3 px-8 py-4 bg-disensa-yellow text-disensa-red font-disensa-display font-extrabold text-sm uppercase tracking-[0.15em] hover:bg-disensa-yellowDeep transition-colors rounded-lg shadow-lg shadow-disensa-shadow/40"
              >
                Cotizar materiales
                <span aria-hidden>→</span>
              </a>
              <a
                href="#servicios"
                className="inline-flex items-center gap-3 px-8 py-4 border-2 border-disensa-white/40 text-disensa-white font-disensa-display font-bold text-sm uppercase tracking-[0.15em] rounded-lg hover:border-disensa-white hover:bg-disensa-white/10 transition-colors"
              >
                Ver catálogo
              </a>
            </div>
          </div>

          {/* Right column - logo */}
          <div className="flex justify-center lg:justify-end">
            <div className="relative">
              <div className="absolute -top-6 -left-6 w-16 h-16 rounded-xl bg-disensa-yellow/10 blur-lg animate-color-pulse" aria-hidden />
              <div className="absolute -bottom-8 -right-8 w-20 h-20 rounded-xl bg-disensa-yellow/15 blur-xl animate-color-pulse-slow" aria-hidden />

              <Image
                src="/logos/disensa.jpeg"
                alt="Disensa"
                width={280}
                height={280}
                className="object-contain rounded-2xl shadow-2xl w-[200px] h-[200px] lg:w-[280px] lg:h-[280px]"
                priority
              />
            </div>
          </div>
        </div>

        {/* Stats bar */}
        <div className="mt-16 lg:mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 pt-8 border-t border-disensa-white/20">
          <Stat numero="500+" label="Productos en catálogo" />
          <Stat numero="24h" label="Tiempo de entrega" />
          <Stat numero="100%" label="Calidad Holcim" />
          <Stat numero="0" label="Pedidos sin atender" />
        </div>
      </div>

      {/* Construction base bar at bottom */}
      <div className="absolute bottom-0 left-0 right-0" aria-hidden>
        <div className="h-2 bg-disensa-yellow" />
        <div className="h-1 bg-disensa-yellowDeep" />
      </div>
    </section>
  );
}

function Stat({ numero, label }: { numero: string; label: string }) {
  return (
    <div className="relative pl-4 border-l-2 border-disensa-yellow/40">
      <div className="font-disensa-display font-black text-3xl lg:text-5xl leading-none mb-2 text-disensa-white">
        {numero}
      </div>
      <div className="font-disensa-body font-bold text-[10px] uppercase tracking-[0.3em] text-disensa-white/60">
        {label}
      </div>
    </div>
  );
}

function WrenchSVG() {
  return (
    <svg viewBox="0 0 100 100" fill="currentColor" className="w-full h-full text-disensa-white">
      <path d="M75 10c-11 0-20 9-20 20 0 3 .7 5.8 1.9 8.4L25 70.4c-2.6-1.2-5.4-1.9-8.4-1.9C5.6 68.5 0 78.5 0 88.5h10c0-5 3-8.5 6.6-8.5 3.6 0 6.6 3.5 6.6 8.5 0 2-1 4.5-1 4.5l8 4s2-3 2-8.5c0-3-0.7-5.8-1.9-8.4L62.3 48.1c2.6 1.2 5.4 1.9 8.4 1.9 11 0 20-9 20-20s-9-20-20-20zm0 30c-5.5 0-10-4.5-10-10s4.5-10 10-10 10 4.5 10 10-4.5 10-10 10z" transform="scale(0.9) translate(5,5)" />
    </svg>
  );
}

function HammerSVG() {
  return (
    <svg viewBox="0 0 100 100" fill="currentColor" className="w-full h-full text-disensa-yellow">
      <rect x="44" y="40" width="12" height="55" rx="3" transform="rotate(-30 50 67)" />
      <rect x="25" y="12" width="50" height="22" rx="4" transform="rotate(-30 50 23)" />
      <rect x="60" y="8" width="20" height="30" rx="3" transform="rotate(-30 70 23)" />
    </svg>
  );
}

function BuildingSVG() {
  return (
    <svg viewBox="0 0 420 300" fill="currentColor" className="w-full h-full text-disensa-white">
      {/* Main building */}
      <rect x="120" y="60" width="120" height="240" rx="4" />
      {/* Windows */}
      <rect x="140" y="80" width="20" height="25" rx="2" opacity="0.3" />
      <rect x="180" y="80" width="20" height="25" rx="2" opacity="0.3" />
      <rect x="140" y="120" width="20" height="25" rx="2" opacity="0.3" />
      <rect x="180" y="120" width="20" height="25" rx="2" opacity="0.3" />
      <rect x="140" y="160" width="20" height="25" rx="2" opacity="0.3" />
      <rect x="180" y="160" width="20" height="25" rx="2" opacity="0.3" />
      <rect x="140" y="200" width="20" height="25" rx="2" opacity="0.3" />
      <rect x="180" y="200" width="20" height="25" rx="2" opacity="0.3" />
      {/* Door */}
      <rect x="155" y="250" width="30" height="50" rx="2" opacity="0.4" />
      {/* Side building */}
      <rect x="250" y="120" width="80" height="180" rx="4" opacity="0.7" />
      <rect x="265" y="140" width="15" height="20" rx="1" opacity="0.3" />
      <rect x="295" y="140" width="15" height="20" rx="1" opacity="0.3" />
      <rect x="265" y="175" width="15" height="20" rx="1" opacity="0.3" />
      <rect x="295" y="175" width="15" height="20" rx="1" opacity="0.3" />
      <rect x="265" y="210" width="15" height="20" rx="1" opacity="0.3" />
      <rect x="295" y="210" width="15" height="20" rx="1" opacity="0.3" />
      {/* Small building */}
      <rect x="40" y="180" width="70" height="120" rx="4" opacity="0.5" />
      <rect x="55" y="200" width="12" height="18" rx="1" opacity="0.3" />
      <rect x="80" y="200" width="12" height="18" rx="1" opacity="0.3" />
      <rect x="55" y="230" width="12" height="18" rx="1" opacity="0.3" />
      <rect x="80" y="230" width="12" height="18" rx="1" opacity="0.3" />
      {/* Crane */}
      <rect x="340" y="20" width="8" height="280" rx="2" opacity="0.4" />
      <rect x="280" y="20" width="80" height="8" rx="2" opacity="0.4" />
      <line x1="280" y1="24" x2="344" y2="80" stroke="currentColor" strokeWidth="2" opacity="0.2" />
      <rect x="275" y="28" width="4" height="40" rx="1" opacity="0.3" />
    </svg>
  );
}
