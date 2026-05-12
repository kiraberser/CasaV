import Image from "next/image";

export function HeroPrisa() {
  return (
    <section
      id="inicio"
      className="relative min-h-screen flex flex-col justify-center overflow-hidden"
      style={{
        background:
          "linear-gradient(135deg, #15366B 0%, #0E2451 50%, #091A3A 100%)",
      }}
    >
      {/* Paint splatter background */}
      <div className="absolute inset-0 prisa-paint-splatter pointer-events-none" aria-hidden />

      {/* Brush stroke diagonal overlay */}
      <div className="absolute inset-0 prisa-brush-stroke pointer-events-none" aria-hidden />

      {/* Paint splash decoration - top right */}
      <div
        className="absolute -top-10 -right-10 w-[280px] h-[280px] lg:w-[400px] lg:h-[400px] opacity-[0.12] animate-color-pulse pointer-events-none"
        aria-hidden
      >
        <PaintSplashSVG color="#F39200" />
      </div>

      {/* Paint splash decoration - bottom left */}
      <div
        className="absolute -bottom-20 -left-20 w-[220px] h-[220px] lg:w-[320px] lg:h-[320px] opacity-[0.08] animate-color-pulse-slow pointer-events-none"
        aria-hidden
      >
        <PaintSplashSVG color="#E30613" />
      </div>

      {/* Paint drip - left side */}
      <div className="absolute top-0 left-[15%] w-3 origin-top" aria-hidden>
        <div
          className="h-32 lg:h-48 rounded-b-full animate-paint-drip"
          style={{ background: "linear-gradient(to bottom, #E30613, transparent)" }}
        />
      </div>
      <div className="absolute top-0 left-[35%] w-2 origin-top" aria-hidden>
        <div
          className="h-20 lg:h-32 rounded-b-full animate-paint-drip"
          style={{ background: "linear-gradient(to bottom, #F39200, transparent)", animationDelay: "0.5s" }}
        />
      </div>
      <div className="absolute top-0 left-[65%] w-2.5 origin-top" aria-hidden>
        <div
          className="h-24 lg:h-40 rounded-b-full animate-paint-drip"
          style={{ background: "linear-gradient(to bottom, #FFB81C, transparent)", animationDelay: "1s" }}
        />
      </div>
      <div className="absolute top-0 right-[20%] w-2 origin-top" aria-hidden>
        <div
          className="h-16 lg:h-28 rounded-b-full animate-paint-drip"
          style={{ background: "linear-gradient(to bottom, #F25C3D, transparent)", animationDelay: "0.8s" }}
        />
      </div>

      {/* Paint roller brush - bottom right */}
      <div
        className="absolute bottom-16 right-0 w-[200px] h-[180px] lg:w-[350px] lg:h-[280px] opacity-[0.06] pointer-events-none"
        aria-hidden
      >
        <PaintRollerSVG />
      </div>

      {/* Main content - two column layout */}
      <div className="relative max-w-7xl mx-auto px-6 lg:px-12 w-full pt-32 pb-24 lg:pt-40 lg:pb-32">
        <div className="flex items-center gap-3 mb-12 lg:mb-16">
          <span className="h-px w-12 bg-prisa-yellow" aria-hidden />
          <span className="font-prisa-body text-[10px] tracking-[0.5em] uppercase text-prisa-yellow">
            División · Pinturas
          </span>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left column - text content */}
          <div>
            <h1 className="font-prisa-display font-extrabold text-4xl sm:text-5xl lg:text-7xl leading-[0.95] tracking-tight mb-8 uppercase text-prisa-white">
              Color que dura.
              <br />
              <span className="text-prisa-yellow">Acabados que se notan.</span>
            </h1>
            <p className="font-prisa-body font-light text-base lg:text-xl leading-relaxed text-prisa-white/80 max-w-xl mb-10">
              Distribución y aplicación de pinturas, impermeabilizantes y acabados
              profesionales para obra residencial, comercial e industrial. Asesoría
              técnica directa, entrega oportuna y garantía respaldada en cada cubeta.
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href="#contacto"
                className="inline-flex items-center gap-3 px-8 py-4 bg-prisa-yellow text-prisa-navy font-prisa-display font-bold text-sm uppercase tracking-[0.2em] hover:bg-prisa-orange transition-colors rounded-full shadow-lg"
              >
                Cotizar pintura
                <span aria-hidden>→</span>
              </a>
              <a
                href="#servicios"
                className="inline-flex items-center gap-3 px-8 py-4 border-2 border-prisa-white/40 text-prisa-white font-prisa-body font-medium text-sm uppercase tracking-[0.2em] rounded-full hover:border-prisa-white hover:bg-prisa-white/10 transition-colors"
              >
                Ver línea
              </a>
            </div>
          </div>

          {/* Right column - logo */}
          <div className="flex justify-center lg:justify-end">
            <div className="relative">
              <div className="absolute -top-8 -left-8 w-20 h-20 rounded-full bg-prisa-red/20 blur-xl animate-color-pulse" aria-hidden />
              <div className="absolute -bottom-6 -right-6 w-16 h-16 rounded-full bg-prisa-orange/20 blur-xl animate-color-pulse-slow" aria-hidden />
              <div className="absolute top-1/2 -right-12 w-12 h-12 rounded-full bg-prisa-yellow/20 blur-lg animate-color-pulse" aria-hidden />

              <Image
                src="/logos/PinturasPrisa.jpeg"
                alt="Pinturas Prisa"
                width={280}
                height={280}
                className="object-contain rounded-2xl shadow-2xl w-[200px] h-[200px] lg:w-[280px] lg:h-[280px]"
                priority
              />

              {/* Color palette strip */}
              <div className="flex items-center justify-center gap-3 mt-8">
                {["#E30613", "#F25C3D", "#F39200", "#FFB81C", "#FFFFFF"].map(
                  (color) => (
                    <div
                      key={color}
                      className="w-8 h-8 lg:w-10 lg:h-10 rounded-full ring-2 ring-white/20 hover:ring-white/60 transition-all hover:scale-110"
                      style={{ background: color }}
                      aria-hidden
                    />
                  )
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Stats bar */}
        <div className="mt-16 lg:mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 pt-8 border-t border-prisa-white/20">
          <Stat numero="500+" label="Cubetas entregadas" />
          <Stat numero="24h" label="Entrega a obra" />
          <Stat numero="100%" label="Garantía respaldada" />
          <Stat numero="5" label="Líneas de producto" />
        </div>
      </div>

      {/* Tricolor band at bottom */}
      <div className="absolute bottom-0 left-0 right-0" aria-hidden>
        <div className="prisa-color-bar h-2" />
      </div>
    </section>
  );
}

function Stat({ numero, label }: { numero: string; label: string }) {
  return (
    <div className="relative pl-4 border-l-2 border-prisa-yellow/40">
      <div className="font-prisa-display font-extrabold text-3xl lg:text-5xl leading-none mb-2 text-prisa-white">
        {numero}
      </div>
      <div className="font-prisa-body text-[10px] uppercase tracking-[0.3em] text-prisa-white/60">
        {label}
      </div>
    </div>
  );
}

function PaintSplashSVG({ color }: { color: string }) {
  return (
    <svg viewBox="0 0 200 200" fill={color} className="w-full h-full">
      <circle cx="100" cy="100" r="60" />
      <circle cx="145" cy="70" r="25" />
      <circle cx="55" cy="65" r="20" />
      <circle cx="70" cy="140" r="22" />
      <circle cx="140" cy="135" r="18" />
      <circle cx="160" cy="100" r="12" />
      <circle cx="40" cy="105" r="15" />
      <circle cx="115" cy="45" r="14" />
      <circle cx="85" cy="155" r="10" />
      <ellipse cx="100" cy="100" rx="80" ry="70" opacity="0.3" />
    </svg>
  );
}

function PaintRollerSVG() {
  return (
    <svg viewBox="0 0 350 280" fill="currentColor" className="w-full h-full text-prisa-white">
      {/* Roller cylinder */}
      <rect x="40" y="40" width="180" height="60" rx="30" />
      {/* Handle connector */}
      <rect x="120" y="100" width="20" height="60" rx="4" />
      {/* Handle */}
      <rect x="110" y="155" width="40" height="120" rx="8" />
      {/* Roller texture lines */}
      <line x1="80" y1="50" x2="80" y2="90" stroke="currentColor" strokeWidth="2" opacity="0.3" />
      <line x1="110" y1="50" x2="110" y2="90" stroke="currentColor" strokeWidth="2" opacity="0.3" />
      <line x1="140" y1="50" x2="140" y2="90" stroke="currentColor" strokeWidth="2" opacity="0.3" />
      <line x1="170" y1="50" x2="170" y2="90" stroke="currentColor" strokeWidth="2" opacity="0.3" />
      {/* Paint drips from roller */}
      <ellipse cx="60" cy="105" rx="6" ry="12" opacity="0.4" />
      <ellipse cx="100" cy="108" rx="4" ry="15" opacity="0.3" />
      <ellipse cx="190" cy="106" rx="5" ry="10" opacity="0.35" />
    </svg>
  );
}
